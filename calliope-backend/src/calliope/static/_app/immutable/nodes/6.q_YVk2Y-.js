var Pf=Object.defineProperty;var Md=s=>{throw TypeError(s)};var Lf=(s,e,t)=>e in s?Pf(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var pt=(s,e,t)=>Lf(s,typeof e!="symbol"?e+"":e,t),If=(s,e,t)=>e.has(s)||Md("Cannot "+t);var yt=(s,e,t)=>(If(s,e,"read from private field"),t?t.call(s):e.get(s)),sn=(s,e,t)=>e.has(s)?Md("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(s):e.set(s,t);import"../chunks/Bzak7iHL.js";import{o as pu}from"../chunks/Djo951BV.js";import{a9 as St,M as w,T as dt,ai as Gr,ad as Ms,p as bs,d as I,r as C,t as Ye,a as Be,b as ys,f as Ln,s as Y,e as ie,ah as Ae,ag as Ot,c as et,g as mu,J as xn,z as Po,aH as Df,bt as Nf}from"../chunks/DnIEPVKQ.js";import{s as Uf,a as Sr}from"../chunks/1zy7EtER.js";import{t as q,l as Zr,i as zt}from"../chunks/9psm6Aij.js";import{s as ct,r as In,e as qt,a as Zt,l as er,m as tr,i as gu,C as Gn,b as Of,u as Ff}from"../chunks/BR7sKHec.js";import{s as zn,f as Ho,t as kf}from"../chunks/D3yIxwz1.js";import{p as bd}from"../chunks/B70rpq1W.js";import{A as Bf}from"../chunks/CC5d3u9B.js";import{b as yd,A as zf,a as Gf,c as Hf}from"../chunks/KblkHKL9.js";import{c as Yl,a as $n,w as Vf}from"../chunks/CZcV0iDi.js";import{a as Wf}from"../chunks/DtLaW-9l.js";import{t as It,b as _u,I as Er}from"../chunks/BGMv916v.js";import{r as Xf}from"../chunks/CQ4lFL3x.js";import{p as gs,b as Lo}from"../chunks/BcPA2sqs.js";import{I as Yf}from"../chunks/DF_7o72q.js";import{c as Ha}from"../chunks/JNJwSn97.js";import{c as qf}from"../chunks/Unth-SvB.js";const Kf=.8,zc=[[-1.25,-.2],[1.45,-.2],[-2.2,-1.6],[.6,-1.6],[2.3,-1.6],[-2.2,1.2],[-.35,1.2],[2.3,1.2]],Zf=zc.length,_s=["#22d3ee","#fb7185","#f5b942","#a78bfa","#34d399","#fb923c"];function jf(s){for(const[e,t]of zc)if(!s.some(({position:i})=>Array.isArray(i)&&i.length===3&&i.every(Number.isFinite)&&Math.hypot(i[0]-e,i[2]-t)<Kf))return[e,0,t];return null}function Jf(s,e,t){var a;if(s.length>=Zf)return null;const n=jf(s);if(!n)return null;const i=new Set(s.map(o=>{var l;return(l=o.label)==null?void 0:l.split(" ").at(-1)})),r=zc.findIndex((o,l)=>!i.has(String.fromCharCode(65+l)));return{id:`actor-${((a=crypto.randomUUID)==null?void 0:a.call(crypto))??Date.now().toString(36)}`,label:`${e} ${String.fromCharCode(65+r)}`,color:_s[r%_s.length],position:n,rotationY:t,rotation:[0,t,0],height:1.72,posePreset:"idle"}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gc="187",nr={ROTATE:0,DOLLY:1,PAN:2},js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qf=0,Sd=1,$f=2,jr=1,ep=2,Hr=3,is=0,On=1,Kn=2,ir=0,Jr=1,Ed=2,Td=3,wd=4,tp=5,Zs=100,np=101,ip=102,sp=103,rp=104,ap=200,op=201,lp=202,cp=203,vu=204,xu=205,dp=206,hp=207,up=208,fp=209,pp=210,mp=211,gp=212,_p=213,vp=214,ql=0,Kl=1,Zl=2,ia=3,jl=4,Jl=5,Ql=6,$l=7,Hc=0,xp=1,Mp=2,ki=0,Mu=1,bu=2,yu=3,Vc=4,Su=5,Eu=6,Tu=7,Ad="attached",bp="detached",wu=300,lr=301,sa=302,Io=303,ol=304,cr=1e3,mi=1001,Vo=1002,hn=1003,Au=1004,Vr=1005,bn=1006,Do=1007,gi=1008,Hn=1009,Ru=1010,Cu=1011,ra=1012,Wc=1013,xi=1014,jn=1015,Mi=1016,Xc=1017,Yc=1018,dr=1020,Pu=35902,Lu=35899,Iu=1021,Du=1022,si=1023,ss=1026,ts=1027,qc=1028,Kc=1029,vs=1030,Zc=1031,jc=1033,No=33776,Uo=33777,Oo=33778,Fo=33779,ec=35840,tc=35841,nc=35842,ic=35843,sc=36196,rc=37492,ac=37496,oc=37488,lc=37489,Wo=37490,cc=37491,dc=37808,hc=37809,uc=37810,fc=37811,pc=37812,mc=37813,gc=37814,_c=37815,vc=37816,xc=37817,Mc=37818,bc=37819,yc=37820,Sc=37821,Ec=36492,Tc=36494,wc=36495,Ac=36283,Rc=36284,Xo=36285,Cc=36286,aa=2300,oa=2301,ll=2302,Rd=2303,Cd=2400,Pd=2401,Ld=2402,yp=2500,Sp=0,Nu=1,Pc=2,Ep=3200,Yo=0,Tp=1,Qi="",on="srgb",Wn="srgb-linear",qo="linear",kt="srgb",cl=7680,wp=519,Ap=512,Rp=513,Cp=514,Uu=515,Pp=516,Lp=517,Ou=518,Fu=519,ku=35044,Id="300 es",ri=2e3,la=2001;function Ip(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Dp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ca(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Np(){const s=ca("canvas");return s.style.display="block",s}const Dd={};function Ko(...s){const e="THREE."+s.shift();console.log(e,...s)}function Bu(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ut(...s){s=Bu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function mt(...s){s=Bu(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function sr(...s){const e=s.join(" ");e in Dd||(Dd[e]=!0,ut(...s))}function Up(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Op={[ql]:ql,[Zl]:Ql,[jl]:jl,[ia]:Jl,[Kl]:Kl,[Ql]:Zl,[$l]:$l,[Jl]:ia};class rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nd=1234567;const Qr=Math.PI/180,hr=180/Math.PI;function yi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[s&255]+En[s>>8&255]+En[s>>16&255]+En[s>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function Jc(s,e){return(s%e+e)%e}function Fp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function kp(s,e,t){return s!==e?(t-s)/(e-s):0}function $r(s,e,t){return(1-t)*s+t*e}function Bp(s,e,t,n){return $r(s,e,1-Math.exp(-t*n))}function zp(s,e=1){return e-Math.abs(Jc(s,e*2)-e)}function Gp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Hp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Vp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Wp(s,e){return s+Math.random()*(e-s)}function Xp(s){return s*(.5-Math.random())}function Yp(s){s!==void 0&&(Nd=s);let e=Nd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qp(s){return s*Qr}function Kp(s){return s*hr}function Zp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function jp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function zu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Jp(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*d,l*h,l*u,o*c);break;case"YZY":s.set(l*u,o*d,l*h,o*c);break;case"ZXZ":s.set(l*h,l*u,o*d,o*c);break;case"XZX":s.set(o*d,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*d,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*d,o*c);break;default:ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function il(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qc(s,e){if(e.constructor===Float32Array)return s;const t=il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function $c(s,e){if(e.constructor===Float32Array)return s;const t=il(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const $i={DEG2RAD:Qr,RAD2DEG:hr,generateUUID:yi,clamp:wt,euclideanModulo:Jc,mapLinear:Fp,inverseLerp:kp,lerp:$r,damp:Bp,pingpong:zp,smoothstep:Gp,smootherstep:Hp,randInt:Vp,randFloat:Wp,randFloatSpread:Xp,seededRandom:Yp,degToRad:qp,radToDeg:Kp,isPowerOfTwo:Zp,ceilPowerOfTwo:jp,floorPowerOfTwo:zu,setQuaternionFromProperEuler:Jp,normalize:$c,denormalize:Qc},md=class md{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};md.prototype.isVector2=!0;let it=md;class ln{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],d=n[i+2],h=n[i+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(h!==x||l!==u||c!==f||d!==g){let p=l*u+c*f+d*g+h*x;p<0&&(u=-u,f=-f,g=-g,x=-x,p=-p);let m=1-o;if(p<.9995){const _=Math.acos(p),M=Math.sin(_);m=Math.sin(m*_)/M,o=Math.sin(o*_)/M,l=l*m+u*o,c=c*m+f*o,d=d*m+g*o,h=h*m+x*o}else{l=l*m+u*o,c=c*m+f*o,d=d*m+g*o,h=h*m+x*o;const _=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=_,c*=_,d*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],d=n[i+3],h=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+d*h+l*f-c*u,e[t+1]=l*g+d*u+c*h-o*f,e[t+2]=c*g+d*f+o*u-l*h,e[t+3]=d*g-o*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(i/2),h=o(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h+u*f*g;break;case"YZX":this._x=u*d*h+c*f*g,this._y=c*f*h+u*d*g,this._z=c*d*g-u*f*h,this._w=c*d*h-u*f*g;break;case"XZY":this._x=u*d*h-c*f*g,this._y=c*f*h-u*d*g,this._z=c*d*g+u*f*h,this._w=c*d*h+u*f*g;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+i*c-r*l,this._y=i*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-i*o,this._w=a*d-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const gd=class gd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ud.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),d=2*(o*t-r*i),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*d,this.y=n+l*d+o*c-r*h,this.z=i+l*h+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dl.copy(this).projectOnVector(e),this.sub(dl)}reflect(e){return this.sub(dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gd.prototype.isVector3=!0;let O=gd;const dl=new O,Ud=new ln,_d=class _d{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],x=i[0],p=i[3],m=i[6],_=i[1],M=i[4],b=i[7],A=i[2],T=i[5],v=i[8];return r[0]=a*x+o*_+l*A,r[3]=a*p+o*M+l*T,r[6]=a*m+o*b+l*v,r[1]=c*x+d*_+h*A,r[4]=c*p+d*M+h*T,r[7]=c*m+d*b+h*v,r[2]=u*x+f*_+g*A,r[5]=u*p+f*M+g*T,r[8]=u*m+f*b+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,u=o*l-d*r,f=c*r-a*l,g=t*h+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=h*x,e[1]=(i*c-d*n)*x,e[2]=(o*n-i*a)*x,e[3]=u*x,e[4]=(d*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hl.makeScale(e,t)),this}rotate(e){return sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hl.makeRotation(-e)),this}translate(e,t){return sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_d.prototype.isMatrix3=!0;let xt=_d;const hl=new xt,Od=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qp(){const s={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(i.r=Bi(i.r),i.g=Bi(i.g),i.b=Bi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(i.r=rr(i.r),i.g=rr(i.g),i.b=rr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?qo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Wn]:{primaries:e,whitePoint:n,transfer:qo,toXYZ:Od,fromXYZ:Fd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:Od,fromXYZ:Fd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),s}const Lt=Qp();function Bi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Rs;class $p{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=ca("canvas")),Rs.width=e.width,Rs.height=e.height;const i=Rs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ca("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let em=0;class ed{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ul(i[a].image)):r.push(ul(i[a]))}else r=ul(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$p.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}let tm=0;const fl=new O;class un extends rs{constructor(e=un.DEFAULT_IMAGE,t=un.DEFAULT_MAPPING,n=mi,i=mi,r=bn,a=gi,o=si,l=Hn,c=un.DEFAULT_ANISOTROPY,d=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=yi(),this.name="",this.source=new ed(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fl).x}get height(){return this.source.getSize(fl).y}get depth(){return this.source.getSize(fl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cr:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cr:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=wu;un.DEFAULT_ANISOTROPY=1;const vd=class vd{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,b=(f+1)/2,A=(m+1)/2,T=(d+u)/4,v=(h+x)/4,S=(g+p)/4;return M>b&&M>A?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=T/n,r=v/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=T/i,r=S/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=v/r,i=S/r),this.set(n,i,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(h-x)/_,this.z=(u-d)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vd.prototype.isVector4=!0;let Ht=vd;class nm extends rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const i=n.count;for(let r=0;r<i;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new ed(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends nm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Gu extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class im extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=hn,this.minFilter=hn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const nl=class nl{constructor(e,t,n,i,r,a,o,l,c,d,h,u,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,d,h,u,f,g,x,p)}set(e,t,n,i,r,a,o,l,c,d,h,u,f,g,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nl().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,i=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=a*d,f=a*h,g=o*d,x=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=u-x*c,t[9]=-o*l,t[2]=x-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*d,f=l*h,g=c*d,x=c*h;t[0]=u+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=x+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*d,f=l*h,g=c*d,x=c*h;t[0]=u-x*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=x-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*d,f=a*h,g=o*d,x=o*h;t[0]=l*d,t[4]=g*c-f,t[8]=u*c+x,t[1]=l*h,t[5]=x*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=x-u*h,t[8]=g*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*h+g,t[10]=u-x*h}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+x,t[5]=a*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*d,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sm,e,rm)}lookAt(e,t,n){const i=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Vi.crossVectors(n,Fn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Vi.crossVectors(n,Fn)),Vi.normalize(),Va.crossVectors(Fn,Vi),i[0]=Vi.x,i[4]=Va.x,i[8]=Fn.x,i[1]=Vi.y,i[5]=Va.y,i[9]=Fn.y,i[2]=Vi.z,i[6]=Va.z,i[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],M=n[7],b=n[11],A=n[15],T=i[0],v=i[4],S=i[8],N=i[12],L=i[1],F=i[5],X=i[9],J=i[13],P=i[2],z=i[6],K=i[10],V=i[14],ce=i[3],G=i[7],re=i[11],k=i[15];return r[0]=a*T+o*L+l*P+c*ce,r[4]=a*v+o*F+l*z+c*G,r[8]=a*S+o*X+l*K+c*re,r[12]=a*N+o*J+l*V+c*k,r[1]=d*T+h*L+u*P+f*ce,r[5]=d*v+h*F+u*z+f*G,r[9]=d*S+h*X+u*K+f*re,r[13]=d*N+h*J+u*V+f*k,r[2]=g*T+x*L+p*P+m*ce,r[6]=g*v+x*F+p*z+m*G,r[10]=g*S+x*X+p*K+m*re,r[14]=g*N+x*J+p*V+m*k,r[3]=_*T+M*L+b*P+A*ce,r[7]=_*v+M*F+b*z+A*G,r[11]=_*S+M*X+b*K+A*re,r[15]=_*N+M*J+b*V+A*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],_=l*f-c*u,M=o*f-c*h,b=o*u-l*h,A=a*f-c*d,T=a*u-l*d,v=a*h-o*d;return t*(x*_-p*M+m*b)-n*(g*_-p*A+m*T)+i*(g*M-x*A+m*v)-r*(g*b-x*T+p*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+i*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],_=t*o-n*a,M=t*l-i*a,b=t*c-r*a,A=n*l-i*o,T=n*c-r*o,v=i*c-r*l,S=d*x-h*g,N=d*p-u*g,L=d*m-f*g,F=h*p-u*x,X=h*m-f*x,J=u*m-f*p,P=_*J-M*X+b*F+A*L-T*N+v*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/P;return e[0]=(o*J-l*X+c*F)*z,e[1]=(i*X-n*J-r*F)*z,e[2]=(x*v-p*T+m*A)*z,e[3]=(u*T-h*v-f*A)*z,e[4]=(l*L-a*J-c*N)*z,e[5]=(t*J-i*L+r*N)*z,e[6]=(p*b-g*v-m*M)*z,e[7]=(d*v-u*b+f*M)*z,e[8]=(a*X-o*L+c*S)*z,e[9]=(n*L-t*X-r*S)*z,e[10]=(g*T-x*b+m*_)*z,e[11]=(h*b-d*T-f*_)*z,e[12]=(o*N-a*F-l*S)*z,e[13]=(t*F-n*N+i*S)*z,e[14]=(x*M-g*A-p*_)*z,e[15]=(d*A-h*M+u*_)*z,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,d*o+n,d*l-i*a,0,c*l-i*o,d*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,h=o+o,u=r*c,f=r*d,g=r*h,x=a*d,p=a*h,m=o*h,_=l*c,M=l*d,b=l*h,A=n.x,T=n.y,v=n.z;return i[0]=(1-(x+m))*A,i[1]=(f+b)*A,i[2]=(g-M)*A,i[3]=0,i[4]=(f-b)*T,i[5]=(1-(u+m))*T,i[6]=(p+_)*T,i[7]=0,i[8]=(g+M)*v,i[9]=(p-_)*v,i[10]=(1-(u+x))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Cs.set(i[0],i[1],i[2]).length();const o=Cs.set(i[4],i[5],i[6]).length(),l=Cs.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ei.copy(this);const c=1/a,d=1/o,h=1/l;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=d,ei.elements[5]*=d,ei.elements[6]*=d,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=ri,l=!1){const c=this.elements,d=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i);let g,x;if(l)g=r/(a-r),x=a*r/(a-r);else if(o===ri)g=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===la)g=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=ri,l=!1){const c=this.elements,d=2/(t-e),h=2/(n-i),u=-(t+e)/(t-e),f=-(n+i)/(n-i);let g,x;if(l)g=1/(a-r),x=a/(a-r);else if(o===ri)g=-2/(a-r),x=-(a+r)/(a-r);else if(o===la)g=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};nl.prototype.isMatrix4=!0;let Mt=nl;const Cs=new O,ei=new Mt,sm=new O(0,0,0),rm=new O(1,1,1),Vi=new O,Va=new O,Fn=new O,kd=new Mt,Bd=new ln;class bi{constructor(e=0,t=0,n=0,i=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],d=i[9],h=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bd.setFromEuler(this),this.setFromQuaternion(Bd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class td{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let am=0;const zd=new O,Ps=new ln,wi=new Mt,Wa=new O,Tr=new O,om=new O,lm=new ln,Gd=new O(1,0,0),Hd=new O(0,1,0),Vd=new O(0,0,1),Wd={type:"added"},cm={type:"removed"},Ls={type:"childadded",child:null},pl={type:"childremoved",child:null};class Vt extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new O,t=new bi,n=new ln,i=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Mt},normalMatrix:{value:new xt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new td,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(e,t){return Ps.setFromAxisAngle(e,t),this.quaternion.premultiply(Ps),this}rotateX(e){return this.rotateOnAxis(Gd,e)}rotateY(e){return this.rotateOnAxis(Hd,e)}rotateZ(e){return this.rotateOnAxis(Vd,e)}translateOnAxis(e,t){return zd.copy(e).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gd,e)}translateY(e){return this.translateOnAxis(Hd,e)}translateZ(e){return this.translateOnAxis(Vd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wa.copy(e):Wa.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Tr,Wa,this.up):wi.lookAt(Wa,Tr,this.up),this.quaternion.setFromRotationMatrix(wi),i&&(wi.extractRotation(i.matrixWorld),Ps.setFromRotationMatrix(wi),this.quaternion.premultiply(Ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wd),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cm),pl.child=e,this.dispatchEvent(pl),pl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wd),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,om),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,lm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Vt.DEFAULT_UP=new O(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class jt extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const dm={type:"move"};class ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function gl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class lt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Lt.workingColorSpace){if(e=Jc(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gl(a,r,e+1/3),this.g=gl(a,r,e),this.b=gl(a,r,e-1/3)}return Lt.colorSpaceToWorking(this,i),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){const n=Hu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Lt.workingToColorSpace(Tn.copy(this),e),Math.round(wt(Tn.r*255,0,255))*65536+Math.round(wt(Tn.g*255,0,255))*256+Math.round(wt(Tn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Tn.copy(this),t);const n=Tn.r,i=Tn.g,r=Tn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=on){Lt.workingToColorSpace(Tn.copy(this),e);const t=Tn.r,n=Tn.g,i=Tn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Xa);const n=$r(Wi.h,Xa.h,t),i=$r(Wi.s,Xa.s,t),r=$r(Wi.l,Xa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new lt;lt.NAMES=Hu;class hm extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ti=new O,Ai=new O,_l=new O,Ri=new O,Is=new O,Ds=new O,Xd=new O,vl=new O,xl=new O,Ml=new O,bl=new Ht,yl=new Ht,Sl=new Ht;class Zn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ti.subVectors(e,t),i.cross(ti);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ti.subVectors(i,t),Ai.subVectors(n,t),_l.subVectors(e,t);const a=ti.dot(ti),o=ti.dot(Ai),l=ti.dot(_l),c=Ai.dot(Ai),d=Ai.dot(_l),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(c*l-o*d)*u,g=(a*d-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(a,Ri.y),l.addScaledVector(o,Ri.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return bl.setScalar(0),yl.setScalar(0),Sl.setScalar(0),bl.fromBufferAttribute(e,t),yl.fromBufferAttribute(e,n),Sl.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(bl,r.x),a.addScaledVector(yl,r.y),a.addScaledVector(Sl,r.z),a}static isFrontFacing(e,t,n,i){return ti.subVectors(n,t),Ai.subVectors(e,t),ti.cross(Ai).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ti.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Zn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Zn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;Is.subVectors(i,n),Ds.subVectors(r,n),vl.subVectors(e,n);const l=Is.dot(vl),c=Ds.dot(vl);if(l<=0&&c<=0)return t.copy(n);xl.subVectors(e,i);const d=Is.dot(xl),h=Ds.dot(xl);if(d>=0&&h<=d)return t.copy(i);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(Is,a);Ml.subVectors(e,r);const f=Is.dot(Ml),g=Ds.dot(Ml);if(g>=0&&f<=g)return t.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ds,o);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return Xd.subVectors(r,i),o=(h-d)/(h-d+(f-g)),t.copy(i).addScaledVector(Xd,o);const m=1/(p+x+u);return a=x*m,o=u*m,t.copy(n).addScaledVector(Is,a).addScaledVector(Ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Jn{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(e.matrixWorld),this.expandByPoint(ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(e.matrixWorld),this.union(Ya)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ni),ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),qa.subVectors(this.max,wr),Ns.subVectors(e.a,wr),Us.subVectors(e.b,wr),Os.subVectors(e.c,wr),Xi.subVectors(Us,Ns),Yi.subVectors(Os,Us),ls.subVectors(Ns,Os);let t=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-ls.z,ls.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,ls.z,0,-ls.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-ls.y,ls.x,0];return!El(t,Ns,Us,Os,qa)||(t=[1,0,0,0,1,0,0,0,1],!El(t,Ns,Us,Os,qa))?!1:(Ka.crossVectors(Xi,Yi),t=[Ka.x,Ka.y,Ka.z],El(t,Ns,Us,Os,qa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ci=[new O,new O,new O,new O,new O,new O,new O,new O],ni=new O,Ya=new Jn,Ns=new O,Us=new O,Os=new O,Xi=new O,Yi=new O,ls=new O,wr=new O,qa=new O,Ka=new O,cs=new O;function El(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){cs.fromArray(s,r);const o=i.x*Math.abs(cs.x)+i.y*Math.abs(cs.y)+i.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),d=n.dot(cs);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const cn=new O,Za=new it;let um=0;class Vn extends rs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:um++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ku,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?il(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Za.fromBufferAttribute(this,t),Za.applyMatrix3(e),this.setXY(t,Za.x,Za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qc(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):$c(e,this.array)}}class Vu extends Vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Wu extends Vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Rt extends Vn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const fm=new Jn,Ar=new O,Tl=new O;class Si{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):fm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ar.subVectors(e,this.center);const t=Ar.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ar,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ar.copy(e.center).add(Tl)),this.expandByPoint(Ar.copy(e.center).sub(Tl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let pm=0;const Xn=new Mt,wl=new Vt,Fs=new O,kn=new Jn,Rr=new Jn,_n=new O;class Jt extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ip(e)?Wu:Vu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new xt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return wl.lookAt(e),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(kn.min,Rr.min),kn.expandByPoint(_n),_n.addVectors(kn.max,Rr.max),kn.expandByPoint(_n)):(kn.expandByPoint(Rr.min),kn.expandByPoint(Rr.max))}kn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)_n.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(_n));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)_n.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(e,c),_n.add(Fs)),i=Math.max(i,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new O,l[N]=new O;const d=new O,h=new O,u=new O,f=new it,g=new it,x=new it,p=new O,m=new O;function _(N,L,F){c[N]=c[L]=c[F]=1,d.fromBufferAttribute(n,N),h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,F),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,L),x.fromBufferAttribute(r,F),h.sub(d),u.sub(d),g.sub(f),x.sub(f);const X=1/(g.x*x.y-x.x*g.y);isFinite(X)&&(p.copy(h).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(X),m.copy(u).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(X),o[N].add(p),o[L].add(p),o[F].add(p),l[N].add(m),l[L].add(m),l[F].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let N=0,L=M.length;N<L;++N){const F=M[N],X=F.start,J=F.count;for(let P=X,z=X+J;P<z;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const b=new O,A=new O,T=new O,v=new O;function S(N){T.fromBufferAttribute(i,N),v.copy(T);const L=o[N];b.copy(L),b.sub(T.multiplyScalar(T.dot(L))).normalize(),A.crossVectors(v,L);const X=A.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,X)}for(let N=0,L=n.count;N<L;++N)c[N]&&S(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new O,r=new O,a=new O,o=new O,l=new O,c=new O,d=new O,h=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),d.subVectors(a,r),h.subVectors(i,r),d.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(d),l.add(d),c.add(d),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(i,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let f=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*d;for(let m=0;m<d;m++)u[g++]=c[f++]}return new Vn(u,d,h)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(i[l]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const c in i){const d=i[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xu{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ku,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Yd(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Yd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=yi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const Rn=new O;class da{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?il(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ko("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new da(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ko("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Qc(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):$c(e,this.data.array)}}const Al=new O,mm=new O,gm=new xt;class Ni{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Al.subVectors(n,t).cross(mm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const i=e.delta(Al),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gm.getNormalMatrix(e),i=this.coplanarPoint(Al).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let _m=0;class Nn extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Jr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vu,this.blendDst=xu,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new it().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Yu extends Nn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ks;const Cr=new O,Bs=new O,zs=new O,Gs=new it,Pr=new it,qu=new Mt,ja=new O,Lr=new O,Ja=new O,qd=new it,Rl=new it,Kd=new it;class vm extends Vt{constructor(e=new Yu){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new Jt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xu(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new da(n,3,0,!1)),ks.setAttribute("uv",new da(n,2,3,!1))}this.geometry=ks,this.material=e,this.center=new it(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),qu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;Qa(ja.set(-.5,-.5,0),zs,a,Bs,i,r),Qa(Lr.set(.5,-.5,0),zs,a,Bs,i,r),Qa(Ja.set(.5,.5,0),zs,a,Bs,i,r),qd.set(0,0),Rl.set(1,0),Kd.set(1,1);let o=e.ray.intersectTriangle(ja,Lr,Ja,!1,Cr);if(o===null&&(Qa(Lr.set(-.5,.5,0),zs,a,Bs,i,r),Rl.set(0,1),o=e.ray.intersectTriangle(ja,Ja,Lr,!1,Cr),o===null))return;const l=e.ray.origin.distanceTo(Cr);l<e.near||l>e.far||t.push({distance:l,point:Cr.clone(),uv:Zn.getInterpolation(Cr,ja,Lr,Ja,qd,Rl,Kd,new it),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Qa(s,e,t,n,i,r){Gs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Pr.x=r*Gs.x-i*Gs.y,Pr.y=i*Gs.x+r*Gs.y):Pr.copy(Gs),s.copy(e),s.x+=Pr.x,s.y+=Pr.y,s.applyMatrix4(qu)}const Pi=new O,Cl=new O,$a=new O,eo=new O;class gr{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cl.copy(e).add(t).multiplyScalar(.5),$a.copy(t).sub(e).normalize(),eo.copy(this.origin).sub(Cl);const r=e.distanceTo(t)*.5,a=-this.direction.dot($a),o=eo.dot(this.direction),l=-eo.dot($a),c=eo.lengthSq(),d=Math.abs(1-a*a);let h,u,f,g;if(d>0)if(h=a*l-o,u=a*o-l,g=r*d,h>=0)if(u>=-g)if(u<=g){const x=1/d;h*=x,u*=x,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Cl).addScaledVector($a,u),f}intersectSphere(e,t){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);const n=Pi.dot(this.direction),i=Pi.dot(Pi)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,n,i,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=t.x-a.x,x=t.y-a.y,p=t.z-a.z,m=n.x-a.x,_=n.y-a.y,M=n.z-a.z,b=Math.abs(l),A=Math.abs(c),T=Math.abs(d);let v,S,N,L,F,X,J,P,z,K,V,ce;if(b>=A&&b>=T?(N=l,X=h,z=g,ce=m,l>=0?(v=c,S=d,L=u,F=f,J=x,P=p,K=_,V=M):(v=d,S=c,L=f,F=u,J=p,P=x,K=M,V=_)):A>=T?(N=c,X=u,z=x,ce=_,c>=0?(v=d,S=l,L=f,F=h,J=p,P=g,K=M,V=m):(v=l,S=d,L=h,F=f,J=g,P=p,K=m,V=M)):(N=d,X=f,z=p,ce=M,d>=0?(v=l,S=c,L=h,F=u,J=g,P=x,K=m,V=_):(v=c,S=l,L=u,F=h,J=x,P=g,K=_,V=m)),N===0)return null;const G=v/N,re=S/N,k=1/N,te=L-G*X,be=F-re*X,H=J-G*z,de=P-re*z,xe=K-G*ce,Me=V-re*ce,he=xe*de-Me*H,Se=te*Me-be*xe,He=H*be-de*te;if(i){if(he<0||Se<0||He<0)return null}else if((he<0||Se<0||He<0)&&(he>0||Se>0||He>0))return null;const we=he+Se+He;if(we===0)return null;const Fe=k*(he*X+Se*z+He*ce);return(we>0?Fe<0:Fe>0)?null:this.at(Fe/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oi extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zd=new Mt,ds=new gr,to=new Si,jd=new O,no=new O,io=new O,so=new O,Pl=new O,ro=new O,Jd=new O,ao=new O;class ve extends Vt{constructor(e=new Jt,t=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],h=r[l];d!==0&&(Pl.fromBufferAttribute(h,e),a?ro.addScaledVector(Pl,d):ro.addScaledVector(Pl.sub(t),d))}t.add(ro)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(to.containsPoint(ds.origin)===!1&&(ds.intersectSphere(to,jd)===null||ds.origin.distanceToSquared(jd)>(e.far-e.near)**2))&&(Zd.copy(r).invert(),ds.copy(e.ray).applyMatrix4(Zd),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,A=M;b<A;b+=3){const T=o.getX(b),v=o.getX(b+1),S=o.getX(b+2);i=oo(this,m,e,n,c,d,h,T,v,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const _=o.getX(p),M=o.getX(p+1),b=o.getX(p+2);i=oo(this,a,e,n,c,d,h,_,M,b),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=a[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=_,A=M;b<A;b+=3){const T=b,v=b+1,S=b+2;i=oo(this,m,e,n,c,d,h,T,v,S),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const _=p,M=p+1,b=p+2;i=oo(this,a,e,n,c,d,h,_,M,b),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function xm(s,e,t,n,i,r,a,o){let l;if(e.side===On?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===is,o),l===null)return null;ao.copy(o),ao.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ao);return c<t.near||c>t.far?null:{distance:c,point:ao.clone(),object:s}}function oo(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,no),s.getVertexPosition(l,io),s.getVertexPosition(c,so);const d=xm(s,e,t,n,no,io,so,Jd);if(d){const h=new O;Zn.getBarycoord(Jd,no,io,so,h),i&&(d.uv=Zn.getInterpolatedAttribute(i,o,l,c,h,new it)),r&&(d.uv1=Zn.getInterpolatedAttribute(r,o,l,c,h,new it)),a&&(d.normal=Zn.getInterpolatedAttribute(a,o,l,c,h,new O),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new O,materialIndex:0};Zn.getNormal(no,io,so,u.normal),d.face=u,d.barycoord=h}return d}const Ir=new Ht,Qd=new Ht,$d=new Ht,Mm=new Ht,eh=new Mt,lo=new O,Ll=new Si,th=new Mt,Il=new gr;class bm extends ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ad,this.bindMatrix=new Mt,this.bindMatrixInverse=new Mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Si),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ll.copy(this.boundingSphere),Ll.applyMatrix4(i),e.ray.intersectsSphere(Ll)!==!1&&(th.copy(i).invert(),Il.copy(e.ray).applyMatrix4(th),!(this.boundingBox!==null&&Il.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Il)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ht,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ad?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():ut("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Qd.fromBufferAttribute(i.attributes.skinIndex,e),$d.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ir.copy(t),t.set(0,0,0,0)):(Ir.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ir.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=$d.getComponent(r);if(a!==0){const o=Qd.getComponent(r);eh.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Mm.copy(Ir).applyMatrix4(eh),a)}}return t.isVector4&&(t.w=Ir.w),t.applyMatrix4(this.bindMatrixInverse)}}class Ku extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class nd extends un{constructor(e=null,t=1,n=1,i,r,a,o,l,c=hn,d=hn,h,u){super(null,a,o,l,c,d,i,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const nh=new Mt,ym=new Mt;class id{constructor(e=[],t=[]){this.uuid=yi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ut("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Mt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:ym;nh.multiplyMatrices(o,t[r]),nh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new id(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new nd(t,e,e,si,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(ut("Skeleton: No bone found with UUID:",r),a=new Ku),this.bones.push(a),this.boneInverses.push(new Mt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Zo extends Vn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Hs=new Mt,ih=new Mt,co=[],sh=new Jn,Sm=new Mt,Dr=new ve,Nr=new Si;class Em extends ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Sm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),sh.copy(e.boundingBox).applyMatrix4(Hs),this.boundingBox.union(sh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hs),Nr.copy(e.boundingSphere).applyMatrix4(Hs),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),e.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Hs),ih.multiplyMatrices(n,Hs),Dr.matrixWorld=ih,Dr.raycast(e,co);for(let a=0,o=co.length;a<o;a++){const l=co[a];l.instanceId=r,l.object=this,t.push(l)}co.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new nd(new Float32Array(i*this.count),i,this.count,qc,jn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const hs=new Si,Tm=new it(.5,.5),ho=new O;class ha{constructor(e=new Ni,t=new Ni,n=new Ni,i=new Ni,r=new Ni,a=new Ni){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){const i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],_=r[12],M=r[13],b=r[14],A=r[15];if(i[0].setComponents(c-a,f-d,m-g,A-_).normalize(),i[1].setComponents(c+a,f+d,m+g,A+_).normalize(),i[2].setComponents(c+o,f+h,m+x,A+M).normalize(),i[3].setComponents(c-o,f-h,m-x,A-M).normalize(),n)i[4].setComponents(l,u,p,b).normalize(),i[5].setComponents(c-l,f-u,m-p,A-b).normalize();else if(i[4].setComponents(c-l,f-u,m-p,A-b).normalize(),t===ri)i[5].setComponents(c+l,f+u,m+p,A+b).normalize();else if(t===la)i[5].setComponents(l,u,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);const t=Tm.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ho.x=i.normal.x>0?e.max.x:e.min.x,ho.y=i.normal.y>0?e.max.y:e.min.y,ho.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ho)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const rh=new Mt;class sd{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){const r=t[i];rh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ha),n[i].setFromProjectionMatrix(rh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ha),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new sd().copy(this)}}class ns extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jo=new O,Jo=new O,ah=new Mt,Ur=new gr,uo=new Si,Dl=new O,oh=new O;class ii extends Vt{constructor(e=new Jt,t=new ns){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)jo.fromBufferAttribute(t,i-1),Jo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=jo.distanceTo(Jo);e.setAttribute("lineDistance",new Rt(n,1))}else ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(i),uo.radius+=r,e.ray.intersectsSphere(uo)===!1)return;ah.copy(i).invert(),Ur.copy(e.ray).applyMatrix4(ah);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=c){const m=d.getX(x),_=d.getX(x+1),M=fo(this,e,Ur,l,m,_,x);M&&t.push(M)}if(this.isLineLoop){const x=d.getX(g-1),p=d.getX(f),m=fo(this,e,Ur,l,x,p,g-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,p=g-1;x<p;x+=c){const m=fo(this,e,Ur,l,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){const x=fo(this,e,Ur,l,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fo(s,e,t,n,i,r,a){const o=s.geometry.attributes.position;if(jo.fromBufferAttribute(o,i),Jo.fromBufferAttribute(o,r),t.distanceSqToSegment(jo,Jo,Dl,oh)>n)return;Dl.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Dl);if(!(c<e.near||c>e.far))return{distance:c,point:oh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const lh=new O,ch=new O;class ua extends ii{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)lh.fromBufferAttribute(t,i),ch.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+lh.distanceTo(ch);e.setAttribute("lineDistance",new Rt(n,1))}else ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wm extends ii{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Js extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dh=new Mt,Lc=new gr,po=new Si,mo=new O;class ko extends Vt{constructor(e=new Jt,t=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(i),po.radius+=r,e.ray.intersectsSphere(po)===!1)return;dh.copy(i).invert(),Lc.copy(e.ray).applyMatrix4(dh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,x=f;g<x;g++){const p=c.getX(g);mo.fromBufferAttribute(h,p),hh(mo,p,l,i,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=u,x=f;g<x;g++)mo.fromBufferAttribute(h,g),hh(mo,g,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function hh(s,e,t,n,i,r,a){const o=Lc.distanceSqToPoint(s);if(o<t){const l=new O;Lc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Zu extends un{constructor(e=[],t=lr,n,i,r,a,o,l,c,d){super(e,t,n,i,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Am extends un{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ur extends un{constructor(e,t,n=xi,i,r,a,o=hn,l=hn,c,d=ss,h=1){if(d!==ss&&d!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,i,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ed(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ju extends ur{constructor(e,t=xi,n=lr,i,r,a=hn,o=hn,l,c=ss){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,i,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ju extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Tt extends Jt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(h,2));function g(x,p,m,_,M,b,A,T,v,S,N){const L=b/v,F=A/S,X=b/2,J=A/2,P=T/2,z=v+1,K=S+1;let V=0,ce=0;const G=new O;for(let re=0;re<K;re++){const k=re*F-J;for(let te=0;te<z;te++){const be=te*L-X;G[x]=be*_,G[p]=k*M,G[m]=P,c.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[m]=T>0?1:-1,d.push(G.x,G.y,G.z),h.push(te/v),h.push(1-re/S),V+=1}}for(let re=0;re<S;re++)for(let k=0;k<v;k++){const te=u+k+z*re,be=u+k+z*(re+1),H=u+(k+1)+z*(re+1),de=u+(k+1)+z*re;l.push(te,be,de),l.push(be,H,de),ce+=6}o.addGroup(f,ce,N),f+=ce,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Di extends Jt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],d=t/2,h=Math.PI/2*e,u=t,f=2*h+u,g=n*2+r,x=i+1,p=new O,m=new O;for(let _=0;_<=g;_++){let M=0,b=0,A=0,T=0;if(_<=n){const N=_/n,L=N*Math.PI/2;b=-d-e*Math.cos(L),A=e*Math.sin(L),T=-e*Math.cos(L),M=N*h}else if(_<=n+r){const N=(_-n)/r;b=-d+N*t,A=e,T=0,M=h+N*u}else{const N=(_-n-r)/n,L=N*Math.PI/2;b=d+e*Math.sin(L),A=e*Math.cos(L),T=e*Math.sin(L),M=h+u+N*h}const v=Math.max(0,Math.min(1,M/f));let S=0;_===0?S=.5/i:_===g&&(S=-.5/i);for(let N=0;N<=i;N++){const L=N/i,F=L*Math.PI*2,X=Math.sin(F),J=Math.cos(F);m.x=-A*J,m.y=b,m.z=A*X,o.push(m.x,m.y,m.z),p.set(-A*J,T,A*X),p.normalize(),l.push(p.x,p.y,p.z),c.push(L+S,v)}if(_>0){const N=(_-1)*x;for(let L=0;L<i;L++){const F=N+L,X=N+L+1,J=_*x+L,P=_*x+L+1;a.push(F,X,J),a.push(X,P,J)}}}this.setIndex(a),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class $t extends Jt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const d=[],h=[],u=[],f=[];let g=0;const x=[],p=n/2;let m=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(f,2));function _(){const b=new O,A=new O;let T=0;const v=(t-e)/n;for(let S=0;S<=r;S++){const N=[],L=S/r,F=L*(t-e)+e;for(let X=0;X<=i;X++){const J=X/i,P=J*l+o,z=Math.sin(P),K=Math.cos(P);A.x=F*z,A.y=-L*n+p,A.z=F*K,h.push(A.x,A.y,A.z),b.set(z,v,K).normalize(),u.push(b.x,b.y,b.z),f.push(J,1-L),N.push(g++)}x.push(N)}for(let S=0;S<i;S++)for(let N=0;N<r;N++){const L=x[N][S],F=x[N+1][S],X=x[N+1][S+1],J=x[N][S+1];(e>0||N!==0)&&(d.push(L,F,J),T+=3),(t>0||N!==r-1)&&(d.push(F,X,J),T+=3)}c.addGroup(m,T,0),m+=T}function M(b){const A=g,T=new it,v=new O;let S=0;const N=b===!0?e:t,L=b===!0?1:-1;for(let X=1;X<=i;X++)h.push(0,p*L,0),u.push(0,L,0),f.push(.5,.5),g++;const F=g;for(let X=0;X<=i;X++){const P=X/i*l+o,z=Math.cos(P),K=Math.sin(P);v.x=N*K,v.y=p*L,v.z=N*z,h.push(v.x,v.y,v.z),u.push(0,L,0),T.x=z*.5+.5,T.y=K*.5*L+.5,f.push(T.x,T.y),g++}for(let X=0;X<i;X++){const J=A+X,P=F+X;b===!0?d.push(P,P+1,J):d.push(P+1,P,J),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Qo extends $t{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Qo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rd extends Jt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],a=[];o(i),c(n),d(),this.setAttribute("position",new Rt(r,3)),this.setAttribute("normal",new Rt(r.slice(),3)),this.setAttribute("uv",new Rt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const M=new O,b=new O,A=new O;for(let T=0;T<t.length;T+=3)f(t[T+0],M),f(t[T+1],b),f(t[T+2],A),l(M,b,A,_)}function l(_,M,b,A){const T=A+1,v=[];for(let S=0;S<=T;S++){v[S]=[];const N=_.clone().lerp(b,S/T),L=M.clone().lerp(b,S/T),F=T-S;for(let X=0;X<=F;X++)X===0&&S===T?v[S][X]=N:v[S][X]=N.clone().lerp(L,X/F)}for(let S=0;S<T;S++)for(let N=0;N<2*(T-S)-1;N++){const L=Math.floor(N/2);N%2===0?(u(v[S][L+1]),u(v[S+1][L]),u(v[S][L])):(u(v[S][L+1]),u(v[S+1][L+1]),u(v[S+1][L]))}}function c(_){const M=new O;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(_),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function d(){const _=new O;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];const b=p(_)/2/Math.PI+.5,A=m(_)/Math.PI+.5;a.push(b,1-A)}g(),h()}function h(){for(let _=0;_<a.length;_+=6){const M=a[_+0],b=a[_+2],A=a[_+4],T=Math.max(M,b,A),v=Math.min(M,b,A);T>.9&&v<.1&&(M<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function f(_,M){const b=_*3;M.x=e[b+0],M.y=e[b+1],M.z=e[b+2]}function g(){const _=new O,M=new O,b=new O,A=new O,T=new it,v=new it,S=new it;for(let N=0,L=0;N<r.length;N+=9,L+=6){_.set(r[N+0],r[N+1],r[N+2]),M.set(r[N+3],r[N+4],r[N+5]),b.set(r[N+6],r[N+7],r[N+8]),T.set(a[L+0],a[L+1]),v.set(a[L+2],a[L+3]),S.set(a[L+4],a[L+5]),A.copy(_).add(M).add(b).divideScalar(3);const F=p(A);x(T,L+0,_,F),x(v,L+2,M,F),x(S,L+4,b,F)}}function x(_,M,b,A){A<0&&_.x===1&&(a[M]=_.x-1),b.x===0&&b.z===0&&(a[M]=A/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rd(e.vertices,e.indices,e.radius,e.detail)}}class Qs extends rd{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Qs(e.radius,e.detail)}}class _r extends Jt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,d=l+1,h=e/o,u=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<d;m++){const _=m*u-a;for(let M=0;M<c;M++){const b=M*h-r;g.push(b,-_,0),x.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){const M=_+c*m,b=_+c*(m+1),A=_+1+c*(m+1),T=_+1+c*m;f.push(M,b,T),f.push(b,A,T)}this.setIndex(f),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _r(e.width,e.height,e.widthSegments,e.heightSegments)}}class ad extends Jt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],d=[];let h=e;const u=(t-e)/i,f=new O,g=new it;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){const m=r+p/n*a;f.x=h*Math.cos(m),f.y=h*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,d.push(g.x,g.y)}h+=u}for(let x=0;x<i;x++){const p=x*(n+1);for(let m=0;m<n;m++){const _=m+p,M=_,b=_+n+1,A=_+n+2,T=_+1;o.push(M,b,T),o.push(b,A,T)}}this.setIndex(o),this.setAttribute("position",new Rt(l,3)),this.setAttribute("normal",new Rt(c,3)),this.setAttribute("uv",new Rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ad(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ui extends Jt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],h=new O,u=new O,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const _=[],M=m/n,b=a+M*o,A=e*Math.cos(b),T=Math.sqrt(e*e-A*A);let v=0;m===0&&a===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const N=S/t,L=i+N*r;h.x=-T*Math.cos(L),h.y=A,h.z=T*Math.sin(L),g.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),p.push(N+v,1-M),_.push(c++)}d.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){const M=d[m][_+1],b=d[m][_],A=d[m+1][_],T=d[m+1][_+1];(m!==0||a>0)&&f.push(M,b,T),(m!==n-1||l<Math.PI)&&f.push(b,A,T)}this.setIndex(f),this.setAttribute("position",new Rt(g,3)),this.setAttribute("normal",new Rt(x,3)),this.setAttribute("uv",new Rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class es extends Jt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);const l=[],c=[],d=[],h=[],u=new O,f=new O,g=new O;for(let x=0;x<=n;x++){const p=a+x/n*o;for(let m=0;m<=i;m++){const _=m/i*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),g.subVectors(f,u).normalize(),d.push(g.x,g.y,g.z),h.push(m/i),h.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=i;p++){const m=(i+1)*x+p-1,_=(i+1)*(x-1)+p-1,M=(i+1)*(x-1)+p,b=(i+1)*x+p;l.push(m,_,b),l.push(_,M,b)}this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(d,3)),this.setAttribute("uv",new Rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new es(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Rm extends Nn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new lt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}function fr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];if(uh(i))i.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(uh(i[0])){const r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Pn(s){const e={};for(let t=0;t<s.length;t++){const n=fr(s[t]);for(const i in n)e[i]=n[i]}return e}function uh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Cm(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Qu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Lt.workingColorSpace}const Pm={clone:fr,merge:Pn};var Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xs extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=Cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new it().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Mt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Dm extends xs{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class vi extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ai extends vi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new lt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new lt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new lt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){sr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Nm extends Nn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new lt(16777215),this.specular=new lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Um extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Om extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ji(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Wr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Fm(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function fh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function km(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class vr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Bm extends vr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cd,endingEnd:Cd}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pd:r=e,o=2*t-n;break;case Ld:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pd:a=e,l=2*n-t;break;case Ld:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,_=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,M=(-1-f)*p+(1.5+f)*x+.5*g,b=f*p-f*x;for(let A=0;A!==o;++A)r[A]=m*a[d+A]+_*a[c+A]+M*a[l+A]+b*a[h+A];return r}}class zm extends vr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(i-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*d;return r}}class Gm extends vr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Hm extends vr{interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){const g=(n-t)/(i-t),x=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*g;return r}const u=o*2,f=e-1;for(let g=0;g!==o;++g){const x=a[c+g],p=a[l+g],m=f*u+g*2,_=h[m],M=h[m+1],b=e*u+g*2,A=d[b],T=d[b+1],v=Wm(n,t,_,A,i);r[g]=$u(v,x,M,T,p)}return r}}function $u(s,e,t,n,i){const r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Vm(s,e,t,n,i){const r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Wm(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){const o=$u(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;const l=Vm(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class oi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ji(t,this.TimeBufferType),this.values=Ji(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ji(e.times,Array),values:Ji(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Wr(e.settings)&&(n.settings={inTangents:Ji(e.settings.inTangents,Array),outTangents:Ji(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Bm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new Hm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case aa:t=this.InterpolantFactoryMethodDiscrete;break;case oa:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth;break;case Rd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return ll;case this.InterpolantFactoryMethodBezier:return Rd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Wr(this.settings)&&(ph(this.settings.inTangents,e),ph(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Wr(this.settings)&&(mh(this.settings.inTangents,e),mh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){mt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){mt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Dp(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){mt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ll,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(i)l=!0;else{const h=o*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){const x=t[h+g];if(x!==t[u+g]||x!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Wr(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}}function ph(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function mh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}oi.prototype.ValueTypeName="";oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=oa;class xr extends oi{constructor(e,t,n){super(e,t,n)}}xr.prototype.ValueTypeName="bool";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=aa;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;class ef extends oi{constructor(e,t,n,i){super(e,t,n,i)}}ef.prototype.ValueTypeName="color";class fa extends oi{constructor(e,t,n,i){super(e,t,n,i)}}fa.prototype.ValueTypeName="number";class Xm extends vr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let d=c+o;c!==d;c+=4)ln.slerpFlat(r,0,a,c-o,a,c,l);return r}}class pa extends oi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Xm(this.times,this.values,this.getValueSize(),e)}}pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;class Mr extends oi{constructor(e,t,n){super(e,t,n)}}Mr.prototype.ValueTypeName="string";Mr.prototype.ValueBufferType=Array;Mr.prototype.DefaultInterpolation=aa;Mr.prototype.InterpolantFactoryMethodLinear=void 0;Mr.prototype.InterpolantFactoryMethodSmooth=void 0;class $o extends oi{constructor(e,t,n,i){super(e,t,n,i)}}$o.prototype.ValueTypeName="vector";class Ym{constructor(e="",t=-1,n=[],i=yp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=yi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Km(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(oi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const d=Fm(l);l=fh(l,1,d),c=fh(c,1,d),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new fa(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],d=c.name.match(r);if(d&&d.length>1){const h=d[1];let u=i[h];u||(i[h]=u=[]),u.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function qm(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fa;case"vector":case"vector2":case"vector3":case"vector4":return $o;case"color":return ef;case"quaternion":return pa;case"bool":case"boolean":return xr;case"string":return Mr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Km(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=qm(s.type);if(s.times===void 0){const n=[],i=[];km(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Wr(s.settings)&&(t.settings={inTangents:Ji(s.settings.inTangents,Float32Array),outTangents:Ji(s.settings.outTangents,Float32Array)}),t}const Fi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(gh(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!gh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function gh(s){try{const e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Zm{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,i.onProgress!==void 0&&i.onProgress(d,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const jm=new Zm;class Ss{constructor(e){this.manager=e!==void 0?e:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ss.DEFAULT_MATERIAL_NAME="__DEFAULT";const Li={};class Jm extends Error{constructor(e,t){super(e),this.response=t}}class od extends Ss{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Fi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Li[e]!==void 0){Li[e].push({onLoad:t,onProgress:n,onError:i});return}Li[e]=[],Li[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ut("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Li[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let x=0;const p=new ReadableStream({start(m){_();function _(){h.read().then(({done:M,value:b})=>{if(M)m.close();else{x+=b.byteLength;const A=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let T=0,v=d.length;T<v;T++){const S=d[T];S.onProgress&&S.onProgress(A)}m.enqueue(b),_()}},M=>{m.error(M)})}}});return new Response(p)}else throw new Jm(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Fi.add(`file:${e}`,c);const d=Li[e];delete Li[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const d=Li[e];if(d===void 0)throw this.manager.itemError(e),c;delete Li[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Vs=new WeakMap;class Qm extends Ss{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Fi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Vs.get(a);h===void 0&&(h=[],Vs.set(a,h)),h.push({onLoad:t,onError:i})}return a}const o=ca("img");function l(){d(),t&&t(this);const h=Vs.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}Vs.delete(this),r.manager.itemEnd(e)}function c(h){d(),i&&i(h),Fi.remove(`image:${e}`);const u=Vs.get(this)||[];for(let f=0;f<u.length;f++){const g=u[f];g.onError&&g.onError(h)}Vs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class tf extends Ss{constructor(e){super(e)}load(e,t,n,i){const r=new un,a=new Qm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class sl extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class $m extends sl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Nl=new Mt,_h=new O,vh=new O;class ld{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ha,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;_h.setFromMatrixPosition(e.matrixWorld),t.position.copy(_h),vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nl,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===la||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const go=new O,_o=new ln,ci=new O;class nf extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(go,_o,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,_o,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(go,_o,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(go,_o,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const qi=new O,xh=new it,Mh=new it;class Dn extends nf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(Qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,xh,Mh),t.subVectors(Mh,xh)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class eg extends ld{constructor(){super(new Dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=hr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class tg extends sl{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new eg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class ng extends ld{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0}}class ig extends sl{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ng}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class cd extends nf{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class sg extends ld{constructor(){super(new cd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bo extends sl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new sg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ea{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Ul=new WeakMap;class rg extends Ss{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ut("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ut("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Fi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Ul.has(a)===!0?(i&&i(Ul.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Fi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ul.set(l,c),Fi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Fi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ws=-90,Xs=1;class Ic extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Dn(Ws,Xs,e,t);i.layers=this.layers,this.add(i);const r=new Dn(Ws,Xs,e,t);r.layers=this.layers,this.add(r);const a=new Dn(Ws,Xs,e,t);a.layers=this.layers,this.add(a);const o=new Dn(Ws,Xs,e,t);o.layers=this.layers,this.add(o);const l=new Dn(Ws,Xs,e,t);l.layers=this.layers,this.add(l);const c=new Dn(Ws,Xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===la)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ag extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const dd="\\[\\]\\.:\\/",og=new RegExp("["+dd+"]","g"),hd="[^"+dd+"]",lg="[^"+dd.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",hd),dg=/(WCOD+)?/.source.replace("WCOD",lg),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),fg=new RegExp("^"+cg+dg+hg+ug+"$"),pg=["material","materials","bones","map"];class mg{constructor(e,t,n){const i=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Bt{constructor(e,t,n){this.path=t,this.parsedPath=n||Bt.parseTrackName(t),this.node=Bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Bt.Composite(e,t,n):new Bt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(og,"")}static parseTrackName(e){const t=fg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);pg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Bt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Bt.Composite=mg;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const bh=new Mt;class sf{constructor(e,t,n=0,i=1/0){this.ray=new gr(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new td,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bh),this}intersectObject(e,t=!0,n=[]){return Dc(e,this,n,t),n.sort(yh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Dc(e[i],this,n,t);return n.sort(yh),n}}function yh(s,e){return s.distance-e.distance}function Dc(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Dc(r[a],e,t,!0)}}class Sh{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(wt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gg extends ua{constructor(e=10,t=10,n=4473924,i=8947848){n=new lt(n),i=new lt(i);const r=t/2,a=e/t,o=e/2,l=[],c=[];for(let u=0,f=0,g=-o;u<=t;u++,g+=a){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const x=u===r?n:i;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}const d=new Jt;d.setAttribute("position",new Rt(l,3)),d.setAttribute("color",new Rt(c,3));const h=new ns({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class rf extends rs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Eh(s,e,t,n){const i=_g(n);switch(t){case Iu:return s*e;case qc:return s*e/i.components*i.byteLength;case Kc:return s*e/i.components*i.byteLength;case vs:return s*e*2/i.components*i.byteLength;case Zc:return s*e*2/i.components*i.byteLength;case Du:return s*e*3/i.components*i.byteLength;case si:return s*e*4/i.components*i.byteLength;case jc:return s*e*4/i.components*i.byteLength;case No:case Uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case tc:case ic:return Math.max(s,16)*Math.max(e,8)/4;case ec:case nc:return Math.max(s,8)*Math.max(e,8)/2;case sc:case rc:case oc:case lc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ac:case Wo:case cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case dc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case hc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case uc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case fc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case mc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case gc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case _c:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case vc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case xc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case bc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case yc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Sc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ec:case Tc:case wc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Ac:case Rc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Xo:case Cc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _g(s){switch(s){case Hn:case Ru:return{byteLength:1,components:1};case ra:case Cu:case Mi:return{byteLength:2,components:1};case Xc:case Yc:return{byteLength:2,components:4};case xi:case Wc:case jn:return{byteLength:4,components:1};case Pu:case Lu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gc}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function af(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function vg(s){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(s.bindBuffer(c,o),h.length===0)s.bufferSubData(c,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,h[u]=x)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const x=h[f];s.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tg=`#ifdef USE_AOMAP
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
#endif`,wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ag=`#ifdef USE_BATCHING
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
#endif`,Rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Dg=`#ifdef USE_BUMPMAP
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hg=`#define PI 3.141592653589793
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
} // validated`,Vg=`vec3 transformedNormal = objectNormal;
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
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,Jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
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
}`,a_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c_=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,d_=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,h_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m_=`PhysicalMaterial material;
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
#endif`,g_=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,__=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,v_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,x_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R_=`#if defined( USE_POINTS_UV )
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
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I_=`#if defined( USE_MORPHCOLORS )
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
#endif`,D_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`#ifdef USE_MORPHTARGETS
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
#endif`,U_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,F_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G_=`#ifdef USE_NORMALMAP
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
#endif`,H_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const v0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x0=`uniform sampler2D t2D;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,T0=`#if DEPTH_PACKING == 3200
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
}`,w0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,O0=`#define MATCAP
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
}`,F0=`#define MATCAP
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
}`,k0=`#define NORMAL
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
}`,B0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,H0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,Y0=`uniform float size;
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
}`,q0=`uniform vec3 diffuse;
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
}`,K0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,j0=`uniform float rotation;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:xg,alphahash_pars_fragment:Mg,alphamap_fragment:bg,alphamap_pars_fragment:yg,alphatest_fragment:Sg,alphatest_pars_fragment:Eg,aomap_fragment:Tg,aomap_pars_fragment:wg,batching_pars_vertex:Ag,batching_vertex:Rg,begin_vertex:Cg,beginnormal_vertex:Pg,bsdfs:Lg,iridescence_fragment:Ig,bumpmap_pars_fragment:Dg,clipping_planes_fragment:Ng,clipping_planes_pars_fragment:Ug,clipping_planes_pars_vertex:Og,clipping_planes_vertex:Fg,color_fragment:kg,color_pars_fragment:Bg,color_pars_vertex:zg,color_vertex:Gg,common:Hg,defaultnormal_vertex:Vg,displacementmap_pars_vertex:Wg,displacementmap_vertex:Xg,emissivemap_fragment:Yg,emissivemap_pars_fragment:qg,colorspace_fragment:Kg,colorspace_pars_fragment:Zg,envmap_fragment:jg,envmap_common_pars_fragment:Jg,envmap_pars_fragment:Qg,envmap_pars_vertex:$g,envmap_physical_pars_fragment:d_,envmap_vertex:e_,fog_vertex:t_,fog_pars_vertex:n_,fog_fragment:i_,fog_pars_fragment:s_,gradientmap_pars_fragment:r_,lightmap_pars_fragment:a_,lights_lambert_fragment:o_,lights_lambert_pars_fragment:l_,lights_pars_begin:c_,lights_toon_fragment:h_,lights_toon_pars_fragment:u_,lights_phong_fragment:f_,lights_phong_pars_fragment:p_,lights_physical_fragment:m_,lights_physical_pars_fragment:g_,lights_fragment_begin:__,lights_fragment_maps:v_,lights_fragment_end:x_,lightprobes_pars_fragment:M_,logdepthbuf_fragment:b_,logdepthbuf_pars_fragment:y_,logdepthbuf_pars_vertex:S_,logdepthbuf_vertex:E_,map_fragment:T_,map_pars_fragment:w_,map_particle_fragment:A_,map_particle_pars_fragment:R_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:P_,morphinstance_vertex:L_,morphcolor_vertex:I_,morphnormal_vertex:D_,morphtarget_pars_vertex:N_,morphtarget_vertex:U_,normal_fragment_begin:O_,normal_fragment_maps:F_,normal_pars_fragment:k_,normal_pars_vertex:B_,normal_vertex:z_,normalmap_pars_fragment:G_,clearcoat_normal_fragment_begin:H_,clearcoat_normal_fragment_maps:V_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:X_,opaque_fragment:Y_,packing:q_,premultiplied_alpha_fragment:K_,project_vertex:Z_,dithering_fragment:j_,dithering_pars_fragment:J_,roughnessmap_fragment:Q_,roughnessmap_pars_fragment:$_,shadowmap_pars_fragment:e0,shadowmap_pars_vertex:t0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:a0,skinnormal_vertex:o0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:d0,tonemapping_pars_fragment:h0,transmission_fragment:u0,transmission_pars_fragment:f0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:_0,background_vert:v0,background_frag:x0,backgroundCube_vert:M0,backgroundCube_frag:b0,cube_vert:y0,cube_frag:S0,depth_vert:E0,depth_frag:T0,distance_vert:w0,distance_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:P0,linedashed_frag:L0,meshbasic_vert:I0,meshbasic_frag:D0,meshlambert_vert:N0,meshlambert_frag:U0,meshmatcap_vert:O0,meshmatcap_frag:F0,meshnormal_vert:k0,meshnormal_frag:B0,meshphong_vert:z0,meshphong_frag:G0,meshphysical_vert:H0,meshphysical_frag:V0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:Y0,points_frag:q0,shadow_vert:K0,shadow_frag:Z0,sprite_vert:j0,sprite_frag:J0},We={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},pi={basic:{uniforms:Pn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Pn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Pn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Pn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Pn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new lt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Pn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Pn([We.points,We.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Pn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Pn([We.common,We.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Pn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Pn([We.sprite,We.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Pn([We.common,We.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Pn([We.lights,We.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};pi.physical={uniforms:Pn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const vo={r:0,b:0,g:0},Q0=new Mt,of=new xt;of.set(-1,0,0,0,1,0,0,0,1);function $0(s,e,t,n,i,r){const a=new lt(0);let o=i===!0?0:1,l,c,d=null,h=0,u=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){const b=_.backgroundBlurriness>0;M=e.get(M,b)}return M}function g(_){let M=!1;const b=f(_);b===null?p(a,o):b&&b.isColor&&(p(b,1),M=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,M){const b=f(M);b&&b.isCubeTexture?(c===void 0&&(c=new ve(new Tt(1,1,1),new xs({name:"BackgroundCubeMaterial",uniforms:fr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(of),c.material.toneMapped=Lt.getTransfer(b.colorSpace)!==kt,(d!==b||h!==b.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,d=b,h=b.version,u=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ve(new _r(2,2),new xs({name:"BackgroundMaterial",uniforms:fr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Lt.getTransfer(b.colorSpace)!==kt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||h!==b.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=b,h=b.version,u=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,M){_.getRGB(vo,Qu(s)),t.buffers.color.setClear(vo.r,vo.g,vo.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:g,addToRenderList:x,dispose:m}}function ev(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(F,X,J,P,z){let K=!1;const V=h(F,P,J,X);r!==V&&(r=V,c(r.object)),K=f(F,P,J,z),K&&g(F,P,J,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,b(F,X,J,P),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return s.createVertexArray()}function c(F){return s.bindVertexArray(F)}function d(F){return s.deleteVertexArray(F)}function h(F,X,J,P){const z=P.wireframe===!0;let K=n[X.id];K===void 0&&(K={},n[X.id]=K);const V=F.isInstancedMesh===!0?F.id:0;let ce=K[V];ce===void 0&&(ce={},K[V]=ce);let G=ce[J.id];G===void 0&&(G={},ce[J.id]=G);let re=G[z];return re===void 0&&(re=u(l()),G[z]=re),re}function u(F){const X=[],J=[],P=[];for(let z=0;z<t;z++)X[z]=0,J[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:J,attributeDivisors:P,object:F,attributes:{},index:null}}function f(F,X,J,P){const z=r.attributes,K=X.attributes;let V=0;const ce=J.getAttributes();for(const G in ce)if(ce[G].location>=0){const k=z[G];let te=K[G];if(te===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(te=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(te=F.instanceColor)),k===void 0||k.attribute!==te||te&&k.data!==te.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function g(F,X,J,P){const z={},K=X.attributes;let V=0;const ce=J.getAttributes();for(const G in ce)if(ce[G].location>=0){let k=K[G];k===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(k=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(k=F.instanceColor));const te={};te.attribute=k,k&&k.data&&(te.data=k.data),z[G]=te,V++}r.attributes=z,r.attributesNum=V,r.index=P}function x(){const F=r.newAttributes;for(let X=0,J=F.length;X<J;X++)F[X]=0}function p(F){m(F,0)}function m(F,X){const J=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;J[F]=1,P[F]===0&&(s.enableVertexAttribArray(F),P[F]=1),z[F]!==X&&(s.vertexAttribDivisor(F,X),z[F]=X)}function _(){const F=r.newAttributes,X=r.enabledAttributes;for(let J=0,P=X.length;J<P;J++)X[J]!==F[J]&&(s.disableVertexAttribArray(J),X[J]=0)}function M(F,X,J,P,z,K,V){V===!0?s.vertexAttribIPointer(F,X,J,z,K):s.vertexAttribPointer(F,X,J,P,z,K)}function b(F,X,J,P){x();const z=P.attributes,K=J.getAttributes(),V=X.defaultAttributeValues;for(const ce in K){const G=K[ce];if(G.location>=0){let re=z[ce];if(re===void 0&&(ce==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),ce==="instanceColor"&&F.instanceColor&&(re=F.instanceColor)),re!==void 0){const k=re.normalized,te=re.itemSize,be=e.get(re);if(be===void 0)continue;const H=be.buffer,de=be.type,xe=be.bytesPerElement,Me=de===s.INT||de===s.UNSIGNED_INT||re.gpuType===Wc;if(re.isInterleavedBufferAttribute){const he=re.data,Se=he.isInterleavedBuffer===!0?he.stride:he.itemSize,He=re.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let we=0;we<G.locationSize;we++)m(G.location+we,he.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let we=0;we<G.locationSize;we++)p(G.location+we);s.bindBuffer(s.ARRAY_BUFFER,H);for(let we=0;we<G.locationSize;we++)M(G.location+we,te/G.locationSize,de,k,Se*xe,(He+te/G.locationSize*we)*xe,Me)}else{if(re.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)m(G.location+he,re.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let he=0;he<G.locationSize;he++)p(G.location+he);s.bindBuffer(s.ARRAY_BUFFER,H);for(let he=0;he<G.locationSize;he++)M(G.location+he,te/G.locationSize,de,k,te*xe,te/G.locationSize*he*xe,Me)}}else if(V!==void 0){const k=V[ce];if(k!==void 0)switch(k.length){case 2:s.vertexAttrib2fv(G.location,k);break;case 3:s.vertexAttrib3fv(G.location,k);break;case 4:s.vertexAttrib4fv(G.location,k);break;default:s.vertexAttrib1fv(G.location,k)}}}}_()}function A(){N();for(const F in n){const X=n[F];for(const J in X){const P=X[J];for(const z in P){const K=P[z];for(const V in K)d(K[V].object),delete K[V];delete P[z]}}delete n[F]}}function T(F){if(n[F.id]===void 0)return;const X=n[F.id];for(const J in X){const P=X[J];for(const z in P){const K=P[z];for(const V in K)d(K[V].object),delete K[V];delete P[z]}}delete n[F.id]}function v(F){for(const X in n){const J=n[X];for(const P in J){const z=J[P];if(z[F.id]===void 0)continue;const K=z[F.id];for(const V in K)d(K[V].object),delete K[V];delete z[F.id]}}}function S(F){for(const X in n){const J=n[X],P=F.isInstancedMesh===!0?F.id:0,z=J[P];if(z!==void 0){for(const K in z){const V=z[K];for(const ce in V)d(V[ce].object),delete V[ce];delete z[K]}delete J[P],Object.keys(J).length===0&&delete n[X]}}}function N(){L(),a=!0,r!==i&&(r=i,c(r.object))}function L(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function tv(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(s.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];t.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function nv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(v){return!(v!==si&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Hn&&v!==jn&&!S&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(ut("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,maxSamples:A,samples:T}}function iv(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Ni,o=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=s.get(h);if(!i||g===null||g.length===0||r&&!p)r?d(null):c();else{const _=r?0:n,M=_*4;let b=m.clippingState||null;l.value=b,b=d(g,u,M,f);for(let A=0;A!==M;++A)b[A]=t[A];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,g){const x=h!==null?h.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=f+x*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,b=f;M!==x;++M,b+=4)a.copy(h[M]).applyMatrix4(_,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}class ud extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Zu(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Tt(5,5,5),r=new xs({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:ir});r.uniforms.tEquirect.value=t;const a=new ve(i,r),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=bn),new Ic(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}const Th=256,sv=3,rv=20,lf=256,cf=16,av=3,ov=new O,lv=new lt;class el{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ic(1,10,null),this._boxMesh=new ve(new Tt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){const{size:a=256,position:o=ov}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(lv));const p=new Ic(n,i,d);return p.position.copy(o),p.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Th,zu(e))}_fromTexture(e,t){e.mapping===lr||e.mapping===sa?this._setSize(e.image.length===0?Th:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=wh(e,!1,!1),n=Math.log2(e)-sv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===lr||e.mapping===sa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ah()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cv(),this._integrationMaterial=dv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cf);for(let a=0;a<=n;a++){const o=el.lodToRoughness(a,n);if(a>n-av)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(lf*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hv());const n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}}function wh(s,e,t){return new ud(s,{minFilter:gi,generateMipmaps:e,type:Mi,colorSpace:Wn,depthBuffer:t})}function Oa(s,e,t){return new xs({name:s,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:On,blending:ir,depthTest:!1,depthWrite:!1})}function cv(){return Oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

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
	`)}function dv(){return Oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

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
	`)}function hv(){return Oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rv}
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
	`)}function Ah(){return Oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rh(){return Oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function uv(s){let e=new WeakMap,t=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Io||f===ol)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const x=new ud(g.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===Io||f===ol,x=f===lr||f===sa;if(g||x){let p=t.get(u);const m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new el(s)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{const _=u.image;return g&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new el(s)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",d),p.texture):null}}}return u}function o(u,f){return f===Io?u.mapping=lr:f===ol&&(u.mapping=sa),u}function l(u){let f=0;const g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:h}}function fv(s){const e={};function t(n){if(e[n]!==void 0)return e[n];const i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&sr("WebGLRenderer: "+n+" extension not supported."),i}}}function pv(s,e,t,n){const i={},r=new WeakMap,a=new FinalizationRegistry(g=>delete i[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete i[g.id],a.unregister(g);const x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function d(g){const x=g.attributes;for(const p in x)e.update(x[p],s.ARRAY_BUFFER)}function h(g){const x=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const _=x!==null?x.array.length:p.array.length/3-1,M=p.count>=65535?Wu:Vu,b=new M(Math.ceil(_/3)*6,1),A=b.array;if(x!==null){const v=x.array;m=x.version;for(let S=0,N=0;S<_;S+=3){const L=v[S+0],F=v[S+1],X=v[S+2];A[N++]=L,A[N++]=F,A[N++]=F,A[N++]=X,A[N++]=X,A[N++]=L}}else{m=p.version;for(let v=0,S=0;v<_;v+=3){const N=v+0,L=v+1,F=v+2;A[S++]=N,A[S++]=L,A[S++]=L,A[S++]=F,A[S++]=F,A[S++]=N}}b.version=m;const T=r.get(g);T&&e.remove(T),r.set(g,b)}function u(g){const x=r.get(g);if(x){const p=g.index;p!==null&&x.version<p.version&&h(g)}else h(g);return r.get(g)}function f(){for(const g in i){const x=i[g].deref();x!==void 0&&l(x)}}return{get:c,update:d,getWireframeAttribute:u,dispose:f}}function mv(s,e,t){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){s.drawElements(n,u,r,h*a),t.update(u,n,1)}function c(h,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,h*a,f),t.update(u,n,f))}function d(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function gv(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function _v(s,e,t){const n=new WeakMap,i=new Ht;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let N=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),x===!0&&(M=3);let b=o.attributes.position.count*M,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const T=new Float32Array(b*A*4*h),v=new Gu(T,b,A,h);v.type=jn,v.needsUpdate=!0;const S=M*4;for(let L=0;L<h;L++){const F=p[L],X=m[L],J=_[L],P=b*A*4*L;for(let z=0;z<F.count;z++){const K=z*S;f===!0&&(i.fromBufferAttribute(F,z),T[P+K+0]=i.x,T[P+K+1]=i.y,T[P+K+2]=i.z,T[P+K+3]=0),g===!0&&(i.fromBufferAttribute(X,z),T[P+K+4]=i.x,T[P+K+5]=i.y,T[P+K+6]=i.z,T[P+K+7]=0),x===!0&&(i.fromBufferAttribute(J,z),T[P+K+8]=i.x,T[P+K+9]=i.y,T[P+K+10]=i.z,T[P+K+11]=J.itemSize===4?i.w:1)}}u={count:h,texture:v,size:new it(b,A)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function vv(s,e,t,n,i){let r=new WeakMap;function a(c){const d=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const xv={[Mu]:"LINEAR_TONE_MAPPING",[bu]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[Vc]:"ACES_FILMIC_TONE_MAPPING",[Eu]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[Su]:"CUSTOM_TONE_MAPPING"};function Mv(s,e,t,n,i,r){const a=new _i(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new Jt;d.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Rt([0,2,0,0,2,0],2));const h=new Dm({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ve(d,h),f=new cd(-1,1,1,-1,0,1);let g=null,x=null,p=!1,m,_=null,M=[],b=!1;this.setSize=function(A,T){a.setSize(A,T),o!==null&&o.setSize(A,T),l!==null&&l.setSize(A,T);for(let v=0;v<M.length;v++){const S=M[v];S.setSize&&S.setSize(A,T)}},this.setEffects=function(A){M=A,b=M.length>0&&M[0].isRenderPass===!0;const T=a.width,v=a.height;M.length>0&&o===null&&(o=new _i(T,v,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new _i(T,v,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));const S=i===!0&&M.some(N=>N.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ur(T,v),r===!0&&(c.format=ts,c.type=dr)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let N=0;N<M.length;N++){const L=M[N];L.setSize&&L.setSize(T,v),S&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(A,T){if(p||A.toneMapping===ki&&M.length===0)return!1;if(_=T,T!==null){const v=T.width,S=T.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return b===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=ki,!0},this.hasRenderPass=function(){return b},this.end=function(A,T){A.toneMapping=m,p=!0;let v=a,S=o;for(let N=0;N<M.length;N++){const L=M[N];L.enabled!==!1&&(L.render(A,S,v,T),L.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(g!==A.outputColorSpace||x!==A.toneMapping){g=A.outputColorSpace,x=A.toneMapping,h.defines={},Lt.getTransfer(g)===kt&&(h.defines.SRGB_TRANSFER="");const N=xv[x];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(_),A.render(u,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}const df=new un,hf=new ur(1,1),uf=new ju(1),ff=new Gu,pf=new im,mf=new Zu,Ch=[],Ph=[],Lh=new Float32Array(16),Ih=new Float32Array(9),Dh=new Float32Array(4);function br(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Ch[i];if(r===void 0&&(r=new Float32Array(i),Ch[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function fn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function pn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function rl(s,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function bv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function yv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2fv(this.addr,e),pn(t,e)}}function Sv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;s.uniform3fv(this.addr,e),pn(t,e)}}function Ev(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4fv(this.addr,e),pn(t,e)}}function Tv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;Dh.set(n),s.uniformMatrix2fv(this.addr,!1,Dh),pn(t,n)}}function wv(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;Ih.set(n),s.uniformMatrix3fv(this.addr,!1,Ih),pn(t,n)}}function Av(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(fn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),pn(t,e)}else{if(fn(t,n))return;Lh.set(n),s.uniformMatrix4fv(this.addr,!1,Lh),pn(t,n)}}function Rv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Cv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2iv(this.addr,e),pn(t,e)}}function Pv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3iv(this.addr,e),pn(t,e)}}function Lv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4iv(this.addr,e),pn(t,e)}}function Iv(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Dv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2uiv(this.addr,e),pn(t,e)}}function Nv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3uiv(this.addr,e),pn(t,e)}}function Uv(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4uiv(this.addr,e),pn(t,e)}}function al(s){return s.version===0&&(s.compareFunction=Fu,s.needsUpdate=!0),s}function Ov(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=al(hf):r=df,t.setTexture2D(e||r,i)}function Fv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||pf,i)}function kv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=al(uf):r=mf,t.setTextureCube(e||r,i)}function Bv(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||ff,i)}function zv(s){switch(s){case 5126:return bv;case 35664:return yv;case 35665:return Sv;case 35666:return Ev;case 35674:return Tv;case 35675:return wv;case 35676:return Av;case 5124:case 35670:return Rv;case 35667:case 35671:return Cv;case 35668:case 35672:return Pv;case 35669:case 35673:return Lv;case 5125:return Iv;case 36294:return Dv;case 36295:return Nv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Ov;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Bv}}function Gv(s,e){s.uniform1fv(this.addr,e)}function Hv(s,e){const t=br(e,this.size,2);s.uniform2fv(this.addr,t)}function Vv(s,e){const t=br(e,this.size,3);s.uniform3fv(this.addr,t)}function Wv(s,e){const t=br(e,this.size,4);s.uniform4fv(this.addr,t)}function Xv(s,e){const t=br(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Yv(s,e){const t=br(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function qv(s,e){const t=br(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Kv(s,e){s.uniform1iv(this.addr,e)}function Zv(s,e){s.uniform2iv(this.addr,e)}function jv(s,e){s.uniform3iv(this.addr,e)}function Jv(s,e){s.uniform4iv(this.addr,e)}function Qv(s,e){s.uniform1uiv(this.addr,e)}function $v(s,e){s.uniform2uiv(this.addr,e)}function ex(s,e){s.uniform3uiv(this.addr,e)}function tx(s,e){s.uniform4uiv(this.addr,e)}function nx(s,e,t){const n=this.cache,i=e.length,r=rl(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=al(hf):a=df;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function ix(s,e,t){const n=this.cache,i=e.length,r=rl(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||pf,r[a])}function sx(s,e,t){const n=this.cache,i=e.length,r=rl(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=al(uf):a=mf;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function rx(s,e,t){const n=this.cache,i=e.length,r=rl(t,i);fn(n,r)||(s.uniform1iv(this.addr,r),pn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||ff,r[a])}function ax(s){switch(s){case 5126:return Gv;case 35664:return Hv;case 35665:return Vv;case 35666:return Wv;case 35674:return Xv;case 35675:return Yv;case 35676:return qv;case 5124:case 35670:return Kv;case 35667:case 35671:return Zv;case 35668:case 35672:return jv;case 35669:case 35673:return Jv;case 5125:return Qv;case 36294:return $v;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}class ox{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zv(t.type)}}class lx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ax(t.type)}}class cx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Ol=/(\w+)(\])?(\[|\.)?/g;function Nh(s,e){s.seq.push(e),s.map[e.id]=e}function dx(s,e,t){const n=s.name,i=n.length;for(Ol.lastIndex=0;;){const r=Ol.exec(n),a=Ol.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Nh(t,c===void 0?new ox(o,s,e):new lx(o,s,e));break}else{let h=t.map[o];h===void 0&&(h=new cx(o),Nh(t,h)),t=h}}}class zo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);dx(o,l,this)}const i=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function Uh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const hx=37297;let ux=0;function fx(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Oh=new xt;function px(s){Lt._getMatrix(Oh,Lt.workingColorSpace,s);const e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(Lt.getTransfer(s)){case qo:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Fh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fx(s.getShaderSource(e),o)}else return r}function mx(s,e){const t=px(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const gx={[Mu]:"Linear",[bu]:"Reinhard",[yu]:"Cineon",[Vc]:"ACESFilmic",[Eu]:"AgX",[Tu]:"Neutral",[Su]:"Custom"};function _x(s,e){const t=gx[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const xo=new O;function vx(){Lt.getLuminanceCoefficients(xo);const s=xo.x.toFixed(4),e=xo.y.toFixed(4),t=xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Mx(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bx(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Xr(s){return s!==""}function kh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(s){return s.replace(yx,Sx)}function Sx(s,e){const t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nc(t)}const Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(s){return s.replace(Ex,Tx)}function Tx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gh(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const wx={[jr]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function Ax(s){return wx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Rx={[sa]:"ENVMAP_MODE_REFRACTION"};function Cx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Rx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Px={[Hc]:"ENVMAP_BLENDING_MULTIPLY",[xp]:"ENVMAP_BLENDING_MIX",[Mp]:"ENVMAP_BLENDING_ADD"};function Lx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Px[s.combine]||"ENVMAP_BLENDING_NONE"}function Ix(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Ax(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Cx(t),h=Lx(t),u=xx(t),f=Mx(r),g=i.createProgram();let x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(x=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?Et.tonemapping_pars_fragment:"",t.toneMapping!==ki?_x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,mx("linearToOutputTexel",t.outputColorSpace),vx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xr).join(`
`)),a=Nc(a),a=kh(a,t),a=Bh(a,t),o=Nc(o),o=kh(o,t),o=Bh(o,t),a=zh(a),o=zh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Id?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Id?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=m+x+a,M=m+p+o,b=Uh(i,i.VERTEX_SHADER,_),A=Uh(i,i.FRAGMENT_SHADER,M);i.attachShader(g,b),i.attachShader(g,A),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function T(L){if(s.debug.checkShaderErrors){const F=i.getProgramInfoLog(g)||"",X=i.getShaderInfoLog(b)||"",J=i.getShaderInfoLog(A)||"",P=F.trim(),z=X.trim(),K=J.trim();let V=!0,ce=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,b,A);else{const G=Fh(i,b,"vertex"),re=Fh(i,A,"fragment");mt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+G+`
`+re)}else P!==""?ut("WebGLProgram: Program Info Log:",P):(z===""||K==="")&&(ce=!1);ce&&(L.diagnostics={runnable:V,programLog:P,vertexShader:{log:z,prefix:x},fragmentShader:{log:K,prefix:p}})}i.deleteShader(b),i.deleteShader(A),v=new zo(i,g),S=bx(i,g)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(g,hx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ux++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=A,this}let Dx=0;class Nx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ux(e),t.set(e,n)),n}}class Ux{constructor(e){this.id=Dx++,this.code=e,this.usedTimes=0}}function Ox(s){return s===vs||s===Wo||s===Xo}function Fx(s,e,t,n,i,r){const a=new td,o=new Nx,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,N,L,F,X){const J=L.fog,P=F.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,V=e.get(v.envMap||z,K),ce=u[v.type];let G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&ut("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));const re=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,k=re!==void 0?re.length:0;let te=0;P.morphAttributes.position!==void 0&&(te=1),P.morphAttributes.normal!==void 0&&(te=2),P.morphAttributes.color!==void 0&&(te=3);let be,H,de,xe;if(ce){const ze=pi[ce];be=ze.vertexShader,H=ze.fragmentShader}else{be=v.vertexShader,H=v.fragmentShader;const ze=o.getVertexShaderStage(v),Dt=o.getFragmentShaderStage(v);o.update(v,ze,Dt),de=ze.id,xe=Dt.id}const Me=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),Se=F.isInstancedMesh===!0,He=F.isBatchedMesh===!0,we=!!v.map,Fe=!!v.matcap,Te=!!V,Ne=Te&&V.isPMREMTexture===!0,Xe=!!v.aoMap,Ze=!!v.lightMap,Ie=!!v.bumpMap&&v.wireframe===!1,Ee=!!v.normalMap,Qe=!!v.displacementMap,st=!!v.emissiveMap,je=!!v.metalnessMap,ke=!!v.roughnessMap,qe=v.anisotropy>0,U=v.clearcoat>0,ht=v.diffuseRoughness>0,Ke=v.dispersion>0,le=v.retroreflectivity>0,Q=v.iridescence>0,Le=v.sheen>0,pe=v.transmission>0,me=qe&&!!v.anisotropyMap,R=U&&!!v.clearcoatMap,y=U&&!!v.clearcoatNormalMap,W=U&&!!v.clearcoatRoughnessMap,fe=ht&&!!v.diffuseRoughnessMap,ne=Q&&!!v.iridescenceMap,_e=Q&&!!v.iridescenceThicknessMap,se=Le&&!!v.sheenColorMap,Z=Le&&!!v.sheenRoughnessMap,$=!!v.specularMap,ye=!!v.specularColorMap,D=!!v.specularIntensityMap,ue=pe&&!!v.transmissionMap,oe=pe&&!!v.thicknessMap,Ce=!!v.gradientMap,Pe=!!v.alphaMap,De=v.alphaTest>0,Je=!!v.alphaHash,vt=!!v.extensions;let Re=ki;v.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Re=s.toneMapping);const rt=Ne?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,gt={shaderID:ce,shaderType:v.type,shaderName:v.name,vertexShader:be,fragmentShader:H,defines:v.defines,customVertexShaderID:de,customFragmentShaderID:xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:He,batchingColor:He&&F._colorsTexture!==null,instancing:Se,instancingColor:Se&&F.instanceColor!==null,instancingMorph:Se&&F.morphTexture!==null,outputColorSpace:Me===null?s.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Lt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:we,matcap:Fe,envMap:Te,envMapMode:Te&&V.mapping,envMapPMREM:Ne,envMapMaxLod:Ne?rt.length-1:null,envMapSize:Ne?rt[0].width:null,aoMap:Xe,lightMap:Ze,bumpMap:Ie,normalMap:Ee,displacementMap:Qe,emissiveMap:st,normalMapObjectSpace:Ee&&v.normalMapType===Tp,normalMapTangentSpace:Ee&&v.normalMapType===Yo,packedNormalMap:Ee&&v.normalMapType===Yo&&Ox(v.normalMap.format),metalnessMap:je,roughnessMap:ke,anisotropy:qe,anisotropyMap:me,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:W,diffuseRoughness:ht,diffuseRoughnessMap:fe,dispersion:Ke,retroreflection:le,iridescence:Q,iridescenceMap:ne,iridescenceThicknessMap:_e,sheen:Le,sheenColorMap:se,sheenRoughnessMap:Z,specularMap:$,specularColorMap:ye,specularIntensityMap:D,transmission:pe,transmissionMap:ue,thicknessMap:oe,gradientMap:Ce,opaque:v.transparent===!1&&v.blending===Jr&&v.alphaToCoverage===!1,alphaMap:Pe,alphaTest:De,alphaHash:Je,combine:v.combine,mapUv:we&&f(v.map.channel),aoMapUv:Xe&&f(v.aoMap.channel),lightMapUv:Ze&&f(v.lightMap.channel),bumpMapUv:Ie&&f(v.bumpMap.channel),normalMapUv:Ee&&f(v.normalMap.channel),displacementMapUv:Qe&&f(v.displacementMap.channel),emissiveMapUv:st&&f(v.emissiveMap.channel),metalnessMapUv:je&&f(v.metalnessMap.channel),roughnessMapUv:ke&&f(v.roughnessMap.channel),anisotropyMapUv:me&&f(v.anisotropyMap.channel),clearcoatMapUv:R&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:se&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(v.sheenRoughnessMap.channel),specularMapUv:$&&f(v.specularMap.channel),specularColorMapUv:ye&&f(v.specularColorMap.channel),specularIntensityMapUv:D&&f(v.specularIntensityMap.channel),transmissionMapUv:ue&&f(v.transmissionMap.channel),thicknessMapUv:oe&&f(v.thicknessMap.channel),alphaMapUv:Pe&&f(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ee||qe),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(we||Pe),fog:!!J,useFog:v.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&Ee===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:X.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:Re,decodeVideoTexture:we&&v.map.isVideoTexture===!0&&Lt.getTransfer(v.map.colorSpace)===kt,decodeVideoTextureEmissive:st&&v.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(v.emissiveMap.colorSpace)===kt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Kn,flipSided:v.side===On,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:vt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&v.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return gt.vertexUv1s=l.has(1),gt.vertexUv2s=l.has(2),gt.vertexUv3s=l.has(3),l.clear(),gt}function x(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)S.push(N),S.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(p(S,v),m(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const S=u[v.type];let N;if(S){const L=pi[S];N=Pm.clone(L.uniforms)}else N=v.uniforms;return N}function M(v,S){let N=d.get(S);return N!==void 0?++N.usedTimes:(N=new Ix(s,S,v,i),c.push(N),d.set(S,N)),N}function b(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),d.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:T}}function kx(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Bx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Hh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Vh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,x,p,m){let _=s[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:m},s[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=g,_.materialVariant=a(u),_.groupOrder=x,_.renderOrder=u.renderOrder,_.z=p,_.group=m),e++,_}function l(u,f,g,x,p,m,_){_.reversedDepth===!0&&(p=-p);const M=o(u,f,g,x,p,m);g.transmission>0?n.push(M):g.transparent===!0?i.push(M):t.push(M)}function c(u,f,g,x,p,m){const _=o(u,f,g,x,p,m);g.transmission>0?n.unshift(_):g.transparent===!0?i.unshift(_):t.unshift(_)}function d(u,f){t.length>1&&t.sort(u||Bx),n.length>1&&n.sort(f||Hh),i.length>1&&i.sort(f||Hh)}function h(){for(let u=e,f=s.length;u<f;u++){const g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:h,sort:d}}function zx(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Vh,s.set(n,[a])):i>=r.length?(a=new Vh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function Gx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new lt};break;case"SpotLight":t={position:new O,direction:new O,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[e.id]=t,t}}}function Hx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Vx=0;function Wx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Xx(s){const e=new Gx,t=Hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);const i=new O,r=new Mt,a=new Mt;function o(c){let d=0,h=0,u=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,_=0,M=0,b=0,A=0,T=0,v=0,S=0,N=0,L=0;c.sort(Wx);for(let X=0,J=c.length;X<J;X++){const P=c[X],z=P.color,K=P.intensity,V=P.distance;let ce=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===vs?ce=P.shadow.map.texture:ce=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)d+=z.r*K,h+=z.g*K,u+=z.b*K;else if(P.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(P.sh.coefficients[G],K);L++}else if(P.isSunLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const re=P.shadow,k=t.get(P);k.shadowIntensity=re.intensity,k.shadowBias=re.bias,k.shadowNormalBias=re.normalBias,k.shadowRadius=re.radius,k.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[g]=k,n.sunShadowMap[g]=ce;const te=re.getViewportCount();for(let be=0;be<te;be++)n.sunShadowMatrix[x+be]=re.getMatrix(be),n.sunShadowCascade[x+be]=re._cascadeData[be];x+=te,g++}n.sun[f]=G,f++}else if(P.isDirectionalLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const re=P.shadow,k=t.get(P);k.shadowIntensity=re.intensity,k.shadowBias=re.bias,k.shadowNormalBias=re.normalBias,k.shadowRadius=re.radius,k.shadowMapSize=re.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=ce,n.directionalShadowMatrix[p]=P.shadow.matrix,A++}n.directional[p]=G,p++}else if(P.isSpotLight){const G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(z).multiplyScalar(K),G.distance=V,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,n.spot[_]=G;const re=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,re.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[_]=re.matrix,P.castShadow){const k=t.get(P);k.shadowIntensity=re.intensity,k.shadowBias=re.bias,k.shadowNormalBias=re.normalBias,k.shadowRadius=re.radius,k.shadowMapSize=re.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=ce,v++}_++}else if(P.isRectAreaLight){const G=e.get(P);G.color.copy(z).multiplyScalar(K),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=G,M++}else if(P.isPointLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const re=P.shadow,k=t.get(P);k.shadowIntensity=re.intensity,k.shadowBias=re.bias,k.shadowNormalBias=re.normalBias,k.shadowRadius=re.radius,k.shadowMapSize=re.mapSize,k.shadowCameraNear=re.camera.near,k.shadowCameraFar=re.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=ce,n.pointShadowMatrix[m]=P.shadow.matrix,T++}n.point[m]=G,m++}else if(P.isHemisphereLight){const G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(K),G.groundColor.copy(P.groundColor).multiplyScalar(K),n.hemi[b]=G,b++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const F=n.hash;(F.sunLength!==f||F.directionalLength!==p||F.pointLength!==m||F.spotLength!==_||F.rectAreaLength!==M||F.hemiLength!==b||F.numSunShadows!==g||F.numDirectionalShadows!==A||F.numPointShadows!==T||F.numSpotShadows!==v||F.numSpotMaps!==S||F.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=m,n.hemi.length=b,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+S-N,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,F.sunLength=f,F.directionalLength=p,F.pointLength=m,F.spotLength=_,F.rectAreaLength=M,F.hemiLength=b,F.numSunShadows=g,F.numDirectionalShadows=A,F.numPointShadows=T,F.numSpotShadows=v,F.numSpotMaps=S,F.numLightProbes=L,n.version=Vx++)}function l(c,d){let h=0,u=0,f=0,g=0,x=0,p=0;const m=d.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){const b=c[_];if(b.isSunLight){const A=n.sun[h];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),h++}else if(b.isDirectionalLight){const A=n.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),u++}else if(b.isSpotLight){const A=n.spot[g];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(m),g++}else if(b.isRectAreaLight){const A=n.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Wh(s){const e=new Xx(s),t=[],n=[],i=[];function r(h){d.camera=h,t.length=0,n.length=0,i.length=0}function a(h){h.isLightProbeGrid?i.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),i.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Yx(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Wh(s),e.set(i,[o])):r>=a.length?(o=new Wh(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`,Zx=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],jx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Xh=new Mt,Or=new O,Fl=new O;function Jx(s,e,t){let n=new ha;const i=new it,r=new it,a=new Ht,o=new Um,l=new Om,c={},d=t.maxTextureSize,h={[is]:On,[On]:is,[Kn]:Kn},u=new xs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:qx,fragmentShader:Kx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Jt;g.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ve(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jr;let m=this.type;this.render=function(T,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===ep&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jr);const N=s.getRenderTarget(),L=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),X=s.state;X.setBlending(ir),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const J=m!==this.type;J&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=T.length;P<z;P++){const K=T[P],V=K.shadow;if(V===void 0){ut("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const ce=V.getFrameExtents();i.multiply(ce),r.copy(V.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/ce.x),i.x=r.x*ce.x,V.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/ce.y),i.y=r.y*ce.y,V.mapSize.y=r.y));const G=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=G,V.map===null||J===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Hr){if(K.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new _i(i.x,i.y,{format:vs,type:Mi,minFilter:bn,magFilter:bn,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new ur(i.x,i.y,jn),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=ss,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=hn,V.map.depthTexture.magFilter=hn}else K.isPointLight?(V.map=new ud(i.x),V.map.depthTexture=new ju(i.x,xi)):(V.map=new _i(i.x,i.y),V.map.depthTexture=new ur(i.x,i.y,xi)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=ss,this.type===jr?(V.map.depthTexture.compareFunction=G?Ou:Uu,V.map.depthTexture.minFilter=bn,V.map.depthTexture.magFilter=bn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=hn,V.map.depthTexture.magFilter=hn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);const re=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,S);const k=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:S.layers;for(let te=0;te<re;te++){const be=V.getCamera(te);if(K.isPointLight){const H=V.camera,de=V.matrix,xe=K.distance||H.far;xe!==H.far&&(H.far=xe,H.updateProjectionMatrix()),Or.setFromMatrixPosition(K.matrixWorld),H.position.copy(Or),Fl.copy(H.position),Fl.add(Zx[te]),H.up.copy(jx[te]),H.lookAt(Fl),H.updateMatrixWorld(),de.makeTranslation(-Or.x,-Or.y,-Or.z),Xh.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Xh,H.coordinateSystem,H.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,te),s.clear();else{te===0&&(s.setRenderTarget(V.map),s.clear());const H=V.getViewport(te);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),X.viewport(a)}n=V.getFrustum(te),b(v,S,be,K,k,this.type)}V.isPointLightShadow!==!0&&this.type===Hr&&_(V,S),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(N,L,F)};function _(T,v){const S=e.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new _i(i.x,i.y,{format:vs,type:Mi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(v,null,S,u,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(v,null,S,f,x,null)}function M(T,v,S,N){let L=null;const F=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)L=F;else if(L=S.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const X=L.uuid,J=v.uuid;let P=c[X];P===void 0&&(P={},c[X]=P);let z=P[J];z===void 0&&(z=L.clone(),P[J]=z,v.addEventListener("dispose",A)),L=z}if(L.visible=v.visible,L.wireframe=v.wireframe,N===Hr?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:h[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,S.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const X=s.properties.get(L);X.light=S}return L}function b(T,v,S,N,L,F){if(T.visible===!1)return;if(T.layers.test(L)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&F===Hr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const P=e.update(T),z=T.material;if(Array.isArray(z)){const K=P.groups;for(let V=0,ce=K.length;V<ce;V++){const G=K[V],re=z[G.materialIndex];if(re&&re.visible){const k=M(T,re,N,F);T.onBeforeShadow(s,T,v,S,P,k,G),s.renderBufferDirect(S,null,P,k,T,G),T.onAfterShadow(s,T,v,S,P,k,G)}}}else if(z.visible){const K=M(T,z,N,F);T.onBeforeShadow(s,T,v,S,P,K,null),s.renderBufferDirect(S,null,P,K,T,null),T.onAfterShadow(s,T,v,S,P,K,null)}}const J=T.children;for(let P=0,z=J.length;P<z;P++)b(J[P],v,S,N,L,F)}function A(T){T.target.removeEventListener("dispose",A);for(const S in c){const N=c[S],L=T.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function Qx(s,e){function t(){let D=!1;const ue=new Ht;let oe=null;const Ce=new Ht(0,0,0,0);return{setMask:function(Pe){oe!==Pe&&!D&&(s.colorMask(Pe,Pe,Pe,Pe),oe=Pe)},setLocked:function(Pe){D=Pe},setClear:function(Pe,De,Je,vt,Re){Re===!0&&(Pe*=vt,De*=vt,Je*=vt),ue.set(Pe,De,Je,vt),Ce.equals(ue)===!1&&(s.clearColor(Pe,De,Je,vt),Ce.copy(ue))},reset:function(){D=!1,oe=null,Ce.set(-1,0,0,0)}}}function n(){let D=!1,ue=!1,oe=null,Ce=null,Pe=null;return{setReversed:function(De){if(ue!==De){const Je=e.get("EXT_clip_control");De?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ue=De;const vt=Pe;Pe=null,this.setClear(vt)}},getReversed:function(){return ue},setTest:function(De){De?he(s.DEPTH_TEST):Se(s.DEPTH_TEST)},setMask:function(De){oe!==De&&!D&&(s.depthMask(De),oe=De)},setFunc:function(De){if(ue&&(De=Op[De]),Ce!==De){switch(De){case ql:s.depthFunc(s.NEVER);break;case Kl:s.depthFunc(s.ALWAYS);break;case Zl:s.depthFunc(s.LESS);break;case ia:s.depthFunc(s.LEQUAL);break;case jl:s.depthFunc(s.EQUAL);break;case Jl:s.depthFunc(s.GEQUAL);break;case Ql:s.depthFunc(s.GREATER);break;case $l:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=De}},setLocked:function(De){D=De},setClear:function(De){Pe!==De&&(Pe=De,ue&&(De=1-De),s.clearDepth(De))},reset:function(){D=!1,oe=null,Ce=null,Pe=null,ue=!1}}}function i(){let D=!1,ue=null,oe=null,Ce=null,Pe=null,De=null,Je=null,vt=null,Re=null;return{setTest:function(rt){D||(rt?he(s.STENCIL_TEST):Se(s.STENCIL_TEST))},setMask:function(rt){ue!==rt&&!D&&(s.stencilMask(rt),ue=rt)},setFunc:function(rt,gt,ze){(oe!==rt||Ce!==gt||Pe!==ze)&&(s.stencilFunc(rt,gt,ze),oe=rt,Ce=gt,Pe=ze)},setOp:function(rt,gt,ze){(De!==rt||Je!==gt||vt!==ze)&&(s.stencilOp(rt,gt,ze),De=rt,Je=gt,vt=ze)},setLocked:function(rt){D=rt},setClear:function(rt){Re!==rt&&(s.clearStencil(rt),Re=rt)},reset:function(){D=!1,ue=null,oe=null,Ce=null,Pe=null,De=null,Je=null,vt=null,Re=null}}}const r=new t,a=new n,o=new i;let l={};const c=new WeakMap;let d={},h={},u={},f=new WeakMap,g=[],x=null,p=!1,m=null,_=null,M=null,b=null,A=null,T=null,v=null,S=new lt(0,0,0),N=0,L=!1,F=null,X=null,J=null,P=null,z=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,ce=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(G)[1]),V=ce>=1):G.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),V=ce>=2);let re=null,k={};const te=s.getParameter(s.SCISSOR_BOX),be=s.getParameter(s.VIEWPORT),H=new Ht().fromArray(te),de=new Ht().fromArray(be);function xe(D,ue,oe,Ce){const Pe=new Uint8Array(4),De=s.createTexture();s.bindTexture(D,De),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Je=0;Je<oe;Je++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,Pe):s.texImage2D(ue+Je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pe);return De}const Me={};Me[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),Me[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Me[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(s.DEPTH_TEST),a.setFunc(ia),Ie(!1),Ee(Sd),he(s.CULL_FACE),Xe(ir);function he(D){d[D]!==!0&&(s.enable(D),d[D]=!0)}function Se(D){d[D]!==!1&&(s.disable(D),d[D]=!1)}function He(D,ue){return u[D]!==ue?(s.bindFramebuffer(D,ue),u[D]=ue,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ue),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ue),!0):!1}function we(D,ue){let oe=g,Ce=!1;if(D){oe=f.get(ue),oe===void 0&&(oe=[],f.set(ue,oe));const Pe=D.textures;if(oe.length!==Pe.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let De=0,Je=Pe.length;De<Je;De++)oe[De]=s.COLOR_ATTACHMENT0+De;oe.length=Pe.length,Ce=!0}}else oe[0]!==s.BACK&&(oe[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(oe)}function Fe(D){return x!==D?(s.useProgram(D),x=D,!0):!1}const Te={[Zs]:s.FUNC_ADD,[np]:s.FUNC_SUBTRACT,[ip]:s.FUNC_REVERSE_SUBTRACT};Te[sp]=s.MIN,Te[rp]=s.MAX;const Ne={[ap]:s.ZERO,[op]:s.ONE,[lp]:s.SRC_COLOR,[vu]:s.SRC_ALPHA,[pp]:s.SRC_ALPHA_SATURATE,[up]:s.DST_COLOR,[dp]:s.DST_ALPHA,[cp]:s.ONE_MINUS_SRC_COLOR,[xu]:s.ONE_MINUS_SRC_ALPHA,[fp]:s.ONE_MINUS_DST_COLOR,[hp]:s.ONE_MINUS_DST_ALPHA,[mp]:s.CONSTANT_COLOR,[gp]:s.ONE_MINUS_CONSTANT_COLOR,[_p]:s.CONSTANT_ALPHA,[vp]:s.ONE_MINUS_CONSTANT_ALPHA};function Xe(D,ue,oe,Ce,Pe,De,Je,vt,Re,rt){if(D===ir){p===!0&&(Se(s.BLEND),p=!1);return}if(p===!1&&(he(s.BLEND),p=!0),D!==tp){if(D!==m||rt!==L){if((_!==Zs||A!==Zs)&&(s.blendEquation(s.FUNC_ADD),_=Zs,A=Zs),rt)switch(D){case Jr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ed:s.blendFunc(s.ONE,s.ONE);break;case Td:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:mt("WebGLState: Invalid blending: ",D);break}else switch(D){case Jr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ed:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Td:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wd:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",D);break}M=null,b=null,T=null,v=null,S.set(0,0,0),N=0,m=D,L=rt}return}Pe=Pe||ue,De=De||oe,Je=Je||Ce,(ue!==_||Pe!==A)&&(s.blendEquationSeparate(Te[ue],Te[Pe]),_=ue,A=Pe),(oe!==M||Ce!==b||De!==T||Je!==v)&&(s.blendFuncSeparate(Ne[oe],Ne[Ce],Ne[De],Ne[Je]),M=oe,b=Ce,T=De,v=Je),(vt.equals(S)===!1||Re!==N)&&(s.blendColor(vt.r,vt.g,vt.b,Re),S.copy(vt),N=Re),m=D,L=!1}function Ze(D,ue){D.side===Kn?Se(s.CULL_FACE):he(s.CULL_FACE);let oe=D.side===On;ue&&(oe=!oe),Ie(oe),D.blending===Jr&&D.transparent===!1?Xe(ir):Xe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const Ce=D.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),st(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):Se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(D){F!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),F=D)}function Ee(D){D!==Qf?(he(s.CULL_FACE),D!==X&&(D===Sd?s.cullFace(s.BACK):D===$f?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Se(s.CULL_FACE),X=D}function Qe(D){D!==J&&(V&&s.lineWidth(D),J=D)}function st(D,ue,oe){D?(he(s.POLYGON_OFFSET_FILL),(P!==ue||z!==oe)&&(P=ue,z=oe,a.getReversed()&&(ue=-ue,oe=-oe),s.polygonOffset(ue,oe))):Se(s.POLYGON_OFFSET_FILL)}function je(D){D?he(s.SCISSOR_TEST):Se(s.SCISSOR_TEST)}function ke(D){D===void 0&&(D=s.TEXTURE0+K-1),re!==D&&(s.activeTexture(D),re=D)}function qe(D,ue,oe){oe===void 0&&(re===null?oe=s.TEXTURE0+K-1:oe=re);let Ce=k[oe];Ce===void 0&&(Ce={type:void 0,texture:void 0},k[oe]=Ce),(Ce.type!==D||Ce.texture!==ue)&&(re!==oe&&(s.activeTexture(oe),re=oe),s.bindTexture(D,ue||Me[D]),Ce.type=D,Ce.texture=ue)}function U(){const D=k[re];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ht(){try{s.compressedTexImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function Ke(){try{s.compressedTexImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function le(){try{s.texSubImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function Q(){try{s.texSubImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function Le(){try{s.compressedTexSubImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function pe(){try{s.compressedTexSubImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function me(){try{s.texStorage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function R(){try{s.texStorage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function y(){try{s.texImage2D(...arguments)}catch(D){mt("WebGLState:",D)}}function W(){try{s.texImage3D(...arguments)}catch(D){mt("WebGLState:",D)}}function fe(D){return h[D]!==void 0?h[D]:s.getParameter(D)}function ne(D,ue){h[D]!==ue&&(s.pixelStorei(D,ue),h[D]=ue)}function _e(D){H.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),H.copy(D))}function se(D){de.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),de.copy(D))}function Z(D,ue){let oe=c.get(ue);oe===void 0&&(oe=new WeakMap,c.set(ue,oe));let Ce=oe.get(D);Ce===void 0&&(Ce=s.getUniformBlockIndex(ue,D.name),s.uniformBlockBinding(ue,Ce,Ce),oe.set(D,Ce))}function $(D,ue,oe){const Pe=c.get(ue).get(D);l[Pe]!==oe&&(s.bindBufferBase(s.UNIFORM_BUFFER,Pe,oe),l[Pe]=oe)}function ye(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),d={},h={},re=null,k={},u={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,_=null,M=null,b=null,A=null,T=null,v=null,S=new lt(0,0,0),N=0,L=!1,F=null,X=null,J=null,P=null,z=null,H.set(0,0,s.canvas.width,s.canvas.height),de.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Se,bindFramebuffer:He,drawBuffers:we,useProgram:Fe,setBlending:Xe,setMaterial:Ze,setFlipSided:Ie,setCullFace:Ee,setLineWidth:Qe,setPolygonOffset:st,setScissorTest:je,activeTexture:ke,bindTexture:qe,unbindTexture:U,compressedTexImage2D:ht,compressedTexImage3D:Ke,texImage2D:y,texImage3D:W,pixelStorei:ne,getParameter:fe,updateUBOMapping:Z,uniformBlockBinding:$,texStorage2D:me,texStorage3D:R,texSubImage2D:le,texSubImage3D:Q,compressedTexSubImage2D:Le,compressedTexSubImage3D:pe,scissor:_e,viewport:se,reset:ye}}function $x(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,d=new WeakMap,h=new Set;let u;const f=new WeakMap,g=new Set,x=new FinalizationRegistry(R=>g.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return p?new OffscreenCanvas(R,y):ca("canvas")}function _(R,y,W){let fe=1;const ne=me(R);if((ne.width>W||ne.height>W)&&(fe=W/Math.max(ne.width,ne.height)),fe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const _e=Math.floor(fe*ne.width),se=Math.floor(fe*ne.height);u===void 0&&(u=m(_e,se));const Z=y?m(_e,se):u;return Z.width=_e,Z.height=se,Z.getContext("2d").drawImage(R,0,0,_e,se),ut("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+_e+"x"+se+")."),Z}else return"data"in R&&ut("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function M(R){return R.generateMipmaps}function b(R){s.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(R,y,W,fe,ne,_e=!1){if(R!==null){if(s[R]!==void 0)return s[R];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let se;fe&&(se=e.get("EXT_texture_norm16"),se||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===s.RED&&(W===s.FLOAT&&(Z=s.R32F),W===s.HALF_FLOAT&&(Z=s.R16F),W===s.UNSIGNED_BYTE&&(Z=s.R8),W===s.UNSIGNED_SHORT&&se&&(Z=se.R16_EXT),W===s.SHORT&&se&&(Z=se.R16_SNORM_EXT)),y===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.R8UI),W===s.UNSIGNED_SHORT&&(Z=s.R16UI),W===s.UNSIGNED_INT&&(Z=s.R32UI),W===s.BYTE&&(Z=s.R8I),W===s.SHORT&&(Z=s.R16I),W===s.INT&&(Z=s.R32I)),y===s.RG&&(W===s.FLOAT&&(Z=s.RG32F),W===s.HALF_FLOAT&&(Z=s.RG16F),W===s.UNSIGNED_BYTE&&(Z=s.RG8),W===s.UNSIGNED_SHORT&&se&&(Z=se.RG16_EXT),W===s.SHORT&&se&&(Z=se.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RG8UI),W===s.UNSIGNED_SHORT&&(Z=s.RG16UI),W===s.UNSIGNED_INT&&(Z=s.RG32UI),W===s.BYTE&&(Z=s.RG8I),W===s.SHORT&&(Z=s.RG16I),W===s.INT&&(Z=s.RG32I)),y===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),W===s.UNSIGNED_INT&&(Z=s.RGB32UI),W===s.BYTE&&(Z=s.RGB8I),W===s.SHORT&&(Z=s.RGB16I),W===s.INT&&(Z=s.RGB32I)),y===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),W===s.UNSIGNED_INT&&(Z=s.RGBA32UI),W===s.BYTE&&(Z=s.RGBA8I),W===s.SHORT&&(Z=s.RGBA16I),W===s.INT&&(Z=s.RGBA32I)),y===s.RGB&&(W===s.UNSIGNED_SHORT&&se&&(Z=se.RGB16_EXT),W===s.SHORT&&se&&(Z=se.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),y===s.RGBA){const $=_e?qo:Lt.getTransfer(ne);W===s.FLOAT&&(Z=s.RGBA32F),W===s.HALF_FLOAT&&(Z=s.RGBA16F),W===s.UNSIGNED_BYTE&&(Z=$===kt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&se&&(Z=se.RGBA16_EXT),W===s.SHORT&&se&&(Z=se.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(R,y){let W;return R?y===null||y===xi||y===dr?W=s.DEPTH24_STENCIL8:y===jn?W=s.DEPTH32F_STENCIL8:y===ra&&(W=s.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===xi||y===dr?W=s.DEPTH_COMPONENT24:y===jn?W=s.DEPTH_COMPONENT32F:y===ra&&(W=s.DEPTH_COMPONENT16),W}function S(R,y){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==hn&&R.minFilter!==bn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function N(R){const y=new WeakRef(R);n.get(R).__ref=y,g.add(y),x.register(R,y,y)}function L(R){const y=n.get(R).__ref;y!==void 0&&(g.delete(y),x.unregister(y))}function F(R){J(R.target)}function X(R){P(R.target)}function J(R){R.removeEventListener("dispose",F),L(R),K(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&h.delete(R)}function P(R){R.removeEventListener("dispose",X),L(R),ce(R)}function z(){for(const R of g){const y=R.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):J(y))}g.clear(),h.clear()}function K(R){const y=n.get(R);if(y.__webglInit===void 0)return;const W=R.source,fe=f.get(W);if(fe){const ne=fe[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&V(R),Object.keys(fe).length===0&&f.delete(W)}n.remove(R)}function V(R){const y=n.get(R);s.deleteTexture(y.__webglTexture);const W=R.source,fe=f.get(W);delete fe[y.__cacheKey],a.memory.textures--}function ce(R){const y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();const W=R.depthTexture;if(W&&W.renderTarget===R&&J(W),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let _e=0;_e<y.__webglFramebuffer[ne].length;_e++)s.deleteFramebuffer(y.__webglFramebuffer[ne][_e]);else s.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)s.deleteFramebuffer(y.__webglFramebuffer[ne]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const fe=R.textures;for(let ne=0,_e=fe.length;ne<_e;ne++){const se=n.get(fe[ne]);se.__webglTexture&&(s.deleteTexture(se.__webglTexture),a.memory.textures--),n.remove(fe[ne])}n.remove(R)}let G=0;function re(){G=0}function k(){return G}function te(R){G=R}function be(){const R=G;return R>=i.maxTextures&&ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,R}function H(R){const y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function de(R,y){const W=n.get(R);if(R.isVideoTexture&&Le(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){const fe=R.image;if(fe===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(W,R,y);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+y)}function xe(R,y){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Ze(W,R,y);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+y)}function Me(R,y){const W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){Ze(W,R,y);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+y)}function he(R,y){const W=n.get(R);if(R.version>0&&W.__version!==R.version){Ie(W,R,y);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+y)}const Se={[cr]:s.REPEAT,[mi]:s.CLAMP_TO_EDGE,[Vo]:s.MIRRORED_REPEAT},He={[hn]:s.NEAREST,[Au]:s.NEAREST_MIPMAP_NEAREST,[Vr]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[Do]:s.LINEAR_MIPMAP_NEAREST,[gi]:s.LINEAR_MIPMAP_LINEAR},we={[Ap]:s.NEVER,[Fu]:s.ALWAYS,[Rp]:s.LESS,[Uu]:s.LEQUAL,[Cp]:s.EQUAL,[Ou]:s.GEQUAL,[Pp]:s.GREATER,[Lp]:s.NOTEQUAL};function Fe(R,y){if(y.type===jn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===bn||y.magFilter===Do||y.magFilter===Vr||y.magFilter===gi||y.minFilter===bn||y.minFilter===Do||y.minFilter===Vr||y.minFilter===gi)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Se[y.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Se[y.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Se[y.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,He[y.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,He[y.minFilter]),y.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,we[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===hn||y.minFilter!==Vr&&y.minFilter!==gi||y.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Te(R,y){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",F),N(y));const fe=y.source;let ne=f.get(fe);ne===void 0&&(ne={},f.set(fe,ne));const _e=H(y);if(_e!==R.__cacheKey){ne[_e]===void 0&&(ne[_e]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),ne[_e].usedTimes++;const se=ne[R.__cacheKey];se!==void 0&&(ne[R.__cacheKey].usedTimes--,se.usedTimes===0&&V(y)),R.__cacheKey=_e,R.__webglTexture=ne[_e].texture}return W}function Ne(R,y,W){return Math.floor(Math.floor(R/W)/y)}function Xe(R,y,W,fe){const _e=R.updateRanges;if(_e.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,W,fe,y.data);else{_e.sort((D,ue)=>D.start-ue.start);let se=0;for(let D=1;D<_e.length;D++){const ue=_e[se],oe=_e[D],Ce=ue.start+ue.count,Pe=Ne(oe.start,y.width,4),De=Ne(ue.start,y.width,4);oe.start<=Ce+1&&Pe===De&&Ne(oe.start+oe.count-1,y.width,4)===Pe?ue.count=Math.max(ue.count,oe.start+oe.count-ue.start):(++se,_e[se]=oe)}_e.length=se+1;const Z=t.getParameter(s.UNPACK_ROW_LENGTH),$=t.getParameter(s.UNPACK_SKIP_PIXELS),ye=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let D=0,ue=_e.length;D<ue;D++){const oe=_e[D],Ce=Math.floor(oe.start/4),Pe=Math.ceil(oe.count/4),De=Ce%y.width,Je=Math.floor(Ce/y.width),vt=Pe,Re=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,De),t.pixelStorei(s.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(s.TEXTURE_2D,0,De,Je,vt,Re,W,fe,y.data)}R.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Z),t.pixelStorei(s.UNPACK_SKIP_PIXELS,$),t.pixelStorei(s.UNPACK_SKIP_ROWS,ye)}}function Ze(R,y,W){let fe=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(fe=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(fe=s.TEXTURE_3D);const ne=Te(R,y),_e=y.source;t.bindTexture(fe,R.__webglTexture,s.TEXTURE0+W);const se=n.get(_e);if(_e.version!==se.__version||ne===!0){if(t.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const Re=Lt.getPrimaries(Lt.workingColorSpace),rt=y.colorSpace===Qi?null:Lt.getPrimaries(y.colorSpace),gt=y.colorSpace===Qi||Re===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let $=_(y.image,!1,i.maxTextureSize);$=pe(y,$);const ye=r.convert(y.format,y.colorSpace),D=r.convert(y.type);let ue=T(y.internalFormat,ye,D,y.normalized,y.colorSpace,y.isVideoTexture);Fe(fe,y);let oe;const Ce=y.mipmaps,Pe=y.isVideoTexture!==!0,De=se.__version===void 0||ne===!0,Je=_e.dataReady,vt=S(y,$);if(y.isDepthTexture)ue=v(y.format===ts,y.type),De&&(Pe?t.texStorage2D(s.TEXTURE_2D,1,ue,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,ue,$.width,$.height,0,ye,D,null));else if(y.isDataTexture)if(Ce.length>0){Pe&&De&&t.texStorage2D(s.TEXTURE_2D,vt,ue,Ce[0].width,Ce[0].height);for(let Re=0,rt=Ce.length;Re<rt;Re++)oe=Ce[Re],Pe?Je&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,oe.width,oe.height,ye,D,oe.data):t.texImage2D(s.TEXTURE_2D,Re,ue,oe.width,oe.height,0,ye,D,oe.data);y.generateMipmaps=!1}else Pe?(De&&t.texStorage2D(s.TEXTURE_2D,vt,ue,$.width,$.height),Je&&Xe(y,$,ye,D)):t.texImage2D(s.TEXTURE_2D,0,ue,$.width,$.height,0,ye,D,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Pe&&De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,vt,ue,Ce[0].width,Ce[0].height,$.depth);for(let Re=0,rt=Ce.length;Re<rt;Re++)if(oe=Ce[Re],y.format!==si)if(ye!==null)if(Pe){if(Je)if(y.layerUpdates.size>0){const gt=Eh(oe.width,oe.height,y.format,y.type);for(const ze of y.layerUpdates){const Dt=oe.data.subarray(ze*gt/oe.data.BYTES_PER_ELEMENT,(ze+1)*gt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,ze,oe.width,oe.height,1,ye,Dt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,oe.width,oe.height,$.depth,ye,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Re,ue,oe.width,oe.height,$.depth,0,oe.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?Je&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Re,0,0,0,oe.width,oe.height,$.depth,ye,D,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Re,ue,oe.width,oe.height,$.depth,0,ye,D,oe.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Pe&&De&&t.texStorage2D(s.TEXTURE_2D,vt,ue,Ce[0].width,Ce[0].height);for(let Re=0,rt=Ce.length;Re<rt;Re++)oe=Ce[Re],y.format!==si?ye!==null?Pe?Je&&t.compressedTexSubImage2D(s.TEXTURE_2D,Re,0,0,oe.width,oe.height,ye,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,Re,ue,oe.width,oe.height,0,oe.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?Je&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,oe.width,oe.height,ye,D,oe.data):t.texImage2D(s.TEXTURE_2D,Re,ue,oe.width,oe.height,0,ye,D,oe.data)}else if(y.isDataArrayTexture)if(Pe){if(De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,vt,ue,$.width,$.height,$.depth),Je)if(y.layerUpdates.size>0){const Re=Eh($.width,$.height,y.format,y.type);for(const rt of y.layerUpdates){const gt=$.data.subarray(rt*Re/$.data.BYTES_PER_ELEMENT,(rt+1)*Re/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,rt,$.width,$.height,1,ye,D,gt)}y.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ye,D,$.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ue,$.width,$.height,$.depth,0,ye,D,$.data);else if(y.isData3DTexture)Pe?(De&&t.texStorage3D(s.TEXTURE_3D,vt,ue,$.width,$.height,$.depth),Je&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ye,D,$.data)):t.texImage3D(s.TEXTURE_3D,0,ue,$.width,$.height,$.depth,0,ye,D,$.data);else if(y.isFramebufferTexture){if(De)if(Pe)t.texStorage2D(s.TEXTURE_2D,vt,ue,$.width,$.height);else{let Re=$.width,rt=$.height;for(let gt=0;gt<vt;gt++)t.texImage2D(s.TEXTURE_2D,gt,ue,Re,rt,0,ye,D,null),Re>>=1,rt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){const Re=s.canvas;if(Re.hasAttribute("layoutsubtree")||Re.setAttribute("layoutsubtree","true"),$.parentNode!==Re){Re.appendChild($),h.add(y),Re.onpaint=rt=>{const gt=rt.changedElements;for(const ze of h)gt.includes(ze.image)&&(ze.needsUpdate=!0)},Re.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,$);else{const gt=s.RGBA,ze=s.RGBA,Dt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,gt,ze,Dt,$)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Pe&&De){const Re=me(Ce[0]);t.texStorage2D(s.TEXTURE_2D,vt,ue,Re.width,Re.height)}for(let Re=0,rt=Ce.length;Re<rt;Re++)oe=Ce[Re],Pe?Je&&t.texSubImage2D(s.TEXTURE_2D,Re,0,0,ye,D,oe):t.texImage2D(s.TEXTURE_2D,Re,ue,ye,D,oe);y.generateMipmaps=!1}else if(Pe){if(De){const Re=me($);t.texStorage2D(s.TEXTURE_2D,vt,ue,Re.width,Re.height)}Je&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,D,$)}else t.texImage2D(s.TEXTURE_2D,0,ue,ye,D,$);M(y)&&y.mipmapsAutoUpdate===!0&&b(fe),se.__version=_e.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ie(R,y,W){if(y.image.length!==6)return;const fe=Te(R,y),ne=y.source;t.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);const _e=n.get(ne);if(ne.version!==_e.__version||fe===!0){t.activeTexture(s.TEXTURE0+W);const se=Lt.getPrimaries(Lt.workingColorSpace),Z=y.colorSpace===Qi?null:Lt.getPrimaries(y.colorSpace),$=y.colorSpace===Qi||se===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const ye=y.isCompressedTexture||y.image[0].isCompressedTexture,D=y.image[0]&&y.image[0].isDataTexture,ue=[];for(let ze=0;ze<6;ze++)!ye&&!D?ue[ze]=_(y.image[ze],!0,i.maxCubemapSize):ue[ze]=D?y.image[ze].image:y.image[ze],ue[ze]=pe(y,ue[ze]);const oe=ue[0],Ce=r.convert(y.format,y.colorSpace),Pe=r.convert(y.type);let De=T(y.internalFormat,Ce,Pe,y.normalized,y.colorSpace);const Je=y.isVideoTexture!==!0,vt=_e.__version===void 0||fe===!0,Re=ne.dataReady;let rt=S(y,oe);Fe(s.TEXTURE_CUBE_MAP,y);let gt;if(y.isDepthTexture){if(De=v(y.format===ts,y.type),vt)if(Je)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,De,oe.width,oe.height);else for(let ze=0;ze<6;ze++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,De,oe.width,oe.height,0,Ce,Pe,null)}else if(ye){Je&&vt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,De,oe.width,oe.height);for(let ze=0;ze<6;ze++){gt=ue[ze].mipmaps;for(let Dt=0;Dt<gt.length;Dt++){const an=gt[Dt];y.format!==si?Ce!==null?Je?Re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Dt,0,0,an.width,an.height,Ce,an.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Dt,De,an.width,an.height,0,an.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Dt,0,0,an.width,an.height,Ce,Pe,an.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Dt,De,an.width,an.height,0,Ce,Pe,an.data)}}}else{if(gt=y.mipmaps,Je&&vt){gt.length>0&&rt++;const ze=me(ue[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,De,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(D){Je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,ue[ze].width,ue[ze].height,Ce,Pe,ue[ze].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,De,ue[ze].width,ue[ze].height,0,Ce,Pe,ue[ze].data);for(let Dt=0;Dt<gt.length;Dt++){const li=gt[Dt].image[ze].image;Je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Dt+1,0,0,li.width,li.height,Ce,Pe,li.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Dt+1,De,li.width,li.height,0,Ce,Pe,li.data)}}else{Je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,Ce,Pe,ue[ze]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,De,Ce,Pe,ue[ze]);for(let Dt=0;Dt<gt.length;Dt++){const an=gt[Dt];Je?Re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Dt+1,0,0,Ce,Pe,an.image[ze]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ze,Dt+1,De,Ce,Pe,an.image[ze])}}}M(y)&&y.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),_e.__version=ne.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ee(R,y,W,fe,ne,_e){const se=r.convert(W.format,W.colorSpace),Z=r.convert(W.type),$=T(W.internalFormat,se,Z,W.normalized,W.colorSpace),ye=n.get(y),D=n.get(W);if(D.__renderTarget=y,!ye.__hasExternalTextures){const ue=Math.max(1,y.width>>_e),oe=Math.max(1,y.height>>_e);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,_e,$,ue,oe,y.depth,0,se,Z,null):t.texImage2D(ne,_e,$,ue,oe,0,se,Z,null)}t.bindFramebuffer(s.FRAMEBUFFER,R),Q(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,ne,D.__webglTexture,0,le(y)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,fe,ne,D.__webglTexture,_e),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(R,y,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),y.depthBuffer){const fe=y.depthTexture,ne=fe&&fe.isDepthTexture?fe.type:null,_e=v(y.stencilBuffer,ne),se=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Q(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le(y),_e,y.width,y.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,le(y),_e,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,_e,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,R)}else{const fe=y.textures;for(let ne=0;ne<fe.length;ne++){const _e=fe[ne],se=r.convert(_e.format,_e.colorSpace),Z=r.convert(_e.type),$=T(_e.internalFormat,se,Z,_e.normalized,_e.colorSpace);Q(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,le(y),$,y.width,y.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,le(y),$,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,$,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function st(R,y,W){const fe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(y.depthTexture);ne.__renderTarget=y;const _e=fe?y.depthTexture.image[0]:y.depthTexture.image;(!ne.__webglTexture||_e.width!==y.width||_e.height!==y.height)&&(_e.width=y.width,_e.height=y.height,y.depthTexture.needsUpdate=!0),fe?he(y.depthTexture,0):de(y.depthTexture,0);const se=ne.__webglTexture,Z=le(y),$=fe?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,ye=y.depthTexture.format===ts?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===ss)Q(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,$,se,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ye,$,se,0);else if(y.depthTexture.format===ts)Q(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,$,se,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ye,$,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(R){const y=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){const fe=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),fe){const ne=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,fe.removeEventListener("dispose",ne)};fe.addEventListener("dispose",ne),y.__depthDisposeCallback=ne}y.__boundDepthTexture=fe}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(W)for(let fe=0;fe<6;fe++)st(y.__webglFramebuffer[fe],R,fe);else R.texture.mipmaps.length>0?st(y.__webglFramebuffer[0],R,0):st(y.__webglFramebuffer,R,0);else if(W){y.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[fe]),y.__webglDepthbuffer[fe]===void 0)y.__webglDepthbuffer[fe]=s.createRenderbuffer(),Qe(y.__webglDepthbuffer[fe],R,!1);else{const ne=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer[fe];s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,_e)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Qe(y.__webglDepthbuffer,R,!1);else{const ne=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(R,y,W){const fe=n.get(R);y!==void 0&&Ee(fe.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&je(R)}function qe(R){const y=R.texture,W=n.get(R),fe=n.get(y);R.addEventListener("dispose",X),N(R);const ne=R.textures,_e=R.isWebGLCubeRenderTarget===!0,se=ne.length>1;if(se||(fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture()),fe.__version=y.version,a.memory.textures++),_e){W.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){W.__webglFramebuffer[Z]=[];for(let $=0;$<y.mipmaps.length;$++)W.__webglFramebuffer[Z][$]=s.createFramebuffer()}else W.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(y.mipmaps.length>0){W.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)W.__webglFramebuffer[Z]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(se)for(let Z=0,$=ne.length;Z<$;Z++){const ye=n.get(ne[Z]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Q(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Z=0;Z<ne.length;Z++){const $=ne[Z];W.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Z]);const ye=r.convert($.format,$.colorSpace),D=r.convert($.type),ue=T($.internalFormat,ye,D,$.normalized,$.colorSpace,R.isXRRenderTarget===!0),oe=le(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,ue,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,W.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),Qe(W.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(_e){t.bindTexture(s.TEXTURE_CUBE_MAP,fe.__webglTexture),Fe(s.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Ee(W.__webglFramebuffer[Z][$],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,$);else Ee(W.__webglFramebuffer[Z],R,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(y)?b(s.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(se){for(let Z=0,$=ne.length;Z<$;Z++){const ye=ne[Z],D=n.get(ye);let ue=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,D.__webglTexture),Fe(ue,ye),Ee(W.__webglFramebuffer,R,ye,s.COLOR_ATTACHMENT0+Z,ue,0),M(ye)&&b(ue)}t.unbindTexture()}else{let Z=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Z=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Z,fe.__webglTexture),Fe(Z,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)Ee(W.__webglFramebuffer[$],R,y,s.COLOR_ATTACHMENT0,Z,$);else Ee(W.__webglFramebuffer,R,y,s.COLOR_ATTACHMENT0,Z,0);M(y)?b(Z):y.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&je(R)}function U(R){const y=R.textures;for(let W=0,fe=y.length;W<fe;W++){const ne=y[W];if(M(ne)&&ne.mipmapsAutoUpdate===!0){const _e=A(R),se=n.get(ne).__webglTexture;t.bindTexture(_e,se),b(_e),t.unbindTexture()}}}const ht=[];function Ke(R){if(R.samples>0){if(Q(R)===!1){const y=R.textures,W=R.width,fe=R.height;let ne=s.COLOR_BUFFER_BIT;const _e=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=n.get(R),Z=y.length>1;if(Z)for(let ye=0;ye<y.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let ye=0;ye<y.length;ye++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,se.__webglColorRenderbuffer[ye]);const D=n.get(y[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,W,fe,0,0,W,fe,ne,s.NEAREST),l===!0&&(ht.length=0,ht.push(s.COLOR_ATTACHMENT0+ye),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ht.push(_e),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ye=0;ye<y.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,se.__webglColorRenderbuffer[ye]);const D=n.get(y[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,D,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const y=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function le(R){return Math.min(i.maxSamples,R.samples)}function Q(R){const y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(R){const y=a.render.frame;d.get(R)!==y&&(d.set(R,y),R.update())}function pe(R,y){const W=R.colorSpace,fe=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Wn&&W!==Qi&&(Lt.getTransfer(W)===kt?(fe!==si||ne!==Hn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",W)),y}function me(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=re,this.getTextureUnits=k,this.setTextureUnits=te,this.setTexture2D=de,this.setTexture2DArray=xe,this.setTexture3D=Me,this.setTextureCube=he,this.rebindTextures=ke,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Q,this.dispose=z}function eM(s,e){function t(n,i=Qi){let r;const a=Lt.getTransfer(i);if(n===Hn)return s.UNSIGNED_BYTE;if(n===Xc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Pu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Lu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return s.BYTE;if(n===Cu)return s.SHORT;if(n===ra)return s.UNSIGNED_SHORT;if(n===Wc)return s.INT;if(n===xi)return s.UNSIGNED_INT;if(n===jn)return s.FLOAT;if(n===Mi)return s.HALF_FLOAT;if(n===Iu)return s.ALPHA;if(n===Du)return s.RGB;if(n===si)return s.RGBA;if(n===ss)return s.DEPTH_COMPONENT;if(n===ts)return s.DEPTH_STENCIL;if(n===qc)return s.RED;if(n===Kc)return s.RED_INTEGER;if(n===vs)return s.RG;if(n===Zc)return s.RG_INTEGER;if(n===jc)return s.RGBA_INTEGER;if(n===No||n===Uo||n===Oo||n===Fo)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===No)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===No)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===tc||n===nc||n===ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===ac||n===oc||n===lc||n===Wo||n===cc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sc||n===rc)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oc)return r.COMPRESSED_R11_EAC;if(n===lc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wo)return r.COMPRESSED_RG11_EAC;if(n===cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===dc||n===hc||n===uc||n===fc||n===pc||n===mc||n===gc||n===_c||n===vc||n===xc||n===Mc||n===bc||n===yc||n===Sc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===mc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===gc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===Tc||n===wc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ac||n===Rc||n===Xo||n===Cc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ac)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const tM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nM=`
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

}`;class iM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Ju(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new xs({vertexShader:tM,fragmentShader:nM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new _r(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sM extends rs{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,g=null;const x=typeof XRWebGLBinding<"u",p=new iM,m={},_=t.getContextAttributes();let M=null,b=null;const A=[],T=[],v=new it;let S=null,N=null;const L=new Dn;L.viewport=new Ht;const F=new Dn;F.viewport=new Ht;const X=[L,F],J=new ag;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let de=A[H];return de===void 0&&(de=new ml,A[H]=de),de.getTargetRaySpace()},this.getControllerGrip=function(H){let de=A[H];return de===void 0&&(de=new ml,A[H]=de),de.getGripSpace()},this.getHand=function(H){let de=A[H];return de===void 0&&(de=new ml,A[H]=de),de.getHandSpace()};function K(H){const de=T.indexOf(H.inputSource);if(de===-1)return;const xe=A[de];xe!==void 0&&(xe.update(H.inputSource,H.frame,c||a),xe.dispatchEvent({type:H.type,data:H.inputSource}))}function V(){i.removeEventListener("select",K),i.removeEventListener("selectstart",K),i.removeEventListener("selectend",K),i.removeEventListener("squeeze",K),i.removeEventListener("squeezestart",K),i.removeEventListener("squeezeend",K),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",ce);for(let H=0;H<A.length;H++){const de=T[H];de!==null&&(T[H]=null,A[H].disconnect(de))}P=null,z=null,p.reset();for(const H in m)delete m[H];if(e.setRenderTarget(M),f=null,u=null,h=null,i=null,b=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),N!==null){const H=N.camera;H.fov=N.fov,H.zoom=N.zoom,H.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",K),i.addEventListener("selectstart",K),i.addEventListener("selectend",K),i.addEventListener("squeeze",K),i.addEventListener("squeezestart",K),i.addEventListener("squeezeend",K),i.addEventListener("end",V),i.addEventListener("inputsourceschange",ce),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Me=null,he=null;_.depth&&(he=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=_.stencil?ts:ss,Me=_.stencil?dr:xi);const Se={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Se),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),b=new _i(u.textureWidth,u.textureHeight,{format:si,type:Hn,depthTexture:new ur(u.textureWidth,u.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const xe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,xe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new _i(f.framebufferWidth,f.framebufferHeight,{format:si,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),be.setContext(i),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ce(H){for(let de=0;de<H.removed.length;de++){const xe=H.removed[de],Me=T.indexOf(xe);Me>=0&&(T[Me]=null,A[Me].disconnect(xe))}for(let de=0;de<H.added.length;de++){const xe=H.added[de];let Me=T.indexOf(xe);if(Me===-1){for(let Se=0;Se<A.length;Se++)if(Se>=T.length){T.push(xe),Me=Se;break}else if(T[Se]===null){T[Se]=xe,Me=Se;break}if(Me===-1)break}const he=A[Me];he&&he.connect(xe)}}function G(H,de){de===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(de.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let de=H.near,xe=H.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),J.near=F.near=L.near=de,J.far=F.far=L.far=xe,(P!==J.near||z!==J.far)&&(i.updateRenderState({depthNear:J.near,depthFar:J.far}),P=J.near,z=J.far),J.layers.mask=H.layers.mask|6,L.layers.mask=J.layers.mask&-5,F.layers.mask=J.layers.mask&-3;const Me=H.parent,he=J.cameras;G(J,Me);for(let Se=0;Se<he.length;Se++)G(he[Se],Me);J.projectionMatrix.copy(L.projectionMatrix),J.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&H.isPerspectiveCamera&&(N={camera:H,fov:H.fov,zoom:H.zoom}),re(H,J,Me)};function re(H,de,xe){xe===null?H.matrix.copy(de.matrixWorld):(H.matrix.copy(xe.matrixWorld),H.matrix.invert(),H.matrix.multiply(de.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(de.projectionMatrix),H.projectionMatrixInverse.copy(de.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=hr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(J)},this.getCameraTexture=function(H){return m[H]};let k=null;function te(H,de){if(d=de.getViewerPose(c||a),g=de,d!==null){const xe=d.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Me=!1;xe.length!==J.cameras.length&&(J.cameras.length=0,Me=!0);for(let we=0;we<xe.length;we++){const Fe=xe[we];let Te=null;if(f!==null)Te=f.getViewport(Fe);else{const Xe=h.getViewSubImage(u,Fe);Te=Xe.viewport,we===0&&(e.setRenderTargetTextures(b,Xe.colorTexture,Xe.depthStencilTexture),e.setRenderTarget(b))}let Ne=X[we];Ne===void 0&&(Ne=new Dn,Ne.layers.enable(we),Ne.viewport=new Ht,X[we]=Ne),Ne.matrix.fromArray(Fe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Fe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Te.x,Te.y,Te.width,Te.height),we===0&&(J.matrix.copy(Ne.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Me===!0&&J.cameras.push(Ne)}const he=i.enabledFeatures;if(he&&he.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();const we=h.getDepthInformation(xe[0]);we&&we.isValid&&we.texture&&p.init(we,i.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let we=0;we<xe.length;we++){const Fe=xe[we].camera;if(Fe){let Te=m[Fe];Te||(Te=new Ju,m[Fe]=Te);const Ne=h.getCameraImage(Fe);Te.sourceTexture=Ne}}}}for(let xe=0;xe<A.length;xe++){const Me=T[xe],he=A[xe];Me!==null&&he!==void 0&&he.update(Me,de,c||a)}k&&k(H,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),g=null}const be=new af;be.setAnimationLoop(te),this.setAnimationLoop=function(H){k=H},this.dispose=function(){}}}const rM=new Mt,gf=new xt;gf.set(-1,0,0,0,1,0,0,0,1);function aM(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Qu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,M,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,_,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===On&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===On&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=e.get(m),M=_.envMap,b=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(rM.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(gf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,_,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=M*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===On&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function oM(s,e,t,n){let i={},r={};function a(_,M){const b=M.program;n.uniformBlockBinding(_,b,i[_.id])}function o(_,M){let b=i[_.id];b===void 0&&(g(_),b=l(_),i[_.id]=b,_.addEventListener("dispose",p));const A=M.program;n.updateUBOMapping(_,A);const T=e.render.frame;r[_.id]!==T&&(c(_),r[_.id]=T)}function l(_){const M=s.createBuffer(),b=_.__size,A=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,b,A),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(_){const M=i[_.id],b=_.uniforms,A=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,v=b.length;T<v;T++){const S=b[T];if(Array.isArray(S))for(let N=0,L=S.length;N<L;N++)d(S[N],T,N,A);else d(S,T,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(_,M,b,A){if(u(_,M,b,A)===!0){const T=_.__offset,v=_.value;if(Array.isArray(v)){let S=0;for(let N=0;N<v.length;N++){const L=v[N],F=x(L,!0);h(L,_.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,_.__data)}}function h(_,M,b){typeof _=="number"||typeof _=="boolean"?M[b]=_:_.isMatrix3?(M[b]=_.elements[0],M[b+1]=_.elements[1],M[b+2]=_.elements[2],M[b+3]=0,M[b+4]=_.elements[3],M[b+5]=_.elements[4],M[b+6]=_.elements[5],M[b+7]=0,M[b+8]=_.elements[6],M[b+9]=_.elements[7],M[b+10]=_.elements[8],M[b+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-b),b):_.toArray(M,b)}function u(_,M,b,A){const T=_.value,v=M+"_"+b;if(Array.isArray(T)){A[v]===void 0&&(A[v]=[]);const S=A[v];let N=!1;for(let L=0;L<T.length;L++)f(T[L],S,L)===!0&&(N=!0);return N}return f(T,A,v)}function f(_,M,b){if(M[b]===void 0)return typeof _=="number"||typeof _=="boolean"?M[b]=_:ArrayBuffer.isView(_)?M[b]=_.slice():M[b]=_.clone(),!0;{const A=M[b];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){const M=_.uniforms;let b=0;const A=16;for(let v=0,S=M.length;v<S;v++){const N=Array.isArray(M[v])?M[v]:[M[v]];for(let L=0,F=N.length;L<F;L++){const X=N[L],J=Array.isArray(X.value)?X.value:[X.value],P=Array.isArray(M[v])||Array.isArray(X.value);let z=b;for(let V=0,ce=J.length;V<ce;V++){const G=J[V],re=x(G,P),k=b%A,te=k%re.boundary,be=k+te;b+=te,be!==0&&A-be<re.storage&&(b+=A-be),V===0&&(z=b),b+=re.storage}const K=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new K((b-z)/Float32Array.BYTES_PER_ELEMENT),X.__offset=z}}const T=b%A;return T>0&&(b+=A-T),_.__size=b,_.__cache={},this}function x(_,M){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(_){const M=_.target;M.removeEventListener("dispose",p),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:m}}const lM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let di=null;function cM(){return di===null&&(di=new nd(lM,16,16,vs,Mi),di.name="DFG_LUT",di.minFilter=bn,di.magFilter=bn,di.wrapS=mi,di.wrapT=mi,di.generateMipmaps=!1,di.needsUpdate=!0),di}class dM{constructor(e={}){const{canvas:t=Np(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Hn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=f,p=new Set([jc,Zc,Kc]),m=new Set([Hn,xi,ra,dr,Xc,Yc]),_=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]};let A=null,T=null;const v=[],S=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let F=!1,X=null,J=null,P=null,z=null;this._outputColorSpace=on;let K=0,V=0,ce=null,G=-1,re=null;const k=new Ht,te=new Ht;let be=null;const H=new lt(0);let de=0,xe=t.width,Me=t.height,he=1,Se=null,He=null;const we=new Ht(0,0,xe,Me),Fe=new Ht(0,0,xe,Me);let Te=!1;const Ne=new ha,Xe=new sd;let Ze=!1,Ie=!1;const Ee=new Mt,Qe=new O,st=new Ht,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ke=!1;function qe(){return ce===null?he:1}let U=n;function ht(E,B){return t.getContext(E,B)}let Ke,le,Q,Le,pe,me,R,y,W,fe,ne,_e,se,Z,$,ye,D,ue,oe,Ce,Pe,De,Je;try{const E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gc}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",gt,!1),t.addEventListener("webglcontextcreationerror",ze,!1),U===null){const B="webgl2";if(U=ht(B,E),U===null)throw ht(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(E){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),mt("WebGLRenderer: "+E.message),E}function vt(){Ke=new fv(U),Ke.init(),Pe=new eM(U,Ke),le=new nv(U,Ke,e,Pe),Q=new Qx(U,Ke),le.reversedDepthBuffer&&u&&Q.buffers.depth.setReversed(!0),J=U.createFramebuffer(),P=U.createFramebuffer(),z=U.createFramebuffer(),Le=new gv(U),pe=new kx,me=new $x(U,Ke,Q,pe,le,Pe,Le),R=new uv(L),y=new vg(U),De=new ev(U,y),W=new pv(U,y,Le,De),fe=new vv(U,W,y,De,Le),ue=new _v(U,le,me),$=new iv(pe),ne=new Fx(L,R,Ke,le,De,$),_e=new aM(L,pe),se=new zx,Z=new Yx(Ke),D=new $0(L,R,Q,fe,g,l),ye=new Jx(L,fe,le),Je=new oM(U,Le,le,Q),oe=new tv(U,Ke,Le),Ce=new mv(U,Ke,Le),Le.programs=ne.programs,L.capabilities=le,L.extensions=Ke,L.properties=pe,L.renderLists=se,L.shadowMap=ye,L.state=Q,L.info=Le}x!==Hn&&(N=new Mv(x,t.width,t.height,o,i,r));const Re=new sM(L,U);this.xr=Re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=Ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(E){E!==void 0&&(he=E,this.setSize(xe,Me,!1))},this.getSize=function(E){return E.set(xe,Me)},this.setSize=function(E,B,ae=!0){if(Re.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=E,Me=B,t.width=Math.floor(E*he),t.height=Math.floor(B*he),ae===!0&&(t.style.width=E+"px",t.style.height=B+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(xe*he,Me*he).floor()},this.setDrawingBufferSize=function(E,B,ae){xe=E,Me=B,he=ae,t.width=Math.floor(E*ae),t.height=Math.floor(B*ae),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(x===Hn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(k)},this.getViewport=function(E){return E.copy(we)},this.setViewport=function(E,B,ae,j){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,B,ae,j),Q.viewport(k.copy(we).multiplyScalar(qe()).round())},this.getScissor=function(E){return E.copy(Fe)},this.setScissor=function(E,B,ae,j){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,B,ae,j),Q.scissor(te.copy(Fe).multiplyScalar(qe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(E){Q.setScissorTest(Te=E)},this.setOpaqueSort=function(E){Se=E},this.setTransparentSort=function(E){He=E},this.getClearColor=function(E){return E.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,ae=!0){let j=0;if(E){let ee=!1;if(ce!==null){const Oe=ce.texture.format;ee=p.has(Oe)}if(ee){const Oe=ce.texture.type,$e=m.has(Oe),Ue=D.getClearColor(),Ve=D.getClearAlpha(),ot=Ue.r,_t=Ue.g,Ct=Ue.b;$e?(_[0]=ot,_[1]=_t,_[2]=Ct,_[3]=Ve,U.clearBufferuiv(U.COLOR,0,_)):(M[0]=ot,M[1]=_t,M[2]=Ct,M[3]=Ve,U.clearBufferiv(U.COLOR,0,M))}else j|=U.COLOR_BUFFER_BIT}B&&(j|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),X=E},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",gt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),D.dispose(),se.dispose(),Z.dispose(),me.dispose(),pe.dispose(),R.dispose(),fe.dispose(),W.dispose(),De.dispose(),Je.dispose(),ne.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",Fa),Re.removeEventListener("sessionend",Ts),Ei.stop()};function rt(E){E.preventDefault(),Ko("WebGLRenderer: Context Lost."),F=!0}function gt(){Ko("WebGLRenderer: Context Restored."),F=!1;const E=Le.autoReset,B=ye.enabled,ae=ye.autoUpdate,j=ye.needsUpdate,ee=ye.type;vt(),Le.autoReset=E,ye.enabled=B,ye.autoUpdate=ae,ye.needsUpdate=j,ye.type=ee}function ze(E){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dt(E){const B=E.target;B.removeEventListener("dispose",Dt),an(B)}function an(E){li(E),pe.remove(E)}function li(E){const B=pe.get(E).programs;B!==void 0&&(B.forEach(function(ae){ne.releaseProgram(ae)}),E.isShaderMaterial&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,ae,j,ee,Oe){B===null&&(B=je);const $e=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ue=bt(E,B,ae,j,ee);Q.setMaterial(j,$e);let Ve=ae.index,ot=1;if(j.wireframe===!0){if(Ve=W.getWireframeAttribute(ae),Ve===void 0)return;ot=2}const _t=ae.drawRange,Ct=ae.attributes.position;let tt=_t.start*ot,Pt=(_t.start+_t.count)*ot;Oe!==null&&(tt=Math.max(tt,Oe.start*ot),Pt=Math.min(Pt,(Oe.start+Oe.count)*ot)),Ve!==null?(tt=Math.max(tt,0),Pt=Math.min(Pt,Ve.count)):Ct!=null&&(tt=Math.max(tt,0),Pt=Math.min(Pt,Ct.count));const nn=Pt-tt;if(nn<0||nn===1/0)return;De.setup(ee,j,Ue,ae,Ve);let Yt,Wt=oe;if(Ve!==null&&(Yt=y.get(Ve),Wt=Ce,Wt.setIndex(Yt)),ee.isMesh)j.wireframe===!0?(Q.setLineWidth(j.wireframeLinewidth*qe()),Wt.setMode(U.LINES)):Wt.setMode(U.TRIANGLES);else if(ee.isLine){let yn=j.linewidth;yn===void 0&&(yn=1),Q.setLineWidth(yn*qe()),ee.isLineSegments?Wt.setMode(U.LINES):ee.isLineLoop?Wt.setMode(U.LINE_LOOP):Wt.setMode(U.LINE_STRIP)}else ee.isPoints?Wt.setMode(U.POINTS):ee.isSprite&&Wt.setMode(U.TRIANGLES);if(ee.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))Wt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const yn=ee._multiDrawStarts,nt=ee._multiDrawCounts,An=ee._multiDrawCount,Ut=Ve?y.get(Ve).bytesPerElement:1,as=pe.get(j).currentProgram.getUniforms();for(let Sn=0;Sn<An;Sn++)as.setValue(U,"_gl_DrawID",Sn),Wt.render(yn[Sn]/Ut,nt[Sn])}else if(ee.isInstancedMesh)Wt.renderInstances(tt,nn,ee.count);else if(ae.isInstancedBufferGeometry){const yn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,nt=Math.min(ae.instanceCount,yn);Wt.renderInstances(tt,nn,nt)}else Wt.render(tt,nn)};function Es(E,B,ae,j){X!==null&&E.isNodeMaterial&&X.setObject(j,E),Ze===!0&&$.setState(E,ae,!1),E.transparent===!0&&E.side===Kn&&E.forceSinglePass===!1?(E.side=On,E.needsUpdate=!0,ge(E,B,j),E.side=is,E.needsUpdate=!0,ge(E,B,j),E.side=Kn):ge(E,B,j)}this.compile=function(E,B,ae=null){ae===null&&(ae=E),X!==null&&X.renderStart(E,B,ae),T=Z.get(ae),T.init(B),S.push(T),ae.traverseVisible(function(ee){ee.isLight&&ee.layers.test(B.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),E!==ae&&E.traverseVisible(function(ee){ee.isLight&&ee.layers.test(B.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),Ie=this.localClippingEnabled,Ze=$.init(this.clippingPlanes,Ie),Ze===!0&&$.setGlobalState(this.clippingPlanes,B),X!==null&&ye.render(T.state.shadowsArray,ae,B);const j=new Set;return E.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Oe=ee.material;if(Oe)if(Array.isArray(Oe))for(let $e=0;$e<Oe.length;$e++){const Ue=Oe[$e];Es(Ue,ae,B,ee),j.add(Ue)}else Es(Oe,ae,B,ee),j.add(Oe)}),T=S.pop(),X!==null&&X.renderEnd(),j},this.compileAsync=function(E,B,ae=null){const j=this.compile(E,B,ae);return new Promise(ee=>{function Oe(){if(j.forEach(function($e){const Ve=pe.get($e).currentProgram;(Ve===void 0||Ve.isReady())&&j.delete($e)}),j.size===0){ee(E);return}setTimeout(Oe,10)}Ke.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let zi=null;function yr(E){zi&&zi(E)}function Fa(){Ei.stop()}function Ts(){Ei.start()}const Ei=new af;Ei.setAnimationLoop(yr),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(E){zi=E,Re.setAnimationLoop(E),E===null?Ei.stop():Ei.start()},Re.addEventListener("sessionstart",Fa),Re.addEventListener("sessionend",Ts),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;X!==null&&X.renderStart(E,B);const ae=Re.enabled===!0&&Re.isPresenting===!0,j=N!==null&&(ce===null||ae)&&N.begin(L,ce);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(B),B=Re.getCamera()),E.isScene===!0&&E.onBeforeRender(L,E,B,ce),T=Z.get(E,S.length),T.init(B),T.state.textureUnits=me.getTextureUnits(),S.push(T),Ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Xe.setFromArrayCamera(B):Ne.setFromProjectionMatrix(Ee,ri,B.reversedDepth),Ie=this.localClippingEnabled,Ze=$.init(this.clippingPlanes,Ie),A=se.get(E,v.length),A.init(),v.push(A),this.info.render.frame++,Re.enabled===!0&&Re.isPresenting===!0){const $e=L.xr.getDepthSensingMesh();$e!==null&&ws($e,B,-1/0,L.sortObjects)}ws(E,B,0,L.sortObjects),A.finish(),X!==null&&X.updateLights(T.state.lightsArray),L.sortObjects===!0&&A.sort(Se,He),ke=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,ke&&D.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&$.beginShadows();const ee=T.state.shadowsArray;if(ye.render(ee,E,B),Ze===!0&&$.endShadows(),(j&&N.hasRenderPass())===!1){const $e=A.opaque,Ue=A.transmissive;if(T.setupLights(),B.isArrayCamera){const Ve=B.cameras;if(Ue.length>0)for(let ot=0,_t=Ve.length;ot<_t;ot++){const Ct=Ve[ot];As($e,Ue,E,Ct)}ke&&D.render(E);for(let ot=0,_t=Ve.length;ot<_t;ot++){const Ct=Ve[ot];ka(A,E,Ct,Ct.viewport)}}else Ue.length>0&&As($e,Ue,E,B),ke&&D.render(E),ka(A,E,B)}ce!==null&&V===0&&(me.updateMultisampleRenderTarget(ce),me.updateRenderTargetMipmap(ce)),j&&N.end(L),E.isScene===!0&&E.onAfterRender(L,E,B),De.resetDefaultState(),G=-1,re=null,S.pop(),S.length>0?(T=S[S.length-1],me.setTextureUnits(T.state.textureUnits),Ze===!0&&$.setGlobalState(L.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,X!==null&&X.renderEnd()};function ws(E,B,ae,j){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)ae=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){const $e=B.isArrayCamera?Xe:Ne;if(!E.frustumCulled||E.intersectsFrustum($e)){j&&st.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ee);const Ue=fe.update(E),Ve=E.material;Ve.visible&&A.push(E,Ue,Ve,ae,st.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){const $e=B.isArrayCamera?Xe:Ne;if(!E.frustumCulled||E.intersectsFrustum($e)){const Ue=fe.update(E),Ve=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),st.copy(E.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),st.copy(Ue.boundingSphere.center)),st.applyMatrix4(E.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ve)){const ot=Ue.groups;for(let _t=0,Ct=ot.length;_t<Ct;_t++){const tt=ot[_t],Pt=Ve[tt.materialIndex];Pt&&Pt.visible&&A.push(E,Ue,Pt,ae,st.z,tt,B)}}else Ve.visible&&A.push(E,Ue,Ve,ae,st.z,null,B)}}}const Oe=E.children;for(let $e=0,Ue=Oe.length;$e<Ue;$e++)ws(Oe[$e],B,ae,j)}function ka(E,B,ae,j){const{opaque:ee,transmissive:Oe,transparent:$e}=E;T.setupLightsView(ae),Ze===!0&&$.setGlobalState(L.clippingPlanes,ae),j&&Q.viewport(k.copy(j)),ee.length>0&&Gi(ee,B,ae),Oe.length>0&&Gi(Oe,B,ae),$e.length>0&&Gi($e,B,ae),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function As(E,B,ae,j){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){const tt=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new _i(1,1,{generateMipmaps:!0,type:tt?Mi:Hn,minFilter:gi,samples:Math.max(4,le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Lt.workingColorSpace})}const Oe=T.state.transmissionRenderTarget[j.id],$e=j.viewport||k;Oe.setSize($e.z*L.transmissionResolutionScale,$e.w*L.transmissionResolutionScale);const Ue=L.getRenderTarget(),Ve=L.getActiveCubeFace(),ot=L.getActiveMipmapLevel();L.setRenderTarget(Oe),L.getClearColor(H),de=L.getClearAlpha(),de<1&&L.setClearColor(16777215,.5),L.clear(),ke&&D.render(ae);const _t=L.toneMapping;L.toneMapping=ki;const Ct=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),Ze===!0&&$.setGlobalState(L.clippingPlanes,j),Gi(E,ae,j),me.updateMultisampleRenderTarget(Oe),me.updateRenderTargetMipmap(Oe),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Pt=0,nn=B.length;Pt<nn;Pt++){const Yt=B[Pt],{object:Wt,geometry:yn,material:nt,group:An}=Yt;if(nt.side===Kn&&Wt.layers.test(j.layers)){const Ut=nt.side;nt.side=On,nt.needsUpdate=!0,Ba(Wt,ae,j,yn,nt,An),nt.side=Ut,nt.needsUpdate=!0,tt=!0}}tt===!0&&(me.updateMultisampleRenderTarget(Oe),me.updateRenderTargetMipmap(Oe))}L.setRenderTarget(Ue,Ve,ot),L.setClearColor(H,de),Ct!==void 0&&(j.viewport=Ct),L.toneMapping=_t}function Gi(E,B,ae){const j=B.isScene===!0?B.overrideMaterial:null;for(let ee=0,Oe=E.length;ee<Oe;ee++){const $e=E[ee],{object:Ue,geometry:Ve,group:ot}=$e;let _t=$e.material;_t.allowOverride===!0&&j!==null&&(_t=j),Ue.layers.test(ae.layers)&&Ba(Ue,B,ae,Ve,_t,ot)}}function Ba(E,B,ae,j,ee,Oe){X!==null&&ee.isNodeMaterial&&X.setObject(E,ee),E.onBeforeRender(L,B,ae,j,ee,Oe),E.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ee.onBeforeRender(L,B,ae,j,E,Oe),ee.transparent===!0&&ee.side===Kn&&ee.forceSinglePass===!1?(ee.side=On,ee.needsUpdate=!0,L.renderBufferDirect(ae,B,j,ee,E,Oe),ee.side=is,ee.needsUpdate=!0,L.renderBufferDirect(ae,B,j,ee,E,Oe),ee.side=Kn):L.renderBufferDirect(ae,B,j,ee,E,Oe),E.onAfterRender(L,B,ae,j,ee,Oe)}function za(E){let B=0;for(const ae of E)ae.texture!==null&&B++;return B}function ge(E,B,ae){B.isScene!==!0&&(B=je);const j=pe.get(E),ee=T.state.lights,Oe=T.state.shadowsArray,$e=ee.state.version,Ue=ne.getParameters(E,ee.state,Oe,B,ae,T.state.lightProbeGridArray),Ve=ne.getProgramCacheKey(Ue);let ot=j.programs;j.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,j.fog=B.fog;const _t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;j.envMap=R.get(E.envMap||j.environment,_t),j.envMapRotation=j.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,ot===void 0&&(E.addEventListener("dispose",Dt),ot=new Map,j.programs=ot,j.programVariants=new Map);let Ct=ot.get(Ve);if(Ct!==void 0){if(j.currentProgram===Ct&&j.lightsStateVersion===$e)return at(E,Ue),Ct}else Ue.uniforms=ne.getUniforms(E),X!==null&&E.isNodeMaterial&&X.build(E,ae,Ue),E.onBeforeCompile(Ue,L),Ct=ne.acquireProgram(Ue,Ve),ot.set(Ve,Ct),j.uniforms=Ue.uniforms;const tt=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(tt.clippingPlanes=$.uniform),at(E,Ue),j.needsLights=mn(E),j.lightsStateVersion=$e,j.needsLights&&(tt.ambientLightColor.value=ee.state.ambient,tt.lightProbe.value=ee.state.probe,tt.sunLights.value=ee.state.sun,tt.sunLightShadows.value=ee.state.sunShadow,tt.directionalLights.value=ee.state.directional,tt.directionalLightShadows.value=ee.state.directionalShadow,tt.spotLights.value=ee.state.spot,tt.spotLightShadows.value=ee.state.spotShadow,tt.rectAreaLights.value=ee.state.rectArea,tt.ltc_1.value=ee.state.rectAreaLTC1,tt.ltc_2.value=ee.state.rectAreaLTC2,tt.pointLights.value=ee.state.point,tt.pointLightShadows.value=ee.state.pointShadow,tt.hemisphereLights.value=ee.state.hemi,tt.sunShadowMatrix.value=ee.state.sunShadowMatrix,tt.sunShadowCascade.value=ee.state.sunShadowCascade,tt.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,tt.spotLightMatrix.value=ee.state.spotLightMatrix,tt.spotLightMap.value=ee.state.spotLightMap,tt.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=za(T.state.lightProbeGridArray),j.currentProgram=Ct,j.uniformsList=null,Ct}function Ge(E,B,ae,j,ee){const Oe=pe.get(E),$e=Oe.currentProgram.id+","+j+","+ee;let Ue=Oe.programVariants.get($e);return Ue===void 0?(Ue=ge(E,B,ae),Oe.programVariants.set($e,Ue)):(Oe.currentProgram=Ue,Oe.uniformsList=null,Oe.outputColorSpace=j,Oe.toneMapping=ee),Ue}function ft(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=zo.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function at(E,B){const ae=pe.get(E);ae.outputColorSpace=B.outputColorSpace,ae.batching=B.batching,ae.batchingColor=B.batchingColor,ae.instancing=B.instancing,ae.instancingColor=B.instancingColor,ae.instancingMorph=B.instancingMorph,ae.skinning=B.skinning,ae.morphTargets=B.morphTargets,ae.morphNormals=B.morphNormals,ae.morphColors=B.morphColors,ae.morphTargetsCount=B.morphTargetsCount,ae.numClippingPlanes=B.numClippingPlanes,ae.numIntersection=B.numClipIntersection,ae.vertexAlphas=B.vertexAlphas,ae.vertexTangents=B.vertexTangents,ae.toneMapping=B.toneMapping}function bt(E,B,ae,j,ee){B.isScene!==!0&&(B=je),me.resetTextureUnits();const Oe=B.fog,$e=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?B.environment:null,Ue=ce===null?L.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Lt.workingColorSpace,Ve=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,ot=R.get(j.envMap||$e,Ve),_t=j.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Ct=!!ae.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),tt=!!ae.morphAttributes.position,Pt=!!ae.morphAttributes.normal,nn=!!ae.morphAttributes.color;let Yt=ki;j.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Yt=L.toneMapping);const Wt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,yn=Wt!==void 0?Wt.length:0,nt=pe.get(j),An=T.state.lights;if(Ze===!0&&(Ie===!0||E!==re)){const Qt=E===re&&j.id===G;$.setState(j,E,Qt)}let Ut=!1,as=!1;j.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==An.state.version||ee.isBatchedMesh&&nt.batching===!1||!ee.isBatchedMesh&&nt.batching===!0||ee.isBatchedMesh&&nt.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&nt.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&nt.instancing===!1||!ee.isInstancedMesh&&nt.instancing===!0||ee.isSkinnedMesh&&nt.skinning===!1||!ee.isSkinnedMesh&&nt.skinning===!0||ee.isInstancedMesh&&nt.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&nt.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&nt.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&nt.instancingMorph===!1&&ee.morphTexture!==null||nt.envMap!==ot||j.fog===!0&&nt.fog!==Oe||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==$.numPlanes||nt.numIntersection!==$.numIntersection)||nt.vertexAlphas!==_t||nt.vertexTangents!==Ct||nt.morphTargets!==tt||nt.morphNormals!==Pt||nt.morphColors!==nn||nt.morphTargetsCount!==yn||nt.numLightProbeGrids!==za(T.state.lightProbeGridArray)?Ut=!0:(nt.outputColorSpace!==Ue||nt.toneMapping!==Yt)&&(as=!0):(Ut=!0,nt.__version=j.version);let Sn=nt.currentProgram;(Ut===!0||as===!0)&&(Sn=as===!0?Ge(j,B,ee,Ue,Yt):ge(j,B,ee),X&&j.isNodeMaterial&&X.onUpdateProgram(j,Sn,nt));let Ga=!1,Hi=!1,os=!1;const Nt=Sn.getUniforms(),Mn=nt.uniforms;if(Q.useProgram(Sn.program)&&(Ga=!0,Hi=!0,os=!0),j.id!==G&&(G=j.id,Hi=!0),Ga||re!==E){Q.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Nt.setValue(U,"projectionMatrix",E.projectionMatrix),Nt.setValue(U,"viewMatrix",E.matrixWorldInverse);const gn=Nt.map.cameraPosition;gn!==void 0&&gn.setValue(U,Qe.setFromMatrixPosition(E.matrixWorld)),le.logarithmicDepthBuffer&&Nt.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Nt.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),re!==E&&(re=E,Hi=!0,os=!0)}if(nt.needsLights&&(An.state.sunShadowMap.length>0&&Nt.setValue(U,"sunShadowMap",An.state.sunShadowMap,me),An.state.directionalShadowMap.length>0&&Nt.setValue(U,"directionalShadowMap",An.state.directionalShadowMap,me),An.state.spotShadowMap.length>0&&Nt.setValue(U,"spotShadowMap",An.state.spotShadowMap,me),An.state.pointShadowMap.length>0&&Nt.setValue(U,"pointShadowMap",An.state.pointShadowMap,me)),ee.isSkinnedMesh){Nt.setOptional(U,ee,"bindMatrix"),Nt.setOptional(U,ee,"bindMatrixInverse");const Qt=ee.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Nt.setValue(U,"boneTexture",Qt.boneTexture,me))}ee.isBatchedMesh&&(Nt.setOptional(U,ee,"batchingTexture"),Nt.setValue(U,"batchingTexture",ee._matricesTexture,me),Nt.setOptional(U,ee,"batchingIdTexture"),Nt.setValue(U,"batchingIdTexture",ee._indirectTexture,me),Nt.setOptional(U,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Nt.setValue(U,"batchingColorTexture",ee._colorsTexture,me));const Qn=ae.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&ue.update(ee,ae,Sn),(Hi||nt.receiveShadow!==ee.receiveShadow)&&(nt.receiveShadow=ee.receiveShadow,Nt.setValue(U,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&B.environment!==null&&(Mn.envMapIntensity.value=B.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=cM()),Hi){if(Nt.setValue(U,"toneMappingExposure",L.toneMappingExposure),nt.needsLights&&Gt(Mn,os),Oe&&j.fog===!0&&_e.refreshFogUniforms(Mn,Oe),_e.refreshMaterialUniforms(Mn,j,he,Me,T.state.transmissionRenderTarget[E.id]),nt.needsLights&&nt.numLightProbeGrids>0){const Qt=b;let gn=0;for(const Ti of T.state.lightProbeGridArray)Ti.texture!==null&&(Qt.textures[gn]=Ti.texture,Qt.min[gn]=Ti.boundingBox.min,Qt.max[gn]=Ti.boundingBox.max,Qt.resolution[gn]=Ti.resolution,gn++);for(const Ti in Qt)Qt[Ti].length=gn;Mn.probesSH.value=Qt.textures,Mn.probesMin.value=Qt.min,Mn.probesMax.value=Qt.max,Mn.probesResolution.value=Qt.resolution}zo.upload(U,ft(nt),Mn,me)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(zo.upload(U,ft(nt),Mn,me),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Nt.setValue(U,"center",ee.center),Nt.setValue(U,"modelViewMatrix",ee.modelViewMatrix),Nt.setValue(U,"normalMatrix",ee.normalMatrix),Nt.setValue(U,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){const Qt=j.uniformsGroups;for(let gn=0,Ti=Qt.length;gn<Ti;gn++){const xd=Qt[gn];Je.update(xd,Sn),Je.bind(xd,Sn)}}return Sn}function Gt(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function mn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(E,B,ae){const j=pe.get(E);j.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),pe.get(E.texture).__webglTexture=B,pe.get(E.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ae,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const ae=pe.get(E);ae.__webglFramebuffer=B,ae.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,ae=0){ce=E,K=B,V=ae;let j=null,ee=!1,Oe=!1;if(E){const Ue=pe.get(E);if(Ue.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(U.FRAMEBUFFER,Ue.__webglFramebuffer),k.copy(E.viewport),te.copy(E.scissor),be=E.scissorTest,Q.viewport(k),Q.scissor(te),Q.setScissorTest(be),G=-1;return}else if(Ue.__webglFramebuffer===void 0)me.setupRenderTarget(E);else if(Ue.__hasExternalTextures)me.rebindTextures(E,pe.get(E.texture).__webglTexture,pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const _t=E.depthTexture;if(Ue.__boundDepthTexture!==_t){if(_t!==null&&pe.has(_t)&&(E.width!==_t.image.width||E.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(E)}}const Ve=E.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Oe=!0);const ot=pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ot[B])?j=ot[B][ae]:j=ot[B],ee=!0):E.samples>0&&me.useMultisampledRTT(E)===!1?j=pe.get(E).__webglMultisampledFramebuffer:Array.isArray(ot)?j=ot[ae]:j=ot,k.copy(E.viewport),te.copy(E.scissor),be=E.scissorTest}else k.copy(we).multiplyScalar(he).floor(),te.copy(Fe).multiplyScalar(he).floor(),be=Te;if(ae!==0&&(j=J),Q.bindFramebuffer(U.FRAMEBUFFER,j)&&Q.drawBuffers(E,j),Q.viewport(k),Q.scissor(te),Q.setScissorTest(be),ee){const Ue=pe.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ue.__webglTexture,ae)}else if(Oe){const Ue=B;for(let Ve=0;Ve<E.textures.length;Ve++){const ot=pe.get(E.textures[Ve]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ve,ot.__webglTexture,ae,Ue)}}else if(E!==null&&ae!==0){const Ue=pe.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ue.__webglTexture,ae)}G=-1};function tn(E){const B=pe.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=le.textureFormatReadable(E.format),B.__typeReadable=le.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,ae,j,ee,Oe,$e,Ue=0){if(!(E&&E.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$e!==void 0&&(Ve=Ve[$e],Array.isArray(Ve)&&(Ve=Ve[0])),Ve){Q.bindFramebuffer(U.FRAMEBUFFER,Ve);try{const ot=E.textures[Ue],_t=ot.format,Ct=ot.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ue);const tt=tn(ot);if(tt.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-j&&ae>=0&&ae<=E.height-ee&&U.readPixels(B,ae,j,ee,Pe.convert(_t),Pe.convert(Ct),Oe)}finally{const ot=ce!==null?pe.get(ce).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(E,B,ae,j,ee,Oe,$e,Ue=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&$e!==void 0&&(Ve=Ve[$e],Array.isArray(Ve)&&(Ve=Ve[0])),Ve)if(B>=0&&B<=E.width-j&&ae>=0&&ae<=E.height-ee){Q.bindFramebuffer(U.FRAMEBUFFER,Ve);const ot=E.textures[Ue],_t=ot.format,Ct=ot.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ue);const tt=tn(ot);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Pt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.bufferData(U.PIXEL_PACK_BUFFER,Oe.byteLength,U.STREAM_READ),U.readPixels(B,ae,j,ee,Pe.convert(_t),Pe.convert(Ct),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const nn=ce!==null?pe.get(ce).__webglFramebuffer:null;Q.bindFramebuffer(U.FRAMEBUFFER,nn);const Yt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Up(U,Yt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Pt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Oe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Pt),U.deleteSync(Yt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,ae=0){const j=Math.pow(2,-ae),ee=Math.floor(E.image.width*j),Oe=Math.floor(E.image.height*j),$e=B!==null?B.x:0,Ue=B!==null?B.y:0;me.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,ae,0,0,$e,Ue,ee,Oe),Q.unbindTexture()},this.copyTextureToTexture=function(E,B,ae=null,j=null,ee=0,Oe=0){let $e,Ue,Ve,ot,_t,Ct,tt,Pt,nn;const Yt=E.isCompressedTexture?E.mipmaps[Oe]:E.image;if(ae!==null)$e=ae.max.x-ae.min.x,Ue=ae.max.y-ae.min.y,Ve=ae.isBox3?ae.max.z-ae.min.z:1,ot=ae.min.x,_t=ae.min.y,Ct=ae.isBox3?ae.min.z:0;else{const Nt=Math.pow(2,-ee);$e=Math.floor(Yt.width*Nt),Ue=Math.floor(Yt.height*Nt),E.isDataArrayTexture?Ve=Yt.depth:E.isData3DTexture?Ve=Math.floor(Yt.depth*Nt):Ve=1,ot=0,_t=0,Ct=0}j!==null?(tt=j.x,Pt=j.y,nn=j.z):(tt=0,Pt=0,nn=0);const Wt=Pe.convert(B.format),yn=Pe.convert(B.type);let nt;B.isData3DTexture?(me.setTexture3D(B,0),nt=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(me.setTexture2DArray(B,0),nt=U.TEXTURE_2D_ARRAY):(me.setTexture2D(B,0),nt=U.TEXTURE_2D),Q.activeTexture(U.TEXTURE0),Q.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),Q.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Q.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);const An=Q.getParameter(U.UNPACK_ROW_LENGTH),Ut=Q.getParameter(U.UNPACK_IMAGE_HEIGHT),as=Q.getParameter(U.UNPACK_SKIP_PIXELS),Sn=Q.getParameter(U.UNPACK_SKIP_ROWS),Ga=Q.getParameter(U.UNPACK_SKIP_IMAGES);Q.pixelStorei(U.UNPACK_ROW_LENGTH,Yt.width),Q.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Yt.height),Q.pixelStorei(U.UNPACK_SKIP_PIXELS,ot),Q.pixelStorei(U.UNPACK_SKIP_ROWS,_t),Q.pixelStorei(U.UNPACK_SKIP_IMAGES,Ct);const Hi=E.isDataArrayTexture||E.isData3DTexture,os=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const Nt=pe.get(E),Mn=pe.get(B),Qn=pe.get(Nt.__renderTarget),Qt=pe.get(Mn.__renderTarget);Q.bindFramebuffer(U.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let gn=0;gn<Ve;gn++)Hi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.get(E).__webglTexture,ee,Ct+gn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pe.get(B).__webglTexture,Oe,nn+gn)),U.blitFramebuffer(ot,_t,ot+$e,_t+Ue,tt,Pt,tt+$e,Pt+Ue,U.DEPTH_BUFFER_BIT,U.NEAREST);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ee!==0||E.isRenderTargetTexture||pe.has(E)){const Nt=pe.get(E),Mn=pe.get(B);Q.bindFramebuffer(U.READ_FRAMEBUFFER,P),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let Qn=0;Qn<Ve;Qn++)Hi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.__webglTexture,ee,Ct+Qn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nt.__webglTexture,ee),os?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mn.__webglTexture,Oe,nn+Qn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Mn.__webglTexture,Oe),ee!==0?U.blitFramebuffer(ot,_t,ot+$e,_t+Ue,tt,Pt,tt+$e,Pt+Ue,U.COLOR_BUFFER_BIT,U.NEAREST):os?U.copyTexSubImage3D(nt,Oe,tt,Pt,nn+Qn,ot,_t,$e,Ue):U.copyTexSubImage2D(nt,Oe,tt,Pt,ot,_t,$e,Ue);Q.bindFramebuffer(U.READ_FRAMEBUFFER,null),Q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else os?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(nt,Oe,tt,Pt,nn,$e,Ue,Ve,Wt,yn,Yt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(nt,Oe,tt,Pt,nn,$e,Ue,Ve,Wt,Yt.data):U.texSubImage3D(nt,Oe,tt,Pt,nn,$e,Ue,Ve,Wt,yn,Yt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Oe,tt,Pt,$e,Ue,Wt,yn,Yt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Oe,tt,Pt,Yt.width,Yt.height,Wt,Yt.data):U.texSubImage2D(U.TEXTURE_2D,Oe,tt,Pt,$e,Ue,Wt,yn,Yt);Q.pixelStorei(U.UNPACK_ROW_LENGTH,An),Q.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ut),Q.pixelStorei(U.UNPACK_SKIP_PIXELS,as),Q.pixelStorei(U.UNPACK_SKIP_ROWS,Sn),Q.pixelStorei(U.UNPACK_SKIP_IMAGES,Ga),Oe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&U.generateMipmap(nt),Q.unbindTexture()},this.initRenderTarget=function(E){pe.get(E).__webglFramebuffer===void 0&&me.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?me.setTextureCube(E,0):E.isData3DTexture?me.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?me.setTexture2DArray(E,0):me.setTexture2D(E,0),Q.unbindTexture()},this.resetState=function(){K=0,V=0,ce=null,Q.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}}const _f=[{id:"ews",labelZh:"16mm 极广角",labelEn:"16mm EWS",focalLengthMm:16},{id:"ws",labelZh:"24mm 广角全景",labelEn:"24mm Wide",focalLengthMm:24},{id:"ms",labelZh:"35mm 人文中景",labelEn:"35mm Medium",focalLengthMm:35},{id:"std",labelZh:"50mm 标准镜头",labelEn:"50mm Standard",focalLengthMm:50},{id:"cu",labelZh:"85mm 电影特写",labelEn:"85mm Portrait",focalLengthMm:85},{id:"tele",labelZh:"135mm 长焦压缩",labelEn:"135mm Tele",focalLengthMm:135}],$s=[{value:"16:9",label:"16:9",ratio:16/9},{value:"9:16",label:"9:16",ratio:9/16},{value:"1:1",label:"1:1",ratio:1},{value:"2.39:1",label:"2.39:1",ratio:2.39}],pr=[{kind:"box",labelZh:"立方体",labelEn:"Box",defaultColor:"#64748b",defaultScale:[1,1,1]},{kind:"cylinder",labelZh:"圆柱体",labelEn:"Cylinder",defaultColor:"#64748b",defaultScale:[1,1,1]},{kind:"sphere",labelZh:"球体",labelEn:"Sphere",defaultColor:"#94a3b8",defaultScale:[1,1,1]},{kind:"wall",labelZh:"墙体",labelEn:"Wall",defaultColor:"#475569",defaultScale:[1,1,1]},{kind:"floor",labelZh:"地板",labelEn:"Floor",defaultColor:"#334155",defaultScale:[1,1,1]},{kind:"desk",labelZh:"桌子",labelEn:"Desk",defaultColor:"#78716c",defaultScale:[1,1,1]},{kind:"chair",labelZh:"椅子",labelEn:"Chair",defaultColor:"#57534e",defaultScale:[1,1,1]},{kind:"pillar",labelZh:"立柱",labelEn:"Pillar",defaultColor:"#94a3b8",defaultScale:[1,1,1]},{kind:"stairs",labelZh:"阶梯",labelEn:"Stairs",defaultColor:"#64748b",defaultScale:[1,1,1]},{kind:"arch",labelZh:"拱门",labelEn:"Arch",defaultColor:"#94a3b8",defaultScale:[1,1,1]}],vf=24;function wn(s){const e=Math.max(10,Math.min(240,Number.isFinite(s)?s:35)),n=2*Math.atan(vf/(2*e))*180/Math.PI;return Math.round(Math.max(10,Math.min(110,n))*10)/10}function ta(s){const t=Math.max(10,Math.min(115,Number.isFinite(s)?s:40))*Math.PI/180,n=vf/(2*Math.tan(t/2));return Math.round(Math.max(12,Math.min(200,n)))}function na(s,e="#64748b"){try{return new lt(s||e)}catch{return new lt(e)}}function Yh(s,e=.65,t=.14){return new vi({color:na(s),roughness:e,metalness:t})}function hM(s,e){return s.traverse(t=>{const n=t;n.isMesh&&(n.castShadow=e.kind!=="floor",n.receiveShadow=!0),t.userData={entityKind:"prop",entityId:e.id}}),s.userData={entityKind:"prop",entityId:e.id},s.name=`stage-prop-${e.id}`,s.position.set(e.position[0],e.position[1],e.position[2]),s.rotation.set(e.rotation[0],e.rotation[1],e.rotation[2]),s.scale.set(e.scale[0],e.scale[1],e.scale[2]),s.visible=e.visible!==!1,s}function uM(s){const e=new jt,t=Yh(s.color,.62,.16),n=Yh(s.color,.48,.25);switch(n.color.multiplyScalar(.75),s.kind){case"box":{const i=new ve(new Tt(1,1,1),t);i.position.y=.5,e.add(i);break}case"cylinder":{const i=new ve(new $t(.45,.45,1,24),t);i.position.y=.5,e.add(i);break}case"sphere":{const i=new ve(new Ui(.5,24,18),t);i.position.y=.5,e.add(i);break}case"wall":{const i=new ve(new Tt(4.2,2.8,.18),t);i.position.y=1.4,e.add(i);const r=new ve(new Tt(4.22,.12,.21),n);r.position.y=.06,e.add(r);break}case"floor":{const i=new ve(new Tt(7.5,.08,7.5),t);i.position.y=-.04,e.add(i);break}case"desk":{const i=new ve(new Tt(1.6,.07,.85),t);i.position.y=.75,e.add(i);const r=new ve(new Tt(1.42,.08,.68),n);r.position.y=.68,e.add(r);const a=[[-.72,-.34],[.72,-.34],[-.72,.34],[.72,.34]];for(const[o,l]of a){const c=new ve(new Tt(.065,.72,.065),n);c.position.set(o,.36,l),e.add(c)}break}case"chair":{const i=new ve(new Tt(.48,.06,.48),t);i.position.y=.46,e.add(i);const r=new ve(new Tt(.48,.48,.06),t);r.position.set(0,.72,-.21),e.add(r);const a=[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]];for(const[o,l]of a){const c=new ve(new $t(.025,.02,.44,10),n);c.position.set(o,.22,l),e.add(c)}break}case"pillar":{const i=new ve(new Tt(.68,.18,.68),n);i.position.y=.09,e.add(i);const r=new ve(new $t(.22,.25,2.8,18),t);r.position.y=1.58,e.add(r);const a=new ve(new Tt(.64,.18,.64),n);a.position.y=3.07,e.add(a);break}case"stairs":{const l=.3333333333333333,c=1.5/6;for(let d=0;d<6;d+=1){const h=c*(d+1),u=new ve(new Tt(1.5,h,l),d%2===0?t:n);u.position.set(0,h/2,-2/2+l*(d+.5)),e.add(u)}break}case"arch":{const i=new ve(new Tt(.38,2.3,.42),t);i.position.set(-1.05,1.15,0),e.add(i);const r=new ve(new Tt(.38,2.3,.42),t);r.position.set(1.05,1.15,0),e.add(r);const a=new ve(new es(1.05,.2,10,24,Math.PI),n);a.position.set(0,2.3,0),e.add(a);const o=new ve(new Tt(2.65,.24,.46),t);o.position.set(0,3.45,0),e.add(o);break}case"glb":default:{const i=new ve(new Tt(.6,.6,.6),new vi({color:na(s.color,"#22d3ee"),wireframe:!0}));i.position.y=.3,e.add(i);break}}return hM(e,s)}function fM(s,e,t){const n=new jt;n.name=`stage-camera-${s.id}`,n.position.set(s.position[0],s.position[1],s.position[2]);const i=new O(s.target[0],s.target[1],s.target[2]);n.lookAt(i);const r=t?"#f5b942":e?"#22d3ee":"#94a3b8",a=new vi({color:na(r),emissive:na(r),emissiveIntensity:e||t?.45:.15,roughness:.35,metalness:.3}),o=new ve(new Tt(.18,.12,.22),a);n.add(o);const l=new ve(new $t(.048,.06,.09,16),a);l.rotation.x=Math.PI/2,l.position.z=.14,n.add(l);const c=s.fov??(s.focalLengthMm?wn(s.focalLengthMm):45),d=.58,h=Math.tan($i.degToRad(c/2))*d,u=s.aspectRatio==="9:16"?9/16:s.aspectRatio==="1:1"?1:s.aspectRatio==="2.39:1"?2.39:16/9,f=h*u,g=new Float32Array([0,0,.15,-f,h,d,0,0,.15,f,h,d,0,0,.15,f,-h,d,0,0,.15,-f,-h,d,-f,h,d,f,h,d,f,h,d,f,-h,d,f,-h,d,-f,-h,d,-f,-h,d,-f,h,d]),x=new Jt;x.setAttribute("position",new Vn(g,3));const p=new ns({color:na(r),transparent:!0,opacity:e||t?.92:.45}),m=new ua(x,p);return n.add(m),n.userData={entityKind:"camera",entityId:s.id},n.traverse(_=>{_.userData={entityKind:"camera",entityId:s.id}}),n}function xf(s,e){const n={dialogue:[{position:[-.85,0,.28],rotationY:.35,posePreset:"dialogue"},{position:[.85,0,-.28],rotationY:-2.75,posePreset:"dialogue"},{position:[.1,0,-1.2],rotationY:-1.5,posePreset:"idle"}],chase:[{position:[-1.45,0,.4],rotationY:.22,posePreset:"run"},{position:[.95,0,-.15],rotationY:.22,posePreset:"run"},{position:[-2.4,0,.65],rotationY:.25,posePreset:"action"}],standoff:[{position:[-1.55,0,0],rotationY:0,posePreset:"action"},{position:[1.55,0,0],rotationY:Math.PI,posePreset:"action"},{position:[0,0,-1.6],rotationY:-Math.PI/2,posePreset:"idle"}],trio:[{position:[-1.1,0,.65],rotationY:.55,posePreset:"dialogue"},{position:[1.1,0,.65],rotationY:Math.PI-.55,posePreset:"dialogue"},{position:[0,0,-1.1],rotationY:-Math.PI/2,posePreset:"point"}]}[e];return s.map((i,r)=>{const a=n[r];if(a)return{...i,position:[...a.position],rotationY:a.rotationY,rotation:[0,a.rotationY,0],posePreset:a.posePreset??i.posePreset};const o=r-n.length+1;return{...i,position:[0,0,-1.4-o*.7],rotationY:-Math.PI/2,rotation:[0,-Math.PI/2,0]}})}function pM(s,e){const t=s.toLowerCase(),n=(L,F)=>`${L}-${Date.now().toString(36)}-${F}`,i=/cyber|赛博|neon|霓虹|street|街|雨夜|alley|巷|rain/i.test(t),r=/pavilion|ancient|古风|亭|武侠|仙侠|palace|宫|temple|寺|江湖/i.test(t),a=/sci-?fi|科幻|airlock|舱门|spaceship|飞船|lab|实验|机舱|corridor/i.test(t),o=/interior|room|室内|房间|office|办公|desk|桌|sofa|沙发|cafe|咖啡|书房|会议/i.test(t);let l="studio",c="interior-stage-room";const d=[];i?(l="cyber",c="cyber-street-lamp",d.push({id:n("prop",1),label:e?"湿润街面":"Street Floor",kind:"floor",position:[0,0,0],rotation:[0,0,0],scale:[1.3,1,1.1],color:"#1e293b"},{id:n("prop",2),label:e?"霓虹立柱 A":"Neon Pillar A",kind:"pillar",position:[-2.6,0,-2],rotation:[0,0,0],scale:[.8,1.2,.8],color:"#0ea5e9"},{id:n("prop",3),label:e?"霓虹立柱 B":"Neon Pillar B",kind:"pillar",position:[2.6,0,-2],rotation:[0,0,0],scale:[.8,1.2,.8],color:"#fb7185"},{id:n("prop",4),label:e?"街巷后墙":"Alley Wall",kind:"wall",position:[0,0,-3.2],rotation:[0,0,0],scale:[1.5,1.1,1],color:"#334155"})):r?(l="golden",c="tang-pavilion-base",d.push({id:n("prop",1),label:e?"石阶基台":"Stone Terrace",kind:"floor",position:[0,0,0],rotation:[0,0,0],scale:[1.2,1,1.2],color:"#78716c"},{id:n("prop",2),label:e?"古风立柱左":"Pavilion Pillar L",kind:"pillar",position:[-1.8,0,-1.6],rotation:[0,0,0],scale:[.9,1,.9],color:"#991b1b"},{id:n("prop",3),label:e?"古风立柱右":"Pavilion Pillar R",kind:"pillar",position:[1.8,0,-1.6],rotation:[0,0,0],scale:[.9,1,.9],color:"#991b1b"},{id:n("prop",4),label:e?"石阶":"Stone Stairs",kind:"stairs",position:[0,0,-2.6],rotation:[0,0,0],scale:[1.3,.8,.8],color:"#a8a29e"},{id:n("prop",5),label:e?"亭门拱顶":"Pavilion Arch",kind:"arch",position:[0,0,-1.8],rotation:[0,0,0],scale:[1.25,1,1],color:"#78716c"})):a?(l="cyber",c="scifi-airlock-door",d.push({id:n("prop",1),label:e?"甲板地板":"Deck Floor",kind:"floor",position:[0,0,0],rotation:[0,0,0],scale:[1.2,1,1.2],color:"#334155"},{id:n("prop",2),label:e?"气闸拱门":"Airlock Arch",kind:"arch",position:[0,0,-2.1],rotation:[0,0,0],scale:[1.2,1,1.2],color:"#64748b"},{id:n("prop",3),label:e?"控制台":"Control Console",kind:"desk",position:[-1.6,0,-.8],rotation:[0,.4,0],scale:[.85,1.15,.8],color:"#475569"},{id:n("prop",4),label:e?"舱壁墙面":"Bulkhead Wall",kind:"wall",position:[0,0,-3.1],rotation:[0,0,0],scale:[1.4,1.05,1],color:"#475569"})):(l="studio",c=o?"interior-stage-room":"hero-prop-pedestal",d.push({id:n("prop",1),label:e?"片场地面":"Stage Floor",kind:"floor",position:[0,0,0],rotation:[0,0,0],scale:[1.1,1,1.1],color:"#475569"},{id:n("prop",2),label:e?"背景墙":"Back Wall",kind:"wall",position:[0,0,-2.8],rotation:[0,0,0],scale:[1.35,1,1],color:"#64748b"},{id:n("prop",3),label:e?"桌面":"Studio Desk",kind:"desk",position:[0,0,0],rotation:[0,0,0],scale:[1.1,1,1],color:"#78716c"},{id:n("prop",4),label:e?"座椅 A":"Chair A",kind:"chair",position:[-.95,0,.25],rotation:[0,Math.PI/2,0],scale:[1,1,1],color:"#57534e"},{id:n("prop",5),label:e?"座椅 B":"Chair B",kind:"chair",position:[.95,0,-.25],rotation:[0,-Math.PI/2,0],scale:[1,1,1],color:"#57534e"})),/sunset|golden|落日|黄昏|夕阳|暖光/i.test(t)?l="golden":/night|moon|月夜|夜晚|暗|neon|赛博/i.test(t)?l="cyber":/studio|棚拍|明亮|白天/i.test(t)&&(l="studio");const h=/solo|single|1\s*person|1\s*character|单人|独角|1人|一人/i.test(t),u=/trio|three|3\s*person|3\s*character|三人|3人|围合/i.test(t),f=u?3:h?1:2,g=/sit|坐|谈判|桌|咖啡|office|desk|餐/i.test(t),x=/chase|追逐|奔跑|run|逃/i.test(t),p=/standoff|对峙|决斗|fight|打斗|action|交锋/i.test(t),m=/crouch|蹲|潜伏|隐蔽/i.test(t),_=/point|指|指挥/i.test(t),M=g?"sit":x?"run":p?"action":m?"crouch":_?"point":"dialogue",b=[],A=["A","B","C"];for(let L=0;L<f;L+=1)b.push({id:n("actor",L+1),label:e?`角色 ${A[L]}`:`Actor ${A[L]}`,color:_s[L%_s.length],position:[0,0,0],rotationY:0,height:L===0?1.74:1.7,posePreset:M});const v=xf(b,u?"trio":x?"chase":p?"standoff":"dialogue").map((L,F)=>g?{...L,position:F===0?[-.9,0,.25]:F===1?[.9,0,-.25]:[0,0,-1.05],posePreset:"sit"}:m?{...L,posePreset:"crouch"}:L),S=/top-?down|俯拍|上帝视角|bird/i.test(t),N=[{id:"cam-1",label:e?"Cam 1 全景":"Cam 1 Wide",position:[3.8,2.2,4.2],target:[0,1,0],fov:wn(24),focalLengthMm:24,aspectRatio:"16:9",shotPreset:"ws"},{id:"cam-2",label:e?"Cam 2 正反打":"Cam 2 OTS",position:[-1.8,1.55,2.1],target:[.6,1.25,-.2],fov:wn(50),focalLengthMm:50,aspectRatio:"16:9",shotPreset:"std"},{id:"cam-3",label:e?"Cam 3 低仰拍":"Cam 3 Low",position:[1.5,.45,2.4],target:[0,1.45,0],fov:wn(35),focalLengthMm:35,aspectRatio:"16:9",shotPreset:"ms"},{id:"cam-4",label:e?"Cam 4 特写":"Cam 4 Close",position:[-.2,1.5,1.85],target:[-.65,1.38,.25],fov:wn(85),focalLengthMm:85,aspectRatio:"16:9",shotPreset:"cu"}];return S&&(N[2]={id:"cam-3",label:e?"Cam 3 俯拍":"Cam 3 Top",position:[.1,5.4,1.4],target:[0,.4,0],fov:wn(24),focalLengthMm:24,aspectRatio:"16:9",shotPreset:"ws"}),{props:d,actors:v,cameras:N,lightingPreset:l,suggestedScultaPresetId:c}}const Yr=60,mM=500,gM=1/24,_M=24;function Mo(s){const e=typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID().slice(0,8):Math.random().toString(36).slice(2,10);return`${s}-${e}`}function us(s){return JSON.parse(JSON.stringify(s))}function vM(s){if(!s)return null;try{const e=JSON.parse(s);return e&&typeof e=="object"?e:null}catch{return null}}function ji(s,e,t){return Math.min(t,Math.max(e,s))}function hi(s){return Math.round(s*1e3)/1e3}function Mf(){return[{id:"cam-1",label:"Cam 1 Wide",position:[3.8,2.4,4.2],target:[0,1,0],fov:45,focalLengthMm:29,aspectRatio:"16:9",shotPreset:"ws"},{id:"cam-2",label:"Cam 2 OTS",position:[-1.8,1.65,2.2],target:[.6,1.25,-.3],fov:40,focalLengthMm:33,aspectRatio:"16:9",shotPreset:"ms"},{id:"cam-3",label:"Cam 3 Low",position:[1.6,.55,2.6],target:[0,1.55,0],fov:42,focalLengthMm:31,aspectRatio:"16:9",shotPreset:"ms"},{id:"cam-4",label:"Cam 4 Top",position:[.2,5.2,1.8],target:[0,.5,0],fov:48,focalLengthMm:27,aspectRatio:"16:9",shotPreset:"ws"}]}function bf(){return[{id:"actor-a",label:"Actor A",color:_s[0],position:[-.8,0,.3],rotationY:.4,rotation:[0,.4,0],height:1.72,posePreset:"dialogue"},{id:"actor-b",label:"Actor B",color:_s[1],position:[.8,0,-.3],rotationY:-2.6,rotation:[0,-2.6,0],height:1.7,posePreset:"dialogue"}]}function yf(){return{version:2,cameras:Mf(),actors:bf(),props:[],lightingPreset:"studio",presetId:"interior-stage-room",showGrid:!0,showThirds:!0,activeCameraId:"cam-1",startCameraId:"cam-1",endCameraId:"cam-2",scenePrompt:"",keyLightAngle:42,ambientIntensity:1,snapshots:[],motion:{durationSec:8,actorTracks:{},cameraTrack:[]},gates:{}}}function xM(s){var i;const e=s&&typeof s=="object"?s:{},t={...yf(),...e,version:2};(!Array.isArray(t.cameras)||t.cameras.length===0)&&(t.cameras=Mf()),(!Array.isArray(t.actors)||t.actors.length===0)&&(t.actors=bf()),Array.isArray(t.props)||(t.props=[]),Array.isArray(t.snapshots)||(t.snapshots=[]);const n=t.motion;return t.motion={durationSec:ji(Number(n==null?void 0:n.durationSec)||8,1,Yr),actorTracks:(n==null?void 0:n.actorTracks)??{},cameraTrack:(n==null?void 0:n.cameraTrack)??[]},t.lightingPreset||(t.lightingPreset="studio"),typeof t.keyLightAngle!="number"&&(t.keyLightAngle=42),typeof t.ambientIntensity!="number"&&(t.ambientIntensity=1),(!t.activeCameraId||!t.cameras.some(r=>r.id===t.activeCameraId))&&(t.activeCameraId=t.cameras[0].id),(!t.startCameraId||!t.cameras.some(r=>r.id===t.startCameraId))&&(t.startCameraId=t.cameras[0].id),(!t.endCameraId||!t.cameras.some(r=>r.id===t.endCameraId))&&(t.endCameraId=((i=t.cameras[1])==null?void 0:i.id)??t.cameras[0].id),(!t.gates||typeof t.gates!="object")&&(t.gates={}),t}function MM(s,e=45){return s?s.focalLengthMm!==void 0?wn(s.focalLengthMm):s.fov??e:e}function fd(s){return s?s.focalLengthMm!==void 0?s.focalLengthMm:ta(s.fov??45):35}function bM(s){let e=0;for(const t of s){const n=/^cam-(\d+)$/.exec(t.id);n&&(e=Math.max(e,Number(n[1])))}return e+1}var ma,ga,_a,va,xa,Ma,ba,ya,Sa,Ea,Ta,wa,Aa,Ra,Ca,Pa,La,Ia,Da,Na,Ua;class yM{constructor(){sn(this,ma,St(null));sn(this,ga,St("Untitled stage"));sn(this,_a,St(null));sn(this,va,St(null));sn(this,xa,St(null));sn(this,Ma,St(Gr(yf())));sn(this,ba,St(!1));sn(this,ya,St(null));sn(this,Sa,St("director"));sn(this,Ea,St("translate"));sn(this,Ta,St(!1));sn(this,wa,St(!1));sn(this,Aa,St(null));sn(this,Ra,St(Gr([])));sn(this,Ca,St(Gr([])));sn(this,Pa,St(Gr([])));sn(this,La,St(!1));sn(this,Ia,St(!1));sn(this,Da,St(!1));sn(this,Na,St(0));sn(this,Ua,St(!1));pt(this,"saveTimer",null);pt(this,"gestureSnapshot",null);pt(this,"pendingRemote",!1);pt(this,"lastCaptureRequestSig","")}get compositionId(){return w(yt(this,ma))}set compositionId(e){dt(yt(this,ma),e,!0)}get title(){return w(yt(this,ga))}set title(e){dt(yt(this,ga),e,!0)}get canvasId(){return w(yt(this,_a))}set canvasId(e){dt(yt(this,_a),e,!0)}get projectId(){return w(yt(this,va))}set projectId(e){dt(yt(this,va),e,!0)}get updatedAt(){return w(yt(this,xa))}set updatedAt(e){dt(yt(this,xa),e,!0)}get doc(){return w(yt(this,Ma))}set doc(e){dt(yt(this,Ma),e,!0)}get loaded(){return w(yt(this,ba))}set loaded(e){dt(yt(this,ba),e,!0)}get selected(){return w(yt(this,ya))}set selected(e){dt(yt(this,ya),e,!0)}get viewMode(){return w(yt(this,Sa))}set viewMode(e){dt(yt(this,Sa),e,!0)}get transformMode(){return w(yt(this,Ea))}set transformMode(e){dt(yt(this,Ea),e,!0)}get dragInProgress(){return w(yt(this,Ta))}set dragInProgress(e){dt(yt(this,Ta),e,!0)}get saving(){return w(yt(this,wa))}set saving(e){dt(yt(this,wa),e,!0)}get lastSavedAt(){return w(yt(this,Aa))}set lastSavedAt(e){dt(yt(this,Aa),e,!0)}get history(){return w(yt(this,Ra))}set history(e){dt(yt(this,Ra),e,!0)}get future(){return w(yt(this,Ca))}set future(e){dt(yt(this,Ca),e,!0)}get captures(){return w(yt(this,Pa))}set captures(e){dt(yt(this,Pa),e,!0)}get captureBusy(){return w(yt(this,La))}set captureBusy(e){dt(yt(this,La),e,!0)}get syncing(){return w(yt(this,Ia))}set syncing(e){dt(yt(this,Ia),e,!0)}get recording(){return w(yt(this,Da))}set recording(e){dt(yt(this,Da),e,!0)}get playhead(){return w(yt(this,Na))}set playhead(e){dt(yt(this,Na),e,!0)}get playing(){return w(yt(this,Ua))}set playing(e){dt(yt(this,Ua),e,!0)}get activeCamera(){return this.doc.cameras.find(e=>e.id===this.doc.activeCameraId)??this.doc.cameras[0]}get startCamera(){return this.doc.cameras.find(e=>e.id===this.doc.startCameraId)??this.doc.cameras[0]}get endCamera(){return this.doc.cameras.find(e=>e.id===this.doc.endCameraId)??this.doc.cameras[1]??this.doc.cameras[0]}get selectedActor(){var e;return((e=this.selected)==null?void 0:e.kind)==="actor"?this.doc.actors.find(t=>{var n;return t.id===((n=this.selected)==null?void 0:n.id)}):void 0}get selectedProp(){var e;return((e=this.selected)==null?void 0:e.kind)==="prop"?(this.doc.props??[]).find(t=>{var n;return t.id===((n=this.selected)==null?void 0:n.id)}):void 0}get selectedCamera(){var e;return((e=this.selected)==null?void 0:e.kind)==="camera"?this.doc.cameras.find(t=>{var n;return t.id===((n=this.selected)==null?void 0:n.id)}):void 0}get motion(){return this.doc.motion??{durationSec:8,actorTracks:{},cameraTrack:[]}}get canUndo(){return this.history.length>0}get canRedo(){return this.future.length>0}async loadBySession(e){const t=await zn.getBySession(e);return this.applyServer(t),t}async loadById(e){const t=await zn.getComposition(e);return this.applyServer(t),t}async loadByCanvas(e){const t=await zn.getByCanvas(e);return this.applyServer(t),t}applyServer(e){this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=null),this.compositionId=e.id,this.title=e.title,this.canvasId=e.canvas_id??null,this.projectId=e.project_id??null,this.updatedAt=e.updated_at??null,this.doc=xM(e.scene);const t=this.selected;t&&(t.kind==="actor"&&this.doc.actors.some(i=>i.id===t.id)||t.kind==="prop"&&(this.doc.props??[]).some(i=>i.id===t.id)||t.kind==="camera"&&this.doc.cameras.some(i=>i.id===t.id))||(this.selected=this.doc.actors[0]?{kind:"actor",id:this.doc.actors[0].id}:null),this.history=[],this.future=[],this.playhead=Math.min(this.playhead,this.motion.durationSec),this.playing=!1,this.loaded=!0}async reload(){if(this.compositionId!=null)try{const e=await zn.getComposition(this.compositionId);this.applyServer(e)}catch{}}scheduleSave(){this.compositionId!=null&&(this.saveTimer&&clearTimeout(this.saveTimer),this.saveTimer=setTimeout(()=>{this.saveTimer=null,this.flushSave()},mM))}async flushSave(){if(this.saveTimer&&(clearTimeout(this.saveTimer),this.saveTimer=null),this.compositionId==null)return;const e=this.compositionId;this.saving=!0;const t=await zn.patchComposition(e,{scene_json:JSON.stringify(this.doc),...this.updatedAt?{base_updated_at:this.updatedAt}:{}});if(this.saving=!1,t.ok){this.compositionId===e&&(this.updatedAt=t.composition.updated_at??this.updatedAt,this.lastSavedAt=Date.now());return}if(t.conflict){try{const n=await zn.getComposition(e);this.compositionId===e&&(this.applyServer(n),It.info(q("stage.serverReloaded")))}catch{}return}t.status!==0&&It.error(t.message)}async handleShotUpdated(e){if(e.shot_id!==this.compositionId||this.compositionId==null)return;const t=e.reason??"";if(!(t==="patched"||t==="created")){if(this.dragInProgress){this.pendingRemote=!0;return}await this.reload()}}commit(e,t=!0){t&&(this.history=[...this.history,us(this.doc)].slice(-24),this.future=[]),this.doc=e,this.ensureSelection(),this.scheduleSave()}patchStage(e,t=!0){this.commit({...this.doc,...e},t)}ensureSelection(){const e=this.selected;if(!e)return;e.kind==="actor"&&this.doc.actors.some(n=>n.id===e.id)||e.kind==="prop"&&(this.doc.props??[]).some(n=>n.id===e.id)||e.kind==="camera"&&this.doc.cameras.some(n=>n.id===e.id)||(this.selected=this.doc.actors[0]?{kind:"actor",id:this.doc.actors[0].id}:null)}select(e){this.selected=e}beginGesture(){this.gestureSnapshot=us(this.doc),this.dragInProgress=!0}endGesture(){this.dragInProgress=!1;const e=this.gestureSnapshot;this.gestureSnapshot=null,e&&JSON.stringify(e)!==JSON.stringify(this.doc)&&(this.history=[...this.history,e].slice(-24),this.future=[]),this.pendingRemote?(this.pendingRemote=!1,this.handleShotUpdated({shot_id:this.compositionId??void 0,reason:"remote"})):this.scheduleSave()}liveActorTransform(e,t){const n=this.doc.actors.find(i=>i.id===e);n&&(t.position&&(n.position=[...t.position]),t.rotation&&(n.rotation=[...t.rotation]),t.rotationY!==void 0&&(n.rotationY=t.rotationY),t.scale&&(n.scale=[...t.scale]),this.scheduleSave())}livePropTransform(e,t){const n=(this.doc.props??[]).find(i=>i.id===e);n&&(t.position&&(n.position=[...t.position]),t.rotation&&(n.rotation=[...t.rotation]),t.scale&&(n.scale=[...t.scale]),this.scheduleSave())}liveCameraPose(e,t){const n=this.doc.cameras.find(i=>i.id===e);n&&(t.position&&(n.position=[...t.position]),t.target&&(n.target=[...t.target]),this.scheduleSave())}undo(){if(this.history.length===0)return;const e=this.history[this.history.length-1];this.history=this.history.slice(0,-1),this.future=[...this.future,us(this.doc)],this.doc=us(e),this.ensureSelection(),this.scheduleSave()}redo(){if(this.future.length===0)return;const e=this.future[this.future.length-1];this.future=this.future.slice(0,-1),this.history=[...this.history,us(this.doc)].slice(-24),this.doc=us(e),this.ensureSelection(),this.scheduleSave()}addActor(){const e=Jf(this.doc.actors,q("stage.actor"),0);if(!e){It.info(q("stage.actorLimit"));return}this.commit({...this.doc,actors:[...this.doc.actors,e]}),this.selected={kind:"actor",id:e.id}}updateActor(e,t,n=!0){const i=this.doc.actors.map(r=>{if(r.id!==e)return r;const a={...r,...t};return t.rotationY!==void 0&&t.rotation===void 0&&(a.rotation=[0,t.rotationY,0]),a});this.commit({...this.doc,actors:i},n)}setActorJoints(e,t){const n=this.doc.actors.map(i=>i.id===e?{...i,...Object.keys(t).length?{poseJoints:{...t}}:{}}:i);if(!Object.keys(t).length)for(const i of n)i.id===e&&delete i.poseJoints;this.commit({...this.doc,actors:n})}removeActor(e){if(this.doc.actors.length<=1){It.info(q("stage.lastActor"));return}const t=this.doc.actors.filter(i=>i.id!==e),n={...this.motion.actorTracks};delete n[e],this.commit({...this.doc,actors:t,motion:{...this.motion,actorTracks:n}})}applyFormation(e){this.commit({...this.doc,actors:xf(this.doc.actors,e)})}addProp(e){const t=this.doc.props??[],n=pr.find(o=>o.kind===e)??pr[0],i=t.length,r=[hi((i%4-1.5)*1.1),0,hi(Math.floor(i/4)*1.2-.4)],a={id:Mo("prop"),label:`${Zr.current==="zh"?n.labelZh:n.labelEn} ${i+1}`,kind:e,position:r,rotation:[0,0,0],scale:[...n.defaultScale],color:n.defaultColor};this.commit({...this.doc,props:[...t,a]}),this.selected={kind:"prop",id:a.id}}updateProp(e,t){const n=(this.doc.props??[]).map(i=>i.id===e?{...i,...t}:i);this.commit({...this.doc,props:n})}duplicateProp(e){const t=this.doc.props??[];if(t.length>=64){It.info(q("stage.propLimit"));return}const n={...us(e),id:Mo("prop"),label:`${e.label} ${q("stage.copySuffix")}`,position:[hi(e.position[0]+.6),e.position[1],hi(e.position[2]+.4)]};this.commit({...this.doc,props:[...t,n]}),this.selected={kind:"prop",id:n.id}}removeProp(e){this.commit({...this.doc,props:(this.doc.props??[]).filter(t=>t.id!==e)})}addCameraFromView(e){var r;if(this.doc.cameras.length>=24){It.info(q("stage.cameraLimit"));return}const t=bM(this.doc.cameras),n=ta(ji(e.fov,12,110)),i={id:`cam-${t}`,label:Zr.current==="zh"?`机位 ${t}`:`Cam ${t}`,position:e.position.map(hi),target:e.target.map(hi),fov:wn(n),focalLengthMm:n,aspectRatio:((r=this.activeCamera)==null?void 0:r.aspectRatio)??"16:9"};this.commit({...this.doc,cameras:[...this.doc.cameras,i],activeCameraId:i.id}),this.selected={kind:"camera",id:i.id}}updateCamera(e,t,n=!0){const i=this.doc.cameras.map(r=>{if(r.id!==e)return r;const a={...r,...t};return t.focalLengthMm!==void 0&&t.fov===void 0&&(a.fov=wn(t.focalLengthMm)),t.fov!==void 0&&t.focalLengthMm===void 0&&(a.focalLengthMm=ta(t.fov)),a});this.commit({...this.doc,cameras:i},n)}overwriteCameraWithView(e,t){const n=ta(ji(t.fov,12,110));this.updateCamera(e,{position:t.position.map(hi),target:t.target.map(hi),fov:wn(n),focalLengthMm:n})}removeCamera(e){if(this.doc.cameras.length<=1){It.info(q("stage.lastCamera"));return}const t=this.doc.cameras.filter(r=>r.id!==e),n=t[0].id,i=r=>!r||r===e?n:r;this.commit({...this.doc,cameras:t,activeCameraId:i(this.doc.activeCameraId),startCameraId:i(this.doc.startCameraId),endCameraId:i(this.doc.endCameraId),snapshots:this.doc.snapshots})}setActiveCamera(e){this.doc.cameras.some(t=>t.id===e)&&this.patchStage({activeCameraId:e},!1)}setCameraMove(e,t){const n={};e&&this.doc.cameras.some(i=>i.id===e)&&(n.startCameraId=e),t&&this.doc.cameras.some(i=>i.id===t)&&(n.endCameraId=t),Object.keys(n).length&&this.patchStage(n)}setLighting(e){this.patchStage(e)}setEnvironment(e){const t={};e.scenePrompt!==void 0&&(t.scenePrompt=e.scenePrompt),e.glbPath!==void 0&&e.glbPath&&(t.glbPath=e.glbPath),e.backdropImagePath!==void 0&&e.backdropImagePath&&(t.backdropImagePath=e.backdropImagePath);const n={...this.doc,...t};e.glbPath===null&&delete n.glbPath,e.backdropImagePath===null&&delete n.backdropImagePath,this.commit(n)}setShowGrid(e){this.patchStage({showGrid:e},!1)}setShowThirds(e){this.patchStage({showThirds:e},!1)}buildFromPrompt(e){const t=e.trim();if(!t)return;const n=pM(t.slice(0,4e3),Zr.current==="zh"),i=t.toLowerCase();let r="cam-1";/top-?down|俯拍|上帝视角|bird/i.test(i)||/low-?angle|低仰|仰拍|低机位/i.test(i)?r="cam-3":/close-?up|特写|近景/i.test(i)&&(r="cam-4");const a=this.motion;this.commit({...this.doc,actors:n.actors,props:n.props,cameras:n.cameras,lightingPreset:n.lightingPreset,activeCameraId:r,startCameraId:"cam-1",endCameraId:"cam-2",scenePrompt:t.slice(0,4e3),motion:{...a,actorTracks:{}}}),this.selected=n.actors[0]?{kind:"actor",id:n.actors[0].id}:null}setMotion(e){const t=ji(e.durationSec,1,Yr);this.commit({...this.doc,motion:{...e,durationSec:t}}),this.playhead>t&&(this.playhead=t)}addKeyframe(e,t,n){const i=this.doc.actors.find(h=>h.id===e);if(!i)return;const r=ji(Number(t)||0,0,Yr),a=this.motion,o=[...a.actorTracks[e]??[]],l={id:Mo("kf"),time:hi(r),position:n!=null&&n.position?[...n.position]:[...i.position],rotationY:(n==null?void 0:n.rotationY)??i.rotationY??0,...i.uniformScale!==void 0?{uniformScale:i.uniformScale}:{},...i.poseJoints&&Object.keys(i.poseJoints).length?{joints:{...i.poseJoints}}:{},...n},c=o.findIndex(h=>Math.abs(h.time-r)<=gM);c>=0?(l.id=o[c].id,o[c]=l):o.push(l),o.sort((h,u)=>h.time-u.time);const d={...a.actorTracks,[e]:o};this.setMotion({...a,actorTracks:d,durationSec:Math.max(a.durationSec,r)})}updateKeyframe(e,t,n){const i=this.motion,r=i.actorTracks[e];if(!r)return;const a=r.map(l=>{if(l.id!==t)return l;const c={...l,...n};return n.time!==void 0&&(c.time=hi(ji(n.time,0,Yr))),c}).sort((l,c)=>l.time-c.time),o=a.reduce((l,c)=>Math.max(l,c.time),0);this.setMotion({...i,actorTracks:{...i.actorTracks,[e]:a},durationSec:Math.max(i.durationSec,o)})}moveKeyframeTime(e,t,n){this.updateKeyframe(e,t,{time:n})}removeKeyframe(e,t){const n=this.motion,i=n.actorTracks[e]??[];if(i.length<=1){It.info(q("stage.lastKeyframe"));return}const r=i.filter(o=>o.id!==t),a={...n.actorTracks};r.length?a[e]=r:delete a[e],this.setMotion({...n,actorTracks:a})}setDuration(e){const t=ji(Number(e)||8,1,Yr);this.setMotion({...this.motion,durationSec:t})}clearMotion(){this.setMotion({...this.motion,actorTracks:{},cameraTrack:[]})}setPlayhead(e){this.playhead=ji(e,0,this.motion.durationSec)}setPlaying(e){this.playing=e}async refreshCaptures(){this.compositionId!=null&&(this.captures=await zn.listCaptures(this.compositionId))}stampCaptureLocally(e,t,n,i){if(!t)return;const r=this.doc,a=r.cameras.map(c=>e&&c.id===e&&i==="image"?{...c,lastCapturePath:t,lastCaptureUrl:`/api/file?path=${encodeURIComponent(t)}`}:c),l=[{id:Mo("snap"),cameraId:e??"",label:n||q("stage.capture"),assetPath:t,createdAt:new Date().toISOString()},...r.snapshots??[]].slice(0,_M);this.doc={...r,cameras:a,snapshots:l}}async addCaptureFromDataUrl(e,t,n={}){if(this.compositionId==null)return null;const i=await zn.uploadCapture(this.compositionId,e,t,n);return i?(await this.refreshCaptures(),this.stampCaptureLocally(n.cameraId,i.file_path,t,i.kind),i.composition_updated_at&&(this.updatedAt=i.composition_updated_at),i):null}async deleteCapture(e){this.compositionId!=null&&(await zn.deleteCapture(this.compositionId,e),await this.refreshCaptures())}async pollCaptureRequest(){if(this.compositionId==null)return null;try{const e=await fetch(`/api/shots/${this.compositionId}`);if(!e.ok)return null;const t=await e.json();if(!t.capture_request_json)return this.lastCaptureRequestSig="",null;const n=vM(t.capture_request_json);if(!n)return null;const i=JSON.stringify(n);return i===this.lastCaptureRequestSig?null:(this.lastCaptureRequestSig=i,n)}catch{return null}}async recordGate(e,t){if(this.compositionId==null)return;const n=await zn.recordGate(this.compositionId,e,{note:t}),i={...this.doc.gates??{},...n.gates};this.doc={...this.doc,gates:i};try{const r=await zn.getComposition(this.compositionId);this.updatedAt=r.updated_at??this.updatedAt}catch{}}async uploadFileToAssets(e){const t=new FormData;t.append("file",e);try{const n=await fetch("/api/playground/uploads",{method:"POST",body:t});if(!n.ok){let r=`${n.status}`;try{const a=await n.json();a!=null&&a.detail&&(r=a.detail)}catch{}throw new Error(r)}return(await n.json()).path??null}catch(n){return It.error(n instanceof Error?n.message:q("stage.uploadFailed")),null}}}ma=new WeakMap,ga=new WeakMap,_a=new WeakMap,va=new WeakMap,xa=new WeakMap,Ma=new WeakMap,ba=new WeakMap,ya=new WeakMap,Sa=new WeakMap,Ea=new WeakMap,Ta=new WeakMap,wa=new WeakMap,Aa=new WeakMap,Ra=new WeakMap,Ca=new WeakMap,Pa=new WeakMap,La=new WeakMap,Ia=new WeakMap,Da=new WeakMap,Na=new WeakMap,Ua=new WeakMap;function SM(){return new yM}const Bn=SM();function bo(s){return new Promise((e,t)=>{const n=new FileReader;n.onload=()=>e(String(n.result)),n.onerror=()=>t(n.error??new Error("Could not read blob")),n.readAsDataURL(s)})}async function yo(s,e){try{const n=(await Yl.get(s)).nodes.find(i=>i.type==="entity"&&i.entity_type==="stage"&&i.entity_id===e);return n?n.id:null}catch{return null}}async function So(s,e,t){try{const n=await Yl.createNode(s,{type:t.kind,title:t.title.slice(0,200),artifact_path:t.artifactPath,...t.x!==void 0?{x:t.x}:{},...t.y!==void 0?{y:t.y}:{}});if(e!=null)try{await Yl.createEdge(s,{src_node_id:e,dst_node_id:n.id,kind:"data",dst_role:t.dstRole})}catch{}return n.id}catch{return null}}const mr={idle:{id:"idle",labelZh:"站立",labelEn:"Idle",pelvisYOffset:0,joints:{headYaw:0,headPitch:0,torsoLean:.02,leftArmRaise:.06,rightArmRaise:-.04,leftElbow:.18,rightElbow:.16,leftLegSwing:.03,rightLegSwing:-.04}},walk:{id:"walk",labelZh:"行走",labelEn:"Walk",pelvisYOffset:-.02,joints:{headYaw:0,headPitch:-.04,torsoLean:.08,leftArmRaise:-.35,rightArmRaise:.42,leftElbow:.35,rightElbow:.45,leftLegSwing:.45,rightLegSwing:-.38}},run:{id:"run",labelZh:"奔跑",labelEn:"Run",pelvisYOffset:-.07,joints:{headYaw:0,headPitch:-.08,torsoLean:.28,leftArmRaise:-.75,rightArmRaise:.92,leftElbow:1.25,rightElbow:1.35,leftLegSwing:.85,rightLegSwing:-.78}},sit:{id:"sit",labelZh:"坐姿",labelEn:"Sit",pelvisYOffset:-.36,joints:{headYaw:0,headPitch:-.03,torsoLean:-.06,leftArmRaise:.35,rightArmRaise:.42,leftElbow:.85,rightElbow:.92,leftLegSwing:1.48,rightLegSwing:1.45}},dialogue:{id:"dialogue",labelZh:"对话",labelEn:"Dialogue",pelvisYOffset:0,joints:{headYaw:.12,headPitch:.03,torsoLean:.05,leftArmRaise:.24,rightArmRaise:.52,leftElbow:.65,rightElbow:1.05,leftLegSwing:.06,rightLegSwing:-.08}},action:{id:"action",labelZh:"动作",labelEn:"Action",pelvisYOffset:-.1,joints:{headYaw:-.18,headPitch:-.06,torsoLean:.22,leftArmRaise:1.15,rightArmRaise:-.45,leftElbow:.45,rightElbow:1.15,leftLegSwing:.65,rightLegSwing:-.58}},crouch:{id:"crouch",labelZh:"蹲伏",labelEn:"Crouch",pelvisYOffset:-.27,joints:{headYaw:0,headPitch:.12,torsoLean:.36,leftArmRaise:.48,rightArmRaise:.62,leftElbow:1.1,rightElbow:.95,leftLegSwing:.96,rightLegSwing:.68}},point:{id:"point",labelZh:"指引",labelEn:"Point",pelvisYOffset:0,joints:{headYaw:-.08,headPitch:.02,torsoLean:.06,leftArmRaise:-.05,rightArmRaise:1.48,leftElbow:.2,rightElbow:.08,leftLegSwing:.12,rightLegSwing:-.14}}},EM=["idle","dialogue","walk","run","sit","action","crouch","point"],Sf=.9;function TM(s){try{return new lt(s||"#22d3ee")}catch{return new lt("#22d3ee")}}function wM(s,e){const t=document.createElement("canvas");t.width=256,t.height=64;const n=t.getContext("2d");if(n){n.clearRect(0,0,t.width,t.height);const r=14;n.font='600 24px "Albert Sans", "PingFang SC", "Microsoft YaHei", sans-serif';const a=n.measureText(s),o=Math.min(244,Math.max(76,a.width+r*2+18)),l=42,c=(t.width-o)/2,d=(t.height-l)/2,h=21;n.beginPath(),n.moveTo(c+h,d),n.lineTo(c+o-h,d),n.quadraticCurveTo(c+o,d,c+o,d+h),n.lineTo(c+o,d+l-h),n.quadraticCurveTo(c+o,d+l,c+o-h,d+l),n.lineTo(c+h,d+l),n.quadraticCurveTo(c,d+l,c,d+l-h),n.lineTo(c,d+h),n.quadraticCurveTo(c,d,c+h,d),n.closePath(),n.fillStyle="rgba(14, 16, 24, 0.84)",n.fill(),n.lineWidth=2.5,n.strokeStyle=e||"#22d3ee",n.stroke(),n.beginPath(),n.arc(c+18,d+l/2,5,0,Math.PI*2),n.fillStyle=e||"#22d3ee",n.fill(),n.fillStyle="#f8fafc",n.textBaseline="middle",n.textAlign="left",n.fillText(s,c+30,d+l/2+1,o-42)}const i=new Am(t);return i.colorSpace=on,i.needsUpdate=!0,i}function AM(s){s.traverse(e=>{const t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)})}function RM(s,e){s.userData={entityKind:"actor",entityId:e},s.traverse(t=>{t.userData={entityKind:"actor",entityId:e}})}function CM(s,e){const t=mr[s??"idle"]??mr.idle;return{pelvisYOffset:t.pelvisYOffset,joints:{headYaw:(e==null?void 0:e.headYaw)??t.joints.headYaw,headPitch:(e==null?void 0:e.headPitch)??t.joints.headPitch,torsoLean:(e==null?void 0:e.torsoLean)??t.joints.torsoLean,leftArmRaise:(e==null?void 0:e.leftArmRaise)??t.joints.leftArmRaise,rightArmRaise:(e==null?void 0:e.rightArmRaise)??t.joints.rightArmRaise,leftElbow:(e==null?void 0:e.leftElbow)??t.joints.leftElbow,rightElbow:(e==null?void 0:e.rightElbow)??t.joints.rightElbow,leftLegSwing:(e==null?void 0:e.leftLegSwing)??t.joints.leftLegSwing,rightLegSwing:(e==null?void 0:e.rightLegSwing)??t.joints.rightLegSwing}}}function Uc(s,e,t){const{pelvisYOffset:n,joints:i}=CM(e,t);s.pelvisPivot.position.y=Sf+n,s.spinePivot.rotation.set(0,0,-i.torsoLean),s.headPivot.rotation.set(0,i.headYaw,i.headPitch),s.leftShoulderPivot.rotation.set(-.08,0,i.leftArmRaise),s.rightShoulderPivot.rotation.set(.08,0,i.rightArmRaise),s.leftElbowPivot.rotation.set(0,0,Math.max(0,i.leftElbow)),s.rightElbowPivot.rotation.set(0,0,Math.max(0,i.rightElbow)),s.leftHipPivot.rotation.set(0,0,i.leftLegSwing),s.rightHipPivot.rotation.set(0,0,i.rightLegSwing);const r=e==="sit",a=e==="crouch",o=r?-1.48:a?-1.55:i.leftLegSwing<0?-.32:-.14,l=r?-1.45:a?-1.42:i.rightLegSwing<0?-.32:-.14;s.leftKneePivot.rotation.set(0,0,o),s.rightKneePivot.rotation.set(0,0,l),s.root.updateMatrixWorld(!0)}function PM(s,e){const t=new jt;t.name=`stage-actor-${s.id}`;const n=TM(s.color),i=n.clone().multiplyScalar(.38),r=n.clone().lerp(new lt(16777215),.35),a=new vi({color:n,roughness:.42,metalness:.14,emissive:n,emissiveIntensity:.1}),o=new vi({color:i,roughness:.55,metalness:.22}),l=new vi({color:r,emissive:n,emissiveIntensity:.55,roughness:.25,metalness:.12}),c=new Oi({color:n,transparent:!0,opacity:e!=null&&e.selected?.95:.48,side:Kn}),d=new ve(new ad(.28,e!=null&&e.selected?.39:.34,36),c);d.rotation.x=-Math.PI/2,d.position.y=.012,t.add(d);const h=new ve(new Qo(.065,.15,4),l);h.rotation.z=-Math.PI/2,h.scale.set(1,1,.35),h.position.set(.42,.024,0),t.add(h);const u=new jt;t.add(u);const f=new jt;f.position.set(0,Sf,0),u.add(f);const g=new ve(new Di(.115,.12,6,12),o);g.rotation.x=Math.PI/2,g.scale.set(.85,1,.95),f.add(g);const x=new jt;x.position.set(0,.06,0),f.add(x);const p=new ve(new $t(.105,.098,.18,14),o);p.position.set(0,.09,0),x.add(p);const m=new ve(new Di(.145,.24,8,16),a);m.scale.set(.74,1,1.24),m.position.set(0,.31,0),x.add(m);const _=new ve(new Di(.055,.28,6,10),o);_.rotation.x=Math.PI/2,_.position.set(0,.44,0),x.add(_);const M=new jt;M.position.set(0,.5,0),x.add(M);const b=new ve(new $t(.048,.054,.09,12),o);b.position.set(0,.04,0),M.add(b);const A=new ve(new Ui(.118,18,14),a);A.scale.set(1.06,1.14,.96),A.position.set(0,.175,0),M.add(A);const T=new ve(new Tt(.042,.036,.14),l);T.position.set(.108,.185,0),M.add(T);const v=new ve(new Qo(.036,.085,10),l);v.rotation.z=-Math.PI/2,v.position.set(.148,.17,0),M.add(v);const S=ce=>{const G=new jt;G.position.set(0,.43,ce*.215),x.add(G);const re=new ve(new Ui(.056,12,10),o);G.add(re);const k=new ve(new Di(.046,.2,6,10),a);k.position.set(0,-.145,0),G.add(k);const te=new jt;te.position.set(0,-.29,0),G.add(te);const be=new ve(new Ui(.044,10,8),o);te.add(be);const H=new ve(new Di(.04,.19,6,10),a);H.position.set(0,-.135,0),te.add(H);const de=new ve(new Tt(.058,.082,.042),o);return de.position.set(.008,-.28,0),te.add(de),{shoulderPivot:G,elbowPivot:te}},N=S(-1),L=S(1),F=ce=>{const G=new jt;G.position.set(0,-.02,ce*.105),f.add(G);const re=new ve(new Ui(.06,12,10),o);G.add(re);const k=new ve(new Di(.058,.28,6,12),a);k.position.set(0,-.21,0),G.add(k);const te=new jt;te.position.set(0,-.42,0),G.add(te);const be=new ve(new Ui(.05,10,8),o);te.add(be);const H=new ve(new Di(.048,.28,6,12),o);H.position.set(0,-.205,0),te.add(H);const de=new ve(new Tt(.18,.058,.088),a);return de.position.set(.045,-.431,0),te.add(de),{hipPivot:G,kneePivot:te}},X=F(-1),J=F(1),P=wM(s.label||"Actor",s.color),z=new Yu({map:P,transparent:!0,depthTest:!1,depthWrite:!1}),K=new vm(z);K.scale.set(.95,.24,1),K.position.set(0,2.04,0),K.visible=(e==null?void 0:e.showLabel)!==!1,K.renderOrder=10,u.add(K),AM(u),RM(t,s.id);const V={root:t,bodyScaleGroup:u,selectionRing:d,ringMat:c,bodyMat:a,jointMat:o,accentMat:l,labelSprite:K,labelText:s.label||"Actor",accentColor:s.color||"#22d3ee",pelvisPivot:f,spinePivot:x,headPivot:M,leftShoulderPivot:N.shoulderPivot,leftElbowPivot:N.elbowPivot,rightShoulderPivot:L.shoulderPivot,rightElbowPivot:L.elbowPivot,leftHipPivot:X.hipPivot,leftKneePivot:X.kneePivot,rightHipPivot:J.hipPivot,rightKneePivot:J.kneePivot};return Oc(V,s),Uc(V,s.posePreset,s.poseJoints),V}function Oc(s,e,t){const n=Math.max(.5,Math.min(1.6,(e.height??1.72)/1.72)),i=Math.max(.4,Math.min(2.5,e.uniformScale??1)),[r,a,o]=e.scale??[1,1,1];s.bodyScaleGroup.scale.set(n*i*r,n*i*a,n*i*o);const[l,c,d]=e.position;s.root.position.set(l,c,d),e.rotation?s.root.rotation.set(e.rotation[0],e.rotation[1],e.rotation[2]):s.root.rotation.set(0,e.rotationY??0,0),s.root.visible=e.visible!==!1,(t==null?void 0:t.selected)!==void 0&&(s.ringMat.opacity=t.selected?.96:.44,s.selectionRing.scale.setScalar(t.selected?1.12:1)),(t==null?void 0:t.showLabel)!==void 0&&(s.labelSprite.visible=t.showLabel)}var LM=et('<button type="button" class="otv-d3d-icon-btn xs">✕</button>'),IM=et('<div><button type="button" class="otv-d3d-tree-select"><svg viewBox="0 0 12 12" class="otv-d3d-dot-svg" aria-hidden="true"><circle cx="6" cy="6" r="5"></circle></svg> <span class="otv-d3d-tree-label"> </span></button> <button type="button" class="otv-d3d-icon-btn xs"> </button> <!></div>'),Fr=et('<div class="otv-d3d-muted-note"> </div>'),DM=et('<div><button type="button" class="otv-d3d-tree-select"><span class="otv-d3d-xyz-tag">▣</span> <span class="otv-d3d-tree-label"> </span></button> <button type="button" class="otv-d3d-icon-btn xs"> </button> <button type="button" class="otv-d3d-icon-btn xs">✕</button></div>'),NM=et('<div><button type="button" class="otv-d3d-tree-select"><span class="otv-d3d-xyz-tag">◉</span> <span class="otv-d3d-tree-label"> </span></button> <span class="otv-d3d-muted-note"> </span></div>'),UM=et('<div class="otv-d3d-panel-header"><span> </span> <span class="otv-d3d-pill"> </span></div> <div class="otv-d3d-search-box"><input type="text" class="otv-d3d-input-bare"/></div> <div class="otv-d3d-tree-group"><div class="otv-d3d-tree-group-title"><span> </span> <button type="button" class="otv-d3d-icon-btn xs">＋</button></div> <!></div> <div class="otv-d3d-tree-group"><div class="otv-d3d-tree-group-title"><span> </span></div> <!></div> <div class="otv-d3d-tree-group"><div class="otv-d3d-tree-group-title"><span> </span></div> <!></div>',1),Ys=et('<button type="button" class="otv-d3d-btn xs"> </button>'),OM=et('<button type="button"><svg viewBox="0 0 16 16" class="otv-d3d-swatch-svg" aria-hidden="true"><circle cx="8" cy="8" r="7"></circle></svg> <span class="otv-d3d-item-card-meta"><span class="otv-d3d-item-card-title"> </span> <span class="otv-d3d-item-card-sub"> </span></span></button>'),FM=et('<div class="otv-d3d-panel-header"><span> </span> <button type="button" class="otv-d3d-btn primary xs"> </button></div> <div class="otv-d3d-section-label"> </div> <div class="otv-d3d-grid-2"></div> <div class="otv-d3d-section-label"> </div> <div class="otv-d3d-card-list"></div>',1),kM=et("<span> </span>"),BM=et('<button type="button"><span class="otv-d3d-xyz-tag">◉</span> <span class="otv-d3d-item-card-meta"><span class="otv-d3d-item-card-title"> </span> <span class="otv-d3d-item-card-sub"> </span></span> <!></button>'),qh=et("<option> </option>"),zM=et('<div class="otv-d3d-panel-header"><span> </span> <button type="button" class="otv-d3d-btn primary xs"> </button></div> <div class="otv-d3d-card-list"></div> <div class="otv-d3d-section-label"> </div> <div class="otv-d3d-grid-2"></div> <div class="otv-d3d-section-label"> </div> <div class="otv-d3d-ab-row"><select class="otv-d3d-select"></select> <span>→</span> <select class="otv-d3d-select"></select></div> <div class="otv-d3d-grid-2"><button type="button" class="otv-d3d-btn xs"> </button> <button type="button" class="otv-d3d-btn primary xs"> </button></div>',1),GM=et('<div><button type="button" class="otv-d3d-tree-select"><span class="otv-d3d-xyz-tag">▣</span> <span class="otv-d3d-tree-label"> </span></button> <button type="button" class="otv-d3d-icon-btn xs">⧉</button> <button type="button" class="otv-d3d-icon-btn xs">✕</button></div>'),HM=et('<div class="otv-d3d-panel-header"><span> </span></div> <div class="otv-d3d-section-label"> </div> <div class="otv-d3d-grid-2"></div> <div class="otv-d3d-section-label"> </div> <div class="otv-d3d-grid-2"><button type="button" class="otv-d3d-btn xs"> </button> <!></div> <div class="otv-d3d-section-label"> </div> <div class="otv-d3d-card-list"></div>',1),VM=et('<button type="button"> </button>'),WM=et('<span class="otv-d3d-pill info"> </span>'),XM=et('<div class="otv-d3d-tree-row"><span class="otv-d3d-tree-label"> </span> <!></div>'),YM=et('<div class="otv-d3d-panel-header"><span> </span></div> <div class="otv-d3d-section-label"> </div> <div class="otv-d3d-grid-2"></div> <label class="otv-d3d-slider-field"><span class="otv-d3d-slider-head"><span> </span> <span class="otv-d3d-mono"> </span></span> <input class="dd-slider" type="range" min="0" max="360" step="1"/></label> <label class="otv-d3d-slider-field"><span class="otv-d3d-slider-head"><span> </span> <span class="otv-d3d-mono"> </span></span> <input class="dd-slider" type="range" min="0.2" max="2" step="0.05"/></label> <div class="otv-d3d-section-label"> </div> <div class="otv-d3d-grid-2"><button type="button" class="otv-d3d-btn xs"> </button> <!></div> <div class="otv-d3d-muted-note"> </div> <div class="otv-d3d-section-label"> </div> <!>',1),qM=et('<div class="otv-d3d-tree-row"><button type="button" class="otv-d3d-tree-select"><span class="otv-d3d-mono"> </span> <span class="otv-d3d-tree-label"> </span></button> <button type="button" class="otv-d3d-icon-btn xs">✕</button></div>'),KM=et('<button type="button" class="otv-d3d-btn primary xs"> </button> <div class="otv-d3d-card-list"></div>',1),ZM=et('<div class="otv-d3d-panel-header"><span> </span> <span class="otv-d3d-pill"> </span></div> <label class="otv-d3d-field"><span class="otv-d3d-label"> </span> <input class="otv-d3d-input" type="number" min="1" max="60" step="0.5"/></label> <div class="otv-d3d-grid-2"><button type="button"> </button> <button type="button" class="otv-d3d-btn xs"> </button></div> <label class="otv-d3d-slider-field"><span class="otv-d3d-slider-head"><span> </span> <span class="otv-d3d-mono"> </span></span> <input class="dd-slider" type="range" min="0" step="0.01"/></label> <div class="otv-d3d-section-label"> </div> <!> <div class="otv-d3d-grid-2"><button type="button" class="otv-d3d-btn xs"> </button> <button type="button" class="otv-d3d-btn xs"> </button></div> <div class="otv-d3d-muted-note"> </div>',1),jM=et('<img class="otv-d3d-snap-img"/>'),JM=et('<span class="otv-d3d-center otv-d3d-mono"> </span>'),QM=et('<div class="otv-d3d-snap-card"><button type="button" class="otv-d3d-snap-thumb-btn"><!></button> <div class="otv-d3d-snap-meta"><span class="otv-d3d-snap-label"> </span> <button type="button" class="otv-d3d-icon-btn xs">✕</button></div></div>'),$M=et('<div class="otv-d3d-snap-grid"></div>'),eb=et('<div class="otv-d3d-panel-header"><span> </span> <span class="otv-d3d-pill"> </span></div> <!>',1),tb=et('<div class="otv-d3d-panel-scroll" data-testid="stage-drawer"><!></div>');function nb(s,e){bs(e,!0);let t=gs(e,"store",7),n=St("");const i=Ot(()=>Zr.current==="zh"),r=Ot(()=>w(n).trim().toLowerCase()),a=Ot(()=>t().doc.actors.filter(P=>!w(r)||P.label.toLowerCase().includes(w(r)))),o=Ot(()=>(t().doc.props??[]).filter(P=>!w(r)||P.label.toLowerCase().includes(w(r))||P.kind.toLowerCase().includes(w(r)))),l=Ot(()=>t().doc.cameras.filter(P=>!w(r)||P.label.toLowerCase().includes(w(r)))),c=[{id:"dialogue",en:"OTS Dialogue",zh:"正反打对话"},{id:"chase",en:"Chase",zh:"前后追逐"},{id:"standoff",en:"Standoff",zh:"双人对峙"},{id:"trio",en:"Trio Circle",zh:"三人围合"}],d=[{id:"studio",en:"Studio",zh:"棚拍"},{id:"cyber",en:"Cyber",zh:"赛博"},{id:"golden",en:"Golden",zh:"暖阳"}];function h(P){const z=mr[P??"idle"]??mr.idle;return w(i)?z.labelZh:z.labelEn}function u(P){const z=pr.find(K=>K.kind===P);return z?w(i)?z.labelZh:z.labelEn:P}function f(P){return P.focalLengthMm??ta(P.fov??45)}function g(P,z){t().select({kind:"actor",id:P}),e.onfocus(z)}function x(P,z){t().select({kind:"prop",id:P}),e.onfocus(z)}function p(P){t().setActiveCamera(P),t().select({kind:"camera",id:P}),t().viewMode="camera"}function m(P){const z=t().activeCamera;z&&(t().updateCamera(z.id,{focalLengthMm:P.focalLengthMm,fov:wn(P.focalLengthMm),shotPreset:P.id}),t().viewMode="camera")}const _=Ot(()=>t().selectedActor?t().motion.actorTracks[t().selectedActor.id]??[]:[]),M=Ot(()=>t().doc.props??[]),b=["brief","cut"];var A=tb(),T=I(A);{var v=P=>{var z=UM(),K=Ln(z),V=I(K),ce=I(V,!0);C(V);var G=Y(V,2),re=I(G,!0);C(G),C(K);var k=Y(K,2),te=I(k);In(te),C(k);var be=Y(k,2),H=I(be),de=I(H),xe=I(de);C(de);var Me=Y(de,2);C(H);var he=Y(H,2);qt(he,17,()=>w(a),je=>je.id,(je,ke)=>{var qe=IM();let U;var ht=I(qe),Ke=I(ht),le=I(Ke);C(Ke);var Q=Y(Ke,2),Le=I(Q,!0);C(Q),C(ht);var pe=Y(ht,2),me=I(pe,!0);C(pe);var R=Y(pe,2);{var y=W=>{var fe=LM();Ye(ne=>ct(fe,"title",ne),[()=>q("stage.delete")]),Ae("click",fe,()=>t().removeActor(w(ke).id)),Be(W,fe)};zt(R,W=>{t().doc.actors.length>1&&W(y)})}C(qe),Ye(W=>{var fe;U=Zt(qe,1,"otv-d3d-tree-row",null,U,{active:((fe=t().selected)==null?void 0:fe.kind)==="actor"&&t().selected.id===w(ke).id}),ct(le,"fill",w(ke).color||"#22d3ee"),ie(Le,w(ke).label),ct(pe,"title",W),ie(me,w(ke).visible===!1?"◌":"◉")},[()=>q("stage.visibility")]),Ae("click",ht,()=>g(w(ke).id,w(ke).position)),Ae("click",pe,()=>t().updateActor(w(ke).id,{visible:w(ke).visible===!1})),Be(je,qe)}),C(be);var Se=Y(be,2),He=I(Se),we=I(He),Fe=I(we);C(we),C(He);var Te=Y(He,2);{var Ne=je=>{var ke=Fr(),qe=I(ke,!0);C(ke),Ye(U=>ie(qe,U),[()=>q("stage.noPropsHint")]),Be(je,ke)},Xe=je=>{var ke=mu(),qe=Ln(ke);qt(qe,17,()=>w(o),U=>U.id,(U,ht)=>{var Ke=DM();let le;var Q=I(Ke),Le=Y(I(Q),2),pe=I(Le,!0);C(Le),C(Q);var me=Y(Q,2),R=I(me,!0);C(me);var y=Y(me,2);C(Ke),Ye((W,fe)=>{var ne;le=Zt(Ke,1,"otv-d3d-tree-row",null,le,{active:((ne=t().selected)==null?void 0:ne.kind)==="prop"&&t().selected.id===w(ht).id}),ie(pe,w(ht).label),ct(me,"title",W),ie(R,w(ht).visible===!1?"◌":"◉"),ct(y,"title",fe)},[()=>q("stage.visibility"),()=>q("stage.delete")]),Ae("click",Q,()=>x(w(ht).id,w(ht).position)),Ae("click",me,()=>t().updateProp(w(ht).id,{visible:w(ht).visible===!1})),Ae("click",y,()=>t().removeProp(w(ht).id)),Be(U,Ke)}),Be(je,ke)};zt(Te,je=>{w(o).length===0?je(Ne):je(Xe,-1)})}C(Se);var Ze=Y(Se,2),Ie=I(Ze),Ee=I(Ie),Qe=I(Ee);C(Ee),C(Ie);var st=Y(Ie,2);qt(st,17,()=>w(l),je=>je.id,(je,ke)=>{var qe=NM();let U;var ht=I(qe),Ke=Y(I(ht),2),le=I(Ke,!0);C(Ke),C(ht);var Q=Y(ht,2),Le=I(Q);C(Q),C(qe),Ye(pe=>{var me;U=Zt(qe,1,"otv-d3d-tree-row",null,U,{active:((me=t().selected)==null?void 0:me.kind)==="camera"&&t().selected.id===w(ke).id}),ie(le,w(ke).label),ie(Le,`${pe??""}mm`)},[()=>f(w(ke))]),Ae("click",ht,()=>p(w(ke).id)),Be(je,qe)}),C(Ze),Ye((je,ke,qe,U,ht,Ke)=>{ie(ce,je),ie(re,t().doc.actors.length+(t().doc.props??[]).length+t().doc.cameras.length),ct(te,"placeholder",ke),ie(xe,`${qe??""} (${w(a).length??""})`),ct(Me,"title",U),ie(Fe,`${ht??""} (${w(o).length??""})`),ie(Qe,`${Ke??""} (${w(l).length??""})`)},[()=>q("stage.tab.scene"),()=>q("stage.searchPlaceholder"),()=>q("stage.actors"),()=>q("stage.addActor"),()=>q("stage.props"),()=>q("stage.cameras")]),_u(te,()=>w(n),je=>dt(n,je)),Ae("click",Me,()=>t().addActor()),Be(P,z)},S=P=>{var z=FM(),K=Ln(z),V=I(K),ce=I(V,!0);C(V);var G=Y(V,2),re=I(G,!0);C(G),C(K);var k=Y(K,2),te=I(k,!0);C(k);var be=Y(k,2);qt(be,21,()=>c,Me=>Me.id,(Me,he)=>{var Se=Ys(),He=I(Se,!0);C(Se),Ye(()=>ie(He,w(i)?w(he).zh:w(he).en)),Ae("click",Se,()=>t().applyFormation(w(he).id)),Be(Me,Se)}),C(be);var H=Y(be,2),de=I(H,!0);C(H);var xe=Y(H,2);qt(xe,21,()=>t().doc.actors,Me=>Me.id,(Me,he)=>{var Se=OM();let He;var we=I(Se),Fe=I(we);C(we);var Te=Y(we,2),Ne=I(Te),Xe=I(Ne,!0);C(Ne);var Ze=Y(Ne,2),Ie=I(Ze);C(Ze),C(Te),C(Se),Ye((Ee,Qe,st)=>{var je;He=Zt(Se,1,"otv-d3d-card-btn",null,He,{active:((je=t().selected)==null?void 0:je.kind)==="actor"&&t().selected.id===w(he).id}),ct(Fe,"fill",w(he).color||"#22d3ee"),ie(Xe,w(he).label),ie(Ie,`${Ee??""} · ${Qe??""}, ${st??""}`)},[()=>h(w(he).posePreset),()=>w(he).position[0].toFixed(1),()=>w(he).position[2].toFixed(1)]),Ae("click",Se,()=>g(w(he).id,w(he).position)),Be(Me,Se)}),C(xe),Ye((Me,he,Se,He)=>{ie(ce,Me),ie(re,he),ie(te,Se),ie(de,He)},[()=>q("stage.actorsTitle"),()=>q("stage.addActor"),()=>q("stage.formations"),()=>q("stage.stageActors")]),Ae("click",G,()=>t().addActor()),Be(P,z)},N=P=>{var z=zM(),K=Ln(z),V=I(K),ce=I(V,!0);C(V);var G=Y(V,2),re=I(G,!0);C(G),C(K);var k=Y(K,2);qt(k,21,()=>t().doc.cameras,Ie=>Ie.id,(Ie,Ee)=>{const Qe=Ot(()=>{var me;return w(Ee).id===((me=t().activeCamera)==null?void 0:me.id)}),st=Ot(()=>w(Ee).id===t().doc.startCameraId),je=Ot(()=>w(Ee).id===t().doc.endCameraId);var ke=BM();let qe;var U=Y(I(ke),2),ht=I(U),Ke=I(ht,!0);C(ht);var le=Y(ht,2),Q=I(le);C(le),C(U);var Le=Y(U,2);{var pe=me=>{var R=kM();let y;var W=I(R,!0);C(R),Ye(()=>{y=Zt(R,1,"otv-d3d-pill",null,y,{info:w(st),warning:w(je)&&!w(st)}),ie(W,w(st)&&w(je)?"A/B":w(st)?"A":"B")}),Be(me,R)};zt(Le,me=>{(w(st)||w(je))&&me(pe)})}C(ke),Ye(me=>{qe=Zt(ke,1,"otv-d3d-card-btn",null,qe,{active:w(Qe)}),ie(Ke,w(Ee).label),ie(Q,`${me??""}mm · ${w(Ee).aspectRatio??"16:9"??""}`)},[()=>fd(w(Ee))]),Ae("click",ke,()=>p(w(Ee).id)),Be(Ie,ke)}),C(k);var te=Y(k,2),be=I(te,!0);C(te);var H=Y(te,2);qt(H,21,()=>_f,Ie=>Ie.id,(Ie,Ee)=>{var Qe=Ys(),st=I(Qe,!0);C(Qe),Ye(()=>ie(st,w(i)?w(Ee).labelZh:w(Ee).labelEn)),Ae("click",Qe,()=>m(w(Ee))),Be(Ie,Qe)}),C(H);var de=Y(H,2),xe=I(de,!0);C(de);var Me=Y(de,2),he=I(Me);qt(he,21,()=>t().doc.cameras,Ie=>Ie.id,(Ie,Ee)=>{var Qe=qh(),st=I(Qe,!0);C(Qe);var je={};Ye(()=>{ie(st,w(Ee).label),je!==(je=w(Ee).id)&&(Qe.value=(Qe.__value=w(Ee).id)??"")}),Be(Ie,Qe)}),C(he);var Se;er(he);var He=Y(he,4);qt(He,21,()=>t().doc.cameras,Ie=>Ie.id,(Ie,Ee)=>{var Qe=qh(),st=I(Qe,!0);C(Qe);var je={};Ye(()=>{ie(st,w(Ee).label),je!==(je=w(Ee).id)&&(Qe.value=(Qe.__value=w(Ee).id)??"")}),Be(Ie,Qe)}),C(He);var we;er(He),C(Me);var Fe=Y(Me,2),Te=I(Fe),Ne=I(Te,!0);C(Te);var Xe=Y(Te,2),Ze=I(Xe,!0);C(Xe),C(Fe),Ye((Ie,Ee,Qe,st,je,ke,qe,U)=>{ie(ce,Ie),ie(re,Ee),ie(be,Qe),ie(xe,st),ct(he,"aria-label",je),Se!==(Se=t().doc.startCameraId??"")&&(he.value=(he.__value=t().doc.startCameraId??"")??"",tr(he,t().doc.startCameraId??"")),ct(He,"aria-label",ke),we!==(we=t().doc.endCameraId??"")&&(He.value=(He.__value=t().doc.endCameraId??"")??"",tr(He,t().doc.endCameraId??"")),Te.disabled=t().doc.cameras.length<2||t().recording,ie(Ne,qe),Xe.disabled=t().doc.cameras.length<2||t().recording,ie(Ze,U)},[()=>q("stage.camerasTitle"),()=>q("stage.pinView"),()=>q("stage.focalPresets"),()=>q("stage.abMove"),()=>q("stage.startCameraA"),()=>q("stage.endCameraB"),()=>q("stage.previewAB"),()=>t().recording?q("stage.recording"):q("stage.recordMP4")]),Ae("click",G,function(...Ie){var Ee;(Ee=e.onAddCameraFromView)==null||Ee.apply(this,Ie)}),Ae("change",he,Ie=>t().setCameraMove(Ie.currentTarget.value,void 0)),Ae("change",He,Ie=>t().setCameraMove(void 0,Ie.currentTarget.value)),Ae("click",Te,function(...Ie){var Ee;(Ee=e.onPreviewAB)==null||Ee.apply(this,Ie)}),Ae("click",Xe,function(...Ie){var Ee;(Ee=e.onRecordAB)==null||Ee.apply(this,Ie)}),Be(P,z)},L=P=>{var z=HM(),K=Ln(z),V=I(K),ce=I(V,!0);C(V),C(K);var G=Y(K,2),re=I(G,!0);C(G);var k=Y(G,2);qt(k,21,()=>pr,Fe=>Fe.kind,(Fe,Te)=>{var Ne=Ys(),Xe=I(Ne,!0);C(Ne),Ye(()=>ie(Xe,w(i)?w(Te).labelZh:w(Te).labelEn)),Ae("click",Ne,()=>t().addProp(w(Te).kind)),Be(Fe,Ne)}),C(k);var te=Y(k,2),be=I(te,!0);C(te);var H=Y(te,2),de=I(H),xe=I(de,!0);C(de);var Me=Y(de,2);{var he=Fe=>{var Te=Ys(),Ne=I(Te,!0);C(Te),Ye(Xe=>ie(Ne,Xe),[()=>q("stage.clearModel")]),Ae("click",Te,()=>t().setEnvironment({glbPath:null})),Be(Fe,Te)};zt(Me,Fe=>{t().doc.glbPath&&Fe(he)})}C(H);var Se=Y(H,2),He=I(Se);C(Se);var we=Y(Se,2);qt(we,21,()=>w(M),Fe=>Fe.id,(Fe,Te)=>{var Ne=GM();let Xe;var Ze=I(Ne),Ie=Y(I(Ze),2),Ee=I(Ie);C(Ie),C(Ze);var Qe=Y(Ze,2),st=Y(Qe,2);C(Ne),Ye((je,ke,qe)=>{var U;Xe=Zt(Ne,1,"otv-d3d-tree-row",null,Xe,{active:((U=t().selected)==null?void 0:U.kind)==="prop"&&t().selected.id===w(Te).id}),ie(Ee,`${w(Te).label??""} · ${je??""}`),ct(Qe,"title",ke),ct(st,"title",qe)},[()=>u(w(Te).kind),()=>q("stage.duplicate"),()=>q("stage.delete")]),Ae("click",Ze,()=>x(w(Te).id,w(Te).position)),Ae("click",Qe,()=>t().duplicateProp(w(Te))),Ae("click",st,()=>t().removeProp(w(Te).id)),Be(Fe,Ne)},Fe=>{var Te=Fr(),Ne=I(Te,!0);C(Te),Ye(Xe=>ie(Ne,Xe),[()=>q("stage.noPropsHint")]),Be(Fe,Te)}),C(we),Ye((Fe,Te,Ne,Xe,Ze)=>{ie(ce,Fe),ie(re,Te),ie(be,Ne),ie(xe,Xe),ie(He,`${Ze??""} (${(t().doc.props??[]).length??""})`)},[()=>q("stage.propsTitle"),()=>q("stage.addProcedural"),()=>q("stage.modelSet"),()=>q("stage.uploadModel"),()=>q("stage.stageProps")]),Ae("click",de,function(...Fe){var Te;(Te=e.onUploadModel)==null||Te.apply(this,Fe)}),Be(P,z)},F=P=>{var z=YM(),K=Ln(z),V=I(K),ce=I(V,!0);C(V),C(K);var G=Y(K,2),re=I(G,!0);C(G);var k=Y(G,2);qt(k,21,()=>d,Q=>Q.id,(Q,Le)=>{var pe=VM();let me;var R=I(pe,!0);C(pe),Ye(()=>{me=Zt(pe,1,"otv-d3d-btn xs",null,me,{primary:t().doc.lightingPreset===w(Le).id}),ie(R,w(i)?w(Le).zh:w(Le).en)}),Ae("click",pe,()=>t().setLighting({lightingPreset:w(Le).id})),Be(Q,pe)}),C(k);var te=Y(k,2),be=I(te),H=I(be),de=I(H,!0);C(H);var xe=Y(H,2),Me=I(xe);C(xe),C(be);var he=Y(be,2);In(he),C(te);var Se=Y(te,2),He=I(Se),we=I(He),Fe=I(we,!0);C(we);var Te=Y(we,2),Ne=I(Te,!0);C(Te),C(He);var Xe=Y(He,2);In(Xe),C(Se);var Ze=Y(Se,2),Ie=I(Ze,!0);C(Ze);var Ee=Y(Ze,2),Qe=I(Ee),st=I(Qe,!0);C(Qe);var je=Y(Qe,2);{var ke=Q=>{var Le=Ys(),pe=I(Le,!0);C(Le),Ye(me=>ie(pe,me),[()=>q("stage.clearBackdrop")]),Ae("click",Le,()=>t().setEnvironment({backdropImagePath:null})),Be(Q,Le)};zt(je,Q=>{t().doc.backdropImagePath&&Q(ke)})}C(Ee);var qe=Y(Ee,2),U=I(qe,!0);C(qe);var ht=Y(qe,2),Ke=I(ht,!0);C(ht);var le=Y(ht,2);qt(le,17,()=>b,gu,(Q,Le)=>{const pe=Ot(()=>{var _e;return(_e=t().doc.gates)==null?void 0:_e[w(Le)]});var me=XM(),R=I(me),y=I(R,!0);C(R);var W=Y(R,2);{var fe=_e=>{var se=WM(),Z=I(se,!0);C(se),Ye($=>ie(Z,$),[()=>q("stage.approved")]),Be(_e,se)},ne=_e=>{var se=Ys(),Z=I(se,!0);C(se),Ye($=>ie(Z,$),[()=>q("stage.approve")]),Ae("click",se,()=>e.onApproveGate(w(Le))),Be(_e,se)};zt(W,_e=>{var se;(se=w(pe))!=null&&se.approved_at?_e(fe):_e(ne,-1)})}C(me),Ye(_e=>ie(y,_e),[()=>w(Le)==="brief"?q("stage.gateBrief"):q("stage.gateCut")]),Be(Q,me)}),Ye((Q,Le,pe,me,R,y,W,fe,ne,_e)=>{ie(ce,Q),ie(re,Le),ie(de,pe),ie(Me,`${me??""}°`),Gn(he,t().doc.keyLightAngle??42),ie(Fe,R),ie(Ne,y),Gn(Xe,t().doc.ambientIntensity??1),ie(Ie,W),ie(st,fe),ie(U,ne),ie(Ke,_e)},[()=>q("stage.lightingTitle"),()=>q("stage.lightingMood"),()=>q("stage.keyLightAngle"),()=>Math.round(t().doc.keyLightAngle??42),()=>q("stage.ambientIntensity"),()=>(t().doc.ambientIntensity??1).toFixed(2),()=>q("stage.environment"),()=>q("stage.uploadBackdrop"),()=>t().doc.glbPath?t().doc.glbPath:q("stage.noModelNote"),()=>q("stage.gates")]),Ae("change",he,Q=>t().setLighting({keyLightAngle:Number(Q.currentTarget.value)})),Ae("change",Xe,Q=>t().setLighting({ambientIntensity:Number(Q.currentTarget.value)})),Ae("click",Qe,function(...Q){var Le;(Le=e.onUploadBackdrop)==null||Le.apply(this,Q)}),Be(P,z)},X=P=>{var z=ZM(),K=Ln(z),V=I(K),ce=I(V,!0);C(V);var G=Y(V,2),re=I(G);C(G),C(K);var k=Y(K,2),te=I(k),be=I(te,!0);C(te);var H=Y(te,2);In(H),C(k);var de=Y(k,2),xe=I(de);let Me;var he=I(xe,!0);C(xe);var Se=Y(xe,2),He=I(Se,!0);C(Se),C(de);var we=Y(de,2),Fe=I(we),Te=I(Fe),Ne=I(Te,!0);C(Te);var Xe=Y(Te,2),Ze=I(Xe);C(Xe),C(Fe);var Ie=Y(Fe,2);In(Ie),C(we);var Ee=Y(we,2),Qe=I(Ee);C(Ee);var st=Y(Ee,2);{var je=pe=>{var me=Fr(),R=I(me,!0);C(me),Ye(y=>ie(R,y),[()=>q("stage.selectActorForKeys")]),Be(pe,me)},ke=pe=>{var me=KM(),R=Ln(me),y=I(R);C(R);var W=Y(R,2);qt(W,21,()=>w(_),fe=>fe.id,(fe,ne)=>{var _e=qM(),se=I(_e),Z=I(se),$=I(Z);C(Z);var ye=Y(Z,2),D=I(ye);C(ye),C(se);var ue=Y(se,2);C(_e),Ye((oe,Ce,Pe,De,Je)=>{ie($,`${oe??""}s`),ie(D,`${Ce??""}, ${Pe??""}, ${De??""}`),ct(ue,"title",Je)},[()=>w(ne).time.toFixed(2),()=>w(ne).position[0].toFixed(1),()=>w(ne).position[1].toFixed(1),()=>w(ne).position[2].toFixed(1),()=>q("stage.delete")]),Ae("click",se,()=>t().setPlayhead(w(ne).time)),Ae("click",ue,()=>t().selectedActor&&t().removeKeyframe(t().selectedActor.id,w(ne).id)),Be(fe,_e)},fe=>{var ne=Fr(),_e=I(ne,!0);C(ne),Ye(se=>ie(_e,se),[()=>q("stage.noKeyframes")]),Be(fe,ne)}),C(W),Ye((fe,ne)=>ie(y,`${fe??""} ${ne??""}s`),[()=>q("stage.addKeyframeAt"),()=>t().playhead.toFixed(2)]),Ae("click",R,()=>t().selectedActor&&t().addKeyframe(t().selectedActor.id,t().playhead)),Be(pe,me)};zt(st,pe=>{t().selectedActor?pe(ke,-1):pe(je)})}var qe=Y(st,2),U=I(qe),ht=I(U,!0);C(U);var Ke=Y(U,2),le=I(Ke,!0);C(Ke),C(qe);var Q=Y(qe,2),Le=I(Q,!0);C(Q),Ye((pe,me,R,y,W,fe,ne,_e,se,Z,$,ye)=>{ie(ce,pe),ie(re,`${me??""}s`),ie(be,R),Gn(H,t().motion.durationSec),Me=Zt(xe,1,"otv-d3d-btn xs",null,Me,{primary:t().playing}),ie(he,y),Se.disabled=t().playhead<=0,ie(He,W),ie(Ne,fe),ie(Ze,`${ne??""}s`),ct(Ie,"max",t().motion.durationSec),Gn(Ie,t().playhead),ie(Qe,`${_e??""}${t().selectedActor?` · ${t().selectedActor.label}`:""}`),ie(ht,se),Ke.disabled=Z,ie(le,$),ie(Le,ye)},[()=>q("stage.tab.motion"),()=>t().motion.durationSec.toFixed(1),()=>q("stage.durationSec"),()=>t().playing?q("stage.pause"):q("stage.play"),()=>q("stage.rewind"),()=>q("stage.playhead"),()=>t().playhead.toFixed(2),()=>q("stage.keyframes"),()=>q("stage.clearMotion"),()=>t().recording||Object.keys(t().motion.actorTracks).length===0,()=>t().recording?q("stage.recording"):q("stage.recordMotion"),()=>q("stage.motionHint")]),Ae("change",H,pe=>t().setDuration(Number(pe.currentTarget.value))),Ae("click",xe,()=>t().setPlaying(!t().playing)),Ae("click",Se,()=>t().setPlayhead(0)),Ae("input",Ie,pe=>t().setPlayhead(Number(pe.currentTarget.value))),Ae("click",U,()=>t().clearMotion()),Ae("click",Ke,function(...pe){var me;(me=e.onRecordMotion)==null||me.apply(this,pe)}),Be(P,z)},J=P=>{var z=eb(),K=Ln(z),V=I(K),ce=I(V,!0);C(V);var G=Y(V,2),re=I(G,!0);C(G),C(K);var k=Y(K,2);{var te=H=>{var de=Fr(),xe=I(de,!0);C(de),Ye(Me=>ie(xe,Me),[()=>q("stage.noCaptures")]),Be(H,de)},be=H=>{var de=$M();qt(de,21,()=>t().captures,xe=>xe.id,(xe,Me)=>{var he=QM(),Se=I(he),He=I(Se);{var we=Ie=>{var Ee=jM();Ye(Qe=>{ct(Ee,"src",Qe),ct(Ee,"alt",w(Me).label??"capture")},[()=>Ho(w(Me).file_path)]),Be(Ie,Ee)},Fe=Ie=>{var Ee=JM(),Qe=I(Ee);C(Ee),Ye(()=>ie(Qe,`▶ ${w(Me).kind??""}`)),Be(Ie,Ee)};zt(He,Ie=>{w(Me).kind==="image"&&w(Me).file_path?Ie(we):Ie(Fe,-1)})}C(Se);var Te=Y(Se,2),Ne=I(Te),Xe=I(Ne,!0);C(Ne);var Ze=Y(Ne,2);C(Te),C(he),Ye((Ie,Ee)=>{ct(Se,"title",w(Me).label??w(Me).kind),ie(Xe,Ie),ct(Ze,"title",Ee)},[()=>w(Me).label??q("stage.capture"),()=>q("stage.delete")]),Ae("click",Se,()=>e.onOpenCapture(w(Me))),Ae("click",Ze,()=>e.onDeleteCapture(w(Me))),Be(xe,he)}),C(de),Be(H,de)};zt(k,H=>{t().captures.length===0?H(te):H(be,-1)})}Ye(H=>{ie(ce,H),ie(re,t().captures.length)},[()=>q("stage.tab.snaps")]),Be(P,z)};zt(T,P=>{e.tab==="scene"?P(v):e.tab==="actors"?P(S,1):e.tab==="cameras"?P(N,2):e.tab==="props"?P(L,3):e.tab==="lighting"?P(F,4):e.tab==="motion"?P(X,5):e.tab==="snaps"&&P(J,6)})}C(A),Ye(()=>ct(A,"data-tab",e.tab)),Be(s,A),ys()}Ms(["click","change","input"]);var ib=et('<label class="otv-d3d-xyz-cell"><span class="otv-d3d-xyz-tag"> </span> <input class="otv-d3d-num-input" type="number"/></label>'),sb=et('<div class="otv-d3d-xyz-grid"></div>');function qs(s,e){bs(e,!0);let t=gs(e,"step",3,.1);const n=["X","Y","Z"];function i(o,l){const c=Number(l);if(!Number.isFinite(c))return;const d=[e.value[0],e.value[1],e.value[2]];d[o]=c,e.onchange(d)}function r(o){return String(Math.round(o*1e3)/1e3)}var a=sb();qt(a,21,()=>e.value,gu,(o,l,c)=>{var d=ib(),h=I(d),u=I(h,!0);C(h);var f=Y(h,2);In(f),C(d),Ye(g=>{ie(u,n[c]),ct(f,"step",t()),Gn(f,g)},[()=>r(w(l))]),Ae("change",f,g=>i(c,g.currentTarget.value)),Be(o,d)}),C(a),Be(s,a),ys()}Ms(["change"]);var rb=et('<button type="button"><svg viewBox="0 0 16 16" class="otv-d3d-swatch-svg" aria-hidden="true"><circle cx="8" cy="8" r="6"></circle></svg></button>'),ab=et('<button type="button"> </button>'),ob=et('<label class="otv-d3d-slider-field"><span class="otv-d3d-slider-head"><span> </span> <span class="otv-d3d-mono"> </span></span> <input class="dd-slider" type="range" step="1"/></label>'),lb=et('<div class="otv-d3d-panel-header"><span> </span> <span class="otv-d3d-pill"> </span></div> <label class="otv-d3d-field"><span class="otv-d3d-label"> </span> <input class="otv-d3d-input" type="text"/></label> <div class="otv-d3d-field"><span class="otv-d3d-label"> </span> <div class="otv-d3d-swatches"></div></div> <div class="otv-d3d-field"><span class="otv-d3d-label"> </span> <!></div> <label class="otv-d3d-slider-field"><span class="otv-d3d-slider-head"><span> </span> <span class="otv-d3d-mono"> </span></span> <input class="dd-slider" type="range" step="0.01"/></label> <label class="otv-d3d-slider-field"><span class="otv-d3d-slider-head"><span> </span> <span class="otv-d3d-mono"> </span></span> <input class="dd-slider" type="range" min="1.2" max="2.1" step="0.01"/></label> <div class="otv-d3d-field"><span class="otv-d3d-label"> </span> <div class="otv-d3d-grid-2"></div></div> <details class="otv-d3d-field"><summary class="otv-d3d-label"> </summary> <div class="otv-d3d-tab-panel"><!> <button type="button" class="otv-d3d-btn xs"> </button></div></details> <div class="otv-d3d-grid-2"><button type="button" class="otv-d3d-btn xs"> </button></div>',1),kl=et("<option> </option>"),cb=et('<div class="otv-d3d-muted-note"> </div>'),db=et('<div class="otv-d3d-panel-header"><span> </span> <span class="otv-d3d-pill"> </span></div> <label class="otv-d3d-field"><span class="otv-d3d-label"> </span> <input class="otv-d3d-input" type="text"/></label> <label class="otv-d3d-field"><span class="otv-d3d-label"> </span> <select class="otv-d3d-select" style="max-width:none;width:100%"></select></label> <div class="otv-d3d-field"><span class="otv-d3d-label"> </span> <!></div> <div class="otv-d3d-field"><span class="otv-d3d-label"> </span> <!></div> <div class="otv-d3d-field"><span class="otv-d3d-label"> </span> <!></div> <label class="otv-d3d-field"><span class="otv-d3d-label"> </span> <input type="color"/></label> <!> <div class="otv-d3d-grid-2"><button type="button" class="otv-d3d-btn xs"> </button> <button type="button" class="otv-d3d-btn xs"> </button></div>',1),hb=et('<img class="otv-d3d-snap-img"/>'),ub=et('<div class="otv-d3d-panel-header"><span> </span> <span class="otv-d3d-pill"> </span></div> <label class="otv-d3d-field"><span class="otv-d3d-label"> </span> <input class="otv-d3d-input" type="text"/></label> <div class="otv-d3d-field"><span class="otv-d3d-label"> </span> <!></div> <div class="otv-d3d-field"><span class="otv-d3d-label"> </span> <!></div> <label class="otv-d3d-slider-field"><span class="otv-d3d-slider-head"><span> </span> <span class="otv-d3d-mono"> </span></span> <input class="dd-slider" type="range" min="14" max="200" step="1"/></label> <label class="otv-d3d-field"><span class="otv-d3d-label"> </span> <select class="otv-d3d-select" style="max-width:none;width:100%"></select></label> <label class="otv-d3d-field"><span class="otv-d3d-label"> </span> <select class="otv-d3d-select" style="max-width:none;width:100%"><option> </option><!></select></label> <div class="otv-d3d-grid-2"><button type="button" class="otv-d3d-btn xs"> </button> <button type="button"> </button> <button type="button" class="otv-d3d-btn xs"> </button> <button type="button" class="otv-d3d-btn xs"> </button></div> <!> <div class="otv-d3d-grid-2"><button type="button" class="otv-d3d-btn xs"> </button></div>',1),fb=et('<div class="otv-d3d-empty-inspector"><div class="otv-d3d-empty-title"> </div> <div class="otv-d3d-muted-note"> </div></div>'),pb=et('<div class="otv-d3d-panel-scroll" data-testid="stage-inspector"><!></div>');function mb(s,e){bs(e,!0);let t=gs(e,"store",7);const n=Ot(()=>Zr.current==="zh"),i=Math.PI/180,r=[{key:"headYaw",en:"Head turn",zh:"转头",min:-75,max:75},{key:"headPitch",en:"Head nod",zh:"点头",min:-45,max:45},{key:"torsoLean",en:"Torso lean",zh:"躯干倾斜",min:-35,max:65},{key:"leftArmRaise",en:"Left arm",zh:"左臂抬起",min:-60,max:155},{key:"rightArmRaise",en:"Right arm",zh:"右臂抬起",min:-60,max:155},{key:"leftElbow",en:"Left elbow",zh:"左肘",min:0,max:135},{key:"rightElbow",en:"Right elbow",zh:"右肘",min:0,max:135},{key:"leftLegSwing",en:"Left leg",zh:"左腿摆动",min:-70,max:95},{key:"rightLegSwing",en:"Right leg",zh:"右腿摆动",min:-70,max:95}],a=["16:9","9:16","1:1","2.39:1"];function o(_){const M=mr[_]??mr.idle;return w(n)?M.labelZh:M.labelEn}function l(){var M;const _=pr.map(b=>b.kind);return((M=t().selectedProp)==null?void 0:M.kind)==="glb"&&_.push("glb"),_}function c(_){const M=pr.find(b=>b.kind===_);return M?w(n)?M.labelZh:M.labelEn:_==="glb"?"GLB":_}function d(_,M){var A;const b=t().doc.actors.find(T=>T.id===_);return((A=b==null?void 0:b.poseJoints)==null?void 0:A[M])??0}function h(_,M,b){const A=t().doc.actors.find(T=>T.id===_);A&&t().setActorJoints(_,{...A.poseJoints??{},[M]:b*i})}var u=pb(),f=I(u);{var g=_=>{const M=Ot(()=>t().selectedActor);var b=lb(),A=Ln(b),T=I(A),v=I(T,!0);C(T);var S=Y(T,2),N=I(S,!0);C(S),C(A);var L=Y(A,2),F=I(L),X=I(F,!0);C(F);var J=Y(F,2);In(J),C(L);var P=Y(L,2),z=I(P),K=I(z,!0);C(z);var V=Y(z,2);qt(V,20,()=>_s,pe=>pe,(pe,me)=>{var R=rb();let y;var W=I(R),fe=I(W);C(W),C(R),Ye(()=>{y=Zt(R,1,"otv-d3d-swatch-btn",null,y,{active:w(M).color===me}),ct(R,"title",me),ct(R,"aria-label",me),ct(fe,"fill",me)}),Ae("click",R,()=>t().updateActor(w(M).id,{color:me})),Be(pe,R)}),C(V),C(P);var ce=Y(P,2),G=I(ce),re=I(G,!0);C(G);var k=Y(G,2);qs(k,{get value(){return w(M).position},onchange:pe=>t().updateActor(w(M).id,{position:pe})}),C(ce);var te=Y(ce,2),be=I(te),H=I(be),de=I(H,!0);C(H);var xe=Y(H,2),Me=I(xe);C(xe),C(be);var he=Y(be,2);In(he),ct(he,"min",-Math.PI),ct(he,"max",Math.PI),C(te);var Se=Y(te,2),He=I(Se),we=I(He),Fe=I(we,!0);C(we);var Te=Y(we,2),Ne=I(Te);C(Te),C(He);var Xe=Y(He,2);In(Xe),C(Se);var Ze=Y(Se,2),Ie=I(Ze),Ee=I(Ie,!0);C(Ie);var Qe=Y(Ie,2);qt(Qe,20,()=>EM,pe=>pe,(pe,me)=>{var R=ab();let y;var W=I(R,!0);C(R),Ye(fe=>{y=Zt(R,1,"otv-d3d-btn xs",null,y,{primary:(w(M).posePreset??"idle")===me}),ie(W,fe)},[()=>o(me)]),Ae("click",R,()=>t().updateActor(w(M).id,{posePreset:me})),Be(pe,R)}),C(Qe),C(Ze);var st=Y(Ze,2),je=I(st),ke=I(je,!0);C(je);var qe=Y(je,2),U=I(qe);qt(U,17,()=>r,pe=>pe.key,(pe,me)=>{var R=ob(),y=I(R),W=I(y),fe=I(W,!0);C(W);var ne=Y(W,2),_e=I(ne);C(ne),C(y);var se=Y(y,2);In(se),C(R),Ye((Z,$)=>{ie(fe,w(n)?w(me).zh:w(me).en),ie(_e,`${Z??""}°`),ct(se,"min",w(me).min),ct(se,"max",w(me).max),Gn(se,$)},[()=>Math.round(d(w(M).id,w(me).key)/i),()=>Math.round(d(w(M).id,w(me).key)/i)]),Ae("change",se,Z=>h(w(M).id,w(me).key,Number(Z.currentTarget.value))),Be(pe,R)});var ht=Y(U,2),Ke=I(ht,!0);C(ht),C(qe),C(st);var le=Y(st,2),Q=I(le),Le=I(Q,!0);C(Q),C(le),Ye((pe,me,R,y,W,fe,ne,_e,se,Z,$,ye)=>{ie(v,pe),ie(N,w(M).id),ie(X,me),Gn(J,w(M).label),ie(K,R),ie(re,y),ie(de,W),ie(Me,`${fe??""}°`),Gn(he,w(M).rotationY??0),ie(Fe,ne),ie(Ne,`${_e??""} m`),Gn(Xe,w(M).height??1.72),ie(Ee,se),ie(ke,Z),ie(Ke,$),Q.disabled=t().doc.actors.length<=1,ie(Le,ye)},[()=>q("stage.inspector.actor"),()=>q("stage.inspector.label"),()=>q("stage.inspector.color"),()=>q("stage.inspector.position"),()=>q("stage.inspector.rotationY"),()=>Math.round((w(M).rotationY??0)/i),()=>q("stage.inspector.height"),()=>(w(M).height??1.72).toFixed(2),()=>q("stage.inspector.pose"),()=>q("stage.inspector.joints"),()=>q("stage.inspector.resetJoints"),()=>q("stage.delete")]),Ae("change",J,pe=>t().updateActor(w(M).id,{label:pe.currentTarget.value})),Ae("change",he,pe=>t().updateActor(w(M).id,{rotationY:Number(pe.currentTarget.value)})),Ae("change",Xe,pe=>t().updateActor(w(M).id,{height:Number(pe.currentTarget.value)})),Ae("click",ht,()=>t().setActorJoints(w(M).id,{})),Ae("click",Q,()=>t().removeActor(w(M).id)),Be(_,b)},x=_=>{const M=Ot(()=>t().selectedProp);var b=db(),A=Ln(b),T=I(A),v=I(T,!0);C(T);var S=Y(T,2),N=I(S,!0);C(S),C(A);var L=Y(A,2),F=I(L),X=I(F,!0);C(F);var J=Y(F,2);In(J),C(L);var P=Y(L,2),z=I(P),K=I(z,!0);C(z);var V=Y(z,2);qt(V,20,l,ke=>ke,(ke,qe)=>{var U=kl(),ht=I(U,!0);C(U);var Ke={};Ye(le=>{ie(ht,le),Ke!==(Ke=qe)&&(U.value=(U.__value=qe)??"")},[()=>c(qe)]),Be(ke,U)}),C(V);var ce;er(V),C(P);var G=Y(P,2),re=I(G),k=I(re,!0);C(re);var te=Y(re,2);qs(te,{get value(){return w(M).position},onchange:ke=>t().updateProp(w(M).id,{position:ke})}),C(G);var be=Y(G,2),H=I(be),de=I(H,!0);C(H);var xe=Y(H,2);{let ke=Ot(()=>[w(M).rotation[0]/i,w(M).rotation[1]/i,w(M).rotation[2]/i]);qs(xe,{get value(){return w(ke)},step:1,onchange:qe=>t().updateProp(w(M).id,{rotation:[qe[0]*i,qe[1]*i,qe[2]*i]})})}C(be);var Me=Y(be,2),he=I(Me),Se=I(he,!0);C(he);var He=Y(he,2);qs(He,{get value(){return w(M).scale},onchange:ke=>t().updateProp(w(M).id,{scale:ke})}),C(Me);var we=Y(Me,2),Fe=I(we),Te=I(Fe,!0);C(Fe);var Ne=Y(Fe,2);In(Ne),C(we);var Xe=Y(we,2);{var Ze=ke=>{var qe=cb(),U=I(qe,!0);C(qe),Ye(()=>ie(U,w(M).glbPath)),Be(ke,qe)};zt(Xe,ke=>{w(M).glbPath&&ke(Ze)})}var Ie=Y(Xe,2),Ee=I(Ie),Qe=I(Ee,!0);C(Ee);var st=Y(Ee,2),je=I(st,!0);C(st),C(Ie),Ye((ke,qe,U,ht,Ke,le,Q,Le,pe)=>{ie(v,ke),ie(N,w(M).id),ie(X,qe),Gn(J,w(M).label),ie(K,U),ce!==(ce=w(M).kind)&&(V.value=(V.__value=w(M).kind)??"",tr(V,w(M).kind)),ie(k,ht),ie(de,Ke),ie(Se,le),ie(Te,Q),Gn(Ne,w(M).color||"#64748b"),ie(Qe,Le),ie(je,pe)},[()=>q("stage.inspector.prop"),()=>q("stage.inspector.label"),()=>q("stage.inspector.kind"),()=>q("stage.inspector.position"),()=>q("stage.inspector.rotationDeg"),()=>q("stage.inspector.scale"),()=>q("stage.inspector.color"),()=>q("stage.duplicate"),()=>q("stage.delete")]),Ae("change",J,ke=>t().updateProp(w(M).id,{label:ke.currentTarget.value})),Ae("change",V,ke=>t().updateProp(w(M).id,{kind:ke.currentTarget.value})),Ae("change",Ne,ke=>t().updateProp(w(M).id,{color:ke.currentTarget.value})),Ae("click",Ee,()=>t().duplicateProp(w(M))),Ae("click",st,()=>t().removeProp(w(M).id)),Be(_,b)},p=_=>{const M=Ot(()=>t().selectedCamera),b=Ot(()=>fd(w(M)));var A=ub(),T=Ln(A),v=I(T),S=I(v,!0);C(v);var N=Y(v,2),L=I(N,!0);C(N),C(T);var F=Y(T,2),X=I(F),J=I(X,!0);C(X);var P=Y(X,2);In(P),C(F);var z=Y(F,2),K=I(z),V=I(K,!0);C(K);var ce=Y(K,2);qs(ce,{get value(){return w(M).position},onchange:se=>t().updateCamera(w(M).id,{position:se})}),C(z);var G=Y(z,2),re=I(G),k=I(re,!0);C(re);var te=Y(re,2);qs(te,{get value(){return w(M).target},onchange:se=>t().updateCamera(w(M).id,{target:se})}),C(G);var be=Y(G,2),H=I(be),de=I(H),xe=I(de,!0);C(de);var Me=Y(de,2),he=I(Me);C(Me),C(H);var Se=Y(H,2);In(Se),C(be);var He=Y(be,2),we=I(He),Fe=I(we,!0);C(we);var Te=Y(we,2);qt(Te,20,()=>a,se=>se,(se,Z)=>{var $=kl(),ye=I($,!0);C($);var D={};Ye(()=>{ie(ye,Z),D!==(D=Z)&&($.value=($.__value=Z)??"")}),Be(se,$)}),C(Te);var Ne;er(Te),C(He);var Xe=Y(He,2),Ze=I(Xe),Ie=I(Ze,!0);C(Ze);var Ee=Y(Ze,2),Qe=I(Ee),st=I(Qe,!0);C(Qe),Qe.value=Qe.__value="";var je=Y(Qe);qt(je,17,()=>_f,se=>se.id,(se,Z)=>{var $=kl(),ye=I($,!0);C($);var D={};Ye(()=>{ie(ye,w(n)?w(Z).labelZh:w(Z).labelEn),D!==(D=w(Z).id)&&($.value=($.__value=w(Z).id)??"")}),Be(se,$)}),C(Ee);var ke;er(Ee),C(Xe);var qe=Y(Xe,2),U=I(qe),ht=I(U,!0);C(U);var Ke=Y(U,2);let le;var Q=I(Ke,!0);C(Ke);var Le=Y(Ke,2),pe=I(Le,!0);C(Le);var me=Y(Le,2),R=I(me,!0);C(me),C(qe);var y=Y(qe,2);{var W=se=>{var Z=hb();Ye(()=>{ct(Z,"src",w(M).lastCaptureUrl),ct(Z,"alt",w(M).label)}),Be(se,Z)};zt(y,se=>{w(M).lastCaptureUrl&&se(W)})}var fe=Y(y,2),ne=I(fe),_e=I(ne,!0);C(ne),C(fe),Ye((se,Z,$,ye,D,ue,oe,Ce,Pe,De,Je,vt,Re,rt,gt,ze)=>{ie(S,se),ie(L,w(M).id),ie(J,Z),Gn(P,w(M).label),ie(V,$),ie(k,ye),ie(xe,D),ie(he,`${ue??""}mm · ${oe??""}°`),Gn(Se,Ce),ie(Fe,Pe),Ne!==(Ne=w(M).aspectRatio??"16:9")&&(Te.value=(Te.__value=w(M).aspectRatio??"16:9")??"",tr(Te,w(M).aspectRatio??"16:9")),ie(Ie,De),ie(st,Je),ke!==(ke=w(M).shotPreset??"")&&(Ee.value=(Ee.__value=w(M).shotPreset??"")??"",tr(Ee,w(M).shotPreset??"")),ie(ht,vt),le=Zt(Ke,1,"otv-d3d-btn xs",null,le,{primary:t().doc.activeCameraId===w(M).id}),ie(Q,Re),ie(pe,rt),ie(R,gt),ne.disabled=t().doc.cameras.length<=1,ie(_e,ze)},[()=>q("stage.inspector.camera"),()=>q("stage.inspector.label"),()=>q("stage.inspector.position"),()=>q("stage.inspector.target"),()=>q("stage.inspector.focal"),()=>Math.round(w(b)),()=>wn(w(b)),()=>Math.round(w(b)),()=>q("stage.inspector.aspect"),()=>q("stage.inspector.shotPreset"),()=>q("stage.inspector.freeLens"),()=>q("stage.inspector.overwriteWithView"),()=>q("stage.inspector.setActive"),()=>q("stage.inspector.setA"),()=>q("stage.inspector.setB"),()=>q("stage.delete")]),Ae("change",P,se=>t().updateCamera(w(M).id,{label:se.currentTarget.value})),Ae("change",Se,se=>t().updateCamera(w(M).id,{focalLengthMm:Number(se.currentTarget.value)})),Ae("change",Te,se=>t().updateCamera(w(M).id,{aspectRatio:se.currentTarget.value})),Ae("change",Ee,se=>t().updateCamera(w(M).id,{shotPreset:se.currentTarget.value||void 0})),Ae("click",U,()=>e.onoverwriteCamera(w(M).id)),Ae("click",Ke,()=>{t().setActiveCamera(w(M).id),t().viewMode="camera"}),Ae("click",Le,()=>t().setCameraMove(w(M).id,void 0)),Ae("click",me,()=>t().setCameraMove(void 0,w(M).id)),Ae("click",ne,()=>t().removeCamera(w(M).id)),Be(_,A)},m=_=>{var M=fb(),b=I(M),A=I(b,!0);C(b);var T=Y(b,2),v=I(T,!0);C(T),C(M),Ye((S,N)=>{ie(A,S),ie(v,N)},[()=>q("stage.inspector.emptyTitle"),()=>q("stage.inspector.emptyHint")]),Be(_,M)};zt(f,_=>{t().selectedActor?_(g):t().selectedProp?_(x,1):t().selectedCamera?_(p,2):_(m,-1)})}C(u),Be(s,u),ys()}Ms(["change","click"]);function ar(s,e,t){return s+(e-s)*t}function Fc(s,e,t){return[ar(s[0],e[0],t),ar(s[1],e[1],t),ar(s[2],e[2],t)]}function gb(s,e,t){const n=Math.PI*2;let i=(e-s)%n;return i>Math.PI&&(i-=n),i<-Math.PI&&(i+=n),s+i*t}function _b(s,e,t){if(!s&&!e)return{};const n=new Set([...Object.keys(s??{}),...Object.keys(e??{})]),i={};for(const r of n)i[r]=ar((s==null?void 0:s[r])??0,(e==null?void 0:e[r])??0,t);return i}function Ef(s,e){const t=s.length>1?[...s].sort((o,l)=>o.time-l.time):s;if(t.length===1||e<=t[0].time)return{a:t[0],b:t[0],k:0};const n=t[t.length-1];if(e>=n.time)return{a:n,b:n,k:0};let i=t[0],r=n;for(let o=0;o<t.length-1;o++)if(e>=t[o].time&&e<=t[o+1].time){i=t[o],r=t[o+1];break}const a=r.time-i.time;return{a:i,b:r,k:a>0?.5-.5*Math.cos(Math.PI*(e-i.time)/a):0}}function vb(s,e){if(!s||s.length===0)return null;const{a:t,b:n,k:i}=Ef(s,e);return{position:Fc(t.position,n.position,i),rotationY:gb(t.rotationY,n.rotationY,i),uniformScale:ar(t.uniformScale??1,n.uniformScale??1,i),joints:_b(t.joints,n.joints,i)}}function xb(s,e){if(!s||s.length===0)return null;const{a:t,b:n,k:i}=Ef(s,e),a=t.focalLengthMm!==void 0||n.focalLengthMm!==void 0?ar(t.focalLengthMm??n.focalLengthMm,n.focalLengthMm??t.focalLengthMm,i):void 0;return{position:Fc(t.position,n.position,i),target:Fc(t.target,n.target,i),focalLengthMm:a,fov:a!==void 0?wn(a):void 0}}const Kh={type:"change"},pd={type:"start"},Tf={type:"end"},Eo=new gr,Zh=new Ni,Mb=Math.cos(70*$i.DEG2RAD),dn=new O,Un=2*Math.PI,Ft={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bl=1e-6;class bb extends rf{constructor(e,t=null){super(e,t),this.state=Ft.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:nr.ROTATE,MIDDLE:nr.DOLLY,RIGHT:nr.PAN},this.touches={ONE:js.ROTATE,TWO:js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new ln,this._lastTargetPosition=new O,this._quat=new ln().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Sh,this._sphericalDelta=new Sh,this._scale=1,this._panOffset=new O,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new O,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Sb.bind(this),this._onPointerDown=yb.bind(this),this._onPointerUp=Eb.bind(this),this._onContextMenu=Lb.bind(this),this._onMouseWheel=Ab.bind(this),this._onKeyDown=Rb.bind(this),this._onTouchStart=Cb.bind(this),this._onTouchMove=Pb.bind(this),this._onMouseDown=Tb.bind(this),this._onMouseMove=wb.bind(this),this._interceptControlDown=Ib.bind(this),this._interceptControlUp=Db.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ft.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Kh),this.update(),this.state=Ft.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;dn.copy(t).sub(this.target),dn.applyQuaternion(this._quat),this._spherical.setFromVector3(dn),this.autoRotate&&this.state===Ft.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Un:n>Math.PI&&(n-=Un),i<-Math.PI?i+=Un:i>Math.PI&&(i-=Un),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(dn.setFromSpherical(this._spherical),dn.applyQuaternion(this._quatInverse),t.copy(this.target).add(dn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=dn.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new O(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=dn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Eo.origin.copy(this.object.position),Eo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Eo.direction))<Mb?this.object.lookAt(this.target):(Zh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Eo.intersectPlane(Zh,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bl||this._lastTargetPosition.distanceToSquared(this.target)>Bl?(this.dispatchEvent(Kh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Un/60*this.autoRotateSpeed*e:Un/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){dn.setFromMatrixColumn(t,0),dn.multiplyScalar(-e),this._panOffset.add(dn)}_panUp(e,t){this.screenSpacePanning===!0?dn.setFromMatrixColumn(t,1):(dn.setFromMatrixColumn(t,0),dn.crossVectors(this.object.up,dn)),dn.multiplyScalar(e),this._panOffset.add(dn)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const i=this.object.position;dn.copy(i).sub(this.target);let r=dn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=i/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Un*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Un*this._rotateDelta.x/t.clientHeight),this._rotateUp(Un*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new it,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function yb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Sb(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Eb(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Tf),this.state=Ft.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Tb(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case nr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Ft.DOLLY;break;case nr.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}break;case nr.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Ft.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Ft.PAN}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(pd)}function wb(s){switch(this.state){case Ft.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Ft.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Ft.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Ab(s){this.enabled===!1||this.enableZoom===!1||this.state!==Ft.NONE||(s.preventDefault(),this.dispatchEvent(pd),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Tf))}function Rb(s){this.enabled!==!1&&this._handleKeyDown(s)}function Cb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case js.ROTATE:if(this.enableRotate===!1){this.state=Ft.NONE;break}this._handleTouchStartRotate(s),this.state=Ft.TOUCH_ROTATE;break;case js.PAN:if(this.enablePan===!1){this.state=Ft.NONE;break}this._handleTouchStartPan(s),this.state=Ft.TOUCH_PAN;break;default:this.state=Ft.NONE}break;case 2:switch(this.touches.TWO){case js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Ft.TOUCH_DOLLY_PAN;break;case js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Ft.TOUCH_DOLLY_ROTATE;break;default:this.state=Ft.NONE}break;default:this.state=Ft.NONE}this.state!==Ft.NONE&&this.dispatchEvent(pd)}function Pb(s){switch(this._trackPointer(s),this.state){case Ft.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Ft.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Ft.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Ft.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Ft.NONE}}function Lb(s){this.enabled!==!1&&s.preventDefault()}function Ib(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Db(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const fs=new sf,rn=new O,Ki=new O,Kt=new ln,jh={X:new O(1,0,0),Y:new O(0,1,0),Z:new O(0,0,1)},zl={type:"change"},Jh={type:"mouseDown",mode:null},Qh={type:"mouseUp",mode:null},$h={type:"objectChange"};class Nb extends rf{constructor(e,t=null){super(void 0,t);const n=new zb(this);this._root=n;const i=new Gb;this._gizmo=i,n.add(i);const r=new Hb;this._plane=r,n.add(r);const a=this;function o(M,b){let A=b;Object.defineProperty(a,M,{get:function(){return A!==void 0?A:b},set:function(T){A!==T&&(A=T,r[M]=T,i[M]=T,a.dispatchEvent({type:M+"-changed",value:T}),a.dispatchEvent(zl))}}),a[M]=b,r[M]=b,i[M]=b}o("camera",e),o("object",void 0),o("enabled",!0),o("axis",null),o("mode","translate"),o("translationSnap",null),o("rotationSnap",null),o("scaleSnap",null),o("space","world"),o("size",1),this.viewport=null,o("dragging",!1),o("showX",!0),o("showY",!0),o("showZ",!0),o("showXY",!0),o("showYZ",!0),o("showXZ",!0),o("showXYZE",!0),o("showE",!0),o("minX",-1/0),o("maxX",1/0),o("minY",-1/0),o("maxY",1/0),o("minZ",-1/0),o("maxZ",1/0);const l=new O,c=new O,d=new ln,h=new ln,u=new O,f=new ln,g=new O,x=new O,p=new O,m=0,_=new O;o("worldPosition",l),o("worldPositionStart",c),o("worldQuaternion",d),o("worldQuaternionStart",h),o("cameraPosition",u),o("cameraQuaternion",f),o("pointStart",g),o("pointEnd",x),o("rotationAxis",p),o("rotationAngle",m),o("eye",_),this._offset=new O,this._startNorm=new O,this._endNorm=new O,this._cameraScale=new O,this._parentPosition=new O,this._parentQuaternion=new ln,this._parentQuaternionInv=new ln,this._parentScale=new O,this._worldScaleStart=new O,this._worldQuaternionInv=new ln,this._worldScale=new O,this._positionStart=new O,this._quaternionStart=new ln,this._scaleStart=new O,this._getPointer=Ub.bind(this),this._onPointerDown=Fb.bind(this),this._onPointerHover=Ob.bind(this),this._onPointerMove=kb.bind(this),this._onPointerUp=Bb.bind(this),t!==null&&this.connect(t)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&fs.setFromCamera(e,this.camera);const t=Gl(this._gizmo.picker[this.mode],fs);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&fs.setFromCamera(e,this.camera);const t=Gl(this._plane,fs,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,Jh.mode=this.mode,this.dispatchEvent(Jh)}}pointerMove(e){const t=this.axis,n=this.mode,i=this.object;let r=this.space;if(n==="scale"?r="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(r="world"),i===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&fs.setFromCamera(e,this.camera);const a=Gl(this._plane,fs,!0);if(a){if(this.pointEnd.copy(a.point).sub(this.worldPositionStart),n==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),r==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),r==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),i.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(r==="local"&&(i.position.applyQuaternion(Kt.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(i.position.x=Math.round(i.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(i.position.y=Math.round(i.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(i.position.z=Math.round(i.position.z/this.translationSnap)*this.translationSnap),i.position.applyQuaternion(this._quaternionStart)),r==="world"&&(i.getWorldPosition(rn),t.search("X")!==-1&&(rn.x=Math.round(rn.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(rn.y=Math.round(rn.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(rn.z=Math.round(rn.z/this.translationSnap)*this.translationSnap),i.position.copy(i.parent.worldToLocal(rn)))),i.position.x=Math.max(this.minX,Math.min(this.maxX,i.position.x)),i.position.y=Math.max(this.minY,Math.min(this.maxY,i.position.y)),i.position.z=Math.max(this.minZ,Math.min(this.maxZ,i.position.z));else if(n==="scale"){if(t.search("XYZ")!==-1){let o=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(o*=-1),Ki.set(o,o,o)}else rn.copy(this.pointStart),Ki.copy(this.pointEnd),rn.applyQuaternion(this._worldQuaternionInv),Ki.applyQuaternion(this._worldQuaternionInv),Ki.divide(rn),t.search("X")===-1&&(Ki.x=1),t.search("Y")===-1&&(Ki.y=1),t.search("Z")===-1&&(Ki.z=1);i.scale.copy(this._scaleStart).multiply(Ki),this.scaleSnap&&(t.search("X")!==-1&&(i.scale.x=Math.round(i.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(i.scale.y=Math.round(i.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(i.scale.z=Math.round(i.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(n==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const o=20/this.worldPosition.distanceTo(rn.setFromMatrixPosition(this.camera.matrixWorld));let l=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(rn.copy(this.rotationAxis).cross(this.eye))*o):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(jh[t]),rn.copy(jh[t]),r==="local"&&rn.applyQuaternion(this.worldQuaternion),rn.cross(this.eye),rn.length()===0?l=!0:this.rotationAngle=this._offset.dot(rn.normalize())*o),(t==="E"||l)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),r==="local"&&t!=="E"&&t!=="XYZE"?(i.quaternion.copy(this._quaternionStart),i.quaternion.multiply(Kt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),i.quaternion.copy(Kt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),i.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(zl),this.dispatchEvent($h)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(Qh.mode=this.mode,this.dispatchEvent(Qh)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(zl),this.dispatchEvent($h),this.pointStart.copy(this.pointEnd))}getRaycaster(){return fs}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,t,n,i){const r=this._gizmo.materialLib;r.xAxis.color.set(e),r.yAxis.color.set(t),r.zAxis.color.set(n),r.active.color.set(i),r.xAxisTransparent.color.set(e),r.yAxisTransparent.color.set(t),r.zAxisTransparent.color.set(n),r.activeTransparent.color.set(i),r.xAxis._color&&r.xAxis._color.set(e),r.yAxis._color&&r.yAxis._color.set(t),r.zAxis._color&&r.zAxis._color.set(n),r.active._color&&r.active._color.set(i),r.xAxisTransparent._color&&r.xAxisTransparent._color.set(e),r.yAxisTransparent._color&&r.yAxisTransparent._color.set(t),r.zAxisTransparent._color&&r.zAxisTransparent._color.set(n),r.activeTransparent._color&&r.activeTransparent._color.set(i)}}function Ub(s){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:s.button};{const e=this.domElement.getBoundingClientRect(),t=this.viewport;let n,i,r,a;return t!==null?(n=t.x,i=e.height-t.y-t.w,r=t.z,a=t.w):(n=0,i=0,r=e.width,a=e.height),{x:(s.clientX-e.left-n)/r*2-1,y:-(s.clientY-e.top-i)/a*2+1,button:s.button}}}function Ob(s){if(this.enabled)switch(s.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(s));break}}function Fb(s){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(s)),this.pointerDown(this._getPointer(s)))}function kb(s){this.enabled&&this.pointerMove(this._getPointer(s))}function Bb(s){this.enabled&&(this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(s)))}function Gl(s,e,t){const n=e.intersectObject(s,!0);for(let i=0;i<n.length;i++)if(n[i].object.visible||t)return n[i];return!1}const To=new bi,Xt=new O(0,1,0),eu=new O(0,0,0),tu=new Mt,wo=new ln,Go=new ln,ui=new O,tl=new Mt,qr=new O(1,0,0),ms=new O(0,1,0),Kr=new O(0,0,1),Ao=new O,kr=new O,Br=new O;class zb extends Vt{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){const t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),this.parent&&(tl.copy(this.parent.matrixWorld).invert(),tl.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(e)}dispose(){this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}}class Gb extends Vt{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const e=new Oi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new ns({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),n=e.clone();n.opacity=.15;const i=t.clone();i.opacity=.5;const r=e.clone();r.color.setHex(16711680);const a=e.clone();a.color.setHex(65280);const o=e.clone();o.color.setHex(255);const l=e.clone();l.color.setHex(16711680),l.opacity=.5;const c=e.clone();c.color.setHex(65280),c.opacity=.5;const d=e.clone();d.color.setHex(255),d.opacity=.5;const h=e.clone();h.opacity=.25;const u=e.clone();u.color.setHex(16776960),u.opacity=.25;const f=e.clone();f.color.setHex(16776960);const g=e.clone();g.color.setHex(7895160),this.materialLib={xAxis:r,yAxis:a,zAxis:o,active:f,xAxisTransparent:l,yAxisTransparent:c,zAxisTransparent:d,activeTransparent:u};const x=new $t(0,.04,.1,12);x.translate(0,.05,0);const p=new Tt(.08,.08,.08);p.translate(0,.04,0);const m=new Jt;m.setAttribute("position",new Rt([0,0,0,1,0,0],3));const _=new $t(.0075,.0075,.5,3);_.translate(0,.25,0);function M(z,K){const V=new es(z,.0075,3,64,K*Math.PI*2);return V.rotateY(Math.PI/2),V.rotateX(Math.PI/2),V}function b(){const z=new Jt;return z.setAttribute("position",new Rt([0,0,0,1,1,1],3)),z}const A={X:[[new ve(x,r),[.5,0,0],[0,0,-Math.PI/2]],[new ve(x,r),[-.5,0,0],[0,0,Math.PI/2]],[new ve(_,r),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new ve(x,a),[0,.5,0]],[new ve(x,a),[0,-.5,0],[Math.PI,0,0]],[new ve(_,a)]],Z:[[new ve(x,o),[0,0,.5],[Math.PI/2,0,0]],[new ve(x,o),[0,0,-.5],[-Math.PI/2,0,0]],[new ve(_,o),null,[Math.PI/2,0,0]]],XYZ:[[new ve(new Qs(.1,0),h),[0,0,0]]],XY:[[new ve(new Tt(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new ve(new Tt(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ve(new Tt(.15,.15,.01),c),[.15,0,.15],[-Math.PI/2,0,0]]]},T={X:[[new ve(new $t(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new ve(new $t(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ve(new $t(.2,0,.6,4),n),[0,.3,0]],[new ve(new $t(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ve(new $t(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new ve(new $t(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new ve(new Qs(.2,0),n)]],XY:[[new ve(new Tt(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new ve(new Tt(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ve(new Tt(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]]},v={START:[[new ve(new Qs(.01,2),i),null,null,null,"helper"]],END:[[new ve(new Qs(.01,2),i),null,null,null,"helper"]],DELTA:[[new ii(b(),i),null,null,null,"helper"]],X:[[new ii(m,i),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new ii(m,i),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new ii(m,i),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},S={XYZE:[[new ve(M(.5,1),g),null,[0,Math.PI/2,0]]],X:[[new ve(M(.5,.5),r)]],Y:[[new ve(M(.5,.5),a),null,[0,0,-Math.PI/2]]],Z:[[new ve(M(.5,.5),o),null,[0,Math.PI/2,0]]],E:[[new ve(M(.75,1),u),null,[0,Math.PI/2,0]]]},N={AXIS:[[new ii(m,i),[-1e3,0,0],null,[1e6,1,1],"helper"]]},L={XYZE:[[new ve(new Ui(.25,10,8),n)]],X:[[new ve(new es(.5,.1,4,24),n),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new ve(new es(.5,.1,4,24),n),[0,0,0],[Math.PI/2,0,0]]],Z:[[new ve(new es(.5,.1,4,24),n),[0,0,0],[0,0,-Math.PI/2]]],E:[[new ve(new es(.75,.1,2,24),n)]]},F={X:[[new ve(p,r),[.5,0,0],[0,0,-Math.PI/2]],[new ve(_,r),[0,0,0],[0,0,-Math.PI/2]],[new ve(p,r),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new ve(p,a),[0,.5,0]],[new ve(_,a)],[new ve(p,a),[0,-.5,0],[0,0,Math.PI]]],Z:[[new ve(p,o),[0,0,.5],[Math.PI/2,0,0]],[new ve(_,o),[0,0,0],[Math.PI/2,0,0]],[new ve(p,o),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new ve(new Tt(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new ve(new Tt(.15,.15,.01),l),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ve(new Tt(.15,.15,.01),c),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ve(new Tt(.1,.1,.1),h)]]},X={X:[[new ve(new $t(.2,0,.6,4),n),[.3,0,0],[0,0,-Math.PI/2]],[new ve(new $t(.2,0,.6,4),n),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ve(new $t(.2,0,.6,4),n),[0,.3,0]],[new ve(new $t(.2,0,.6,4),n),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ve(new $t(.2,0,.6,4),n),[0,0,.3],[Math.PI/2,0,0]],[new ve(new $t(.2,0,.6,4),n),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new ve(new Tt(.2,.2,.01),n),[.15,.15,0]]],YZ:[[new ve(new Tt(.2,.2,.01),n),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ve(new Tt(.2,.2,.01),n),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ve(new Tt(.2,.2,.2),n),[0,0,0]]]},J={X:[[new ii(m,i),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new ii(m,i),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new ii(m,i),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function P(z){const K=new Vt;for(const V in z)for(let ce=z[V].length;ce--;){const G=z[V][ce][0].clone(),re=z[V][ce][1],k=z[V][ce][2],te=z[V][ce][3],be=z[V][ce][4];G.name=V,G.tag=be,re&&G.position.set(re[0],re[1],re[2]),k&&G.rotation.set(k[0],k[1],k[2]),te&&G.scale.set(te[0],te[1],te[2]),G.updateMatrix();const H=G.geometry.clone();H.applyMatrix4(G.matrix),G.geometry=H,G.renderOrder=1/0,G.position.set(0,0,0),G.rotation.set(0,0,0),G.scale.set(1,1,1),K.add(G)}return K}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=P(A)),this.add(this.gizmo.rotate=P(S)),this.add(this.gizmo.scale=P(F)),this.add(this.picker.translate=P(T)),this.add(this.picker.rotate=P(L)),this.add(this.picker.scale=P(X)),this.add(this.helper.translate=P(v)),this.add(this.helper.rotate=P(N)),this.add(this.helper.scale=P(J)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){const n=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Go;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let i=[];i=i.concat(this.picker[this.mode].children),i=i.concat(this.gizmo[this.mode].children),i=i.concat(this.helper[this.mode].children);for(let r=0;r<i.length;r++){const a=i[r];a.visible=!0,a.rotation.set(0,0,0),a.position.copy(this.worldPosition);let o;if(this.camera.isOrthographicCamera?o=(this.camera.top-this.camera.bottom)/this.camera.zoom:o=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),a.scale.set(1,1,1).multiplyScalar(o*this.size/4),a.tag==="helper"){a.visible=!1,a.name==="AXIS"?(a.visible=!!this.axis,this.axis==="X"&&(Kt.setFromEuler(To.set(0,0,0)),a.quaternion.copy(n).multiply(Kt),Math.abs(Xt.copy(qr).applyQuaternion(n).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Y"&&(Kt.setFromEuler(To.set(0,0,Math.PI/2)),a.quaternion.copy(n).multiply(Kt),Math.abs(Xt.copy(ms).applyQuaternion(n).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Z"&&(Kt.setFromEuler(To.set(0,Math.PI/2,0)),a.quaternion.copy(n).multiply(Kt),Math.abs(Xt.copy(Kr).applyQuaternion(n).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="XYZE"&&(Kt.setFromEuler(To.set(0,Math.PI/2,0)),Xt.copy(this.rotationAxis),a.quaternion.setFromRotationMatrix(tu.lookAt(eu,Xt,ms)),a.quaternion.multiply(Kt),a.visible=this.dragging),this.axis==="E"&&(a.visible=!1)):a.name==="START"?(a.position.copy(this.worldPositionStart),a.visible=this.dragging):a.name==="END"?(a.position.copy(this.worldPosition),a.visible=this.dragging):a.name==="DELTA"?(a.position.copy(this.worldPositionStart),a.quaternion.copy(this.worldQuaternionStart),rn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),rn.applyQuaternion(this.worldQuaternionStart.clone().invert()),a.scale.copy(rn),a.visible=this.dragging):(a.quaternion.copy(n),this.dragging?a.position.copy(this.worldPositionStart):a.position.copy(this.worldPosition),this.axis&&(a.visible=this.axis.search(a.name)!==-1));continue}a.quaternion.copy(n),this.mode==="translate"||this.mode==="scale"?(a.name==="X"&&Math.abs(Xt.copy(qr).applyQuaternion(n).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Y"&&Math.abs(Xt.copy(ms).applyQuaternion(n).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Z"&&Math.abs(Xt.copy(Kr).applyQuaternion(n).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XY"&&Math.abs(Xt.copy(Kr).applyQuaternion(n).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="YZ"&&Math.abs(Xt.copy(qr).applyQuaternion(n).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XZ"&&Math.abs(Xt.copy(ms).applyQuaternion(n).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1)):this.mode==="rotate"&&(wo.copy(n),Xt.copy(this.eye).applyQuaternion(Kt.copy(n).invert()),a.name.search("E")!==-1&&a.quaternion.setFromRotationMatrix(tu.lookAt(this.eye,eu,ms)),a.name==="X"&&(Kt.setFromAxisAngle(qr,Math.atan2(-Xt.y,Xt.z)),Kt.multiplyQuaternions(wo,Kt),a.quaternion.copy(Kt)),a.name==="Y"&&(Kt.setFromAxisAngle(ms,Math.atan2(Xt.x,Xt.z)),Kt.multiplyQuaternions(wo,Kt),a.quaternion.copy(Kt)),a.name==="Z"&&(Kt.setFromAxisAngle(Kr,Math.atan2(Xt.y,Xt.x)),Kt.multiplyQuaternions(wo,Kt),a.quaternion.copy(Kt))),a.visible=a.visible&&(a.name.indexOf("X")===-1||this.showX),a.visible=a.visible&&(a.name.indexOf("Y")===-1||this.showY),a.visible=a.visible&&(a.name.indexOf("Z")===-1||this.showZ),a.visible=a.visible&&(a.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),a.visible=a.visible&&(a.name.indexOf("XY")===-1||this.showXY),a.visible=a.visible&&(a.name.indexOf("YZ")===-1||this.showYZ),a.visible=a.visible&&(a.name.indexOf("XZ")===-1||this.showXZ),a.visible=a.visible&&(a.name!=="E"||this.showE),a.visible=a.visible&&(a.name!=="XYZE"||this.showXYZE),a.material._color=a.material._color||a.material.color.clone(),a.material._opacity=a.material._opacity||a.material.opacity,a.material.color.copy(a.material._color),a.material.opacity=a.material._opacity,this.enabled&&this.axis&&(a.name===this.axis?(a.material.color.copy(this.materialLib.active.color),a.material.opacity=1):this.axis.split("").some(function(l){return a.name===l})&&(a.material.color.copy(this.materialLib.active.color),a.material.opacity=1))}super.updateMatrixWorld(e)}}class Hb extends ve{constructor(){super(new _r(1e5,1e5,2,2),new Oi({visible:!1,wireframe:!0,side:Kn,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),Ao.copy(qr).applyQuaternion(t==="local"?this.worldQuaternion:Go),kr.copy(ms).applyQuaternion(t==="local"?this.worldQuaternion:Go),Br.copy(Kr).applyQuaternion(t==="local"?this.worldQuaternion:Go),Xt.copy(kr),this.mode){case"translate":case"scale":switch(this.axis){case"X":Xt.copy(this.eye).cross(Ao),ui.copy(Ao).cross(Xt);break;case"Y":Xt.copy(this.eye).cross(kr),ui.copy(kr).cross(Xt);break;case"Z":Xt.copy(this.eye).cross(Br),ui.copy(Br).cross(Xt);break;case"XY":ui.copy(Br);break;case"YZ":ui.copy(Ao);break;case"XZ":Xt.copy(Br),ui.copy(kr);break;case"XYZ":case"E":ui.set(0,0,0);break}break;case"rotate":default:ui.set(0,0,0)}ui.length()===0?this.quaternion.copy(this.cameraQuaternion):(tl.lookAt(rn.set(0,0,0),ui,Xt),this.quaternion.setFromRotationMatrix(tl)),super.updateMatrixWorld(e)}}function nu(s,e){if(e===Sp)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Pc||e===Nu){let t=s.getIndex();if(t===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Pc)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Vb(s){const e=new Map,t=new Map,n=s.clone();return wf(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function wf(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)wf(s.children[n],e.children[n],t)}class iu extends Ss{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kb(t)}),this.register(function(t){return new Zb(t)}),this.register(function(t){return new jb(t)}),this.register(function(t){return new ry(t)}),this.register(function(t){return new ay(t)}),this.register(function(t){return new oy(t)}),this.register(function(t){return new Qb(t)}),this.register(function(t){return new $b(t)}),this.register(function(t){return new ey(t)}),this.register(function(t){return new ty(t)}),this.register(function(t){return new qb(t)}),this.register(function(t){return new ny(t)}),this.register(function(t){return new Jb(t)}),this.register(function(t){return new sy(t)}),this.register(function(t){return new iy(t)}),this.register(function(t){return new Xb(t)}),this.register(function(t){return new su(t,At.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new su(t,At.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ly(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=ea.extractUrlBase(e);a=ea.resolveURL(c,this.path)}else a=ea.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new od(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Af){try{a[At.KHR_BINARY_GLTF]=new cy(e)}catch(h){i&&i(h);return}r=JSON.parse(a[At.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new yy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(h){case At.KHR_MATERIALS_UNLIT:a[h]=new Yb;break;case At.KHR_DRACO_MESH_COMPRESSION:a[h]=new dy(r,this.dracoLoader);break;case At.KHR_TEXTURE_TRANSFORM:a[h]=new hy;break;case At.KHR_MESH_QUANTIZATION:a[h]=new uy;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Wb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function en(s,e,t){const n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const At={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Xb{constructor(e){this.parser=e,this.name=At.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const d=new lt(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],Wn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Bo(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ig(d),c.distance=h;break;case"spot":c=new tg(d),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class Yb{constructor(){this.name=At.KHR_MATERIALS_UNLIT}getMaterialType(){return Oi}extendParams(e,t,n){const i=[];e.color=new lt(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Wn),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,on))}return Promise.all(i)}}class qb{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class Kb{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return en(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new it(r,r)}return Promise.all(i)}}class Zb{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return en(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}}class jb{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_DISPERSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class Jb{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return en(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}}class Qb{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SHEEN}getMaterialType(e){return en(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];if(t.sheenColor=new lt(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Wn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,on)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}}class $b{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return en(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}}class ey{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_VOLUME}getMaterialType(e){return en(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new lt().setRGB(r[0],r[1],r[2],Wn),Promise.all(i)}}class ty{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_IOR}getMaterialType(e){return en(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class ny{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_SPECULAR}getMaterialType(e){return en(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new lt().setRGB(r[0],r[1],r[2],Wn),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,on)),Promise.all(i)}}class iy{constructor(e){this.parser=e,this.name=At.EXT_MATERIALS_BUMP}getMaterialType(e){return en(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}}class sy{constructor(e){this.parser=e,this.name=At.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return en(this.parser,e,this.name)!==null?ai:null}extendMaterialParams(e,t){const n=en(this.parser,e,this.name);if(n===null)return Promise.resolve();const i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}}class ry{constructor(e){this.parser=e,this.name=At.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class ay{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class oy{constructor(e){this.parser=e,this.name=At.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class su{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,d=i.count,h=i.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,h,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(d*h);return a.decodeGltfBuffer(new Uint8Array(f),d,h,u,i.mode,i.filter),f})})}else return null}}class ly{constructor(e){this.name=At.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==qn.TRIANGLES&&c.mode!==qn.TRIANGLE_STRIP&&c.mode!==qn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(d=>(l[c]=d,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const d=c.pop(),h=d.isGroup?d.children:[d],u=c[0].count,f=[];for(const g of h){const x=new Mt,p=new O,m=new ln,_=new O(1,1,1),M=new Em(g.geometry,g.material,u);for(let A=0;A<u;A++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,A),l.SCALE&&_.fromBufferAttribute(l.SCALE,A),M.setMatrixAt(A,x.compose(p,m,_));let b=null;for(const A in l)if(A==="_COLOR_0"){const T=l[A];M.instanceColor=new Zo(T.array,T.itemSize,T.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(b===null){const v=M.geometry;b=new Jt,b.name=v.name;for(const S in v.attributes)b.setAttribute(S,v.attributes[S]);for(const S in v.morphAttributes)b.morphAttributes[S]=v.morphAttributes[S];v.index!==null&&b.setIndex(v.index),b.morphTargetsRelative=v.morphTargetsRelative;for(const S of v.groups)b.addGroup(S.start,S.count,S.materialIndex);v.boundingBox!==null&&(b.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(b.boundingSphere=v.boundingSphere.clone()),b.drawRange.start=v.drawRange.start,b.drawRange.count=v.drawRange.count,b.userData=Object.assign({},v.userData),M.geometry=b}const T=l[A];b.setAttribute(A,new Zo(T.array,T.itemSize,T.normalized))}Vt.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),f.push(M)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const Af="glTF",zr=12,ru={JSON:1313821514,BIN:5130562};class cy{constructor(e){this.name=At.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,zr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Af)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-zr,r=new DataView(e,zr);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===ru.JSON){const c=new Uint8Array(e,zr+a,o);this.content=n.decode(c)}else if(l===ru.BIN){const c=zr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class dy{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=At.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const d in a){const h=kc[d]||d.toLowerCase();o[h]=a[d]}for(const d in e.attributes){const h=kc[d]||d.toLowerCase();if(a[d]!==void 0){const u=n.accessors[e.attributes[d]],f=or[u.componentType];c[h]=f.name,l[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,u){i.decodeDracoFile(d,function(f){for(const g in f.attributes){const x=f.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}h(f)},o,c,Wn,u)})})}}class hy{constructor(){this.name=At.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class uy{constructor(){this.name=At.KHR_MESH_QUANTIZATION}}class Rf extends vr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,d=i-t,h=(n-t)/d,u=h*h,f=u*h,g=e*c,x=g-c,p=-2*f+3*u,m=f-u,_=1-p,M=m-u+h;for(let b=0;b!==o;b++){const A=a[x+b+o],T=a[x+b+l]*d,v=a[g+b+o],S=a[g+b]*d;r[b]=_*A+M*T+p*v+m*S}return r}}const fy=new ln;class py extends Rf{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return fy.fromArray(r).normalize().toArray(r),r}}const qn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},au={9728:hn,9729:bn,9984:Au,9985:Do,9986:Vr,9987:gi},ou={33071:mi,33648:Vo,10497:cr},Hl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},my={CUBICSPLINE:void 0,LINEAR:oa,STEP:aa},Vl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new vi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:is})),s.DefaultMaterial}function ps(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function fi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _y(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,d=e.length;c<d;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,d=e.length;c<d;c++){const h=e[c];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;a.push(u)}if(i){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(u)}if(r){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const d=c[0],h=c[1],u=c[2];return n&&(s.morphAttributes.position=d),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function vy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function xy(s){let e;const t=s.extensions&&s.extensions[At.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wl(t.attributes):e=s.indices+":"+Wl(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Wl(s.targets[n]);return e}function Wl(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Bc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function My(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const by=new Mt;class yy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new tf(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new rg(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new od(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ps(r,o,i),fi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,d]of a.children.entries())r(d,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[At.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(ea.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=Hl[i.type],o=or[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Vn(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Hl[i.type],c=or[i.componentType],d=c.BYTES_PER_ELEMENT,h=d*l,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,p;if(f&&f!==h){const m=Math.floor(u/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let M=t.cache.get(_);M||(x=new c(o,m*f,i.count*f/d),M=new Xu(x,f/d),t.cache.add(_,M)),p=new da(M,l,u%f/d,g)}else o===null?x=new c(i.count*l):x=new c(o,u,i.count*l),p=new Vn(x,l,g);if(i.sparse!==void 0){const m=Hl.SCALAR,_=or[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,A=new _(a[1],M,i.sparse.count*m),T=new c(a[2],b,i.sparse.count*l);o!==null&&(p=new Vn(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let v=0,S=A.length;v<S;v++){const N=A[v];if(p.setX(N,T[v*l]),l>=2&&p.setY(N,T[v*l+1]),l>=3&&p.setZ(N,T[v*l+2]),l>=4&&p.setW(N,T[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return d.magFilter=au[u.magFilter]||bn,d.minFilter=au[u.minFilter]||gi,d.wrapS=ou[u.wrapS]||cr,d.wrapT=ou[u.wrapT]||cr,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==hn&&d.minFilter!==bn,i.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,d;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)d=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(f,g){t.parse(u,f,g)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");d=Promise.resolve(l).then(function(u){return new Promise(function(f,g){let x=f;t.isImageBitmapLoader===!0&&(x=function(p){const m=new un(p);m.needsUpdate=!0,f(m)}),t.load(ea.resolveURL(u,r.path),x,void 0,g)})})}const h=d.then(function(u){return c===!0&&o.revokeObjectURL(l),fi(u,a),u.userData.mimeType=a.mimeType||My(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[At.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[At.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[At.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Js,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new ns,Nn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vi}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[At.KHR_MATERIALS_UNLIT]){const h=i[At.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new lt(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],Wn),o.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,on)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Kn);const d=r.alphaMode||Vl.OPAQUE;if(d===Vl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===Vl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Oi&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new it(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Oi&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Oi){const h=r.emissiveFactor;o.emissive=new lt().setRGB(h[0],h[1],h[2],Wn)}return r.emissiveTexture!==void 0&&a!==Oi&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,on)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),fi(h,r),t.associations.set(h,{materials:e}),r.extensions&&ps(i,h,r),h})}createUniqueName(e){const t=Bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[At.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return lu(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],d=xy(c),h=i[d];if(h)a.push(h.promise);else{let u;c.extensions&&c.extensions[At.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=lu(new Jt,c,t),c.mode===qn.TRIANGLE_STRIP?u=u.then(f=>nu(f,Nu)):c.mode===qn.TRIANGLE_FAN&&(u=u.then(f=>nu(f,Pc))),i[d]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const d=a[l].material===void 0?gy(this.cache):this.getDependency("material",a[l].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],h=[];for(let f=0,g=d.length;f<g;f++){const x=d[f],p=a[f];let m;const _=c[f];if(p.mode===qn.TRIANGLES||p.mode===qn.TRIANGLE_STRIP||p.mode===qn.TRIANGLE_FAN||p.mode===void 0){const M=r.isSkinnedMesh===!0,b=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=M&&b?new bm(x,_):new ve(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===qn.LINES)m=new ua(x,_);else if(p.mode===qn.LINE_STRIP)m=new ii(x,_);else if(p.mode===qn.LINE_LOOP)m=new wm(x,_);else if(p.mode===qn.POINTS)m=new ko(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&vy(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),fi(m,r),p.extensions&&ps(i,m,p),t.assignFinalMaterial(m),h.push(m)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&ps(i,h[0],r),h[0];const u=new jt;r.extensions&&ps(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Dn($i.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new cd(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),fi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,d=a.length;c<d;c++){const h=a[c];if(h){o.push(h);const u=new Mt;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new id(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],d=[];for(let h=0,u=i.channels.length;h<u;h++){const f=i.channels[h],g=i.samplers[f.sampler],x=f.target,p=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",_)),c.push(g),d.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],g=h[2],x=h[3],p=h[4],m=[];for(let M=0,b=u.length;M<b;M++){const A=u[M],T=f[M],v=g[M],S=x[M],N=p[M];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();const L=n._createAnimationTracks(A,T,v,S,N);if(L)for(let F=0;F<L.length;F++)m.push(L[F])}const _=new Ym(r,void 0,m);return fi(_,i),_})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,d=o.length;c<d;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const d=c[0],h=c[1],u=c[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,by)});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);if(d.userData.pivot!==void 0&&h.length>0){const f=d.userData.pivot,g=h[0];d.pivot=new O().fromArray(f),d.position.x-=f[0],d.position.y-=f[1],d.position.z-=f[2],g.position.set(0,0,0),delete d.userData.pivot}return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let d;if(r.isBone===!0?d=new Ku:c.length>1?d=new jt:c.length===1?d=c[0]:d=new Vt,d!==c[0])for(let h=0,u=c.length;h<u;h++)d.add(c[h]);if(r.name&&(d.userData.name=r.name,d.name=a),fi(d,r),r.extensions&&ps(n,d,r),r.matrix!==void 0){const h=new Mt;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!i.associations.has(d))i.associations.set(d,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(d);i.associations.set(d,{...h})}return i.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new jt;n.name&&(r.name=i.createUniqueName(n.name)),fi(r,n),n.extensions&&ps(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let d=0,h=l.length;d<h;d++){const u=l[d];u.parent!==null?r.add(Vb(u)):r.add(u)}const c=d=>{const h=new Map;for(const[u,f]of i.associations)(u instanceof Nn||u instanceof un)&&h.set(u,f);return d.traverse(u=>{const f=i.associations.get(u);f!=null&&h.set(u,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Zi[r.path]===Zi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let d;switch(Zi[r.path]){case Zi.weights:d=fa;break;case Zi.rotation:d=pa;break;case Zi.translation:case Zi.scale:d=$o;break;default:switch(n.itemSize){case 1:d=fa;break;case 2:case 3:default:d=$o;break}break}const h=i.interpolation!==void 0?my[i.interpolation]:oa,u=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){const x=new d(l[f]+"."+Zi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Bc(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof pa?py:Rf;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Sy(s,e,t){const n=e.attributes,i=new Jn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new O(l[0],l[1],l[2]),new O(c[0],c[1],c[2])),o.normalized){const d=Bc(or[o.componentType]);i.min.multiplyScalar(d),i.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new O,l=new O;for(let c=0,d=r.length;c<d;c++){const h=r[c];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,g=u.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),u.normalized){const x=Bc(or[u.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Si;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function lu(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=kc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return Lt.workingColorSpace!==Wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Lt.workingColorSpace}" not supported.`),fi(s,e),Sy(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?_y(s,e.targets,t):s})}const Ey=/^[og]\s*(.+)?/,Ty=/^mtllib /,wy=/^usemtl /,Ay=/^usemap /,Ro=/\s+/,cu=new O,Xl=new O,du=new O,hu=new O,Yn=new O,Co=new lt;function Ry(){const s={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}const n=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(i,r){const a=this._finalize(!1);a&&(a.inherited||a.groupCount<=0)&&this.materials.splice(a.index,1);const o={index:this.materials.length,name:i||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:a!==void 0?a.smooth:this.smooth,groupStart:a!==void 0?a.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(l){const c={index:typeof l=="number"?l:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(o),o},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(i){const r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),i&&this.materials.length>1)for(let a=this.materials.length-1;a>=0;a--)this.materials[a].groupCount<=0&&this.materials.splice(a,1);return i&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},n&&n.name&&typeof n.clone=="function"){const i=n.clone(0);i.inherited=!0,this.object.materials.push(i)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){const n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseNormalIndex:function(e,t){const n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseUVIndex:function(e,t){const n=parseInt(e,10);return(n>=0?n-1:n+t/2)*2},addVertex:function(e,t,n){const i=this.vertices,r=this.object.geometry.vertices;r.push(i[e+0],i[e+1],i[e+2]),r.push(i[t+0],i[t+1],i[t+2]),r.push(i[n+0],i[n+1],i[n+2])},addVertexPoint:function(e){const t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){const t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,n){const i=this.normals,r=this.object.geometry.normals;r.push(i[e+0],i[e+1],i[e+2]),r.push(i[t+0],i[t+1],i[t+2]),r.push(i[n+0],i[n+1],i[n+2])},addFaceNormal:function(e,t,n){const i=this.vertices,r=this.object.geometry.normals;cu.fromArray(i,e),Xl.fromArray(i,t),du.fromArray(i,n),Yn.subVectors(du,Xl),hu.subVectors(cu,Xl),Yn.cross(hu),Yn.normalize(),r.push(Yn.x,Yn.y,Yn.z),r.push(Yn.x,Yn.y,Yn.z),r.push(Yn.x,Yn.y,Yn.z)},addColor:function(e,t,n){const i=this.colors,r=this.object.geometry.colors;i[e]!==void 0&&r.push(i[e+0],i[e+1],i[e+2]),i[t]!==void 0&&r.push(i[t+0],i[t+1],i[t+2]),i[n]!==void 0&&r.push(i[n+0],i[n+1],i[n+2])},addUV:function(e,t,n){const i=this.uvs,r=this.object.geometry.uvs;r.push(i[e+0],i[e+1]),r.push(i[t+0],i[t+1]),r.push(i[n+0],i[n+1])},addDefaultUV:function(){const e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){const t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,n,i,r,a,o,l,c){const d=this.vertices.length;let h=this.parseVertexIndex(e,d),u=this.parseVertexIndex(t,d),f=this.parseVertexIndex(n,d);if(this.addVertex(h,u,f),this.addColor(h,u,f),o!==void 0&&o!==""){const g=this.normals.length;h=this.parseNormalIndex(o,g),u=this.parseNormalIndex(l,g),f=this.parseNormalIndex(c,g),this.addNormal(h,u,f)}else this.addFaceNormal(h,u,f);if(i!==void 0&&i!==""){const g=this.uvs.length;h=this.parseUVIndex(i,g),u=this.parseUVIndex(r,g),f=this.parseUVIndex(a,g),this.addUV(h,u,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";const t=this.vertices.length;for(let n=0,i=e.length;n<i;n++){const r=this.parseVertexIndex(e[n],t);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";const n=this.vertices.length,i=this.uvs.length;for(let r=0,a=e.length-1;r<a;r++)this.addVertexLine(this.parseVertexIndex(e[r],n)),this.addVertexLine(this.parseVertexIndex(e[r+1],n));for(let r=0,a=t.length-1;r<a;r++)this.addUVLine(this.parseUVIndex(t[r],i)),this.addUVLine(this.parseUVIndex(t[r+1],i))}};return s.startObject("",!1),s}class Cy extends Ss{constructor(e){super(e),this.materials=null}load(e,t,n,i){const r=this,a=new od(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{t(r.parse(o))}catch(l){i?i(l):console.error(l),r.manager.itemError(e)}},n,i)}setMaterials(e){return this.materials=e,this}parse(e){const t=new Ry;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));const n=e.split(`
`);let i=[];for(let o=0,l=n.length;o<l;o++){const c=n[o].trimStart();if(c.length===0)continue;const d=c.charAt(0);if(d!=="#")if(d==="v"){const h=c.split(Ro);switch(h[0]){case"v":t.vertices.push(parseFloat(h[1]),parseFloat(h[2]),parseFloat(h[3])),h.length>=7?(Co.setRGB(parseFloat(h[4]),parseFloat(h[5]),parseFloat(h[6]),on),t.colors.push(Co.r,Co.g,Co.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(h[1]),parseFloat(h[2]),parseFloat(h[3]));break;case"vt":t.uvs.push(parseFloat(h[1]),parseFloat(h[2]));break}}else if(d==="f"){const u=c.slice(1).trim().split(Ro),f=[];for(let x=0,p=u.length;x<p;x++){const m=u[x];if(m.length>0){const _=m.split("/");f.push(_)}}const g=f[0];for(let x=1,p=f.length-1;x<p;x++){const m=f[x],_=f[x+1];t.addFace(g[0],m[0],_[0],g[1],m[1],_[1],g[2],m[2],_[2])}}else if(d==="l"){const h=c.substring(1).trim().split(Ro);let u=[];const f=[];if(c.indexOf("/")===-1)u=h;else for(let g=0,x=h.length;g<x;g++){const p=h[g].split("/");p[0]!==""&&u.push(p[0]),p[1]!==""&&f.push(p[1])}t.addLineGeometry(u,f)}else if(d==="p"){const u=c.slice(1).trim().split(Ro);t.addPointGeometry(u)}else if((i=Ey.exec(c))!==null){const h=(" "+i[0].slice(1).trim()).slice(1);t.startObject(h)}else if(wy.test(c))t.object.startMaterial(c.substring(7).trim(),t.materialLibraries);else if(Ty.test(c))t.materialLibraries.push(c.substring(7).trim());else if(Ay.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(d==="s"){if(i=c.split(" "),i.length>1){const u=i[1].trim().toLowerCase();t.object.smooth=u!=="0"&&u!=="off"}else t.object.smooth=!0;const h=t.object.currentMaterial();h&&(h.smooth=t.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}t.finalize();const r=new jt;if(r.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let o=0,l=t.objects.length;o<l;o++){const c=t.objects[o],d=c.geometry,h=c.materials,u=d.type==="Line",f=d.type==="Points";let g=!1;if(d.vertices.length===0)continue;const x=new Jt;x.setAttribute("position",new Rt(d.vertices,3)),d.normals.length>0&&x.setAttribute("normal",new Rt(d.normals,3)),d.colors.length>0&&(g=!0,x.setAttribute("color",new Rt(d.colors,3))),d.hasUVIndices===!0&&x.setAttribute("uv",new Rt(d.uvs,2));const p=[];for(let _=0,M=h.length;_<M;_++){const b=h[_],A=b.name+"_"+b.smooth+"_"+g;let T=t.materials[A];if(this.materials!==null){if(T=this.materials.create(b.name),u&&T&&!(T instanceof ns)){const v=new ns;Nn.prototype.copy.call(v,T),v.color.copy(T.color),T=v}else if(f&&T&&!(T instanceof Js)){const v=new Js({size:10,sizeAttenuation:!1});Nn.prototype.copy.call(v,T),v.color.copy(T.color),v.map=T.map,T=v}}T===void 0&&(u?T=new ns:f?T=new Js({size:1,sizeAttenuation:!1}):T=new Nm,T.name=b.name,T.flatShading=!b.smooth,T.vertexColors=g,t.materials[A]=T),p.push(T)}let m;if(p.length>1){for(let _=0,M=h.length;_<M;_++){const b=h[_];x.addGroup(b.groupStart,b.groupCount,_)}u?m=new ua(x,p):f?m=new ko(x,p):m=new ve(x,p)}else u?m=new ua(x,p[0]):f?m=new ko(x,p[0]):m=new ve(x,p[0]);m.name=c.name,r.add(m)}else if(t.vertices.length>0){const o=new Js({size:1,sizeAttenuation:!1}),l=new Jt;l.setAttribute("position",new Rt(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(l.setAttribute("color",new Rt(t.colors,3)),o.vertexColors=!0);const c=new ko(l,o);r.add(c)}return r}}function Py(s,e){let t=null,n=!1;function i(){n||document.hidden||t!==null||(t=requestAnimationFrame(()=>{t=null,document.hidden||e()}))}function r(){t!==null&&cancelAnimationFrame(t),t=null}function a(){document.hidden?r():i()}return document.addEventListener("visibilitychange",a),s.addEventListener("webglcontextrestored",i),i(),{invalidate:i,dispose(){n=!0,r(),document.removeEventListener("visibilitychange",a),s.removeEventListener("webglcontextrestored",i)}}}function Cn(s){s.traverse(e=>{const t=e;t.geometry&&t.geometry.dispose();const n=Array.isArray(t.material)?t.material:t.material?[t.material]:[];for(const i of n){for(const r of Object.values(i))r&&typeof r=="object"&&"isTexture"in r&&r.dispose();i.dispose()}})}const Ks={studio:{background:1250590,hemiSky:15397119,hemiGround:2500918,hemiIntensity:.95,keyColor:16775407,keyIntensity:2.2,fillColor:12113151,fillIntensity:.9,rimColor:14207231,rimIntensity:1,gridCenter:3883096,gridLines:2237748,exposure:1.08},cyber:{background:592662,hemiSky:5231103,hemiGround:1969707,hemiIntensity:.72,keyColor:2282478,keyIntensity:2.5,fillColor:16007054,fillIntensity:1.75,rimColor:9133302,rimIntensity:1.65,gridCenter:2056056,gridLines:1383214,exposure:1.15},golden:{background:1577744,hemiSky:16769202,hemiGround:2957852,hemiIntensity:.85,keyColor:16757575,keyIntensity:2.55,fillColor:8171752,fillIntensity:.85,rimColor:16740419,rimIntensity:1.4,gridCenter:5390900,gridLines:2761502,exposure:1.12}},Ii={position:[-3.8,3.2,6.2],target:[0,.9,0],fov:45};function vn(s){return Math.round(s*1e3)/1e3}function uu(s,e=1.8){s.updateMatrixWorld(!0);const t=new Jn().setFromObject(s);if(!t.isEmpty()){const n=new O,i=new O;t.getSize(n),t.getCenter(i);const r=Math.max(n.x,n.y,n.z,.01),a=r>6||r<.25?e/r:1;s.scale.multiplyScalar(a),s.updateMatrixWorld(!0);const o=new Jn().setFromObject(s),l=new O;o.getCenter(l),s.position.set(-l.x,-o.min.y,-l.z)}return s.traverse(n=>{const i=n;i.isMesh&&(i.castShadow=!0,i.receiveShadow=!0,i.material||(i.material=new vi({color:9741240,roughness:.6,metalness:.15})))}),s}function Cf(s,e,t){const i=($s.find(l=>l.value===t)??$s[0]).ratio,r=Math.max(s-32,160),a=Math.max(e-32,120);return r/a>i?{width:Math.round(a*i),height:Math.round(a)}:{width:Math.round(r),height:Math.round(r/i)}}function fu(){return["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(e=>{try{return MediaRecorder.isTypeSupported(e)}catch{return!1}})??""}class Ly{constructor(e,t){pt(this,"webglError",!1);pt(this,"scene",null);pt(this,"container");pt(this,"callbacks");pt(this,"renderer");pt(this,"camera");pt(this,"gateCamera");pt(this,"orbit");pt(this,"transform");pt(this,"hemi");pt(this,"keyLight");pt(this,"fillLight");pt(this,"rimLight");pt(this,"shadowFloor");pt(this,"grid",null);pt(this,"glbGroup",new jt);pt(this,"propsGroup",new jt);pt(this,"actorsGroup",new jt);pt(this,"camerasGroup",new jt);pt(this,"actorRigs",new Map);pt(this,"propObjects",new Map);pt(this,"backdropTexture",null);pt(this,"frames",null);pt(this,"viewMode","director");pt(this,"prevViewMode","director");pt(this,"selection",null);pt(this,"activeCameraId");pt(this,"transformMode","translate");pt(this,"lightingPreset","studio");pt(this,"showGrid",!0);pt(this,"isTcDragging",!1);pt(this,"orbitGesture",!1);pt(this,"directorPose",{...Ii});pt(this,"animStartPos",null);pt(this,"animStartLook",null);pt(this,"animTargetPos",null);pt(this,"animTargetLook",null);pt(this,"animStartFov",45);pt(this,"animTargetFov",45);pt(this,"animStartTime",0);pt(this,"animDurationMs",360);pt(this,"animResolve",null);pt(this,"recording",null);pt(this,"isDestroyed",!1);pt(this,"resizeObserver",null);pt(this,"pointerCleanup",null);pt(this,"eventCleanup",null);pt(this,"onOrbitChange",()=>{this.invalidate()});pt(this,"onTransformChange",()=>{this.invalidate()});this.container=e,this.callbacks=t;try{this.renderer=new dM({antialias:!0,preserveDrawingBuffer:!0,alpha:!1,powerPreference:"high-performance"})}catch{this.webglError=!0;return}const n=Math.max(e.clientWidth,320),i=Math.max(e.clientHeight,240);this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(n,i,!1),this.renderer.outputColorSpace=on,this.renderer.toneMapping=Vc,this.renderer.toneMappingExposure=Ks[this.lightingPreset].exposure,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=jr,this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",e.appendChild(this.renderer.domElement);const r=new hm;r.background=new lt(Ks[this.lightingPreset].background),this.scene=r;const a=new Dn(45,n/i,.05,400);a.position.set(...Ii.position),this.camera=a;const o=new bb(a,this.renderer.domElement);o.enableDamping=!0,o.dampingFactor=.08,o.rotateSpeed=.85,o.zoomSpeed=.95,o.panSpeed=.8,o.maxDistance=100,o.minDistance=.35,o.target.set(...Ii.target),o.update(),this.orbit=o;const l=new Nb(a,this.renderer.domElement);l.setMode(this.transformMode),l.setSize(.85);const c=l.getHelper();c.visible=!1,r.add(c),this.transform=l;const d=Ks[this.lightingPreset],h=new $m(d.hemiSky,d.hemiGround,d.hemiIntensity);r.add(h),this.hemi=h;const u=new Bo(d.keyColor,d.keyIntensity);u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.camera.near=.5,u.shadow.camera.far=36,u.shadow.camera.left=-8,u.shadow.camera.right=8,u.shadow.camera.top=8,u.shadow.camera.bottom=-8,u.shadow.bias=-5e-4,r.add(u),this.keyLight=u;const f=new Bo(d.fillColor,d.fillIntensity);f.position.set(-7,5,4),r.add(f),this.fillLight=f;const g=new Bo(d.rimColor,d.rimIntensity);g.position.set(-3,6,-8),r.add(g),this.rimLight=g;const x=new ve(new _r(40,40),new Rm({opacity:.32}));x.rotation.x=-Math.PI/2,x.position.y=-.001,x.receiveShadow=!0,r.add(x),this.shadowFloor=x,r.add(this.glbGroup),r.add(this.propsGroup),r.add(this.actorsGroup),r.add(this.camerasGroup),this.gateCamera=new Dn,this.rebuildGrid(this.lightingPreset,this.showGrid),this.bindEvents(),this.frames=Py(this.renderer.domElement,()=>this.draw())}renderGate(e){const t=new it;this.renderer.getSize(t);const n=Cf(t.x,t.y,e);return this.gateCamera.copy(this.camera,!1),this.gateCamera.setViewOffset(n.width,n.height,(n.width-t.x)/2,(n.height-t.y)/2,t.x,t.y),this.renderer.render(this.scene,this.gateCamera),{width:n.width*this.renderer.domElement.width/t.x,height:n.height*this.renderer.domElement.height/t.y}}renderViewport(){const e=this.recording,t=(e==null?void 0:e.aspectRatio)??null;if(t){const n=this.renderGate(t);e==null||e.drawFrame(n.width,n.height)}else this.renderer.render(this.scene,this.camera)}draw(){if(!this.isDestroyed){if(this.animTargetPos&&this.animTargetLook&&this.animStartPos&&this.animStartLook){const e=Math.min(1,(performance.now()-this.animStartTime)/Math.max(1,this.animDurationMs)),t=e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2;this.camera.position.lerpVectors(this.animStartPos,this.animTargetPos,t),this.orbit.target.lerpVectors(this.animStartLook,this.animTargetLook,t);const n=$i.lerp(this.animStartFov,this.animTargetFov,t);if(Math.abs(this.camera.fov-n)>.01&&(this.camera.fov=n,this.camera.updateProjectionMatrix()),e>=1&&(this.animTargetPos=null,this.animTargetLook=null,this.animStartPos=null,this.animStartLook=null,this.animResolve)){const i=this.animResolve;this.animResolve=null,i()}}if(this.orbit.update(),this.viewMode==="director")for(const e of this.camerasGroup.children){const t=this.transform.object===e;e.visible=t||e.position.distanceTo(this.camera.position)>2}this.renderViewport(),(this.animTargetPos||this.recording)&&this.invalidate()}}invalidate(){var e;(e=this.frames)==null||e.invalidate()}bindEvents(){const e=this.renderer.domElement,t=this.transform,n=this.orbit,i=p=>{var T,v;if(!p)return;const m=(T=p.userData)==null?void 0:T.entityKind,_=(v=p.userData)==null?void 0:v.entityId;if(!m||!_)return;const M=[vn(p.position.x),vn(p.position.y),vn(p.position.z)],b=[vn(p.rotation.x),vn(p.rotation.y),vn(p.rotation.z)],A=[vn(Math.max(.1,p.scale.x)),vn(Math.max(.1,p.scale.y)),vn(Math.max(.1,p.scale.z))];m==="actor"?this.callbacks.onActorTransform(_,{position:M,rotation:b,rotationY:b[1],scale:A}):m==="prop"?this.callbacks.onPropTransform(_,{position:M,rotation:b,scale:A}):m==="camera"&&this.callbacks.onCameraPose(_,{position:M})},r=p=>{const m=!!p.value;this.isTcDragging=m,n.enabled=!m,m?this.callbacks.onGestureStart():(i(t.object),this.callbacks.onGestureEnd())};let a=0;const o=()=>{const p=performance.now();p-a>45&&(a=p,i(t.object))};t.addEventListener("dragging-changed",r),t.addEventListener("objectChange",o);const l=()=>{this.cancelAnim(),this.viewMode==="camera"&&this.activeCameraId&&(this.orbitGesture=!0,this.callbacks.onGestureStart())},c=()=>{if(this.viewMode==="camera"&&this.activeCameraId){const p=this.getPose();this.orbitGesture&&this.callbacks.onGestureStart(),this.callbacks.onCameraPose(this.activeCameraId,{position:p.position,target:p.target}),this.orbitGesture&&(this.orbitGesture=!1,this.callbacks.onGestureEnd())}else this.viewMode==="director"&&(this.directorPose=this.getPose())};n.addEventListener("start",l),n.addEventListener("end",c);const d=new sf,h=new it;let u=0,f=0;const g=p=>{u=p.clientX,f=p.clientY},x=p=>{var A,T;if(p.button!==0||this.viewMode==="camera"||this.isTcDragging||t.axis!==null||Math.hypot(p.clientX-u,p.clientY-f)>5)return;const _=e.getBoundingClientRect();if(_.width<=0||_.height<=0)return;h.x=(p.clientX-_.left)/_.width*2-1,h.y=-((p.clientY-_.top)/_.height)*2+1,d.setFromCamera(h,this.camera);const M=[...this.actorsGroup.children,...this.propsGroup.children,...this.camerasGroup.children],b=d.intersectObjects(M,!0);for(const v of b){let S=v.object;for(;S;){if((A=S.userData)!=null&&A.entityKind&&((T=S.userData)!=null&&T.entityId)){this.callbacks.onSelect({kind:S.userData.entityKind,id:String(S.userData.entityId)});return}S=S.parent}}this.callbacks.onSelect(null)};e.addEventListener("pointerdown",g),e.addEventListener("pointerup",x),this.pointerCleanup=()=>{e.removeEventListener("pointerdown",g),e.removeEventListener("pointerup",x)},this.resizeObserver=new ResizeObserver(p=>{const m=p[0];if(!m)return;const _=Math.max(Math.floor(m.contentRect.width),160),M=Math.max(Math.floor(m.contentRect.height),120);this.camera.aspect=_/M,this.camera.updateProjectionMatrix(),this.renderer.setSize(_,M,!1),document.hidden||this.renderViewport()}),this.resizeObserver.observe(this.container),this.eventCleanup=()=>{n.removeEventListener("start",l),n.removeEventListener("end",c),t.removeEventListener("dragging-changed",r),t.removeEventListener("objectChange",o)}}setLighting(e){if(this.webglError||!this.scene)return;const{lightingPreset:t,keyLightAngle:n,ambientIntensity:i,showGrid:r}=e;this.lightingPreset=t,this.showGrid=r;const a=Ks[t];this.backdropTexture||(this.scene.background=new lt(a.background)),this.hemi.color.setHex(a.hemiSky),this.hemi.groundColor.setHex(a.hemiGround),this.hemi.intensity=a.hemiIntensity*i;const o=$i.degToRad(n);this.keyLight.color.setHex(a.keyColor),this.keyLight.intensity=a.keyIntensity,this.keyLight.position.set(Math.cos(o)*9,9.5,Math.sin(o)*9),this.fillLight.color.setHex(a.fillColor),this.fillLight.intensity=a.fillIntensity,this.rimLight.color.setHex(a.rimColor),this.rimLight.intensity=a.rimIntensity,this.renderer.toneMappingExposure=a.exposure,this.rebuildGrid(t,r),this.invalidate()}rebuildGrid(e,t){if(!this.scene)return;this.grid&&(this.scene.remove(this.grid),Cn(this.grid),this.grid=null);const n=Ks[e],i=new gg(18,36,n.gridCenter,n.gridLines);i.position.y=-.002,i.visible=t,this.scene.add(i),this.grid=i}setBackdrop(e){if(this.webglError||!this.scene)return;if(!e){this.backdropTexture&&(this.backdropTexture.dispose(),this.backdropTexture=null),this.scene.background=new lt(Ks[this.lightingPreset].background),this.invalidate();return}new tf().load(e,n=>{if(this.isDestroyed){n.dispose();return}this.backdropTexture&&this.backdropTexture.dispose(),n.mapping=Io,n.colorSpace=on,this.backdropTexture=n,this.scene&&(this.scene.background=n),this.invalidate()},void 0,()=>{})}setGlb(e){var n,i;if(this.webglError||!this.scene)return;for(;this.glbGroup.children.length>0;){const r=this.glbGroup.children[0];this.glbGroup.remove(r),Cn(r)}if(this.invalidate(),!e){(i=(n=this.callbacks).onLoadStats)==null||i.call(n,{meshes:0,triangles:0});return}new iu().load(e,r=>{var d,h;if(this.isDestroyed){Cn(r.scene);return}const a=r.scene;let o=0,l=0;a.traverse(u=>{const f=u;if(!f.isMesh)return;o+=1,f.castShadow=!0,f.receiveShadow=!0;const g=f.geometry;g&&(g.index?l+=Math.round(g.index.count/3):g.attributes.position&&(l+=Math.round(g.attributes.position.count/3)))});const c=new Jn().setFromObject(a);if(!c.isEmpty()){const u=new O;c.getCenter(u),a.position.set(-u.x,-c.min.y,-u.z)}this.glbGroup.add(a),this.invalidate(),(h=(d=this.callbacks).onLoadStats)==null||h.call(d,{meshes:o,triangles:l})},void 0,()=>{var r,a;this.isDestroyed||(a=(r=this.callbacks).onLoadStats)==null||a.call(r,{meshes:0,triangles:0})})}setSelection(e){this.selection=e,this.syncTransformAttachment()}setViewMode(e,t){if(!this.webglError){if(this.viewMode=e,this.activeCameraId=t==null?void 0:t.id,this.camerasGroup.visible=e==="director",this.prevViewMode==="director"&&e==="camera"?this.directorPose=this.getPose():this.prevViewMode==="camera"&&e==="director"&&this.setPose(this.directorPose,!0,320),this.prevViewMode=e,e==="camera"&&t){const n=t.focalLengthMm!==void 0?wn(t.focalLengthMm):t.fov??45,i=this.getPose();Math.abs(i.position[0]-t.position[0])<.01&&Math.abs(i.position[1]-t.position[1])<.01&&Math.abs(i.position[2]-t.position[2])<.01&&Math.abs(i.target[0]-t.target[0])<.01&&Math.abs(i.target[1]-t.target[1])<.01&&Math.abs(i.target[2]-t.target[2])<.01&&Math.abs(i.fov-n)<.2||this.setPose({position:t.position,target:t.target,fov:n},!0,260)}this.syncTransformAttachment(),this.invalidate()}}focusCamera(e,t=!0){if(this.webglError||(this.activeCameraId=e.id,this.viewMode!=="camera"))return;const n=e.focalLengthMm!==void 0?wn(e.focalLengthMm):e.fov??45;this.setPose({position:e.position,target:e.target,fov:n},t,260)}setTransformMode(e){this.transformMode=e,!this.webglError&&(this.transform.setMode(e),this.syncTransformAttachment())}syncActors(e,t,n){var r;if(this.webglError||!this.scene)return;this.selection=t,this.viewMode=n;const i=new Set(e.map(a=>a.id));for(const[a,o]of this.actorRigs.entries())i.has(a)||(this.transform.object===o.root&&this.transform.detach(),this.actorsGroup.remove(o.root),Cn(o.root),this.actorRigs.delete(a));for(const a of e){const o=(t==null?void 0:t.kind)==="actor"&&t.id===a.id;let l=this.actorRigs.get(a.id);!l||l.labelText!==(a.label||"Actor")||l.accentColor!==(a.color||"#22d3ee")?(l&&(this.transform.object===l.root&&this.transform.detach(),this.actorsGroup.remove(l.root),Cn(l.root)),l=PM(a,{selected:o,showLabel:n==="director"}),this.actorsGroup.add(l.root),this.actorRigs.set(a.id,l)):(this.isTcDragging&&((r=this.selection)==null?void 0:r.kind)==="actor"&&this.selection.id===a.id?(l.ringMat.opacity=o?.92:.44,l.selectionRing.scale.setScalar(o?1.12:1),l.labelSprite.visible=n==="director"):Oc(l,a,{selected:o,showLabel:n==="director"}),Uc(l,a.posePreset,a.poseJoints))}this.syncTransformAttachment(),this.invalidate()}applySampledActors(e){if(!this.webglError)for(const t of e){const n=this.actorRigs.get(t.id);n&&(Oc(n,t,{selected:!1,showLabel:!1}),Uc(n,t.posePreset,t.poseJoints))}}syncProps(e,t){var i;if(this.webglError||!this.scene)return;this.selection=t;const n=new Set(e.map(r=>r.id));for(const[r,a]of this.propObjects.entries())n.has(r)||(this.transform.object===a.obj&&this.transform.detach(),this.propsGroup.remove(a.obj),Cn(a.obj),this.propObjects.delete(r));for(const r of e){const a=`${r.kind}|${r.color}|${r.glbPath??""}`,o=this.propObjects.get(r.id);if(!o||o.sig!==a)if(o&&(this.transform.object===o.obj&&this.transform.detach(),this.propsGroup.remove(o.obj),Cn(o.obj)),r.kind==="glb"&&r.glbPath){const l=new jt;l.userData={entityKind:"prop",entityId:r.id},l.position.set(...r.position),l.rotation.set(...r.rotation),l.scale.set(...r.scale),l.visible=r.visible!==!1,this.propsGroup.add(l),this.propObjects.set(r.id,{sig:a,obj:l});const c=Ho(r.glbPath);c&&(r.glbPath.toLowerCase().endsWith(".obj")?new Cy().load(c,u=>{var f;if(this.isDestroyed||((f=this.propObjects.get(r.id))==null?void 0:f.obj)!==l){Cn(u);return}uu(u),u.traverse(g=>{g.userData={entityKind:"prop",entityId:r.id}}),l.add(u),this.invalidate()},void 0,()=>{}):new iu().load(c,u=>{var g;if(this.isDestroyed||((g=this.propObjects.get(r.id))==null?void 0:g.obj)!==l){Cn(u.scene);return}const f=uu(u.scene);f.traverse(x=>{x.userData={entityKind:"prop",entityId:r.id}}),l.add(f),this.invalidate()},void 0,()=>{}))}else{const l=uM(r);this.propsGroup.add(l),this.propObjects.set(r.id,{sig:a,obj:l})}else this.isTcDragging&&((i=this.selection)==null?void 0:i.kind)==="prop"&&this.selection.id===r.id||(o.obj.position.set(...r.position),o.obj.rotation.set(...r.rotation),o.obj.scale.set(...r.scale)),o.obj.visible=r.visible!==!1}this.syncTransformAttachment(),this.invalidate()}syncCameras(e,t,n,i){if(this.webglError||!this.scene)return;for(this.selection=n,this.activeCameraId=t,this.viewMode=i;this.camerasGroup.children.length>0;){const a=this.camerasGroup.children[0];this.camerasGroup.remove(a),Cn(a)}this.camerasGroup.visible=i==="director";const r=e.find(a=>a.id===t)??e[0];for(const a of e){const o=a.id===(r==null?void 0:r.id),l=(n==null?void 0:n.kind)==="camera"&&n.id===a.id;this.camerasGroup.add(fM(a,o,l))}this.syncTransformAttachment(),this.invalidate()}syncTransformAttachment(){var n,i;if(this.webglError)return;this.invalidate();const e=this.selection;if(this.viewMode==="camera"||!e){this.transform.detach(),this.transform.enabled=!1,this.transform.getHelper().visible=!1;return}let t;e.kind==="actor"?t=(n=this.actorRigs.get(e.id))==null?void 0:n.root:e.kind==="prop"?t=(i=this.propObjects.get(e.id))==null?void 0:i.obj:e.kind==="camera"&&(t=this.camerasGroup.children.find(r=>{var a;return((a=r.userData)==null?void 0:a.entityId)===e.id})),t&&t.visible?(this.transform.attach(t),this.transform.enabled=!0,this.transform.getHelper().visible=!0):(this.transform.detach(),this.transform.enabled=!1,this.transform.getHelper().visible=!1)}getPose(){return this.webglError?{position:[...Ii.position],target:[...Ii.target],fov:45}:{position:[vn(this.camera.position.x),vn(this.camera.position.y),vn(this.camera.position.z)],target:[vn(this.orbit.target.x),vn(this.orbit.target.y),vn(this.orbit.target.z)],fov:Math.round(this.camera.fov*10)/10}}setPose(e,t=!0,n=360){if(this.webglError)return Promise.resolve();this.cancelAnim();const i=new O(...e.position),r=new O(...e.target),a=typeof e.fov=="number"&&Number.isFinite(e.fov)?$i.clamp(e.fov,12,110):this.camera.fov;return t?new Promise(o=>{this.animStartPos=this.camera.position.clone(),this.animStartLook=this.orbit.target.clone(),this.animTargetPos=i,this.animTargetLook=r,this.animStartFov=this.camera.fov,this.animTargetFov=a,this.animStartTime=performance.now(),this.animDurationMs=Math.max(120,n),this.animResolve=o,this.invalidate()}):(this.camera.position.copy(i),this.orbit.target.copy(r),Math.abs(this.camera.fov-a)>.01&&(this.camera.fov=a,this.camera.updateProjectionMatrix()),this.orbit.update(),this.recording&&this.renderViewport(),this.invalidate(),Promise.resolve())}applyMotionCamera(e){if(this.webglError)return;this.cancelAnim(),this.camera.position.set(...e.position),this.orbit.target.set(...e.target);const t=$i.clamp(e.fov??this.camera.fov,12,110);Math.abs(this.camera.fov-t)>.01&&(this.camera.fov=t,this.camera.updateProjectionMatrix()),this.orbit.update(),this.invalidate()}cancelAnim(){if(this.animStartPos=null,this.animStartLook=null,this.animTargetPos=null,this.animTargetLook=null,this.animResolve){const e=this.animResolve;this.animResolve=null,e()}}resetView(){this.directorPose={...Ii},this.setPose(Ii,!0,360)}snapDirectorAxis(e){if(this.webglError)return;if(e==="reset"){this.directorPose={...Ii},this.setPose(Ii,!0,320);return}const n={position:{x:[6.2,1.3,0],"-x":[-6.2,1.3,0],y:[0,7.2,.15],z:[0,1.3,6.2],"-z":[0,1.3,-6.2]}[e],target:e==="y"?[0,.8,0]:[0,1,0],fov:45};this.directorPose=n,this.setPose(n,!0,300)}focusObject(e){if(this.webglError)return;const t=this.getPose(),n=[t.position[0]-t.target[0],t.position[1]-t.target[1],t.position[2]-t.target[2]],i={position:[vn(e[0]+n[0]),vn(e[1]+n[1]),vn(e[2]+n[2])],target:e,fov:t.fov};this.setPose(i,!0,320)}async captureView(e){if(this.webglError)return null;const t=this.getPose(),n=this.camerasGroup.visible,i=this.transform.getHelper().visible;try{(e==null?void 0:e.hideHelpers)!==!1&&(this.camerasGroup.visible=!1,this.transform.getHelper().visible=!1),e!=null&&e.pose?await this.setPose(e.pose,!1):this.orbit.update();const r=this.renderer.domElement,a=e==null?void 0:e.aspectRatio,o=a&&(e!=null&&e.pose||this.viewMode==="camera")?this.renderGate(a):null;o||this.renderer.render(this.scene,this.camera);let l=null;if(a){const c=$s.find(b=>b.value===a)??$s[0],d=r.width,h=r.height,u=d/Math.max(1,h),f=(o==null?void 0:o.width)??(u>c.ratio?Math.round(h*c.ratio):d),g=(o==null?void 0:o.height)??(u>c.ratio?h:Math.round(d/c.ratio)),x=Math.round((d-f)/2),p=Math.round((h-g)/2),m=document.createElement("canvas"),_=1440;f>=g?(m.width=Math.min(f,_),m.height=Math.round(m.width/c.ratio)):(m.height=Math.min(g,_),m.width=Math.round(m.height*c.ratio));const M=m.getContext("2d");M&&(M.drawImage(r,x,p,f,g,0,0,m.width,m.height),l=await new Promise(b=>m.toBlob(A=>b(A),"image/png",1)))}return l||(l=await new Promise(c=>r.toBlob(d=>c(d),"image/png",1))),l}finally{e!=null&&e.pose&&await this.setPose(t,!1),this.camerasGroup.visible=n,this.transform.getHelper().visible=i,this.invalidate()}}makeRecorderCanvas(e){const t=$s.find(o=>o.value===e)??$s[0],n=document.createElement("canvas");n.width=t.value==="9:16"?1296:1280,n.height=2*Math.round(n.width/t.ratio/2);const i=n.getContext("2d",{alpha:!1});if(!i)return null;const r=this.renderer.domElement;return{output:n,ctx:i,drawFrame:(o,l)=>{i.drawImage(r,(r.width-o)/2,(r.height-l)/2,o,l,0,0,n.width,n.height)}}}async recordCameraMove(e,t,n,i=2800){if(this.webglError||typeof this.renderer.domElement.captureStream!="function"||typeof MediaRecorder>"u")return null;const a=this.makeRecorderCanvas(n);if(!a)return null;const{output:o,drawFrame:l}=a,c=fu(),d=o.captureStream(30),h=this.getPose(),u=this.camerasGroup.visible,f=this.transform.getHelper().visible;try{const g=[],x=c?new MediaRecorder(d,{mimeType:c,videoBitsPerSecond:4e6}):new MediaRecorder(d,{videoBitsPerSecond:4e6});x.ondataavailable=_=>{_.data&&_.data.size>0&&g.push(_.data)};const p=new Promise(_=>{x.onstop=()=>{if(g.length===0){_(null);return}_(new Blob(g,{type:x.mimeType||c||"video/webm"}))},x.onerror=()=>_(null)});this.camerasGroup.visible=!1,this.transform.getHelper().visible=!1,this.recording={aspectRatio:n,drawFrame:l},await this.setPose(e,!1),x.start(100),await new Promise(_=>window.setTimeout(_,120)),this.isDestroyed||await this.setPose(t,!0,i),await new Promise(_=>window.setTimeout(_,180)),x.state!=="inactive"&&x.stop();const m=await p;return m?{blob:m,mimeType:m.type||c||"video/webm"}:null}finally{this.recording=null;for(const g of d.getTracks())g.stop();this.isDestroyed||(this.camerasGroup.visible=u,this.transform.getHelper().visible=f,await this.setPose(h,!1))}}async recordMotion(e,t,n){if(this.webglError||typeof this.renderer.domElement.captureStream!="function"||typeof MediaRecorder>"u")return null;const r=this.makeRecorderCanvas(t);if(!r)return null;const{output:a,drawFrame:o}=r,l=fu(),c=a.captureStream(30),d=this.getPose(),h=this.camerasGroup.visible,u=this.transform.getHelper().visible,f=Math.max(.5,Math.min(60,e));try{const g=[],x=l?new MediaRecorder(c,{mimeType:l,videoBitsPerSecond:4e6}):new MediaRecorder(c,{videoBitsPerSecond:4e6});x.ondataavailable=M=>{M.data&&M.data.size>0&&g.push(M.data)};const p=new Promise(M=>{x.onstop=()=>{if(g.length===0){M(null);return}M(new Blob(g,{type:x.mimeType||l||"video/webm"}))},x.onerror=()=>M(null)});this.camerasGroup.visible=!1,this.transform.getHelper().visible=!1,this.transform.detach(),this.recording={aspectRatio:t,drawFrame:o},this.applyFrameAt(n,0),x.start(100);const m=performance.now();await new Promise(M=>{const b=()=>{if(this.isDestroyed){M();return}const A=(performance.now()-m)/1e3,T=Math.min(f,A);if(this.applyFrameAt(n,T),this.renderViewport(),A>=f){M();return}requestAnimationFrame(b)};requestAnimationFrame(b)}),await new Promise(M=>window.setTimeout(M,120)),x.state!=="inactive"&&x.stop();const _=await p;return _?{blob:_,mimeType:_.type||l||"video/webm"}:null}finally{this.recording=null;for(const g of c.getTracks())g.stop();this.isDestroyed||(this.camerasGroup.visible=h,this.transform.getHelper().visible=u,await this.setPose(d,!1))}}applyFrameAt(e,t){const n=e(t);if(this.applySampledActors(n.actors),n.camera){this.camera.position.set(...n.camera.position),this.orbit.target.set(...n.camera.target);const i=$i.clamp(n.camera.fov??this.camera.fov,12,110);Math.abs(this.camera.fov-i)>.01&&(this.camera.fov=i,this.camera.updateProjectionMatrix()),this.orbit.update()}}destroy(){var e,t,n,i;this.isDestroyed||(this.isDestroyed=!0,this.cancelAnim(),(e=this.frames)==null||e.dispose(),this.frames=null,(t=this.resizeObserver)==null||t.disconnect(),this.resizeObserver=null,(n=this.pointerCleanup)==null||n.call(this),this.pointerCleanup=null,(i=this.eventCleanup)==null||i.call(this),this.eventCleanup=null,!this.webglError&&(this.orbit.removeEventListener("change",this.onOrbitChange),this.transform.removeEventListener("change",this.onTransformChange),this.transform.detach(),this.transform.dispose(),this.orbit.dispose(),this.grid&&Cn(this.grid),this.backdropTexture&&this.backdropTexture.dispose(),Cn(this.glbGroup),Cn(this.propsGroup),Cn(this.actorsGroup),Cn(this.camerasGroup),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement),this.scene=null))}}var Iy=et('<div class="otv-d3d-webgl-error"> </div>'),Dy=et('<div class="otv-d3d-axis-gizmo" data-testid="d3d-axis-gizmo"><div class="otv-d3d-axis-row"><button type="button" class="otv-d3d-axis-btn otv-d3d-axis-x">+X</button> <button type="button" class="otv-d3d-axis-btn otv-d3d-axis-y">+Y</button> <button type="button" class="otv-d3d-axis-btn otv-d3d-axis-z">+Z</button></div> <div class="otv-d3d-axis-row"><button type="button" class="otv-d3d-axis-btn">-X</button> <button type="button" class="otv-d3d-axis-btn">-Z</button> <button type="button" class="otv-d3d-axis-btn"> </button></div></div>'),Ny=et('<div class="otv-d3d-thirds-grid"><span class="otv-d3d-thirds-v1"></span> <span class="otv-d3d-thirds-v2"></span> <span class="otv-d3d-thirds-h1"></span> <span class="otv-d3d-thirds-h2"></span></div>'),Uy=et('<div class="otv-d3d-viewfinder-layer" aria-hidden="true"><div class="otv-d3d-cinema-gate"><!> <div class="otv-d3d-viewfinder-hud"><span class="otv-d3d-rec-dot"></span> <span> </span> <span class="otv-d3d-hud-sep">·</span> <span> </span> <span class="otv-d3d-hud-sep">·</span> <span> </span></div> <div class="otv-d3d-viewfinder-hint"> </div></div></div>'),Oy=et('<div class="otv-d3d-viewport svelte-c6gp1z" data-testid="d3d-viewport"><div class="otv-d3d-canvas-host svelte-c6gp1z"></div> <!> <!></div>');function Fy(s,e){bs(e,!0);let t,n=St(!1),i=St(!1),r=null,a=0,o=!1,l=St(960),c=St(600);pu(()=>{if(r=new Ly(t,{onSelect:k=>e.store.select(k),onGestureStart:()=>e.store.beginGesture(),onGestureEnd:()=>e.store.endGesture(),onActorTransform:(k,te)=>e.store.liveActorTransform(k,te),onPropTransform:(k,te)=>e.store.livePropTransform(k,te),onCameraPose:(k,te)=>e.store.liveCameraPose(k,te)}),r.webglError){dt(n,!0);return}return dt(i,!0),()=>{g(),r==null||r.destroy(),r=null,dt(i,!1)}}),xn(()=>{if(!w(i)||!r)return;const k=e.store.doc;r.setLighting({lightingPreset:k.lightingPreset??"studio",keyLightAngle:k.keyLightAngle??42,ambientIntensity:k.ambientIntensity??1,showGrid:k.showGrid!==!1})}),xn(()=>{!w(i)||!r||r.setBackdrop(Ho(e.store.doc.backdropImagePath))}),xn(()=>{!w(i)||!r||r.setGlb(Ho(e.store.doc.glbPath))}),xn(()=>{!w(i)||!r||e.store.playing||r.syncActors(e.store.doc.actors,e.store.selected,e.store.viewMode)}),xn(()=>{!w(i)||!r||r.syncProps(e.store.doc.props??[],e.store.selected)});const d=Ot(()=>{const k=e.store.activeCamera;return k?`${k.id}|${k.position.join(",")}|${k.target.join(",")}|${k.focalLengthMm??""}|${k.fov??""}`:""});xn(()=>{!w(i)||!r||(w(d),r.setViewMode(e.store.viewMode,e.store.activeCamera))}),xn(()=>{!w(i)||!r||r.syncCameras(e.store.doc.cameras,e.store.doc.activeCameraId,e.store.selected,e.store.viewMode)}),xn(()=>{!w(i)||!r||r.setTransformMode(e.store.transformMode)}),xn(()=>{!w(i)||!r||r.setSelection(e.store.selected)});function h(k){const te=e.store.motion.actorTracks;return e.store.doc.actors.map(be=>{const H=vb(te[be.id],k);return H?{...be,position:[H.position[0],H.position[1],H.position[2]],rotationY:H.rotationY,rotation:[0,H.rotationY,0],uniformScale:H.uniformScale,poseJoints:H.joints}:be})}function u(k){const te=xb(e.store.motion.cameraTrack,k);return te?{position:te.position,target:te.target,fov:te.fov??wn(te.focalLengthMm??35)}:null}function f(){if(!r)return;o=!0;const k=Math.max(.1,e.store.motion.durationSec);let te=e.store.playhead;te>=k-.01&&(te=0);const be=performance.now()-te*1e3,H=()=>{if(!r||!e.store.playing)return;const de=(performance.now()-be)/1e3,xe=Math.min(k,de);e.store.setPlayhead(xe),r.applySampledActors(h(xe));const Me=e.store.viewMode==="camera"?u(xe):null;if(Me?r.applyMotionCamera(Me):r.invalidate(),de>=k){e.store.setPlaying(!1);return}a=requestAnimationFrame(H)};a=requestAnimationFrame(H)}function g(){if(a&&(cancelAnimationFrame(a),a=0),!!o&&(o=!1,!!r)){if(r.syncActors(e.store.doc.actors,e.store.selected,e.store.viewMode),e.store.viewMode==="camera"){const k=e.store.activeCamera;k&&r.focusCamera(k,!1)}r.invalidate()}}xn(()=>{if(!(!w(i)||!r))return e.store.playing?Po(()=>f()):Po(()=>g()),()=>Po(()=>g())});const x=Ot(()=>{var k;return Cf(Math.max(w(l),1),Math.max(w(c),1),((k=e.store.activeCamera)==null?void 0:k.aspectRatio)??"16:9")}),p=Ot(()=>fd(e.store.activeCamera));function m(){return(r==null?void 0:r.getPose())??{position:[-3.8,3.2,6.2],target:[0,.9,0],fov:45}}function _(k){return(r==null?void 0:r.captureView(k))??Promise.resolve(null)}function M(k,te,be,H){return(r==null?void 0:r.recordCameraMove(k,te,be,H))??Promise.resolve(null)}function b(k,te,be){return(r==null?void 0:r.recordMotion(k,te,be))??Promise.resolve(null)}function A(k,te=!0){return(r==null?void 0:r.setPose(k,te,320))??Promise.resolve()}function T(){r==null||r.resetView()}function v(k){r==null||r.snapDirectorAxis(k)}function S(k){r==null||r.focusObject(k)}function N(){const k=e.store.activeCamera;k&&(r==null||r.focusCamera(k,!0))}function L(k){if(r){if(k==null){if(r.syncActors(e.store.doc.actors,e.store.selected,e.store.viewMode),e.store.viewMode==="camera"){const te=e.store.activeCamera;te&&r.focusCamera(te,!1)}r.invalidate();return}if(r.applySampledActors(h(k)),e.store.viewMode==="camera"){const te=u(k);te&&r.applyMotionCamera(te)}r.invalidate()}}function F(k){return h(k)}function X(k){return u(k)}var J={getPose:m,captureView:_,recordCameraMove:M,recordMotion:b,setPose:A,resetView:T,snapDirectorAxis:v,focusObject:S,focusActiveCamera:N,previewAt:L,sampleActorsAt:F,sampleCameraAt:X},P=Oy(),z=I(P);Lo(z,k=>t=k,()=>t);var K=Y(z,2);{var V=k=>{var te=Iy(),be=I(te,!0);C(te),Ye(H=>ie(be,H),[()=>q("stage.webglError")]),Be(k,te)};zt(K,k=>{w(n)&&k(V)})}var ce=Y(K,2);{var G=k=>{var te=Dy(),be=I(te),H=I(be),de=Y(H,2),xe=Y(de,2);C(be);var Me=Y(be,2),he=I(Me),Se=Y(he,2),He=Y(Se,2),we=I(He,!0);C(He),C(Me),C(te),Ye((Fe,Te,Ne,Xe,Ze,Ie,Ee)=>{ct(H,"title",Fe),ct(de,"title",Te),ct(xe,"title",Ne),ct(he,"title",Xe),ct(Se,"title",Ze),ct(He,"title",Ie),ie(we,Ee)},[()=>q("stage.snapXPlus"),()=>q("stage.snapTop"),()=>q("stage.snapZPlus"),()=>q("stage.snapXMinus"),()=>q("stage.snapZMinus"),()=>q("stage.resetDirectorView"),()=>q("stage.reset")]),Ae("click",H,()=>v("x")),Ae("click",de,()=>v("y")),Ae("click",xe,()=>v("z")),Ae("click",he,()=>v("-x")),Ae("click",Se,()=>v("-z")),Ae("click",He,()=>v("reset")),Be(k,te)},re=k=>{var te=Uy(),be=I(te),H=I(be);{var de=Xe=>{var Ze=Ny();Be(Xe,Ze)};zt(H,Xe=>{e.store.doc.showThirds!==!1&&Xe(de)})}var xe=Y(H,2),Me=Y(I(xe),2),he=I(Me,!0);C(Me);var Se=Y(Me,4),He=I(Se);C(Se);var we=Y(Se,4),Fe=I(we,!0);C(we),C(xe);var Te=Y(xe,2),Ne=I(Te,!0);C(Te),C(be),C(te),Ye(Xe=>{var Ze,Ie;Of(be,`width:${w(x).width}px;height:${w(x).height}px`),ie(he,((Ze=e.store.activeCamera)==null?void 0:Ze.label)??"Cam 1"),ie(He,`${w(p)??""}mm`),ie(Fe,((Ie=e.store.activeCamera)==null?void 0:Ie.aspectRatio)??"16:9"),ie(Ne,Xe)},[()=>q("stage.viewfinderHint")]),Be(k,te)};zt(ce,k=>{e.store.viewMode==="director"?k(G):k(re,-1)})}return C(P),yd(z,"clientWidth",k=>dt(l,k)),yd(z,"clientHeight",k=>dt(c,k)),Be(s,P),ys(J)}Ms(["click"]);var ky=et('<a class="otv-d3d-btn xs" data-testid="d3d-back-canvas"> </a>'),By=et('<span class="otv-d3d-pill"> </span>'),zy=et("<option> </option>"),Gy=et('<select class="otv-d3d-select" data-testid="d3d-camera-select"></select>'),Hy=et('<button type="button"><span class="otv-d3d-rail-icon"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path></path></svg></span> <span class="otv-d3d-rail-label"> </span></button>'),Vy=et('<aside class="otv-d3d-left-drawer"><!></aside>'),Wy=et('<div class="dd-loading svelte-q96v2k" data-testid="d3d-loading"> </div>'),Xy=et('<div class="otv-d3d-shell" data-testid="director-desk"><header class="otv-d3d-header"><div class="otv-d3d-header-left"><!> <div class="otv-d3d-title-wrap"><span class="otv-d3d-brand-dot"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M2 3h12v4H2zM4 12h8M5 7v5M11 7v5"></path></svg></span> <span class="otv-d3d-title"> </span> <!></div> <div class="otv-d3d-divider-v"></div> <button type="button" class="otv-d3d-icon-btn"><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="1.5" y="2.5" width="13" height="11" rx="1.5"></rect><path d="M6 2.5v11"></path></svg></button> <button type="button" class="otv-d3d-icon-btn" data-testid="d3d-undo">↶</button> <button type="button" class="otv-d3d-icon-btn" data-testid="d3d-redo">↷</button> <span class="otv-d3d-muted-note" data-testid="d3d-save-status"> </span></div> <div class="otv-d3d-header-center"><div class="otv-d3d-segmented" role="tablist"><button type="button" data-testid="d3d-mode-director"> </button> <button type="button" data-testid="d3d-mode-camera"> </button></div> <!></div> <div class="otv-d3d-header-right"><button type="button" class="otv-d3d-btn" data-testid="d3d-sync-cams"> </button> <button type="button" class="otv-d3d-btn" data-testid="d3d-record-ab"> </button> <button type="button" class="otv-d3d-btn primary" data-testid="d3d-capture"> </button></div></header> <div class="otv-d3d-body"><nav class="otv-d3d-rail"></nav> <!> <main class="otv-d3d-center"><!> <!> <div class="otv-d3d-bottom-dock"><div class="otv-d3d-float-pill"><button type="button" title="W" data-testid="d3d-tool-move"> </button> <button type="button" title="E" data-testid="d3d-tool-rotate"> </button> <button type="button" title="R" data-testid="d3d-tool-scale"> </button> <span class="otv-d3d-divider-v"></span> <button type="button" data-testid="d3d-toggle-grid"> </button> <button type="button" data-testid="d3d-toggle-thirds"> </button></div> <form class="otv-d3d-prompt-bar"><span class="otv-d3d-prompt-icon" aria-hidden="true">✦</span> <input class="otv-d3d-prompt-input" data-testid="d3d-prompt-input"/> <button type="submit" class="otv-d3d-btn primary xs" data-testid="d3d-build-btn"> </button> <button type="button" class="otv-d3d-btn xs" data-testid="d3d-ask-btn"> </button></form></div></main> <aside class="otv-d3d-inspector"><!></aside></div> <input class="otv-d3d-hidden-input" type="file" accept=".glb,.gltf,.obj"/> <input class="otv-d3d-hidden-input" type="file" accept="image/*"/> <!></div>');function Yy(s,e){bs(e,!0);let t=gs(e,"store",7),n=gs(e,"initialAction",3,null),i=gs(e,"backHref",3,null),r=!1;xn(()=>{if(r||!n()||!t().loaded||!w(a))return;r=!0;const ge=n();setTimeout(()=>{ge==="sync"?v():ge==="record"&&S()},400)});let a=St(null),o=St(!0),l=St("scene"),c=St(""),d=St(void 0),h=St(void 0),u=St(null),f=!1,g=-1;const x=Ot(()=>t().captureBusy||t().syncing||t().recording),p=[{id:"scene",glyph:"M2 4h12M2 8h12M2 12h12",key:"stage.tab.scene"},{id:"actors",glyph:"M8 3a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM3 13c0-3 2.2-4 5-4s5 1 5 4",key:"stage.tab.actors"},{id:"cameras",glyph:"M2 5h8a1 1 0 011 1v4a1 1 0 01-1 1H2a1 1 0 01-1-1V6a1 1 0 011-1zM11 8l3-2v4l-3-2z",key:"stage.tab.cameras"},{id:"props",glyph:"M8 2l5 3v6l-5 3-5-3V5zM3 5l5 3 5-3M8 8v6",key:"stage.tab.props"},{id:"lighting",glyph:"M8 5a3 3 0 100 6 3 3 0 000-6zM8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.5 1.5M11.5 11.5L13 13M13 3l-1.5 1.5M4.5 11.5L3 13",key:"stage.tab.lighting"},{id:"motion",glyph:"M8 2l4.5 5.5L8 13l-4.5-5.5z",key:"stage.tab.motion"},{id:"snaps",glyph:"M2 3h12v10H2zM5 10l2.5-2.5L10 10l1.5-1.5L13 10M5.5 6a1 1 0 100 .01",key:"stage.tab.snaps"}];function m(ge){return ge==="actors"?t().doc.actors.length:ge==="cameras"?t().doc.cameras.length:ge==="props"?(t().doc.props??[]).length:ge==="snaps"?t().captures.length:null}function _(ge){return{position:[...ge.position],target:[...ge.target],fov:MM(ge)}}function M(ge){w(o)&&w(l)===ge?dt(o,!1):(dt(l,ge,!0),dt(o,!0))}xn(()=>{const ge=t().compositionId;ge!=null&&ge!==g&&(g=ge,dt(c,Po(()=>t().doc.scenePrompt??""),!0))}),xn(()=>{if(!t().loaded||t().compositionId==null)return;const ge=setInterval(()=>{b()},1300);return()=>clearInterval(ge)});async function b(){if(!(f||w(x))){f=!0;try{const ge=await t().pollCaptureRequest();ge&&await A(ge)}catch{}finally{f=!1}}}async function A(ge){var bt;const Ge=ge.kind==="video"?"video":"image",ft=typeof ge.cameraId=="string"?ge.cameraId:(bt=t().activeCamera)==null?void 0:bt.id,at=t().doc.cameras.find(Gt=>Gt.id===ft)??t().activeCamera;at&&(Ge==="video"?await S(at.id):await T(at))}async function T(ge,Ge=!0){const ft=w(a);if(!(!ft||t().captureBusy)){t().captureBusy=!0;try{const at=await ft.captureView({pose:_(ge),aspectRatio:ge.aspectRatio??"16:9",hideHelpers:!0});if(!at){It.error(q("stage.captureFailed"));return}const bt=await bo(at),Gt=await t().addCaptureFromDataUrl(bt,ge.label,{cameraId:ge.id});if(!(Gt!=null&&Gt.file_path)){It.error(q("stage.captureSaveFailed"));return}if(Ge&&t().canvasId!=null&&t().compositionId!=null){const mn=await yo(t().canvasId,t().compositionId);if(mn!=null){const tn=await So(t().canvasId,mn,{kind:"image",title:`${ge.label} · ${t().title}`,artifactPath:Gt.file_path,dstRole:"image"});tn!=null&&t().updateCamera(ge.id,{linkedNodeId:tn})}}It.success(q("stage.captureSaved"))}finally{t().captureBusy=!1}}}async function v(){const ge=w(a);if(!ge||t().syncing||t().recording)return;t().syncing=!0;let Ge=0;try{const ft=t().canvasId,at=ft!=null&&t().compositionId!=null?await yo(ft,t().compositionId):null;for(const bt of t().doc.cameras){const Gt=await ge.captureView({pose:_(bt),aspectRatio:bt.aspectRatio??"16:9",hideHelpers:!0});if(!Gt)continue;const mn=await bo(Gt),tn=await t().addCaptureFromDataUrl(mn,bt.label,{cameraId:bt.id});if(tn!=null&&tn.file_path){if(Ge+=1,ft!=null){const E=await So(ft,at,{kind:"image",title:`${bt.label} · ${t().title}`,artifactPath:tn.file_path,dstRole:"image"});E!=null&&t().updateCamera(bt.id,{linkedNodeId:E})}await new Promise(E=>setTimeout(E,60))}}It.success(q("stage.syncedCams",{n:Ge}))}finally{t().syncing=!1}}async function S(ge){var bt;const Ge=w(a);if(!Ge||t().recording)return;const ft=t().startCamera,at=t().doc.cameras.length>=2?t().endCamera:ft;if(!(!ft||!at)){t().recording=!0;try{const Gt=((bt=t().activeCamera)==null?void 0:bt.aspectRatio)??"16:9",mn=await Ge.recordCameraMove(_(ft),_(at),Gt,2800);if(!mn){It.error(q("stage.recordFailed"));return}const tn=await bo(mn.blob),E=q("stage.abRecordingLabel",{from:ft.label,to:at.label}),B=await t().addCaptureFromDataUrl(tn,E,{cameraId:ge??ft.id});if(!(B!=null&&B.file_path)){It.error(q("stage.captureSaveFailed"));return}if(t().canvasId!=null&&t().compositionId!=null){const ae=await yo(t().canvasId,t().compositionId);await So(t().canvasId,ae,{kind:"video",title:E,artifactPath:B.file_path,dstRole:"video"})}It.success(q("stage.abRecorded"))}finally{t().recording=!1}}}async function N(){var Ge,ft;const ge=w(a);if(!(!ge||t().recording)){t().recording=!0;try{const at=((Ge=t().activeCamera)==null?void 0:Ge.aspectRatio)??"16:9",bt=t().motion.durationSec,Gt=await ge.recordMotion(bt,at,B=>({actors:ge.sampleActorsAt(B),camera:ge.sampleCameraAt(B)}));if(!Gt){It.error(q("stage.recordFailed"));return}const mn=await bo(Gt.blob),tn=q("stage.motionRecordingLabel",{n:bt.toFixed(1)}),E=await t().addCaptureFromDataUrl(mn,tn,{cameraId:(ft=t().activeCamera)==null?void 0:ft.id});if(!(E!=null&&E.file_path)){It.error(q("stage.captureSaveFailed"));return}if(t().canvasId!=null&&t().compositionId!=null){const B=await yo(t().canvasId,t().compositionId);await So(t().canvasId,B,{kind:"video",title:tn,artifactPath:E.file_path,dstRole:"video"})}It.success(q("stage.abRecorded"))}finally{t().recording=!1}}}function L(){var Ge;const ge=(Ge=w(a))==null?void 0:Ge.getPose();ge&&t().addCameraFromView(ge)}function F(ge){var ft;const Ge=(ft=w(a))==null?void 0:ft.getPose();Ge&&(t().overwriteCameraWithView(ge,Ge),It.success(q("stage.cameraOverwritten")))}async function X(){const ge=w(a),Ge=t().startCamera,ft=t().endCamera;!ge||!Ge||!ft||t().recording||(t().viewMode="camera",await ge.setPose(_(Ge),!1),await new Promise(at=>requestAnimationFrame(()=>requestAnimationFrame(()=>at()))),await ge.setPose(_(ft),!0))}function J(){const ge=w(c).trim();ge&&(t().buildFromPrompt(ge),It.success(q("stage.builtFromPrompt")))}function P(){const ge=w(c).trim();ge&&(e.onask?e.onask(ge):It.info(q("stage.askUnavailable")))}async function z(ge){var bt;const Ge=ge.currentTarget,ft=(bt=Ge.files)==null?void 0:bt[0];if(Ge.value="",!ft)return;const at=await t().uploadFileToAssets(ft);at&&(t().setEnvironment({glbPath:at}),It.success(q("stage.modelUploaded")))}async function K(ge){var bt;const Ge=ge.currentTarget,ft=(bt=Ge.files)==null?void 0:bt[0];if(Ge.value="",!ft)return;const at=await t().uploadFileToAssets(ft);at&&(t().setEnvironment({backdropImagePath:at}),It.success(q("stage.backdropUploaded")))}async function V(ge){try{await t().recordGate(ge),It.success(q("stage.gateRecorded"))}catch(Ge){It.error(Ge instanceof Error?Ge.message:q("stage.gateRecorded"))}}function ce(ge){ge.file_path&&dt(u,{src:`/api/file?path=${encodeURIComponent(ge.file_path)}`,kind:ge.kind,caption:ge.label??""},!0)}async function G(ge){await t().deleteCapture(ge.id)}xn(()=>{const ge=Ge=>{const ft=Ge.target,at=ft&&(ft.tagName==="INPUT"||ft.tagName==="TEXTAREA"||ft.tagName==="SELECT"||ft.isContentEditable);if((Ge.metaKey||Ge.ctrlKey)&&Ge.key.toLowerCase()==="z"){if(at)return;Ge.preventDefault(),Ge.shiftKey?t().redo():t().undo();return}if(at)return;const bt=Ge.key.toLowerCase();bt==="w"?t().transformMode="translate":bt==="e"?t().transformMode="rotate":bt==="r"&&(t().transformMode="scale")};return window.addEventListener("keydown",ge),()=>window.removeEventListener("keydown",ge)});var re=Xy(),k=I(re),te=I(k),be=I(te);{var H=ge=>{var Ge=ky(),ft=I(Ge);C(Ge),Ye(at=>{ct(Ge,"href",i()),ie(ft,`← ${at??""}`)},[()=>q("stage.backToCanvas")]),Be(ge,Ge)};zt(be,ge=>{i()&&ge(H)})}var de=Y(be,2),xe=Y(I(de),2),Me=I(xe,!0);C(xe);var he=Y(xe,2);{var Se=ge=>{var Ge=By(),ft=I(Ge,!0);C(Ge),Ye(()=>ie(ft,t().title)),Be(ge,Ge)};zt(he,ge=>{t().title&&ge(Se)})}C(de);var He=Y(de,4),we=Y(He,2),Fe=Y(we,2),Te=Y(Fe,2),Ne=I(Te,!0);C(Te),C(te);var Xe=Y(te,2),Ze=I(Xe),Ie=I(Ze);let Ee;var Qe=I(Ie,!0);C(Ie);var st=Y(Ie,2);let je;var ke=I(st,!0);C(st),C(Ze);var qe=Y(Ze,2);{var U=ge=>{var Ge=Gy();qt(Ge,21,()=>t().doc.cameras,at=>at.id,(at,bt)=>{var Gt=zy(),mn=I(Gt,!0);C(Gt);var tn={};Ye(()=>{ie(mn,w(bt).label),tn!==(tn=w(bt).id)&&(Gt.value=(Gt.__value=w(bt).id)??"")}),Be(at,Gt)}),C(Ge);var ft;er(Ge),Ye(at=>{ct(Ge,"aria-label",at),ft!==(ft=t().doc.activeCameraId??"")&&(Ge.value=(Ge.__value=t().doc.activeCameraId??"")??"",tr(Ge,t().doc.activeCameraId??""))},[()=>q("stage.activeCamera")]),Ae("change",Ge,at=>{const bt=at.currentTarget.value;t().setActiveCamera(bt),t().select({kind:"camera",id:bt})}),Be(ge,Ge)};zt(qe,ge=>{t().viewMode==="camera"&&ge(U)})}C(Xe);var ht=Y(Xe,2),Ke=I(ht),le=I(Ke,!0);C(Ke);var Q=Y(Ke,2),Le=I(Q,!0);C(Q);var pe=Y(Q,2),me=I(pe,!0);C(pe),C(ht),C(k);var R=Y(k,2),y=I(R);qt(y,21,()=>p,ge=>ge.id,(ge,Ge)=>{const ft=Ot(()=>m(w(Ge).id));var at=Hy();let bt;var Gt=I(at),mn=I(Gt),tn=I(mn);C(mn),C(Gt);var E=Y(Gt,2),B=I(E);C(E),C(at),Ye((ae,j)=>{bt=Zt(at,1,"otv-d3d-rail-btn",null,bt,{active:w(o)&&w(l)===w(Ge).id}),ct(at,"title",ae),ct(at,"data-testid",`d3d-rail-${w(Ge).id}`),ct(tn,"d",w(Ge).glyph),ie(B,`${j??""}${w(ft)!=null&&w(ft)>0?` ${w(ft)}`:""}`)},[()=>q(w(Ge).key),()=>q(w(Ge).key)]),Ae("click",at,()=>M(w(Ge).id)),Be(ge,at)}),C(y);var W=Y(y,2);{var fe=ge=>{var Ge=Vy(),ft=I(Ge);nb(ft,{get store(){return t()},get tab(){return w(l)},onfocus:at=>{var bt;return(bt=w(a))==null?void 0:bt.focusObject(at)},onAddCameraFromView:L,onPreviewAB:()=>void X(),onRecordAB:()=>void S(),onRecordMotion:()=>void N(),onUploadModel:()=>{var at;return(at=w(d))==null?void 0:at.click()},onUploadBackdrop:()=>{var at;return(at=w(h))==null?void 0:at.click()},onOpenCapture:ce,onDeleteCapture:at=>void G(at),onApproveGate:at=>void V(at)}),C(Ge),Be(ge,Ge)};zt(W,ge=>{w(o)&&ge(fe)})}var ne=Y(W,2),_e=I(ne);Lo(Fy(_e,{get store(){return t()}}),ge=>dt(a,ge,!0),()=>w(a));var se=Y(_e,2);{var Z=ge=>{var Ge=Wy(),ft=I(Ge,!0);C(Ge),Ye(at=>ie(ft,at),[()=>q("stage.preparing")]),Be(ge,Ge)};zt(se,ge=>{t().loaded||ge(Z)})}var $=Y(se,2),ye=I($),D=I(ye);let ue;var oe=I(D,!0);C(D);var Ce=Y(D,2);let Pe;var De=I(Ce,!0);C(Ce);var Je=Y(Ce,2);let vt;var Re=I(Je,!0);C(Je);var rt=Y(Je,4);let gt;var ze=I(rt,!0);C(rt);var Dt=Y(rt,2);let an;var li=I(Dt,!0);C(Dt),C(ye);var Es=Y(ye,2),zi=Y(I(Es),2);In(zi);var yr=Y(zi,2),Fa=I(yr,!0);C(yr);var Ts=Y(yr,2),Ei=I(Ts,!0);C(Ts),C(Es),C($),C(ne);var ws=Y(ne,2),ka=I(ws);mb(ka,{get store(){return t()},onoverwriteCamera:F}),C(ws),C(R);var As=Y(R,2);Lo(As,ge=>dt(d,ge),()=>w(d));var Gi=Y(As,2);Lo(Gi,ge=>dt(h,ge),()=>w(h));var Ba=Y(Gi,2);{var za=ge=>{Yf(ge,{get src(){return w(u).src},get kind(){return w(u).kind},get caption(){return w(u).caption},onClose:()=>dt(u,null)})};zt(Ba,ge=>{w(u)&&ge(za)})}C(re),Ye((ge,Ge,ft,at,bt,Gt,mn,tn,E,B,ae,j,ee,Oe,$e,Ue,Ve,ot,_t,Ct,tt,Pt,nn)=>{ie(Me,ge),ct(He,"aria-expanded",w(o)),ct(He,"aria-label",Ge),ct(He,"title",ft),we.disabled=!t().canUndo,ct(we,"title",at),ct(we,"aria-label",bt),Fe.disabled=!t().canRedo,ct(Fe,"title",Gt),ct(Fe,"aria-label",mn),ie(Ne,tn),ct(Ze,"aria-label",E),Ee=Zt(Ie,1,"otv-d3d-seg-btn",null,Ee,{active:t().viewMode==="director"}),ie(Qe,B),je=Zt(st,1,"otv-d3d-seg-btn",null,je,{active:t().viewMode==="camera"}),ie(ke,ae),Ke.disabled=w(x),ie(le,j),Q.disabled=w(x)||t().doc.cameras.length<2,ie(Le,ee),pe.disabled=w(x),ie(me,Oe),ct(y,"aria-label",$e),ue=Zt(D,1,"otv-d3d-tool-pill-btn",null,ue,{active:t().transformMode==="translate"}),ie(oe,Ue),Pe=Zt(Ce,1,"otv-d3d-tool-pill-btn",null,Pe,{active:t().transformMode==="rotate"}),ie(De,Ve),vt=Zt(Je,1,"otv-d3d-tool-pill-btn",null,vt,{active:t().transformMode==="scale"}),ie(Re,ot),gt=Zt(rt,1,"otv-d3d-tool-pill-btn",null,gt,{active:t().doc.showGrid!==!1}),ie(ze,_t),an=Zt(Dt,1,"otv-d3d-tool-pill-btn",null,an,{active:t().doc.showThirds!==!1}),ie(li,Ct),ct(zi,"placeholder",tt),ie(Fa,Pt),ie(Ei,nn)},[()=>q("stage.title"),()=>q("stage.toggleLeft"),()=>q("stage.toggleLeft"),()=>q("stage.undo"),()=>q("stage.undo"),()=>q("stage.redo"),()=>q("stage.redo"),()=>t().saving?q("stage.saving"):t().lastSavedAt?q("stage.saved"):"",()=>q("stage.viewMode"),()=>q("stage.directorView"),()=>q("stage.cameraView"),()=>t().syncing?q("stage.working"):t().canvasId!=null?q("stage.syncAllCams"):q("stage.captureAllCams"),()=>t().recording?q("stage.recording"):q("stage.recordAB"),()=>t().captureBusy?q("stage.working"):t().canvasId!=null?q("stage.captureToCanvas"):q("stage.capture"),()=>q("stage.tools"),()=>q("stage.tool.move"),()=>q("stage.tool.rotate"),()=>q("stage.tool.scale"),()=>q("stage.grid"),()=>q("stage.thirds"),()=>q("stage.promptPlaceholder"),()=>q("stage.build"),()=>q("stage.askAgent")]),Ae("click",He,()=>dt(o,!w(o))),Ae("click",we,()=>t().undo()),Ae("click",Fe,()=>t().redo()),Ae("click",Ie,()=>t().viewMode="director"),Ae("click",st,()=>t().viewMode="camera"),Ae("click",Ke,()=>void v()),Ae("click",Q,()=>void S()),Ae("click",pe,()=>void T(t().activeCamera)),Ae("click",D,()=>t().transformMode="translate"),Ae("click",Ce,()=>t().transformMode="rotate"),Ae("click",Je,()=>t().transformMode="scale"),Ae("click",rt,()=>t().setShowGrid(t().doc.showGrid===!1)),Ae("click",Dt,()=>t().setShowThirds(t().doc.showThirds===!1)),Df("submit",Es,ge=>{ge.preventDefault(),J()}),_u(zi,()=>w(c),ge=>dt(c,ge)),Ae("click",Ts,P),Ae("change",As,z),Ae("change",Gi,K),Be(s,re),ys()}Ms(["click","change"]);var qy=et('<button type="button"></button>'),Ky=et('<aside class="sidebar collapsed svelte-pwt40x"><button type="button" class="rail-btn svelte-pwt40x"><!></button> <button type="button" class="rail-btn svelte-pwt40x"><!></button> <div class="rail-dots svelte-pwt40x"></div></aside>'),Zy=et('<button type="button" class="collapse-toggle svelte-pwt40x"><!></button>'),jy=et('<p class="muted svelte-pwt40x"> </p>'),Jy=et('<button type="button"><span></span> <span class="title svelte-pwt40x"> </span> <span class="del svelte-pwt40x" role="button" tabindex="-1"><!></span></button>'),Qy=et('<aside class="sidebar svelte-pwt40x"><!> <button type="button" class="new-chat svelte-pwt40x"><!> </button> <!> <!></aside>');function $y(s,e){bs(e,!0);let t=gs(e,"collapsed",3,!1);const n=Ot(()=>e.sessions.filter(l=>l.project_id==null&&l.origin==="scene"));var i=mu(),r=Ln(i);{var a=l=>{var c=Ky(),d=I(c),h=I(d);Er(h,{name:"drag",size:14}),C(d);var u=Y(d,2),f=I(u);Er(f,{name:"plus",size:14}),C(u);var g=Y(u,2);qt(g,21,()=>w(n),x=>x.id,(x,p)=>{var m=qy();let _;Ye(M=>{_=Zt(m,1,"rail-dot svelte-pwt40x",null,_,{active:w(p).id===e.activeId,run:w(p).running||w(p).status==="running"}),ct(m,"title",w(p).title),ct(m,"aria-label",M)},[()=>q("shot.railOpen",{title:w(p).title})]),Ae("click",m,()=>e.onSelect(w(p).id)),Be(x,m)}),C(g),C(c),Ye((x,p,m,_)=>{ct(d,"title",x),ct(d,"aria-label",p),ct(u,"title",m),ct(u,"aria-label",_)},[()=>q("shot.railExpand"),()=>q("shot.railExpand"),()=>q("shot.newScene"),()=>q("shot.newScene")]),Ae("click",d,()=>{var x;return(x=e.onToggleCollapse)==null?void 0:x.call(e)}),Ae("click",u,function(...x){var p;(p=e.onNew)==null||p.apply(this,x)}),Be(l,c)},o=l=>{var c=Qy(),d=I(c);{var h=_=>{var M=Zy(),b=I(M);Er(b,{name:"drag",size:14}),C(M),Ye((A,T)=>{ct(M,"title",A),ct(M,"aria-label",T)},[()=>q("shot.railCollapse"),()=>q("shot.railCollapse")]),Ae("click",M,()=>{var A;return(A=e.onToggleCollapse)==null?void 0:A.call(e)}),Be(_,M)};zt(d,_=>{e.onToggleCollapse&&_(h)})}var u=Y(d,2),f=I(u);Er(f,{name:"plus",size:14});var g=Y(f);C(u);var x=Y(u,2);{var p=_=>{var M=jy(),b=I(M,!0);C(M),Ye(A=>ie(b,A),[()=>q("shot.railNoScenes")]),Be(_,M)};zt(x,_=>{w(n).length===0&&_(p)})}var m=Y(x,2);qt(m,17,()=>w(n),_=>_.id,(_,M)=>{var b=Jy();let A;var T=I(b);let v;var S=Y(T,2),N=I(S,!0);C(S);var L=Y(S,2),F=I(L);Er(F,{name:"trash",size:12}),C(L),C(b),Ye(X=>{A=Zt(b,1,"item svelte-pwt40x",null,A,{active:w(M).id===e.activeId}),v=Zt(T,1,"dot svelte-pwt40x",null,v,{run:w(M).running||w(M).status==="running"}),ie(N,w(M).title),ct(L,"aria-label",X)},[()=>q("shot.railDeleteScene")]),Ae("click",b,()=>e.onSelect(w(M).id)),Ae("click",L,X=>{X.stopPropagation(),e.onDelete(w(M).id)}),Ae("keydown",L,X=>{X.key==="Enter"&&(X.stopPropagation(),e.onDelete(w(M).id))}),Be(_,b)}),C(c),Ye(_=>ie(g,` ${_??""}`),[()=>q("shot.newScene")]),Ae("click",u,function(..._){var M;(M=e.onNew)==null||M.apply(this,_)}),Be(l,c)};zt(r,l=>{t()?l(a):l(o,-1)})}Be(s,i),ys()}Ms(["click","keydown"]);var eS=et('<div class="loading svelte-y1le6"> </div>'),tS=et('<span class="chat-title-vert svelte-y1le6"> </span>'),nS=et('<span class="chat-title svelte-y1le6"> </span> <span class="badge svelte-y1le6"> </span>',1),iS=et("<!> <!>",1),sS=et('<aside><header class="chat-head svelte-y1le6"><!> <button class="chat-toggle svelte-y1le6"> </button></header> <!></aside>'),rS=et('<div class="shell svelte-y1le6"><!> <div class="workspace svelte-y1le6"><!> <main class="center-panel svelte-y1le6"><!></main> <!></div></div>');function TS(s,e){bs(e,!0);const t=()=>Sr(re,"$sessionQuery",o),n=()=>Sr(te,"$sessionsQuery",o),i=()=>Sr(xe,"$skillsQuery",o),r=()=>Sr(he,"$workflowsQuery",o),a=()=>Sr(Fe,"$sendMutation",o),[o,l]=Uf(),c=Ff(),d="calliope.shot.activeSession",h="calliope.shot.railCollapsed",u="calliope.shot.chatCollapsed",f=(()=>{const le=bd.url.searchParams.get("composition"),Q=Number(le??"");return Number.isFinite(Q)&&Q>0?Q:null})(),g=bd.url.searchParams.get("action"),x=g==="sync"||g==="record"?g:null;let p=St(null);xn(()=>Xf({sessionId:w(p)}));let m=St(!1),_=St(!1),M=St(!1),b=St(!1),A=St(null);xn(()=>{dt(M,localStorage.getItem(h)==="1"),dt(b,localStorage.getItem(u)==="1")});function T(){dt(M,!w(M)),localStorage.setItem(h,w(M)?"1":"0")}function v(){dt(b,!w(b)),localStorage.setItem(u,w(b)?"1":"0")}function S(le){return le.project_id==null&&le.origin==="scene"}async function N(){Bn.compositionId!=null&&await Bn.refreshCaptures()}async function L(le,Q,Le){await $n.patchSession(le,{title:Le}),await fetch(`/api/shots/${Q}`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({title:Le})}),Bn.compositionId===Q&&(Bn.title=Le)}async function F(le,{persist:Q=!0}={}){if(!w(_)){dt(_,!0);try{Bn.compositionId!=null&&await Bn.flushSave(),dt(p,le,!0),dt(m,!1),Q&&localStorage.setItem(d,String(le));const Le=await Bn.loadBySession(le);Le&&Le.title==="Untitled composition"&&await L(le,Le.id,`Scene · ${le}`),await N(),dt(m,!0)}catch(Le){It.error(Le instanceof Error?Le.message:q("buildScene.openCompositionFailed")),dt(m,!0)}finally{dt(_,!1)}}}async function X(le,Q){try{dt(m,!1);const Le=await Bn.loadById(le);dt(p,Le.agent_session_id??null,!0),Le.canvas_id!=null&&dt(A,`/canvas/${Le.canvas_id}`),await N(),dt(m,!0),Q&&dt(J,Q,!0)}catch(Le){It.error(Le instanceof Error?Le.message:q("buildScene.openCompositionFailed")),dt(m,!0)}}let J=St(Gr(x));xn(()=>{w(m)||f!=null||(async()=>{try{const le=await $n.listSceneSessions(),Q=Number(localStorage.getItem(d)??""),Le=le.filter(S),pe=Le.find(me=>me.id===Q)??Le[0]??null;if(pe)await F(pe.id,{persist:!1});else{const me=await $n.createSession({origin:"scene"});await F(me.id)}dt(m,!0)}catch(le){It.error(le instanceof Error?le.message:q("buildScene.openCompositionFailed")),dt(m,!0)}})()}),xn(()=>{f==null||w(m)||X(f,x)});async function P(){if(!w(_))try{const le=await $n.createSession({origin:"scene"});dt(A,null),dt(J,null),await F(le.id),await c.invalidateQueries({queryKey:["agent-sessions","scene"]})}catch(le){It.error(le instanceof Error?le.message:q("buildScene.createSceneFailed"))}}async function z(le){if(!w(_))try{const Le=(await zn.listCompositions()).find(R=>R.agent_session_id===le);Le&&await zn.deleteComposition(Le.id),await $n.deleteSession(le),Number(localStorage.getItem(d))===le&&localStorage.removeItem(d);const me=(await $n.listSceneSessions()).find(S);await c.invalidateQueries({queryKey:["agent-sessions","scene"]}),me&&me.id!==w(p)?await F(me.id):me||await P()}catch(Q){It.error(Q instanceof Error?Q.message:q("buildScene.deleteSceneFailed"))}}const K=new Set(["get_stage","list_stage_presets","build_stage_from_prompt","add_actor","update_actor","remove_actor","apply_formation","add_prop","update_prop","remove_prop","add_camera","update_camera","remove_camera","set_active_camera","set_camera_move","set_lighting","set_environment","add_keyframe","update_keyframe","delete_keyframe","move_keyframe_time","set_playback","clear_motion","request_capture","record_build_scene_gate","get_build_scene_gates"]),V=new zf({sessionsKey:()=>["agent-sessions","scene"],activeId:()=>w(p),onToolFinish:le=>{K.has(le)&&Bn.handleShotUpdated({shot_id:Bn.compositionId??void 0,reason:"tool"})}});let ce=St(""),G=St(0);const re=Ha(kf(()=>({queryKey:["agent-session",w(p)],queryFn:()=>$n.getSession(w(p)),enabled:w(p)!=null}))),k=Ot(()=>{var le;return((le=t().data)==null?void 0:le.messages)??[]}),te=Ha({queryKey:["agent-sessions","scene"],queryFn:$n.listSceneSessions}),be=Ot(()=>n().data??[]),H=Ot(()=>w(p)!=null?w(be).find(le=>le.id===w(p))??null:null),de=Ot(()=>{var le,Q;return!!((le=w(H))!=null&&le.running||((Q=w(H))==null?void 0:Q.status)==="running")}),xe=Ha({queryKey:["agent-skills"],queryFn:$n.listSkills}),Me=Ot(()=>i().data??[]),he=Ha({queryKey:["workflows"],queryFn:Vf.list}),Se=Ot(()=>(r().data??[]).filter(le=>le.is_enabled).map(le=>({id:le.id,name:le.name,kind:le.kind,description:le.description,is_enabled:le.is_enabled}))),He=[{labelKey:"buildScene.suggestionTwoPerson",prompt:"Build a rainy cyber street at night with two actors facing each other in a low-angle standoff."},{labelKey:"buildScene.suggestionHeroPose",prompt:"Add an actor in an action pose with a low-angle close-up camera pin."},{labelKey:"buildScene.suggestionBlockout",prompt:"Build a studio interior with a desk, two chairs and two actors sitting across from each other."},{labelKey:"buildScene.suggestionCapture",prompt:"Frame a medium close-up on Cam 2 and capture a reference image."}],we=Ot(()=>He.map(le=>({label:q(le.labelKey),prompt:le.prompt}))),Fe=qf({mutationFn:le=>$n.postMessage(w(p),le),onMutate:()=>{const le=w(be).find(Le=>Le.id===w(p));!!(le!=null&&le.running||(le==null?void 0:le.status)==="running")||V.resetStream()},onSuccess:async()=>{await c.invalidateQueries({queryKey:["agent-session",w(p)]}),await c.invalidateQueries({queryKey:["agent-sessions","scene"]})},onError:le=>{It.error(le instanceof Error?le.message:q("buildScene.sendFailed"))}});async function Te(le){if(w(p)==null){It.error(q("buildScene.stillLoading"));return}a().mutate(le)}function Ne(le,Q,Le){w(de)||w(p)==null||Te({content:le,mentions:[],attachments:[],answer_to:Le})}async function Xe(){if(w(p)!=null)try{await $n.cancel(w(p)),await c.invalidateQueries({queryKey:["agent-sessions","scene"]}),await c.invalidateQueries({queryKey:["agent-session",w(p)]}),It.info(q("buildScene.runCancelled"))}catch(le){It.error(le instanceof Error?le.message:q("buildScene.cancelFailed"))}}function Ze(le){if(w(p)==null){It.info(q("stage.askUnavailable"));return}dt(b,!1),localStorage.setItem(u,"0"),Te({content:le,mentions:[],attachments:[]})}pu(()=>Wf(Q=>{if(Q.type==="events.resync"){c.invalidateQueries({queryKey:["agent-sessions","scene"]}),w(p)!=null&&c.invalidateQueries({queryKey:["agent-session",w(p)]}),N();return}switch(Q.type){case"shot.updated":Bn.handleShotUpdated(Q.data);break;case"shot.capture.saved":{Q.data.shot_id===Bn.compositionId&&N();break}case"agent.session.updated":case"agent.message":case"agent.token":case"agent.thinking":case"agent.tool":case"agent.plan":case"agent.task":V.handleAgentEvent(Q);break}}));var Ie=rS(),Ee=I(Ie);Bf(Ee,{active:"build-scene"});var Qe=Y(Ee,2),st=I(Qe);$y(st,{get sessions(){return w(be)},get activeId(){return w(p)},onSelect:le=>void F(le),onNew:()=>void P(),onDelete:le=>void z(le),get collapsed(){return w(M)},onToggleCollapse:T});var je=Y(st,2),ke=I(je);{var qe=le=>{Yy(le,{get store(){return Bn},onask:Ze,get initialAction(){return w(J)},get backHref(){return w(A)}})},U=le=>{var Q=eS(),Le=I(Q,!0);C(Q),Ye(pe=>ie(Le,pe),[()=>q("buildScene.preparing")]),Be(le,Q)};zt(ke,le=>{w(m)?le(qe):le(U,-1)})}C(je);var ht=Y(je,2);{var Ke=le=>{var Q=sS();let Le;var pe=I(Q),me=I(pe);{var R=se=>{var Z=tS(),$=I(Z,!0);C(Z),Ye(ye=>ie($,ye),[()=>q("buildScene.title")]),Be(se,Z)},y=se=>{var Z=nS(),$=Ln(Z),ye=I($,!0);C($);var D=Y($,2),ue=I(D,!0);C(D),Ye((oe,Ce)=>{ie(ye,oe),ie(ue,Ce)},[()=>{var oe;return((oe=w(H))==null?void 0:oe.title)??q("buildScene.title")},()=>q("buildScene.builderBadge")]),Be(se,Z)};zt(me,se=>{w(b)?se(R):se(y,-1)})}var W=Y(me,2),fe=I(W,!0);C(W),C(pe);var ne=Y(pe,2);{var _e=se=>{var Z=iS(),$=Ln(Z);{let D=Ot(()=>w(p)!=null&&t().isLoading);Gf($,{get messages(){return w(k)},get liveTools(){return V.liveTools},get streaming(){return V.streaming},get streamingReasoning(){return V.streamingReasoning},jobs:[],get running(){return w(de)},get loading(){return w(D)},get suggestions(){return w(we)},onSuggestion:ue=>{dt(ce,ue,!0),Nf(G)},onAnswer:Ne,get sessionId(){return w(p)}})}var ye=Y($,2);Hf(ye,{get running(){return w(de)},get draft(){return w(ce)},get draftNonce(){return w(G)},get workflows(){return w(Se)},get skills(){return w(Me)},onSend:Te,onCancel:Xe}),Be(se,Z)};zt(ne,se=>{w(b)||se(_e)})}C(Q),Ye(se=>{Le=Zt(Q,1,"chat-panel svelte-y1le6",null,Le,{collapsed:w(b)}),ct(W,"title",se),ct(W,"aria-expanded",!w(b)),ie(fe,w(b)?"‹":"›")},[()=>w(b)?q("buildScene.expandChat"):q("buildScene.collapseChat")]),Ae("click",W,v),Be(le,Q)};zt(ht,le=>{w(p)!=null&&le(Ke)})}C(Qe),C(Ie),Be(s,Ie),ys(),l()}Ms(["click"]);export{TS as component};
