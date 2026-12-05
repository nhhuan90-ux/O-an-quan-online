(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ya="174",zn={ROTATE:0,DOLLY:1,PAN:2},ri={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ih=0,Ya=1,Lh=2,Cc=1,Rc=2,Nn=3,Wn=0,Bt=1,$t=2,li=0,Ki=1,ja=2,Za=3,Ja=4,Dh=5,Si=100,Nh=101,Uh=102,Oh=103,Fh=104,Bh=200,kh=201,zh=202,Hh=203,Ao=204,Co=205,Vh=206,Gh=207,Wh=208,$h=209,Xh=210,Kh=211,qh=212,Yh=213,jh=214,Ro=0,Po=1,Io=2,Zi=3,Lo=4,Do=5,No=6,Uo=7,Pc=0,Zh=1,Jh=2,ci=0,Qh=1,ed=2,td=3,Ic=4,nd=5,id=6,sd=7,Qa="attached",rd="detached",Lc=300,Ji=301,Qi=302,Oo=303,Fo=304,Dr=306,hi=1e3,oi=1001,Ar=1002,kt=1003,Dc=1004,ws=1005,Zt=1006,vr=1007,Bn=1008,$n=1009,Nc=1010,Uc=1011,Ls=1012,xa=1013,wi=1014,vn=1015,Bs=1016,Ma=1017,ba=1018,es=1020,Oc=35902,Fc=1021,Bc=1022,on=1023,kc=1024,zc=1025,qi=1026,ts=1027,Sa=1028,Ta=1029,Hc=1030,wa=1031,Ea=1033,yr=33776,xr=33777,Mr=33778,br=33779,Bo=35840,ko=35841,zo=35842,Ho=35843,Vo=36196,Go=37492,Wo=37496,$o=37808,Xo=37809,Ko=37810,qo=37811,Yo=37812,jo=37813,Zo=37814,Jo=37815,Qo=37816,ea=37817,ta=37818,na=37819,ia=37820,sa=37821,Sr=36492,ra=36494,oa=36495,Vc=36283,aa=36284,la=36285,ca=36286,Ds=2300,Ns=2301,kr=2302,el=2400,tl=2401,nl=2402,od=2500,ad=0,Gc=1,ha=2,ld=3200,cd=3201,Wc=0,hd=1,si="",pt="srgb",Ht="srgb-linear",Cr="linear",at="srgb",Ri=7680,il=519,dd=512,ud=513,fd=514,$c=515,pd=516,md=517,gd=518,_d=519,da=35044,sl="300 es",kn=2e3,Rr=2001;class Ai{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Pt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rl=1234567;const Cs=Math.PI/180,ns=180/Math.PI;function xn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pt[s&255]+Pt[s>>8&255]+Pt[s>>16&255]+Pt[s>>24&255]+"-"+Pt[e&255]+Pt[e>>8&255]+"-"+Pt[e>>16&15|64]+Pt[e>>24&255]+"-"+Pt[t&63|128]+Pt[t>>8&255]+"-"+Pt[t>>16&255]+Pt[t>>24&255]+Pt[n&255]+Pt[n>>8&255]+Pt[n>>16&255]+Pt[n>>24&255]).toLowerCase()}function ke(s,e,t){return Math.max(e,Math.min(t,s))}function Aa(s,e){return(s%e+e)%e}function vd(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yd(s,e,t){return s!==e?(t-s)/(e-s):0}function Rs(s,e,t){return(1-t)*s+t*e}function xd(s,e,t,n){return Rs(s,e,1-Math.exp(-t*n))}function Md(s,e=1){return e-Math.abs(Aa(s,e*2)-e)}function bd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Sd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Td(s,e){return s+Math.floor(Math.random()*(e-s+1))}function wd(s,e){return s+Math.random()*(e-s)}function Ed(s){return s*(.5-Math.random())}function Ad(s){s!==void 0&&(rl=s);let e=rl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Cd(s){return s*Cs}function Rd(s){return s*ns}function Pd(s){return(s&s-1)===0&&s!==0}function Id(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ld(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Dd(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),d=o((e+n)/2),h=r((e-n)/2),u=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*d,l*h,l*u,a*c);break;case"YZY":s.set(l*u,a*d,l*h,a*c);break;case"ZXZ":s.set(l*h,l*u,a*d,a*c);break;case"XZX":s.set(a*d,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*d,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function gn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function st(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Xc={DEG2RAD:Cs,RAD2DEG:ns,generateUUID:xn,clamp:ke,euclideanModulo:Aa,mapLinear:vd,inverseLerp:yd,lerp:Rs,damp:xd,pingpong:Md,smoothstep:bd,smootherstep:Sd,randInt:Td,randFloat:wd,randFloatSpread:Ed,seededRandom:Ad,degToRad:Cd,radToDeg:Rd,isPowerOfTwo:Pd,ceilPowerOfTwo:Id,floorPowerOfTwo:Ld,setQuaternionFromProperEuler:Dd,normalize:st,denormalize:gn};class Te{constructor(e=0,t=0){Te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ue{constructor(e,t,n,i,r,o,a,l,c){Ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=i,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],v=i[1],x=i[4],y=i[7],E=i[2],w=i[5],C=i[8];return r[0]=o*_+a*v+l*E,r[3]=o*m+a*x+l*w,r[6]=o*f+a*y+l*C,r[1]=c*_+d*v+h*E,r[4]=c*m+d*x+h*w,r[7]=c*f+d*y+h*C,r[2]=u*_+p*v+g*E,r[5]=u*m+p*x+g*w,r[8]=u*f+p*y+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*r*d+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=d*o-a*c,u=a*l-d*r,p=c*r-o*l,g=t*h+n*u+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(i*c-d*n)*_,e[2]=(a*n-i*o)*_,e[3]=u*_,e[4]=(d*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zr.makeScale(e,t)),this}rotate(e){return this.premultiply(zr.makeRotation(-e)),this}translate(e,t){return this.premultiply(zr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const zr=new Ue;function Kc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Us(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nd(){const s=Us("canvas");return s.style.display="block",s}const ol={};function Mi(s){s in ol||(ol[s]=!0,console.warn(s))}function Ud(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Od(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fd(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const al=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ll=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){const s={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===at&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===si?Cr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ht]:{primaries:e,whitePoint:n,transfer:Cr,toXYZ:al,fromXYZ:ll,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:al,fromXYZ:ll,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),s}const Ke=Bd();function Hn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Yi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Pi;class kd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pi===void 0&&(Pi=Us("canvas")),Pi.width=e.width,Pi.height=e.height;const n=Pi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Pi}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Us("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zd=0;class Ca{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Hr(i[o].image)):r.push(Hr(i[o]))}else r=Hr(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Hr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?kd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hd=0;class St extends Ai{constructor(e=St.DEFAULT_IMAGE,t=St.DEFAULT_MAPPING,n=oi,i=oi,r=Zt,o=Bn,a=on,l=$n,c=St.DEFAULT_ANISOTROPY,d=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=xn(),this.name="",this.source=new Ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case oi:e.x=e.x<0?0:1;break;case Ar:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case oi:e.y=e.y<0?0:1;break;case Ar:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=Lc;St.DEFAULT_ANISOTROPY=1;class et{constructor(e=0,t=0,n=0,i=1){et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(p+1)/2,E=(f+1)/2,w=(d+u)/4,C=(h+_)/4,P=(g+m)/4;return x>y&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=C/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=P/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=C/r,i=P/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(u-d)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vd extends Ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new St(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ca(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ei extends Vd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class qc extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gd extends St{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3];const u=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==u||c!==p||d!==g){let m=1-a;const f=l*u+c*p+d*g+h*_,v=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const E=Math.sqrt(x),w=Math.atan2(E,f*v);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}const y=a*v;if(l=l*m+u*y,c=c*m+p*y,d=d*m+g*y,h=h*m+_*y,m===1-a){const E=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=E,c*=E,d*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=r[o],u=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+d*h+l*p-c*u,e[t+1]=l*g+d*u+c*h-a*p,e[t+2]=c*g+d*p+a*u-l*h,e[t+3]=d*g-a*h-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(i/2),h=a(r/2),u=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h+u*p*g;break;case"YZX":this._x=u*d*h+c*p*g,this._y=c*p*h+u*d*g,this._z=c*d*g-u*p*h,this._w=c*d*h-u*p*g;break;case"XZY":this._x=u*d*h-c*p*g,this._y=c*p*h-u*d*g,this._z=c*d*g+u*p*h,this._w=c*d*h+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(d-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+i*c-r*l,this._y=i*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-i*a,this._w=o*d-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),h=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=i*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),d=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*d,this.y=n+l*d+a*c-r*h,this.z=i+l*h+r*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vr.copy(this).projectOnVector(e),this.sub(Vr)}reflect(e){return this.sub(Vr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vr=new R,cl=new Jt;class qn{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hn):hn.fromBufferAttribute(r,o),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),Ws.subVectors(this.max,ps),Ii.subVectors(e.a,ps),Li.subVectors(e.b,ps),Di.subVectors(e.c,ps),jn.subVectors(Li,Ii),Zn.subVectors(Di,Li),pi.subVectors(Ii,Di);let t=[0,-jn.z,jn.y,0,-Zn.z,Zn.y,0,-pi.z,pi.y,jn.z,0,-jn.x,Zn.z,0,-Zn.x,pi.z,0,-pi.x,-jn.y,jn.x,0,-Zn.y,Zn.x,0,-pi.y,pi.x,0];return!Gr(t,Ii,Li,Di,Ws)||(t=[1,0,0,0,1,0,0,0,1],!Gr(t,Ii,Li,Di,Ws))?!1:($s.crossVectors(jn,Zn),t=[$s.x,$s.y,$s.z],Gr(t,Ii,Li,Di,Ws))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Cn=[new R,new R,new R,new R,new R,new R,new R,new R],hn=new R,Gs=new qn,Ii=new R,Li=new R,Di=new R,jn=new R,Zn=new R,pi=new R,ps=new R,Ws=new R,$s=new R,mi=new R;function Gr(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){mi.fromArray(s,r);const a=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),d=n.dot(mi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Wd=new qn,ms=new R,Wr=new R;class Tn{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);const t=ms.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(ms,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(Wr)),this.expandByPoint(ms.copy(e.center).sub(Wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new R,$r=new R,Xs=new R,Jn=new R,Xr=new R,Ks=new R,Kr=new R;class as{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$r.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub($r);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Xs),a=Jn.dot(this.direction),l=-Jn.dot(Xs),c=Jn.lengthSq(),d=Math.abs(1-o*o);let h,u,p,g;if(d>0)if(h=o*l-a,u=o*a-l,g=r*d,h>=0)if(u>=-g)if(u<=g){const _=1/d;h*=_,u*=_,p=h*(h+o*u+2*a)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-o*r+a)),u=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(h=Math.max(0,-(o*r+a)),u=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+a)),p=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy($r).addScaledVector(Xs,u),p}intersectSphere(e,t){Rn.subVectors(e.center,this.origin);const n=Rn.dot(this.direction),i=Rn.dot(Rn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(a=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,n,i,r){Xr.subVectors(t,e),Ks.subVectors(n,e),Kr.crossVectors(Xr,Ks);let o=this.direction.dot(Kr),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Jn.subVectors(this.origin,e);const l=a*this.direction.dot(Ks.crossVectors(Jn,Ks));if(l<0)return null;const c=a*this.direction.dot(Xr.cross(Jn));if(c<0||l+c>o)return null;const d=-a*Jn.dot(Kr);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class De{constructor(e,t,n,i,r,o,a,l,c,d,h,u,p,g,_,m){De.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,d,h,u,p,g,_,m)}set(e,t,n,i,r,o,a,l,c,d,h,u,p,g,_,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=u,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new De().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ni.setFromMatrixColumn(e,0).length(),r=1/Ni.setFromMatrixColumn(e,1).length(),o=1/Ni.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=o*d,p=o*h,g=a*d,_=a*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-a*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*d,p=l*h,g=c*d,_=c*h;t[0]=u+_*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*d,t[9]=-a,t[2]=p*a-g,t[6]=_+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*d,p=l*h,g=c*d,_=c*h;t[0]=u-_*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*d,t[9]=_-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*d,p=o*h,g=a*d,_=a*h;t[0]=l*d,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*d,t[4]=_-u*h,t[8]=g*h+p,t[1]=h,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=p*h+g,t[10]=u-_*h}else if(e.order==="XZY"){const u=o*l,p=o*c,g=a*l,_=a*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+_,t[5]=o*d,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*d,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($d,e,Xd)}lookAt(e,t,n){const i=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Qn.crossVectors(n,Kt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Qn.crossVectors(n,Kt)),Qn.normalize(),qs.crossVectors(Kt,Qn),i[0]=Qn.x,i[4]=qs.x,i[8]=Kt.x,i[1]=Qn.y,i[5]=qs.y,i[9]=Kt.y,i[2]=Qn.z,i[6]=qs.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],x=n[7],y=n[11],E=n[15],w=i[0],C=i[4],P=i[8],T=i[12],b=i[1],I=i[5],k=i[9],F=i[13],X=i[2],Y=i[6],$=i[10],J=i[14],V=i[3],ie=i[7],fe=i[11],Me=i[15];return r[0]=o*w+a*b+l*X+c*V,r[4]=o*C+a*I+l*Y+c*ie,r[8]=o*P+a*k+l*$+c*fe,r[12]=o*T+a*F+l*J+c*Me,r[1]=d*w+h*b+u*X+p*V,r[5]=d*C+h*I+u*Y+p*ie,r[9]=d*P+h*k+u*$+p*fe,r[13]=d*T+h*F+u*J+p*Me,r[2]=g*w+_*b+m*X+f*V,r[6]=g*C+_*I+m*Y+f*ie,r[10]=g*P+_*k+m*$+f*fe,r[14]=g*T+_*F+m*J+f*Me,r[3]=v*w+x*b+y*X+E*V,r[7]=v*C+x*I+y*Y+E*ie,r[11]=v*P+x*k+y*$+E*fe,r[15]=v*T+x*F+y*J+E*Me,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],p=e[14],g=e[3],_=e[7],m=e[11],f=e[15];return g*(+r*l*h-i*c*h-r*a*u+n*c*u+i*a*p-n*l*p)+_*(+t*l*p-t*c*u+r*o*u-i*o*p+i*c*d-r*l*d)+m*(+t*c*h-t*a*p-r*o*h+n*o*p+r*a*d-n*c*d)+f*(-i*a*d-t*l*h+t*a*u+i*o*h-n*o*u+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],p=e[11],g=e[12],_=e[13],m=e[14],f=e[15],v=h*m*c-_*u*c+_*l*p-a*m*p-h*l*f+a*u*f,x=g*u*c-d*m*c-g*l*p+o*m*p+d*l*f-o*u*f,y=d*_*c-g*h*c+g*a*p-o*_*p-d*a*f+o*h*f,E=g*h*l-d*_*l-g*a*u+o*_*u+d*a*m-o*h*m,w=t*v+n*x+i*y+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return e[0]=v*C,e[1]=(_*u*r-h*m*r-_*i*p+n*m*p+h*i*f-n*u*f)*C,e[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*f+n*l*f)*C,e[3]=(h*l*r-a*u*r-h*i*c+n*u*c+a*i*p-n*l*p)*C,e[4]=x*C,e[5]=(d*m*r-g*u*r+g*i*p-t*m*p-d*i*f+t*u*f)*C,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*f-t*l*f)*C,e[7]=(o*u*r-d*l*r+d*i*c-t*u*c-o*i*p+t*l*p)*C,e[8]=y*C,e[9]=(g*h*r-d*_*r-g*n*p+t*_*p+d*n*f-t*h*f)*C,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*f+t*a*f)*C,e[11]=(d*a*r-o*h*r-d*n*c+t*h*c+o*n*p-t*a*p)*C,e[12]=E*C,e[13]=(d*_*i-g*h*i+g*n*u-t*_*u-d*n*m+t*h*m)*C,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*C,e[15]=(o*h*i-d*a*i+d*n*l-t*h*l-o*n*u+t*a*u)*C,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,d*a+n,d*l-i*o,0,c*l-i*a,d*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,d=o+o,h=a+a,u=r*c,p=r*d,g=r*h,_=o*d,m=o*h,f=a*h,v=l*c,x=l*d,y=l*h,E=n.x,w=n.y,C=n.z;return i[0]=(1-(_+f))*E,i[1]=(p+y)*E,i[2]=(g-x)*E,i[3]=0,i[4]=(p-y)*w,i[5]=(1-(u+f))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(g+x)*C,i[9]=(m-v)*C,i[10]=(1-(u+_))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ni.set(i[0],i[1],i[2]).length();const o=Ni.set(i[4],i[5],i[6]).length(),a=Ni.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],dn.copy(this);const c=1/r,d=1/o,h=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=d,dn.elements[5]*=d,dn.elements[6]*=d,dn.elements[8]*=h,dn.elements[9]*=h,dn.elements[10]*=h,t.setFromRotationMatrix(dn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=kn){const l=this.elements,c=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),u=(n+i)/(n-i);let p,g;if(a===kn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Rr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=kn){const l=this.elements,c=1/(t-e),d=1/(n-i),h=1/(o-r),u=(t+e)*c,p=(n+i)*d;let g,_;if(a===kn)g=(o+r)*h,_=-2*h;else if(a===Rr)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ni=new R,dn=new De,$d=new R(0,0,0),Xd=new R(1,1,1),Qn=new R,qs=new R,Kt=new R,hl=new De,dl=new Jt;class Mn{constructor(e=0,t=0,n=0,i=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dl.setFromEuler(this),this.setFromQuaternion(dl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Ra{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kd=0;const ul=new R,Ui=new Jt,Pn=new De,Ys=new R,gs=new R,qd=new R,Yd=new Jt,fl=new R(1,0,0),pl=new R(0,1,0),ml=new R(0,0,1),gl={type:"added"},jd={type:"removed"},Oi={type:"childadded",child:null},qr={type:"childremoved",child:null};class mt extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mt.DEFAULT_UP.clone();const e=new R,t=new Mn,n=new Jt,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new De},normalMatrix:{value:new Ue}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(fl,e)}rotateY(e){return this.rotateOnAxis(pl,e)}rotateZ(e){return this.rotateOnAxis(ml,e)}translateOnAxis(e,t){return ul.copy(e).applyQuaternion(this.quaternion),this.position.add(ul.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fl,e)}translateY(e){return this.translateOnAxis(pl,e)}translateZ(e){return this.translateOnAxis(ml,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ys.copy(e):Ys.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(gs,Ys,this.up):Pn.lookAt(Ys,gs,this.up),this.quaternion.setFromRotationMatrix(Pn),i&&(Pn.extractRotation(i.matrixWorld),Ui.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jd),qr.child=e,this.dispatchEvent(qr),qr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),Oi.child=e,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),h=o(e.shapes),u=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}mt.DEFAULT_UP=new R(0,1,0);mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new R,In=new R,Yr=new R,Ln=new R,Fi=new R,Bi=new R,_l=new R,jr=new R,Zr=new R,Jr=new R,Qr=new et,eo=new et,to=new et;class _n{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),un.subVectors(e,t),i.cross(un);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){un.subVectors(i,t),In.subVectors(n,t),Yr.subVectors(e,t);const o=un.dot(un),a=un.dot(In),l=un.dot(Yr),c=In.dot(In),d=In.dot(Yr),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const u=1/h,p=(c*l-a*d)*u,g=(o*d-a*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Qr.setScalar(0),eo.setScalar(0),to.setScalar(0),Qr.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,n),to.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Qr,r.x),o.addScaledVector(eo,r.y),o.addScaledVector(to,r.z),o}static isFrontFacing(e,t,n,i){return un.subVectors(n,t),In.subVectors(e,t),un.cross(In).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),In.subVectors(this.a,this.b),un.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return _n.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return _n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Fi.subVectors(i,n),Bi.subVectors(r,n),jr.subVectors(e,n);const l=Fi.dot(jr),c=Bi.dot(jr);if(l<=0&&c<=0)return t.copy(n);Zr.subVectors(e,i);const d=Fi.dot(Zr),h=Bi.dot(Zr);if(d>=0&&h<=d)return t.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(Fi,o);Jr.subVectors(e,r);const p=Fi.dot(Jr),g=Bi.dot(Jr);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Bi,a);const m=d*g-p*h;if(m<=0&&h-d>=0&&p-g>=0)return _l.subVectors(r,i),a=(h-d)/(h-d+(p-g)),t.copy(i).addScaledVector(_l,a);const f=1/(m+_+u);return o=_*f,a=u*f,t.copy(n).addScaledVector(Fi,o).addScaledVector(Bi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Yc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},js={h:0,s:0,l:0};function no(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Re{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ke.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ke.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ke.workingColorSpace){if(e=Aa(e,1),t=ke(t,0,1),n=ke(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=no(o,r,e+1/3),this.g=no(o,r,e),this.b=no(o,r,e-1/3)}return Ke.toWorkingColorSpace(this,i),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){const n=Yc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Ke.fromWorkingColorSpace(It.copy(this),e),Math.round(ke(It.r*255,0,255))*65536+Math.round(ke(It.g*255,0,255))*256+Math.round(ke(It.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ke.workingColorSpace){Ke.fromWorkingColorSpace(It.copy(this),t);const n=It.r,i=It.g,r=It.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=d<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ke.workingColorSpace){return Ke.fromWorkingColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=pt){Ke.fromWorkingColorSpace(It.copy(this),e);const t=It.r,n=It.g,i=It.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(js);const n=Rs(ei.h,js.h,t),i=Rs(ei.s,js.s,t),r=Rs(ei.l,js.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const It=new Re;Re.NAMES=Yc;let Zd=0;class Sn extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=xn(),this.name="",this.type="Material",this.blending=Ki,this.side=Wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=Co,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==Wn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==Co&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class an extends Sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mt=new R,Zs=new Te;let Jd=0;class zt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=da,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zs.fromBufferAttribute(this,t),Zs.applyMatrix3(e),this.setXY(t,Zs.x,Zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix3(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyMatrix4(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.applyNormalMatrix(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mt.fromBufferAttribute(this,t),Mt.transformDirection(e),this.setXYZ(t,Mt.x,Mt.y,Mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==da&&(e.usage=this.usage),e}}class jc extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Zc extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Qd=0;const nn=new De,io=new mt,ki=new R,qt=new qn,_s=new qn,Et=new R;class Lt extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kc(e)?Zc:jc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ue().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,n){return nn.makeTranslation(e,t,n),this.applyMatrix4(nn),this}scale(e,t,n){return nn.makeScale(e,t,n),this.applyMatrix4(nn),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(Et.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Et),Et.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Et)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];_s.setFromBufferAttribute(a),this.morphTargetsRelative?(Et.addVectors(qt.min,_s.min),qt.expandByPoint(Et),Et.addVectors(qt.max,_s.max),qt.expandByPoint(Et)):(qt.expandByPoint(_s.min),qt.expandByPoint(_s.max))}qt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Et.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Et));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Et.fromBufferAttribute(a,c),l&&(ki.fromBufferAttribute(e,c),Et.add(ki)),i=Math.max(i,n.distanceToSquared(Et))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new zt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new R,l[P]=new R;const c=new R,d=new R,h=new R,u=new Te,p=new Te,g=new Te,_=new R,m=new R;function f(P,T,b){c.fromBufferAttribute(n,P),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(r,P),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),d.sub(c),h.sub(c),p.sub(u),g.sub(u);const I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(I),a[P].add(_),a[T].add(_),a[b].add(_),l[P].add(m),l[T].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,T=v.length;P<T;++P){const b=v[P],I=b.start,k=b.count;for(let F=I,X=I+k;F<X;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const x=new R,y=new R,E=new R,w=new R;function C(P){E.fromBufferAttribute(i,P),w.copy(E);const T=a[P];x.copy(T),x.sub(E.multiplyScalar(E.dot(T))).normalize(),y.crossVectors(w,T);const I=y.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,I)}for(let P=0,T=v.length;P<T;++P){const b=v[P],I=b.start,k=b.count;for(let F=I,X=I+k;F<X;F+=3)C(e.getX(F+0)),C(e.getX(F+1)),C(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,d=new R,h=new R;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),h.subVectors(i,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Et.fromBufferAttribute(e,t),Et.normalize(),e.setXYZ(t,Et.x,Et.y,Et.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,h=a.normalized,u=new c.constructor(l.length*d);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*d;for(let f=0;f<d;f++)u[g++]=c[p++]}return new zt(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Lt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,h=c.length;d<h;d++){const u=c[d],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const p=c[h];d.push(p.toJSON(e.data))}d.length>0&&(i[l]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],h=r[c];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vl=new De,gi=new as,Js=new Tn,yl=new R,Qs=new R,er=new R,tr=new R,so=new R,nr=new R,xl=new R,ir=new R;class L extends mt{constructor(e=new Lt,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],h=r[l];d!==0&&(so.fromBufferAttribute(h,e),o?nr.addScaledVector(so,d):nr.addScaledVector(so.sub(t),d))}t.add(nr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),gi.copy(e.ray).recast(e.near),!(Js.containsPoint(gi.origin)===!1&&(gi.intersectSphere(Js,yl)===null||gi.origin.distanceToSquared(yl)>(e.far-e.near)**2))&&(vl.copy(r).invert(),gi.copy(e.ray).applyMatrix4(vl),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,E=x;y<E;y+=3){const w=a.getX(y),C=a.getX(y+1),P=a.getX(y+2);i=sr(this,f,e,n,c,d,h,w,C,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);i=sr(this,o,e,n,c,d,h,v,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],f=o[m.materialIndex],v=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=v,E=x;y<E;y+=3){const w=y,C=y+1,P=y+2;i=sr(this,f,e,n,c,d,h,w,C,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=m,x=m+1,y=m+2;i=sr(this,o,e,n,c,d,h,v,x,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function eu(s,e,t,n,i,r,o,a){let l;if(e.side===Bt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Wn,a),l===null)return null;ir.copy(a),ir.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ir);return c<t.near||c>t.far?null:{distance:c,point:ir.clone(),object:s}}function sr(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Qs),s.getVertexPosition(l,er),s.getVertexPosition(c,tr);const d=eu(s,e,t,n,Qs,er,tr,xl);if(d){const h=new R;_n.getBarycoord(xl,Qs,er,tr,h),i&&(d.uv=_n.getInterpolatedAttribute(i,a,l,c,h,new Te)),r&&(d.uv1=_n.getInterpolatedAttribute(r,a,l,c,h,new Te)),o&&(d.normal=_n.getInterpolatedAttribute(o,a,l,c,h,new R),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new R,materialIndex:0};_n.getNormal(Qs,er,tr,u.normal),d.face=u,d.barycoord=h}return d}class W extends Lt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(h,2));function g(_,m,f,v,x,y,E,w,C,P,T){const b=y/C,I=E/P,k=y/2,F=E/2,X=w/2,Y=C+1,$=P+1;let J=0,V=0;const ie=new R;for(let fe=0;fe<$;fe++){const Me=fe*I-F;for(let He=0;He<Y;He++){const ct=He*b-k;ie[_]=ct*v,ie[m]=Me*x,ie[f]=X,c.push(ie.x,ie.y,ie.z),ie[_]=0,ie[m]=0,ie[f]=w>0?1:-1,d.push(ie.x,ie.y,ie.z),h.push(He/C),h.push(1-fe/P),J+=1}}for(let fe=0;fe<P;fe++)for(let Me=0;Me<C;Me++){const He=u+Me+Y*fe,ct=u+Me+Y*(fe+1),q=u+(Me+1)+Y*(fe+1),se=u+(Me+1)+Y*fe;l.push(He,ct,se),l.push(ct,q,se),V+=6}a.addGroup(p,V,T),p+=V,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new W(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function is(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Ut(s){const e={};for(let t=0;t<s.length;t++){const n=is(s[t]);for(const i in n)e[i]=n[i]}return e}function tu(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Jc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const nu={clone:is,merge:Ut};var iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iu,this.fragmentShader=su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=tu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Qc extends mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new R,Ml=new Te,bl=new Te;class Ot extends Qc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,Ml,bl),t.subVectors(bl,Ml)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const zi=-90,Hi=1;class ru extends mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ot(zi,Hi,e,t);i.layers=this.layers,this.add(i);const r=new Ot(zi,Hi,e,t);r.layers=this.layers,this.add(r);const o=new Ot(zi,Hi,e,t);o.layers=this.layers,this.add(o);const a=new Ot(zi,Hi,e,t);a.layers=this.layers,this.add(a);const l=new Ot(zi,Hi,e,t);l.layers=this.layers,this.add(l);const c=new Ot(zi,Hi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class eh extends St{constructor(e,t,n,i,r,o,a,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:Ji,super(e,t,n,i,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ou extends Ei{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new eh(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Zt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new W(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Bt,blending:li});r.uniforms.tEquirect.value=t;const o=new L(i,r),a=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Zt),new ru(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Ze extends mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const au={type:"move"};class ro{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(au)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Pa{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Re(e),this.near=t,this.far=n}clone(){return new Pa(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class lu extends mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class cu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=da,this.updateRanges=[],this.version=0,this.uuid=xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Nt=new R;class Ia{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),i=st(i,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ia(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Sl=new R,Tl=new et,wl=new et,hu=new R,El=new De,rr=new R,oo=new Tn,Al=new De,ao=new as;class du extends L{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qa,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rr),this.boundingBox.expandByPoint(rr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,rr),this.boundingSphere.expandByPoint(rr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(i),e.ray.intersectsSphere(oo)!==!1&&(Al.copy(i).invert(),ao.copy(e.ray).applyMatrix4(Al),!(this.boundingBox!==null&&ao.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ao)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qa?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Tl.fromBufferAttribute(i.attributes.skinIndex,e),wl.fromBufferAttribute(i.attributes.skinWeight,e),Sl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=wl.getComponent(r);if(o!==0){const a=Tl.getComponent(r);El.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(hu.copy(Sl).applyMatrix4(El),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class th extends mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class nh extends St{constructor(e=null,t=1,n=1,i,r,o,a,l,c=kt,d=kt,h,u){super(null,o,a,l,c,d,i,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Cl=new De,uu=new De;class La{constructor(e=[],t=[]){this.uuid=xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new De;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:uu;Cl.multiplyMatrices(a,t[r]),Cl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new La(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new nh(t,e,e,on,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new th),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ua extends zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Vi=new De,Rl=new De,or=[],Pl=new qn,fu=new De,vs=new L,ys=new Tn;class pu extends L{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),Pl.copy(e.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Pl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vi),ys.copy(e.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(vs.geometry=this.geometry,vs.material=this.material,vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ys.copy(this.boundingSphere),ys.applyMatrix4(n),e.ray.intersectsSphere(ys)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Vi),Rl.multiplyMatrices(n,Vi),vs.matrixWorld=Rl,vs.raycast(e,or);for(let o=0,a=or.length;o<a;o++){const l=or[o];l.instanceId=r,l.object=this,t.push(l)}or.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new nh(new Float32Array(i*this.count),i,this.count,Sa,vn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const lo=new R,mu=new R,gu=new Ue;class ii{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=lo.subVectors(n,t).cross(mu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(lo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gu.getNormalMatrix(e),i=this.coplanarPoint(lo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Tn,ar=new R;class Da{constructor(e=new ii,t=new ii,n=new ii,i=new ii,r=new ii,o=new ii){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],d=i[5],h=i[6],u=i[7],p=i[8],g=i[9],_=i[10],m=i[11],f=i[12],v=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-r,u-c,m-p,y-f).normalize(),n[1].setComponents(l+r,u+c,m+p,y+f).normalize(),n[2].setComponents(l+o,u+d,m+g,y+v).normalize(),n[3].setComponents(l-o,u-d,m-g,y-v).normalize(),n[4].setComponents(l-a,u-h,m-_,y-x).normalize(),t===kn)n[5].setComponents(l+a,u+h,m+_,y+x).normalize();else if(t===Rr)n[5].setComponents(a,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ar.x=i.normal.x>0?e.max.x:e.min.x,ar.y=i.normal.y>0?e.max.y:e.min.y,ar.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ar)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ih extends Sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pr=new R,Ir=new R,Il=new De,xs=new as,lr=new Tn,co=new R,Ll=new R;class Na extends mt{constructor(e=new Lt,t=new ih){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Pr.fromBufferAttribute(t,i-1),Ir.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Pr.distanceTo(Ir);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lr.copy(n.boundingSphere),lr.applyMatrix4(i),lr.radius+=r,e.ray.intersectsSphere(lr)===!1)return;Il.copy(i).invert(),xs.copy(e.ray).applyMatrix4(Il);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const f=d.getX(_),v=d.getX(_+1),x=cr(this,e,xs,l,f,v,_);x&&t.push(x)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(p),f=cr(this,e,xs,l,_,m,g-1);f&&t.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=p,m=g-1;_<m;_+=c){const f=cr(this,e,xs,l,_,_+1,_);f&&t.push(f)}if(this.isLineLoop){const _=cr(this,e,xs,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function cr(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Pr.fromBufferAttribute(a,i),Ir.fromBufferAttribute(a,r),t.distanceSqToSegment(Pr,Ir,co,Ll)>n)return;co.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(co);if(!(c<e.near||c>e.far))return{distance:c,point:Ll.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Dl=new R,Nl=new R;class _u extends Na{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Dl.fromBufferAttribute(t,i),Nl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Dl.distanceTo(Nl);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vu extends Na{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class sh extends Sn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ul=new De,fa=new as,hr=new Tn,dr=new R;class yu extends mt{constructor(e=new Lt,t=new sh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(i),hr.radius+=r,e.ray.intersectsSphere(hr)===!1)return;Ul.copy(i).invert(),fa.copy(e.ray).applyMatrix4(Ul);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=u,_=p;g<_;g++){const m=c.getX(g);dr.fromBufferAttribute(h,m),Ol(dr,m,l,i,e,t,this)}}else{const u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=u,_=p;g<_;g++)dr.fromBufferAttribute(h,g),Ol(dr,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ol(s,e,t,n,i,r,o){const a=fa.distanceSqToPoint(s);if(a<t){const l=new R;fa.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ls extends St{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rh extends St{constructor(e,t,n,i,r,o,a,l,c,d=qi){if(d!==qi&&d!==ts)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===qi&&(n=wi),n===void 0&&d===ts&&(n=es),super(null,i,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:kt,this.minFilter=l!==void 0?l:kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ua extends Lt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new R,d=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const p=n+h/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[u]/e+1)/2,d.y=(o[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ze extends Lt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const d=[],h=[],u=[],p=[];let g=0;const _=[],m=n/2;let f=0;v(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new ht(h,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(p,2));function v(){const y=new R,E=new R;let w=0;const C=(t-e)/n;for(let P=0;P<=r;P++){const T=[],b=P/r,I=b*(t-e)+e;for(let k=0;k<=i;k++){const F=k/i,X=F*l+a,Y=Math.sin(X),$=Math.cos(X);E.x=I*Y,E.y=-b*n+m,E.z=I*$,h.push(E.x,E.y,E.z),y.set(Y,C,$).normalize(),u.push(y.x,y.y,y.z),p.push(F,1-b),T.push(g++)}_.push(T)}for(let P=0;P<i;P++)for(let T=0;T<r;T++){const b=_[T][P],I=_[T+1][P],k=_[T+1][P+1],F=_[T][P+1];(e>0||T!==0)&&(d.push(b,I,F),w+=3),(t>0||T!==r-1)&&(d.push(I,k,F),w+=3)}c.addGroup(f,w,0),f+=w}function x(y){const E=g,w=new Te,C=new R;let P=0;const T=y===!0?e:t,b=y===!0?1:-1;for(let k=1;k<=i;k++)h.push(0,m*b,0),u.push(0,b,0),p.push(.5,.5),g++;const I=g;for(let k=0;k<=i;k++){const X=k/i*l+a,Y=Math.cos(X),$=Math.sin(X);C.x=T*$,C.y=m*b,C.z=T*Y,h.push(C.x,C.y,C.z),u.push(0,b,0),w.x=Y*.5+.5,w.y=$*.5*b+.5,p.push(w.x,w.y),g++}for(let k=0;k<i;k++){const F=E+k,X=I+k;y===!0?d.push(X,X+1,F):d.push(X+1,X,F),P+=3}c.addGroup(f,P,y===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ze(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xn extends ze{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Xn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nr extends Lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),d(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const x=new R,y=new R,E=new R;for(let w=0;w<t.length;w+=3)p(t[w+0],x),p(t[w+1],y),p(t[w+2],E),l(x,y,E,v)}function l(v,x,y,E){const w=E+1,C=[];for(let P=0;P<=w;P++){C[P]=[];const T=v.clone().lerp(y,P/w),b=x.clone().lerp(y,P/w),I=w-P;for(let k=0;k<=I;k++)k===0&&P===w?C[P][k]=T:C[P][k]=T.clone().lerp(b,k/I)}for(let P=0;P<w;P++)for(let T=0;T<2*(w-P)-1;T++){const b=Math.floor(T/2);T%2===0?(u(C[P][b+1]),u(C[P+1][b]),u(C[P][b])):(u(C[P][b+1]),u(C[P+1][b+1]),u(C[P+1][b]))}}function c(v){const x=new R;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(v),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function d(){const v=new R;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];const y=m(v)/2/Math.PI+.5,E=f(v)/Math.PI+.5;o.push(y,1-E)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){const x=o[v+0],y=o[v+2],E=o[v+4],w=Math.max(x,y,E),C=Math.min(x,y,E);w>.9&&C<.1&&(x<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,x){const y=v*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){const v=new R,x=new R,y=new R,E=new R,w=new Te,C=new Te,P=new Te;for(let T=0,b=0;T<r.length;T+=9,b+=6){v.set(r[T+0],r[T+1],r[T+2]),x.set(r[T+3],r[T+4],r[T+5]),y.set(r[T+6],r[T+7],r[T+8]),w.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),E.copy(v).add(x).add(y).divideScalar(3);const I=m(E);_(w,b+0,v,I),_(C,b+2,x,I),_(P,b+4,y,I)}}function _(v,x,y,E){E<0&&v.x===1&&(o[x]=v.x-1),y.x===0&&y.z===0&&(o[x]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.vertices,e.indices,e.radius,e.details)}}class On extends Nr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new On(e.radius,e.detail)}}class Yn extends Nr{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yn(e.radius,e.detail)}}class Ur extends Lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,d=l+1,h=e/a,u=t/l,p=[],g=[],_=[],m=[];for(let f=0;f<d;f++){const v=f*u-o;for(let x=0;x<c;x++){const y=x*h-r;g.push(y,-v,0),_.push(0,0,1),m.push(x/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){const x=v+c*f,y=v+c*(f+1),E=v+1+c*(f+1),w=v+1+c*f;p.push(x,y,w),p.push(y,E,w)}this.setIndex(p),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ur(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fn extends Lt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],d=[];let h=e;const u=(t-e)/i,p=new R,g=new Te;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const f=r+m/n*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}h+=u}for(let _=0;_<i;_++){const m=_*(n+1);for(let f=0;f<n;f++){const v=f+m,x=v,y=v+n+1,E=v+n+2,w=v+1;a.push(x,y,w),a.push(y,E,w)}}this.setIndex(a),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ft extends Lt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],h=new R,u=new R,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const v=[],x=f/n;let y=0;f===0&&o===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){const w=E/t;h.x=-e*Math.cos(i+w*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(i+w*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),m.push(w+y,1-x),v.push(c++)}d.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){const x=d[f][v+1],y=d[f][v],E=d[f+1][v],w=d[f+1][v+1];(f!==0||o>0)&&p.push(x,y,w),(f!==n-1||l<Math.PI)&&p.push(y,E,w)}this.setIndex(p),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ft(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Os extends Lt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],d=new R,h=new R,u=new R;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*r,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),u.subVectors(h,d).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,v=(i+1)*p+g;o.push(_,m,v),o.push(m,f,v)}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ee extends Sn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wc,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wn extends ee{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class xu extends Sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mu extends Sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ur(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function bu(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Su(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Fl(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function oh(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class ks{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Tu extends ks{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case tl:r=e,a=2*t-n;break;case nl:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tl:o=e,l=2*n-t;break;case nl:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,f=-u*m+2*u*_-u*g,v=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,x=(-1-p)*m+(1.5+p)*_+.5*g,y=p*m-p*_;for(let E=0;E!==a;++E)r[E]=f*o[d+E]+v*o[c+E]+x*o[l+E]+y*o[h+E];return r}}class wu extends ks{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(i-t),h=1-d;for(let u=0;u!==a;++u)r[u]=o[c+u]*h+o[l+u]*d;return r}}class Eu extends ks{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class En{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ur(t,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ur(e.times,Array),values:ur(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tu(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ds:t=this.InterpolantFactoryMethodDiscrete;break;case Ns:t=this.InterpolantFactoryMethodLinear;break;case kr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return Ns;case this.InterpolantFactoryMethodSmooth:return kr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&bu(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===kr,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(i)l=!0;else{const h=a*n,u=h-n,p=h+n;for(let g=0;g!==n;++g){const _=t[h+g];if(_!==t[u+g]||_!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ns;class cs extends En{constructor(e,t,n){super(e,t,n)}}cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Ds;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;class ah extends En{}ah.prototype.ValueTypeName="color";class ss extends En{}ss.prototype.ValueTypeName="number";class Au extends ks{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let d=c+a;c!==d;c+=4)Jt.slerpFlat(r,0,o,c-a,o,c,l);return r}}class rs extends En{InterpolantFactoryMethodLinear(e){return new Au(this.times,this.values,this.getValueSize(),e)}}rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;class hs extends En{constructor(e,t,n){super(e,t,n)}}hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=Ds;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;class os extends En{}os.prototype.ValueTypeName="vector";class Cu{constructor(e="",t=-1,n=[],i=od){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=xn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Pu(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(En.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const d=Su(l);l=Fl(l,1,d),c=Fl(c,1,d),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ss(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],d=c.name.match(r);if(d&&d.length>1){const h=d[1];let u=i[h];u||(i[h]=u=[]),u.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,p,g,_){if(p.length!==0){const m=[],f=[];oh(p,m,f,g),m.length!==0&&_.push(new h(u,m,f))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const p={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let _=0;_<u[g].morphTargets.length;_++)p[u[g].morphTargets[_]]=-1;for(const _ in p){const m=[],f=[];for(let v=0;v!==u[g].morphTargets.length;++v){const x=u[g];m.push(x.time),f.push(x.morphTarget===_?1:0)}i.push(new ss(".morphTargetInfluence["+_+"]",m,f))}l=p.length*o}else{const p=".bones["+t[h].name+"]";n(os,p+".position",u,"pos",i),n(rs,p+".quaternion",u,"rot",i),n(os,p+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ru(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ss;case"vector":case"vector2":case"vector3":case"vector4":return os;case"color":return ah;case"quaternion":return rs;case"bool":case"boolean":return cs;case"string":return hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Pu(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Ru(s.type);if(s.times===void 0){const t=[],n=[];oh(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Iu{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){a++,r===!1&&i.onStart!==void 0&&i.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,i.onProgress!==void 0&&i.onProgress(d,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}}const Lu=new Iu;class ds{constructor(e){this.manager=e!==void 0?e:Lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ds.DEFAULT_MATERIAL_NAME="__DEFAULT";const Dn={};class Du extends Error{constructor(e,t){super(e),this.response=t}}class lh extends ds{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=ai.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Dn[e]!==void 0){Dn[e].push({onLoad:t,onProgress:n,onError:i});return}Dn[e]=[],Dn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Dn[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,g=p!==0;let _=0;const m=new ReadableStream({start(f){v();function v(){h.read().then(({done:x,value:y})=>{if(x)f.close();else{_+=y.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:p});for(let w=0,C=d.length;w<C;w++){const P=d[w];P.onProgress&&P.onProgress(E)}f.enqueue(y),v()}},x=>{f.error(x)})}}});return new Response(m)}else throw new Du(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{ai.add(e,c);const d=Dn[e];delete Dn[e];for(let h=0,u=d.length;h<u;h++){const p=d[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const d=Dn[e];if(d===void 0)throw this.manager.itemError(e),c;delete Dn[e];for(let h=0,u=d.length;h<u;h++){const p=d[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Nu extends ds{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ai.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Us("img");function l(){d(),ai.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){d(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Uu extends ds{constructor(e){super(e)}load(e,t,n,i){const r=new St,o=new Nu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class zs extends mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ou extends zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ho=new De,Bl=new R,kl=new R;class Oa{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Da,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Bl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bl),kl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kl),t.updateMatrixWorld(),ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ho),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Fu extends Oa{constructor(){super(new Ot(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ns*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Bu extends zs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Fu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const zl=new De,Ms=new R,uo=new R;class ku extends Oa{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ms.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ms),uo.copy(n.position),uo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(uo),n.updateMatrixWorld(),i.makeTranslation(-Ms.x,-Ms.y,-Ms.z),zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl)}}class zu extends zs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Fa extends Qc{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Hu extends Oa{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ch extends zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mt.DEFAULT_UP),this.updateMatrix(),this.target=new mt,this.shadow=new Hu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Vu extends zs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ps{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Gu extends ds{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=ai.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ai.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ai.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ai.add(e,l),r.manager.itemStart(e)}}class Wu extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class $u{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Hl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Hl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Hl(){return performance.now()}const Ba="\\[\\]\\.:\\/",Xu=new RegExp("["+Ba+"]","g"),ka="[^"+Ba+"]",Ku="[^"+Ba.replace("\\.","")+"]",qu=/((?:WC+[\/:])*)/.source.replace("WC",ka),Yu=/(WCOD+)?/.source.replace("WCOD",Ku),ju=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ka),Zu=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ka),Ju=new RegExp("^"+qu+Yu+ju+Zu+"$"),Qu=["material","materials","bones","map"];class ef{constructor(e,t,n){const i=n||rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class rt{constructor(e,t,n){this.path=t,this.parsedPath=n||rt.parseTrackName(t),this.node=rt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new rt.Composite(e,t,n):new rt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xu,"")}static parseTrackName(e){const t=Ju.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Qu.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=rt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}rt.Composite=ef;rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rt.prototype.GetterByBindingType=[rt.prototype._getValue_direct,rt.prototype._getValue_array,rt.prototype._getValue_arrayElement,rt.prototype._getValue_toArray];rt.prototype.SetterByBindingTypeAndVersioning=[[rt.prototype._setValue_direct,rt.prototype._setValue_direct_setNeedsUpdate,rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_array,rt.prototype._setValue_array_setNeedsUpdate,rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_arrayElement,rt.prototype._setValue_arrayElement_setNeedsUpdate,rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rt.prototype._setValue_fromArray,rt.prototype._setValue_fromArray_setNeedsUpdate,rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Vl=new De;class tf{constructor(e,t,n=0,i=1/0){this.ray=new as(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vl),this}intersectObject(e,t=!0,n=[]){return pa(e,this,n,t),n.sort(Gl),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)pa(e[i],this,n,t);return n.sort(Gl),n}}function Gl(s,e){return s.distance-e.distance}function pa(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let o=0,a=r.length;o<a;o++)pa(r[o],e,t,!0)}}class Wl{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class nf extends Ai{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function $l(s,e,t,n){const i=sf(n);switch(t){case Fc:return s*e;case kc:return s*e;case zc:return s*e*2;case Sa:return s*e/i.components*i.byteLength;case Ta:return s*e/i.components*i.byteLength;case Hc:return s*e*2/i.components*i.byteLength;case wa:return s*e*2/i.components*i.byteLength;case Bc:return s*e*3/i.components*i.byteLength;case on:return s*e*4/i.components*i.byteLength;case Ea:return s*e*4/i.components*i.byteLength;case yr:case xr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Mr:case br:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ko:case Ho:return Math.max(s,16)*Math.max(e,8)/4;case Bo:case zo:return Math.max(s,8)*Math.max(e,8)/2;case Vo:case Go:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case qo:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Qo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ea:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ta:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case na:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case ia:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case sa:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Sr:case ra:case oa:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Vc:case aa:return Math.ceil(s/4)*Math.ceil(e/4)*8;case la:case ca:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sf(s){switch(s){case $n:case Nc:return{byteLength:1,components:1};case Ls:case Uc:case Bs:return{byteLength:2,components:1};case Ma:case ba:return{byteLength:2,components:4};case wi:case xa:case vn:return{byteLength:4,components:1};case Oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ya}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ya);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hh(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function rf(s){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],_=h[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const _=h[p];s.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,af=`#ifdef USE_ALPHAHASH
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
#endif`,lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uf=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,xf=`#ifdef USE_BUMPMAP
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rf=`#define PI 3.141592653589793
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
} // validated`,Pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,If=`vec3 transformedNormal = objectNormal;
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
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kf=`#ifdef USE_GRADIENTMAP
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
}`,qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jf=`varying vec3 vViewPosition;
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
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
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
#endif`,sp=`struct PhysicalMaterial {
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
}`,rp=`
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mp=`#if defined( USE_POINTS_UV )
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
#endif`,gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ip=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,Kp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,um=`#if DEPTH_PACKING == 3200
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
}`,fm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,xm=`uniform vec3 diffuse;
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
}`,Mm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,Sm=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,wm=`#define NORMAL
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
}`,Em=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Cm=`#define PHONG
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
}`,Rm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Im=`#define TOON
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
}`,Lm=`#define TOON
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
}`,Dm=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:of,alphahash_pars_fragment:af,alphamap_fragment:lf,alphamap_pars_fragment:cf,alphatest_fragment:hf,alphatest_pars_fragment:df,aomap_fragment:uf,aomap_pars_fragment:ff,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:_f,bsdfs:vf,iridescence_fragment:yf,bumpmap_pars_fragment:xf,clipping_planes_fragment:Mf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:Sf,clipping_planes_vertex:Tf,color_fragment:wf,color_pars_fragment:Ef,color_pars_vertex:Af,color_vertex:Cf,common:Rf,cube_uv_reflection_fragment:Pf,defaultnormal_vertex:If,displacementmap_pars_vertex:Lf,displacementmap_vertex:Df,emissivemap_fragment:Nf,emissivemap_pars_fragment:Uf,colorspace_fragment:Of,colorspace_pars_fragment:Ff,envmap_fragment:Bf,envmap_common_pars_fragment:kf,envmap_pars_fragment:zf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:Jf,envmap_vertex:Vf,fog_vertex:Gf,fog_pars_vertex:Wf,fog_fragment:$f,fog_pars_fragment:Xf,gradientmap_pars_fragment:Kf,lightmap_pars_fragment:qf,lights_lambert_fragment:Yf,lights_lambert_pars_fragment:jf,lights_pars_begin:Zf,lights_toon_fragment:Qf,lights_toon_pars_fragment:ep,lights_phong_fragment:tp,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:op,lights_fragment_end:ap,logdepthbuf_fragment:lp,logdepthbuf_pars_fragment:cp,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:dp,map_fragment:up,map_pars_fragment:fp,map_particle_fragment:pp,map_particle_pars_fragment:mp,metalnessmap_fragment:gp,metalnessmap_pars_fragment:_p,morphinstance_vertex:vp,morphcolor_vertex:yp,morphnormal_vertex:xp,morphtarget_pars_vertex:Mp,morphtarget_vertex:bp,normal_fragment_begin:Sp,normal_fragment_maps:Tp,normal_pars_fragment:wp,normal_pars_vertex:Ep,normal_vertex:Ap,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Rp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Ip,iridescence_pars_fragment:Lp,opaque_fragment:Dp,packing:Np,premultiplied_alpha_fragment:Up,project_vertex:Op,dithering_fragment:Fp,dithering_pars_fragment:Bp,roughnessmap_fragment:kp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Hp,shadowmap_pars_vertex:Vp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Wp,skinbase_vertex:$p,skinning_pars_vertex:Xp,skinning_vertex:Kp,skinnormal_vertex:qp,specularmap_fragment:Yp,specularmap_pars_fragment:jp,tonemapping_fragment:Zp,tonemapping_pars_fragment:Jp,transmission_fragment:Qp,transmission_pars_fragment:em,uv_pars_fragment:tm,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:sm,background_vert:rm,background_frag:om,backgroundCube_vert:am,backgroundCube_frag:lm,cube_vert:cm,cube_frag:hm,depth_vert:dm,depth_frag:um,distanceRGBA_vert:fm,distanceRGBA_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:_m,linedashed_frag:vm,meshbasic_vert:ym,meshbasic_frag:xm,meshlambert_vert:Mm,meshlambert_frag:bm,meshmatcap_vert:Sm,meshmatcap_frag:Tm,meshnormal_vert:wm,meshnormal_frag:Em,meshphong_vert:Am,meshphong_frag:Cm,meshphysical_vert:Rm,meshphysical_frag:Pm,meshtoon_vert:Im,meshtoon_frag:Lm,points_vert:Dm,points_frag:Nm,shadow_vert:Um,shadow_frag:Om,sprite_vert:Fm,sprite_frag:Bm},re={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},bn={basic:{uniforms:Ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Re(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Ut([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Ut([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Ut([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new Re(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Ut([re.points,re.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Ut([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Ut([re.common,re.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Ut([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Ut([re.sprite,re.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Ut([re.common,re.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Ut([re.lights,re.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};bn.physical={uniforms:Ut([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const fr={r:0,b:0,g:0},vi=new Mn,km=new De;function zm(s,e,t,n,i,r,o){const a=new Re(0);let l=r===!0?0:1,c,d,h=null,u=0,p=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function _(x){let y=!1;const E=g(x);E===null?f(a,l):E&&E.isColor&&(f(E,1),y=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,y){const E=g(y);E&&(E.isCubeTexture||E.mapping===Dr)?(d===void 0&&(d=new L(new W(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:is(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Bt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),vi.copy(y.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),d.material.uniforms.envMap.value=E,d.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(vi)),d.material.toneMapped=Ke.getTransfer(E.colorSpace)!==at,(h!==E||u!==E.version||p!==s.toneMapping)&&(d.material.needsUpdate=!0,h=E,u=E.version,p=s.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new L(new Ur(2,2),new di({name:"BackgroundMaterial",uniforms:is(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(E.colorSpace)!==at,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||u!==E.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=E,u=E.version,p=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function f(x,y){x.getRGB(fr,Jc(s)),n.buffers.color.setClear(fr.r,fr.g,fr.b,y,o)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,f(a,l)},render:_,addToRenderList:m,dispose:v}}function Hm(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(b,I,k,F,X){let Y=!1;const $=h(F,k,I);r!==$&&(r=$,c(r.object)),Y=p(b,F,k,X),Y&&g(b,F,k,X),X!==null&&e.update(X,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(b,I,k,F),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function d(b){return s.deleteVertexArray(b)}function h(b,I,k){const F=k.wireframe===!0;let X=n[b.id];X===void 0&&(X={},n[b.id]=X);let Y=X[I.id];Y===void 0&&(Y={},X[I.id]=Y);let $=Y[F];return $===void 0&&($=u(l()),Y[F]=$),$}function u(b){const I=[],k=[],F=[];for(let X=0;X<t;X++)I[X]=0,k[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:F,object:b,attributes:{},index:null}}function p(b,I,k,F){const X=r.attributes,Y=I.attributes;let $=0;const J=k.getAttributes();for(const V in J)if(J[V].location>=0){const fe=X[V];let Me=Y[V];if(Me===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor)),fe===void 0||fe.attribute!==Me||Me&&fe.data!==Me.data)return!0;$++}return r.attributesNum!==$||r.index!==F}function g(b,I,k,F){const X={},Y=I.attributes;let $=0;const J=k.getAttributes();for(const V in J)if(J[V].location>=0){let fe=Y[V];fe===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(fe=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(fe=b.instanceColor));const Me={};Me.attribute=fe,fe&&fe.data&&(Me.data=fe.data),X[V]=Me,$++}r.attributes=X,r.attributesNum=$,r.index=F}function _(){const b=r.newAttributes;for(let I=0,k=b.length;I<k;I++)b[I]=0}function m(b){f(b,0)}function f(b,I){const k=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;k[b]=1,F[b]===0&&(s.enableVertexAttribArray(b),F[b]=1),X[b]!==I&&(s.vertexAttribDivisor(b,I),X[b]=I)}function v(){const b=r.newAttributes,I=r.enabledAttributes;for(let k=0,F=I.length;k<F;k++)I[k]!==b[k]&&(s.disableVertexAttribArray(k),I[k]=0)}function x(b,I,k,F,X,Y,$){$===!0?s.vertexAttribIPointer(b,I,k,X,Y):s.vertexAttribPointer(b,I,k,F,X,Y)}function y(b,I,k,F){_();const X=F.attributes,Y=k.getAttributes(),$=I.defaultAttributeValues;for(const J in Y){const V=Y[J];if(V.location>=0){let ie=X[J];if(ie===void 0&&(J==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),J==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor)),ie!==void 0){const fe=ie.normalized,Me=ie.itemSize,He=e.get(ie);if(He===void 0)continue;const ct=He.buffer,q=He.type,se=He.bytesPerElement,ve=q===s.INT||q===s.UNSIGNED_INT||ie.gpuType===xa;if(ie.isInterleavedBufferAttribute){const le=ie.data,Ee=le.stride,Qe=ie.offset;if(le.isInstancedInterleavedBuffer){for(let Ce=0;Ce<V.locationSize;Ce++)f(V.location+Ce,le.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)m(V.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,ct);for(let Ce=0;Ce<V.locationSize;Ce++)x(V.location+Ce,Me/V.locationSize,q,fe,Ee*se,(Qe+Me/V.locationSize*Ce)*se,ve)}else{if(ie.isInstancedBufferAttribute){for(let le=0;le<V.locationSize;le++)f(V.location+le,ie.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let le=0;le<V.locationSize;le++)m(V.location+le);s.bindBuffer(s.ARRAY_BUFFER,ct);for(let le=0;le<V.locationSize;le++)x(V.location+le,Me/V.locationSize,q,fe,Me*se,Me/V.locationSize*le*se,ve)}}else if($!==void 0){const fe=$[J];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(V.location,fe);break;case 3:s.vertexAttrib3fv(V.location,fe);break;case 4:s.vertexAttrib4fv(V.location,fe);break;default:s.vertexAttrib1fv(V.location,fe)}}}}v()}function E(){P();for(const b in n){const I=n[b];for(const k in I){const F=I[k];for(const X in F)d(F[X].object),delete F[X];delete I[k]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;const I=n[b.id];for(const k in I){const F=I[k];for(const X in F)d(F[X].object),delete F[X];delete I[k]}delete n[b.id]}function C(b){for(const I in n){const k=n[I];if(k[b.id]===void 0)continue;const F=k[b.id];for(const X in F)d(F[X].object),delete F[X];delete k[b.id]}}function P(){T(),o=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Vm(s,e,t){let n;function i(c){n=c}function r(c,d){s.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,h){h!==0&&(s.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function a(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let p=0;for(let g=0;g<h;g++)p+=d[g];t.update(p,n,1)}function l(c,d,h,u){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*u[_];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Gm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==on&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const P=C===Bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==$n&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==vn&&!P)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:E,maxSamples:w}}function Wm(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new ii,a=new Ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||n!==0||i;return i=u,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,f=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?d(null):c();else{const v=r?0:n,x=v*4;let y=f.clippingState||null;l.value=y,y=d(g,u,x,p);for(let E=0;E!==x;++E)y[E]=t[E];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,p,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,y=p;x!==_;++x,y+=4)o.copy(h[x]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function $m(s){let e=new WeakMap;function t(o,a){return a===Oo?o.mapping=Ji:a===Fo&&(o.mapping=Qi),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Oo||a===Fo)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ou(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Xi=4,Xl=[.125,.215,.35,.446,.526,.582],Ti=20,fo=new Fa,Kl=new Re;let po=null,mo=0,go=0,_o=!1;const bi=(1+Math.sqrt(5))/2,Gi=1/bi,ql=[new R(-bi,Gi,0),new R(bi,Gi,0),new R(-Gi,0,bi),new R(Gi,0,bi),new R(0,bi,-Gi),new R(0,bi,Gi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Xm=new R;class Yl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=Xm}=r;po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(po,mo,go),this._renderer.xr.enabled=_o,e.scissorTest=!1,pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===Qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),po=this._renderer.getRenderTarget(),mo=this._renderer.getActiveCubeFace(),go=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:Bs,format:on,colorSpace:Ht,depthBuffer:!1},i=jl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Km(r)),this._blurMaterial=qm(r,e,t)}return i}_compileMaterial(e){const t=new L(this._lodPlanes[0],e);this._renderer.compile(t,fo)}_sceneToCubeUV(e,t,n,i,r){const l=new Ot(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Kl),h.toneMapping=ci,h.autoClear=!1;const g=new an({name:"PMREM.Background",side:Bt,depthWrite:!1,depthTest:!1}),_=new L(new W,g);let m=!1;const f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,m=!0):(g.color.copy(Kl),m=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[v]));const y=this._cubeSize;pr(i,x*y,v>2?y:0,y,y),h.setRenderTarget(i),m&&h.render(_,l),h.render(e,l)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=p,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Ji||e.mapping===Qi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new L(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;pr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,fo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ql[(i-r-1)%ql.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new L(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ti-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):Ti;m>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ti}`);const f=[];let v=0;for(let C=0;C<Ti;++C){const P=C/_,T=Math.exp(-P*P/2);f.push(T),C===0?v+=T:C<m&&(v+=2*T)}for(let C=0;C<f.length;C++)f[C]=f[C]/v;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-n;const y=this._sizeLods[i],E=3*y*(i>x-Xi?i-x+Xi:0),w=4*(this._cubeSize-y);pr(t,E,w,3*y,2*y),l.setRenderTarget(t),l.render(h,fo)}}function Km(s){const e=[],t=[],n=[];let i=s;const r=s-Xi+1+Xl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Xi?l=Xl[o-s+Xi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*p),x=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let w=0;w<p;w++){const C=w%3*2/3-1,P=w>2?0:-1,T=[C,P,0,C+2/3,P,0,C+2/3,P+1,0,C,P,0,C+2/3,P+1,0,C,P+1,0];v.set(T,_*g*w),x.set(u,m*g*w);const b=[w,w,w,w,w,w];y.set(b,f*g*w)}const E=new Lt;E.setAttribute("position",new zt(v,_)),E.setAttribute("uv",new zt(x,m)),E.setAttribute("faceIndex",new zt(y,f)),e.push(E),i>Xi&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jl(s,e,t){const n=new Ei(s,e,t);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function pr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function qm(s,e,t){const n=new Float32Array(Ti),i=new R(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:za(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Zl(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:za(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Jl(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function za(){return`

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
	`}function Ym(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Oo||l===Fo,d=l===Ji||l===Qi;if(c||d){let h=e.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Yl(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||d&&p&&i(p)?(t===null&&(t=new Yl(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jm(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Mi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Zm(s,e,t,n){const i={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(h,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const p in u)e.update(u[p],s.ARRAY_BUFFER)}function c(h){const u=[],p=h.index,g=h.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let x=0,y=v.length;x<y;x+=3){const E=v[x+0],w=v[x+1],C=v[x+2];u.push(E,w,w,C,C,E)}}else if(g!==void 0){const v=g.array;_=g.version;for(let x=0,y=v.length/3-1;x<y;x+=3){const E=x+0,w=x+1,C=x+2;u.push(E,w,w,C,C,E)}}else return;const m=new(Kc(u)?Zc:jc)(u,1);m.version=_;const f=r.get(h);f&&e.remove(f),r.set(h,m)}function d(h){const u=r.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:d}}function Jm(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){s.drawElements(n,p,r,u*o),t.update(p,n,1)}function c(u,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,u*o,g),t.update(p,n,g))}function d(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function h(u,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<u.length;f++)c(u[f]/o,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*_[v];t.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Qm(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function e0(s,e,t){const n=new WeakMap,i=new et;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let b=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var p=b;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let E=a.attributes.position.count*y,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const C=new Float32Array(E*w*4*h),P=new qc(C,E,w,h);P.type=vn,P.needsUpdate=!0;const T=y*4;for(let I=0;I<h;I++){const k=f[I],F=v[I],X=x[I],Y=E*w*4*I;for(let $=0;$<k.count;$++){const J=$*T;g===!0&&(i.fromBufferAttribute(k,$),C[Y+J+0]=i.x,C[Y+J+1]=i.y,C[Y+J+2]=i.z,C[Y+J+3]=0),_===!0&&(i.fromBufferAttribute(F,$),C[Y+J+4]=i.x,C[Y+J+5]=i.y,C[Y+J+6]=i.z,C[Y+J+7]=0),m===!0&&(i.fromBufferAttribute(X,$),C[Y+J+8]=i.x,C[Y+J+9]=i.y,C[Y+J+10]=i.z,C[Y+J+11]=X.itemSize===4?i.w:1)}}u={count:h,texture:P,size:new Te(E,w)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function t0(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,h=e.get(l,d);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const dh=new St,Ql=new rh(1,1),uh=new qc,fh=new Gd,ph=new eh,ec=[],tc=[],nc=new Float32Array(16),ic=new Float32Array(9),sc=new Float32Array(4);function us(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=ec[i];if(r===void 0&&(r=new Float32Array(i),ec[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Tt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Or(s,e){let t=tc[e];t===void 0&&(t=new Int32Array(e),tc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function n0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function i0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2fv(this.addr,e),wt(t,e)}}function s0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;s.uniform3fv(this.addr,e),wt(t,e)}}function r0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4fv(this.addr,e),wt(t,e)}}function o0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;sc.set(n),s.uniformMatrix2fv(this.addr,!1,sc),wt(t,n)}}function a0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;ic.set(n),s.uniformMatrix3fv(this.addr,!1,ic),wt(t,n)}}function l0(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Tt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Tt(t,n))return;nc.set(n),s.uniformMatrix4fv(this.addr,!1,nc),wt(t,n)}}function c0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function h0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2iv(this.addr,e),wt(t,e)}}function d0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;s.uniform3iv(this.addr,e),wt(t,e)}}function u0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4iv(this.addr,e),wt(t,e)}}function f0(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function p0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;s.uniform2uiv(this.addr,e),wt(t,e)}}function m0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;s.uniform3uiv(this.addr,e),wt(t,e)}}function g0(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;s.uniform4uiv(this.addr,e),wt(t,e)}}function _0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ql.compareFunction=$c,r=Ql):r=dh,t.setTexture2D(e||r,i)}function v0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||fh,i)}function y0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ph,i)}function x0(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||uh,i)}function M0(s){switch(s){case 5126:return n0;case 35664:return i0;case 35665:return s0;case 35666:return r0;case 35674:return o0;case 35675:return a0;case 35676:return l0;case 5124:case 35670:return c0;case 35667:case 35671:return h0;case 35668:case 35672:return d0;case 35669:case 35673:return u0;case 5125:return f0;case 36294:return p0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return y0;case 36289:case 36303:case 36311:case 36292:return x0}}function b0(s,e){s.uniform1fv(this.addr,e)}function S0(s,e){const t=us(e,this.size,2);s.uniform2fv(this.addr,t)}function T0(s,e){const t=us(e,this.size,3);s.uniform3fv(this.addr,t)}function w0(s,e){const t=us(e,this.size,4);s.uniform4fv(this.addr,t)}function E0(s,e){const t=us(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function A0(s,e){const t=us(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function C0(s,e){const t=us(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function R0(s,e){s.uniform1iv(this.addr,e)}function P0(s,e){s.uniform2iv(this.addr,e)}function I0(s,e){s.uniform3iv(this.addr,e)}function L0(s,e){s.uniform4iv(this.addr,e)}function D0(s,e){s.uniform1uiv(this.addr,e)}function N0(s,e){s.uniform2uiv(this.addr,e)}function U0(s,e){s.uniform3uiv(this.addr,e)}function O0(s,e){s.uniform4uiv(this.addr,e)}function F0(s,e,t){const n=this.cache,i=e.length,r=Or(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||dh,r[o])}function B0(s,e,t){const n=this.cache,i=e.length,r=Or(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||fh,r[o])}function k0(s,e,t){const n=this.cache,i=e.length,r=Or(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||ph,r[o])}function z0(s,e,t){const n=this.cache,i=e.length,r=Or(t,i);Tt(n,r)||(s.uniform1iv(this.addr,r),wt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||uh,r[o])}function H0(s){switch(s){case 5126:return b0;case 35664:return S0;case 35665:return T0;case 35666:return w0;case 35674:return E0;case 35675:return A0;case 35676:return C0;case 5124:case 35670:return R0;case 35667:case 35671:return P0;case 35668:case 35672:return I0;case 35669:case 35673:return L0;case 5125:return D0;case 36294:return N0;case 36295:return U0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return z0}}class V0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=M0(t.type)}}class G0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=H0(t.type)}}class W0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const vo=/(\w+)(\])?(\[|\.)?/g;function rc(s,e){s.seq.push(e),s.map[e.id]=e}function $0(s,e,t){const n=s.name,i=n.length;for(vo.lastIndex=0;;){const r=vo.exec(n),o=vo.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){rc(t,c===void 0?new V0(a,s,e):new G0(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new W0(a),rc(t,h)),t=h}}}class Tr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);$0(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function oc(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const X0=37297;let K0=0;function q0(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const ac=new Ue;function Y0(s){Ke._getMatrix(ac,Ke.workingColorSpace,s);const e=`mat3( ${ac.elements.map(t=>t.toFixed(4))} )`;switch(Ke.getTransfer(s)){case Cr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function lc(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+q0(s.getShaderSource(e),o)}else return i}function j0(s,e){const t=Y0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Z0(s,e){let t;switch(e){case Qh:t="Linear";break;case ed:t="Reinhard";break;case td:t="Cineon";break;case Ic:t="ACESFilmic";break;case id:t="AgX";break;case sd:t="Neutral";break;case nd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mr=new R;function J0(){Ke.getLuminanceCoefficients(mr);const s=mr.x.toFixed(4),e=mr.y.toFixed(4),t=mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Es).join(`
`)}function eg(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function tg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Es(s){return s!==""}function cc(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function ma(s){return s.replace(ng,sg)}const ig=new Map;function sg(s,e){let t=Fe[e];if(t===void 0){const n=ig.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ma(t)}const rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dc(s){return s.replace(rg,og)}function og(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function uc(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ag(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Cc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Rc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function lg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ji:case Qi:e="ENVMAP_TYPE_CUBE";break;case Dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Qi:e="ENVMAP_MODE_REFRACTION";break}return e}function hg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Pc:e="ENVMAP_BLENDING_MULTIPLY";break;case Zh:e="ENVMAP_BLENDING_MIX";break;case Jh:e="ENVMAP_BLENDING_ADD";break}return e}function dg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ug(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ag(t),c=lg(t),d=cg(t),h=hg(t),u=dg(t),p=Q0(t),g=eg(r),_=i.createProgram();let m,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Es).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Es).join(`
`),f.length>0&&(f+=`
`)):(m=[uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Es).join(`
`),f=[uc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?Fe.tonemapping_pars_fragment:"",t.toneMapping!==ci?Z0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,j0("linearToOutputTexel",t.outputColorSpace),J0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Es).join(`
`)),o=ma(o),o=cc(o,t),o=hc(o,t),a=ma(a),a=cc(a,t),a=hc(a,t),o=dc(o),a=dc(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=v+m+o,y=v+f+a,E=oc(i,i.VERTEX_SHADER,x),w=oc(i,i.FRAGMENT_SHADER,y);i.attachShader(_,E),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(I){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(E).trim(),X=i.getShaderInfoLog(w).trim();let Y=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Y=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,E,w);else{const J=lc(i,E,"vertex"),V=lc(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+J+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||X==="")&&($=!1);$&&(I.diagnostics={runnable:Y,programLog:k,vertexShader:{log:F,prefix:m},fragmentShader:{log:X,prefix:f}})}i.deleteShader(E),i.deleteShader(w),P=new Tr(i,_),T=tg(i,_)}let P;this.getUniforms=function(){return P===void 0&&C(this),P};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,X0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=K0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=w,this}let fg=0;class pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new mg(e),t.set(e,n)),n}}class mg{constructor(e){this.id=fg++,this.code=e,this.usedTimes=0}}function gg(s,e,t,n,i,r,o){const a=new Ra,l=new pg,c=new Set,d=[],h=i.logarithmicDepthBuffer,u=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,b,I,k,F){const X=k.fog,Y=F.geometry,$=T.isMeshStandardMaterial?k.environment:null,J=(T.isMeshStandardMaterial?t:e).get(T.envMap||$),V=J&&J.mapping===Dr?J.image.height:null,ie=g[T.type];T.precision!==null&&(p=i.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const fe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Me=fe!==void 0?fe.length:0;let He=0;Y.morphAttributes.position!==void 0&&(He=1),Y.morphAttributes.normal!==void 0&&(He=2),Y.morphAttributes.color!==void 0&&(He=3);let ct,q,se,ve;if(ie){const it=bn[ie];ct=it.vertexShader,q=it.fragmentShader}else ct=T.vertexShader,q=T.fragmentShader,l.update(T),se=l.getVertexShaderID(T),ve=l.getFragmentShaderID(T);const le=s.getRenderTarget(),Ee=s.state.buffers.depth.getReversed(),Qe=F.isInstancedMesh===!0,Ce=F.isBatchedMesh===!0,yt=!!T.map,gt=!!T.matcap,Ge=!!J,D=!!T.aoMap,Qt=!!T.lightMap,We=!!T.bumpMap,$e=!!T.normalMap,be=!!T.displacementMap,ut=!!T.emissiveMap,xe=!!T.metalnessMap,A=!!T.roughnessMap,M=T.anisotropy>0,B=T.clearcoat>0,j=T.dispersion>0,Q=T.iridescence>0,K=T.sheen>0,ye=T.transmission>0,ce=M&&!!T.anisotropyMap,pe=B&&!!T.clearcoatMap,Ye=B&&!!T.clearcoatNormalMap,ne=B&&!!T.clearcoatRoughnessMap,me=Q&&!!T.iridescenceMap,Ae=Q&&!!T.iridescenceThicknessMap,Pe=K&&!!T.sheenColorMap,ge=K&&!!T.sheenRoughnessMap,Xe=!!T.specularMap,Oe=!!T.specularColorMap,dt=!!T.specularIntensityMap,N=ye&&!!T.transmissionMap,oe=ye&&!!T.thicknessMap,G=!!T.gradientMap,Z=!!T.alphaMap,de=T.alphaTest>0,he=!!T.alphaHash,Ne=!!T.extensions;let _t=ci;T.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(_t=s.toneMapping);const Rt={shaderID:ie,shaderType:T.type,shaderName:T.name,vertexShader:ct,fragmentShader:q,defines:T.defines,customVertexShaderID:se,customFragmentShaderID:ve,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&F._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&F.instanceColor!==null,instancingMorph:Qe&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:le===null?s.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ht,alphaToCoverage:!!T.alphaToCoverage,map:yt,matcap:gt,envMap:Ge,envMapMode:Ge&&J.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:Qt,bumpMap:We,normalMap:$e,displacementMap:u&&be,emissiveMap:ut,normalMapObjectSpace:$e&&T.normalMapType===hd,normalMapTangentSpace:$e&&T.normalMapType===Wc,metalnessMap:xe,roughnessMap:A,anisotropy:M,anisotropyMap:ce,clearcoat:B,clearcoatMap:pe,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ne,dispersion:j,iridescence:Q,iridescenceMap:me,iridescenceThicknessMap:Ae,sheen:K,sheenColorMap:Pe,sheenRoughnessMap:ge,specularMap:Xe,specularColorMap:Oe,specularIntensityMap:dt,transmission:ye,transmissionMap:N,thicknessMap:oe,gradientMap:G,opaque:T.transparent===!1&&T.blending===Ki&&T.alphaToCoverage===!1,alphaMap:Z,alphaTest:de,alphaHash:he,combine:T.combine,mapUv:yt&&_(T.map.channel),aoMapUv:D&&_(T.aoMap.channel),lightMapUv:Qt&&_(T.lightMap.channel),bumpMapUv:We&&_(T.bumpMap.channel),normalMapUv:$e&&_(T.normalMap.channel),displacementMapUv:be&&_(T.displacementMap.channel),emissiveMapUv:ut&&_(T.emissiveMap.channel),metalnessMapUv:xe&&_(T.metalnessMap.channel),roughnessMapUv:A&&_(T.roughnessMap.channel),anisotropyMapUv:ce&&_(T.anisotropyMap.channel),clearcoatMapUv:pe&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:ge&&_(T.sheenRoughnessMap.channel),specularMapUv:Xe&&_(T.specularMap.channel),specularColorMapUv:Oe&&_(T.specularColorMap.channel),specularIntensityMapUv:dt&&_(T.specularIntensityMap.channel),transmissionMapUv:N&&_(T.transmissionMap.channel),thicknessMapUv:oe&&_(T.thicknessMap.channel),alphaMapUv:Z&&_(T.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&($e||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(yt||Z),fog:!!X,useFog:T.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ee,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:He,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:_t,decodeVideoTexture:yt&&T.map.isVideoTexture===!0&&Ke.getTransfer(T.map.colorSpace)===at,decodeVideoTextureEmissive:ut&&T.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(T.emissiveMap.colorSpace)===at,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===$t,flipSided:T.side===Bt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ne&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&T.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function f(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const I in T.defines)b.push(I),b.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(v(b,T),x(b,T),b.push(s.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function v(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function x(T,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),T.push(a.mask)}function y(T){const b=g[T.type];let I;if(b){const k=bn[b];I=nu.clone(k.uniforms)}else I=T.uniforms;return I}function E(T,b){let I;for(let k=0,F=d.length;k<F;k++){const X=d[k];if(X.cacheKey===b){I=X,++I.usedTimes;break}}return I===void 0&&(I=new ug(s,b,T,r),d.push(I)),I}function w(T){if(--T.usedTimes===0){const b=d.indexOf(T);d[b]=d[d.length-1],d.pop(),T.destroy()}}function C(T){l.remove(T)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:d,dispose:P}}function _g(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function vg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function fc(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function pc(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,u,p,g,_,m){let f=s[e];return f===void 0?(f={id:h.id,object:h,geometry:u,material:p,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},s[e]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=p,f.groupOrder=g,f.renderOrder=h.renderOrder,f.z=_,f.group=m),e++,f}function a(h,u,p,g,_,m){const f=o(h,u,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function l(h,u,p,g,_,m){const f=o(h,u,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function c(h,u){t.length>1&&t.sort(h||vg),n.length>1&&n.sort(u||fc),i.length>1&&i.sort(u||fc)}function d(){for(let h=e,u=s.length;h<u;h++){const p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:d,sort:c}}function yg(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new pc,s.set(n,[o])):i>=r.length?(o=new pc,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function xg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Re};break;case"SpotLight":t={position:new R,direction:new R,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function Mg(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let bg=0;function Sg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Tg(s){const e=new xg,t=Mg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new De,o=new De;function a(c){let d=0,h=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,v=0,x=0,y=0,E=0,w=0,C=0;c.sort(Sg);for(let T=0,b=c.length;T<b;T++){const I=c[T],k=I.color,F=I.intensity,X=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=k.r*F,h+=k.g*F,u+=k.b*F;else if(I.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(I.sh.coefficients[$],F);C++}else if(I.isDirectionalLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const J=I.shadow,V=t.get(I);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=Y,n.directionalShadowMatrix[p]=I.shadow.matrix,v++}n.directional[p]=$,p++}else if(I.isSpotLight){const $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(k).multiplyScalar(F),$.distance=X,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[_]=$;const J=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,J.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=J.matrix,I.castShadow){const V=t.get(I);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=Y,y++}_++}else if(I.isRectAreaLight){const $=e.get(I);$.color.copy(k).multiplyScalar(F),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=$,m++}else if(I.isPointLight){const $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){const J=I.shadow,V=t.get(I);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=I.shadow.matrix,x++}n.point[g]=$,g++}else if(I.isHemisphereLight){const $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(F),$.groundColor.copy(I.groundColor).multiplyScalar(F),n.hemi[f]=$,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==v||P.numPointShadows!==x||P.numSpotShadows!==y||P.numSpotMaps!==E||P.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,P.directionalLength=p,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=v,P.numPointShadows=x,P.numSpotShadows=y,P.numSpotMaps=E,P.numLightProbes=C,n.version=bg++)}function l(c,d){let h=0,u=0,p=0,g=0,_=0;const m=d.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){const x=c[f];if(x.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(x.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),u++}else if(x.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function mc(s){const e=new Tg(s),t=[],n=[];function i(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function wg(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new mc(s),e.set(i,[a])):r>=o.length?(a=new mc(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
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
}`;function Cg(s,e,t){let n=new Da;const i=new Te,r=new Te,o=new et,a=new xu({depthPacking:cd}),l=new Mu,c={},d=t.maxTextureSize,h={[Wn]:Bt,[Bt]:Wn,[$t]:$t},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Eg,fragmentShader:Ag}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Lt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new L(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let f=this.type;this.render=function(w,C,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const T=s.getRenderTarget(),b=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),k=s.state;k.setBlending(li),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const F=f!==Nn&&this.type===Nn,X=f===Nn&&this.type!==Nn;for(let Y=0,$=w.length;Y<$;Y++){const J=w[Y],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const ie=V.getFrameExtents();if(i.multiply(ie),r.copy(V.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/ie.x),i.x=r.x*ie.x,V.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/ie.y),i.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||F===!0||X===!0){const Me=this.type!==Nn?{minFilter:kt,magFilter:kt}:{};V.map!==null&&V.map.dispose(),V.map=new Ei(i.x,i.y,Me),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const fe=V.getViewportCount();for(let Me=0;Me<fe;Me++){const He=V.getViewport(Me);o.set(r.x*He.x,r.y*He.y,r.x*He.z,r.y*He.w),k.viewport(o),V.updateMatrices(J,Me),n=V.getFrustum(),y(C,P,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===Nn&&v(V,P),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(T,b,I)};function v(w,C){const P=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Ei(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(C,null,P,u,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(C,null,P,p,_,null)}function x(w,C,P,T){let b=null;const I=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=P.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const k=b.uuid,F=C.uuid;let X=c[k];X===void 0&&(X={},c[k]=X);let Y=X[F];Y===void 0&&(Y=b.clone(),X[F]=Y,C.addEventListener("dispose",E)),b=Y}if(b.visible=C.visible,b.wireframe=C.wireframe,T===Nn?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:h[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const k=s.properties.get(b);k.light=P}return b}function y(w,C,P,T,b){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===Nn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const F=e.update(w),X=w.material;if(Array.isArray(X)){const Y=F.groups;for(let $=0,J=Y.length;$<J;$++){const V=Y[$],ie=X[V.materialIndex];if(ie&&ie.visible){const fe=x(w,ie,T,b);w.onBeforeShadow(s,w,C,P,F,fe,V),s.renderBufferDirect(P,null,F,fe,w,V),w.onAfterShadow(s,w,C,P,F,fe,V)}}}else if(X.visible){const Y=x(w,X,T,b);w.onBeforeShadow(s,w,C,P,F,Y,null),s.renderBufferDirect(P,null,F,Y,w,null),w.onAfterShadow(s,w,C,P,F,Y,null)}}const k=w.children;for(let F=0,X=k.length;F<X;F++)y(k[F],C,P,T,b)}function E(w){w.target.removeEventListener("dispose",E);for(const P in c){const T=c[P],b=w.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const Rg={[Ro]:Po,[Io]:No,[Lo]:Uo,[Zi]:Do,[Po]:Ro,[No]:Io,[Uo]:Lo,[Do]:Zi};function Pg(s,e){function t(){let N=!1;const oe=new et;let G=null;const Z=new et(0,0,0,0);return{setMask:function(de){G!==de&&!N&&(s.colorMask(de,de,de,de),G=de)},setLocked:function(de){N=de},setClear:function(de,he,Ne,_t,Rt){Rt===!0&&(de*=_t,he*=_t,Ne*=_t),oe.set(de,he,Ne,_t),Z.equals(oe)===!1&&(s.clearColor(de,he,Ne,_t),Z.copy(oe))},reset:function(){N=!1,G=null,Z.set(-1,0,0,0)}}}function n(){let N=!1,oe=!1,G=null,Z=null,de=null;return{setReversed:function(he){if(oe!==he){const Ne=e.get("EXT_clip_control");oe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);const _t=de;de=null,this.setClear(_t)}oe=he},getReversed:function(){return oe},setTest:function(he){he?le(s.DEPTH_TEST):Ee(s.DEPTH_TEST)},setMask:function(he){G!==he&&!N&&(s.depthMask(he),G=he)},setFunc:function(he){if(oe&&(he=Rg[he]),Z!==he){switch(he){case Ro:s.depthFunc(s.NEVER);break;case Po:s.depthFunc(s.ALWAYS);break;case Io:s.depthFunc(s.LESS);break;case Zi:s.depthFunc(s.LEQUAL);break;case Lo:s.depthFunc(s.EQUAL);break;case Do:s.depthFunc(s.GEQUAL);break;case No:s.depthFunc(s.GREATER);break;case Uo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=he}},setLocked:function(he){N=he},setClear:function(he){de!==he&&(oe&&(he=1-he),s.clearDepth(he),de=he)},reset:function(){N=!1,G=null,Z=null,de=null,oe=!1}}}function i(){let N=!1,oe=null,G=null,Z=null,de=null,he=null,Ne=null,_t=null,Rt=null;return{setTest:function(it){N||(it?le(s.STENCIL_TEST):Ee(s.STENCIL_TEST))},setMask:function(it){oe!==it&&!N&&(s.stencilMask(it),oe=it)},setFunc:function(it,ln,An){(G!==it||Z!==ln||de!==An)&&(s.stencilFunc(it,ln,An),G=it,Z=ln,de=An)},setOp:function(it,ln,An){(he!==it||Ne!==ln||_t!==An)&&(s.stencilOp(it,ln,An),he=it,Ne=ln,_t=An)},setLocked:function(it){N=it},setClear:function(it){Rt!==it&&(s.clearStencil(it),Rt=it)},reset:function(){N=!1,oe=null,G=null,Z=null,de=null,he=null,Ne=null,_t=null,Rt=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,x=null,y=null,E=null,w=null,C=new Re(0,0,0),P=0,T=!1,b=null,I=null,k=null,F=null,X=null;const Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,J=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),$=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),$=J>=2);let ie=null,fe={};const Me=s.getParameter(s.SCISSOR_BOX),He=s.getParameter(s.VIEWPORT),ct=new et().fromArray(Me),q=new et().fromArray(He);function se(N,oe,G,Z){const de=new Uint8Array(4),he=s.createTexture();s.bindTexture(N,he),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ne=0;Ne<G;Ne++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(oe+Ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return he}const ve={};ve[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),ve[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ve[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(s.DEPTH_TEST),o.setFunc(Zi),We(!1),$e(Ya),le(s.CULL_FACE),D(li);function le(N){d[N]!==!0&&(s.enable(N),d[N]=!0)}function Ee(N){d[N]!==!1&&(s.disable(N),d[N]=!1)}function Qe(N,oe){return h[N]!==oe?(s.bindFramebuffer(N,oe),h[N]=oe,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=oe),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ce(N,oe){let G=p,Z=!1;if(N){G=u.get(oe),G===void 0&&(G=[],u.set(oe,G));const de=N.textures;if(G.length!==de.length||G[0]!==s.COLOR_ATTACHMENT0){for(let he=0,Ne=de.length;he<Ne;he++)G[he]=s.COLOR_ATTACHMENT0+he;G.length=de.length,Z=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,Z=!0);Z&&s.drawBuffers(G)}function yt(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const gt={[Si]:s.FUNC_ADD,[Nh]:s.FUNC_SUBTRACT,[Uh]:s.FUNC_REVERSE_SUBTRACT};gt[Oh]=s.MIN,gt[Fh]=s.MAX;const Ge={[Bh]:s.ZERO,[kh]:s.ONE,[zh]:s.SRC_COLOR,[Ao]:s.SRC_ALPHA,[Xh]:s.SRC_ALPHA_SATURATE,[Wh]:s.DST_COLOR,[Vh]:s.DST_ALPHA,[Hh]:s.ONE_MINUS_SRC_COLOR,[Co]:s.ONE_MINUS_SRC_ALPHA,[$h]:s.ONE_MINUS_DST_COLOR,[Gh]:s.ONE_MINUS_DST_ALPHA,[Kh]:s.CONSTANT_COLOR,[qh]:s.ONE_MINUS_CONSTANT_COLOR,[Yh]:s.CONSTANT_ALPHA,[jh]:s.ONE_MINUS_CONSTANT_ALPHA};function D(N,oe,G,Z,de,he,Ne,_t,Rt,it){if(N===li){_===!0&&(Ee(s.BLEND),_=!1);return}if(_===!1&&(le(s.BLEND),_=!0),N!==Dh){if(N!==m||it!==T){if((f!==Si||y!==Si)&&(s.blendEquation(s.FUNC_ADD),f=Si,y=Si),it)switch(N){case Ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ja:s.blendFunc(s.ONE,s.ONE);break;case Za:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ja:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ja:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Za:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ja:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,x=null,E=null,w=null,C.set(0,0,0),P=0,m=N,T=it}return}de=de||oe,he=he||G,Ne=Ne||Z,(oe!==f||de!==y)&&(s.blendEquationSeparate(gt[oe],gt[de]),f=oe,y=de),(G!==v||Z!==x||he!==E||Ne!==w)&&(s.blendFuncSeparate(Ge[G],Ge[Z],Ge[he],Ge[Ne]),v=G,x=Z,E=he,w=Ne),(_t.equals(C)===!1||Rt!==P)&&(s.blendColor(_t.r,_t.g,_t.b,Rt),C.copy(_t),P=Rt),m=N,T=!1}function Qt(N,oe){N.side===$t?Ee(s.CULL_FACE):le(s.CULL_FACE);let G=N.side===Bt;oe&&(G=!G),We(G),N.blending===Ki&&N.transparent===!1?D(li):D(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);const Z=N.stencilWrite;a.setTest(Z),Z&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?le(s.SAMPLE_ALPHA_TO_COVERAGE):Ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function We(N){b!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),b=N)}function $e(N){N!==Ih?(le(s.CULL_FACE),N!==I&&(N===Ya?s.cullFace(s.BACK):N===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ee(s.CULL_FACE),I=N}function be(N){N!==k&&($&&s.lineWidth(N),k=N)}function ut(N,oe,G){N?(le(s.POLYGON_OFFSET_FILL),(F!==oe||X!==G)&&(s.polygonOffset(oe,G),F=oe,X=G)):Ee(s.POLYGON_OFFSET_FILL)}function xe(N){N?le(s.SCISSOR_TEST):Ee(s.SCISSOR_TEST)}function A(N){N===void 0&&(N=s.TEXTURE0+Y-1),ie!==N&&(s.activeTexture(N),ie=N)}function M(N,oe,G){G===void 0&&(ie===null?G=s.TEXTURE0+Y-1:G=ie);let Z=fe[G];Z===void 0&&(Z={type:void 0,texture:void 0},fe[G]=Z),(Z.type!==N||Z.texture!==oe)&&(ie!==G&&(s.activeTexture(G),ie=G),s.bindTexture(N,oe||ve[N]),Z.type=N,Z.texture=oe)}function B(){const N=fe[ie];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function j(){try{s.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{s.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{s.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{s.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function pe(){try{s.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ye(){try{s.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ne(){try{s.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function me(){try{s.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{s.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(N){ct.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),ct.copy(N))}function ge(N){q.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),q.copy(N))}function Xe(N,oe){let G=c.get(oe);G===void 0&&(G=new WeakMap,c.set(oe,G));let Z=G.get(N);Z===void 0&&(Z=s.getUniformBlockIndex(oe,N.name),G.set(N,Z))}function Oe(N,oe){const Z=c.get(oe).get(N);l.get(oe)!==Z&&(s.uniformBlockBinding(oe,Z,N.__bindingPointIndex),l.set(oe,Z))}function dt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},ie=null,fe={},h={},u=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,x=null,y=null,E=null,w=null,C=new Re(0,0,0),P=0,T=!1,b=null,I=null,k=null,F=null,X=null,ct.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:le,disable:Ee,bindFramebuffer:Qe,drawBuffers:Ce,useProgram:yt,setBlending:D,setMaterial:Qt,setFlipSided:We,setCullFace:$e,setLineWidth:be,setPolygonOffset:ut,setScissorTest:xe,activeTexture:A,bindTexture:M,unbindTexture:B,compressedTexImage2D:j,compressedTexImage3D:Q,texImage2D:me,texImage3D:Ae,updateUBOMapping:Xe,uniformBlockBinding:Oe,texStorage2D:Ye,texStorage3D:ne,texSubImage2D:K,texSubImage3D:ye,compressedTexSubImage2D:ce,compressedTexSubImage3D:pe,scissor:Pe,viewport:ge,reset:dt}}function Ig(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,d=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return p?new OffscreenCanvas(A,M):Us("canvas")}function _(A,M,B){let j=1;const Q=xe(A);if((Q.width>B||Q.height>B)&&(j=B/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const K=Math.floor(j*Q.width),ye=Math.floor(j*Q.height);h===void 0&&(h=g(K,ye));const ce=M?g(K,ye):h;return ce.width=K,ce.height=ye,ce.getContext("2d").drawImage(A,0,0,K,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+ye+")."),ce}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function f(A){s.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(A,M,B,j,Q=!1){if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=M;if(M===s.RED&&(B===s.FLOAT&&(K=s.R32F),B===s.HALF_FLOAT&&(K=s.R16F),B===s.UNSIGNED_BYTE&&(K=s.R8)),M===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.R8UI),B===s.UNSIGNED_SHORT&&(K=s.R16UI),B===s.UNSIGNED_INT&&(K=s.R32UI),B===s.BYTE&&(K=s.R8I),B===s.SHORT&&(K=s.R16I),B===s.INT&&(K=s.R32I)),M===s.RG&&(B===s.FLOAT&&(K=s.RG32F),B===s.HALF_FLOAT&&(K=s.RG16F),B===s.UNSIGNED_BYTE&&(K=s.RG8)),M===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RG8UI),B===s.UNSIGNED_SHORT&&(K=s.RG16UI),B===s.UNSIGNED_INT&&(K=s.RG32UI),B===s.BYTE&&(K=s.RG8I),B===s.SHORT&&(K=s.RG16I),B===s.INT&&(K=s.RG32I)),M===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGB8UI),B===s.UNSIGNED_SHORT&&(K=s.RGB16UI),B===s.UNSIGNED_INT&&(K=s.RGB32UI),B===s.BYTE&&(K=s.RGB8I),B===s.SHORT&&(K=s.RGB16I),B===s.INT&&(K=s.RGB32I)),M===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),B===s.UNSIGNED_INT&&(K=s.RGBA32UI),B===s.BYTE&&(K=s.RGBA8I),B===s.SHORT&&(K=s.RGBA16I),B===s.INT&&(K=s.RGBA32I)),M===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),M===s.RGBA){const ye=Q?Cr:Ke.getTransfer(j);B===s.FLOAT&&(K=s.RGBA32F),B===s.HALF_FLOAT&&(K=s.RGBA16F),B===s.UNSIGNED_BYTE&&(K=ye===at?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(A,M){let B;return A?M===null||M===wi||M===es?B=s.DEPTH24_STENCIL8:M===vn?B=s.DEPTH32F_STENCIL8:M===Ls&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===wi||M===es?B=s.DEPTH_COMPONENT24:M===vn?B=s.DEPTH_COMPONENT32F:M===Ls&&(B=s.DEPTH_COMPONENT16),B}function E(A,M){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==kt&&A.minFilter!==Zt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function w(A){const M=A.target;M.removeEventListener("dispose",w),P(M),M.isVideoTexture&&d.delete(M)}function C(A){const M=A.target;M.removeEventListener("dispose",C),b(M)}function P(A){const M=n.get(A);if(M.__webglInit===void 0)return;const B=A.source,j=u.get(B);if(j){const Q=j[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&T(A),Object.keys(j).length===0&&u.delete(B)}n.remove(A)}function T(A){const M=n.get(A);s.deleteTexture(M.__webglTexture);const B=A.source,j=u.get(B);delete j[M.__cacheKey],o.memory.textures--}function b(A){const M=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let Q=0;Q<M.__webglFramebuffer[j].length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[j][Q]);else s.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)s.deleteFramebuffer(M.__webglFramebuffer[j]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const B=A.textures;for(let j=0,Q=B.length;j<Q;j++){const K=n.get(B[j]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(B[j])}n.remove(A)}let I=0;function k(){I=0}function F(){const A=I;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),I+=1,A}function X(A){const M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function Y(A,M){const B=n.get(A);if(A.isVideoTexture&&be(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(B,A,M);return}}t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+M)}function $(A,M){const B=n.get(A);if(A.version>0&&B.__version!==A.version){q(B,A,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+M)}function J(A,M){const B=n.get(A);if(A.version>0&&B.__version!==A.version){q(B,A,M);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+M)}function V(A,M){const B=n.get(A);if(A.version>0&&B.__version!==A.version){se(B,A,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+M)}const ie={[hi]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[Ar]:s.MIRRORED_REPEAT},fe={[kt]:s.NEAREST,[Dc]:s.NEAREST_MIPMAP_NEAREST,[ws]:s.NEAREST_MIPMAP_LINEAR,[Zt]:s.LINEAR,[vr]:s.LINEAR_MIPMAP_NEAREST,[Bn]:s.LINEAR_MIPMAP_LINEAR},Me={[dd]:s.NEVER,[_d]:s.ALWAYS,[ud]:s.LESS,[$c]:s.LEQUAL,[fd]:s.EQUAL,[gd]:s.GEQUAL,[pd]:s.GREATER,[md]:s.NOTEQUAL};function He(A,M){if(M.type===vn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Zt||M.magFilter===vr||M.magFilter===ws||M.magFilter===Bn||M.minFilter===Zt||M.minFilter===vr||M.minFilter===ws||M.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,ie[M.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ie[M.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ie[M.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,fe[M.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,fe[M.minFilter]),M.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===kt||M.minFilter!==ws&&M.minFilter!==Bn||M.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ct(A,M){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",w));const j=M.source;let Q=u.get(j);Q===void 0&&(Q={},u.set(j,Q));const K=X(M);if(K!==A.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[K].usedTimes++;const ye=Q[A.__cacheKey];ye!==void 0&&(Q[A.__cacheKey].usedTimes--,ye.usedTimes===0&&T(M)),A.__cacheKey=K,A.__webglTexture=Q[K].texture}return B}function q(A,M,B){let j=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=s.TEXTURE_3D);const Q=ct(A,M),K=M.source;t.bindTexture(j,A.__webglTexture,s.TEXTURE0+B);const ye=n.get(K);if(K.version!==ye.__version||Q===!0){t.activeTexture(s.TEXTURE0+B);const ce=Ke.getPrimaries(Ke.workingColorSpace),pe=M.colorSpace===si?null:Ke.getPrimaries(M.colorSpace),Ye=M.colorSpace===si||ce===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ne=_(M.image,!1,i.maxTextureSize);ne=ut(M,ne);const me=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type);let Pe=x(M.internalFormat,me,Ae,M.colorSpace,M.isVideoTexture);He(j,M);let ge;const Xe=M.mipmaps,Oe=M.isVideoTexture!==!0,dt=ye.__version===void 0||Q===!0,N=K.dataReady,oe=E(M,ne);if(M.isDepthTexture)Pe=y(M.format===ts,M.type),dt&&(Oe?t.texStorage2D(s.TEXTURE_2D,1,Pe,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Pe,ne.width,ne.height,0,me,Ae,null));else if(M.isDataTexture)if(Xe.length>0){Oe&&dt&&t.texStorage2D(s.TEXTURE_2D,oe,Pe,Xe[0].width,Xe[0].height);for(let G=0,Z=Xe.length;G<Z;G++)ge=Xe[G],Oe?N&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,ge.width,ge.height,me,Ae,ge.data):t.texImage2D(s.TEXTURE_2D,G,Pe,ge.width,ge.height,0,me,Ae,ge.data);M.generateMipmaps=!1}else Oe?(dt&&t.texStorage2D(s.TEXTURE_2D,oe,Pe,ne.width,ne.height),N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ne.width,ne.height,me,Ae,ne.data)):t.texImage2D(s.TEXTURE_2D,0,Pe,ne.width,ne.height,0,me,Ae,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Oe&&dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Pe,Xe[0].width,Xe[0].height,ne.depth);for(let G=0,Z=Xe.length;G<Z;G++)if(ge=Xe[G],M.format!==on)if(me!==null)if(Oe){if(N)if(M.layerUpdates.size>0){const de=$l(ge.width,ge.height,M.format,M.type);for(const he of M.layerUpdates){const Ne=ge.data.subarray(he*de/ge.data.BYTES_PER_ELEMENT,(he+1)*de/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,he,ge.width,ge.height,1,me,Ne)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,ge.width,ge.height,ne.depth,me,ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,G,Pe,ge.width,ge.height,ne.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?N&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,ge.width,ge.height,ne.depth,me,Ae,ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,G,Pe,ge.width,ge.height,ne.depth,0,me,Ae,ge.data)}else{Oe&&dt&&t.texStorage2D(s.TEXTURE_2D,oe,Pe,Xe[0].width,Xe[0].height);for(let G=0,Z=Xe.length;G<Z;G++)ge=Xe[G],M.format!==on?me!==null?Oe?N&&t.compressedTexSubImage2D(s.TEXTURE_2D,G,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(s.TEXTURE_2D,G,Pe,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?N&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,ge.width,ge.height,me,Ae,ge.data):t.texImage2D(s.TEXTURE_2D,G,Pe,ge.width,ge.height,0,me,Ae,ge.data)}else if(M.isDataArrayTexture)if(Oe){if(dt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,oe,Pe,ne.width,ne.height,ne.depth),N)if(M.layerUpdates.size>0){const G=$l(ne.width,ne.height,M.format,M.type);for(const Z of M.layerUpdates){const de=ne.data.subarray(Z*G/ne.data.BYTES_PER_ELEMENT,(Z+1)*G/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,me,Ae,de)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,me,Ae,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Pe,ne.width,ne.height,ne.depth,0,me,Ae,ne.data);else if(M.isData3DTexture)Oe?(dt&&t.texStorage3D(s.TEXTURE_3D,oe,Pe,ne.width,ne.height,ne.depth),N&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,me,Ae,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Pe,ne.width,ne.height,ne.depth,0,me,Ae,ne.data);else if(M.isFramebufferTexture){if(dt)if(Oe)t.texStorage2D(s.TEXTURE_2D,oe,Pe,ne.width,ne.height);else{let G=ne.width,Z=ne.height;for(let de=0;de<oe;de++)t.texImage2D(s.TEXTURE_2D,de,Pe,G,Z,0,me,Ae,null),G>>=1,Z>>=1}}else if(Xe.length>0){if(Oe&&dt){const G=xe(Xe[0]);t.texStorage2D(s.TEXTURE_2D,oe,Pe,G.width,G.height)}for(let G=0,Z=Xe.length;G<Z;G++)ge=Xe[G],Oe?N&&t.texSubImage2D(s.TEXTURE_2D,G,0,0,me,Ae,ge):t.texImage2D(s.TEXTURE_2D,G,Pe,me,Ae,ge);M.generateMipmaps=!1}else if(Oe){if(dt){const G=xe(ne);t.texStorage2D(s.TEXTURE_2D,oe,Pe,G.width,G.height)}N&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me,Ae,ne)}else t.texImage2D(s.TEXTURE_2D,0,Pe,me,Ae,ne);m(M)&&f(j),ye.__version=K.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function se(A,M,B){if(M.image.length!==6)return;const j=ct(A,M),Q=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);const K=n.get(Q);if(Q.version!==K.__version||j===!0){t.activeTexture(s.TEXTURE0+B);const ye=Ke.getPrimaries(Ke.workingColorSpace),ce=M.colorSpace===si?null:Ke.getPrimaries(M.colorSpace),pe=M.colorSpace===si||ye===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Ye=M.isCompressedTexture||M.image[0].isCompressedTexture,ne=M.image[0]&&M.image[0].isDataTexture,me=[];for(let Z=0;Z<6;Z++)!Ye&&!ne?me[Z]=_(M.image[Z],!0,i.maxCubemapSize):me[Z]=ne?M.image[Z].image:M.image[Z],me[Z]=ut(M,me[Z]);const Ae=me[0],Pe=r.convert(M.format,M.colorSpace),ge=r.convert(M.type),Xe=x(M.internalFormat,Pe,ge,M.colorSpace),Oe=M.isVideoTexture!==!0,dt=K.__version===void 0||j===!0,N=Q.dataReady;let oe=E(M,Ae);He(s.TEXTURE_CUBE_MAP,M);let G;if(Ye){Oe&&dt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Xe,Ae.width,Ae.height);for(let Z=0;Z<6;Z++){G=me[Z].mipmaps;for(let de=0;de<G.length;de++){const he=G[de];M.format!==on?Pe!==null?Oe?N&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,0,0,he.width,he.height,Pe,he.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,Xe,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,0,0,he.width,he.height,Pe,ge,he.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de,Xe,he.width,he.height,0,Pe,ge,he.data)}}}else{if(G=M.mipmaps,Oe&&dt){G.length>0&&oe++;const Z=xe(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,oe,Xe,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){Oe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,me[Z].width,me[Z].height,Pe,ge,me[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,me[Z].width,me[Z].height,0,Pe,ge,me[Z].data);for(let de=0;de<G.length;de++){const Ne=G[de].image[Z].image;Oe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,0,0,Ne.width,Ne.height,Pe,ge,Ne.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,Xe,Ne.width,Ne.height,0,Pe,ge,Ne.data)}}else{Oe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Pe,ge,me[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Xe,Pe,ge,me[Z]);for(let de=0;de<G.length;de++){const he=G[de];Oe?N&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,0,0,Pe,ge,he.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,de+1,Xe,Pe,ge,he.image[Z])}}}m(M)&&f(s.TEXTURE_CUBE_MAP),K.__version=Q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function ve(A,M,B,j,Q,K){const ye=r.convert(B.format,B.colorSpace),ce=r.convert(B.type),pe=x(B.internalFormat,ye,ce,B.colorSpace),Ye=n.get(M),ne=n.get(B);if(ne.__renderTarget=M,!Ye.__hasExternalTextures){const me=Math.max(1,M.width>>K),Ae=Math.max(1,M.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,pe,me,Ae,M.depth,0,ye,ce,null):t.texImage2D(Q,K,pe,me,Ae,0,ye,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),$e(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Q,ne.__webglTexture,0,We(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Q,ne.__webglTexture,K),t.bindFramebuffer(s.FRAMEBUFFER,null)}function le(A,M,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),M.depthBuffer){const j=M.depthTexture,Q=j&&j.isDepthTexture?j.type:null,K=y(M.stencilBuffer,Q),ye=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=We(M);$e(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,K,M.width,M.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,K,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,K,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,A)}else{const j=M.textures;for(let Q=0;Q<j.length;Q++){const K=j[Q],ye=r.convert(K.format,K.colorSpace),ce=r.convert(K.type),pe=x(K.internalFormat,ye,ce,K.colorSpace),Ye=We(M);B&&$e(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,pe,M.width,M.height):$e(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye,pe,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,pe,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ee(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(M.depthTexture);j.__renderTarget=M,(!j.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);const Q=j.__webglTexture,K=We(M);if(M.depthTexture.format===qi)$e(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(M.depthTexture.format===ts)$e(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Qe(A){const M=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){const Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=j}if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ee(M.__webglFramebuffer,A)}else if(B){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=s.createRenderbuffer(),le(M.__webglDepthbuffer[j],A,!1);else{const Q=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,K)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),le(M.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Q)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(A,M,B){const j=n.get(A);M!==void 0&&ve(j.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Qe(A)}function yt(A){const M=A.texture,B=n.get(A),j=n.get(M);A.addEventListener("dispose",C);const Q=A.textures,K=A.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=M.version,o.memory.textures++),K){B.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[ce]=[];for(let pe=0;pe<M.mipmaps.length;pe++)B.__webglFramebuffer[ce][pe]=s.createFramebuffer()}else B.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let ce=0;ce<M.mipmaps.length;ce++)B.__webglFramebuffer[ce]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ye)for(let ce=0,pe=Q.length;ce<pe;ce++){const Ye=n.get(Q[ce]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&$e(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ce=0;ce<Q.length;ce++){const pe=Q[ce];B.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ce]);const Ye=r.convert(pe.format,pe.colorSpace),ne=r.convert(pe.type),me=x(pe.internalFormat,Ye,ne,pe.colorSpace,A.isXRRenderTarget===!0),Ae=We(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,me,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,B.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),le(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),He(s.TEXTURE_CUBE_MAP,M);for(let ce=0;ce<6;ce++)if(M.mipmaps&&M.mipmaps.length>0)for(let pe=0;pe<M.mipmaps.length;pe++)ve(B.__webglFramebuffer[ce][pe],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,pe);else ve(B.__webglFramebuffer[ce],A,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(M)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ce=0,pe=Q.length;ce<pe;ce++){const Ye=Q[ce],ne=n.get(Ye);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture),He(s.TEXTURE_2D,Ye),ve(B.__webglFramebuffer,A,Ye,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),m(Ye)&&f(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,j.__webglTexture),He(ce,M),M.mipmaps&&M.mipmaps.length>0)for(let pe=0;pe<M.mipmaps.length;pe++)ve(B.__webglFramebuffer[pe],A,M,s.COLOR_ATTACHMENT0,ce,pe);else ve(B.__webglFramebuffer,A,M,s.COLOR_ATTACHMENT0,ce,0);m(M)&&f(ce),t.unbindTexture()}A.depthBuffer&&Qe(A)}function gt(A){const M=A.textures;for(let B=0,j=M.length;B<j;B++){const Q=M[B];if(m(Q)){const K=v(A),ye=n.get(Q).__webglTexture;t.bindTexture(K,ye),f(K),t.unbindTexture()}}}const Ge=[],D=[];function Qt(A){if(A.samples>0){if($e(A)===!1){const M=A.textures,B=A.width,j=A.height;let Q=s.COLOR_BUFFER_BIT;const K=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(A),ce=M.length>1;if(ce)for(let pe=0;pe<M.length;pe++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let pe=0;pe<M.length;pe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);const Ye=n.get(M[pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,B,j,0,0,B,j,Q,s.NEAREST),l===!0&&(Ge.length=0,D.length=0,Ge.push(s.COLOR_ATTACHMENT0+pe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ge.push(K),D.push(K),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ge))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<M.length;pe++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);const Ye=n.get(M[pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const M=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function We(A){return Math.min(i.maxSamples,A.samples)}function $e(A){const M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function be(A){const M=o.render.frame;d.get(A)!==M&&(d.set(A,M),A.update())}function ut(A,M){const B=A.colorSpace,j=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Ht&&B!==si&&(Ke.getTransfer(B)===at?(j!==on||Q!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=Y,this.setTexture2DArray=$,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Ce,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=$e}function Lg(s,e){function t(n,i=si){let r;const o=Ke.getTransfer(i);if(n===$n)return s.UNSIGNED_BYTE;if(n===Ma)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return s.BYTE;if(n===Uc)return s.SHORT;if(n===Ls)return s.UNSIGNED_SHORT;if(n===xa)return s.INT;if(n===wi)return s.UNSIGNED_INT;if(n===vn)return s.FLOAT;if(n===Bs)return s.HALF_FLOAT;if(n===Fc)return s.ALPHA;if(n===Bc)return s.RGB;if(n===on)return s.RGBA;if(n===kc)return s.LUMINANCE;if(n===zc)return s.LUMINANCE_ALPHA;if(n===qi)return s.DEPTH_COMPONENT;if(n===ts)return s.DEPTH_STENCIL;if(n===Sa)return s.RED;if(n===Ta)return s.RED_INTEGER;if(n===Hc)return s.RG;if(n===wa)return s.RG_INTEGER;if(n===Ea)return s.RGBA_INTEGER;if(n===yr||n===xr||n===Mr||n===br)if(o===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===ko||n===zo||n===Ho)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vo||n===Go||n===Wo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vo||n===Go)return o===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===Xo||n===Ko||n===qo||n===Yo||n===jo||n===Zo||n===Jo||n===Qo||n===ea||n===ta||n===na||n===ia||n===sa)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qo)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ea)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ta)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===na)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ia)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sa)return o===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sr||n===ra||n===oa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sr)return o===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ra)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vc||n===aa||n===la||n===ca)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ng=`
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

}`;class Ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new St,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new di({vertexShader:Dg,fragmentShader:Ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new L(new Ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Og extends Ai{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,h=null,u=null,p=null,g=null;const _=new Ug,m=t.getContextAttributes();let f=null,v=null;const x=[],y=[],E=new Te;let w=null;const C=new Ot;C.viewport=new et;const P=new Ot;P.viewport=new et;const T=[C,P],b=new Wu;let I=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let se=x[q];return se===void 0&&(se=new ro,x[q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(q){let se=x[q];return se===void 0&&(se=new ro,x[q]=se),se.getGripSpace()},this.getHand=function(q){let se=x[q];return se===void 0&&(se=new ro,x[q]=se),se.getHandSpace()};function F(q){const se=y.indexOf(q.inputSource);if(se===-1)return;const ve=x[se];ve!==void 0&&(ve.update(q.inputSource,q.frame,c||o),ve.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",Y);for(let q=0;q<x.length;q++){const se=y[q];se!==null&&(y[q]=null,x[q].disconnect(se))}I=null,k=null,_.reset(),e.setRenderTarget(f),p=null,u=null,h=null,i=null,v=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(f=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",X),i.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,le=null,Ee=null;m.depth&&(Ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=m.stencil?ts:qi,le=m.stencil?es:wi);const Qe={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};h=new XRWebGLBinding(i,t),u=h.createProjectionLayer(Qe),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Ei(u.textureWidth,u.textureHeight,{format:on,type:$n,depthTexture:new rh(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ve={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ve),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ei(p.framebufferWidth,p.framebufferHeight,{format:on,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ct.setContext(i),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(q){for(let se=0;se<q.removed.length;se++){const ve=q.removed[se],le=y.indexOf(ve);le>=0&&(y[le]=null,x[le].disconnect(ve))}for(let se=0;se<q.added.length;se++){const ve=q.added[se];let le=y.indexOf(ve);if(le===-1){for(let Qe=0;Qe<x.length;Qe++)if(Qe>=y.length){y.push(ve),le=Qe;break}else if(y[Qe]===null){y[Qe]=ve,le=Qe;break}if(le===-1)break}const Ee=x[le];Ee&&Ee.connect(ve)}}const $=new R,J=new R;function V(q,se,ve){$.setFromMatrixPosition(se.matrixWorld),J.setFromMatrixPosition(ve.matrixWorld);const le=$.distanceTo(J),Ee=se.projectionMatrix.elements,Qe=ve.projectionMatrix.elements,Ce=Ee[14]/(Ee[10]-1),yt=Ee[14]/(Ee[10]+1),gt=(Ee[9]+1)/Ee[5],Ge=(Ee[9]-1)/Ee[5],D=(Ee[8]-1)/Ee[0],Qt=(Qe[8]+1)/Qe[0],We=Ce*D,$e=Ce*Qt,be=le/(-D+Qt),ut=be*-D;if(se.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(ut),q.translateZ(be),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),Ee[10]===-1)q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const xe=Ce+be,A=yt+be,M=We-ut,B=$e+(le-ut),j=gt*yt/A*xe,Q=Ge*yt/A*xe;q.projectionMatrix.makePerspective(M,B,j,Q,xe,A),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ie(q,se){se===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(se.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let se=q.near,ve=q.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),b.near=P.near=C.near=se,b.far=P.far=C.far=ve,(I!==b.near||k!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,k=b.far),C.layers.mask=q.layers.mask|2,P.layers.mask=q.layers.mask|4,b.layers.mask=C.layers.mask|P.layers.mask;const le=q.parent,Ee=b.cameras;ie(b,le);for(let Qe=0;Qe<Ee.length;Qe++)ie(Ee[Qe],le);Ee.length===2?V(b,C,P):b.projectionMatrix.copy(C.projectionMatrix),fe(q,b,le)};function fe(q,se,ve){ve===null?q.matrix.copy(se.matrixWorld):(q.matrix.copy(ve.matrixWorld),q.matrix.invert(),q.matrix.multiply(se.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ns*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Me=null;function He(q,se){if(d=se.getViewerPose(c||o),g=se,d!==null){const ve=d.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let le=!1;ve.length!==b.cameras.length&&(b.cameras.length=0,le=!0);for(let Ce=0;Ce<ve.length;Ce++){const yt=ve[Ce];let gt=null;if(p!==null)gt=p.getViewport(yt);else{const D=h.getViewSubImage(u,yt);gt=D.viewport,Ce===0&&(e.setRenderTargetTextures(v,D.colorTexture,u.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(v))}let Ge=T[Ce];Ge===void 0&&(Ge=new Ot,Ge.layers.enable(Ce),Ge.viewport=new et,T[Ce]=Ge),Ge.matrix.fromArray(yt.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(yt.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(gt.x,gt.y,gt.width,gt.height),Ce===0&&(b.matrix.copy(Ge.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),le===!0&&b.cameras.push(Ge)}const Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const Ce=h.getDepthInformation(ve[0]);Ce&&Ce.isValid&&Ce.texture&&_.init(e,Ce,i.renderState)}}for(let ve=0;ve<x.length;ve++){const le=y[ve],Ee=x[ve];le!==null&&Ee!==void 0&&Ee.update(le,se,c||o)}Me&&Me(q,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}const ct=new hh;ct.setAnimationLoop(He),this.setAnimationLoop=function(q){Me=q},this.dispose=function(){}}}const yi=new Mn,Fg=new De;function Bg(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Jc(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,v,x,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),h(m,f)):f.isMeshPhongMaterial?(r(m,f),d(m,f)):f.isMeshStandardMaterial?(r(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),_(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,v,x):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Bt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Bt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=e.get(f),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,yi.copy(y),yi.x*=-1,yi.y*=-1,yi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(yi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=x*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Bt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function kg(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const y=x.program;n.uniformBlockBinding(v,y)}function c(v,x){let y=i[v.id];y===void 0&&(g(v),y=d(v),i[v.id]=y,v.addEventListener("dispose",m));const E=x.program;n.updateUBOMapping(v,E);const w=e.render.frame;r[v.id]!==w&&(u(v),r[v.id]=w)}function d(v){const x=h();v.__bindingPointIndex=x;const y=s.createBuffer(),E=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,y),y}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const x=i[v.id],y=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,C=y.length;w<C;w++){const P=Array.isArray(y[w])?y[w]:[y[w]];for(let T=0,b=P.length;T<b;T++){const I=P[T];if(p(I,w,T,E)===!0){const k=I.__offset,F=Array.isArray(I.value)?I.value:[I.value];let X=0;for(let Y=0;Y<F.length;Y++){const $=F[Y],J=_($);typeof $=="number"||typeof $=="boolean"?(I.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,k+X,I.__data)):$.isMatrix3?(I.__data[0]=$.elements[0],I.__data[1]=$.elements[1],I.__data[2]=$.elements[2],I.__data[3]=0,I.__data[4]=$.elements[3],I.__data[5]=$.elements[4],I.__data[6]=$.elements[5],I.__data[7]=0,I.__data[8]=$.elements[6],I.__data[9]=$.elements[7],I.__data[10]=$.elements[8],I.__data[11]=0):($.toArray(I.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,x,y,E){const w=v.value,C=x+"_"+y;if(E[C]===void 0)return typeof w=="number"||typeof w=="boolean"?E[C]=w:E[C]=w.clone(),!0;{const P=E[C];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return E[C]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(v){const x=v.uniforms;let y=0;const E=16;for(let C=0,P=x.length;C<P;C++){const T=Array.isArray(x[C])?x[C]:[x[C]];for(let b=0,I=T.length;b<I;b++){const k=T[b],F=Array.isArray(k.value)?k.value:[k.value];for(let X=0,Y=F.length;X<Y;X++){const $=F[X],J=_($),V=y%E,ie=V%J.boundary,fe=V+ie;y+=ie,fe!==0&&E-fe<J.storage&&(y+=E-fe),k.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=J.storage}}}const w=y%E;return w>0&&(y+=E-w),v.__size=y,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function f(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}class zg{constructor(e={}){const{canvas:t=Nd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pt,this.toneMapping=ci,this.toneMappingExposure=1;const y=this;let E=!1,w=0,C=0,P=null,T=-1,b=null;const I=new et,k=new et;let F=null;const X=new Re(0);let Y=0,$=t.width,J=t.height,V=1,ie=null,fe=null;const Me=new et(0,0,$,J),He=new et(0,0,$,J);let ct=!1;const q=new Da;let se=!1,ve=!1;this.transmissionResolutionScale=1;const le=new De,Ee=new De,Qe=new R,Ce=new et,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Ge(){return P===null?V:1}let D=n;function Qt(S,U){return t.getContext(S,U)}try{const S={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ya}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",he,!1),D===null){const U="webgl2";if(D=Qt(U,S),D===null)throw Qt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let We,$e,be,ut,xe,A,M,B,j,Q,K,ye,ce,pe,Ye,ne,me,Ae,Pe,ge,Xe,Oe,dt,N;function oe(){We=new jm(D),We.init(),Oe=new Lg(D,We),$e=new Gm(D,We,e,Oe),be=new Pg(D,We),$e.reverseDepthBuffer&&u&&be.buffers.depth.setReversed(!0),ut=new Qm(D),xe=new _g,A=new Ig(D,We,be,xe,$e,Oe,ut),M=new $m(y),B=new Ym(y),j=new rf(D),dt=new Hm(D,j),Q=new Zm(D,j,ut,dt),K=new t0(D,Q,j,ut),Pe=new e0(D,$e,A),ne=new Wm(xe),ye=new gg(y,M,B,We,$e,dt,ne),ce=new Bg(y,xe),pe=new yg,Ye=new wg(We),Ae=new zm(y,M,B,be,K,p,l),me=new Cg(y,K,$e),N=new kg(D,ut,$e,be),ge=new Vm(D,We,ut),Xe=new Jm(D,We,ut),ut.programs=ye.programs,y.capabilities=$e,y.extensions=We,y.properties=xe,y.renderLists=pe,y.shadowMap=me,y.state=be,y.info=ut}oe();const G=new Og(y,D);this.xr=G,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const S=We.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=We.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize($,J,!1))},this.getSize=function(S){return S.set($,J)},this.setSize=function(S,U,z=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,J=U,t.width=Math.floor(S*V),t.height=Math.floor(U*V),z===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set($*V,J*V).floor()},this.setDrawingBufferSize=function(S,U,z){$=S,J=U,V=z,t.width=Math.floor(S*z),t.height=Math.floor(U*z),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Me)},this.setViewport=function(S,U,z,H){S.isVector4?Me.set(S.x,S.y,S.z,S.w):Me.set(S,U,z,H),be.viewport(I.copy(Me).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(He)},this.setScissor=function(S,U,z,H){S.isVector4?He.set(S.x,S.y,S.z,S.w):He.set(S,U,z,H),be.scissor(k.copy(He).multiplyScalar(V).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(S){be.setScissorTest(ct=S)},this.setOpaqueSort=function(S){ie=S},this.setTransparentSort=function(S){fe=S},this.getClearColor=function(S){return S.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,z=!0){let H=0;if(S){let O=!1;if(P!==null){const te=P.texture.format;O=te===Ea||te===wa||te===Ta}if(O){const te=P.texture.type,ae=te===$n||te===wi||te===Ls||te===es||te===Ma||te===ba,ue=Ae.getClearColor(),_e=Ae.getClearAlpha(),Ie=ue.r,Le=ue.g,Se=ue.b;ae?(g[0]=Ie,g[1]=Le,g[2]=Se,g[3]=_e,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Ie,_[1]=Le,_[2]=Se,_[3]=_e,D.clearBufferiv(D.COLOR,0,_))}else H|=D.COLOR_BUFFER_BIT}U&&(H|=D.DEPTH_BUFFER_BIT),z&&(H|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Ae.dispose(),pe.dispose(),Ye.dispose(),xe.dispose(),M.dispose(),B.dispose(),K.dispose(),dt.dispose(),N.dispose(),ye.dispose(),G.dispose(),G.removeEventListener("sessionstart",Va),G.removeEventListener("sessionend",Ga),ui.stop()};function Z(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const S=ut.autoReset,U=me.enabled,z=me.autoUpdate,H=me.needsUpdate,O=me.type;oe(),ut.autoReset=S,me.enabled=U,me.autoUpdate=z,me.needsUpdate=H,me.type=O}function he(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ne(S){const U=S.target;U.removeEventListener("dispose",Ne),_t(U)}function _t(S){Rt(S),xe.remove(S)}function Rt(S){const U=xe.get(S).programs;U!==void 0&&(U.forEach(function(z){ye.releaseProgram(z)}),S.isShaderMaterial&&ye.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,z,H,O,te){U===null&&(U=yt);const ae=O.isMesh&&O.matrixWorld.determinant()<0,ue=wh(S,U,z,H,O);be.setMaterial(H,ae);let _e=z.index,Ie=1;if(H.wireframe===!0){if(_e=Q.getWireframeAttribute(z),_e===void 0)return;Ie=2}const Le=z.drawRange,Se=z.attributes.position;let je=Le.start*Ie,tt=(Le.start+Le.count)*Ie;te!==null&&(je=Math.max(je,te.start*Ie),tt=Math.min(tt,(te.start+te.count)*Ie)),_e!==null?(je=Math.max(je,0),tt=Math.min(tt,_e.count)):Se!=null&&(je=Math.max(je,0),tt=Math.min(tt,Se.count));const xt=tt-je;if(xt<0||xt===1/0)return;dt.setup(O,H,ue,z,_e);let vt,Je=ge;if(_e!==null&&(vt=j.get(_e),Je=Xe,Je.setIndex(vt)),O.isMesh)H.wireframe===!0?(be.setLineWidth(H.wireframeLinewidth*Ge()),Je.setMode(D.LINES)):Je.setMode(D.TRIANGLES);else if(O.isLine){let we=H.linewidth;we===void 0&&(we=1),be.setLineWidth(we*Ge()),O.isLineSegments?Je.setMode(D.LINES):O.isLineLoop?Je.setMode(D.LINE_LOOP):Je.setMode(D.LINE_STRIP)}else O.isPoints?Je.setMode(D.POINTS):O.isSprite&&Je.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Mi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Je.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Je.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const we=O._multiDrawStarts,Ct=O._multiDrawCounts,nt=O._multiDrawCount,cn=_e?j.get(_e).bytesPerElement:1,Ci=xe.get(H).currentProgram.getUniforms();for(let Xt=0;Xt<nt;Xt++)Ci.setValue(D,"_gl_DrawID",Xt),Je.render(we[Xt]/cn,Ct[Xt])}else if(O.isInstancedMesh)Je.renderInstances(je,xt,O.count);else if(z.isInstancedBufferGeometry){const we=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Ct=Math.min(z.instanceCount,we);Je.renderInstances(je,xt,Ct)}else Je.render(je,xt)};function it(S,U,z){S.transparent===!0&&S.side===$t&&S.forceSinglePass===!1?(S.side=Bt,S.needsUpdate=!0,Vs(S,U,z),S.side=Wn,S.needsUpdate=!0,Vs(S,U,z),S.side=$t):Vs(S,U,z)}this.compile=function(S,U,z=null){z===null&&(z=S),f=Ye.get(z),f.init(U),x.push(f),z.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),S!==z&&S.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const H=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const te=O.material;if(te)if(Array.isArray(te))for(let ae=0;ae<te.length;ae++){const ue=te[ae];it(ue,z,O),H.add(ue)}else it(te,z,O),H.add(te)}),f=x.pop(),H},this.compileAsync=function(S,U,z=null){const H=this.compile(S,U,z);return new Promise(O=>{function te(){if(H.forEach(function(ae){xe.get(ae).currentProgram.isReady()&&H.delete(ae)}),H.size===0){O(S);return}setTimeout(te,10)}We.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ln=null;function An(S){ln&&ln(S)}function Va(){ui.stop()}function Ga(){ui.start()}const ui=new hh;ui.setAnimationLoop(An),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(S){ln=S,G.setAnimationLoop(S),S===null?ui.stop():ui.start()},G.addEventListener("sessionstart",Va),G.addEventListener("sessionend",Ga),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(U),U=G.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,U,P),f=Ye.get(S,x.length),f.init(U),x.push(f),Ee.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(Ee),ve=this.localClippingEnabled,se=ne.init(this.clippingPlanes,ve),m=pe.get(S,v.length),m.init(),v.push(m),G.enabled===!0&&G.isPresenting===!0){const te=y.xr.getDepthSensingMesh();te!==null&&Fr(te,U,-1/0,y.sortObjects)}Fr(S,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ie,fe),gt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,gt&&Ae.addToRenderList(m,S),this.info.render.frame++,se===!0&&ne.beginShadows();const z=f.state.shadowsArray;me.render(z,S,U),se===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,O=m.transmissive;if(f.setupLights(),U.isArrayCamera){const te=U.cameras;if(O.length>0)for(let ae=0,ue=te.length;ae<ue;ae++){const _e=te[ae];$a(H,O,S,_e)}gt&&Ae.render(S);for(let ae=0,ue=te.length;ae<ue;ae++){const _e=te[ae];Wa(m,S,_e,_e.viewport)}}else O.length>0&&$a(H,O,S,U),gt&&Ae.render(S),Wa(m,S,U);P!==null&&C===0&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(y,S,U),dt.resetDefaultState(),T=-1,b=null,x.pop(),x.length>0?(f=x[x.length-1],se===!0&&ne.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Fr(S,U,z,H){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)f.pushLight(S),S.castShadow&&f.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||q.intersectsSprite(S)){H&&Ce.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ee);const ae=K.update(S),ue=S.material;ue.visible&&m.push(S,ae,ue,z,Ce.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||q.intersectsObject(S))){const ae=K.update(S),ue=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ce.copy(S.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Ce.copy(ae.boundingSphere.center)),Ce.applyMatrix4(S.matrixWorld).applyMatrix4(Ee)),Array.isArray(ue)){const _e=ae.groups;for(let Ie=0,Le=_e.length;Ie<Le;Ie++){const Se=_e[Ie],je=ue[Se.materialIndex];je&&je.visible&&m.push(S,ae,je,z,Ce.z,Se)}}else ue.visible&&m.push(S,ae,ue,z,Ce.z,null)}}const te=S.children;for(let ae=0,ue=te.length;ae<ue;ae++)Fr(te[ae],U,z,H)}function Wa(S,U,z,H){const O=S.opaque,te=S.transmissive,ae=S.transparent;f.setupLightsView(z),se===!0&&ne.setGlobalState(y.clippingPlanes,z),H&&be.viewport(I.copy(H)),O.length>0&&Hs(O,U,z),te.length>0&&Hs(te,U,z),ae.length>0&&Hs(ae,U,z),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function $a(S,U,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[H.id]===void 0&&(f.state.transmissionRenderTarget[H.id]=new Ei(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?Bs:$n,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ke.workingColorSpace}));const te=f.state.transmissionRenderTarget[H.id],ae=H.viewport||I;te.setSize(ae.z*y.transmissionResolutionScale,ae.w*y.transmissionResolutionScale);const ue=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor(X),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),gt&&Ae.render(z);const _e=y.toneMapping;y.toneMapping=ci;const Ie=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),f.setupLightsView(H),se===!0&&ne.setGlobalState(y.clippingPlanes,H),Hs(S,z,H),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),We.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let Se=0,je=U.length;Se<je;Se++){const tt=U[Se],xt=tt.object,vt=tt.geometry,Je=tt.material,we=tt.group;if(Je.side===$t&&xt.layers.test(H.layers)){const Ct=Je.side;Je.side=Bt,Je.needsUpdate=!0,Xa(xt,z,H,vt,Je,we),Je.side=Ct,Je.needsUpdate=!0,Le=!0}}Le===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}y.setRenderTarget(ue),y.setClearColor(X,Y),Ie!==void 0&&(H.viewport=Ie),y.toneMapping=_e}function Hs(S,U,z){const H=U.isScene===!0?U.overrideMaterial:null;for(let O=0,te=S.length;O<te;O++){const ae=S[O],ue=ae.object,_e=ae.geometry,Ie=H===null?ae.material:H,Le=ae.group;ue.layers.test(z.layers)&&Xa(ue,U,z,_e,Ie,Le)}}function Xa(S,U,z,H,O,te){S.onBeforeRender(y,U,z,H,O,te),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(y,U,z,H,S,te),O.transparent===!0&&O.side===$t&&O.forceSinglePass===!1?(O.side=Bt,O.needsUpdate=!0,y.renderBufferDirect(z,U,H,O,S,te),O.side=Wn,O.needsUpdate=!0,y.renderBufferDirect(z,U,H,O,S,te),O.side=$t):y.renderBufferDirect(z,U,H,O,S,te),S.onAfterRender(y,U,z,H,O,te)}function Vs(S,U,z){U.isScene!==!0&&(U=yt);const H=xe.get(S),O=f.state.lights,te=f.state.shadowsArray,ae=O.state.version,ue=ye.getParameters(S,O.state,te,U,z),_e=ye.getProgramCacheKey(ue);let Ie=H.programs;H.environment=S.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(S.isMeshStandardMaterial?B:M).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ie===void 0&&(S.addEventListener("dispose",Ne),Ie=new Map,H.programs=Ie);let Le=Ie.get(_e);if(Le!==void 0){if(H.currentProgram===Le&&H.lightsStateVersion===ae)return qa(S,ue),Le}else ue.uniforms=ye.getUniforms(S),S.onBeforeCompile(ue,y),Le=ye.acquireProgram(ue,_e),Ie.set(_e,Le),H.uniforms=ue.uniforms;const Se=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Se.clippingPlanes=ne.uniform),qa(S,ue),H.needsLights=Ah(S),H.lightsStateVersion=ae,H.needsLights&&(Se.ambientLightColor.value=O.state.ambient,Se.lightProbe.value=O.state.probe,Se.directionalLights.value=O.state.directional,Se.directionalLightShadows.value=O.state.directionalShadow,Se.spotLights.value=O.state.spot,Se.spotLightShadows.value=O.state.spotShadow,Se.rectAreaLights.value=O.state.rectArea,Se.ltc_1.value=O.state.rectAreaLTC1,Se.ltc_2.value=O.state.rectAreaLTC2,Se.pointLights.value=O.state.point,Se.pointLightShadows.value=O.state.pointShadow,Se.hemisphereLights.value=O.state.hemi,Se.directionalShadowMap.value=O.state.directionalShadowMap,Se.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Se.spotShadowMap.value=O.state.spotShadowMap,Se.spotLightMatrix.value=O.state.spotLightMatrix,Se.spotLightMap.value=O.state.spotLightMap,Se.pointShadowMap.value=O.state.pointShadowMap,Se.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Le,H.uniformsList=null,Le}function Ka(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=Tr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function qa(S,U){const z=xe.get(S);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function wh(S,U,z,H,O){U.isScene!==!0&&(U=yt),A.resetTextureUnits();const te=U.fog,ae=H.isMeshStandardMaterial?U.environment:null,ue=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ht,_e=(H.isMeshStandardMaterial?B:M).get(H.envMap||ae),Ie=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Le=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!z.morphAttributes.position,je=!!z.morphAttributes.normal,tt=!!z.morphAttributes.color;let xt=ci;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xt=y.toneMapping);const vt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Je=vt!==void 0?vt.length:0,we=xe.get(H),Ct=f.state.lights;if(se===!0&&(ve===!0||S!==b)){const Dt=S===b&&H.id===T;ne.setState(H,S,Dt)}let nt=!1;H.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Ct.state.version||we.outputColorSpace!==ue||O.isBatchedMesh&&we.batching===!1||!O.isBatchedMesh&&we.batching===!0||O.isBatchedMesh&&we.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&we.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&we.instancing===!1||!O.isInstancedMesh&&we.instancing===!0||O.isSkinnedMesh&&we.skinning===!1||!O.isSkinnedMesh&&we.skinning===!0||O.isInstancedMesh&&we.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&we.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&we.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&we.instancingMorph===!1&&O.morphTexture!==null||we.envMap!==_e||H.fog===!0&&we.fog!==te||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ne.numPlanes||we.numIntersection!==ne.numIntersection)||we.vertexAlphas!==Ie||we.vertexTangents!==Le||we.morphTargets!==Se||we.morphNormals!==je||we.morphColors!==tt||we.toneMapping!==xt||we.morphTargetsCount!==Je)&&(nt=!0):(nt=!0,we.__version=H.version);let cn=we.currentProgram;nt===!0&&(cn=Vs(H,U,O));let Ci=!1,Xt=!1,fs=!1;const ft=cn.getUniforms(),en=we.uniforms;if(be.useProgram(cn.program)&&(Ci=!0,Xt=!0,fs=!0),H.id!==T&&(T=H.id,Xt=!0),Ci||b!==S){be.buffers.depth.getReversed()?(le.copy(S.projectionMatrix),Od(le),Fd(le),ft.setValue(D,"projectionMatrix",le)):ft.setValue(D,"projectionMatrix",S.projectionMatrix),ft.setValue(D,"viewMatrix",S.matrixWorldInverse);const Vt=ft.map.cameraPosition;Vt!==void 0&&Vt.setValue(D,Qe.setFromMatrixPosition(S.matrixWorld)),$e.logarithmicDepthBuffer&&ft.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ft.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Xt=!0,fs=!0)}if(O.isSkinnedMesh){ft.setOptional(D,O,"bindMatrix"),ft.setOptional(D,O,"bindMatrixInverse");const Dt=O.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),ft.setValue(D,"boneTexture",Dt.boneTexture,A))}O.isBatchedMesh&&(ft.setOptional(D,O,"batchingTexture"),ft.setValue(D,"batchingTexture",O._matricesTexture,A),ft.setOptional(D,O,"batchingIdTexture"),ft.setValue(D,"batchingIdTexture",O._indirectTexture,A),ft.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&ft.setValue(D,"batchingColorTexture",O._colorsTexture,A));const tn=z.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&Pe.update(O,z,cn),(Xt||we.receiveShadow!==O.receiveShadow)&&(we.receiveShadow=O.receiveShadow,ft.setValue(D,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(en.envMap.value=_e,en.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(en.envMapIntensity.value=U.environmentIntensity),Xt&&(ft.setValue(D,"toneMappingExposure",y.toneMappingExposure),we.needsLights&&Eh(en,fs),te&&H.fog===!0&&ce.refreshFogUniforms(en,te),ce.refreshMaterialUniforms(en,H,V,J,f.state.transmissionRenderTarget[S.id]),Tr.upload(D,Ka(we),en,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Tr.upload(D,Ka(we),en,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ft.setValue(D,"center",O.center),ft.setValue(D,"modelViewMatrix",O.modelViewMatrix),ft.setValue(D,"normalMatrix",O.normalMatrix),ft.setValue(D,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Dt=H.uniformsGroups;for(let Vt=0,Br=Dt.length;Vt<Br;Vt++){const fi=Dt[Vt];N.update(fi,cn),N.bind(fi,cn)}}return cn}function Eh(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Ah(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,U,z){xe.get(S.texture).__webglTexture=U,xe.get(S.depthTexture).__webglTexture=z;const H=xe.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){const z=xe.get(S);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};const Ch=D.createFramebuffer();this.setRenderTarget=function(S,U=0,z=0){P=S,w=U,C=z;let H=!0,O=null,te=!1,ae=!1;if(S){const _e=xe.get(S);if(_e.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(D.FRAMEBUFFER,null),H=!1;else if(_e.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(_e.__hasExternalTextures)A.rebindTextures(S,xe.get(S.texture).__webglTexture,xe.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Se=S.depthTexture;if(_e.__boundDepthTexture!==Se){if(Se!==null&&xe.has(Se)&&(S.width!==Se.image.width||S.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const Ie=S.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ae=!0);const Le=xe.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Le[U])?O=Le[U][z]:O=Le[U],te=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?O=xe.get(S).__webglMultisampledFramebuffer:Array.isArray(Le)?O=Le[z]:O=Le,I.copy(S.viewport),k.copy(S.scissor),F=S.scissorTest}else I.copy(Me).multiplyScalar(V).floor(),k.copy(He).multiplyScalar(V).floor(),F=ct;if(z!==0&&(O=Ch),be.bindFramebuffer(D.FRAMEBUFFER,O)&&H&&be.drawBuffers(S,O),be.viewport(I),be.scissor(k),be.setScissorTest(F),te){const _e=xe.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,_e.__webglTexture,z)}else if(ae){const _e=xe.get(S.texture),Ie=U;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.__webglTexture,z,Ie)}else if(S!==null&&z!==0){const _e=xe.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,_e.__webglTexture,z)}T=-1},this.readRenderTargetPixels=function(S,U,z,H,O,te,ae){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ae!==void 0&&(ue=ue[ae]),ue){be.bindFramebuffer(D.FRAMEBUFFER,ue);try{const _e=S.texture,Ie=_e.format,Le=_e.type;if(!$e.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$e.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-H&&z>=0&&z<=S.height-O&&D.readPixels(U,z,H,O,Oe.convert(Ie),Oe.convert(Le),te)}finally{const _e=P!==null?xe.get(P).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(S,U,z,H,O,te,ae){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=xe.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ae!==void 0&&(ue=ue[ae]),ue){const _e=S.texture,Ie=_e.format,Le=_e.type;if(!$e.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$e.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-H&&z>=0&&z<=S.height-O){be.bindFramebuffer(D.FRAMEBUFFER,ue);const Se=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Se),D.bufferData(D.PIXEL_PACK_BUFFER,te.byteLength,D.STREAM_READ),D.readPixels(U,z,H,O,Oe.convert(Ie),Oe.convert(Le),0);const je=P!==null?xe.get(P).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,je);const tt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ud(D,tt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Se),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,te),D.deleteBuffer(Se),D.deleteSync(tt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,z=0){S.isTexture!==!0&&(Mi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);const H=Math.pow(2,-z),O=Math.floor(S.image.width*H),te=Math.floor(S.image.height*H),ae=U!==null?U.x:0,ue=U!==null?U.y:0;A.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,z,0,0,ae,ue,O,te),be.unbindTexture()};const Rh=D.createFramebuffer(),Ph=D.createFramebuffer();this.copyTextureToTexture=function(S,U,z=null,H=null,O=0,te=null){S.isTexture!==!0&&(Mi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1],U=arguments[2],te=arguments[3]||0,z=null),te===null&&(O!==0?(Mi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=O,O=0):te=0);let ae,ue,_e,Ie,Le,Se,je,tt,xt;const vt=S.isCompressedTexture?S.mipmaps[te]:S.image;if(z!==null)ae=z.max.x-z.min.x,ue=z.max.y-z.min.y,_e=z.isBox3?z.max.z-z.min.z:1,Ie=z.min.x,Le=z.min.y,Se=z.isBox3?z.min.z:0;else{const tn=Math.pow(2,-O);ae=Math.floor(vt.width*tn),ue=Math.floor(vt.height*tn),S.isDataArrayTexture?_e=vt.depth:S.isData3DTexture?_e=Math.floor(vt.depth*tn):_e=1,Ie=0,Le=0,Se=0}H!==null?(je=H.x,tt=H.y,xt=H.z):(je=0,tt=0,xt=0);const Je=Oe.convert(U.format),we=Oe.convert(U.type);let Ct;U.isData3DTexture?(A.setTexture3D(U,0),Ct=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Ct=D.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Ct=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);const nt=D.getParameter(D.UNPACK_ROW_LENGTH),cn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ci=D.getParameter(D.UNPACK_SKIP_PIXELS),Xt=D.getParameter(D.UNPACK_SKIP_ROWS),fs=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,vt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,vt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ie),D.pixelStorei(D.UNPACK_SKIP_ROWS,Le),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Se);const ft=S.isDataArrayTexture||S.isData3DTexture,en=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){const tn=xe.get(S),Dt=xe.get(U),Vt=xe.get(tn.__renderTarget),Br=xe.get(Dt.__renderTarget);be.bindFramebuffer(D.READ_FRAMEBUFFER,Vt.__webglFramebuffer),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,Br.__webglFramebuffer);for(let fi=0;fi<_e;fi++)ft&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(S).__webglTexture,O,Se+fi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xe.get(U).__webglTexture,te,xt+fi)),D.blitFramebuffer(Ie,Le,ae,ue,je,tt,ae,ue,D.DEPTH_BUFFER_BIT,D.NEAREST);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||xe.has(S)){const tn=xe.get(S),Dt=xe.get(U);be.bindFramebuffer(D.READ_FRAMEBUFFER,Rh),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ph);for(let Vt=0;Vt<_e;Vt++)ft?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,O,Se+Vt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,O),en?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Dt.__webglTexture,te,xt+Vt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Dt.__webglTexture,te),O!==0?D.blitFramebuffer(Ie,Le,ae,ue,je,tt,ae,ue,D.COLOR_BUFFER_BIT,D.NEAREST):en?D.copyTexSubImage3D(Ct,te,je,tt,xt+Vt,Ie,Le,ae,ue):D.copyTexSubImage2D(Ct,te,je,tt,Ie,Le,ae,ue);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else en?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Ct,te,je,tt,xt,ae,ue,_e,Je,we,vt.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Ct,te,je,tt,xt,ae,ue,_e,Je,vt.data):D.texSubImage3D(Ct,te,je,tt,xt,ae,ue,_e,Je,we,vt):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,te,je,tt,ae,ue,Je,we,vt.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,te,je,tt,vt.width,vt.height,Je,vt.data):D.texSubImage2D(D.TEXTURE_2D,te,je,tt,ae,ue,Je,we,vt);D.pixelStorei(D.UNPACK_ROW_LENGTH,nt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,cn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ci),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,fs),te===0&&U.generateMipmaps&&D.generateMipmap(Ct),be.unbindTexture()},this.copyTextureToTexture3D=function(S,U,z=null,H=null,O=0){return S.isTexture!==!0&&(Mi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,S=arguments[2],U=arguments[3],O=arguments[4]||0),Mi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,z,H,O)},this.initRenderTarget=function(S){xe.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),be.unbindTexture()},this.resetState=function(){w=0,C=0,P=null,be.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ke._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ke._getUnpackColorSpace()}}const gc={type:"change"},Ha={type:"start"},mh={type:"end"},gr=new as,_c=new ii,Hg=Math.cos(70*Xc.DEG2RAD),bt=new R,Gt=2*Math.PI,lt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},yo=1e-6;class Vg extends nf{constructor(e,t=null){super(e,t),this.state=lt.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:zn.ROTATE,MIDDLE:zn.DOLLY,RIGHT:zn.PAN},this.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new Jt,this._lastTargetPosition=new R,this._quat=new Jt().setFromUnitVectors(e.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wl,this._sphericalDelta=new Wl,this._scale=1,this._panOffset=new R,this._rotateStart=new Te,this._rotateEnd=new Te,this._rotateDelta=new Te,this._panStart=new Te,this._panEnd=new Te,this._panDelta=new Te,this._dollyStart=new Te,this._dollyEnd=new Te,this._dollyDelta=new Te,this._dollyDirection=new R,this._mouse=new Te,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wg.bind(this),this._onPointerDown=Gg.bind(this),this._onPointerUp=$g.bind(this),this._onContextMenu=Jg.bind(this),this._onMouseWheel=qg.bind(this),this._onKeyDown=Yg.bind(this),this._onTouchStart=jg.bind(this),this._onTouchMove=Zg.bind(this),this._onMouseDown=Xg.bind(this),this._onMouseMove=Kg.bind(this),this._interceptControlDown=Qg.bind(this),this._interceptControlUp=e_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(gc),this.update(),this.state=lt.NONE}update(e=null){const t=this.object.position;bt.copy(t).sub(this.target),bt.applyQuaternion(this._quat),this._spherical.setFromVector3(bt),this.autoRotate&&this.state===lt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Gt:n>Math.PI&&(n-=Gt),i<-Math.PI?i+=Gt:i>Math.PI&&(i-=Gt),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(bt.setFromSpherical(this._spherical),bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=bt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new R(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(gr.origin.copy(this.object.position),gr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gr.direction))<Hg?this.object.lookAt(this.target):(_c.setFromNormalAndCoplanarPoint(this.object.up,this.target),gr.intersectPlane(_c,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>yo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>yo||this._lastTargetPosition.distanceToSquared(this.target)>yo?(this.dispatchEvent(gc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Gt/60*this.autoRotateSpeed*e:Gt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){bt.setFromMatrixColumn(t,0),bt.multiplyScalar(-e),this._panOffset.add(bt)}_panUp(e,t){this.screenSpacePanning===!0?bt.setFromMatrixColumn(t,1):(bt.setFromMatrixColumn(t,0),bt.crossVectors(this.object.up,bt)),bt.multiplyScalar(e),this._panOffset.add(bt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;bt.copy(i).sub(this.target);let r=bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Gt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Gt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Gt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Te,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Gg(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Wg(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function $g(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(mh),this.state=lt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Xg(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case zn.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=lt.DOLLY;break;case zn.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=lt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=lt.ROTATE}break;case zn.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=lt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=lt.PAN}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(Ha)}function Kg(s){switch(this.state){case lt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case lt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case lt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function qg(s){this.enabled===!1||this.enableZoom===!1||this.state!==lt.NONE||(s.preventDefault(),this.dispatchEvent(Ha),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(mh))}function Yg(s){this.enabled!==!1&&this._handleKeyDown(s)}function jg(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case ri.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=lt.TOUCH_ROTATE;break;case ri.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=lt.TOUCH_PAN;break;default:this.state=lt.NONE}break;case 2:switch(this.touches.TWO){case ri.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=lt.TOUCH_DOLLY_PAN;break;case ri.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=lt.TOUCH_DOLLY_ROTATE;break;default:this.state=lt.NONE}break;default:this.state=lt.NONE}this.state!==lt.NONE&&this.dispatchEvent(Ha)}function Zg(s){switch(this._trackPointer(s),this.state){case lt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case lt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case lt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case lt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=lt.NONE}}function Jg(s){this.enabled!==!1&&s.preventDefault()}function Qg(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function e_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class t_{constructor(e){this.container=e,this.updaters=[],this.clock=new $u,this.elapsed=0,this.scene=new lu,this.scene.background=new Re("#e6ddca"),this.scene.fog=new Pa("#e6ddca",95,220);const t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight,i=t/n;this.camera=new Ot(42,i,.2,340),this.camera.position.set(28,30,28),this.renderer=new zg({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(t,n),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Rc,this.renderer.outputColorSpace=pt,this.renderer.toneMapping=Ic,this.renderer.toneMappingExposure=1.18,this.renderer.domElement.style.display="block",this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.touchAction="none",this.container.appendChild(this.renderer.domElement),this.controls=new Vg(this.camera,this.renderer.domElement),this.controls.target.set(0,.3,0),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.enableRotate=!0,this.controls.rotateSpeed=.85,this.controls.enableZoom=!0,this.controls.zoomSpeed=1.25,this.controls.enablePan=!0,this.controls.panSpeed=1.05,this.controls.screenSpacePanning=!1,this.controls.minDistance=8,this.controls.maxDistance=120,this.controls.minPolarAngle=.14,this.controls.maxPolarAngle=Math.PI*.46,this.controls.mouseButtons={LEFT:zn.ROTATE,MIDDLE:zn.PAN,RIGHT:zn.ROTATE},this.controls.touches={ONE:ri.ROTATE,TWO:ri.DOLLY_PAN},this.controls.autoRotate=!1,this.controls.autoRotateSpeed=.8,this.controls.update();const r=new Ou("#fff4db","#6b9e8f",2.15);this.scene.add(r),this.sun=new ch("#ffe5ba",3.2),this.sun.position.set(-16,40,24),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-44,right:44,top:44,bottom:-44,near:1,far:120}),this.sun.shadow.bias=-3e-4,this.sun.shadow.normalBias=.025,this.sun.target.position.set(0,0,0),this.scene.add(this.sun,this.sun.target);const o=new Vu("#e1f1e7",.35);this.scene.add(o),this.raycaster=new tf,this.pointer=new Te,this.interactiveMeshesProvider=null,this.onTileClick=null,this.onTileHover=null,this.lastBoardRadius=18,this.bindEvents(),this.startLoop()}registerUpdater(e){this.updaters.push(e)}setTileInteraction({getMeshes:e,onClick:t,onHover:n}){this.interactiveMeshesProvider=e,this.onTileClick=t,this.onTileHover=n}setAutoRotate(e){this.controls.autoRotate=!!e}resetCamera(e=this.lastBoardRadius||18){this.lastBoardRadius=e;const t=this.camera.aspect||1,n=t<.95?Math.min(1.75,.95/Math.max(.5,t)):1,i=Math.min(112,Math.max(32,e*2.15*n)),r=Math.PI/4,o=.72,a=Math.cos(o);this.controls.target.set(0,.3,0),this.camera.position.set(i*a*Math.sin(r),.3+i*Math.sin(o),i*a*Math.cos(r)),this.controls.update()}zoomBy(e){const t=this.camera.position.clone().sub(this.controls.target),n=t.length()||1,i=Math.min(this.controls.maxDistance,Math.max(this.controls.minDistance,n*e));t.setLength(i),this.camera.position.copy(this.controls.target).add(t),this.controls.update()}zoomIn(){this.zoomBy(.8)}zoomOut(){this.zoomBy(1.25)}nudgeFocus(e){if(!e)return;const n=new R(e.x*.2,.3,e.z*.2).clone().sub(this.controls.target).multiplyScalar(.32);this.controls.target.add(n),this.camera.position.add(n)}getCardLaunchOrigin(){const e=new R;this.camera.getWorldDirection(e);const t=new R().crossVectors(e,new R(0,1,0)).normalize(),n=new R().crossVectors(t,e).normalize();return this.controls.target.clone().addScaledVector(e,-12).addScaledVector(n,-2.5).add(new R(0,5.4,0))}projectToScreen(e){const t=e.clone().project(this.camera),n=this.renderer.domElement.getBoundingClientRect();return{x:(t.x+1)/2*n.width+n.left,y:(-t.y+1)/2*n.height+n.top}}bindEvents(){const e=this.renderer.domElement;let t=-1,n=0,i=0,r=!1;const o=new Set;let a=!1;e.addEventListener("contextmenu",l=>l.preventDefault()),e.addEventListener("auxclick",l=>{l.button===1&&l.preventDefault()}),e.addEventListener("mousedown",l=>{l.button===1&&l.preventDefault()}),e.addEventListener("pointerdown",l=>{l.button===1&&l.preventDefault(),o.add(l.pointerId),o.size>1&&(a=!0),t=l.button,n=l.clientX,i=l.clientY,r=!0}),e.addEventListener("pointermove",l=>{const c=e.getBoundingClientRect();if(this.pointer.x=(l.clientX-c.left)/c.width*2-1,this.pointer.y=-((l.clientY-c.top)/c.height)*2+1,l.pointerType!=="touch"&&!r&&this.interactiveMeshesProvider&&this.onTileHover){const d=this.pickTileIndex();this.onTileHover(d,l.clientX,l.clientY)}}),e.addEventListener("pointerup",l=>{const c=Math.hypot(l.clientX-n,l.clientY-i);if(!a&&t===0&&c<8&&this.onTileClick){const d=e.getBoundingClientRect();this.pointer.x=(l.clientX-d.left)/d.width*2-1,this.pointer.y=-((l.clientY-d.top)/d.height)*2+1;const h=this.pickTileIndex();h!==null&&this.onTileClick(h)}o.delete(l.pointerId),o.size===0&&(a=!1),r=!1,t=-1}),e.addEventListener("pointercancel",l=>{o.delete(l.pointerId),o.size===0&&(a=!1),r=!1,t=-1}),this.keysDown=new Set,window.addEventListener("keydown",l=>{var c;["INPUT","TEXTAREA","SELECT"].includes((c=document.activeElement)==null?void 0:c.tagName)||(this.keysDown.add(l.key.toLowerCase()),l.key.toLowerCase()==="r"?this.resetCamera():l.key==="+"||l.key==="="?this.zoomIn():(l.key==="-"||l.key==="_")&&this.zoomOut())}),window.addEventListener("keyup",l=>{this.keysDown.delete(l.key.toLowerCase())}),window.addEventListener("resize",()=>this.handleResize())}pickTileIndex(){var t;if(!this.interactiveMeshesProvider)return null;this.raycaster.setFromCamera(this.pointer,this.camera);const e=this.raycaster.intersectObjects(this.interactiveMeshesProvider(),!1);if(e.length>0){const n=(t=e[0].object.userData)==null?void 0:t.tileIndex;return typeof n=="number"?n:null}return null}handleResize(){const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)}startLoop(){const e=()=>{requestAnimationFrame(e);const t=Math.min(.05,this.clock.getDelta());if(this.elapsed+=t,this.keysDown.has("q")||this.keysDown.has("e")){const n=(this.keysDown.has("q")?1:-1)*t*1.4,i=this.camera.position.clone().sub(this.controls.target);i.applyAxisAngle(new R(0,1,0),n),this.camera.position.copy(this.controls.target).add(i)}this.controls.update(),this.controls.target.x=Math.min(36,Math.max(-36,this.controls.target.x)),this.controls.target.z=Math.min(36,Math.max(-36,this.controls.target.z)),this.controls.target.y=.3;for(const n of this.updaters)n(t,this.elapsed);this.renderer.render(this.scene,this.camera)};requestAnimationFrame(e)}}const Is=[{id:0,name:"Đỏ San Hô",hex:"#e0483e",light:"#ff8a80",dark:"#9e2a23",badgeBg:"#fde8e6"},{id:1,name:"Xanh Ngọc Bích",hex:"#1f9d7a",light:"#5be3bc",dark:"#12634c",badgeBg:"#e2f7f0"},{id:2,name:"Vàng Hoàng Kim",hex:"#e69f00",light:"#ffd54f",dark:"#9e6b00",badgeBg:"#fff5d6"},{id:3,name:"Tím Hoa Cà",hex:"#7c4dff",light:"#b89cff",dark:"#4d27b5",badgeBg:"#efe9ff"},{id:4,name:"Xanh Biển Đậm",hex:"#2575d6",light:"#6fb3ff",dark:"#164b8c",badgeBg:"#e6f1ff"},{id:5,name:"Hồng Sen",hex:"#d63384",light:"#ff7dbe",dark:"#8f1c55",badgeBg:"#fce8f2"}],$i=[{id:0,name:"Đội Đỏ",shortName:"Đội A",hex:"#d9483b",light:"#fde8e6"},{id:1,name:"Đội Xanh",shortName:"Đội B",hex:"#1e88e5",light:"#e3f2fd"},{id:2,name:"Đội Vàng",shortName:"Đội C",hex:"#d4931d",light:"#fff4d6"}];function xo(s){return s<=2?[0,1]:s===3?[0,0,1]:s===4?[0,0,1,1]:s===5?[0,0,0,1,1]:[0,0,0,1,1,1]}const n_=["Bếp Trưởng An","Cô Ba Phở","Anh Hai Cơm Tấm","Chú Tư Cà Phê","Bé Mai Trà Sữa","Ông Năm Bánh Mì"],ga=[{value:500,label:"500K",name:"Tờ Vàng Son",color:"#c94a3d",light:"#f6d2cc",accent:"#f2be4f"},{value:200,label:"200K",name:"Tờ Hoàng Kim",color:"#d4931d",light:"#fff0c2",accent:"#8c5319"},{value:100,label:"100K",name:"Tờ Cam Đào",color:"#d97543",light:"#ffe5d4",accent:"#7e3b1b"},{value:50,label:"50K",name:"Tờ Ngọc Bích",color:"#3e8073",light:"#dff2ec",accent:"#204e45"}],i_={factory:{label:"Nhà Máy",icon:"🏭",bonusDesc:"Khu công nghiệp sản xuất thu nhập cao"},hotel:{label:"Khách Sạn",icon:"🏨",bonusDesc:"Khách sạn 5 sao đón khách du lịch"},school:{label:"Trường Học",icon:"🏫",bonusDesc:"Trường học hiện đại tăng giá trị cả khu phố"},hospital:{label:"Bệnh Viện",icon:"🏥",bonusDesc:"Trung tâm y tế chăm sóc cư dân"},company:{label:"Công Ty",icon:"🏢",bonusDesc:"Tòa nhà văn phòng tập đoàn lớn"},mall:{label:"Trung Tâm TM",icon:"🏬",bonusDesc:"Tổ hợp mua sắm sầm uất bậc nhất"},bank:{label:"Ngân Hàng",icon:"🏦",bonusDesc:"Trung tâm tài chính của thành phố"}},gh=[{index:0,name:"Phố Cổ Hà Nội",shortName:"Hà Nội",style:"hanoi",styleLabel:"Nhà ống Phố Cổ Hà Nội",color:"#d9654f",properties:[{id:"hn-1",name:"Hàng Đào",price:100,buildCost:80,rents:[20,55,110,210]},{id:"hn-2",name:"Phở Gia Truyền",price:120,buildCost:80,rents:[25,65,130,240]},{id:"hn-school",name:"Trường Chu Văn An",price:180,buildCost:100,rents:[42,100,195,360],buildingType:"school"},{id:"hn-3",name:"Cà Phê Trứng",price:140,buildCost:90,rents:[30,75,150,280]},{id:"hn-4",name:"Gốm Bát Tràng",price:160,buildCost:100,rents:[35,85,170,320]},{id:"hn-factory",name:"Nhà Máy Dệt 8/3",price:220,buildCost:120,rents:[52,125,240,440],buildingType:"factory"}]},{index:1,name:"Phố Đèn Lồng Hội An",shortName:"Hội An",style:"hoian",styleLabel:"Nhà cổ tường vàng & đèn lồng Hội An",color:"#e5a63a",properties:[{id:"ha-1",name:"Nhà Tường Vàng",price:170,buildCost:110,rents:[38,95,190,350]},{id:"ha-2",name:"Tiệm Đèn Lồng",price:190,buildCost:110,rents:[42,105,210,390]},{id:"ha-hotel",name:"Khách Sạn Phố Hội",price:260,buildCost:140,rents:[65,155,300,540],buildingType:"hotel"},{id:"ha-3",name:"Quán Cao Lầu",price:210,buildCost:120,rents:[48,120,235,430]},{id:"ha-4",name:"Chùa Cầu",price:230,buildCost:130,rents:[52,130,260,470]},{id:"ha-hospital",name:"Bệnh Viện Quốc Tế",price:250,buildCost:130,rents:[60,145,285,510],buildingType:"hospital"}]},{index:2,name:"Phố Biển Nha Trang",shortName:"Nha Trang",style:"nhatrang",styleLabel:"Biệt thự & Resort biển Nha Trang",color:"#3e8073",properties:[{id:"nt-1",name:"Quán Hải Sản",price:240,buildCost:140,rents:[55,140,280,500]},{id:"nt-2",name:"Kem Dừa Bãi Biển",price:260,buildCost:140,rents:[60,150,300,540]},{id:"nt-mall",name:"TTTM Biển Xanh",price:320,buildCost:160,rents:[80,195,380,680],buildingType:"mall"},{id:"nt-3",name:"Resort Sóng Xanh",price:280,buildCost:150,rents:[65,165,330,590]},{id:"nt-4",name:"Bến Du Thuyền",price:300,buildCost:160,rents:[72,180,360,640]},{id:"nt-company",name:"Công Ty Hàng Hải",price:340,buildCost:170,rents:[85,210,410,730],buildingType:"company"}]},{index:3,name:"Phố Hoa Đà Lạt",shortName:"Đà Lạt",style:"dalat",styleLabel:"Biệt thự mái dốc & hoa Đà Lạt",color:"#8b6bb1",properties:[{id:"dl-1",name:"Nhà Kính Hoa Hồng",price:310,buildCost:170,rents:[75,190,380,680]},{id:"dl-2",name:"Tiệm Bánh Mứt",price:330,buildCost:170,rents:[80,200,400,720]},{id:"dl-bank",name:"Ngân Hàng Trung Ương",price:400,buildCost:200,rents:[105,260,510,900],buildingType:"bank"},{id:"dl-3",name:"Biệt Thự Thông",price:350,buildCost:180,rents:[88,220,435,780]},{id:"dl-4",name:"Hồ Xuân Hương",price:370,buildCost:190,rents:[95,240,470,840]},{id:"dl-hotel",name:"Khách Sạn Đà Lạt Palace",price:420,buildCost:210,rents:[112,275,540,960],buildingType:"hotel"}]},{index:4,name:"Phố Chợ Bến Thành",shortName:"Sài Gòn",style:"saigon",styleLabel:"Nhà phố & kiến trúc Bến Thành Sài Gòn",color:"#cf5a7a",properties:[{id:"sg-1",name:"Sạp Chợ Bến Thành",price:380,buildCost:200,rents:[98,250,490,880]},{id:"sg-company",name:"Tập Đoàn Công Nghệ",price:440,buildCost:220,rents:[122,305,600,1040],buildingType:"company"},{id:"sg-2",name:"Quán Cơm Tấm",price:395,buildCost:200,rents:[105,265,520,920]},{id:"sg-3",name:"Phố Đi Bộ",price:410,buildCost:210,rents:[112,280,550,960]},{id:"sg-mall",name:"TTTM Sài Gòn Square",price:460,buildCost:230,rents:[130,325,630,1100],buildingType:"mall"},{id:"sg-4",name:"Tháp Hoa Sen",price:430,buildCost:220,rents:[120,300,590,1020]}]},{index:5,name:"Phố Cố Đô Huế",shortName:"Cố Đô Huế",style:"hue",styleLabel:"Nhà rường & mái cung đình Cố Đô Huế",color:"#4673a8",properties:[{id:"hu-1",name:"Nhà Vườn An Hiên",price:440,buildCost:220,rents:[125,310,610,1060]},{id:"hu-school",name:"Quốc Học Huế",price:470,buildCost:230,rents:[135,340,660,1150],buildingType:"school"},{id:"hu-2",name:"Quán Bún Bò Huế",price:460,buildCost:230,rents:[132,330,640,1120]},{id:"hu-3",name:"Cầu Trường Tiền",price:480,buildCost:240,rents:[140,350,680,1180]},{id:"hu-factory",name:"Nhà Máy Thủ Công",price:490,buildCost:240,rents:[145,365,700,1220],buildingType:"factory"},{id:"hu-4",name:"Phủ Đệ Hoàng Gia",price:500,buildCost:250,rents:[150,380,730,1260]}]}],vc=[{kind:"go",name:"XUẤT PHÁT",subtitle:"+200K qua trạm",color:"#3e8073",icon:"🏁"},{kind:"rest",name:"TRẠM NGHỈ",subtitle:"Nghỉ 1 lượt / 50K",color:"#84654b",icon:"☕"},{kind:"festival",name:"LỄ HỘI PHỐ",subtitle:"+150K & Thẻ Quà",color:"#d9654f",icon:"🏮"},{kind:"travel",name:"DU LỊCH",subtitle:"Bay tới ô bất kỳ",color:"#2575d6",icon:"✈️"},{kind:"market",name:"CHỢ ĐÊM",subtitle:"+100K & Lộc Buôn",color:"#cf5a7a",icon:"🛍️"},{kind:"golden",name:"CƠ HỘI VÀNG",subtitle:"Thưởng Đặc Biệt",color:"#dfa128",icon:"🌟"}],yc=[{id:"tip-khach",title:"Khách Du Lịch Hào Phóng",desc:"Khách ghé phố khen ngon, thưởng nóng cho bạn!",effect:"gain",amount:200},{id:"khai-truong",title:"Khai Trương Hồng Phát",desc:"Phố xá nhộn nhịp cuối tuần, doanh thu tăng vọt!",effect:"gain",amount:150},{id:"thu-ho-gia",title:"Thu Quỹ Mừng Lễ Hội",desc:"Mỗi người chơi khác gửi bạn 50K tiền góp hội.",effect:"collect_all",amount:50},{id:"sua-mai-ngoai",title:"Tu Sửa Mái Ngói Phố Cổ",desc:"Đóng phí bảo trì hạ tầng và đèn lồng cho khu phố.",effect:"pay",amount:100},{id:"nang-cap-mien-phi",title:"Thợ Giỏi Ghé Thăm",desc:"Tặng ngay 1 lần nâng cấp miễn phí cho một nhà bạn sở hữu!",effect:"free_upgrade",amount:0},{id:"ve-xuat-phat",title:"Đoàn Lân Đón Đầu Phố",desc:"Tiến thẳng về ô XUẤT PHÁT và nhận 200K thưởng!",effect:"goto_go",amount:200},{id:"thue-doanh-thu",title:"Đóng Phí Vệ Sinh Phố",desc:"Nộp quỹ giữ gìn phố sạch đẹp 80K.",effect:"pay",amount:80},{id:"loc-dau-nam",title:"Lộc Rồng May Mắn",desc:"Mở bao lì xì vàng nhận ngay 250K!",effect:"gain",amount:250},{id:"giam-gia-cho",title:"Tài Trợ Đèn Lồng",desc:"Mỗi nhà bạn đang sở hữu mang về 40K tiền thưởng trang trí.",effect:"per_house",amount:40},{id:"chuyen-xe-du-lich",title:"Chuyến Xe Du Lịch",desc:"Tiến thêm 3 bước tới ô phía trước!",effect:"advance",amount:3}],Wt=["Đất Sổ Đỏ","Nhà Dân (Cấp 1)","Nhà Phố (Cấp 2)","Biệt Thự (Cấp 3)"];function s_(s){return s<=4?4:Math.min(6,Math.max(4,s))}function Wi(s){const e=[];let t=Math.max(0,Math.round(s));const n=[500,200,100,50];for(const i of n)for(;t>=i&&e.length<6;)e.push(i),t-=i;return e.length===0&&s>0&&e.push(50),e}function r_(s){const e={500:0,200:0,100:0,50:0};let t=Math.max(0,Math.floor(s));if(t>=500){const i=Math.max(1,Math.floor(t*.45/500));e[500]=Math.min(i,Math.floor(t/500)),t-=e[500]*500}if(t>=200){const i=Math.max(1,Math.floor(t*.48/200));e[200]=Math.min(i,Math.floor(t/200)),t-=e[200]*200}if(t>=100){const i=Math.max(1,Math.floor(t*.55/100));e[100]=Math.min(i,Math.floor(t/100)),t-=e[100]*100}e[50]=Math.floor(t/50);const n=t-e[50]*50;return{counts:e,leftover:n}}function xc(s=4){const e=Math.min(6,Math.max(4,s)),t=e===4?8:e===5?7:6,r=(t+1)*3.12/(2*Math.sin(Math.PI/e)),o=r*Math.cos(Math.PI/e),a=gh.slice(0,e),l=[];for(let h=0;h<e;h++){const u=3*Math.PI/4-h*(2*Math.PI/e);l.push({x:r*Math.cos(u),z:r*Math.sin(u),angle:u})}const c=[],d=[];for(let h=0;h<e;h++){const u=l[h],p=l[(h+1)%e],g=vc[h%vc.length],_=Math.hypot(u.x,u.z)||1,m=u.x/_,f=u.z/_,v=p.x-u.x,x=p.z-u.z,y=Math.hypot(v,x)||1;let E=x/y,w=-v/y;const C=(u.x+p.x)*.5,P=(u.z+p.z)*.5;E*C+w*P<0&&(E=-E,w=-w);const T=Math.atan2(E,w),b={index:c.length,kind:"corner",cornerKind:g.kind,name:g.name,subtitle:g.subtitle,icon:g.icon,color:g.color,streetIndex:h,x:u.x,z:u.z,outX:m,outZ:f,rotY:e===4?T:Math.atan2(m,f),width:e===4?3.05:2.68,depth:e===4?3.05:2.68};c.push(b),d.push(b);const I=a[h];let k=0;for(let F=1;F<=t;F++){const X=F/(t+1),Y=u.x+v*X,$=u.z+x*X,J=t>=8&&F===3||t===7&&F===3||t===6&&F===3&&h%2===0,V=t>=8&&F===6||t===7&&F===6&&h%2===1||t===6&&F===3&&h%2===1;if(J||V){const ie=V;c.push({index:c.length,kind:ie?"tax":"chance",name:ie?"Thuế Thịnh Vượng":"Thẻ Cơ Hội",subtitle:ie?"Nộp 100K quỹ phố":"Rút thẻ sự kiện",icon:ie?"💰":"🎴",color:ie?"#b64738":"#e5a63a",taxAmount:ie?100:0,streetIndex:h,x:Y,z:$,outX:E,outZ:w,rotY:T,width:2.45,depth:2.85})}else{const ie=I.properties[k%I.properties.length];k++,c.push({index:c.length,kind:"property",id:ie.id,name:ie.name,price:ie.price,buildCost:ie.buildCost,rents:ie.rents,buildingType:ie.buildingType||null,streetIndex:h,streetName:I.name,streetShort:I.shortName,streetStyle:I.style,streetStyleLabel:I.styleLabel,color:I.color,x:Y,z:$,outX:E,outZ:w,rotY:T,width:2.45,depth:2.85})}}}return{tiles:c,corners:d,circumradius:r,apothem:o,streetCount:e,streetsUsed:a,tilesPerSide:t}}function ot(s,e,t,n,i,r){const o=Math.min(r,n/2,i/2);s.beginPath(),s.moveTo(e+o,t),s.lineTo(e+n-o,t),s.quadraticCurveTo(e+n,t,e+n,t+o),s.lineTo(e+n,t+i-o),s.quadraticCurveTo(e+n,t+i,e+n-o,t+i),s.lineTo(e+o,t+i),s.quadraticCurveTo(e,t+i,e,t+i-o),s.lineTo(e,t+o),s.quadraticCurveTo(e,t,e+o,t),s.closePath()}function Lr(s,e,t,n,i,r){const o=String(e).split(" "),a=[];let l="";for(const d of o){const h=l?`${l} ${d}`:d;s.measureText(h).width>i&&l?(a.push(l),l=d):l=h}l&&a.push(l);const c=n-(a.length-1)*r/2;a.forEach((d,h)=>{s.fillText(d,t,c+h*r)})}function o_(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.fillStyle="#f8ecd3",e.fillRect(0,0,256,256),e.strokeStyle="#dfcfb2",e.lineWidth=4,e.strokeRect(2,2,252,252),e.fillStyle="#a2c7a4";const t=[[0,0],[256,0],[256,256],[0,256]];for(const[i,r]of t)e.beginPath(),e.arc(i,r,56,0,Math.PI*2),e.fill();e.fillStyle="#cd8661";for(let i=0;i<4;i++)e.save(),e.translate(128,128),e.rotate(i*Math.PI/2),e.beginPath(),e.ellipse(0,-46,18,34,0,0,Math.PI*2),e.fill(),e.restore();e.fillStyle="#659e65",e.beginPath(),e.moveTo(128,92),e.lineTo(164,128),e.lineTo(128,164),e.lineTo(92,128),e.closePath(),e.fill(),e.fillStyle="#f8ecd3",e.beginPath(),e.arc(128,128,14,0,Math.PI*2),e.fill();const n=new ls(s);return n.colorSpace=pt,n.wrapS=hi,n.wrapT=hi,n}function a_(s){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d");if(t.fillStyle="#ffffff",t.fillRect(0,0,512,512),t.strokeStyle="#d1b58d",t.lineWidth=10,ot(t,12,12,488,488,30),t.stroke(),s.kind==="corner")t.fillStyle=s.color||"#3e8073",ot(t,22,22,468,468,28),t.fill(),t.fillStyle="#ffffff",ot(t,38,38,436,436,22),t.fill(),t.fillStyle=s.color||"#3e8073",ot(t,52,50,408,86,18),t.fill(),t.fillStyle="#ffffff",t.font="900 44px Nunito, system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s.name,256,94),t.font='136px "Segoe UI Emoji", "Apple Color Emoji", sans-serif',t.fillText(s.icon||"⭐",256,260),t.fillStyle="#ffefc2",ot(t,50,366,412,82,18),t.fill(),t.fillStyle="#201510",t.font="900 36px Nunito, system-ui, sans-serif",t.fillText(s.subtitle||"",256,409);else if(s.kind==="chance"||s.kind==="tax")t.fillStyle=s.kind==="tax"?"#fff0e9":"#fff8df",ot(t,20,20,472,472,24),t.fill(),t.fillStyle=s.color,ot(t,26,26,460,96,18),t.fill(),t.fillStyle="#ffffff",t.font="900 44px Nunito, system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s.name,256,75),t.font='140px "Segoe UI Emoji", "Apple Color Emoji", sans-serif',t.fillText(s.icon||"🎴",256,256),t.fillStyle="#201510",t.font="900 38px Nunito, system-ui, sans-serif",t.fillText(s.subtitle,256,414);else{t.fillStyle=s.color||"#d9654f",ot(t,20,18,472,66,14),t.fill(),t.fillStyle="#ffffff",t.font="900 34px Nunito, system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText((s.streetShort||"PHỐ").toUpperCase(),256,52),t.fillStyle="#140e0a";const i=String(s.name).length>16?42:50;t.font=`900 ${i}px Nunito, system-ui, sans-serif`,Lr(t,s.name,256,152,460,50),t.fillStyle="#ffe79e",ot(t,90,232,332,72,16),t.fill(),t.strokeStyle="#a8741e",t.lineWidth=4,t.stroke(),t.fillStyle="#7a2208",t.font="900 48px Nunito, system-ui, sans-serif",t.fillText(`${s.price}K`,256,270),t.fillStyle="#f3e7cf",ot(t,76,326,360,162,14),t.fill()}const n=new ls(e);return n.colorSpace=pt,n.anisotropy=16,n}function l_(s,e){const t=document.createElement("canvas");t.width=300,t.height=420;const n=t.getContext("2d");n.fillStyle=(e==null?void 0:e.hex)||"#d9654f",ot(n,0,0,300,420,24),n.fill(),n.fillStyle="#fff8e9",ot(n,12,12,276,396,18),n.fill(),n.fillStyle=s.streetColor||"#3e8073",ot(n,22,22,256,54,12),n.fill(),n.fillStyle="#fffdf5",n.font="900 18px Nunito, system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText((s.streetName||"QUÂN BÀI NHÀ").toUpperCase(),150,49),n.fillStyle="#f6ebd5",ot(n,32,92,236,165,16),n.fill(),n.strokeStyle=(e==null?void 0:e.hex)||"#937253",n.lineWidth=4,n.stroke();const i=s.level??1;if(n.save(),n.translate(150,184),n.fillStyle="#d8c3a5",n.beginPath(),n.ellipse(0,48,72,14,0,0,Math.PI*2),n.fill(),n.strokeStyle=(e==null?void 0:e.hex)||"#e0483e",n.lineWidth=7,i===0)n.fillStyle="#97c48d",ot(n,-56,4,112,42,8),n.fill(),n.stroke(),n.fillStyle="#fff8e9",ot(n,-28,-36,56,48,6),n.fill(),n.strokeStyle="#937253",n.lineWidth=3,n.stroke(),n.fillStyle=(e==null?void 0:e.hex)||"#d9654f",n.font="900 16px Nunito, sans-serif",n.fillText("SỔ ĐỎ",0,-12);else{const o=Math.min(3,i),a=28+o*18,l=92,c=44-a;n.fillStyle="#fffdf5",ot(n,-l/2,c,l,a,6),n.fill(),n.stroke(),n.fillStyle="#c85d44",n.beginPath(),n.moveTo(-l/2-14,c+2),n.lineTo(0,c-34),n.lineTo(l/2+14,c+2),n.closePath(),n.fill(),n.stroke(),n.fillStyle="#f2be4f";for(let d=0;d<o;d++){const h=c+10+d*18;n.fillRect(-26,h,16,12),n.fillRect(10,h,16,12)}n.fillStyle="#7e482b",ot(n,-11,20,22,24,4),n.fill()}n.restore(),n.fillStyle=(e==null?void 0:e.hex)||"#d9654f",ot(n,50,244,200,32,16),n.fill(),n.fillStyle="#fffdf5",n.font="900 16px Nunito, system-ui, sans-serif",n.fillText(s.badge||Wt[i]||"XÂY NHÀ",150,261),n.fillStyle="#382b25",n.font="900 24px Nunito, system-ui, sans-serif",Lr(n,s.name||"Nhà Phố",150,310,244,28),n.fillStyle="#f2e5cd",ot(n,28,348,244,46,12),n.fill(),n.fillStyle="#594237",n.font="900 20px Nunito, system-ui, sans-serif",n.fillText(s.footer||`${s.cost||100}K`,150,372);const r=new ls(t);return r.colorSpace=pt,r.anisotropy=4,r}function c_(s){const e=ga.find(r=>r.value===s)||ga[2],t=document.createElement("canvas");t.width=420,t.height=240;const n=t.getContext("2d");n.fillStyle=e.color,ot(n,0,0,420,240,20),n.fill(),n.fillStyle=e.light,ot(n,14,14,392,212,14),n.fill(),n.strokeStyle=e.color,n.lineWidth=4,ot(n,24,24,372,192,10),n.stroke(),n.fillStyle="#f2be4f",n.beginPath(),n.arc(210,120,62,0,Math.PI*2),n.fill(),n.strokeStyle=e.accent,n.lineWidth=5,n.stroke(),n.fillStyle="#382b25",n.font="900 44px Nunito, system-ui, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e.label,210,122),n.fillStyle=e.color,n.font="900 24px Nunito, system-ui, sans-serif",n.textAlign="left",n.fillText(e.label,38,48),n.textAlign="right",n.fillText(e.label,382,196),n.fillStyle=e.accent,n.font="800 15px Nunito, system-ui, sans-serif",n.textAlign="center",n.fillText("NGÂN HÀNG PHỐ THỊ",210,42),n.fillText(e.name.toUpperCase(),210,198);const i=new ls(t);return i.colorSpace=pt,i.anisotropy=4,i}function h_(s,e,t="#e5a63a"){const n=document.createElement("canvas");n.width=300,n.height=420;const i=n.getContext("2d");i.fillStyle=t,ot(i,0,0,300,420,24),i.fill(),i.fillStyle="#fff8e9",ot(i,12,12,276,396,18),i.fill(),i.fillStyle=t,ot(i,24,24,252,54,12),i.fill(),i.fillStyle="#fffdf5",i.font="900 20px Nunito, system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("THẺ SỰ KIỆN",150,52),i.font='82px "Segoe UI Emoji", "Apple Color Emoji", sans-serif',i.fillText("🏮",150,152),i.fillStyle="#382b25",i.font="900 24px Nunito, system-ui, sans-serif",Lr(i,s,150,245,240,28),i.fillStyle="#f2e5cd",ot(i,24,310,252,76,12),i.fill(),i.fillStyle="#594237",i.font="800 17px Nunito, system-ui, sans-serif",Lr(i,e,150,348,224,22);const r=new ls(n);return r.colorSpace=pt,r.anisotropy=4,r}function d_(s="house"){const e=document.createElement("canvas");e.width=256,e.height=360;const t=e.getContext("2d");t.fillStyle=s==="money"?"#3e8073":"#b64738",ot(t,0,0,256,360,20),t.fill(),t.strokeStyle="#f2be4f",t.lineWidth=6,ot(t,16,16,224,328,14),t.stroke(),t.fillStyle="#f2be4f",t.beginPath(),t.arc(128,180,48,0,Math.PI*2),t.fill(),t.fillStyle="#fff8e9",t.font="900 26px Nunito, system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s==="money"?"XU":"PHỐ",128,181);const n=new ls(e);return n.colorSpace=pt,n}function Mc(s,e){if(e===ad)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ha||e===Gc){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===ha)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class u_ extends ds{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new __(t)}),this.register(function(t){return new v_(t)}),this.register(function(t){return new A_(t)}),this.register(function(t){return new C_(t)}),this.register(function(t){return new R_(t)}),this.register(function(t){return new x_(t)}),this.register(function(t){return new M_(t)}),this.register(function(t){return new b_(t)}),this.register(function(t){return new S_(t)}),this.register(function(t){return new g_(t)}),this.register(function(t){return new T_(t)}),this.register(function(t){return new y_(t)}),this.register(function(t){return new E_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new p_(t)}),this.register(function(t){return new P_(t)}),this.register(function(t){return new I_(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Ps.extractUrlBase(e);o=Ps.resolveURL(c,this.path)}else o=Ps.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new lh(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(d){t(d),r.manager.itemEnd(e)},a)}catch(d){a(d)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===_h){try{o[Ve.KHR_BINARY_GLTF]=new L_(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Ve.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new $_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(h){case Ve.KHR_MATERIALS_UNLIT:o[h]=new m_;break;case Ve.KHR_DRACO_MESH_COMPRESSION:o[h]=new D_(r,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:o[h]=new N_;break;case Ve.KHR_MESH_QUANTIZATION:o[h]=new U_;break;default:u.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function f_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class p_{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const d=new Re(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],Ht);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ch(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zu(d),c.distance=h;break;case"spot":c=new Bu(d),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Un(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class m_{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return an}extendParams(e,t,n){const i=[];e.color=new Re(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ht),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,pt))}return Promise.all(i)}}class g_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class __{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(a,a)}return Promise.all(r)}}class v_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class y_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class x_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ht)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,pt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class M_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class b_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],Ht),Promise.all(r)}}class S_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class T_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],Ht),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,pt)),Promise.all(r)}}class w_{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class E_{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class A_{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class C_{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class R_{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class P_{constructor(e){this.name=Ve.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,d=i.count,h=i.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,h,u,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(d*h);return o.decodeGltfBuffer(new Uint8Array(p),d,h,u,i.mode,i.filter),p})})}else return null}}class I_{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==rn.TRIANGLES&&c.mode!==rn.TRIANGLE_STRIP&&c.mode!==rn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const d=c.pop(),h=d.isGroup?d.children:[d],u=c[0].count,p=[];for(const g of h){const _=new De,m=new R,f=new Jt,v=new R(1,1,1),x=new pu(g.geometry,g.material,u);for(let y=0;y<u;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,_.compose(m,f,v));for(const y in l)if(y==="_COLOR_0"){const E=l[y];x.instanceColor=new ua(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);mt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),p.push(x)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}}const _h="glTF",bs=12,bc={JSON:1313821514,BIN:5130562};class L_{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,bs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_h)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-bs,r=new DataView(e,bs);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===bc.JSON){const c=new Uint8Array(e,bs+o,a);this.content=n.decode(c)}else if(l===bc.BIN){const c=bs+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class D_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const d in o){const h=_a[d]||d.toLowerCase();a[h]=o[d]}for(const d in e.attributes){const h=_a[d]||d.toLowerCase();if(o[d]!==void 0){const u=n.accessors[e.attributes[d]],p=ji[u.componentType];c[h]=p.name,l[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,u){i.decodeDracoFile(d,function(p){for(const g in p.attributes){const _=p.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}h(p)},a,c,Ht,u)})})}}class N_{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class U_{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}}class vh extends ks{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=i-t,h=(n-t)/d,u=h*h,p=u*h,g=e*c,_=g-c,m=-2*p+3*u,f=p-u,v=1-m,x=f-u+h;for(let y=0;y!==a;y++){const E=o[_+y+a],w=o[_+y+l]*d,C=o[g+y+a],P=o[g+y]*d;r[y]=v*E+x*w+m*C+f*P}return r}}const O_=new Jt;class F_ extends vh{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return O_.fromArray(r).normalize().toArray(r),r}}const rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ji={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sc={9728:kt,9729:Zt,9984:Dc,9985:vr,9986:ws,9987:Bn},Tc={33071:oi,33648:Ar,10497:hi},Mo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},_a={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ni={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},B_={CUBICSPLINE:void 0,LINEAR:Ns,STEP:Ds},bo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function k_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ee({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wn})),s.DefaultMaterial}function xi(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Un(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function z_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,d=e.length;c<d;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){const h=e[c];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(u)}if(i){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(u)}if(r){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const d=c[0],h=c[1],u=c[2];return n&&(s.morphAttributes.position=d),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function H_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function V_(s){let e;const t=s.extensions&&s.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+So(t.attributes):e=s.indices+":"+So(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+So(s.targets[n]);return e}function So(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function va(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function G_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const W_=new De;class $_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new f_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Uu(this.options.manager):this.textureLoader=new Gu(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return xi(r,a,i),Un(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,d]of o.children.entries())r(d,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Ps.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Mo[i.type],a=ji[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new zt(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Mo[i.type],c=ji[i.componentType],d=c.BYTES_PER_ELEMENT,h=d*l,u=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let _,m;if(p&&p!==h){const f=Math.floor(u/p),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count;let x=t.cache.get(v);x||(_=new c(a,f*p,i.count*p/d),x=new cu(_,p/d),t.cache.add(v,x)),m=new Ia(x,l,u%p/d,g)}else a===null?_=new c(i.count*l):_=new c(a,u,i.count*l),m=new zt(_,l,g);if(i.sparse!==void 0){const f=Mo.SCALAR,v=ji[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new v(o[1],x,i.sparse.count*f),w=new c(o[2],y,i.sparse.count*l);a!==null&&(m=new zt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,P=E.length;C<P;C++){const T=E[C];if(m.setX(T,w[C*l]),l>=2&&m.setY(T,w[C*l+1]),l>=3&&m.setZ(T,w[C*l+2]),l>=4&&m.setW(T,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);const u=(r.samplers||{})[o.sampler]||{};return d.magFilter=Sc[u.magFilter]||Zt,d.minFilter=Sc[u.minFilter]||Bn,d.wrapS=Tc[u.wrapS]||hi,d.wrapT=Tc[u.wrapT]||hi,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==kt&&d.minFilter!==Zt,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const u=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(l).then(function(h){return new Promise(function(u,p){let g=u;t.isImageBitmapLoader===!0&&(g=function(_){const m=new St(_);m.needsUpdate=!0,u(m)}),t.load(Ps.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Un(h,o),h.userData.mimeType=o.mimeType||G_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ve.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new sh,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new ih,Sn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ee}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[Ve.KHR_MATERIALS_UNLIT]){const h=i[Ve.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Ht),a.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,pt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=$t);const d=r.alphaMode||bo.OPAQUE;if(d===bo.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===bo.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==an&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Te(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==an&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==an){const h=r.emissiveFactor;a.emissive=new Re().setRGB(h[0],h[1],h[2],Ht)}return r.emissiveTexture!==void 0&&o!==an&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,pt)),Promise.all(c).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Un(h,r),t.associations.set(h,{materials:e}),r.extensions&&xi(i,h,r),h})}createUniqueName(e){const t=rt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return wc(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],d=V_(c),h=i[d];if(h)o.push(h.promise);else{let u;c.extensions&&c.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=wc(new Lt,c,t),i[d]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const d=o[l].material===void 0?k_(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],h=[];for(let p=0,g=d.length;p<g;p++){const _=d[p],m=o[p];let f;const v=c[p];if(m.mode===rn.TRIANGLES||m.mode===rn.TRIANGLE_STRIP||m.mode===rn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new du(_,v):new L(_,v),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===rn.TRIANGLE_STRIP?f.geometry=Mc(f.geometry,Gc):m.mode===rn.TRIANGLE_FAN&&(f.geometry=Mc(f.geometry,ha));else if(m.mode===rn.LINES)f=new _u(_,v);else if(m.mode===rn.LINE_STRIP)f=new Na(_,v);else if(m.mode===rn.LINE_LOOP)f=new vu(_,v);else if(m.mode===rn.POINTS)f=new yu(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&H_(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Un(f,r),m.extensions&&xi(i,f,m),t.assignFinalMaterial(f),h.push(f)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&xi(i,h[0],r),h[0];const u=new Ze;r.extensions&&xi(i,u,r),t.associations.set(u,{meshes:e});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Ot(Xc.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Fa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Un(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,d=o.length;c<d;c++){const h=o[c];if(h){a.push(h);const u=new De;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new La(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let h=0,u=i.channels.length;h<u;h++){const p=i.channels[h],g=i.samplers[p.sampler],_=p.target,m=_.node,f=i.parameters!==void 0?i.parameters[g.input]:g.input,v=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",v)),c.push(g),d.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(h){const u=h[0],p=h[1],g=h[2],_=h[3],m=h[4],f=[];for(let v=0,x=u.length;v<x;v++){const y=u[v],E=p[v],w=g[v],C=_[v],P=m[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const T=n._createAnimationTracks(y,E,w,C,P);if(T)for(let b=0;b<T.length;b++)f.push(T[b])}return new Cu(r,void 0,f)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,d=a.length;c<d;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const d=c[0],h=c[1],u=c[2];u!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(u,W_)});for(let p=0,g=h.length;p<g;p++)d.add(h[p]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(r.isBone===!0?d=new th:c.length>1?d=new Ze:c.length===1?d=c[0]:d=new mt,d!==c[0])for(let h=0,u=c.length;h<u;h++)d.add(c[h]);if(r.name&&(d.userData.name=r.name,d.name=o),Un(d,r),r.extensions&&xi(n,d,r),r.matrix!==void 0){const h=new De;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return i.associations.has(d)||i.associations.set(d,{}),i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Ze;n.name&&(r.name=i.createUniqueName(n.name)),Un(r,n),n.extensions&&xi(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,h=l.length;d<h;d++)r.add(l[d]);const c=d=>{const h=new Map;for(const[u,p]of i.associations)(u instanceof Sn||u instanceof St)&&h.set(u,p);return d.traverse(u=>{const p=i.associations.get(u);p!=null&&h.set(u,p)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];ni[r.path]===ni.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(ni[r.path]){case ni.weights:c=ss;break;case ni.rotation:c=rs;break;case ni.position:case ni.scale:c=os;break;default:switch(n.itemSize){case 1:c=ss;break;case 2:case 3:default:c=os;break}break}const d=i.interpolation!==void 0?B_[i.interpolation]:Ns,h=this._getArrayFromAccessor(n);for(let u=0,p=l.length;u<p;u++){const g=new c(l[u]+"."+ni[r.path],t.array,h,d);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=va(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof rs?F_:vh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function X_(s,e,t){const n=e.attributes,i=new qn;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){const d=va(ji[a.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new R,l=new R;for(let c=0,d=r.length;c<d;c++){const h=r[c];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],p=u.min,g=u.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),u.normalized){const _=va(ji[u.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Tn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function wc(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=_a[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ke.workingColorSpace!==Ht&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ke.workingColorSpace}" not supported.`),Un(s,e),X_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?z_(s,e.targets,t):s})}const K_={factory:"./assets/models/factory.glb",hotel:"./assets/models/hotel.glb",school:"./assets/models/school.glb",hospital:"./assets/models/hospital.glb",company:"./assets/models/company.glb",mall:"./assets/models/mall.glb",bank:"./assets/models/bank.glb",car_sedan:"./assets/models/car_sedan.glb",car_bus:"./assets/models/car_bus.glb",car_icecream:"./assets/models/car_icecream.glb",fountain:"./assets/models/fountain.glb",tree_sakura:"./assets/models/tree_sakura.glb",tree_pine:"./assets/models/tree_pine.glb"},wr={house_lv1:"./assets/buildings/house_lv1.png",house_lv2:"./assets/buildings/house_lv2.png",house_lv3:"./assets/buildings/house_lv3.png",company:"./assets/buildings/company.png",factory:"./assets/buildings/factory.png",school:"./assets/buildings/school.png",hospital:"./assets/buildings/hospital.png",mall:"./assets/buildings/mall.png",bank:"./assets/buildings/bank.png",hotel:"./assets/buildings/hotel.png"};class q_{constructor(){this.loader=new u_,this.cache=new Map,this.loading=null}preloadAll(){return this.loading?this.loading:(this.loading=Promise.all(Object.entries(K_).map(([e,t])=>new Promise(n=>{this.loader.load(t,i=>{const r=i.scene;r.traverse(o=>{o.isMesh&&(o.castShadow=!0,o.receiveShadow=!0)}),this.cache.set(e,r),n(!0)},void 0,i=>{console.warn(`[AssetLoader] Failed to load ${e}:`,i),n(!1)})}))),this.loading)}has(e){return this.cache.has(e)}getBuildingImageUrl(e){return wr[e]||null}clone(e,{scale:t=1,tintBodyHex:n=null}={}){const i=this.cache.get(e);if(!i)return null;const r=i.clone(!0);return r.scale.setScalar(t),r.traverse(o=>{o.isMesh&&o.material&&(Array.isArray(o.material)?o.material=o.material.map(a=>a.clone()):o.material=o.material.clone(),n&&o.material.name==="car_body"&&o.material.color.set(n),o.castShadow=!0,o.receiveShadow=!0)}),r}}const pn=new q_;function To(s,e="border"){if(e==="outline")return new an({color:s.hex,side:Bt});const t=e==="light"?s.light:s.hex;return new ee({color:t,emissive:s.hex,emissiveIntensity:e==="light"?.25:.18,roughness:.45,metalness:.08})}function qe(s,e,t,n,i,r,o,a,l,c=1.06){const d=new W(e,t,n),h=new L(d,a);if(h.position.set(i,r,o),h.castShadow=!0,h.receiveShadow=!0,s.add(h),l){const u=new L(d,l);u.position.set(i,r,o),u.scale.set(c,c,c),u.userData.ownerRole="outline",s.add(u)}return h}function Vn(s,e,t,n,i,r,o,a,l=4,c=Math.PI/4){const d=new Xn(e,t,l),h=new L(d,o);if(h.position.set(n,i,r),h.rotation.y=c,h.castShadow=!0,h.receiveShadow=!0,s.add(h),a){const u=new L(d,a);u.position.set(n,i,r),u.rotation.y=c,u.scale.set(1.06,1.06,1.06),u.userData.ownerRole="outline",s.add(u)}return h}function mn(s,e,t,n,i){const r=new Ze,o=new L(new W(s*1.06,.055,e*1.06),n);o.position.y=.028,o.castShadow=!0,o.receiveShadow=!0,r.add(o);const a=new L(new W(s*.86,t*.45,e*.84),n);a.position.y=.055+t*.22,a.castShadow=!0,r.add(a);const l=new L(new Xn(Math.max(s,e)*.56,t*.58,4),n);l.scale.set(s/Math.max(s,e),1,e/Math.max(s,e)),l.rotation.y=Math.PI/4,l.position.y=.055+t*.64,l.castShadow=!0,r.add(l);const c=s*.58,d=new L(new W(c,.05,.06),i);d.position.y=.055+t*.93,r.add(d);for(const h of[-1,1]){const u=new L(new W(.09,.09,.06),i);u.position.set(h*(c*.52),.055+t*.96,0),u.rotation.z=h*-.45,r.add(u)}for(const h of[-1,1])for(const u of[-1,1]){const p=new L(new W(.15,.055,.15),n);p.position.set(h*(s*.53),.068,u*(e*.53)),p.rotation.z=h*-.42,p.rotation.x=u*.42,p.castShadow=!0,r.add(p);const g=new L(new Ft(.032,6,6),i);g.position.set(h*(s*.57),.11,u*(e*.57)),r.add(g)}return r}function Yt(s,e,t,n,i,r=0,o=1){const a=new Ze;a.position.set(e,t,n),a.scale.setScalar(o);const l=new L(new ze(.008,.008,.08,6),new ee({color:"#3e271b",roughness:.8}));l.position.y=.04,a.add(l);const c=new ee({color:i,emissive:i,emissiveIntensity:.72,roughness:.35}),d=new L(new Ft(.055,10,8),c);d.scale.set(1,1.25,1),d.position.y=-.025,d.userData.pulseLantern=!0,d.userData.phase=r,a.add(d);const h=new ee({color:"#f2be4f",roughness:.35,metalness:.4}),u=new L(new ze(.03,.03,.02,8),h);u.position.y=.03;const p=u.clone();return p.position.y=-.082,a.add(u,p),s.add(a),a}function At(s,e,t,n,i,r,o,a,l=0){const c=new Ze;c.position.set(e,t,n),c.rotation.y=l;const d=new L(new W(i,r,.035),o);c.add(d);const h=i*.42,u=new L(new W(h,r*1.04,.03),a);u.position.set(-(i*.5+h*.5+.012),0,.01);const p=u.clone();p.position.x=i*.5+h*.5+.012,c.add(u,p),s.add(c)}function As(s,e,t,n,i=1){const r=new Ze;r.position.set(e,t,n),r.scale.setScalar(i);const o=new L(new ze(.032,.052,.42,7),new ee({color:"#8a5d3b",roughness:.85}));o.position.y=.21,o.rotation.z=.08,o.castShadow=!0,r.add(o);const a=new ee({color:"#45a359",roughness:.72});for(let l=0;l<5;l++){const c=l/5*Math.PI*2,d=new L(new W(.24,.025,.09),a);d.position.set(Math.cos(c)*.11,.42,Math.sin(c)*.11),d.rotation.y=-c,d.rotation.z=-.32,d.castShadow=!0,r.add(d)}s.add(r)}function wo(s,e,t,n,i=1){const r=new Ze;r.position.set(e,t,n),r.scale.setScalar(i);const o=new L(new ze(.03,.045,.18,6),new ee({color:"#613c24",roughness:.88}));o.position.y=.09,r.add(o);const a=new ee({color:"#276b45",roughness:.8}),l=new ee({color:"#358554",roughness:.78}),c=new L(new Xn(.18,.28,8),a);c.position.y=.27,c.castShadow=!0;const d=new L(new Xn(.13,.24,8),l);d.position.y=.43,d.castShadow=!0,r.add(c,d),s.add(r)}function jt(s,e,t,n,i="#eb5e91",r=1){const o=new Ze;o.position.set(e,t,n),o.scale.setScalar(r);const a=new L(new On(.11,0),new ee({color:"#4d984e",roughness:.82}));o.add(a);const l=new ee({color:i,roughness:.65});for(const[c,d,h]of[[.05,.07,.04],[-.06,.05,.05],[.01,-.02,.08]]){const u=new L(new Ft(.048,7,6),l);u.position.set(c,d,h),o.add(u)}s.add(o)}function Ec(s,e){const t=[[-.66,-.46],[.66,-.46],[-.66,.46],[.66,.46]];for(const[n,i]of t){const r=new L(new ze(.048,.058,.18,8),e);r.position.set(n,.14,i),r.userData.ownerRole="border",r.castShadow=!0,s.add(r)}}function Y_(s,e,t,n){const i=new ee({color:"#f2d28b",roughness:.72}),r=new ee({color:"#2b6b48",roughness:.65}),o=new ee({color:"#a8432d",roughness:.68}),a=new ee({color:"#2b2d30",roughness:.5,metalness:.4}),{woodMat:l,windowGlowMat:c,goldMat:d,ownerBorderMat:h,ownerOutlineMat:u}=t;if(e===1){qe(s,1.02,.52,.78,0,n+.26,-.02,i,u,1.05);for(const f of[-.51,.51]){const v=new L(new W(.08,.2,.62),i);v.position.set(f,n+.6,-.02);const x=new L(new W(.08,.14,.36),i);x.position.set(f,n+.75,-.02),s.add(v,x)}const p=new L(new W(1.06,.16,.86),o);p.position.set(0,n+.59,-.02),p.castShadow=!0,s.add(p);const g=new L(new W(1.08,.06,.26),o);g.position.set(0,n+.39,.44),g.rotation.x=.28,s.add(g);const _=new L(new W(.32,.34,.04),l);_.position.set(0,n+.17,.38),s.add(_);const m=new L(new W(.46,.1,.04),h);m.position.set(0,n+.45,.39),m.userData.ownerRole="border",s.add(m),At(s,-.32,n+.26,.38,.15,.18,c,r),At(s,.32,n+.26,.38,.15,.18,c,r),At(s,0,n+.26,-.41,.2,.18,c,r,Math.PI)}else if(e===2){qe(s,1.04,.5,.82,0,n+.25,-.02,i,u,1.05),qe(s,.98,.48,.76,0,n+.74,-.02,i,u,1.055);const p=new L(new W(1.1,.07,.86),h);p.position.set(0,n+.5,-.02),p.userData.ownerRole="border",s.add(p),Vn(s,.82,.36,0,n+1.16,-.02,o,u,4,Math.PI/4);const g=new L(new W(.62,.16,.07),i);g.position.set(0,n+1.04,.36),s.add(g);const _=new L(new W(.84,.05,.2),a);_.position.set(0,n+.52,.44);const m=new L(new W(.84,.11,.04),a);m.position.set(0,n+.6,.52),s.add(_,m);const f=new L(new W(1.06,.06,.24),o);f.position.set(0,n+.39,.46),f.rotation.x=.25,s.add(f);const v=new L(new W(.28,.32,.04),l);v.position.set(0,n+.16,.39),s.add(v);for(const x of[-.28,.28])At(s,x,n+.24,.39,.14,.16,c,r),At(s,x,n+.76,.36,.15,.22,c,r),At(s,x,n+.76,-.4,.15,.2,c,r,Math.PI);Yt(s,0,n+.46,.5,"#ffbe45",.4,.9)}else{qe(s,1.18,.52,.82,0,n+.26,-.02,i,u,1.05),qe(s,1.08,.46,.74,0,n+.75,-.02,i,u,1.055);const p=new L(new W(1.24,.08,.88),h);p.position.set(0,n+.52,-.02),p.userData.ownerRole="border";const g=new L(new W(1.16,.08,.8),h);g.position.set(0,n+.99,-.02),g.userData.ownerRole="border",s.add(p,g),Vn(s,.92,.36,0,n+1.2,-.02,o,u,4,Math.PI/4);const _=new L(new W(.36,.24,.24),i);_.position.set(0,n+1.12,.28),s.add(_),Vn(s,.3,.2,0,n+1.32,.28,o,u,4,Math.PI/4);for(const x of[-.46,-.16,.16,.46]){const y=new L(new ze(.04,.045,.48,8),i);y.position.set(x,n+.24,.44),y.castShadow=!0,s.add(y)}const m=new L(new W(1.14,.06,.2),o);m.position.set(0,n+.51,.44),s.add(m);const f=new L(new W(.24,.32,.05),l);f.position.set(0,n+.16,.39),s.add(f);for(const x of[-.33,.33])At(s,x,n+.27,.39,.15,.18,c,r),At(s,x,n+.76,.35,.16,.22,c,r),At(s,x,n+.76,-.39,.16,.2,c,r,Math.PI);At(s,0,n+.76,.35,.16,.22,c,r),jt(s,-.56,n+.14,.42,"#e85882",.95);const v=new L(new Yn(.13,0),d);v.position.set(0,n+1.56,-.02),v.userData.spinCrown=!0,s.add(v)}}function j_(s,e,t,n){const i=new ee({color:"#f2c64d",roughness:.7}),r=new ee({color:"#4d2b1a",roughness:.78}),o=new ee({color:"#6b4433",roughness:.72}),{windowGlowMat:a,goldMat:l,ownerBorderMat:c,ownerOutlineMat:d}=t,h=["#ef4444","#f59e0b","#ec4899","#14b8a6","#f97316","#a855f7"];if(e===1){qe(s,1.06,.48,.76,0,n+.24,-.02,i,d,1.05);const u=new L(new W(1.1,.06,.8),c);u.position.set(0,n+.48,-.02),u.userData.ownerRole="border",s.add(u);for(const m of[-.46,.46]){const f=new L(new ze(.036,.04,.46,8),r);f.position.set(m,n+.23,.42),f.castShadow=!0,s.add(f)}const p=mn(1.24,.94,.38,o,c);p.position.set(0,n+.5,.02),s.add(p);const g=new L(new W(.36,.34,.04),r);g.position.set(0,n+.17,.36),s.add(g);for(const m of[-.34,.34]){const f=new L(new W(.16,.18,.04),a);f.position.set(m,n+.25,.36),s.add(f)}const _=new L(new W(.24,.18,.04),a);_.position.set(0,n+.25,-.4),s.add(_),[-.32,0,.32].forEach((m,f)=>{Yt(s,m,n+.48,.49,h[f],f*1.1,1.05)}),jt(s,.54,n+.14,.38,"#f0569c",.95)}else if(e===2){qe(s,1.12,.48,.8,0,n+.24,-.02,i,d,1.05),qe(s,.98,.44,.7,0,n+.72,-.03,i,d,1.055);const u=mn(1.26,.96,.22,o,c);u.position.set(0,n+.48,.02),s.add(u);const p=new L(new W(.96,.04,.2),r);p.position.set(0,n+.53,.39);const g=new L(new W(.96,.1,.04),r);g.position.set(0,n+.61,.47),s.add(p,g);const _=mn(1.14,.86,.38,o,c);_.position.set(0,n+.94,.01),s.add(_);const m=new L(new W(.32,.32,.04),r);m.position.set(0,n+.16,.38),s.add(m);for(const f of[-.32,.32]){const v=new L(new W(.16,.18,.04),a);v.position.set(f,n+.25,.38);const x=new L(new W(.18,.2,.04),a);x.position.set(f,n+.74,.32);const y=x.clone();y.position.z=-.38,s.add(v,x,y)}[-.36,0,.36].forEach((f,v)=>{Yt(s,f,n+.49,.5,h[v],v*.9,1.05)}),[-.24,.24].forEach((f,v)=>{Yt(s,f,n+.94,.43,h[v+3],v*1.4,.95)}),jt(s,-.56,n+.2,.42,"#f0569c",1.05)}else{qe(s,1.18,.5,.84,0,n+.25,-.02,i,d,1.05),qe(s,1.02,.46,.72,0,n+.76,-.02,i,d,1.055);const u=new L(new W(1.24,.07,.88),c);u.position.set(0,n+.5,-.02),u.userData.ownerRole="border",s.add(u);const p=mn(1.34,1,.24,o,l);p.position.set(0,n+.52,.02);const g=mn(1.18,.9,.46,o,l);g.position.set(0,n+.99,0),s.add(p,g);for(const v of[-.48,-.18,.18,.48]){const x=new L(new ze(.036,.042,.48,8),r);x.position.set(v,n+.24,.43),x.castShadow=!0,s.add(x)}const _=new L(new W(.42,.13,.05),l);_.position.set(0,n+.41,.42),s.add(_);const m=new L(new W(.28,.32,.04),r);m.position.set(0,n+.16,.4),s.add(m);for(const v of[-.34,.34]){const x=new L(new W(.18,.18,.04),a);x.position.set(v,n+.26,.4);const y=new L(new W(.18,.2,.04),a);y.position.set(v,n+.78,.34);const E=y.clone();E.position.z=-.38,s.add(x,y,E)}[-.44,-.15,.15,.44].forEach((v,x)=>{Yt(s,v,n+.52,.52,h[x%h.length],x*.8,1.05)}),[-.36,-.12,.12,.36].forEach((v,x)=>{Yt(s,v,n+.99,.45,h[(x+2)%h.length],x*1.1,.95)}),jt(s,-.58,n+.15,.44,"#f0569c",1),jt(s,.58,n+.15,.44,"#ff80ab",.95);const f=new L(new Yn(.14,0),l);f.position.set(0,n+1.62,0),f.userData.spinCrown=!0,s.add(f)}}function Z_(s,e,t,n){const i=new ee({color:"#fbfdff",roughness:.58}),r=new ee({color:"#1f88b8",roughness:.48}),o=new ee({color:"#a87248",roughness:.74}),a=new ee({color:"#38c7eb",roughness:.16,metalness:.1}),l=new ee({color:"#9ee8ff",emissive:"#6ad2f5",emissiveIntensity:.3,roughness:.18,metalness:.2}),{windowGlowMat:c,goldMat:d,ownerBorderMat:h,ownerOutlineMat:u}=t;if(e===1){qe(s,1.04,.48,.74,0,n+.24,-.02,i,u,1.05),Vn(s,.86,.38,0,n+.67,-.02,r,u,4,Math.PI/4);const p=new L(new W(1.18,.06,.88),h);p.position.set(0,n+.48,-.02),p.userData.ownerRole="border",s.add(p);const g=new L(new W(1.12,.04,.26),o);g.position.set(0,n+.02,.42),s.add(g);for(let m=0;m<5;m++){const f=m%2===0?r:i,v=new L(new W(.18,.045,.24),f);v.position.set(-.36+m*.18,n+.36,.42),v.rotation.x=.36,s.add(v)}const _=new L(new W(.24,.3,.04),l);_.position.set(0,n+.16,.35),s.add(_);for(const m of[-.32,.32]){const f=new L(new W(.18,.18,.04),c);f.position.set(m,n+.24,.35);const v=f.clone();v.position.z=-.39,s.add(f,v)}As(s,.56,n,.34,.95)}else if(e===2){qe(s,1.12,.48,.78,0,n+.24,-.02,i,u,1.05),qe(s,1.02,.44,.68,0,n+.7,-.04,i,u,1.055);const p=new L(new W(1.18,.07,.84),h);p.position.set(0,n+.48,-.02),p.userData.ownerRole="border",s.add(p);const g=new L(new W(1.06,.04,.24),o);g.position.set(0,n+.52,.39);const _=new L(new W(1.06,.11,.03),l);_.position.set(0,n+.6,.49),s.add(g,_);const m=new L(new W(1.14,.1,.8),r);m.position.set(0,n+.96,-.04),m.rotation.x=-.14,m.castShadow=!0,s.add(m);for(const f of[-.3,0,.3]){const v=new L(new W(.18,.2,.04),l);v.position.set(f,n+.22,.37);const x=new L(new W(.18,.22,.04),c);x.position.set(f,n+.72,.3);const y=x.clone();y.position.z=-.38,s.add(v,x,y)}As(s,-.58,n,.36,1.05),As(s,.58,n,.36,.9)}else{qe(s,1.18,.5,.78,0,n+.25,-.04,i,u,1.05),qe(s,1.06,.44,.66,0,n+.72,-.06,i,u,1.055),qe(s,.72,.34,.5,0,n+1.11,-.06,i,u,1.06);for(const[v,x,y]of[[1.24,n+.5,.84],[1.12,n+.94,.72]]){const E=new L(new W(v,.07,y),h);E.position.set(0,x,-.05),E.userData.ownerRole="border",s.add(E)}Vn(s,.66,.3,0,n+1.42,-.06,r,u,4,Math.PI/4);const p=new L(new W(.5,.04,.26),i);p.position.set(.32,n+.02,.42);const g=new L(new W(.42,.046,.18),a);g.position.set(.32,n+.024,.42),s.add(p,g);const _=new L(new ze(.015,.015,.26,6),o);_.position.set(-.38,n+.13,.44);const m=new L(new Xn(.18,.09,8),new ee({color:"#f26b4f",roughness:.5}));m.position.set(-.38,n+.26,.44),s.add(_,m);for(const v of[-.34,0,.34]){const x=new L(new W(.2,.22,.04),l);x.position.set(v,n+.23,.35);const y=new L(new W(.2,.2,.04),c);y.position.set(v,n+.72,.27),s.add(x,y)}As(s,-.58,n,.28,1.15);const f=new L(new Yn(.13,0),d);f.position.set(0,n+1.66,-.06),f.userData.spinCrown=!0,s.add(f)}}function J_(s,e,t,n){const i=new ee({color:"#fbf0dc",roughness:.7}),r=new ee({color:"#9c948b",roughness:.86}),o=new ee({color:"#614c78",roughness:.6}),a=new ee({color:"#784832",roughness:.74}),{woodMat:l,windowGlowMat:c,goldMat:d,ownerBorderMat:h,ownerOutlineMat:u}=t;if(e===1){qe(s,1.02,.46,.76,0,n+.23,-.02,i,u,1.05);const p=new L(new W(1.06,.12,.8),r);p.position.set(0,n+.06,-.02),s.add(p),Vn(s,.84,.56,0,n+.74,-.02,o,u,4,Math.PI/4);const g=new L(new W(1.16,.06,.88),h);g.position.set(0,n+.47,-.02),g.userData.ownerRole="border",s.add(g);const _=new L(new W(.16,.46,.16),r);_.position.set(-.32,n+.84,-.14),_.castShadow=!0,s.add(_);const m=new L(new W(.22,.3,.04),l);m.position.set(0,n+.16,.36),s.add(m),At(s,-.32,n+.25,.36,.14,.16,c,a),At(s,.32,n+.25,.36,.14,.16,c,a),At(s,0,n+.25,-.4,.2,.16,c,a,Math.PI),jt(s,-.34,n+.14,.42,"#9f7aea",.9),jt(s,.34,n+.14,.42,"#f472b6",.9),wo(s,.58,n,.3,.9)}else if(e===2){qe(s,1.1,.48,.8,0,n+.24,-.02,r,u,1.05),qe(s,1.02,.46,.74,0,n+.71,-.02,i,u,1.055);const p=new L(new W(1.16,.07,.86),h);p.position.set(0,n+.49,-.02),p.userData.ownerRole="border",s.add(p),Vn(s,.88,.58,0,n+1.22,-.02,o,u,4,Math.PI/4);const g=new L(new W(.18,.54,.18),r);g.position.set(.32,n+1.26,-.14),s.add(g);const _=new L(new W(.32,.22,.22),i);_.position.set(0,n+1.08,.26);const m=new L(new W(.14,.14,.04),c);m.position.set(0,n+1.08,.36),s.add(_,m);const f=new L(new W(.24,.3,.04),l);f.position.set(0,n+.16,.38),s.add(f);for(const v of[-.32,.32])At(s,v,n+.24,.38,.14,.16,c,a),At(s,v,n+.72,.35,.15,.18,c,a),At(s,v,n+.72,-.39,.15,.18,c,a,Math.PI);jt(s,-.42,n+.14,.44,"#8b5cf6",1),jt(s,.42,n+.14,.44,"#f472b6",1),wo(s,-.58,n,.34,1.05)}else{qe(s,1.18,.5,.82,0,n+.25,-.02,i,u,1.05),qe(s,1.08,.46,.74,0,n+.73,-.02,i,u,1.055);const p=new L(new W(1.24,.07,.88),h);p.position.set(0,n+.5,-.02),p.userData.ownerRole="border";const g=new L(new W(1.14,.07,.8),h);g.position.set(0,n+.96,-.02),g.userData.ownerRole="border",s.add(p,g),Vn(s,.94,.6,0,n+1.26,-.02,o,u,4,Math.PI/4);const _=new L(new ze(.22,.24,.96,12),i);_.position.set(-.46,n+.48,.24),_.castShadow=!0;const m=new L(new Xn(.28,.42,12),o);m.position.set(-.46,n+1.16,.24),m.castShadow=!0,s.add(_,m);const f=new L(new W(.18,.58,.18),r);f.position.set(.36,n+1.28,-.14),s.add(f);const v=new L(new W(.26,.32,.04),l);v.position.set(.08,n+.16,.39),s.add(v);for(const y of[-.14,.34])At(s,y,n+.74,.35,.15,.2,c,a);At(s,.36,n+.26,.39,.15,.18,c,a),jt(s,-.22,n+.12,.45,"#9f7aea",1),jt(s,.48,n+.12,.45,"#f472b6",1),wo(s,.58,n,-.26,1.15);const x=new L(new Yn(.13,0),d);x.position.set(0,n+1.66,-.02),x.userData.spinCrown=!0,s.add(x)}}function Q_(s,e,t,n){const i=new ee({color:"#fff3e2",roughness:.64}),r=new ee({color:"#cf5a7a",roughness:.52}),o=new ee({color:"#d96b43",roughness:.58}),a=new ee({color:"#88d4f7",emissive:"#4db3e6",emissiveIntensity:.25,roughness:.2,metalness:.25}),{woodMat:l,windowGlowMat:c,goldMat:d,ownerBorderMat:h,ownerOutlineMat:u}=t;if(e===1){qe(s,1.04,.52,.76,0,n+.26,-.02,i,u,1.05);const p=new L(new W(1.08,.12,.8),r);p.position.set(0,n+.56,-.02);const g=new L(new W(.56,.1,.12),h);g.position.set(0,n+.67,.34),g.userData.ownerRole="border",s.add(p,g);for(let m=0;m<5;m++){const f=m%2===0?r:i,v=new L(new W(.18,.05,.24),f);v.position.set(-.36+m*.18,n+.36,.42),v.rotation.x=.35,s.add(v)}const _=new L(new W(.24,.32,.04),a);_.position.set(0,n+.16,.36),s.add(_);for(const m of[-.32,.32]){const f=new L(new W(.18,.18,.04),c);f.position.set(m,n+.25,.36);const v=f.clone();v.position.z=-.4,s.add(f,v)}As(s,-.56,n,.36,.85)}else if(e===2){qe(s,1.1,.5,.78,0,n+.25,-.02,i,u,1.05),qe(s,1.04,.48,.72,0,n+.74,-.02,i,u,1.055);const p=new L(new W(1.16,.08,.84),h);p.position.set(0,n+.5,-.02),p.userData.ownerRole="border",s.add(p);const g=new L(new W(1.1,.1,.78),r);g.position.set(0,n+1.02,-.02);const _=new L(new W(.48,.16,.14),o);_.position.set(0,n+1.14,.32),s.add(g,_);const m=new L(new W(.88,.16,.14),i);m.position.set(0,n+.62,.39);const f=new L(new W(.64,.07,.05),d);f.position.set(0,n+.45,.42),s.add(m,f);const v=new L(new W(.28,.32,.04),a);v.position.set(0,n+.16,.38),s.add(v);for(const x of[-.33,.33]){const y=new L(new W(.18,.18,.04),c);y.position.set(x,n+.24,.38);const E=new L(new W(.18,.22,.04),c);E.position.set(x,n+.78,.35);const w=E.clone();w.position.z=-.38,s.add(y,E,w)}}else{qe(s,1.18,.52,.8,0,n+.26,-.02,i,u,1.05),qe(s,1.08,.46,.72,0,n+.75,-.02,i,u,1.055);const p=new L(new W(1.24,.07,.86),h);p.position.set(0,n+.52,-.02),p.userData.ownerRole="border";const g=new L(new W(1.14,.07,.78),h);g.position.set(0,n+.99,-.02),g.userData.ownerRole="border",s.add(p,g);const _=qe(s,.42,.48,.34,0,n+1.24,.14,i,u,1.06);_.castShadow=!0,Vn(s,.34,.28,0,n+1.62,.14,o,u,4,Math.PI/4);const m=new L(new ze(.11,.11,.04,16),d);m.rotation.x=Math.PI/2,m.position.set(0,n+1.26,.32);const f=new L(new ze(.085,.085,.05,16),new ee({color:"#ffffff",emissive:"#fff6d6",emissiveIntensity:.4}));f.rotation.x=Math.PI/2,f.position.set(0,n+1.26,.325),s.add(m,f);const v=new L(new W(.32,.34,.06),r);v.position.set(0,n+.17,.39);const x=new L(new W(.22,.26,.07),l);x.position.set(0,n+.14,.395),s.add(v,x);for(const E of[-.36,.36]){const w=new L(new W(.2,.2,.04),a);w.position.set(E,n+.26,.39);const C=new L(new W(.2,.22,.04),c);C.position.set(E,n+.76,.35),s.add(w,C)}jt(s,-.44,n+1.06,.24,"#ec4899",.9),jt(s,.44,n+1.06,.24,"#f59e0b",.9);const y=new L(new Yn(.13,0),d);y.position.set(0,n+1.84,.14),y.userData.spinCrown=!0,s.add(y)}}function ev(s,e,t,n){const i=new ee({color:"#f5e4c6",roughness:.7}),r=new ee({color:"#9e2824",roughness:.56}),o=new ee({color:"#2b578c",roughness:.48}),a=new ee({color:"#d49a24",roughness:.42,metalness:.2}),l=new ee({color:"#b8b2a8",roughness:.8}),{windowGlowMat:c,goldMat:d,ownerBorderMat:h,ownerOutlineMat:u}=t;if(e===1){const p=new L(new W(1.14,.07,.86),l);p.position.set(0,n+.035,.02),s.add(p),qe(s,1,.42,.72,0,n+.28,-.02,i,u,1.05);for(const m of[-.46,-.18,.18,.46]){const f=new L(new ze(.034,.038,.44,8),r);f.position.set(m,n+.28,.39),f.castShadow=!0,s.add(f)}const g=mn(1.24,.94,.36,o,d);g.position.set(0,n+.49,.02),s.add(g);const _=new L(new W(.32,.32,.04),r);_.position.set(0,n+.22,.34),s.add(_);for(const m of[-.32,.32]){const f=new L(new W(.14,.18,.04),c);f.position.set(m,n+.26,.34);const v=f.clone();v.position.z=-.38,s.add(f,v)}Yt(s,-.34,n+.47,.46,"#ef4444",.2,.95),Yt(s,.34,n+.47,.46,"#f59e0b",1.2,.95)}else if(e===2){const p=new L(new W(1.18,.08,.9),l);p.position.set(0,n+.04,.02),s.add(p),qe(s,1.08,.46,.76,0,n+.31,-.02,i,u,1.05),qe(s,.88,.38,.62,0,n+.76,-.02,r,u,1.055);const g=mn(1.28,.96,.22,o,d);g.position.set(0,n+.54,.02);const _=mn(1.08,.82,.38,a,h);_.position.set(0,n+.95,-.01),s.add(g,_);for(const f of[-.48,-.18,.18,.48]){const v=new L(new ze(.036,.042,.46,8),r);v.position.set(f,n+.31,.42),s.add(v)}const m=new L(new W(.28,.32,.04),r);m.position.set(0,n+.24,.37),s.add(m);for(const f of[-.32,.32]){const v=new L(new W(.16,.18,.04),c);v.position.set(f,n+.3,.37);const x=new L(new W(.16,.18,.04),c);x.position.set(f,n+.76,.3),s.add(v,x)}Yt(s,-.36,n+.54,.49,"#ef4444",.3,1),Yt(s,.36,n+.54,.49,"#ef4444",1.4,1),Yt(s,0,n+.95,.4,"#fbbf24",.8,.95)}else{const p=new L(new W(1.24,.12,.92),l);p.position.set(0,n+.06,.02),s.add(p),qe(s,1.12,.46,.76,0,n+.35,-.02,r,u,1.05),qe(s,.92,.36,.62,0,n+.82,-.02,r,u,1.055),qe(s,.66,.28,.46,0,n+1.18,-.02,i,u,1.06);const g=mn(1.34,.98,.2,o,d);g.position.set(0,n+.58,.01);const _=mn(1.12,.82,.2,o,d);_.position.set(0,n+1,0);const m=mn(.86,.66,.34,a,h);m.position.set(0,n+1.32,-.01),s.add(g,_,m);for(const x of[-.5,-.2,.2,.5]){const y=new L(new ze(.036,.042,.46,8),r);y.position.set(x,n+.35,.42),s.add(y)}const f=new L(new W(.4,.12,.05),d);f.position.set(0,n+.48,.42),s.add(f);for(const x of[-.34,0,.34]){const y=new L(new W(.15,.2,.04),c);y.position.set(x,n+.3,.37),s.add(y)}for(const x of[-.24,.24]){const y=new L(new W(.15,.16,.04),c);y.position.set(x,n+.82,.3),s.add(y)}[-.4,.4].forEach((x,y)=>{Yt(s,x,n+.58,.5,"#ef4444",y*.9,1.05),Yt(s,x*.72,n+1,.42,"#fbbf24",y*1.3,.95)});const v=new L(new Yn(.14,0),d);v.position.set(0,n+1.82,-.01),v.userData.spinCrown=!0,s.add(v)}}function tv(s,e,t,n=null,i="hanoi"){const r=new Ze;r.userData.level=s,r.userData.buildingType=n,r.userData.streetStyle=i;const o=To(t,"border");o.userData={ownerRole:"border"};const a=To(t,"light");a.userData={ownerRole:"light"};const l=To(t,"outline");l.userData={ownerRole:"outline"};const c=new ee({color:"#6b4228",roughness:.78}),d=new ee({color:"#c85d44",roughness:.62}),h=new ee({color:"#58a258",roughness:.78}),u=new ee({color:"#ffe694",emissive:"#ffbe45",emissiveIntensity:.58,roughness:.28}),p=new ee({color:"#f2be4f",emissive:"#d6971a",emissiveIntensity:.28,roughness:.32,metalness:.45}),g=new L(new W(1.52,.06,1.12),o);g.position.set(0,.03,0),g.receiveShadow=!0,g.castShadow=!0,g.userData.ownerRole="border",r.add(g);const _=new L(new W(1.36,.02,.96),new ee({color:"#f3e5c8",roughness:.85}));if(_.position.set(0,.065,0),_.receiveShadow=!0,r.add(_),n&&pn.has(n)){const v=.92+s*.08,x=pn.clone(n,{scale:v});if(x){if(x.position.set(0,.075,0),r.add(x),Ec(r,o),s>=1)for(let y=0;y<s;y++){const E=new L(new Yn(.11,0),p),w=(y-(s-1)/2)*.28;E.position.set(w,1.48+s*.14,0),E.userData.spinCrown=!0,r.add(E)}return r}}if(s===0){const v=new L(new W(1.2,.04,.84),new ee({color:"#8cc084",roughness:.85}));v.position.set(0,.095,0),v.receiveShadow=!0,r.add(v);const x=[[-.58,-.4],[.58,-.4],[-.58,.4],[.58,.4]];for(const[b,I]of x){const k=new L(new W(.09,.3,.09),c);k.position.set(b,.22,I),k.castShadow=!0,r.add(k);const F=new L(new W(.12,.07,.12),o);F.position.set(b,.39,I),F.userData.ownerRole="border",r.add(F)}const y=new L(new W(1.18,.06,.05),o);y.position.set(0,.24,-.4),y.userData.ownerRole="border",r.add(y);const E=y.clone();E.position.z=.4,r.add(E);const w=new L(new ze(.035,.04,.48,8),c);w.position.set(-.22,.32,0),w.castShadow=!0,r.add(w);const C=qe(r,.48,.3,.07,-.22,.56,0,o,l,1.12);C.userData.ownerRole="border";const P=new L(new ze(.11,.08,.14,8),d);P.position.set(.28,.18,.05),P.castShadow=!0,r.add(P);const T=new L(new On(.18,0),h);return T.position.set(.28,.35,.05),T.castShadow=!0,r.add(T),r}const m=.075,f={woodMat:c,windowGlowMat:u,goldMat:p,ownerBorderMat:o,ownerOutlineMat:l};return Ec(r,o),i==="hoian"?j_(r,s,f,m):i==="nhatrang"?Z_(r,s,f,m):i==="dalat"?J_(r,s,f,m):i==="saigon"?Q_(r,s,f,m):i==="hue"?ev(r,s,f,m):Y_(r,s,f,m),r}function nv(s,e){s&&s.traverse(t=>{var i,r;if(!t.isMesh||!t.material)return;const n=((i=t.userData)==null?void 0:i.ownerRole)||((r=t.material.userData)==null?void 0:r.ownerRole);n&&(n==="outline"?t.material.color.set(e.hex):n==="light"?(t.material.color.set(e.light),t.material.emissive&&t.material.emissive.set(e.hex)):n==="border"&&(t.material.color.set(e.hex),t.material.emissive&&t.material.emissive.set(e.hex)))})}class iv{constructor(e){this.scene=e,this.root=new Ze,this.scene.add(this.root),this.layout=null,this.tileEntries=[],this.animatedProps=[],this.vehicles=[],this.travelMarkers=[],this.travelMode=!1,this.travelExcludeIndex=-1,this.hoverRing=null,this.hoveredTileIndex=null}clear(){for(;this.root.children.length>0;){const e=this.root.children[0];this.root.remove(e)}this.tileEntries=[],this.animatedProps=[],this.vehicles=[],this.travelMarkers=[],this.travelMode=!1,this.travelExcludeIndex=-1,this.hoverRing=null,this.hoveredTileIndex=null}build(e){this.clear(),this.layout=e;const{apothem:t,streetCount:n,tiles:i}=e,r=Math.cos(Math.PI/n),o=-Math.PI/4,l=(t+2.35)/r,c=new L(new ze(l,l+.65,1,n),new ee({color:"#9c714c",roughness:.78}));c.position.y=-.62,c.rotation.y=o,c.receiveShadow=!0,this.root.add(c);const d=new L(new ze(l-.3,l-.3,.16,n),new ee({color:"#8ec17e",roughness:.88}));d.position.y=-.09,d.rotation.y=o,d.receiveShadow=!0,this.root.add(d),this.buildSurroundingLandscape(e,l);const h=Math.max(6.8,t-1.6),u=h/r,p=o_(),g=Math.max(5,Math.round(h*.85));p.repeat.set(g,g);const _=new L(new ze(u,u,.08,n),new ee({map:p,roughness:.82}));_.position.y=.01,_.rotation.y=o,_.receiveShadow=!0,this.root.add(_);const m=1.85,f=h-.85,v=f-m/2,x=Math.max(4,v-m/2-.45),y=new L(new ze(x,x,.09,40),new ee({color:"#86be77",roughness:.9}));y.position.y=.02,y.receiveShadow=!0,this.root.add(y),this.buildDiceArena(),this.buildCityRoadAndTraffic(e,v,m),this.buildCourtyardDecor(e,h,v,f,x);for(const E of i){const w=this.createTileObject(E);this.tileEntries.push(w),this.root.add(w.group)}return this.tileEntries}buildDiceArena(){const e=new Ze;e.position.set(0,.06,0);const t=new ee({color:"#845638",roughness:.68}),n=new ee({color:"#2b6155",roughness:.92}),i=new ee({color:"#f2be4f",roughness:.35,metalness:.4}),r=new L(new ze(3.45,3.45,.08,36),n);r.position.y=.02,r.receiveShadow=!0,e.add(r);const o=new L(new Os(3.55,.24,12,40),t);o.rotation.x=Math.PI/2,o.position.y=.14,o.castShadow=!0,o.receiveShadow=!0,e.add(o);for(let a=0;a<12;a++){const l=a/12*Math.PI*2,c=new L(new Ft(.07,8,6),i);c.position.set(Math.cos(l)*3.55,.35,Math.sin(l)*3.55),e.add(c)}this.root.add(e)}buildCityRoadAndTraffic(e,t,n=1.85){const i=new Ze,r=t-n/2,o=t+n/2,a=new ee({color:"#dfd3bc",roughness:.78}),l=new L(new Fn(o,o+.32,64),a);l.rotation.x=-Math.PI/2,l.position.y=.068,l.receiveShadow=!0,i.add(l);const c=new L(new Fn(r-.32,r,64),a);c.rotation.x=-Math.PI/2,c.position.y=.068,c.receiveShadow=!0,i.add(c);const d=new ee({color:"#454b54",roughness:.88}),h=new L(new Fn(r,o,64),d);h.rotation.x=-Math.PI/2,h.position.y=.062,h.receiveShadow=!0,i.add(h);const u=new ee({color:"#f6f2e8",roughness:.65}),p=Math.max(24,Math.round(t*4.2));for(let m=0;m<p;m++){const f=m/p*Math.PI*2,v=new L(new W(.42,.015,.08),u);v.position.set(Math.cos(f)*t,.072,Math.sin(f)*t),v.rotation.y=-f+Math.PI/2,i.add(v)}const g=e.streetCount;for(let m=0;m<g;m++){const f=3*Math.PI/4-(m+.5)*(2*Math.PI/g);for(let v=-2;v<=2;v++){const x=t+v*.32,y=new L(new W(.58,.016,.16),u);y.position.set(Math.cos(f)*x,.074,Math.sin(f)*x),y.rotation.y=-f+Math.PI/2,i.add(y)}}this.root.add(i);const _=[{key:"car_sedan",tint:"#f4c22c",lane:1,speed:.24,offset:0,scale:.92},{key:"car_sedan",tint:"#e0483e",lane:1,speed:.24,offset:.22,scale:.92},{key:"car_bus",tint:null,lane:1,speed:.24,offset:.5,scale:.92},{key:"car_sedan",tint:"#3890e8",lane:1,speed:.24,offset:.76,scale:.92},{key:"car_icecream",tint:null,lane:-1,speed:.2,offset:.12,scale:.95},{key:"car_sedan",tint:"#f4f6f8",lane:-1,speed:.2,offset:.42,scale:.92},{key:"car_sedan",tint:"#23a882",lane:-1,speed:.2,offset:.72,scale:.92}];for(const m of _){let f=pn.clone(m.key,{scale:m.scale,tintBodyHex:m.tint});f||(f=this.createFallbackCar(m.tint||"#f4c22c"));const v=t+m.lane*.48,x=m.offset*Math.PI*2;f.position.set(Math.cos(x)*v,.075,Math.sin(x)*v),this.root.add(f),this.vehicles.push({mesh:f,laneRadius:v,angle:x,angularSpeed:m.speed*1.45*(m.lane>0?1:-1),bobPhase:Math.random()*Math.PI*2})}}createFallbackCar(e){const t=new Ze,n=new L(new W(.82,.22,.42),new ee({color:e,roughness:.35}));n.position.y=.18,n.castShadow=!0;const i=new L(new W(.42,.18,.36),new ee({color:"#4d7a9c",roughness:.25}));return i.position.set(-.04,.36,0),i.castShadow=!0,t.add(n,i),t}createStylizedTree(e="green",t=1){if(e==="sakura"&&pn.has("tree_sakura"))return pn.clone("tree_sakura",{scale:1.05*t});if(e==="pine"&&pn.has("tree_pine"))return pn.clone("tree_pine",{scale:1.05*t});const n=new Ze,i=new ee({color:"#7a5236",roughness:.85}),r=e==="gold"?["#e8a832","#f4c752"]:["#4e9852","#6cb464"],o=new ee({color:r[0],roughness:.8}),a=new ee({color:r[1],roughness:.78}),l=new L(new ze(.08,.12,.68,7),i);l.position.y=.34,l.castShadow=!0,n.add(l);const c=new L(new On(.42,0),o);c.position.y=.86,c.castShadow=!0,n.add(c);const d=new L(new On(.27,0),a);return d.position.set(.14,1.1,-.08),d.castShadow=!0,n.add(d),n.scale.setScalar(t),n}buildCourtyardDecor(e,t,n,i,r){const o=new ee({color:"#7a5236",roughness:.85}),a=new ee({color:"#e5543d",emissive:"#ff7b3b",emissiveIntensity:.65,roughness:.4}),l=new ee({color:"#f2be4f",roughness:.35,metalness:.35}),c=new ee({color:"#5ca458",roughness:.82}),d=new ee({color:"#f686a6",roughness:.7}),h=(3.85+r-.5)*.5;if(r>=4.7){const m=Math.min(4,e.streetCount);for(let f=0;f<m;f++){const v=f/m*Math.PI*2+Math.PI/4,x=Math.cos(v)*h,y=Math.sin(v)*h,E=pn.clone("fountain",{scale:.72});E&&(E.position.set(x,.06,y),this.root.add(E))}}const u=Math.max(4.05,r-.52),p=e.streetCount*3,g=["green","sakura","pine","gold"];for(let m=0;m<p;m++){const f=(m+.25)/p*Math.PI*2,v=Math.cos(f)*u,x=Math.sin(f)*u;if(m%3===1){const y=new Ze;y.position.set(v,.06,x);const E=new L(new ze(.14,.18,.14,8),o);E.position.y=.07,E.castShadow=!0,y.add(E);const w=new L(new ze(.04,.05,1.1,7),o);w.position.y=.62,w.castShadow=!0,y.add(w);const C=new L(new W(.3,.045,.045),o);C.position.set(-.12,1.12,0),y.add(C);const P=new L(new Ft(.14,12,10),a);P.scale.set(1,1.22,1),P.position.set(-.23,.95,0),y.add(P);const T=new L(new ze(.07,.07,.045,8),l);T.position.set(-.23,1.11,0),y.add(T),y.rotation.y=f,y.userData={baseY:.06,phase:m*.9,kind:"lantern",bulb:P},this.animatedProps.push(y),this.root.add(y)}else{const y=g[m%g.length],E=this.createStylizedTree(y,.88+m%3*.09);E.position.set(v,.06,x),E.userData={baseY:.06,phase:m*1.1,kind:"sway"},this.animatedProps.push(E),this.root.add(E)}}const _=i+.45;if(t-_>=.45){const m=e.streetCount*4;for(let f=0;f<m;f++){const v=f/m*Math.PI*2+.14,x=Math.cos(v)*_,y=Math.sin(v)*_;if(f%2===0){const E=new Ze;E.position.set(x,.05,y);const w=new L(new On(.28,0),c);w.position.y=.18,w.castShadow=!0,E.add(w);const C=new L(new Ft(.09,8,6),d);C.position.set(.14,.34,.08),E.add(C),this.root.add(E)}else{const E=new Ze;E.position.set(x,.05,y),E.rotation.y=-v+Math.PI/2;const w=new L(new W(.68,.06,.22),o);w.position.y=.2,w.castShadow=!0;const C=new L(new W(.68,.22,.05),o);C.position.set(0,.32,.09),C.castShadow=!0,E.add(w,C),this.root.add(E)}}}}buildSurroundingLandscape(e,t){const n=new L(new Ua(140,48),new ee({color:"#a8c996",roughness:.94}));n.rotation.x=-Math.PI/2,n.position.y=-1.12,n.receiveShadow=!0,this.root.add(n);const i=new L(new ze(t+1.5,t+1.9,.22,e.streetCount),new ee({color:"#cbb99d",roughness:.86}));i.position.y=-1.03,i.rotation.y=-Math.PI/4,i.receiveShadow=!0,this.root.add(i);const r=["green","sakura","pine","gold"],o=new ee({color:"#61aa5c",roughness:.84}),a=new ee({color:"#9f9b92",roughness:.88}),l=new ee({color:"#f78fb0",roughness:.7}),c=14,d=t+3.6;for(let h=0;h<c;h++){const u=h/c*Math.PI*2+.18,p=d+h%3*4.5+h*7%5*.9,g=Math.cos(u)*p,_=Math.sin(u)*p,m=new L(new ze(2.1,2.8,.28,16),new ee({color:"#96c281",roughness:.92}));m.position.set(g,-1,_),m.receiveShadow=!0,this.root.add(m);const f=2+h%3;for(let w=0;w<f;w++){const C=u+(w-1)*.45+h*.3,P=w===0?.2:1.3+w*.55,T=g+Math.cos(C)*P,b=_+Math.sin(C)*P,I=r[(h+w)%r.length],k=1.35+(h+w)%4*.26,F=this.createStylizedTree(I,k);F.position.set(T,-.96,b),F.userData={baseY:-.96,phase:(h*3+w)*.7,kind:"sway"},this.animatedProps.push(F),this.root.add(F)}const v=g-Math.sin(u)*1.4,x=_+Math.cos(u)*1.4,y=new Ze;y.position.set(v,-.96,x);const E=new L(new On(.48,0),o);if(E.position.y=.28,E.castShadow=!0,y.add(E),h%2===0){const w=new L(new Ft(.15,8,6),l);w.position.set(.22,.54,.14),y.add(w)}else{const w=new L(new On(.32,0),a);w.scale.set(1.2,.7,1),w.position.set(.55,.16,-.2),w.castShadow=!0,y.add(w)}this.root.add(y)}}createTileObject(e){const t=new Ze;t.position.set(e.x,0,e.z),t.rotation.y=e.rotY;const n=e.width,i=e.depth,r=.24,o=a_(e),a=new ee({color:"#e6d4b3",roughness:.78}),l=new ee({map:o,roughness:.65}),c=[a,a,l,a,a,a],d=new L(new W(n,r,i),c);d.position.y=r/2,d.castShadow=!0,d.receiveShadow=!0,d.userData.tileIndex=e.index,t.add(d);const h=new L(new Fn(Math.min(n,i)*.34,Math.min(n,i)*.46,28),new an({color:"#2ea8ff",side:$t,transparent:!0,opacity:.92}));h.rotation.x=-Math.PI/2,h.position.y=r+.03,h.visible=!1,h.userData.tileIndex=e.index,t.add(h),this.travelMarkers.push(h);const u=new Ze;u.visible=!1,t.add(u);const p=new Ze;p.position.set(0,r,i*.22),p.rotation.y=Math.PI,t.add(p);let g=null;e.buildingType&&pn.has(e.buildingType)&&(g=pn.clone(e.buildingType,{scale:.84}),g&&(g.position.set(0,0,0),p.add(g)));const _=new Ze;return _.position.set(0,r,-i*.24),t.add(_),{tile:e,group:t,mesh:d,borderGroup:u,buildingAnchor:p,tokenAnchor:_,travelRing:h,previewLandmark:g,buildingMesh:null,ownerId:null,level:0,springAnim:null}}ensureBorderGroup(e,t,n){const{borderGroup:i,tile:r}=e;for(;i.children.length>0;)i.remove(i.children[0]);const o=r.width,a=r.depth,l=.24,c=.16,d=.15,h=new ee({color:t.hex,emissive:t.hex,emissiveIntensity:.34,roughness:.38,metalness:.1}),u=new ee({color:t.light,emissive:t.hex,emissiveIntensity:.42,roughness:.32}),p=new L(new W(o+c*1.4,d,c),h);p.position.set(0,l+d*.45,-a/2-c*.2),p.castShadow=!0;const g=p.clone();g.position.z=a/2+c*.2;const _=new L(new W(c,d,a+c*1.4),h);_.position.set(-o/2-c*.2,l+d*.45,0),_.castShadow=!0;const m=_.clone();m.position.x=o/2+c*.2,i.add(p,g,_,m);const f=[[-o/2-c*.2,-a/2-c*.2],[o/2+c*.2,-a/2-c*.2],[-o/2-c*.2,a/2+c*.2],[o/2+c*.2,a/2+c*.2]];for(const[w,C]of f){const P=new L(new ze(.11,.13,.22,8),u);P.position.set(w,l+.11,C),P.castShadow=!0,i.add(P)}const v=new L(new ze(.03,.035,.85,8),new ee({color:"#594237",roughness:.6}));v.position.set(o/2-.15,l+.42,-a/2+.15),v.castShadow=!0,i.add(v);const x=new L(new W(.46,.28,.05),h);x.position.set(o/2-.36,l+.72,-a/2+.15),x.castShadow=!0,i.add(x);const y=Math.max(1,n+1),E=new ee({color:"#ffe073",emissive:"#f2be4f",emissiveIntensity:.4});for(let w=0;w<y;w++){const C=new L(new Ft(.045,8,6),E),P=(w-(y-1)/2)*.1;C.position.set(o/2-.36+P,l+.72,-a/2+.19),i.add(C)}i.visible=!0}updateTileOwnership(e,t,n,i=!0){const r=this.tileEntries[e];if(!r)return;if(!t){r.borderGroup.visible=!1,r.buildingMesh&&(r.buildingAnchor.remove(r.buildingMesh),r.buildingMesh=null),r.previewLandmark&&(r.previewLandmark.visible=!0),r.ownerId=null,r.level=0;return}r.previewLandmark&&(r.previewLandmark.visible=!1);const o=r.ownerId!==null&&r.ownerId!==t.id&&r.level===n&&r.buildingMesh;if(r.ownerId=t.id,r.level=n,this.ensureBorderGroup(r,t,n),o)nv(r.buildingMesh,t),i&&(r.springAnim={elapsed:0,duration:.5});else{r.buildingMesh&&r.buildingAnchor.remove(r.buildingMesh);const a=tv(n,r.tile.color,t,r.tile.buildingType,r.tile.streetStyle);r.buildingMesh=a,r.buildingAnchor.add(a),i&&(a.scale.set(.01,.01,.01),r.springAnim={elapsed:0,duration:.58})}}getTileWorldPosition(e){const t=this.tileEntries[e];if(!t)return new R;const n=new R;return t.group.getWorldPosition(n),n.y+=.25,n}getTileBuildingWorldPosition(e){const t=this.tileEntries[e];if(!t)return new R;const n=new R;return t.buildingAnchor.getWorldPosition(n),n}getTileTokenWorldPosition(e){const t=this.tileEntries[e];if(!t)return new R;const n=new R;return t.tokenAnchor.getWorldPosition(n),n}setTravelSelectable(e,t=-1){this.travelMode=e,this.travelExcludeIndex=t,this.travelMarkers.forEach((n,i)=>{n.visible=e&&i!==t})}setHoveredTile(e){if(this.hoveredTileIndex===e)return;if(this.hoveredTileIndex=e,this.hoverRing||(this.hoverRing=new L(new Fn(1.02,1.24,32),new an({color:"#ffcc33",side:$t,transparent:!0,opacity:.95})),this.hoverRing.rotation.x=-Math.PI/2,this.root.add(this.hoverRing)),e==null||!this.tileEntries[e]){this.hoverRing.visible=!1;return}const t=this.tileEntries[e];this.hoverRing.visible=!0,this.hoverRing.position.set(t.tile.x,.285,t.tile.z)}getInteractiveMeshes(){const e=this.tileEntries.map(t=>t.mesh);if(this.travelMode)for(const t of this.travelMarkers)t.visible&&e.push(t);return e}update(e,t){for(const n of this.animatedProps)n.userData.kind==="sway"?n.rotation.z=Math.sin(t*1.4+n.userData.phase)*.032:n.userData.kind==="lantern"&&n.userData.bulb&&(n.userData.bulb.material.emissiveIntensity=.55+Math.sin(t*2.8+n.userData.phase)*.2);for(const n of this.vehicles){n.angle+=n.angularSpeed*e;const i=Math.cos(n.angle)*n.laneRadius,r=Math.sin(n.angle)*n.laneRadius,o=Math.abs(Math.sin(t*10+n.bobPhase))*.014;n.mesh.position.set(i,.075+o,r);const a=n.angularSpeed>=0?1:-1,l=-Math.sin(n.angle)*a,c=Math.cos(n.angle)*a;n.mesh.rotation.y=Math.atan2(-c,l)}if(this.travelMode){const n=.92+Math.sin(t*6)*.1;this.travelMarkers.forEach(i=>{i.scale.set(n,n,1)})}for(const n of this.tileEntries){if(n.springAnim&&n.buildingMesh){n.springAnim.elapsed+=e;const i=Math.min(1,n.springAnim.elapsed/n.springAnim.duration),r=2*Math.PI/3,o=i===1?1:Math.pow(2,-9*i)*Math.sin((i*10-.75)*r)+1,a=Math.max(.05,o);n.buildingMesh.scale.set(a,a,a),i>=1&&(n.buildingMesh.scale.set(1,1,1),n.springAnim=null)}n.buildingMesh&&n.level>=1&&n.buildingMesh.traverse(i=>{var r,o;(r=i.userData)!=null&&r.spinCrown?(i.userData.baseY===void 0&&(i.userData.baseY=i.position.y),i.rotation.y=t*1.8,i.position.y=i.userData.baseY+Math.sin(t*3)*.05):(o=i.userData)!=null&&o.pulseLantern&&i.material&&(i.material.emissiveIntensity=.62+Math.sin(t*3.1+(i.userData.phase||0))*.24)})}}}class sv{constructor(){this.ctx=null,this.muted=!1}ensureContext(){if(this.muted)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}setMuted(e){return this.muted=!!e,this.muted}toggleMute(){return this.setMuted(!this.muted)}playTone({freq:e=440,endFreq:t=null,type:n="sine",duration:i=.12,gain:r=.14,delay:o=0}={}){const a=this.ensureContext();if(!a)return;const l=a.currentTime+o,c=a.createOscillator(),d=a.createGain();c.type=n,c.frequency.setValueAtTime(e,l),t!==null&&c.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+i),d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(r,l+.01),d.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(d),d.connect(a.destination),c.start(l),c.stop(l+i+.02)}playClick(){this.playTone({freq:520,endFreq:680,type:"triangle",duration:.07,gain:.1})}playDiceBounce(e=.7){const t=Math.min(1,Math.max(.2,e));this.playTone({freq:170+Math.random()*60,endFreq:75,type:"triangle",duration:.07,gain:.14*t})}playTokenHop(e=0){const t=360+e%6*32;this.playTone({freq:t,endFreq:t*1.25,type:"sine",duration:.08,gain:.11})}playCardWhoosh(){const e=this.ensureContext();if(!e)return;const t=.22,n=Math.floor(e.sampleRate*t),i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0);for(let c=0;c<n;c++)r[c]=(Math.random()*2-1)*Math.sin(c/n*Math.PI);const o=e.createBufferSource();o.buffer=i;const a=e.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(600,e.currentTime),a.frequency.exponentialRampToValueAtTime(2100,e.currentTime+t);const l=e.createGain();l.gain.setValueAtTime(.11,e.currentTime),l.gain.exponentialRampToValueAtTime(.001,e.currentTime+t),o.connect(a),a.connect(l),l.connect(e.destination),o.start()}playHouseBuild(e=1){const t=330+e*55;this.playTone({freq:t,endFreq:t*1.2,type:"triangle",duration:.14,gain:.15,delay:0}),this.playTone({freq:t*1.25,type:"triangle",duration:.16,gain:.14,delay:.07}),this.playTone({freq:t*1.5,type:"sine",duration:.24,gain:.16,delay:.14})}playCoinBurst(){[987,1318,1567,1975].forEach((t,n)=>{this.playTone({freq:t,type:"sine",duration:.14,gain:.09,delay:n*.045})})}playRentAlert(){this.playTone({freq:392,endFreq:311,type:"sawtooth",duration:.16,gain:.07,delay:0}),this.playTone({freq:311,endFreq:247,type:"sawtooth",duration:.2,gain:.07,delay:.12})}playFanfare(){[523.25,659.25,783.99,1046.5].forEach((t,n)=>{this.playTone({freq:t,type:"triangle",duration:.35,gain:.12,delay:n*.09})})}}const Be=new sv;class rv{constructor(e,t){this.scene=e,this.boardBuilder=t,this.root=new Ze,this.scene.add(this.root),this.tokens=new Map,this.activePlayerId=null}clear(){for(;this.root.children.length>0;)this.root.remove(this.root.children[0]);this.tokens.clear(),this.activePlayerId=null}createTokenMesh(e,t){const n=new Ze,i=new ee({color:e.hex,roughness:.45,metalness:.08}),r=new ee({color:e.light,emissive:e.hex,emissiveIntensity:.22,roughness:.4}),o=new ee({color:"#ffe1c6",roughness:.68}),a=new ee({color:"#3b2b23",roughness:.75}),l=new ee({color:"#f3d38b",roughness:.72}),c=new L(new ze(.32,.36,.1,18),i);c.position.y=.05,c.castShadow=!0,c.receiveShadow=!0,n.add(c);const d=new L(new ze(.14,.25,.42,14),i);d.position.y=.31,d.castShadow=!0,n.add(d);const h=new L(new Os(.14,.04,8,16),new ee({color:"#fff8e9",roughness:.6}));h.rotation.x=Math.PI/2,h.position.y=.51,n.add(h);const u=new L(new Ft(.2,16,14),o);u.position.y=.69,u.castShadow=!0,n.add(u);const p=new Ft(.028,8,6),g=new L(p,a);g.position.set(-.07,.71,.17);const _=g.clone();if(_.position.x=.07,n.add(g,_),t%3===0){const f=new L(new Xn(.34,.2,18),l);f.position.y=.91,f.castShadow=!0,n.add(f);const v=new L(new Os(.18,.025,8,16),r);v.rotation.x=Math.PI/2,v.position.y=.84,n.add(v)}else if(t%3===1){const f=new L(new Ft(.21,14,10,0,Math.PI*2,0,Math.PI*.6),i);f.position.set(0,.8,-.02),f.rotation.x=-.18,f.castShadow=!0,n.add(f)}else{const f=new L(new ze(.32,.34,.04,16),l);f.position.y=.85,f.castShadow=!0;const v=new L(new ze(.17,.19,.14,14),i);v.position.y=.93,v.castShadow=!0,n.add(f,v)}const m=new L(new Fn(.38,.49,24),new an({color:e.light,side:$t,transparent:!0,opacity:.9}));return m.rotation.x=-Math.PI/2,m.position.y=.02,m.visible=!1,n.add(m),{group:n,activeRing:m}}initPlayers(e){this.clear(),e.forEach((t,n)=>{const{group:i,activeRing:r}=this.createTokenMesh(t.palette,n);this.root.add(i),this.tokens.set(t.id,{playerId:t.id,tileIndex:t.tileIndex,bankrupt:!!t.bankrupt,group:i,activeRing:r})}),this.layoutAllTokens()}setActivePlayer(e){this.activePlayerId=e;for(const[t,n]of this.tokens.entries())n.activeRing.visible=t===e&&!n.bankrupt}markBankrupt(e){const t=this.tokens.get(e);t&&(t.bankrupt=!0,t.activeRing.visible=!1,t.group.visible=!1,this.layoutAllTokens())}computeSlotPosition(e,t,n){const i=this.boardBuilder.getTileTokenWorldPosition(e);if(n<=1)return i;const r=t/n*Math.PI*2,o=n<=2?.34:.48;return new R(i.x+Math.cos(r)*o,i.y,i.z+Math.sin(r)*o)}layoutAllTokens(){const e=new Map;for(const t of this.tokens.values())t.bankrupt||(e.has(t.tileIndex)||e.set(t.tileIndex,[]),e.get(t.tileIndex).push(t));for(const[t,n]of e.entries())n.forEach((i,r)=>{const o=this.computeSlotPosition(t,r,n.length);i.group.position.copy(o),i.group.lookAt(0,o.y,0)})}getTokenWorldPosition(e){const t=this.tokens.get(e);return t?t.group.position.clone().add(new R(0,.5,0)):new R(0,.5,0)}async movePlayerStepByStep(e,t,n){const i=this.tokens.get(e);if(!(!i||!t.length)){for(let r=0;r<t.length;r++){const o=t[r],a=i.group.position.clone(),l=this.boardBuilder.getTileTokenWorldPosition(o);i.group.lookAt(l.x,a.y,l.z),await this.animateHop(i.group,a,l,.21),i.tileIndex=o,Be.playTokenHop(r),n&&await n(o,r===t.length-1)}this.layoutAllTokens()}}async flyPlayerToTile(e,t){const n=this.tokens.get(e);if(!n)return;const i=n.group.position.clone(),r=this.boardBuilder.getTileTokenWorldPosition(t);n.group.lookAt(r.x,i.y,r.z),await this.animateHop(n.group,i,r,.62,3.6),n.tileIndex=t,this.layoutAllTokens()}animateHop(e,t,n,i,r=.95){return new Promise(o=>{const a=performance.now(),l=()=>{const c=(performance.now()-a)/1e3,d=Math.min(1,c/i),h=d*d*(3-2*d);e.position.lerpVectors(t,n,h),e.position.y+=Math.sin(d*Math.PI)*r;const u=1+Math.sin(d*Math.PI)*.16,p=1/Math.sqrt(u);e.scale.set(p,u,p),d<1?requestAnimationFrame(l):(e.scale.set(1,1,1),e.position.copy(n),o())};requestAnimationFrame(l)})}update(e,t){if(this.activePlayerId!==null){const n=this.tokens.get(this.activePlayerId);if(n&&!n.bankrupt){const i=1+Math.sin(t*5)*.12;n.activeRing.scale.set(i,i,1),n.activeRing.rotation.z=t*1.6}}}}const Ss=new R;function sn(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Ss.copy(e),Ss[n]=0,Ss.normalize();const c=.5*o/(o+a),d=1-Ss.angleTo(s)/l;return Math.sign(Ss[t])===1?d*c:a/(o+a)+c+c*(1-d)}class ov extends W{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new R,l=new R,c=new R(e,t,n).divideScalar(2).subScalar(r),d=this.attributes.position.array,h=this.attributes.normal.array,u=this.attributes.uv.array,p=d.length/6,g=new R,_=.5/i;for(let m=0,f=0;m<d.length;m+=3,f+=2)switch(a.fromArray(d,m),l.copy(a),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),d[m+0]=c.x*Math.sign(a.x)+l.x*r,d[m+1]=c.y*Math.sign(a.y)+l.y*r,d[m+2]=c.z*Math.sign(a.z)+l.z*r,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),u[f+0]=sn(g,l,"z","y",r,n),u[f+1]=1-sn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),u[f+0]=1-sn(g,l,"z","y",r,n),u[f+1]=1-sn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),u[f+0]=1-sn(g,l,"x","z",r,e),u[f+1]=sn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),u[f+0]=1-sn(g,l,"x","z",r,e),u[f+1]=1-sn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),u[f+0]=1-sn(g,l,"x","y",r,e),u[f+1]=1-sn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),u[f+0]=sn(g,l,"x","y",r,e),u[f+1]=1-sn(g,l,"y","x",r,t);break}}}const Er=1.04,yh=Er/2,Ts=.14+yh,Eo=2.55,av={1:new R(0,1,0),6:new R(0,-1,0),2:new R(1,0,0),5:new R(-1,0,0),3:new R(0,0,1),4:new R(0,0,-1)};class lv{constructor(e){this.scene=e,this.root=new Ze,this.scene.add(this.root),this.dice=[this.createDieMesh(),this.createDieMesh()],this.dice[0].position.set(-.95,Ts,.35),this.dice[1].position.set(.95,Ts,-.35),this.root.add(this.dice[0],this.dice[1]),this.activeRoll=null}createDieMesh(){const e=new Ze,t=new ov(Er,Er,Er,4,.13),n=new ee({color:"#fff8ea",roughness:.28,metalness:.04}),i=new L(t,n);i.castShadow=!0,i.receiveShadow=!0,e.add(i);const r=new ee({color:"#c93b2b",roughness:.35}),o=new ee({color:"#3b2a22",roughness:.4}),a=.25,l=yh-.015,c=new Ft(.088,12,10),d=new Ft(.135,14,12),h=(u,p,g,_=!1,m=!1)=>{const f=new L(_?d:c,m?r:o);f.position.set(u,p,g),e.add(f)};h(0,l,0,!0,!0);for(const u of[-a,a])for(const p of[-a,0,a])h(u,-l,p);h(l,-a,-a),h(l,a,a),h(-l,0,0);for(const u of[-a,a])for(const p of[-a,a])h(-l,u,p);h(-a,-a,l),h(0,0,l),h(a,a,l);for(const u of[-a,a])for(const p of[-a,a])h(u,p,-l);return e}computeTargetQuaternion(e){const t=new R(0,1,0),n=new Jt().setFromUnitVectors(av[e],t),i=(Math.random()-.5)*Math.PI*1.4;return new Jt().setFromAxisAngle(t,i).multiply(n)}roll(e,t){return this.activeRoll&&this.activeRoll.resolve([e,t]),new Promise(n=>{const r=[this.computeTargetQuaternion(e),this.computeTargetQuaternion(t)],o=[0,1].map(a=>{const l=a===0?-1:1;return this.dice[a].position.set(l*1.9,6.2+a*.6,l*1.1),this.dice[a].rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),{mesh:this.dice[a],vel:new R(-l*(2.6+Math.random()*1.4),-2.5,-l*(1.8+Math.random()*1.2)),angVel:new R((Math.random()>.5?1:-1)*(10+Math.random()*6),(Math.random()>.5?1:-1)*(8+Math.random()*5),(Math.random()>.5?1:-1)*(10+Math.random()*6)),targetQuat:r[a],bounces:0}});this.activeRoll={elapsed:0,duration:1.32,states:o,vals:[e,t],resolve:n}})}update(e){if(!this.activeRoll)return;const t=this.activeRoll;t.elapsed+=e;const n=Math.min(1,t.elapsed/t.duration),i=-30;for(const h of t.states){h.vel.y+=i*e,h.mesh.position.addScaledVector(h.vel,e),h.mesh.position.y<=Ts&&(h.mesh.position.y=Ts,Math.abs(h.vel.y)>1.4?(Be.playDiceBounce(Math.min(1,Math.abs(h.vel.y)/14)),h.vel.y=Math.abs(h.vel.y)*.52,h.vel.x*=.72,h.vel.z*=.72,h.angVel.multiplyScalar(.65),h.bounces++):(h.vel.y=0,h.vel.x*=.85,h.vel.z*=.85));const u=Math.hypot(h.mesh.position.x,h.mesh.position.z);if(u>Eo){const p=h.mesh.position.x/u,g=h.mesh.position.z/u;h.mesh.position.x=p*Eo,h.mesh.position.z=g*Eo;const _=h.vel.x*p+h.vel.z*g;_>0&&(h.vel.x-=1.65*_*p,h.vel.z-=1.65*_*g)}if(n<.64){const p=new Jt().setFromEuler(new Mn(h.angVel.x*e,h.angVel.y*e,h.angVel.z*e));h.mesh.quaternion.premultiply(p)}else{const p=Math.min(1,e*13);h.mesh.quaternion.slerp(h.targetQuat,p)}}const r=t.states[0].mesh.position,o=t.states[1].mesh.position,a=o.x-r.x,l=o.z-r.z,c=Math.hypot(a,l)||.001,d=1.38;if(c<d){const h=(d-c)*.5,u=a/c,p=l/c;r.x-=u*h,r.z-=p*h,o.x+=u*h,o.z+=p*h}if(n>=1){for(const p of t.states)p.mesh.position.y=Ts,p.mesh.quaternion.copy(p.targetQuat);const h=t.resolve,u=t.vals;this.activeRoll=null,h(u)}}}class cv{constructor(e,t){this.scene=e,this.worldScene=t,this.root=new Ze,this.scene.add(this.root),this.animations=[],this.particles=[],this.rings=[]}clear(){for(;this.root.children.length>0;)this.root.remove(this.root.children[0]);for(const e of this.animations)e.resolve&&e.resolve();this.animations=[],this.particles=[],this.rings=[]}createDoubleSidedCard(e,t,n,i){const r=new Ze,o=.04,a=new ee({color:"#f2be4f",roughness:.35,metalness:.3}),l=new ee({map:e,roughness:.45}),c=new ee({map:d_(t),roughness:.5}),d=new L(new W(n,i,o),[a,a,a,a,l,c]);return d.castShadow=!0,r.add(d),r}spawnShockwaveRing(e,t,n=2.8,i=.65){const r=new L(new Fn(.45,.72,32),new an({color:t,side:$t,transparent:!0,opacity:.95}));r.rotation.x=-Math.PI/2,r.position.set(e.x,e.y+.06,e.z),this.root.add(r),this.rings.push({mesh:r,elapsed:0,duration:i,maxScale:n})}spawnConfettiBurst(e,t,n=24){const i=new W(.16,.16,.08);for(let r=0;r<n;r++){const o=new ee({color:t[r%t.length],emissive:t[r%t.length],emissiveIntensity:.25,roughness:.4}),a=new L(i,o);a.position.set(e.x,e.y+.4,e.z),this.root.add(a);const l=r/n*Math.PI*2+Math.random()*.4,c=2.2+Math.random()*3.4;this.particles.push({mesh:a,vel:new R(Math.cos(l)*c,4.2+Math.random()*3.8,Math.sin(l)*c),rotVel:new R(Math.random()*10,Math.random()*10,Math.random()*10),floorY:e.y+.08,elapsed:0,duration:.95+Math.random()*.35})}}spawnCoinBurst(e,t=8){const n=new ze(.18,.18,.055,14),i=new ee({color:"#f2be4f",emissive:"#d6971a",emissiveIntensity:.3,roughness:.28,metalness:.55});for(let r=0;r<t;r++){const o=new L(n,i);o.position.set(e.x,e.y+.45,e.z),o.rotation.x=Math.PI/2,o.castShadow=!0,this.root.add(o);const a=r/t*Math.PI*2+Math.random()*.5,l=1.6+Math.random()*2.5;this.particles.push({mesh:o,vel:new R(Math.cos(a)*l,4+Math.random()*2.8,Math.sin(a)*l),rotVel:new R(9,12,6),floorY:e.y+.06,elapsed:0,duration:.9+Math.random()*.3})}}playHouseCardEffect({tilePos:e,cardInfo:t,ownerPalette:n,onMorphPeak:i}){return new Promise(r=>{Be.playCardWhoosh();const o=l_(t,n),a=this.createDoubleSidedCard(o,"house",1.85,2.58),l=this.worldScene.getCardLaunchOrigin(),c=new R(e.x,e.y+3.2,e.z),d=new R(e.x,e.y+.4,e.z);a.position.copy(l),this.root.add(a),this.animations.push({type:"house-card",card:a,startPos:l,hoverPos:c,slamPos:d,ownerPalette:n,onMorphPeak:i,morphed:!1,elapsed:0,duration:1.02,resolve:r})})}playMoneyCardEffect({fromPos:e,toPos:t,denominations:n=[100],onFirstHit:i}){return new Promise(r=>{const o=n.slice(0,5);let a=0,l=!1;o.forEach((c,d)=>{const h=d*.09,u=c_(c),p=this.createDoubleSidedCard(u,"money",1.65,.95);p.visible=!1,this.root.add(p);const g=e.clone().add(new R((d-1)*.25,.9,d%2*.2)),_=t.clone().add(new R(0,.65,0));this.animations.push({type:"money-card",card:p,startPos:g,endPos:_,delay:h,elapsed:0,duration:.58,started:!1,onArrive:()=>{this.spawnCoinBurst(t,7),this.spawnShockwaveRing(t,"#f2be4f",2.1,.55),l||(l=!0,Be.playCoinBurst(),i&&i()),a++,a>=o.length&&r()}})})})}playEventCardEffect({title:e,subtitle:t,accentColor:n="#e5a63a"}){return new Promise(i=>{Be.playCardWhoosh();const r=h_(e,t,n),o=this.createDoubleSidedCard(r,"house",2,2.8),a=new R(0,.5,0),l=new R(0,4.4,0);o.position.copy(a),o.scale.set(.2,.2,.2),this.root.add(o),this.animations.push({type:"event-card",card:o,startPos:a,peakPos:l,accentColor:n,elapsed:0,duration:1.25,resolve:i})})}update(e){for(let t=this.animations.length-1;t>=0;t--){const n=this.animations[t];if(n.type==="house-card"){n.elapsed+=e;const i=Math.min(1,n.elapsed/n.duration);if(i<.55){const r=i/.55,o=1-Math.pow(1-r,3);n.card.position.lerpVectors(n.startPos,n.hoverPos,o),n.card.position.y+=Math.sin(r*Math.PI)*1.4,n.card.lookAt(this.worldScene.camera.position),n.card.rotateY(Math.sin(r*Math.PI)*.25);const a=.7+o*.45;n.card.scale.set(a,a,a)}else{const r=(i-.55)/.45,o=r*r;n.card.position.lerpVectors(n.hoverPos,n.slamPos,o),n.card.rotation.y+=e*18,n.card.rotation.x=o*(Math.PI/2);const a=1.15*(1-o*.85);n.card.scale.set(a,a,a),!n.morphed&&r>=.82&&(n.morphed=!0,this.spawnShockwaveRing(n.slamPos,n.ownerPalette.hex,3.1,.72),this.spawnConfettiBurst(n.slamPos,[n.ownerPalette.hex,n.ownerPalette.light,"#f2be4f","#fff8e9"],26),n.onMorphPeak&&n.onMorphPeak())}i>=1&&(this.root.remove(n.card),this.animations.splice(t,1),n.resolve())}else if(n.type==="money-card"){if(n.delay>0){n.delay-=e;continue}n.started||(n.started=!0,n.card.visible=!0,Be.playCardWhoosh()),n.elapsed+=e;const i=Math.min(1,n.elapsed/n.duration);n.card.position.lerpVectors(n.startPos,n.endPos,i),n.card.position.y+=Math.sin(i*Math.PI)*3.1,n.card.lookAt(this.worldScene.camera.position),n.card.rotateZ(Math.sin(i*Math.PI*3)*.35),n.card.rotateX(Math.cos(i*Math.PI*2)*.25);const r=1-i*.35;n.card.scale.set(r,r,r),i>=1&&(this.root.remove(n.card),this.animations.splice(t,1),n.onArrive())}else if(n.type==="event-card"){n.elapsed+=e;const i=Math.min(1,n.elapsed/n.duration);if(i<.35){const r=i/.35,o=1-Math.pow(1-r,3);n.card.position.lerpVectors(n.startPos,n.peakPos,o),n.card.lookAt(this.worldScene.camera.position),n.card.rotateY((1-o)*Math.PI*2);const a=.2+o*.95;n.card.scale.set(a,a,a)}else if(i<.8)n.card.position.copy(n.peakPos),n.card.position.y+=Math.sin(i*14)*.08,n.card.lookAt(this.worldScene.camera.position);else{const o=1.15*(1-(i-.8)/.2);n.card.scale.set(o,o,o),n.card.rotation.y+=e*14}i>=1&&(this.spawnConfettiBurst(new R(0,1.5,0),[n.accentColor,"#f2be4f","#fff8e9"],20),this.spawnShockwaveRing(new R(0,.3,0),n.accentColor,3.4,.65),this.root.remove(n.card),this.animations.splice(t,1),n.resolve())}}for(let t=this.particles.length-1;t>=0;t--){const n=this.particles[t];n.elapsed+=e,n.vel.y-=18*e,n.mesh.position.addScaledVector(n.vel,e),n.mesh.rotation.x+=n.rotVel.x*e,n.mesh.rotation.y+=n.rotVel.y*e,n.mesh.rotation.z+=n.rotVel.z*e,n.mesh.position.y<=n.floorY&&(n.mesh.position.y=n.floorY,n.vel.y=Math.abs(n.vel.y)*.45,n.vel.x*=.7,n.vel.z*=.7);const i=n.elapsed/n.duration;if(i>.65){const r=Math.max(.01,1-(i-.65)/.35);n.mesh.scale.set(r,r,r)}i>=1&&(this.root.remove(n.mesh),this.particles.splice(t,1))}for(let t=this.rings.length-1;t>=0;t--){const n=this.rings[t];n.elapsed+=e;const i=Math.min(1,n.elapsed/n.duration),r=.5+i*n.maxScale;n.mesh.scale.set(r,r,1),n.mesh.material.opacity=(1-i)*.9,i>=1&&(this.root.remove(n.mesh),this.rings.splice(t,1))}}}const fn=3400,_r=2800,hv=2400;function dv(s){let e=s>>>0||1;return function(){e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}class uv{constructor({worldScene:e,boardBuilder:t,tokenManager:n,dice3D:i,cardEffects:r,onStateChange:o,onFloatingBadge:a,network:l=null}){this.worldScene=e,this.boardBuilder=t,this.tokenManager=n,this.dice3D=i,this.cardEffects=r,this.onStateChange=o,this.onFloatingBadge=a,this.network=l,this.aiTimer=null,this.popupTimer=null,this.popupResolver=null,this.matchGen=0,this.rng=Math.random,this.remoteQueue=[],this.drainingQueue=!1,this.state={started:!1,busy:!1,phase:"LOBBY",streetCount:4,winTarget:4500,teamMode:!1,online:{active:!1,roomId:null,mode:null,mySlot:null,hostSlot:0,pendingAction:!1},layout:null,players:[],properties:{},currentPlayerIndex:0,turnNumber:1,lastDice:[1,1],doublesCount:0,pendingDebt:null,pendingTravel:!1,tileEventPopup:null,logs:[],winner:null,selectedTileIndex:null},this.previewBoard(4)}setNetwork(e){this.network=e}rand(){return this.rng()}isLocalHumanTurn(){var t;if(!this.state.started||this.state.phase==="GAME_OVER"||this.state.busy)return!1;const e=this.getCurrentPlayer();return!e||e.bankrupt||e.isAI?!1:(t=this.state.online)!=null&&t.active?e.id===this.state.online.mySlot&&!this.state.online.pendingAction:!0}previewBoard(e){const t=xc(e);this.state.streetCount=t.streetCount,this.state.layout=t,this.boardBuilder.build(t),this.worldScene.resetCamera(t.circumradius),this.worldScene.setAutoRotate(!0),this.emit()}emit(){this.onStateChange&&this.onStateChange(this.getSnapshot())}getSnapshot(){return{...this.state,currentPlayer:this.state.players[this.state.currentPlayerIndex]||null}}addLog(e,t="#594237"){this.state.logs.unshift({id:`${Date.now()}-${Math.random()}`,turn:this.state.turnNumber,text:e,color:t}),this.state.logs.length>36&&(this.state.logs.length=36)}spawnBadge(e,t,n="#3e8073"){this.onFloatingBadge&&this.onFloatingBadge(e,t,n)}clearPopupTimer(){if(this.popupTimer&&(clearTimeout(this.popupTimer),this.popupTimer=null),this.popupResolver){const e=this.popupResolver;this.popupResolver=null,e()}}setTileEventPopup(e){this.state.tileEventPopup=e?{id:`${Date.now()}-${Math.random()}`,...e}:null,this.emit()}dismissTileEventPopup(){this.state.tileEventPopup=null,this.clearPopupTimer(),this.emit()}waitForEventPopupAck(e,t=0){var o;if(this.clearPopupTimer(),this.state.phase==="GAME_OVER")return Promise.resolve();const n=this.matchGen,i=t>0?t:(o=this.state.online)!=null&&o.active?hv:0,r=i>0;return this.setTileEventPopup({...e,canContinue:!0,autoCloseMs:r?i:0}),new Promise(a=>{this.popupResolver=()=>{var l;this.matchGen===n&&((l=this.state.tileEventPopup)==null?void 0:l.headline)===e.headline&&(this.state.tileEventPopup=null,this.emit()),a()},r&&(this.popupTimer=setTimeout(()=>{if(this.popupTimer=null,this.popupResolver){const l=this.popupResolver;this.popupResolver=null,l()}},i))})}getTileImageUrl(e,t=null){var i;if(!e)return null;if(e.buildingType&&wr[e.buildingType])return wr[e.buildingType];const n=t??((i=this.state.properties[e.index])==null?void 0:i.level);return n>=1&&n<=3&&wr[`house_lv${n}`]||null}startMatch({playersConfig:e,streetCount:t,startingCash:n=1500,winTarget:i=4500,teamMode:r=!1,online:o=null,seed:a=null}){this.matchGen+=1,this.aiTimer&&(clearTimeout(this.aiTimer),this.aiTimer=null),this.clearPopupTimer(),this.cardEffects.clear(),this.remoteQueue=[],this.drainingQueue=!1,this.rng=a?dv(a):Math.random;const l=xc(t),c=e.map((h,u)=>({id:u,name:h.name.trim()||`Người chơi ${u+1}`,isAI:!!h.isAI,teamId:r?Number.isInteger(h.teamId)?h.teamId:u%2:null,palette:Is[u%Is.length],cash:n,tileIndex:0,restTurns:0,bankrupt:!1})),d=o!=null&&o.active?{active:!0,roomId:o.roomId||null,mode:o.mode||"invite",mySlot:Number.isInteger(o.mySlot)?o.mySlot:0,hostSlot:Number.isInteger(o.hostSlot)?o.hostSlot:0,pendingAction:!1}:{active:!1,roomId:null,mode:null,mySlot:null,hostSlot:0,pendingAction:!1};this.state={started:!0,busy:!1,phase:"WAIT_ROLL",streetCount:l.streetCount,winTarget:i,teamMode:!!r,online:d,layout:l,players:c,properties:{},currentPlayerIndex:0,turnNumber:1,lastDice:[1,1],doublesCount:0,pendingDebt:null,pendingTravel:!1,tileEventPopup:null,logs:[],winner:null,selectedTileIndex:null},this.boardBuilder.build(l),this.tokenManager.initPlayers(c),this.tokenManager.setActivePlayer(c[0].id),this.worldScene.setAutoRotate(!1),this.worldScene.resetCamera(l.circumradius),this.addLog(`Bắt đầu ván Cờ Tỷ Phú ${d.active?"Online ":""}${l.streetCount} phố (${l.tiles.length} ô)${r?" · Chế độ Chia Đội":""} với ${c.length} người chơi!`,"#3e8073"),this.emit(),this.maybeTriggerAI()}getTeamDef(e){return e==null?null:$i.find(t=>t.id===e)||null}areTeammates(e,t){return!!(this.state.teamMode&&e&&t&&e.id!==t.id&&e.teamId!==null&&e.teamId===t.teamId)}getTeamMembers(e){return this.state.players.filter(t=>t.teamId===e)}getTeamNetWorth(e){return this.getTeamMembers(e).filter(t=>!t.bankrupt).reduce((t,n)=>t+this.getPlayerNetWorth(n),0)}getTeamCash(e){return this.getTeamMembers(e).filter(t=>!t.bankrupt).reduce((t,n)=>t+n.cash,0)}getCurrentPlayer(){return this.state.players[this.state.currentPlayerIndex]}getPlayerOwnedTiles(e){return Object.entries(this.state.properties).filter(([,t])=>t.ownerId===e).map(([t,n])=>({tileIndex:Number(t),tile:this.state.layout.tiles[Number(t)],...n}))}getPlayerNetWorth(e){if(e.bankrupt)return 0;let t=e.cash;for(const n of this.getPlayerOwnedTiles(e.id))t+=n.tile.price+n.level*n.tile.buildCost;return t}hasStreetMonopoly(e,t){const n=this.state.layout.tiles.filter(i=>i.kind==="property"&&i.streetIndex===t);if(!n.length)return!1;if(this.state.teamMode){const i=this.state.players[e];if(i&&i.teamId!==null)return n.every(r=>{var a,l;const o=(a=this.state.properties[r.index])==null?void 0:a.ownerId;return o==null?!1:((l=this.state.players[o])==null?void 0:l.teamId)===i.teamId})}return n.every(i=>{var r;return((r=this.state.properties[i.index])==null?void 0:r.ownerId)===e})}calculateRent(e){const t=this.state.properties[e],n=this.state.layout.tiles[e];if(!t||!n||n.kind!=="property")return 0;const i=n.rents[t.level]||n.rents[0];return this.hasStreetMonopoly(t.ownerId,n.streetIndex)?i*2:i}calculateBuyoutCost(e){const t=this.state.properties[e],n=this.state.layout.tiles[e];return!t||!n?0:Math.round((n.price+t.level*n.buildCost)*1.45)}async rollDice(){if(this.state.busy||this.state.phase!=="WAIT_ROLL")return;const e=this.getCurrentPlayer();if(!e||e.bankrupt)return;this.clearPopupTimer(),this.state.tileEventPopup=null,this.state.busy=!0,this.state.phase="MOVING",this.emit();const t=1+Math.floor(this.rand()*6),n=1+Math.floor(this.rand()*6);this.state.lastDice=[t,n];const i=t+n,r=t===n;if(await this.dice3D.roll(t,n),this.state.phase!=="GAME_OVER"){if(this.spawnBadge(new R(0,1.5,0),`🎲 ${t} + ${n} = ${i}`,e.palette.hex),e.restTurns>0)if(r)e.restTurns=0,this.addLog(`${e.name} tung đôi ${t}-${n}, rời Trạm Nghỉ ngay!`,e.palette.hex);else{e.restTurns-=1,this.addLog(`${e.name} tung ${t}+${n}, nghỉ tại Trạm Nghỉ.`,e.palette.hex),await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:"Trạm Nghỉ",tileCategory:"Nghỉ Lượt",accentColor:"#84654b",headline:`Tung ${t} + ${n} — Tiếp tục nghỉ tại Trạm`,description:`${e.name} chưa tung được đôi nên dừng chân nghỉ lượt này.`,deltaText:"Nghỉ 1 lượt",deltaKind:"neutral"},e.isAI?fn:0),this.endTurn();return}r?this.state.doublesCount+=1:this.state.doublesCount=0,this.addLog(`${e.name} tung xúc xắc được ${i} (${t} & ${n})${r?" · ĐÔI!":""}.`,e.palette.hex),this.emit(),await this.movePlayerSteps(e,i)}}async payToLeaveRest(){if(this.state.busy||this.state.phase!=="WAIT_ROLL")return;const e=this.getCurrentPlayer();if(!e||e.restTurns<=0||e.cash<50)return;this.state.busy=!0,this.emit();const t=this.tokenManager.getTokenWorldPosition(e.id),n=new R(0,.4,0);await this.cardEffects.playMoneyCardEffect({fromPos:t,toPos:n,denominations:[50],onFirstHit:()=>{e.cash-=50,e.restTurns=0,this.spawnBadge(t,"-50K","#b64738")}}),this.addLog(`${e.name} đánh Quân Bài Tiền 50K rời Trạm Nghỉ.`,e.palette.hex),this.state.busy=!1,this.emit(),this.maybeTriggerAI()}async movePlayerSteps(e,t){const n=this.state.layout.tiles.length,i=[];for(let o=1;o<=t;o++)i.push((e.tileIndex+o)%n);let r=!1;if(await this.tokenManager.movePlayerStepByStep(e.id,i,async(o,a)=>{e.tileIndex=o,o===0&&!a&&(r=!0)}),this.state.phase!=="GAME_OVER"){if(r||e.tileIndex===0){if(await this.grantBankMoney(e,200,"Qua ô XUẤT PHÁT +200K!"))return;if(e.tileIndex===0){await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:"Ô Xuất Phát",tileCategory:"Thưởng Vòng Mới",accentColor:"#3e8073",headline:"Đáp ngay ô Xuất Phát!",description:`${e.name} hoàn thành một vòng phố thị và nhận lương vòng mới từ Ngân hàng.`,deltaText:"+200K",deltaKind:"gain"},e.isAI?fn:0),this.finishStepAfterAction();return}}await this.resolveLandedTile(e)}}async grantBankMoney(e,t,n){const i=new R(0,.5,0),r=this.tokenManager.getTokenWorldPosition(e.id),o=Wi(t);return await this.cardEffects.playMoneyCardEffect({fromPos:i,toPos:r,denominations:o,onFirstHit:()=>{e.cash+=t,this.spawnBadge(r,`+${t}K`,"#3e8073")}}),n&&this.addLog(`${e.name}: ${n}`,"#3e8073"),this.emit(),this.checkWinCondition()}async payBankMoney(e,t,n){if(e.cash<t)return this.state.pendingDebt={amount:t,creditorId:null,tileIndex:e.tileIndex,reason:n},this.state.phase="ACTION_SELL",this.state.busy=!1,this.addLog(`${e.name} thiếu tiền nộp ${t}K (${n})!`,"#b64738"),this.setTileEventPopup({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:n,tileCategory:"Thiếu Tiền Nộp Phí",accentColor:"#a5322f",headline:`Cần bán tài sản để nộp ${t}K`,description:`${e.name} chỉ còn ${e.cash}K, cần bán bớt nhà hoặc tuyên bố phá sản.`,deltaText:`-${t}K`,deltaKind:"loss",canContinue:!1}),this.maybeTriggerAI(),!1;const i=this.tokenManager.getTokenWorldPosition(e.id),r=new R(0,.5,0);return await this.cardEffects.playMoneyCardEffect({fromPos:i,toPos:r,denominations:Wi(t),onFirstHit:()=>{e.cash-=t,this.spawnBadge(i,`-${t}K`,"#b64738")}}),this.addLog(`${e.name} nộp ${t}K (${n}).`,"#b64738"),this.emit(),!0}async resolveLandedTile(e){if(this.state.phase==="GAME_OVER")return;const t=this.state.layout.tiles[e.tileIndex];if(this.worldScene.nudgeFocus(this.boardBuilder.getTileWorldPosition(t.index)),t.kind==="property"){const n=this.state.properties[t.index],i=t.buildingType?i_[t.buildingType]:null,r=i?`Công Trình · ${i.label}`:t.streetName;if(!n){this.state.phase="ACTION_BUY",this.state.busy=!1,this.setTileEventPopup({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t.name,tileCategory:r,accentColor:t.color,imageUrl:this.getTileImageUrl(t,0),headline:i?`${i.label} chưa có chủ sở hữu`:"Lô đất trống chưa có chủ",description:i?`${i.bonusDesc}. Mua đất giá ${t.price}K hoặc xây ngay cấp 1 (${t.price+t.buildCost}K).`:`Thuộc ${t.streetName}. Giá đất ${t.price}K · Xây nhà cấp 1 tổng ${t.price+t.buildCost}K.`,deltaText:`Giá ${t.price}K`,deltaKind:"info",canContinue:!1}),this.maybeTriggerAI();return}if(n.ownerId===e.id){if(n.level<3){const c=Wt[n.level+1];this.state.phase="ACTION_UPGRADE",this.state.busy=!1,this.setTileEventPopup({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t.name,tileCategory:"Nâng Cấp Tài Sản",accentColor:e.palette.hex,imageUrl:this.getTileImageUrl(t,n.level+1),headline:"Ghé thăm tài sản của bạn",description:`Có thể nâng cấp từ ${Wt[n.level]} lên ${c} (tiền thuê tăng lên ${t.rents[n.level+1]}K).`,deltaText:`Nâng cấp ${t.buildCost}K`,deltaKind:"info",canContinue:!1}),this.maybeTriggerAI();return}this.addLog(`${e.name} ghé ${t.name} (đã tối đa Biệt Thự Cấp 3).`,e.palette.hex),await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t.name,tileCategory:"Tài Sản Cấp Tối Đa",accentColor:e.palette.hex,imageUrl:this.getTileImageUrl(t,n.level),headline:"Công trình đã đạt cấp tối đa!",description:`${t.name} hiện thu tiền thuê ${this.calculateRent(t.index)}K mỗi lượt khách ghé.`,deltaText:"Cấp 3 Tối Đa",deltaKind:"neutral"},e.isAI?fn:0),this.finishStepAfterAction();return}const o=this.state.players[n.ownerId];if(this.areTeammates(e,o)){const c=this.getTeamDef(e.teamId);this.addLog(`🤝 ${e.name} ghé thăm ${t.name} của đồng đội ${o.name} — Miễn tiền thuê!`,(c==null?void 0:c.hex)||o.palette.hex),await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t.name,tileCategory:"Đất Đồng Đội",accentColor:(c==null?void 0:c.hex)||o.palette.hex,imageUrl:this.getTileImageUrl(t,n.level),headline:`Ghé thăm đất của đồng đội ${o.name}!`,description:`Cùng ${(c==null?void 0:c.name)||"đội"} (${(c==null?void 0:c.shortName)||""}) nên không bị trừ tiền thuê tại ${t.name}.`,deltaText:"Miễn Thuê",deltaKind:"gain"},e.isAI?fn:0),this.finishStepAfterAction();return}const a=this.calculateRent(t.index),l=this.hasStreetMonopoly(o.id,t.streetIndex);Be.playRentAlert(),this.state.pendingDebt={amount:a,creditorId:o.id,tileIndex:t.index,afterPayBuyout:n.level<3},this.state.phase="ACTION_PAY_RENT",this.state.busy=!1,this.addLog(`${e.name} vào đất ${t.name} của ${o.name} · Tiền thuê ${a}K!`,o.palette.hex),this.setTileEventPopup({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t.name,tileCategory:"Trả Tiền Thuê",accentColor:o.palette.hex,imageUrl:this.getTileImageUrl(t,n.level),headline:`Vào đất của ${o.name}!`,description:`${t.name} (${Wt[n.level]})${l?" · Độc quyền cả phố x2 tiền thuê!":""}. Cần thanh toán ${a}K.`,deltaText:`-${a}K`,deltaKind:"loss",canContinue:!1}),this.maybeTriggerAI();return}if(t.kind==="chance"){await this.triggerChanceCard(e);return}if(t.kind==="tax"){const n=t.taxAmount||100;await this.payBankMoney(e,n,t.name)&&this.state.phase!=="ACTION_SELL"&&this.state.phase!=="GAME_OVER"&&(await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t.name,tileCategory:"Sự Kiện Thuế",accentColor:"#b64738",headline:`Đóng ${t.name}`,description:`${e.name} đã nộp ${n}K vào quỹ xây dựng hạ tầng thành phố.`,deltaText:`-${n}K`,deltaKind:"loss"},e.isAI?fn:0),this.finishStepAfterAction());return}if(t.kind==="corner"){if(t.cornerKind==="rest"){e.restTurns=1,this.addLog(`${e.name} dừng chân tại Trạm Nghỉ (nghỉ 1 lượt hoặc trả 50K).`,e.palette.hex),await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t.name,tileCategory:"Trạm Đặc Biệt",accentColor:"#84654b",headline:"Dừng chân tại Trạm Nghỉ",description:`${e.name} sẽ nghỉ 1 lượt tiếp theo (hoặc trả 50K / tung đôi để rời trạm sớm).`,deltaText:"Nghỉ 1 lượt",deltaKind:"neutral"},e.isAI?fn:0),this.endTurn();return}if(t.cornerKind==="festival"){if(await this.grantBankMoney(e,150,"Tham gia Lễ Hội Phố nhận +150K!"))return;await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t.name,tileCategory:"Lễ Hội Thành Phố",accentColor:"#d9654f",headline:"Rộn ràng Lễ Hội Phố!",description:`${e.name} tham gia lễ hội đèn lồng và nhận thưởng nóng 150K.`,deltaText:"+150K",deltaKind:"gain"},e.isAI?fn:0),this.finishStepAfterAction();return}if(t.cornerKind==="market"){if(await this.grantBankMoney(e,100,"Ghé Chợ Đêm thu lộc +100K!"))return;await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t.name,tileCategory:"Chợ Đêm Sầm Uất",accentColor:"#cf5a7a",headline:"Ghé Chợ Đêm thu lộc buôn!",description:`${e.name} buôn may bán đắt tại Chợ Đêm và nhận thưởng 100K.`,deltaText:"+100K",deltaKind:"gain"},e.isAI?fn:0),this.finishStepAfterAction();return}if(t.cornerKind==="golden"){await this.triggerChanceCard(e,!0);return}if(t.cornerKind==="travel"){this.state.pendingTravel=!0,this.state.phase="ACTION_TRAVEL",this.state.busy=!1,this.boardBuilder.setTravelSelectable(!0,e.tileIndex),this.addLog(`${e.name} tới sân bay DU LỊCH! Chọn một ô bất kỳ trên bàn cờ để bay tới.`,"#2575d6"),this.setTileEventPopup({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t.name,tileCategory:"Chuyến Bay Du Lịch",accentColor:"#2575d6",headline:"Chọn điểm đến bất kỳ trên bàn cờ!",description:"Bấm trực tiếp vào một ô phát sáng xanh trên bàn cờ để bay tới ngay.",deltaText:"Bay Tự Do",deltaKind:"info",canContinue:!1}),this.maybeTriggerAI();return}this.finishStepAfterAction()}}async triggerChanceCard(e,t=!1){const n=yc[Math.floor(this.rand()*yc.length)];if(await this.cardEffects.playEventCardEffect({title:t?`🌟 ${n.title}`:n.title,subtitle:n.desc,accentColor:t?"#dfa128":"#e5a63a"}),this.state.phase==="GAME_OVER")return;this.addLog(`🎴 ${e.name} mở thẻ "${n.title}": ${n.desc}`,"#8c5319");const i=t?1.5:1;let r="",o="info";if(n.effect==="gain"){const a=Math.round(n.amount*i);if(r=`+${a}K`,o="gain",await this.grantBankMoney(e,a))return}else if(n.effect==="pay"){if(r=`-${n.amount}K`,o="loss",!await this.payBankMoney(e,n.amount,n.title)||this.state.phase==="ACTION_SELL")return}else if(n.effect==="collect_all"){let a=0;for(const l of this.state.players)if(l.id!==e.id&&!l.bankrupt&&!this.areTeammates(e,l)&&l.cash>=n.amount){const c=this.tokenManager.getTokenWorldPosition(l.id),d=this.tokenManager.getTokenWorldPosition(e.id);await this.cardEffects.playMoneyCardEffect({fromPos:c,toPos:d,denominations:[50],onFirstHit:()=>{l.cash-=n.amount,e.cash+=n.amount,a+=n.amount,this.spawnBadge(d,`+${n.amount}K`,"#3e8073")}})}if(r=`+${a}K`,o="gain",this.emit(),this.checkWinCondition())return}else if(n.effect==="free_upgrade"){const a=this.getPlayerOwnedTiles(e.id).filter(l=>l.level<3);if(a.length>0){const l=a[0],c=l.level+1;if(await this.performBuildHouseEffect(e,l.tile,c,0),r=`Nâng ${l.tile.name}`,o="gain",this.checkWinCondition())return}else if(r="+120K",o="gain",await this.grantBankMoney(e,120,"Không có nhà cần nâng cấp, nhận 120K thay thế!"))return}else if(n.effect==="goto_go"){if(await this.tokenManager.flyPlayerToTile(e.id,0),e.tileIndex=0,r="Về Xuất Phát +200K",o="gain",await this.grantBankMoney(e,200,"Bay về XUẤT PHÁT nhận +200K!"))return}else if(n.effect==="per_house"){const a=this.getPlayerOwnedTiles(e.id).length,l=Math.max(80,a*n.amount);if(r=`+${l}K`,o="gain",await this.grantBankMoney(e,l,`Nhận ${l}K thưởng trang trí!`))return}else if(n.effect==="advance"){await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t?"Cơ Hội Vàng":"Thẻ Cơ Hội",tileCategory:"Thẻ Sự Kiện",accentColor:t?"#dfa128":"#e5a63a",headline:n.title,description:n.desc,deltaText:`Tiến +${n.amount} ô`,deltaKind:"info"},e.isAI?fn:0),await this.movePlayerSteps(e,n.amount);return}await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:e.isAI,tileName:t?"Cơ Hội Vàng":"Thẻ Cơ Hội",tileCategory:"Thẻ Sự Kiện",accentColor:t?"#dfa128":"#e5a63a",headline:n.title,description:n.desc,deltaText:r,deltaKind:o},e.isAI?fn:0),this.finishStepAfterAction()}async performBuildHouseEffect(e,t,n,i){const r=this.tokenManager.getTokenWorldPosition(e.id),o=this.boardBuilder.getTileBuildingWorldPosition(t.index);i>0&&await this.cardEffects.playMoneyCardEffect({fromPos:r,toPos:o,denominations:Wi(i),onFirstHit:()=>{e.cash-=i,this.spawnBadge(r,`-${i}K`,"#b64738")}}),await this.cardEffects.playHouseCardEffect({tilePos:o,cardInfo:{name:t.name,streetName:t.streetName,streetColor:t.color,level:n,badge:Wt[n],footer:i>0?`Chi phí: ${i}K · Thuê: ${t.rents[n]}K`:"NÂNG CẤP MIỄN PHÍ!"},ownerPalette:e.palette,onMorphPeak:()=>{this.state.properties[t.index]={ownerId:e.id,level:n},this.boardBuilder.updateTileOwnership(t.index,e.palette,n,!0),Be.playHouseBuild(n),this.spawnBadge(o,`🏠 ${Wt[n]}!`,e.palette.hex)}})}async playBuyProperty(e=!0){if(this.state.busy||this.state.phase!=="ACTION_BUY")return;const t=this.getCurrentPlayer(),n=this.state.layout.tiles[t.tileIndex];if(!n||n.kind!=="property")return;const i=e?1:0,r=e?n.price+n.buildCost:n.price;t.cash<r||(this.state.tileEventPopup=null,this.state.busy=!0,this.emit(),await this.performBuildHouseEffect(t,n,i,r),this.addLog(`${t.name} đánh Quân Bài Nhà dựng ${Wt[i]} tại ${n.name} (${r}K).`,t.palette.hex),this.checkWinCondition()||(t.isAI&&await this.waitForEventPopupAck({playerName:t.name,playerColor:t.palette.hex,isAI:!0,tileName:n.name,tileCategory:"Mua Tài Sản",accentColor:t.palette.hex,imageUrl:this.getTileImageUrl(n,i),headline:`${t.name} đã mua ${n.name}!`,description:`Dựng ${Wt[i]} với chi phí ${r}K.`,deltaText:`-${r}K`,deltaKind:"loss"},_r),this.finishStepAfterAction()))}async playUpgradeProperty(){if(this.state.busy||this.state.phase!=="ACTION_UPGRADE")return;const e=this.getCurrentPlayer(),t=this.state.layout.tiles[e.tileIndex],n=this.state.properties[t.index];if(!n||n.ownerId!==e.id||n.level>=3||e.cash<t.buildCost)return;this.state.tileEventPopup=null,this.state.busy=!0,this.emit();const i=n.level+1;await this.performBuildHouseEffect(e,t,i,t.buildCost),this.addLog(`${e.name} nâng cấp ${t.name} lên ${Wt[i]}!`,e.palette.hex),this.checkWinCondition()||(e.isAI&&await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:!0,tileName:t.name,tileCategory:"Nâng Cấp Tài Sản",accentColor:e.palette.hex,imageUrl:this.getTileImageUrl(t,i),headline:`${e.name} nâng cấp ${t.name}!`,description:`Lên ${Wt[i]} · Tiền thuê mới ${t.rents[i]}K.`,deltaText:`-${t.buildCost}K`,deltaKind:"loss"},_r),this.finishStepAfterAction())}async playPayRentMoneyCards(){var l,c,d;if(this.state.busy||!["ACTION_PAY_RENT","ACTION_SELL"].includes(this.state.phase))return;const e=this.state.pendingDebt;if(!e)return;const t=this.getCurrentPlayer();if(t.cash<e.amount){this.state.phase="ACTION_SELL",this.state.busy=!1,this.setTileEventPopup({playerName:t.name,playerColor:t.palette.hex,isAI:t.isAI,tileName:((l=this.state.layout.tiles[e.tileIndex])==null?void 0:l.name)||"Thanh Toán Nợ",tileCategory:"Thiếu Tiền Mặt",accentColor:"#a5322f",headline:`Thiếu tiền trả ${e.amount}K!`,description:`${t.name} hiện có ${t.cash}K. Cần bán bớt tài sản hoặc tuyên bố phá sản.`,deltaText:`Cần ${e.amount}K`,deltaKind:"loss",canContinue:!1}),this.maybeTriggerAI();return}this.state.tileEventPopup=null,this.state.busy=!0,this.emit();const n=this.tokenManager.getTokenWorldPosition(t.id),i=e.creditorId!==null?this.state.players[e.creditorId]:null,r=i?this.tokenManager.getTokenWorldPosition(i.id):new R(0,.5,0);await this.cardEffects.playMoneyCardEffect({fromPos:n,toPos:r,denominations:Wi(e.amount),onFirstHit:()=>{t.cash-=e.amount,i&&(i.cash+=e.amount),this.spawnBadge(n,`-${e.amount}K`,"#b64738"),i&&this.spawnBadge(r,`+${e.amount}K`,i.palette.hex)}}),this.addLog(i?`${t.name} đánh Quân Bài Tiền trả ${e.amount}K cho ${i.name}.`:`${t.name} đã nộp đủ ${e.amount}K.`,(i==null?void 0:i.palette.hex)||"#594237");const o=this.state.layout.tiles[e.tileIndex];if(this.state.pendingDebt=null,this.checkWinCondition())return;if(e.afterPayBuyout&&i&&(o==null?void 0:o.kind)==="property"&&t.cash>=this.calculateBuyoutCost(e.tileIndex)){const h=this.calculateBuyoutCost(e.tileIndex);this.state.phase="ACTION_BUYOUT",this.state.busy=!1,this.setTileEventPopup({playerName:t.name,playerColor:t.palette.hex,isAI:t.isAI,tileName:o.name,tileCategory:"Cơ Hội Mua Lại",accentColor:"#e5a63a",imageUrl:this.getTileImageUrl(o,(c=this.state.properties[o.index])==null?void 0:c.level),headline:`Mua lại ${o.name} từ ${i.name}?`,description:`Bạn có thể mua lại quyền sở hữu với giá ${h}K để đổi sang viền màu của bạn.`,deltaText:`${h}K`,deltaKind:"info",canContinue:!1}),this.maybeTriggerAI();return}t.isAI&&i&&await this.waitForEventPopupAck({playerName:t.name,playerColor:t.palette.hex,isAI:!0,tileName:o.name,tileCategory:"Đã Trả Tiền Thuê",accentColor:i.palette.hex,imageUrl:this.getTileImageUrl(o,(d=this.state.properties[o.index])==null?void 0:d.level),headline:`${t.name} trả ${e.amount}K cho ${i.name}`,description:`Thanh toán tiền thuê khi ghé ${o.name}.`,deltaText:`-${e.amount}K`,deltaKind:"loss"},_r),this.finishStepAfterAction()}async playBuyoutProperty(){if(this.state.busy||this.state.phase!=="ACTION_BUYOUT")return;const e=this.getCurrentPlayer(),t=this.state.layout.tiles[e.tileIndex],n=this.state.properties[t.index];if(!n||n.ownerId===e.id||n.level>=3)return;const i=this.calculateBuyoutCost(t.index);if(e.cash<i)return;const r=this.state.players[n.ownerId];this.state.tileEventPopup=null,this.state.busy=!0,this.emit();const o=this.tokenManager.getTokenWorldPosition(e.id),a=this.tokenManager.getTokenWorldPosition(r.id),l=this.boardBuilder.getTileBuildingWorldPosition(t.index);await this.cardEffects.playMoneyCardEffect({fromPos:o,toPos:a,denominations:Wi(i),onFirstHit:()=>{e.cash-=i,r.cash+=i,this.spawnBadge(a,`+${i}K`,r.palette.hex)}}),await this.cardEffects.playHouseCardEffect({tilePos:l,cardInfo:{name:t.name,streetName:t.streetName,streetColor:t.color,level:n.level,badge:"MUA LẠI SỞ HỮU!",footer:`Đổi sang viền ${e.palette.name}`},ownerPalette:e.palette,onMorphPeak:()=>{this.state.properties[t.index]={ownerId:e.id,level:n.level},this.boardBuilder.updateTileOwnership(t.index,e.palette,n.level,!0),Be.playHouseBuild(n.level+1),this.spawnBadge(l,"Đổi chủ!",e.palette.hex)}}),this.addLog(`${e.name} mua lại ${t.name} từ ${r.name} với giá ${i}K!`,e.palette.hex),this.checkWinCondition()||(e.isAI&&await this.waitForEventPopupAck({playerName:e.name,playerColor:e.palette.hex,isAI:!0,tileName:t.name,tileCategory:"Mua Lại Sở Hữu",accentColor:e.palette.hex,imageUrl:this.getTileImageUrl(t,n.level),headline:`${e.name} mua lại ${t.name}!`,description:`Đổi chủ từ ${r.name} với giá ${i}K.`,deltaText:`-${i}K`,deltaKind:"loss"},_r),this.finishStepAfterAction())}async sellPropertyToRaiseFunds(e){if(this.state.busy||this.state.phase!=="ACTION_SELL")return;const t=this.getCurrentPlayer(),n=this.state.properties[e],i=this.state.layout.tiles[e];if(!n||n.ownerId!==t.id||!i)return;this.state.busy=!0,this.emit();const r=Math.round((i.price+n.level*i.buildCost)*.75),o=this.boardBuilder.getTileBuildingWorldPosition(e),a=this.tokenManager.getTokenWorldPosition(t.id);delete this.state.properties[e],this.boardBuilder.updateTileOwnership(e,null,0,!1),await this.cardEffects.playMoneyCardEffect({fromPos:o,toPos:a,denominations:Wi(r),onFirstHit:()=>{t.cash+=r,this.spawnBadge(a,`+${r}K`,"#3e8073")}}),this.addLog(`${t.name} bán lại ${i.name} thu về ${r}K.`,"#84654b"),this.state.busy=!1,this.emit(),this.state.pendingDebt&&t.cash>=this.state.pendingDebt.amount?await this.playPayRentMoneyCards():this.maybeTriggerAI()}declareBankruptcy(){if(this.state.busy||this.state.phase!=="ACTION_SELL")return;const e=this.getCurrentPlayer(),t=this.state.pendingDebt;if((t==null?void 0:t.creditorId)!==null&&(t==null?void 0:t.creditorId)!==void 0){const n=this.state.players[t.creditorId];n&&(n.cash+=Math.max(0,e.cash))}for(const n of this.getPlayerOwnedTiles(e.id))delete this.state.properties[n.tileIndex],this.boardBuilder.updateTileOwnership(n.tileIndex,null,0,!1);e.cash=0,e.bankrupt=!0,this.state.pendingDebt=null,this.state.tileEventPopup=null,this.state.busy=!1,this.tokenManager.markBankrupt(e.id),this.addLog(`💥 ${e.name} đã phá sản và rời khỏi cuộc chơi!`,"#a5322f"),this.checkWinCondition()||this.endTurn()}async pickTravelDestination(e){if(this.state.busy||this.state.phase!=="ACTION_TRAVEL")return;const t=this.getCurrentPlayer(),n=this.state.layout.tiles[e];if(!n||e===t.tileIndex)return;this.state.tileEventPopup=null,this.state.busy=!0,this.state.phase="MOVING",this.state.pendingTravel=!1,this.boardBuilder.setTravelSelectable(!1),this.emit();const i=e<t.tileIndex||e===0;if(await this.tokenManager.flyPlayerToTile(t.id,e),t.tileIndex=e,i){if(await this.grantBankMoney(t,200,"Bay qua XUẤT PHÁT nhận +200K!"))return;if(e===0){await this.waitForEventPopupAck({playerName:t.name,playerColor:t.palette.hex,isAI:t.isAI,tileName:"Ô Xuất Phát",tileCategory:"Bay Du Lịch",accentColor:"#3e8073",headline:"Bay thẳng về ô Xuất Phát!",description:`${t.name} hạ cánh tại ô Xuất Phát và nhận thưởng 200K.`,deltaText:"+200K",deltaKind:"gain"},t.isAI?fn:0),this.finishStepAfterAction();return}}this.addLog(`${t.name} bay du lịch tới ${n.name}!`,"#2575d6"),await this.resolveLandedTile(t)}skipTravel(){if(this.state.busy||this.state.phase!=="ACTION_TRAVEL")return;const e=this.getCurrentPlayer();this.state.tileEventPopup=null,this.state.pendingTravel=!1,this.boardBuilder.setTravelSelectable(!1),this.addLog(`${e.name} quyết định ở lại Trạm Du Lịch.`,"#2575d6"),this.finishStepAfterAction()}skipOptionalAction(){this.state.busy||["ACTION_BUY","ACTION_UPGRADE","ACTION_BUYOUT"].includes(this.state.phase)&&(this.state.tileEventPopup=null,this.finishStepAfterAction())}finishStepAfterAction(){if(this.state.phase==="GAME_OVER"||this.checkWinCondition())return;const e=this.getCurrentPlayer(),t=this.state.lastDice[0]===this.state.lastDice[1];if(e&&!e.bankrupt&&t&&this.state.doublesCount<3&&e.restTurns===0){this.state.phase="WAIT_ROLL",this.state.busy=!1,this.addLog(`🎲 ${e.name} được tung thêm 1 lượt nhờ tung ĐÔI!`,e.palette.hex),this.emit(),this.maybeTriggerAI();return}this.endTurn()}endTurn(){if(this.state.phase==="GAME_OVER"||this.checkWinCondition())return;this.boardBuilder.setTravelSelectable(!1),this.state.doublesCount=0,this.state.tileEventPopup=null;const e=this.state.players.filter(o=>!o.bankrupt);if(this.state.teamMode){if([...new Set(e.map(a=>a.teamId))].length<=1){this.checkWinCondition();return}}else if(e.length<=1){e.length===1&&this.declareWinner(e[0],"Đối thủ đều đã phá sản!");return}const t=this.state.players.length;let n=(this.state.currentPlayerIndex+1)%t,i=0;for(;this.state.players[n].bankrupt&&i<t;)n=(n+1)%t,i++;n<=this.state.currentPlayerIndex&&(this.state.turnNumber+=1),this.state.currentPlayerIndex=n,this.state.phase="WAIT_ROLL",this.state.busy=!1;const r=this.getCurrentPlayer();this.tokenManager.setActivePlayer(r.id),this.emit(),this.maybeTriggerAI()}checkWinCondition(){if(this.state.phase==="GAME_OVER")return!0;const e=this.state.players.filter(t=>!t.bankrupt);if(this.state.teamMode){const t=[...new Set(e.map(n=>n.teamId))];if(t.length===1){const n=t[0],i=e.find(r=>r.teamId===n)||e[0];return this.declareWinner(i,"Các đội đối thủ đều đã phá sản!",n),!0}if(t.length===0&&this.state.players.length>0)return this.declareWinner(this.state.players[0],"Ván chơi kết thúc!",this.state.players[0].teamId),!0;if(this.state.winTarget>0){const n=t.map(i=>({teamId:i,netWorth:this.getTeamNetWorth(i)})).filter(i=>i.netWorth>=this.state.winTarget).sort((i,r)=>r.netWorth-i.netWorth);if(n.length>0){const i=n[0],r=e.filter(o=>o.teamId===i.teamId).sort((o,a)=>this.getPlayerNetWorth(a)-this.getPlayerNetWorth(o))[0]||e[0];return this.declareWinner(r,`Tổng tài sản đội đạt ${i.netWorth}K (vượt mục tiêu ${this.state.winTarget}K)!`,i.teamId),!0}}return!1}if(e.length===1)return this.declareWinner(e[0],"Tất cả đối thủ đều đã phá sản!"),!0;if(e.length===0&&this.state.players.length>0)return this.declareWinner(this.state.players[0],"Ván chơi kết thúc!"),!0;if(this.state.winTarget>0){const t=e.map(n=>({player:n,netWorth:this.getPlayerNetWorth(n)})).filter(n=>n.netWorth>=this.state.winTarget).sort((n,i)=>i.netWorth-n.netWorth);if(t.length>0){const n=t[0];return this.declareWinner(n.player,`Đạt tổng tài sản ${n.netWorth}K (vượt mục tiêu ${this.state.winTarget}K)!`),!0}}return!1}declareWinner(e,t,n=null){this.aiTimer&&(clearTimeout(this.aiTimer),this.aiTimer=null),this.clearPopupTimer(),this.boardBuilder.setTravelSelectable(!1);const i=this.state.players.map(a=>({player:a,netWorth:this.getPlayerNetWorth(a),ownedCount:this.getPlayerOwnedTiles(a.id).length})).sort((a,l)=>l.netWorth-a.netWorth);let r=null,o=[];this.state.teamMode&&n!==null&&(o=[...new Set(this.state.players.map(l=>l.teamId))].map(l=>{const c=this.getTeamMembers(l),d=c.reduce((h,u)=>h+this.getPlayerOwnedTiles(u.id).length,0);return{team:this.getTeamDef(l),members:c,netWorth:this.getTeamNetWorth(l),cash:this.getTeamCash(l),ownedCount:d,eliminated:c.every(h=>h.bankrupt)}}).sort((l,c)=>c.netWorth-l.netWorth),r=o.find(l=>{var c;return((c=l.team)==null?void 0:c.id)===n})||o[0]||null),this.state.pendingDebt=null,this.state.pendingTravel=!1,this.state.tileEventPopup=null,this.state.winner={player:e,reason:t,netWorth:this.getPlayerNetWorth(e),rankings:i,winningTeam:r,teamRankings:o},this.state.phase="GAME_OVER",this.state.busy=!1;try{this.worldScene.setAutoRotate(!0)}catch(a){console.warn("[Endgame] setAutoRotate warning:",a)}try{Be.playFanfare()}catch(a){console.warn("[Endgame] playFanfare warning:",a)}r!=null&&r.team?this.addLog(`🏆 ${r.team.name} (${r.team.shortName}) CHIẾN THẮNG! ${t}`,r.team.hex):this.addLog(`🏆 ${e.name} CHIẾN THẮNG! ${t}`,e.palette.hex),this.emit()}dispatchPlayerAction(e,t={}){var n;if(!((n=this.state.online)!=null&&n.active))return this.executeAction(e,t);!this.isLocalHumanTurn()||!this.network||(this.state.online.pendingAction=!0,this.emit(),this.network.sendAction(e,t,this.state.online.mySlot))}async executeAction(e,t={}){if(this.state.phase!=="GAME_OVER")switch(e){case"roll-dice":await this.rollDice();break;case"leave-rest":await this.payToLeaveRest();break;case"buy-house-1":await this.playBuyProperty(!0);break;case"buy-land":await this.playBuyProperty(!1);break;case"upgrade-house":await this.playUpgradeProperty();break;case"pay-rent":await this.playPayRentMoneyCards();break;case"buyout-house":await this.playBuyoutProperty();break;case"skip-action":this.skipOptionalAction();break;case"declare-bankrupt":this.declareBankruptcy();break;case"sell-prop":await this.sellPropertyToRaiseFunds(Number(t.tileIndex));break;case"travel-select-go":await this.pickTravelDestination(Number(t.tileIndex));break;case"skip-travel":this.skipTravel();break}}enqueueRemoteAction(e){var t;!this.state.started||!((t=this.state.online)!=null&&t.active)||(this.remoteQueue.push(e),this.popupResolver&&this.clearPopupTimer(),this.drainRemoteQueue())}async drainRemoteQueue(){var t,n;if(this.drainingQueue)return;this.drainingQueue=!0;const e=this.matchGen;try{for(;this.remoteQueue.length>0&&this.matchGen===e&&this.state.phase!=="GAME_OVER";){if(this.popupResolver&&this.clearPopupTimer(),this.state.busy){await this.sleep(30);continue}const i=this.remoteQueue.shift();(t=this.state.online)!=null&&t.active&&(this.state.online.pendingAction=!1);const r=this.getCurrentPlayer();r&&Number.isInteger(i.slot)&&i.slot!==r.id||await this.executeAction(i.action,i.payload||{})}}catch(i){console.error("[GameEngine] Online queue error:",i)}finally{this.drainingQueue=!1,this.matchGen===e&&((n=this.state.online)!=null&&n.active)&&(this.state.online.pendingAction=!1,this.emit())}}handleRemotePlayerLeft({slot:e,playerName:t,newHostSlot:n}){var r;if(!this.state.started||!((r=this.state.online)!=null&&r.active))return;const i=this.state.players[e];i&&(i.isAI=!0),Number.isInteger(n)&&(this.state.online.hostSlot=n),this.addLog(`🌐 ${t||(i==null?void 0:i.name)||"Người chơi"} đã rời phòng — AI sẽ tiếp tục chơi thay!`,"#84654b"),this.emit(),this.maybeTriggerAI()}selectTileForInspect(e){if(this.state.phase!=="GAME_OVER"){if(this.state.phase==="ACTION_TRAVEL"&&this.isLocalHumanTurn()){this.dispatchPlayerAction("travel-select-go",{tileIndex:e});return}this.state.selectedTileIndex=e===this.state.selectedTileIndex?null:e,this.emit()}}maybeTriggerAI(){var n;this.aiTimer&&(clearTimeout(this.aiTimer),this.aiTimer=null);const e=this.getCurrentPlayer();if(!this.state.started||!e||!e.isAI||e.bankrupt||this.state.phase==="GAME_OVER"||(n=this.state.online)!=null&&n.active&&this.state.online.mySlot!==this.state.online.hostSlot)return;const t=this.matchGen;this.aiTimer=setTimeout(()=>{this.matchGen===t&&this.state.phase!=="GAME_OVER"&&this.runAIStep()},550)}chooseAISingleAction(e){if(this.state.phase==="WAIT_ROLL")return e.restTurns>0&&e.cash>=200?{action:"leave-rest",payload:{}}:{action:"roll-dice",payload:{}};if(this.state.phase==="ACTION_BUY"){const t=this.state.layout.tiles[e.tileIndex];return e.cash>=t.price+t.buildCost+180?{action:"buy-house-1",payload:{}}:e.cash>=t.price+60?{action:"buy-land",payload:{}}:{action:"skip-action",payload:{}}}if(this.state.phase==="ACTION_UPGRADE"){const t=this.state.layout.tiles[e.tileIndex];return e.cash>=t.buildCost+120?{action:"upgrade-house",payload:{}}:{action:"skip-action",payload:{}}}if(this.state.phase==="ACTION_PAY_RENT")return{action:"pay-rent",payload:{}};if(this.state.phase==="ACTION_BUYOUT"){const t=this.state.layout.tiles[e.tileIndex],n=this.calculateBuyoutCost(t.index);return e.cash>=n+320?{action:"buyout-house",payload:{}}:{action:"skip-action",payload:{}}}if(this.state.phase==="ACTION_TRAVEL"){const t=this.state.layout.tiles.filter(i=>i.index!==e.tileIndex&&i.kind==="property"&&(!this.state.properties[i.index]||this.state.properties[i.index].ownerId===e.id&&this.state.properties[i.index].level<3));return{action:"travel-select-go",payload:{tileIndex:(t.length?t[Math.floor(this.rand()*t.length)]:this.state.layout.tiles[0]).index}}}if(this.state.phase==="ACTION_SELL"){const t=this.getPlayerOwnedTiles(e.id);return t.length>0?{action:"sell-prop",payload:{tileIndex:t[0].tileIndex}}:{action:"declare-bankrupt",payload:{}}}return null}async runAIStep(){var t;const e=this.getCurrentPlayer();if(!(!e||!e.isAI||this.state.busy||this.state.phase==="GAME_OVER")){if((t=this.state.online)!=null&&t.active){if(this.state.online.mySlot!==this.state.online.hostSlot||!this.network)return;const n=this.chooseAISingleAction(e);n&&this.network.sendAction(n.action,n.payload,e.id);return}try{if(this.state.phase==="WAIT_ROLL")e.restTurns>0&&e.cash>=200&&await this.payToLeaveRest(),await this.rollDice();else{const n=this.chooseAISingleAction(e);n&&await this.executeAction(n.action,n.payload)}}catch(n){console.error("[GameEngine] AI step error:",n),this.state.busy=!1,this.checkWinCondition()||this.endTurn()}}}sleep(e){return new Promise(t=>setTimeout(t,e))}}class fv{constructor({hudRoot:e,modalRoot:t,floatingLayer:n,engine:i,worldScene:r,network:o=null}){this.hudRoot=e,this.modalRoot=t,this.floatingLayer=n,this.engine=i,this.worldScene=r,this.network=o,this.showLobby=!0,this.showGuide=!1,this.muted=!1,this.lobbyTab="local",this.onlineUi={status:"idle",playerName:"Người chơi",joinCode:"",room:null,error:"",copied:!1},this.hoverTooltipEl=document.createElement("div"),this.hoverTooltipEl.className="hover-tooltip",this.hoverTooltipEl.hidden=!0,this.floatingLayer.appendChild(this.hoverTooltipEl);const a=xo(4);this.lobbyConfig={playerCount:4,streetCount:4,manualStreetOverride:!1,teamMode:!1,startingCash:1500,winTarget:4500,players:Array.from({length:6},(l,c)=>({name:c===0?"Bạn (Chủ Quán)":n_[c],isAI:c!==0,teamId:a[c]??c%2}))},this.lastState=null,window.addEventListener("keydown",l=>{var c,d,h;["INPUT","TEXTAREA","SELECT"].includes((c=document.activeElement)==null?void 0:c.tagName)||(l.key===" "||l.key==="Enter")&&((h=(d=this.lastState)==null?void 0:d.tileEventPopup)!=null&&h.canContinue)&&(l.preventDefault(),Be.playClick(),this.engine.dismissTileEventPopup())})}updateHoverTooltip(e,t,n){var h,u,p,g,_,m;if(!this.hoverTooltipEl)return;if(e==null||!((h=this.lastState)!=null&&h.started)){this.hoverTooltipEl.hidden=!0;return}const i=(p=(u=this.lastState.layout)==null?void 0:u.tiles)==null?void 0:p[e];if(!i){this.hoverTooltipEl.hidden=!0;return}const r=(g=this.lastState.properties)==null?void 0:g[e],o=r?(_=this.lastState.players)==null?void 0:_[r.ownerId]:null,a=this.lastState.phase==="ACTION_TRAVEL"&&this.engine.isLocalHumanTurn()&&e!==((m=this.lastState.currentPlayer)==null?void 0:m.tileIndex);let l=i.subtitle||"";if(i.kind==="property")if(o){const f=this.lastState.teamMode&&this.lastState.currentPlayer&&o.id!==this.lastState.currentPlayer.id&&o.teamId===this.lastState.currentPlayer.teamId,v=this.lastState.teamMode?this.engine.getTeamDef(o.teamId):null;l=f?`Đồng đội ${o.name} (${(v==null?void 0:v.shortName)||""}) · Miễn thuê`:`Chủ: ${o.name}${v?` (${v.shortName})`:""} · Thuê ${this.engine.calculateRent(e)}K`}else l=`Giá đất ${i.price}K · Xây ${i.buildCost}K`;this.hoverTooltipEl.innerHTML=`
      <div class="ht-title" style="border-left-color:${i.color||"#3e8073"};">${this.escape(i.name)}</div>
      <div class="ht-sub">${this.escape(l)}${a?" · <b>Bấm để bay tới!</b>":""}</div>
    `,this.hoverTooltipEl.hidden=!1;const c=Math.min(window.innerWidth-220,Math.max(12,t+16)),d=Math.max(60,n-54);this.hoverTooltipEl.style.left=`${c}px`,this.hoverTooltipEl.style.top=`${d}px`}spawnFloatingBadge(e,t,n){const i=this.worldScene.projectToScreen(e),r=document.createElement("div");r.className="float-badge",r.style.left=`${i.x}px`,r.style.top=`${i.y}px`,r.style.setProperty("--badge-color",n),r.textContent=t,this.floatingLayer.appendChild(r),setTimeout(()=>r.remove(),1600)}async autoJoinRoomFromUrl(e){const t=String(e||"").trim().toUpperCase();if(!(!t||!this.network)){this.lobbyTab="room",this.onlineUi.joinCode=t,this.onlineUi.error="",this.renderModal(this.lastState);try{await this.network.connect(),this.network.joinRoom(t,this.onlineUi.playerName)}catch{this.onlineUi.error="Không thể kết nối máy chủ phòng chơi online.",this.showLobby&&this.renderModal(this.lastState)}}}handleNetworkEvent(e){var t,n,i,r,o;if(!(!e||typeof e.type!="string"))switch(e.type){case"waiting_random":this.lobbyTab="random",this.onlineUi.status="searching",this.onlineUi.error="",this.showLobby&&this.renderModal(this.lastState);break;case"room_state":this.lobbyTab="room",this.onlineUi.status="in_room",this.onlineUi.room=e.room,this.onlineUi.error="",!((t=this.lastState)!=null&&t.started)&&((i=(n=e.room)==null?void 0:n.settings)!=null&&i.streetCount)&&this.engine.previewBoard(e.room.settings.streetCount),this.showLobby&&this.renderModal(this.lastState);break;case"room_error":this.onlineUi.error=e.message||"Lỗi phòng chơi online.",this.showLobby&&this.renderModal(this.lastState);break;case"left_room":this.onlineUi.status="idle",this.onlineUi.room=null,this.onlineUi.error="",this.showLobby&&this.renderModal(this.lastState);break;case"match_start":this.onlineUi.status="idle",this.onlineUi.room=null,this.onlineUi.error="",this.showLobby=!1,this.showGuide=!1,this.engine.startMatch({...e.config,seed:e.seed,online:{active:!0,roomId:e.roomId,mode:e.mode,mySlot:e.yourSlot,hostSlot:e.hostSlot}});break;case"disconnected":this.onlineUi.status="idle",this.onlineUi.room=null,(o=(r=this.lastState)==null?void 0:r.online)!=null&&o.active&&this.lastState.phase!=="GAME_OVER"?(this.engine.addLog("⚠️ Mất kết nối máy chủ WebSocket.","#a5322f"),this.renderHUD(this.lastState)):this.showLobby&&(this.onlineUi.error="Mất kết nối máy chủ online.",this.renderModal(this.lastState));break}}render(e){this.lastState=e,this.renderHUD(e),this.renderModal(e)}renderHUD(e){var h,u,p,g;if(!e.started){this.hudRoot.innerHTML="";return}const t=e.currentPlayer,n=this.engine.isLocalHumanTurn(),i=e.players.map(_=>{const m=t&&_.id===t.id&&e.phase!=="GAME_OVER",f=Object.values(e.properties).filter(x=>x.ownerId===_.id).length,v=e.teamMode?this.engine.getTeamDef(_.teamId):null;return`
          <div class="player-pill ${m?"is-active":""} ${_.bankrupt?"is-bankrupt":""}"
               style="border-left-color: ${_.palette.hex}; --player-color: ${_.palette.hex};">
            <div class="player-swatch" style="background: ${_.palette.hex};">${_.isAI?"🤖":"👤"}</div>
            <div class="player-meta">
              <div class="player-name">
                ${m?"👑 ":""}${this.escape(_.name)}
                ${v?`<span class="team-tag" style="background:${v.hex};">${this.escape(v.shortName)}</span>`:""}
                ${_.restTurns>0?"<span>☕</span>":""}
              </div>
              <div class="player-stats">
                💵 ${_.cash}K · <span class="player-props-count">🏠 ${f}</span>
              </div>
            </div>
          </div>
        `}).join("");let r="";e.teamMode&&(r=`<div class="team-scorebar">${[...new Set(e.players.map(f=>f.teamId))].sort((f,v)=>f-v).map(f=>{const v=this.engine.getTeamDef(f),y=this.engine.getTeamMembers(f).every(w=>w.bankrupt),E=this.engine.getTeamNetWorth(f);return`<span class="team-score-chip ${y?"is-bankrupt":""}" style="--team-color:${(v==null?void 0:v.hex)||"#3e8073"};"><span class="team-score-dot"></span>${this.escape((v==null?void 0:v.shortName)||`Đội ${f+1}`)}: <b>${E}K</b></span>`}).join("")}</div>`);const o=e.logs.slice(0,12).map(_=>`<div class="log-item" style="border-left-color:${_.color};">${this.escape(_.text)}</div>`).join(""),a=this.renderTileInspector(e),l=this.renderTileEventPopup(e),c=this.renderTurnBanner(e,t,n),d=this.renderCardDock(e,t,n);this.hudRoot.innerHTML=`
      <div class="hud-top">
        <div class="hud-roster-wrap">
          <div class="player-roster">${i}</div>
          ${r}
        </div>
        <div class="hud-tools">
          ${(h=e.online)!=null&&h.active?`<span class="tool-chip online-room-pill">🌐 Phòng ${this.escape(e.online.roomId||"")}</span>
                 <button class="k-button tool-chip" data-action="leave-online-match" title="Rời phòng online">🚪 Rời</button>`:""}
          ${typeof location<"u"&&location.pathname.includes("/co-ty-phu-3d")?'<a class="k-button tool-chip" href="../" style="text-decoration:none;">🏠 Sảnh Game</a>':""}
          <button class="k-button tool-chip" data-action="reset-cam" title="Đưa góc nhìn về trung tâm (R)">🎯 Góc Nhìn</button>
          <button class="k-button tool-chip" data-action="toggle-mute">${this.muted?"🔇 Tắt Tiếng":"🔊 Âm Thanh"}</button>
          <button class="k-button tool-chip" data-action="open-guide">📖 Hướng Dẫn</button>
          ${(u=e.online)!=null&&u.active?"":'<button class="k-button tool-chip" data-action="open-lobby">🔄 Ván Mới</button>'}
        </div>
      </div>

      ${l}

      <div class="hud-middle">
        <div class="k-panel log-card">
          <div class="log-header">
            <span>📜 Nhật Ký (${e.streetCount} Phố · ${((g=(p=e.layout)==null?void 0:p.tiles)==null?void 0:g.length)||0} Ô)</span>
            <span>Lượt ${e.turnNumber}</span>
          </div>
          <div class="log-list">${o}</div>
        </div>
        <div class="hud-right-col">
          ${a}
        </div>
      </div>

      <div class="hud-bottom">
        ${c}
        ${d}
      </div>
    `,this.bindHudEvents()}renderTileEventPopup(e){const t=e.tileEventPopup;if(!t||e.phase==="GAME_OVER")return"";const n=t.deltaKind==="gain"?"is-gain":t.deltaKind==="loss"?"is-loss":t.deltaKind==="info"?"is-info":"is-neutral",i=t.autoCloseMs||0;return`
      <div class="tile-event-popup-wrap" role="status" aria-live="polite">
        <div class="tile-event-popup" style="--evt-accent:${t.accentColor||"#3e8073"};--evt-player:${t.playerColor||"#3e8073"};">
          <div class="tile-event-head">
            <span class="tile-event-player">
              <span class="tile-event-dot"></span>
              ${this.escape(t.playerName)}
            </span>
            <span class="tile-event-category">${this.escape(t.tileCategory||"")}</span>
          </div>
          <div class="tile-event-body">
            ${t.imageUrl?`<div class="tile-event-thumb"><img src="${this.escape(t.imageUrl)}" alt="${this.escape(t.tileName)}" /></div>`:""}
            <div class="tile-event-main">
              <div class="tile-event-tile">${this.escape(t.tileName)}</div>
              <div class="tile-event-headline">${this.escape(t.headline)}</div>
              <div class="tile-event-desc">${this.escape(t.description)}</div>
            </div>
            ${t.deltaText?`<div class="tile-event-delta ${n}">${this.escape(t.deltaText)}</div>`:""}
          </div>
          ${t.canContinue?`<div class="tile-event-foot">
                   ${i===0?'<span class="tile-event-hint">Nhấn Space / Enter hoặc bấm nút để tiếp tục</span>':'<span class="tile-event-hint">Tự đóng sau giây lát...</span>'}
                   <button class="k-button k-button-teal tool-chip" data-action="dismiss-event">${i>0?"Tiếp tục ngay":"Tiếp tục"}</button>
                 </div>`:""}
          ${i>0?`<div class="tile-event-progress"><div class="tile-event-progress-bar" style="animation-duration:${i}ms;"></div></div>`:""}
        </div>
      </div>
    `}renderTileInspector(e){var a;if(e.selectedTileIndex===null)return"<div></div>";const t=(a=e.layout)==null?void 0:a.tiles[e.selectedTileIndex];if(!t)return"<div></div>";const n=e.properties[t.index],i=n?e.players[n.ownerId]:null,r=n?this.engine.calculateRent(t.index):0,o=this.engine.getTileImageUrl(t,(n==null?void 0:n.level)??0);return`
      <div class="k-panel tile-inspector">
        <div class="tile-inspector-banner" style="background:${t.color||"#3e8073"};">
          ${this.escape(t.streetName||t.kind.toUpperCase())}
        </div>
        ${o?`<div class="tile-inspector-thumb"><img src="${this.escape(o)}" alt="${this.escape(t.name)}" /></div>`:""}
        <div style="font-weight:900;font-size:15px;margin-bottom:4px;">${this.escape(t.name)}</div>
        ${t.kind==="property"?`
          <div style="font-size:12px;line-height:1.45;color:var(--ui-muted);font-weight:700;">
            ${t.streetStyleLabel&&!t.buildingType?`<div style="color:var(--ui-ink);margin-bottom:2px;">🏛️ ${this.escape(t.streetStyleLabel)}</div>`:""}
            <div>Giá đất: <b>${t.price}K</b> · Xây: <b>${t.buildCost}K/cấp</b></div>
            <div>Thuê (Đất / 1T / 2T / VIP):<br/><b>${t.rents.join("K / ")}K</b></div>
            ${i?(()=>{const l=e.teamMode?this.engine.getTeamDef(i.teamId):null,c=e.teamMode&&e.currentPlayer&&i.id!==e.currentPlayer.id&&i.teamId===e.currentPlayer.teamId;return`<div style="margin-top:6px;padding:5px 8px;border-radius:8px;background:${i.palette.badgeBg};border:2px solid ${i.palette.hex};color:var(--ui-ink-strong);">
                      Chủ sở hữu: <b>${this.escape(i.name)}</b>${l?` <span class="team-tag" style="background:${l.hex};">${this.escape(l.shortName)}</span>`:""}<br/>
                      Cấp: <b>${Wt[n.level]}</b> · ${c?'<b style="color:var(--ui-teal-dark);">Miễn thuê (Đồng đội)</b>':`Thuê: <b>${r}K</b>`}
                    </div>`})():'<div style="margin-top:6px;color:var(--ui-teal-dark);">Chưa có chủ sở hữu</div>'}
          </div>
        `:`<div style="font-size:12px;font-weight:700;color:var(--ui-muted);">${this.escape(t.subtitle||"")}</div>`}
        <button class="k-button tool-chip" style="width:100%;margin-top:8px;" data-action="close-inspector">Đóng</button>
      </div>
    `}renderTurnBanner(e,t,n){var o;if(!t||e.phase==="GAME_OVER")return"";let i="",r="";if((o=e.online)!=null&&o.active&&e.online.pendingAction)i="⏳ Đang đồng bộ nước đi...";else if(e.busy)i=`${this.escape(t.name)} đang thực hiện nước đi...`;else if(!n)i=t.isAI?`🤖 Lượt của ${this.escape(t.name)}...`:`🌐 Đang chờ lượt của ${this.escape(t.name)}...`;else if(e.phase==="WAIT_ROLL")i=t.restTurns>0?"☕ Bạn đang ở Trạm Nghỉ! Tung đôi để ra hoặc trả 50K.":`🎲 Lượt của ${this.escape(t.name)} — Tung xúc xắc!`,r=`
        <button class="k-button k-button-primary" data-action="roll-dice">🎲 TUNG XÚC XẮC</button>
        ${t.restTurns>0&&t.cash>=50?'<button class="k-button k-button-gold" data-action="leave-rest">💵 Trả 50K Rời Trạm</button>':""}
      `;else if(e.phase==="ACTION_BUY"){const a=e.layout.tiles[t.tileIndex];i=`🏠 Ô "${this.escape(a.name)}" chưa có chủ! Hãy đánh Quân Bài Nhà bên dưới hoặc bấm nút:`,r=`
        ${t.cash>=a.price+a.buildCost?`<button class="k-button k-button-teal" data-action="buy-house-1">🏠 Xây Nhà 1T (${a.price+a.buildCost}K)</button>`:""}
        ${t.cash>=a.price?`<button class="k-button k-button-gold" data-action="buy-land">📜 Mua Đất (${a.price}K)</button>`:""}
        <button class="k-button" data-action="skip-action">Bỏ Qua</button>
      `}else if(e.phase==="ACTION_UPGRADE"){const a=e.layout.tiles[t.tileIndex],l=e.properties[a.index],c=Wt[((l==null?void 0:l.level)||0)+1];i=`🔨 Đất của bạn! Nâng cấp ${this.escape(a.name)} lên ${c} (${a.buildCost}K)?`,r=`
        ${t.cash>=a.buildCost?`<button class="k-button k-button-teal" data-action="upgrade-house">🏗️ Đánh Bài Xây Nhà (${a.buildCost}K)</button>`:""}
        <button class="k-button" data-action="skip-action">Bỏ Qua</button>
      `}else if(e.phase==="ACTION_PAY_RENT"){const a=e.pendingDebt,l=(a==null?void 0:a.creditorId)!==null?e.players[a.creditorId]:null;i=`💸 Trả tiền thuê ${(a==null?void 0:a.amount)||0}K${l?` cho ${this.escape(l.name)}`:""}! Bấm Quân Bài Tiền bên dưới:`,r=`
        <button class="k-button k-button-primary" data-action="pay-rent">💵 Đánh Bài Tiền (${(a==null?void 0:a.amount)||0}K)</button>
      `}else if(e.phase==="ACTION_BUYOUT"){const a=e.layout.tiles[t.tileIndex],l=this.engine.calculateBuyoutCost(a.index);i=`🤝 Có thể Mua Lại "${this.escape(a.name)}" với giá ${l}K (đổi sang viền màu của bạn)!`,r=`
        <button class="k-button k-button-gold" data-action="buyout-house">🏠 Mua Lại (${l}K)</button>
        <button class="k-button" data-action="skip-action">Không Mua</button>
      `}else if(e.phase==="ACTION_TRAVEL"){const a=e.layout.tiles.filter(l=>l.index!==t.tileIndex).map(l=>{const c=e.properties[l.index],d=l.kind==="property"?c?`Thuê ${this.engine.calculateRent(l.index)}K`:`${l.price}K`:l.subtitle||l.kind;return`<option value="${l.index}">${this.escape(l.name)} (${this.escape(d)})</option>`}).join("");i="✈️ Chọn ô phát sáng xanh trên bàn cờ hoặc chọn nhanh:",r=`
        <select class="travel-select" data-travel-select aria-label="Chọn ô bay tới">${a}</select>
        <button class="k-button k-button-teal" data-action="travel-select-go">✈️ Bay Tới Ô Này</button>
        <button class="k-button" data-action="skip-travel">Ở Lại</button>
      `}else if(e.phase==="ACTION_SELL"){const a=e.pendingDebt;i=`⚠️ Thiếu tiền trả ${(a==null?void 0:a.amount)||0}K! Hãy click Sổ Đỏ nhà đang có để bán, hoặc tuyên bố phá sản.`,r=`
        <button class="k-button k-button-primary" data-action="declare-bankrupt">💥 Tuyên Bố Phá Sản</button>
      `}return`
      <div class="turn-banner" style="border-color:${t.palette.hex};">
        <span class="turn-prompt">${i}</span>
        ${r}
      </div>
    `}renderCardDock(e,t,n){var f;if(!t||e.phase==="GAME_OVER")return"";const i=(f=e.online)!=null&&f.active&&e.players[e.online.mySlot]||t,r=n&&i.id===t.id,o=e.layout.tiles[t.tileIndex],a=e.properties[t.tileIndex],l=this.engine.getPlayerOwnedTiles(i.id),{counts:c}=r_(i.cash),d=[];if(r&&!e.busy&&(o==null?void 0:o.kind)==="property"){if(e.phase==="ACTION_BUY")t.cash>=o.price+o.buildCost&&d.push(`
            <div class="game-card is-playable" style="--card-border:${t.palette.hex};" data-action="buy-house-1">
              <div class="card-ribbon" style="background:${o.color};">${this.escape(o.streetShort)}</div>
              <div class="card-icon">🏠</div>
              <div class="card-title">Xây Nhà 1T<br/>${this.escape(o.name)}</div>
              <div class="card-cost">${o.price+o.buildCost}K</div>
            </div>
          `),t.cash>=o.price&&d.push(`
            <div class="game-card is-playable" style="--card-border:${t.palette.hex};" data-action="buy-land">
              <div class="card-ribbon" style="background:${o.color};">${this.escape(o.streetShort)}</div>
              <div class="card-icon">📜</div>
              <div class="card-title">Mua Đất<br/>${this.escape(o.name)}</div>
              <div class="card-cost">${o.price}K</div>
            </div>
          `);else if(e.phase==="ACTION_UPGRADE"&&t.cash>=o.buildCost){const v=((a==null?void 0:a.level)||0)+1;d.push(`
          <div class="game-card is-playable" style="--card-border:${t.palette.hex};" data-action="upgrade-house">
            <div class="card-ribbon" style="background:${o.color};">${this.escape(o.streetShort)}</div>
            <div class="card-icon">${v===3?"🏰":"🏘️"}</div>
            <div class="card-title">Nâng ${Wt[v]}</div>
            <div class="card-cost">${o.buildCost}K</div>
          </div>
        `)}else if(e.phase==="ACTION_BUYOUT"){const v=this.engine.calculateBuyoutCost(o.index);d.push(`
          <div class="game-card is-playable" style="--card-border:${t.palette.hex};" data-action="buyout-house">
            <div class="card-ribbon" style="background:${t.palette.hex};">MUA LẠI CHỦ</div>
            <div class="card-icon">🔑</div>
            <div class="card-title">${this.escape(o.name)}</div>
            <div class="card-cost">${v}K</div>
          </div>
        `)}}const h=d.length>0?3:4,u=l.slice(0,h).map(v=>{const x=r&&!e.busy&&e.phase==="ACTION_SELL";return`
          <div class="game-card is-owned-mini ${x?"is-sellable":""}"
               style="--card-border:${i.palette.hex};"
               data-action="${x?"sell-prop":"inspect-tile"}"
               data-tile="${v.tileIndex}">
            <div class="card-ribbon" style="background:${v.tile.color};">${this.escape(v.tile.name)}</div>
            <div class="card-icon">${v.level===0?"📜":v.level===3?"🏰":"🏠"}</div>
            <div class="card-title">${Wt[v.level]}</div>
            <div class="card-cost">${x?"Bán lấy tiền":`Thuê ${this.engine.calculateRent(v.tileIndex)}K`}</div>
          </div>
        `}).join(""),p=l.length>h?`<div style="font-size:12px;font-weight:900;color:var(--ui-muted);padding:0 4px;">+${l.length-h} nhà</div>`:"",g=r&&!e.busy&&(e.phase==="ACTION_PAY_RENT"||e.phase==="WAIT_ROLL"&&t.restTurns>0&&t.cash>=50),_=e.phase==="ACTION_PAY_RENT"?"pay-rent":e.phase==="WAIT_ROLL"&&t.restTurns>0?"leave-rest":"",m=ga.map(v=>{var E;const x=c[v.value]||0,y=g&&(x>0||t.cash>=(((E=e.pendingDebt)==null?void 0:E.amount)||50));return`
        <div class="money-card ${y?"is-playable":""}"
             style="--note-color:${v.color};--note-bg:${v.light};opacity:${x>0?1:.48};"
             ${y?`data-action="${_}"`:""}>
          <span class="money-count">×${x}</span>
          <div class="money-denom">${v.label}</div>
          <div class="money-label">${v.name}</div>
        </div>
      `}).join("");return`
      <div class="card-dock">
        <div class="card-group">
          <div class="card-group-title">🏠 Quân Bài Nhà & Sổ Đỏ (${this.escape(i.name)})</div>
          <div class="card-row">
            ${d.join("")}
            ${u||(d.length===0?'<div class="card-empty-hint">Chưa có nhà — đi vào ô đất trống để xây!</div>':"")}
            ${p}
          </div>
        </div>
        <div class="card-group">
          <div class="card-group-title">💵 Quân Bài Tiền (Tổng: ${i.cash}K)</div>
          <div class="card-row">${m}</div>
        </div>
      </div>
    `}renderModal(e){var t,n,i;if(this.showLobby){this.modalRoot.innerHTML=this.buildLobbyModalHtml(),this.bindLobbyEvents();return}if(this.showGuide){this.modalRoot.innerHTML=this.buildGuideModalHtml(),(t=this.modalRoot.querySelector('[data-action="close-guide"]'))==null||t.addEventListener("click",()=>{Be.playClick(),this.showGuide=!1,this.renderModal(this.lastState)});return}if(e.phase==="GAME_OVER"&&e.winner){const{player:r,reason:o,netWorth:a,rankings:l=[],winningTeam:c=null,teamRankings:d=[]}=e.winner,h=d.length?`<div class="endgame-rankings" style="margin-bottom:10px;">${d.map((m,f)=>{var x,y,E,w,C;const v=m.members.map(P=>P.name).join(" · ");return`
                <div class="endgame-rank-row endgame-team-row ${((x=c==null?void 0:c.team)==null?void 0:x.id)===((y=m.team)==null?void 0:y.id)?"is-winner":""} ${m.eliminated?"is-bankrupt":""}"
                     style="border-left-color:${((E=m.team)==null?void 0:E.hex)||"#3e8073"};">
                  <span class="endgame-rank-num">#${f+1}</span>
                  <span class="endgame-rank-name"><b>${this.escape(((w=m.team)==null?void 0:w.name)||"")} (${this.escape(((C=m.team)==null?void 0:C.shortName)||"")})</b><br/><small style="color:var(--ui-muted);font-weight:700;">${this.escape(v)}</small></span>
                  <span class="endgame-rank-stat">${m.ownedCount} nhà · <b>${m.netWorth}K</b></span>
                </div>
              `}).join("")}</div>`:"",u=l.map((m,f)=>{const v=e.teamMode?this.engine.getTeamDef(m.player.teamId):null;return`
          <div class="endgame-rank-row ${!c&&m.player.id===r.id?"is-winner":""} ${m.player.bankrupt?"is-bankrupt":""}"
               style="border-left-color:${m.player.palette.hex};">
            <span class="endgame-rank-num">#${f+1}</span>
            <span class="endgame-rank-name">${this.escape(m.player.name)}${v?` <span class="team-tag" style="background:${v.hex};">${this.escape(v.shortName)}</span>`:""}${m.player.bankrupt?" (Phá sản)":""}</span>
            <span class="endgame-rank-stat">${m.ownedCount} nhà · <b>${m.netWorth}K</b></span>
          </div>
        `}).join(""),p=((n=c==null?void 0:c.team)==null?void 0:n.hex)||r.palette.hex,g=c!=null&&c.team?`${this.escape(c.team.name.toUpperCase())} (${this.escape(c.team.shortName)}) CHIẾN THẮNG!`:`${this.escape(r.name)} CHIẾN THẮNG!`,_=c?`Tổng tài sản đội: ${c.netWorth}K · Tiền mặt đội: ${c.cash}K`:`Tổng tài sản: ${a}K · Tiền mặt: ${r.cash}K`;this.modalRoot.innerHTML=`
        <div class="modal-backdrop">
          <div class="lobby-window endgame-window" style="text-align:center;max-width:540px;">
            <div style="font-size:58px;line-height:1.1;">🏆</div>
            <h2 class="lobby-title" style="color:${p};margin-top:6px;">
              ${g}
            </h2>
            <p style="font-weight:800;color:var(--ui-muted);margin:10px 0 14px;">${this.escape(o)}</p>
            <div class="lobby-section" style="font-weight:900;font-size:16px;color:var(--ui-teal-dark);margin-bottom:12px;">
              ${_}
            </div>
            ${h}
            ${u?`<div class="endgame-rankings">${u}</div>`:""}
            <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;">
              <button class="k-button k-button-primary" data-action="winner-new-game">🎲 Chơi Ván Mới</button>
            </div>
          </div>
        </div>
      `,(i=this.modalRoot.querySelector('[data-action="winner-new-game"]'))==null||i.addEventListener("click",()=>{Be.playClick(),this.showLobby=!0,this.renderModal(this.lastState)});return}this.modalRoot.innerHTML=""}buildRandomTabHtml(){const e=this.onlineUi.status==="searching";return`
      <div class="lobby-section online-card">
        <span class="section-label">🌐 Ghép Cặp Online Ngẫu Nhiên (1v1 · 4 Phố)</span>
        <p style="font-size:13px;font-weight:700;color:var(--ui-muted);margin:0 0 10px;">
          Hệ thống sẽ tự ghép bạn với 1 người chơi trực tuyến khác trên bàn cờ 4 phố (1500K khởi đầu).
        </p>
        <div class="online-form-row">
          <input class="online-input" type="text" maxlength="20" placeholder="Tên của bạn..." value="${this.escape(this.onlineUi.playerName)}" data-online-name />
          ${e?'<button class="k-button" data-action="online-cancel-random">✕ Hủy Tìm</button>':'<button class="k-button k-button-primary" data-action="online-find-random">🔍 Tìm Đối Thủ Ngẫu Nhiên</button>'}
        </div>
        ${e?'<div class="online-status-banner">⏳ Đang tìm đối thủ ngẫu nhiên trực tuyến... Vui lòng giữ màn hình này mở.</div>':""}
        ${this.onlineUi.error?`<div class="lobby-team-warn">${this.escape(this.onlineUi.error)}</div>`:""}
      </div>
    `}buildRoomTabHtml(){const e=this.onlineUi.room;if(!e)return`
        <div class="lobby-section online-card">
          <span class="section-label">🔗 Tạo Phòng Mới Hoặc Nhập Mã Phòng (2–6 Người)</span>
          <div style="margin-bottom:10px;">
            <input class="online-input" type="text" maxlength="20" placeholder="Tên hiển thị của bạn..." value="${this.escape(this.onlineUi.playerName)}" data-online-name />
          </div>
          <div class="online-room-actions">
            <div class="online-subbox">
              <div style="font-weight:900;font-size:14px;margin-bottom:4px;">🏠 Làm Chủ Phòng</div>
              <div style="font-size:12px;font-weight:700;color:var(--ui-muted);margin-bottom:8px;">Tạo mã phòng 6 ký tự & link mời bạn bè, có thể chọn 4–6 phố hoặc chia đội.</div>
              <button class="k-button k-button-teal" data-action="online-create-room">➕ Tạo Phòng Mới</button>
            </div>
            <div class="online-subbox">
              <div style="font-weight:900;font-size:14px;margin-bottom:4px;">🚪 Vào Phòng Bằng Mã</div>
              <div style="font-size:12px;font-weight:700;color:var(--ui-muted);margin-bottom:8px;">Nhập mã phòng từ bạn bè hoặc mở trực tiếp link mời.</div>
              <div class="online-form-row">
                <input class="online-input online-code-input" type="text" maxlength="8" placeholder="MÃ PHÒNG..." value="${this.escape(this.onlineUi.joinCode)}" data-online-join-code />
                <button class="k-button k-button-primary" data-action="online-join-room">Vào</button>
              </div>
            </div>
          </div>
          ${this.onlineUi.error?`<div class="lobby-team-warn">${this.escape(this.onlineUi.error)}</div>`:""}
        </div>
      `;const t=e.yourSlot===e.hostSlot,n=e.settings,i=typeof location<"u"?`${location.origin}${location.pathname}?room=${e.roomId}`:`?room=${e.roomId}`,r=[{v:!1,label:"👤 Đấu Đơn"},{v:!0,label:"🤝 Chia Đội"}].map(_=>`<button class="choice-pill ${n.teamMode===_.v?"is-selected":""}" data-online-mode="${_.v?"team":"solo"}" ${t?"":"disabled"}>${_.label}</button>`).join(""),o=[2,3,4,5,6].map(_=>`<button class="choice-pill ${n.playerCount===_?"is-selected":""}" data-online-players="${_}" ${t&&_>=e.connectedCount?"":"disabled"}>${_} Người</button>`).join(""),a=[4,5,6].map(_=>`<button class="choice-pill ${n.streetCount===_?"is-selected":""}" data-online-streets="${_}" ${t?"":"disabled"}>${_} Phố</button>`).join(""),l=[1200,1500,2e3].map(_=>`<button class="choice-pill ${n.startingCash===_?"is-selected":""}" data-online-cash="${_}" ${t?"":"disabled"}>${_}K</button>`).join(""),d=(n.teamMode?[{v:6e3,label:"Nhanh (6000K)"},{v:8500,label:"Chuẩn (8500K)"},{v:0,label:"Loại Hết"}]:[{v:3500,label:"Nhanh (3500K)"},{v:4500,label:"Chuẩn (4500K)"},{v:0,label:"Loại Hết"}]).map(_=>`<button class="choice-pill ${n.winTarget===_.v?"is-selected":""}" data-online-goal="${_.v}" ${t?"":"disabled"}>${_.label}</button>`).join(""),h=e.slots.map(_=>{const m=Is[_.slot%Is.length],f=$i[_.teamId]||$i[0],v=n.teamMode&&(t||_.isYou);return`
          <div class="player-config-row" style="--slot-color:${m.hex};">
            <div class="player-swatch" style="background:${m.hex};width:22px;height:22px;font-size:10px;">${_.slot+1}</div>
            <div style="flex:1;min-width:0;font-weight:800;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              ${this.escape(_.name)}${_.isYou?" <b>(Bạn)</b>":""}${_.isHost?" 👑":""}
            </div>
            ${n.teamMode?`<button class="team-toggle-btn" style="background:${f.hex};" data-online-cycle-team="${_.slot}" ${v?"":"disabled"}>${this.escape(f.shortName)}</button>`:""}
            <span class="ai-toggle ${_.connected?"is-human":""}">
              ${_.connected?"🟢 Online":"🤖 AI (Trống)"}
            </span>
          </div>
        `}).join(""),u=new Set(e.slots.map(_=>_.teamId)).size,p=n.teamMode&&u<2,g=e.connectedCount<2;return`
      <div class="lobby-section online-invite-box">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <div>
            <span style="font-size:12px;font-weight:800;color:var(--ui-muted);">MÃ PHÒNG:</span>
            <span class="online-code-badge">${this.escape(e.roomId)}</span>
          </div>
          <button class="k-button tool-chip" data-action="online-leave-room">🚪 Rời Phòng</button>
        </div>
        <div class="online-form-row">
          <input class="online-input" type="text" readonly value="${this.escape(i)}" data-invite-link />
          <button class="k-button k-button-teal tool-chip" data-action="online-copy-link">${this.onlineUi.copied?"✅ Đã chép":"📋 Sao chép Link"}</button>
        </div>
      </div>

      <div class="lobby-section">
        <span class="section-label">Cài Đặt Bàn Cờ ${t?"(Chủ phòng chỉnh)":"(Đang xem từ chủ phòng)"}</span>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div class="pill-group">${r}</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;margin-bottom:8px;">
          <div class="pill-group">${o}</div>
          <div class="pill-group">${a}</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;">
          <div class="pill-group">${l}</div>
          <div class="pill-group">${d}</div>
        </div>
      </div>

      <div class="lobby-section">
        <span class="section-label">Người Chơi Trong Phòng (${e.connectedCount}/${n.playerCount} người thật — chỗ trống AI sẽ thế)</span>
        <div class="players-grid">${h}</div>
        ${p?'<div class="lobby-team-warn">⚠️ Cần chia ít nhất 2 đội khác nhau để bắt đầu!</div>':""}
        ${g?'<div class="lobby-team-warn">⏳ Đang chờ ít nhất 1 người bạn vào phòng qua mã hoặc link mời...</div>':""}
        ${this.onlineUi.error?`<div class="lobby-team-warn">${this.escape(this.onlineUi.error)}</div>`:""}
      </div>

      <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:10px;">
        <button class="k-button" data-action="lobby-guide">📖 Hướng Dẫn</button>
        ${t?`<button class="k-button k-button-primary" style="font-size:15px;padding:10px 22px;" data-action="online-start-match" ${g||p?"disabled":""}>🎲 BẮT ĐẦU VÁN ONLINE</button>`:'<span class="k-button" style="cursor:default;opacity:0.85;">⏳ Chờ chủ phòng bắt đầu...</span>'}
      </div>
    `}buildLobbyModalHtml(){var m;const e=this.lobbyConfig,t=[{v:!1,label:"👤 Đấu Đơn"},{v:!0,label:"🤝 Chia Đội (2–3 người/đội)"}].map(f=>`<button class="choice-pill ${e.teamMode===f.v?"is-selected":""}" data-game-mode="${f.v?"team":"solo"}">${f.label}</button>`).join(""),n=[2,3,4,5,6].map(f=>`<button class="choice-pill ${e.playerCount===f?"is-selected":""}" data-player-count="${f}">${f} Người</button>`).join(""),i=[4,5,6].map(f=>`<button class="choice-pill ${e.streetCount===f?"is-selected":""}" data-street-count="${f}">${f} Phố (${f===4?"Vuông":f===5?"Ngũ Giác":"Lục Giác"})</button>`).join(""),r=gh.slice(0,e.streetCount).map(f=>`<span class="street-chip" style="background:${f.color};">${this.escape(f.name)}</span>`).join(""),o=e.players.slice(0,e.playerCount),a=new Set(o.map(f=>f.teamId)).size,l=e.teamMode&&a<2,c=o.map((f,v)=>{const x=Is[v],y=$i[f.teamId]||$i[0];return`
        <div class="player-config-row" style="--slot-color:${x.hex};">
          <div class="player-swatch" style="background:${x.hex};width:24px;height:24px;font-size:11px;">${v+1}</div>
          <input type="text" maxlength="18" value="${this.escape(f.name)}" data-player-name="${v}" />
          ${e.teamMode?`<button class="team-toggle-btn" style="background:${y.hex};" data-cycle-team="${v}" title="Bấm để đổi đội">${this.escape(y.shortName)}</button>`:""}
          <button class="ai-toggle ${f.isAI?"":"is-human"}" data-toggle-ai="${v}">
            ${f.isAI?"🤖 AI":"👤 Người"}
          </button>
        </div>
      `}).join(""),d=[1200,1500,2e3].map(f=>`<button class="choice-pill ${e.startingCash===f?"is-selected":""}" data-start-cash="${f}">${f}K</button>`).join(""),u=(e.teamMode?[{v:6e3,label:"Nhanh (6000K)"},{v:8500,label:"Chuẩn (8500K)"},{v:0,label:"Đấu Loại Hết"}]:[{v:3500,label:"Nhanh (3500K)"},{v:4500,label:"Chuẩn (4500K)"},{v:0,label:"Đấu Loại Hết"}]).map(f=>`<button class="choice-pill ${e.winTarget===f.v?"is-selected":""}" data-win-target="${f.v}">${f.label}</button>`).join(""),p=[{id:"local",label:"🖥️ Chơi Local / AI"},{id:"random",label:"🌐 Ghép Ngẫu Nhiên"},{id:"room",label:"🔗 Mời Bạn (Mã Phòng)"}].map(f=>`<button class="lobby-tab ${this.lobbyTab===f.id?"is-active":""}" data-lobby-tab="${f.id}">${f.label}</button>`).join(""),g=`
      <div class="lobby-section">
        <span class="section-label">1. Chế Độ Chơi, Số Người (2–6) & Số Phố (4–6)</span>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <div class="pill-group">${t}</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;">
          <div class="pill-group">${n}</div>
          <div class="pill-group">${i}</div>
        </div>
        <div class="street-preview-pills">${r}</div>
      </div>

      <div class="lobby-section">
        <span class="section-label">2. Danh Sách Người Chơi${e.teamMode?" & Chia Đội (Bấm nút Đội A/B/C để đổi đội — đồng đội không trừ tiền nhau)":" & Màu Viền Sở Hữu Nhà"}</span>
        <div class="players-grid">${c}</div>
        ${l?'<div class="lobby-team-warn">⚠️ Cần chia ít nhất 2 đội khác nhau để bắt đầu ván đấu đội!</div>':""}
      </div>

      <div class="lobby-section" style="display:flex;flex-wrap:wrap;gap:16px;justify-content:space-between;">
        <div>
          <span class="section-label">Vốn Khởi Đầu</span>
          <div class="pill-group">${d}</div>
        </div>
        <div>
          <span class="section-label">${e.teamMode?"Mục Tiêu Tài Sản Đội":"Mục Tiêu Chiến Thắng"}</span>
          <div class="pill-group">${u}</div>
        </div>
      </div>

      <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:14px;">
        <button class="k-button" data-action="lobby-guide">📖 Hướng Dẫn</button>
        <button class="k-button k-button-primary" style="font-size:16px;padding:10px 26px;" data-action="start-match" ${l?"disabled":""}>
          🎲 BẮT ĐẦU VÁN CHƠI
        </button>
      </div>
    `,_=this.lobbyTab==="random"?this.buildRandomTabHtml():this.lobbyTab==="room"?this.buildRoomTabHtml():g;return`
      <div class="modal-backdrop">
        <div class="lobby-window">
          <div class="lobby-header">
            <div>
              <div class="lobby-title">🏘️ CỜ TỶ PHÚ 3D · PHỐ THỊ HẠNH PHÚC</div>
              <div class="lobby-sub">Xây dựng khu phố thịnh vượng · Đầu tư công trình · Chinh phục bàn cờ</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              ${typeof location<"u"&&location.pathname.includes("/co-ty-phu-3d")?'<a class="k-button tool-chip" href="../" style="text-decoration:none;">🏠 Sảnh Game</a>':""}
              ${(m=this.lastState)!=null&&m.started?'<button class="k-button tool-chip" data-action="resume-match">✕ Quay lại</button>':""}
            </div>
          </div>

          <div class="lobby-tabs">${p}</div>
          ${_}
        </div>
      </div>
    `}buildGuideModalHtml(){return`
      <div class="modal-backdrop">
        <div class="lobby-window" style="max-width:580px;">
          <div class="lobby-header">
            <div class="lobby-title">📖 CẨM NANG CỜ TỶ PHÚ 3D</div>
            <button class="k-button tool-chip" data-action="close-guide">Đóng</button>
          </div>
          <div class="lobby-section" style="line-height:1.6;font-size:14px;font-weight:700;">
            <p>• <b>2–6 Người Chơi ↔ 4–6 Phố:</b> Bàn cờ tự động tạo hình Vuông (4 Phố), Ngũ Giác (5 Phố) hoặc Lục Giác (6 Phố) với các khu phố và công trình đặc trưng.</p>
            <p>• <b>Tung Xúc Xắc:</b> Tung 2 viên xúc xắc vào khay trung tâm. Tung được Đôi sẽ được đi thêm lượt!</p>
            <p>• <b>Quân Bài Nhà & Quân Bài Tiền:</b> Khi mua đất, xây nhà, nâng cấp hay trả tiền thuê, bấm vào các <b>Quân Bài</b> ở thanh dưới để xây dựng công trình hoặc thanh toán tiền.</p>
            <p>• <b>Viền Màu Sở Hữu Rõ Ràng:</b> Nhà của ai sẽ có <b>khung viền, cột cờ và dấu hiệu đúng màu</b> của người đó. Mua lại nhà đối thủ sẽ lập tức đổi màu sở hữu!</p>
            <p>• <b>Chế Độ Chia Đội (2–3 người/đội):</b> Đồng đội chung 1 đội khi ghé đất của nhau sẽ được <b>miễn tiền thuê</b>, không bị trừ tiền thẻ thu quỹ và cùng gộp sở hữu cả khu phố để nhân đôi tiền thuê với đội địch.</p>
            <p>• <b>Điều Khiển Góc Nhìn:</b> Kéo <b>Chuột Trái / Chuột Phải</b> (hoặc Q/E) để xoay góc nhìn tự do, nhấn giữ <b>Chuột Giữa</b> (hoặc Shift + Chuột Trái) để di chuyển (Pan), <b>Cuộn Chuột Giữa</b> hoặc nút <b>+/−</b> để Zoom In/Out, phím <b>R</b> đặt lại góc nhìn.</p>
          </div>
        </div>
      </div>
    `}bindHudEvents(){this.hudRoot.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("click",()=>{var n,i,r;Be.playClick();const t=e.dataset.action;if(t==="reset-cam")this.worldScene.resetCamera(((i=(n=this.lastState)==null?void 0:n.layout)==null?void 0:i.circumradius)||18);else if(t==="zoom-in")this.worldScene.zoomIn();else if(t==="zoom-out")this.worldScene.zoomOut();else if(t==="travel-select-go"){const o=this.hudRoot.querySelector("[data-travel-select]");o&&this.engine.dispatchPlayerAction("travel-select-go",{tileIndex:Number(o.value)})}else t==="skip-travel"?this.engine.dispatchPlayerAction("skip-travel"):t==="toggle-mute"?(this.muted=Be.toggleMute(),this.renderHUD(this.lastState)):t==="open-guide"?(this.showGuide=!0,this.renderModal(this.lastState)):t==="open-lobby"?(this.showLobby=!0,this.renderModal(this.lastState)):t==="leave-online-match"?((r=this.network)==null||r.leaveRoom(),this.onlineUi.status="idle",this.onlineUi.room=null,this.onlineUi.error="",this.engine.state.started=!1,this.engine.state.online.active=!1,this.engine.previewBoard(this.lobbyConfig.streetCount),this.showLobby=!0,this.render(this.engine.getSnapshot())):t==="close-inspector"?this.engine.selectTileForInspect(this.lastState.selectedTileIndex):t==="roll-dice"?this.engine.dispatchPlayerAction("roll-dice"):t==="leave-rest"?this.engine.dispatchPlayerAction("leave-rest"):t==="buy-house-1"?this.engine.dispatchPlayerAction("buy-house-1"):t==="buy-land"?this.engine.dispatchPlayerAction("buy-land"):t==="upgrade-house"?this.engine.dispatchPlayerAction("upgrade-house"):t==="pay-rent"?this.engine.dispatchPlayerAction("pay-rent"):t==="buyout-house"?this.engine.dispatchPlayerAction("buyout-house"):t==="skip-action"?this.engine.dispatchPlayerAction("skip-action"):t==="declare-bankrupt"?this.engine.dispatchPlayerAction("declare-bankrupt"):t==="sell-prop"?this.engine.dispatchPlayerAction("sell-prop",{tileIndex:Number(e.dataset.tile)}):t==="inspect-tile"?this.engine.selectTileForInspect(Number(e.dataset.tile)):t==="dismiss-event"&&this.engine.dismissTileEventPopup()})})}bindLobbyEvents(){var e,t,n,i,r,o,a,l,c,d,h;this.modalRoot.querySelectorAll("[data-lobby-tab]").forEach(u=>{u.addEventListener("click",()=>{var g;Be.playClick();const p=u.dataset.lobbyTab;this.onlineUi.status==="searching"&&p!=="random"&&((g=this.network)==null||g.cancelRandom(),this.onlineUi.status="idle"),this.lobbyTab=p,this.onlineUi.error="",this.renderModal(this.lastState)})}),this.modalRoot.querySelectorAll("[data-online-name]").forEach(u=>{u.addEventListener("input",()=>{this.onlineUi.playerName=u.value})}),(e=this.modalRoot.querySelector("[data-online-join-code]"))==null||e.addEventListener("input",u=>{this.onlineUi.joinCode=u.target.value.toUpperCase()}),(t=this.modalRoot.querySelector('[data-action="online-find-random"]'))==null||t.addEventListener("click",async()=>{Be.playClick(),this.onlineUi.error="";try{await this.network.connect(),this.network.findRandom(this.onlineUi.playerName)}catch{this.onlineUi.error="Không thể kết nối máy chủ WebSocket (/ws/monopoly).",this.renderModal(this.lastState)}}),(n=this.modalRoot.querySelector('[data-action="online-cancel-random"]'))==null||n.addEventListener("click",()=>{var u;Be.playClick(),(u=this.network)==null||u.cancelRandom(),this.onlineUi.status="idle",this.renderModal(this.lastState)}),(i=this.modalRoot.querySelector('[data-action="online-create-room"]'))==null||i.addEventListener("click",async()=>{Be.playClick(),this.onlineUi.error="";try{await this.network.connect(),this.network.createRoom(this.onlineUi.playerName,{playerCount:this.lobbyConfig.playerCount,streetCount:this.lobbyConfig.streetCount,startingCash:this.lobbyConfig.startingCash,winTarget:this.lobbyConfig.winTarget,teamMode:this.lobbyConfig.teamMode})}catch{this.onlineUi.error="Không thể kết nối máy chủ WebSocket (/ws/monopoly).",this.renderModal(this.lastState)}}),(r=this.modalRoot.querySelector('[data-action="online-join-room"]'))==null||r.addEventListener("click",async()=>{Be.playClick();const u=this.onlineUi.joinCode.trim().toUpperCase();if(!u){this.onlineUi.error="Vui lòng nhập mã phòng.",this.renderModal(this.lastState);return}this.onlineUi.error="";try{await this.network.connect(),this.network.joinRoom(u,this.onlineUi.playerName)}catch{this.onlineUi.error="Không thể kết nối máy chủ WebSocket (/ws/monopoly).",this.renderModal(this.lastState)}}),(o=this.modalRoot.querySelector('[data-action="online-leave-room"]'))==null||o.addEventListener("click",()=>{var u;Be.playClick(),(u=this.network)==null||u.leaveRoom(),this.onlineUi.room=null,this.onlineUi.status="idle",this.renderModal(this.lastState)}),(a=this.modalRoot.querySelector('[data-action="online-copy-link"]'))==null||a.addEventListener("click",()=>{Be.playClick();const u=this.modalRoot.querySelector("[data-invite-link]");u&&navigator.clipboard&&navigator.clipboard.writeText(u.value).then(()=>{this.onlineUi.copied=!0,this.renderModal(this.lastState),setTimeout(()=>{this.onlineUi.copied=!1,this.showLobby&&this.lobbyTab==="room"&&this.onlineUi.room&&this.renderModal(this.lastState)},1500)})}),this.modalRoot.querySelectorAll("[data-online-mode]").forEach(u=>{u.addEventListener("click",()=>{var m,f;Be.playClick();const p=u.dataset.onlineMode==="team",g=((f=(m=this.onlineUi.room)==null?void 0:m.settings)==null?void 0:f.winTarget)??4500,_=p?g>0&&g<6e3?8500:g:g>=6e3?4500:g;this.network.updateRoom({settings:{teamMode:p,winTarget:_}})})}),this.modalRoot.querySelectorAll("[data-online-players]").forEach(u=>{u.addEventListener("click",()=>{Be.playClick(),this.network.updateRoom({settings:{playerCount:Number(u.dataset.onlinePlayers)}})})}),this.modalRoot.querySelectorAll("[data-online-streets]").forEach(u=>{u.addEventListener("click",()=>{Be.playClick(),this.network.updateRoom({settings:{streetCount:Number(u.dataset.onlineStreets)}})})}),this.modalRoot.querySelectorAll("[data-online-cash]").forEach(u=>{u.addEventListener("click",()=>{Be.playClick(),this.network.updateRoom({settings:{startingCash:Number(u.dataset.onlineCash)}})})}),this.modalRoot.querySelectorAll("[data-online-goal]").forEach(u=>{u.addEventListener("click",()=>{Be.playClick(),this.network.updateRoom({settings:{winTarget:Number(u.dataset.onlineGoal)}})})}),this.modalRoot.querySelectorAll("[data-online-cycle-team]").forEach(u=>{u.addEventListener("click",()=>{Be.playClick(),this.network.updateRoom({cycleTeamSlot:Number(u.dataset.onlineCycleTeam)})})}),(l=this.modalRoot.querySelector('[data-action="online-start-match"]'))==null||l.addEventListener("click",()=>{Be.playClick(),this.network.startOnlineMatch()}),this.modalRoot.querySelectorAll("[data-game-mode]").forEach(u=>{u.addEventListener("click",()=>{Be.playClick();const p=u.dataset.gameMode==="team";this.lobbyConfig.teamMode=p,p?(xo(this.lobbyConfig.playerCount).forEach((_,m)=>{this.lobbyConfig.players[m].teamId=_}),this.lobbyConfig.winTarget>0&&this.lobbyConfig.winTarget<6e3&&(this.lobbyConfig.winTarget=8500)):this.lobbyConfig.winTarget>=6e3&&(this.lobbyConfig.winTarget=4500),this.renderModal(this.lastState)})}),this.modalRoot.querySelectorAll("[data-player-count]").forEach(u=>{u.addEventListener("click",()=>{var g;Be.playClick();const p=Number(u.dataset.playerCount);this.lobbyConfig.playerCount=p,this.lobbyConfig.teamMode&&xo(p).forEach((m,f)=>{this.lobbyConfig.players[f].teamId=m}),this.lobbyConfig.manualStreetOverride||(this.lobbyConfig.streetCount=s_(p),(g=this.lastState)!=null&&g.started||this.engine.previewBoard(this.lobbyConfig.streetCount)),this.renderModal(this.lastState)})}),this.modalRoot.querySelectorAll("[data-cycle-team]").forEach(u=>{u.addEventListener("click",()=>{Be.playClick();const p=Number(u.dataset.cycleTeam),g=this.lobbyConfig.playerCount<=2?2:$i.length;this.lobbyConfig.players[p].teamId=((this.lobbyConfig.players[p].teamId??0)+1)%g,this.renderModal(this.lastState)})}),this.modalRoot.querySelectorAll("[data-street-count]").forEach(u=>{u.addEventListener("click",()=>{var g;Be.playClick();const p=Number(u.dataset.streetCount);this.lobbyConfig.streetCount=p,this.lobbyConfig.manualStreetOverride=!0,(g=this.lastState)!=null&&g.started||this.engine.previewBoard(p),this.renderModal(this.lastState)})}),this.modalRoot.querySelectorAll("[data-player-name]").forEach(u=>{u.addEventListener("input",()=>{const p=Number(u.dataset.playerName);this.lobbyConfig.players[p].name=u.value})}),this.modalRoot.querySelectorAll("[data-toggle-ai]").forEach(u=>{u.addEventListener("click",()=>{Be.playClick();const p=Number(u.dataset.toggleAi);this.lobbyConfig.players[p].isAI=!this.lobbyConfig.players[p].isAI,this.renderModal(this.lastState)})}),this.modalRoot.querySelectorAll("[data-start-cash]").forEach(u=>{u.addEventListener("click",()=>{Be.playClick(),this.lobbyConfig.startingCash=Number(u.dataset.startCash),this.renderModal(this.lastState)})}),this.modalRoot.querySelectorAll("[data-win-target]").forEach(u=>{u.addEventListener("click",()=>{Be.playClick(),this.lobbyConfig.winTarget=Number(u.dataset.winTarget),this.renderModal(this.lastState)})}),(c=this.modalRoot.querySelector('[data-action="resume-match"]'))==null||c.addEventListener("click",()=>{Be.playClick(),this.showLobby=!1,this.renderModal(this.lastState)}),(d=this.modalRoot.querySelector('[data-action="lobby-guide"]'))==null||d.addEventListener("click",()=>{Be.playClick(),this.showLobby=!1,this.showGuide=!0,this.renderModal(this.lastState)}),(h=this.modalRoot.querySelector('[data-action="start-match"]'))==null||h.addEventListener("click",()=>{Be.playClick(),this.showLobby=!1,this.showGuide=!1;const u=this.lobbyConfig.players.slice(0,this.lobbyConfig.playerCount);this.lobbyConfig.teamMode&&new Set(u.map(p=>p.teamId)).size<2||this.engine.startMatch({playersConfig:u,streetCount:this.lobbyConfig.streetCount,startingCash:this.lobbyConfig.startingCash,winTarget:this.lobbyConfig.winTarget,teamMode:this.lobbyConfig.teamMode})})}escape(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}}class pv{constructor(e){this.onEvent=e,this.ws=null,this.connected=!1}connect(){return new Promise((e,t)=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN){e();return}if(this.ws&&this.ws.readyState===WebSocket.CONNECTING){const i=this.ws.onopen;this.ws.onopen=()=>{i&&i(),e()};return}const n=location.protocol==="https:"?"wss:":"ws:";this.ws=new WebSocket(`${n}//${location.host}/ws/monopoly`),this.ws.onopen=()=>{this.connected=!0,e()},this.ws.onerror=i=>{this.connected=!1,t(i)},this.ws.onclose=()=>{this.connected=!1,this.ws=null,this.onEvent&&this.onEvent({type:"disconnected"})},this.ws.onmessage=i=>{try{const r=JSON.parse(i.data);this.onEvent&&this.onEvent(r)}catch{}}})}send(e){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify(e))}findRandom(e){this.send({type:"find_random",name:e})}cancelRandom(){this.send({type:"cancel_random"})}createRoom(e,t){this.send({type:"create_room",name:e,settings:t})}joinRoom(e,t){this.send({type:"join_room",roomId:e,name:t})}updateRoom(e){this.send({type:"update_room",...e})}startOnlineMatch(){this.send({type:"start_online_match"})}sendAction(e,t={},n=void 0){this.send({type:"game_action",action:e,payload:t,slot:n})}leaveRoom(){this.send({type:"leave_room"})}disconnect(){if(this.ws){try{this.ws.close()}catch{}this.ws=null}this.connected=!1}}const xh=document.getElementById("canvas-root"),mv=document.getElementById("floating-layer"),gv=document.getElementById("hud-root"),_v=document.getElementById("modal-root"),Kn=new t_(xh),Fs=new iv(Kn.scene),Mh=new rv(Kn.scene,Fs),bh=new lv(Kn.scene),Sh=new cv(Kn.scene,Kn);let yn=null;const Gn=new uv({worldScene:Kn,boardBuilder:Fs,tokenManager:Mh,dice3D:bh,cardEffects:Sh,onStateChange:s=>{yn&&yn.render(s)},onFloatingBadge:(s,e,t)=>{yn&&yn.spawnFloatingBadge(s,e,t)}}),Th=new pv(s=>{if(s.type==="game_action"){Gn.enqueueRemoteAction(s);return}s.type==="player_left"&&Gn.handleRemotePlayerLeft(s),yn&&yn.handleNetworkEvent(s)});Gn.setNetwork(Th);yn=new fv({hudRoot:gv,modalRoot:_v,floatingLayer:mv,engine:Gn,worldScene:Kn,network:Th});Kn.setTileInteraction({getMeshes:()=>Fs.getInteractiveMeshes(),onClick:s=>{Gn.selectTileForInspect(s)},onHover:(s,e,t)=>{Fs.setHoveredTile(s),xh.style.cursor=s!==null?"pointer":"grab",yn&&yn.updateHoverTooltip(s,e,t)}});Kn.registerUpdater((s,e)=>{Fs.update(s,e),Mh.update(s,e),bh.update(s),Sh.update(s)});yn.render(Gn.getSnapshot());const Ac=typeof location<"u"?new URLSearchParams(location.search).get("room"):null;Ac&&yn.autoJoinRoomFromUrl(Ac);pn.preloadAll().then(()=>{Gn.state.started||Gn.previewBoard(Gn.state.streetCount)});
