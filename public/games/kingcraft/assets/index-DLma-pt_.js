var xg=Object.defineProperty;var bg=(i,e,t)=>e in i?xg(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var I=(i,e,t)=>bg(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lu="185",vg=0,Ph=1,yg=2,ro=1,Mg=2,Gr=3,Li=0,bn=1,Tn=2,Ri=0,Qs=1,Dh=2,Nh=3,kh=4,wg=5,ds=100,Sg=101,Eg=102,Tg=103,Ag=104,Rg=200,Cg=201,Lg=202,Ig=203,Mc=204,wc=205,Pg=206,Dg=207,Ng=208,kg=209,Ug=210,Fg=211,Og=212,Bg=213,zg=214,Sc=0,Ec=1,Tc=2,rr=3,Ac=4,Rc=5,Cc=6,Lc=7,mp=0,Hg=1,Gg=2,oi=0,gp=1,_p=2,xp=3,bp=4,vp=5,yp=6,Mp=7,Uh="attached",Vg="detached",wp=300,bs=301,ar=302,il=303,sl=304,Go=306,Ji=1e3,kn=1001,mo=1002,ut=1003,Sp=1004,Vr=1005,qt=1006,ao=1007,Ei=1008,An=1009,Ep=1010,Tp=1011,Zr=1012,Iu=1013,ui=1014,Un=1015,Ii=1016,Pu=1017,Du=1018,Jr=1020,Ap=35902,Rp=35899,Cp=1021,Lp=1022,Fn=1023,Pi=1026,ms=1027,Nu=1028,ku=1029,vs=1030,Uu=1031,Fu=1033,oo=33776,lo=33777,co=33778,uo=33779,Ic=35840,Pc=35841,Dc=35842,Nc=35843,kc=36196,Uc=37492,Fc=37496,Oc=37488,Bc=37489,go=37490,zc=37491,Hc=37808,Gc=37809,Vc=37810,Wc=37811,Kc=37812,Xc=37813,qc=37814,Yc=37815,$c=37816,Zc=37817,Jc=37818,jc=37819,Qc=37820,eu=37821,tu=36492,nu=36494,iu=36495,su=36283,ru=36284,_o=36285,au=36286,jr=2300,Qr=2301,rl=2302,Fh=2303,Oh=2400,Bh=2401,zh=2402,Wg=2500,Kg=0,Ip=1,ou=2,Xg=3200,lu=0,qg=1,Yi="",Ft="srgb",Ln="srgb-linear",xo="linear",dt="srgb",As=7680,Hh=519,Yg=512,$g=513,Zg=514,Ou=515,Jg=516,jg=517,Bu=518,Qg=519,cu=35044,e0=35048,Gh="300 es",ai=2e3,ea=2001;function t0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function n0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ta(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){const i=ta("canvas");return i.style.display="block",i}const Vh={};function bo(...i){const e="THREE."+i.shift();console.log(e,...i)}function Pp(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pe(...i){i=Pp(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=Pp(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function er(...i){const e=i.join(" ");e in Vh||(Vh[e]=!0,Pe(...i))}function s0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const r0={[Sc]:Ec,[Tc]:Cc,[Ac]:Lc,[rr]:Rc,[Ec]:Sc,[Cc]:Tc,[Lc]:Ac,[Rc]:rr};class Ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wh=1234567;const tr=Math.PI/180,or=180/Math.PI;function qn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function zu(i,e){return(i%e+e)%e}function a0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function o0(i,e,t){return i!==e?(t-i)/(e-i):0}function qr(i,e,t){return(1-t)*i+t*e}function l0(i,e,t,n){return qr(i,e,1-Math.exp(-t*n))}function c0(i,e=1){return e-Math.abs(zu(i,e*2)-e)}function u0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function h0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function d0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function f0(i,e){return i+Math.random()*(e-i)}function p0(i){return i*(.5-Math.random())}function m0(i){i!==void 0&&(Wh=i);let e=Wh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function g0(i){return i*tr}function _0(i){return i*or}function x0(i){return(i&i-1)===0&&i!==0}function b0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function v0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function y0(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*u,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*u,o*c);break;default:Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Kn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const M0={DEG2RAD:tr,RAD2DEG:or,generateUUID:qn,clamp:nt,euclideanModulo:zu,mapLinear:a0,inverseLerp:o0,lerp:qr,damp:l0,pingpong:c0,smoothstep:u0,smootherstep:h0,randInt:d0,randFloat:f0,randFloatSpread:p0,seededRandom:m0,degToRad:g0,radToDeg:_0,isPowerOfTwo:x0,ceilPowerOfTwo:b0,floorPowerOfTwo:v0,setQuaternionFromProperEuler:y0,normalize:ft,denormalize:Kn},xh=class xh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xh.prototype.isVector2=!0;let Ke=xh;class hi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(h!==_||l!==d||c!==p||u!==m){let f=l*d+c*p+u*m+h*_;f<0&&(d=-d,p=-p,m=-m,_=-_,f=-f);let g=1-o;if(f<.9995){const M=Math.acos(f),w=Math.sin(M);g=Math.sin(g*M)/w,o=Math.sin(o*M)/w,l=l*g+d*o,c=c*g+p*o,u=u*g+m*o,h=h*g+_*o}else{l=l*g+d*o,c=c*g+p*o,u=u*g+m*o,h=h*g+_*o;const M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+u*h+l*p-c*d,e[t+1]=l*m+u*d+c*h-o*p,e[t+2]=c*m+u*p+o*d-l*h,e[t+3]=u*m-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h-d*p*m;break;case"YXZ":this._x=d*u*h+c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h+d*p*m;break;case"ZXY":this._x=d*u*h-c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h-d*p*m;break;case"ZYX":this._x=d*u*h-c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h+d*p*m;break;case"YZX":this._x=d*u*h+c*p*m,this._y=c*p*h+d*u*m,this._z=c*u*m-d*p*h,this._w=c*u*h-d*p*m;break;case"XZY":this._x=d*u*h-c*p*m,this._y=c*p*h-d*u*m,this._z=c*u*m+d*p*h,this._w=c*u*h+d*p*m;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>h){const p=2*Math.sqrt(1+n-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){const p=2*Math.sqrt(1+o-n-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const bh=class bh{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return al.copy(this).projectOnVector(e),this.sub(al)}reflect(e){return this.sub(al.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};bh.prototype.isVector3=!0;let F=bh;const al=new F,Kh=new hi,vh=class vh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],m=n[8],_=s[0],f=s[3],g=s[6],M=s[1],w=s[4],v=s[7],S=s[2],E=s[5],L=s[8];return r[0]=a*_+o*M+l*S,r[3]=a*f+o*w+l*E,r[6]=a*g+o*v+l*L,r[1]=c*_+u*M+h*S,r[4]=c*f+u*w+h*E,r[7]=c*g+u*v+h*L,r[2]=d*_+p*M+m*S,r[5]=d*f+p*w+m*E,r[8]=d*g+p*v+m*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,p=c*r-a*l,m=t*h+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ol.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ol.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vh.prototype.isMatrix3=!0;let We=vh;const ol=new We,Xh=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function w0(){const i={enabled:!0,workingColorSpace:Ln,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ln]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}const tt=w0();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Rs;class S0{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Rs===void 0&&(Rs=ta("canvas")),Rs.width=e.width,Rs.height=e.height;const s=Rs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Rs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ta("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ci(t[n]/255)*255):t[n]=Ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let E0=0;class Hu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ll(s[a].image)):r.push(ll(s[a]))}else r=ll(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?S0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let T0=0;const cl=new F;class Yt extends Ms{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=kn,s=kn,r=qt,a=Ei,o=Fn,l=An,c=Yt.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=qn(),this.name="",this.source=new Hu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(cl).x}get height(){return this.source.getSize(cl).y}get depth(){return this.source.getSize(cl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=wp;Yt.DEFAULT_ANISOTROPY=1;const yh=class yh{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],m=l[9],_=l[2],f=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,v=(p+1)/2,S=(g+1)/2,E=(u+d)/4,L=(h+_)/4,b=(m+f)/4;return w>v&&w>S?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=L/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=L/r,s=b/r),this.set(n,s,r,t),this}let M=Math.sqrt((f-m)*(f-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(f-m)/M,this.y=(h-_)/M,this.z=(d-u)/M,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yh.prototype.isVector4=!0;let xt=yh;class A0 extends Ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new Yt(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hu(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class li extends A0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Dp extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class R0 extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ho=class Ho{constructor(e,t,n,s,r,a,o,l,c,u,h,d,p,m,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,d,p,m,_,f)}set(e,t,n,s,r,a,o,l,c,u,h,d,p,m,_,f){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=p,g[7]=m,g[11]=_,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ho().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Cs.setFromMatrixColumn(e,0).length(),r=1/Cs.setFromMatrixColumn(e,1).length(),a=1/Cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=a*u,p=a*h,m=o*u,_=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,m=c*u,_=c*h;t[0]=d+_*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,m=c*u,_=c*h;t[0]=d-_*o,t[4]=-a*h,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*h,m=o*u,_=o*h;t[0]=l*u,t[4]=m*c-p,t[8]=d*c+_,t[1]=l*h,t[5]=_*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=_-d*h,t[8]=m*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*h+m,t[10]=d-_*h}else if(e.order==="XZY"){const d=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+_,t[5]=a*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=o*u,t[10]=_*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C0,e,L0)}lookAt(e,t,n){const s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),zi.crossVectors(n,wn),zi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),zi.crossVectors(n,wn)),zi.normalize(),ga.crossVectors(wn,zi),s[0]=zi.x,s[4]=ga.x,s[8]=wn.x,s[1]=zi.y,s[5]=ga.y,s[9]=wn.y,s[2]=zi.z,s[6]=ga.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],m=n[2],_=n[6],f=n[10],g=n[14],M=n[3],w=n[7],v=n[11],S=n[15],E=s[0],L=s[4],b=s[8],T=s[12],N=s[1],R=s[5],D=s[9],J=s[13],Q=s[2],H=s[6],$=s[10],q=s[14],ie=s[3],ee=s[7],ge=s[11],xe=s[15];return r[0]=a*E+o*N+l*Q+c*ie,r[4]=a*L+o*R+l*H+c*ee,r[8]=a*b+o*D+l*$+c*ge,r[12]=a*T+o*J+l*q+c*xe,r[1]=u*E+h*N+d*Q+p*ie,r[5]=u*L+h*R+d*H+p*ee,r[9]=u*b+h*D+d*$+p*ge,r[13]=u*T+h*J+d*q+p*xe,r[2]=m*E+_*N+f*Q+g*ie,r[6]=m*L+_*R+f*H+g*ee,r[10]=m*b+_*D+f*$+g*ge,r[14]=m*T+_*J+f*q+g*xe,r[3]=M*E+w*N+v*Q+S*ie,r[7]=M*L+w*R+v*H+S*ee,r[11]=M*b+w*D+v*$+S*ge,r[15]=M*T+w*J+v*q+S*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],m=e[3],_=e[7],f=e[11],g=e[15],M=l*p-c*d,w=o*p-c*h,v=o*d-l*h,S=a*p-c*u,E=a*d-l*u,L=a*h-o*u;return t*(_*M-f*w+g*v)-n*(m*M-f*S+g*E)+s*(m*w-_*S+g*L)-r*(m*v-_*E+f*L)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],m=e[12],_=e[13],f=e[14],g=e[15],M=t*o-n*a,w=t*l-s*a,v=t*c-r*a,S=n*l-s*o,E=n*c-r*o,L=s*c-r*l,b=u*_-h*m,T=u*f-d*m,N=u*g-p*m,R=h*f-d*_,D=h*g-p*_,J=d*g-p*f,Q=M*J-w*D+v*R+S*N-E*T+L*b;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/Q;return e[0]=(o*J-l*D+c*R)*H,e[1]=(s*D-n*J-r*R)*H,e[2]=(_*L-f*E+g*S)*H,e[3]=(d*E-h*L-p*S)*H,e[4]=(l*N-a*J-c*T)*H,e[5]=(t*J-s*N+r*T)*H,e[6]=(f*v-m*L-g*w)*H,e[7]=(u*L-d*v+p*w)*H,e[8]=(a*D-o*N+c*b)*H,e[9]=(n*N-t*D-r*b)*H,e[10]=(m*E-_*v+g*M)*H,e[11]=(h*v-u*E-p*M)*H,e[12]=(o*T-a*R-l*b)*H,e[13]=(t*R-n*T+s*b)*H,e[14]=(_*w-m*S-f*M)*H,e[15]=(u*S-h*w+d*M)*H,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,p=r*u,m=r*h,_=a*u,f=a*h,g=o*h,M=l*c,w=l*u,v=l*h,S=n.x,E=n.y,L=n.z;return s[0]=(1-(_+g))*S,s[1]=(p+v)*S,s[2]=(m-w)*S,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(d+g))*E,s[6]=(f+M)*E,s[7]=0,s[8]=(m+w)*L,s[9]=(f-M)*L,s[10]=(1-(d+_))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Cs.set(s[0],s[1],s[2]).length();const o=Cs.set(s[4],s[5],s[6]).length(),l=Cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);const c=1/a,u=1/o,h=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ai,l=!1){const c=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s);let m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===ai)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ea)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ai,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s);let m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===ai)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===ea)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ho.prototype.isMatrix4=!0;let qe=Ho;const Cs=new F,Hn=new qe,C0=new F(0,0,0),L0=new F(1,1,1),zi=new F,ga=new F,wn=new F,Yh=new qe,$h=new hi;class ji{constructor(e=0,t=0,n=0,s=ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $h.setFromEuler(this),this.setFromQuaternion($h,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ji.DEFAULT_ORDER="XYZ";class Np{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let I0=0;const Zh=new F,Ls=new hi,mi=new qe,_a=new F,yr=new F,P0=new F,D0=new hi,Jh=new F(1,0,0),jh=new F(0,1,0),Qh=new F(0,0,1),ed={type:"added"},N0={type:"removed"},Is={type:"childadded",child:null},ul={type:"childremoved",child:null};class yt extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new F,t=new ji,n=new hi,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new We}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Np,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(Jh,e)}rotateY(e){return this.rotateOnAxis(jh,e)}rotateZ(e){return this.rotateOnAxis(Qh,e)}translateOnAxis(e,t){return Zh.copy(e).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Jh,e)}translateY(e){return this.translateOnAxis(jh,e)}translateZ(e){return this.translateOnAxis(Qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(yr,_a,this.up):mi.lookAt(_a,yr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(mi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),Is.child=e,this.dispatchEvent(Is),Is.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N0),ul.child=e,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),Is.child=e,this.dispatchEvent(Is),Is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,P0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,D0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}yt.DEFAULT_UP=new F(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ti extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const k0={type:"move"};class hl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const f=t.getJointPose(_,n),g=this._getHandJoint(c,_);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(k0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ti;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},xa={h:0,s:0,l:0};function dl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=zu(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=dl(a,r,e+1/3),this.g=dl(a,r,e),this.b=dl(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const n=kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return tt.workingToColorSpace(ln.copy(this),e),Math.round(nt(ln.r*255,0,255))*65536+Math.round(nt(ln.g*255,0,255))*256+Math.round(nt(ln.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(ln.copy(this),t);const n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Ft){tt.workingToColorSpace(ln.copy(this),e);const t=ln.r,n=ln.g,s=ln.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(xa);const n=qr(Hi.h,xa.h,t),s=qr(Hi.s,xa.s,t),r=qr(Hi.l,xa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Fe;Fe.NAMES=kp;class Up extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ji,this.environmentIntensity=1,this.environmentRotation=new ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Gn=new F,gi=new F,fl=new F,_i=new F,Ps=new F,Ds=new F,td=new F,pl=new F,ml=new F,gl=new F,_l=new xt,xl=new xt,bl=new xt;class Rn{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),gi.subVectors(n,t),fl.subVectors(e,t);const a=Gn.dot(Gn),o=Gn.dot(gi),l=Gn.dot(fl),c=gi.dot(gi),u=gi.dot(fl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-o*u)*d,m=(a*u-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return _l.setScalar(0),xl.setScalar(0),bl.setScalar(0),_l.fromBufferAttribute(e,t),xl.fromBufferAttribute(e,n),bl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(_l,r.x),a.addScaledVector(xl,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),gi.subVectors(e,t),Gn.cross(gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Gn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Rn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ps.subVectors(s,n),Ds.subVectors(r,n),pl.subVectors(e,n);const l=Ps.dot(pl),c=Ds.dot(pl);if(l<=0&&c<=0)return t.copy(n);ml.subVectors(e,s);const u=Ps.dot(ml),h=Ds.dot(ml);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Ps,a);gl.subVectors(e,r);const p=Ps.dot(gl),m=Ds.dot(gl);if(m>=0&&p<=m)return t.copy(r);const _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Ds,o);const f=u*m-p*h;if(f<=0&&h-u>=0&&p-m>=0)return td.subVectors(r,s),o=(h-u)/(h-u+(p-m)),t.copy(s).addScaledVector(td,o);const g=1/(f+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(Ps,a).addScaledVector(Ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class di{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),va.subVectors(this.max,Mr),Ns.subVectors(e.a,Mr),ks.subVectors(e.b,Mr),Us.subVectors(e.c,Mr),Gi.subVectors(ks,Ns),Vi.subVectors(Us,ks),ns.subVectors(Ns,Us);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-ns.z,ns.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,ns.z,0,-ns.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-ns.y,ns.x,0];return!vl(t,Ns,ks,Us,va)||(t=[1,0,0,0,1,0,0,0,1],!vl(t,Ns,ks,Us,va))?!1:(ya.crossVectors(Gi,Vi),t=[ya.x,ya.y,ya.z],vl(t,Ns,ks,Us,va))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xi=[new F,new F,new F,new F,new F,new F,new F,new F],Vn=new F,ba=new di,Ns=new F,ks=new F,Us=new F,Gi=new F,Vi=new F,ns=new F,Mr=new F,va=new F,ya=new F,is=new F;function vl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);const o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=e.dot(is),c=t.dot(is),u=n.dot(is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Wt=new F,Ma=new Ke;let U0=0;class Dt extends Ms{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:U0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cu&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Fp extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Op extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class On extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const F0=new di,wr=new F,yl=new F;class fi{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):F0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);const t=wr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(yl)),this.expandByPoint(wr.copy(e.center).sub(yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let O0=0;const Pn=new qe,Ml=new yt,Fs=new F,Sn=new di,Sr=new di,jt=new F;class pn extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O0++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(t0(e)?Op:Fp)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Pn.makeRotationFromQuaternion(e),this.applyMatrix4(Pn),this}rotateX(e){return Pn.makeRotationX(e),this.applyMatrix4(Pn),this}rotateY(e){return Pn.makeRotationY(e),this.applyMatrix4(Pn),this}rotateZ(e){return Pn.makeRotationZ(e),this.applyMatrix4(Pn),this}translate(e,t,n){return Pn.makeTranslation(e,t,n),this.applyMatrix4(Pn),this}scale(e,t,n){return Pn.makeScale(e,t,n),this.applyMatrix4(Pn),this}lookAt(e){return Ml.lookAt(e),Ml.updateMatrix(),this.applyMatrix4(Ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new On(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Sr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(Sn.min,Sr.min),Sn.expandByPoint(jt),jt.addVectors(Sn.max,Sr.max),Sn.expandByPoint(jt)):(Sn.expandByPoint(Sr.min),Sn.expandByPoint(Sr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)jt.fromBufferAttribute(o,c),l&&(Fs.fromBufferAttribute(e,c),jt.add(Fs)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Dt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let b=0;b<n.count;b++)o[b]=new F,l[b]=new F;const c=new F,u=new F,h=new F,d=new Ke,p=new Ke,m=new Ke,_=new F,f=new F;function g(b,T,N){c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,N),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,T),m.fromBufferAttribute(r,N),u.sub(c),h.sub(c),p.sub(d),m.sub(d);const R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-p.y).multiplyScalar(R),f.copy(h).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(R),o[b].add(_),o[T].add(_),o[N].add(_),l[b].add(f),l[T].add(f),l[N].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let b=0,T=M.length;b<T;++b){const N=M[b],R=N.start,D=N.count;for(let J=R,Q=R+D;J<Q;J+=3)g(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const w=new F,v=new F,S=new F,E=new F;function L(b){S.fromBufferAttribute(s,b),E.copy(S);const T=o[b];w.copy(T),w.sub(S.multiplyScalar(S.dot(T))).normalize(),v.crossVectors(E,T);const R=v.dot(l[b])<0?-1:1;a.setXYZW(b,w.x,w.y,w.z,R)}for(let b=0,T=M.length;b<T;++b){const N=M[b],R=N.start,D=N.count;for(let J=R,Q=R+D;J<Q;J+=3)L(e.getX(J+0)),L(e.getX(J+1)),L(e.getX(J+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let p=0,m=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let g=0;g<u;g++)d[m++]=c[p++]}return new Dt(d,u,h)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cu,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new F;class na{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){bo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new na(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let B0=0;class Yn extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=Qs,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=wc,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==Li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Mc&&(n.blendSrc=this.blendSrc),this.blendDst!==wc&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zp extends Yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Os;const Er=new F,Bs=new F,zs=new F,Hs=new Ke,Tr=new Ke,Hp=new qe,wa=new F,Ar=new F,Sa=new F,nd=new Ke,wl=new Ke,id=new Ke;class z0 extends yt{constructor(e=new zp){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new pn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bp(t,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new na(n,3,0,!1)),Os.setAttribute("uv",new na(n,2,3,!1))}this.geometry=Os,this.material=e,this.center=new Ke(.5,.5),this.count=1}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-zs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Ea(wa.set(-.5,-.5,0),zs,a,Bs,s,r),Ea(Ar.set(.5,-.5,0),zs,a,Bs,s,r),Ea(Sa.set(.5,.5,0),zs,a,Bs,s,r),nd.set(0,0),wl.set(1,0),id.set(1,1);let o=e.ray.intersectTriangle(wa,Ar,Sa,!1,Er);if(o===null&&(Ea(Ar.set(-.5,.5,0),zs,a,Bs,s,r),wl.set(0,1),o=e.ray.intersectTriangle(wa,Sa,Ar,!1,Er),o===null))return;const l=e.ray.origin.distanceTo(Er);l<e.near||l>e.far||t.push({distance:l,point:Er.clone(),uv:Rn.getInterpolation(Er,wa,Ar,Sa,nd,wl,id,new Ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ea(i,e,t,n,s,r){Hs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Tr.x=r*Hs.x-s*Hs.y,Tr.y=s*Hs.x+r*Hs.y):Tr.copy(Hs),i.copy(e),i.x+=Tr.x,i.y+=Tr.y,i.applyMatrix4(Hp)}const bi=new F,Sl=new F,Ta=new F,Wi=new F,El=new F,Aa=new F,Tl=new F;class Vo{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sl.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Wi.copy(this.origin).sub(Sl);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ta),o=Wi.dot(this.direction),l=-Wi.dot(Ta),c=Wi.lengthSq(),u=Math.abs(1-a*a);let h,d,p,m;if(u>0)if(h=a*l-o,d=a*o-l,m=r*u,h>=0)if(d>=-m)if(d<=m){const _=1/u;h*=_,d*=_,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sl).addScaledVector(Ta,d),p}intersectSphere(e,t){bi.subVectors(e.center,this.origin);const n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,s,r){El.subVectors(t,e),Aa.subVectors(n,e),Tl.crossVectors(El,Aa);let a=this.direction.dot(Tl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wi.subVectors(this.origin,e);const l=o*this.direction.dot(Aa.crossVectors(Wi,Aa));if(l<0)return null;const c=o*this.direction.dot(El.cross(Wi));if(c<0||l+c>a)return null;const u=-o*Wi.dot(Tl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fn extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.combine=mp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sd=new qe,ss=new Vo,Ra=new fi,rd=new F,Ca=new F,La=new F,Ia=new F,Al=new F,Pa=new F,ad=new F,Da=new F;class Ot extends yt{constructor(e=new pn,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],h=r[l];u!==0&&(Al.fromBufferAttribute(h,e),a?Pa.addScaledVector(Al,u):Pa.addScaledVector(Al.sub(t),u))}t.add(Pa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!(Ra.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Ra,rd)===null||ss.origin.distanceToSquared(rd)>(e.far-e.near)**2))&&(sd.copy(r).invert(),ss.copy(e.ray).applyMatrix4(sd),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const f=d[m],g=a[f.materialIndex],M=Math.max(f.start,p.start),w=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let v=M,S=w;v<S;v+=3){const E=o.getX(v),L=o.getX(v+1),b=o.getX(v+2);s=Na(this,g,e,n,c,u,h,E,L,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=m,g=_;f<g;f+=3){const M=o.getX(f),w=o.getX(f+1),v=o.getX(f+2);s=Na(this,a,e,n,c,u,h,M,w,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const f=d[m],g=a[f.materialIndex],M=Math.max(f.start,p.start),w=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let v=M,S=w;v<S;v+=3){const E=v,L=v+1,b=v+2;s=Na(this,g,e,n,c,u,h,E,L,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=m,g=_;f<g;f+=3){const M=f,w=f+1,v=f+2;s=Na(this,a,e,n,c,u,h,M,w,v),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function H0(i,e,t,n,s,r,a,o){let l;if(e.side===bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Li,o),l===null)return null;Da.copy(o),Da.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Da);return c<t.near||c>t.far?null:{distance:c,point:Da.clone(),object:i}}function Na(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ca),i.getVertexPosition(l,La),i.getVertexPosition(c,Ia);const u=H0(i,e,t,n,Ca,La,Ia,ad);if(u){const h=new F;Rn.getBarycoord(ad,Ca,La,Ia,h),s&&(u.uv=Rn.getInterpolatedAttribute(s,o,l,c,h,new Ke)),r&&(u.uv1=Rn.getInterpolatedAttribute(r,o,l,c,h,new Ke)),a&&(u.normal=Rn.getInterpolatedAttribute(a,o,l,c,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};Rn.getNormal(Ca,La,Ia,d.normal),u.face=d,u.barycoord=h}return u}const Rr=new xt,od=new xt,ld=new xt,G0=new xt,cd=new qe,ka=new F,Rl=new fi,ud=new qe,Cl=new Vo;class V0 extends Ot{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uh,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingBox.expandByPoint(ka)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ka),this.boundingSphere.expandByPoint(ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rl.copy(this.boundingSphere),Rl.applyMatrix4(s),e.ray.intersectsSphere(Rl)!==!1&&(ud.copy(s).invert(),Cl.copy(e.ray).applyMatrix4(ud),!(this.boundingBox!==null&&Cl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Cl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vg?this.bindMatrixInverse.copy(this.bindMatrix).invert():Pe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;od.fromBufferAttribute(s.attributes.skinIndex,e),ld.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Rr.copy(t),t.set(0,0,0,0)):(Rr.set(...t,1),t.set(0,0,0)),Rr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=ld.getComponent(r);if(a!==0){const o=od.getComponent(r);cd.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(G0.copy(Rr).applyMatrix4(cd),a)}}return t.isVector4&&(t.w=Rr.w),t.applyMatrix4(this.bindMatrixInverse)}}class Gp extends yt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Gu extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ut,u=ut,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const hd=new qe,W0=new qe;class Vu{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Pe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:W0;hd.multiplyMatrices(o,t[r]),hd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Vu(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Gu(t,e,e,Fn,Un);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Pe("Skeleton: No bone found with UUID:",r),a=new Gp),this.bones.push(a),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class uu extends Dt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Gs=new qe,dd=new qe,Ua=[],fd=new di,K0=new qe,Cr=new Ot,Lr=new fi;class Vp extends Ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new uu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,K0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),fd.copy(e.boundingBox).applyMatrix4(Gs),this.boundingBox.union(fd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gs),Lr.copy(e.boundingSphere).applyMatrix4(Gs),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),e.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gs),dd.multiplyMatrices(n,Gs),Cr.matrixWorld=dd,Cr.raycast(e,Ua);for(let a=0,o=Ua.length;a<o;a++){const l=Ua[a];l.instanceId=r,l.object=this,t.push(l)}Ua.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new uu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gu(new Float32Array(s*this.count),s,this.count,Nu,Un));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ll=new F,X0=new F,q0=new We;class cs{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ll.subVectors(n,t).cross(X0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Ll),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||q0.getNormalMatrix(e),s=this.coplanarPoint(Ll).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new fi,Y0=new Ke(.5,.5),Fa=new F;class Wu{constructor(e=new cs,t=new cs,n=new cs,s=new cs,r=new cs,a=new cs){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],m=r[8],_=r[9],f=r[10],g=r[11],M=r[12],w=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-a,p-u,g-m,S-M).normalize(),s[1].setComponents(c+a,p+u,g+m,S+M).normalize(),s[2].setComponents(c+o,p+h,g+_,S+w).normalize(),s[3].setComponents(c-o,p-h,g-_,S-w).normalize(),n)s[4].setComponents(l,d,f,v).normalize(),s[5].setComponents(c-l,p-d,g-f,S-v).normalize();else if(s[4].setComponents(c-l,p-d,g-f,S-v).normalize(),t===ai)s[5].setComponents(c+l,p+d,g+f,S+v).normalize();else if(t===ea)s[5].setComponents(l,d,f,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const t=Y0.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Fa.x=s.normal.x>0?e.max.x:e.min.x,Fa.y=s.normal.y>0?e.max.y:e.min.y,Fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ku extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vo=new F,yo=new F,pd=new qe,Ir=new Vo,Oa=new fi,Il=new F,md=new F;class Xu extends yt{constructor(e=new pn,t=new Ku){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vo.fromBufferAttribute(t,s-1),yo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vo.distanceTo(yo);e.setAttribute("lineDistance",new On(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;pd.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(pd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=p,f=m-1;_<f;_+=c){const g=u.getX(_),M=u.getX(_+1),w=Ba(this,e,Ir,l,g,M,_);w&&t.push(w)}if(this.isLineLoop){const _=u.getX(m-1),f=u.getX(p),g=Ba(this,e,Ir,l,_,f,m-1);g&&t.push(g)}}else{const p=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=p,f=m-1;_<f;_+=c){const g=Ba(this,e,Ir,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=Ba(this,e,Ir,l,m-1,p,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ba(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(vo.fromBufferAttribute(o,s),yo.fromBufferAttribute(o,r),t.distanceSqToSegment(vo,yo,Il,md)>n)return;Il.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Il);if(!(c<e.near||c>e.far))return{distance:c,point:md.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const gd=new F,_d=new F;class Wp extends Xu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gd.fromBufferAttribute(t,s),_d.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gd.distanceTo(_d);e.setAttribute("lineDistance",new On(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $0 extends Xu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Kp extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xd=new qe,hu=new Vo,za=new fi,Ha=new F;class Z0 extends yt{constructor(e=new pn,t=new Kp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;xd.copy(s).invert(),hu.copy(e.ray).applyMatrix4(xd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,_=p;m<_;m++){const f=c.getX(m);Ha.fromBufferAttribute(h,f),bd(Ha,f,l,s,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=d,_=p;m<_;m++)Ha.fromBufferAttribute(h,m),bd(Ha,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function bd(i,e,t,n,s,r,a){const o=hu.distanceSqToPoint(i);if(o<t){const l=new F;hu.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Xp extends Yt{constructor(e=[],t=bs,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lr extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cr extends Yt{constructor(e,t,n=ui,s,r,a,o=ut,l=ut,c,u=Pi,h=1){if(u!==Pi&&u!==ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class J0 extends cr{constructor(e,t=ui,n=bs,s,r,a=ut,o=ut,l,c=Pi){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class qp extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ni extends pn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],h=[];let d=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new On(c,3)),this.setAttribute("normal",new On(u,3)),this.setAttribute("uv",new On(h,2));function m(_,f,g,M,w,v,S,E,L,b,T){const N=v/L,R=S/b,D=v/2,J=S/2,Q=E/2,H=L+1,$=b+1;let q=0,ie=0;const ee=new F;for(let ge=0;ge<$;ge++){const xe=ge*R-J;for(let Se=0;Se<H;Se++){const rt=Se*N-D;ee[_]=rt*M,ee[f]=xe*w,ee[g]=Q,c.push(ee.x,ee.y,ee.z),ee[_]=0,ee[f]=0,ee[g]=E>0?1:-1,u.push(ee.x,ee.y,ee.z),h.push(Se/L),h.push(1-ge/b),q+=1}}for(let ge=0;ge<b;ge++)for(let xe=0;xe<L;xe++){const Se=d+xe+H*ge,rt=d+xe+H*(ge+1),gt=d+(xe+1)+H*(ge+1),Qe=d+(xe+1)+H*ge;l.push(Se,rt,Qe),l.push(rt,gt,Qe),ie+=6}o.addGroup(p,ie,T),p+=ie,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ni(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}const Ga=new F,Va=new F,Pl=new F,Wa=new Rn;class j0 extends pn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(tr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:_,b:f,c:g}=Wa;if(_.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Wa.getNormal(Pl),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,h[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let M=0;M<3;M++){const w=(M+1)%3,v=h[M],S=h[w],E=Wa[u[M]],L=Wa[u[w]],b=`${v}_${S}`,T=`${S}_${v}`;T in d&&d[T]?(Pl.dot(d[T].normal)<=r&&(p.push(E.x,E.y,E.z),p.push(L.x,L.y,L.z)),d[T]=null):b in d||(d[b]={index0:c[M],index1:c[w],normal:Pl.clone()})}}for(const m in d)if(d[m]){const{index0:_,index1:f}=d[m];Ga.fromBufferAttribute(o,_),Va.fromBufferAttribute(o,f),p.push(Ga.x,Ga.y,Ga.z),p.push(Va.x,Va.y,Va.z)}this.setAttribute("position",new On(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ws extends pn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,p=[],m=[],_=[],f=[];for(let g=0;g<u;g++){const M=g*d-a;for(let w=0;w<c;w++){const v=w*h-r;m.push(v,-M,0),_.push(0,0,1),f.push(w/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const w=M+c*g,v=M+c*(g+1),S=M+1+c*(g+1),E=M+1+c*g;p.push(w,v,E),p.push(v,S,E)}this.setIndex(p),this.setAttribute("position",new On(m,3)),this.setAttribute("normal",new On(_,3)),this.setAttribute("uv",new On(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.width,e.height,e.widthSegments,e.heightSegments)}}function ur(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(vd(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(vd(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){const e={};for(let t=0;t<i.length;t++){const n=ur(i[t]);for(const s in n)e[s]=n[s]}return e}function vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Q0(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yp(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const e_={clone:ur,merge:dn};var t_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t_,this.fragmentShader=n_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=Q0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Fe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new We().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class i_ extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qu extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class pi extends qu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ke(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class s_ extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class r_ extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ka(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function a_(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function yd(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function o_(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class gr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class l_ extends gr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bh:r=e,o=2*t-n;break;case zh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bh:a=e,l=2*n-t;break;case zh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),_=m*m,f=_*m,g=-d*f+2*d*_-d*m,M=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*m+1,w=(-1-p)*f+(1.5+p)*_+.5*m,v=p*f-p*_;for(let S=0;S!==o;++S)r[S]=g*a[u+S]+M*a[c+S]+w*a[l+S]+v*a[h+S];return r}}class c_ extends gr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}}class u_ extends gr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class h_ extends gr{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){const m=(n-t)/(s-t),_=1-m;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*m;return r}const d=o*2,p=e-1;for(let m=0;m!==o;++m){const _=a[c+m],f=a[l+m],g=p*d+m*2,M=h[g],w=h[g+1],v=e*d+m*2,S=u[v],E=u[v+1];let L=(n-t)/(s-t),b,T,N,R,D;for(let J=0;J<8;J++){b=L*L,T=b*L,N=1-L,R=N*N,D=R*N;const H=D*t+3*R*L*M+3*N*b*S+T*s-n;if(Math.abs(H)<1e-10)break;const $=3*R*(M-t)+6*N*L*(S-M)+3*b*(s-S);if(Math.abs($)<1e-10)break;L=L-H/$,L=Math.max(0,Math.min(1,L))}r[m]=D*_+3*R*L*w+3*N*b*E+T*f}return r}}class $n{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ka(t,this.TimeBufferType),this.values=Ka(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ka(e.times,Array),values:Ka(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new u_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new c_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new l_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new h_(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jr:t=this.InterpolantFactoryMethodDiscrete;break;case Qr:t=this.InterpolantFactoryMethodLinear;break;case rl:t=this.InterpolantFactoryMethodSmooth;break;case Fh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&n0(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,d=h-n,p=h+n;for(let m=0;m!==n;++m){const _=t[h+m];if(_!==t[d+m]||_!==t[p+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Qr;class _r extends $n{constructor(e,t,n){super(e,t,n)}}_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=jr;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;class $p extends $n{constructor(e,t,n,s){super(e,t,n,s)}}$p.prototype.ValueTypeName="color";class ia extends $n{constructor(e,t,n,s){super(e,t,n,s)}}ia.prototype.ValueTypeName="number";class d_ extends gr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)hi.slerpFlat(r,0,a,c-o,a,c,l);return r}}class sa extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new d_(this.times,this.values,this.getValueSize(),e)}}sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;class xr extends $n{constructor(e,t,n){super(e,t,n)}}xr.prototype.ValueTypeName="string";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=jr;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;class Mo extends $n{constructor(e,t,n,s){super(e,t,n,s)}}Mo.prototype.ValueTypeName="vector";class f_{constructor(e="",t=-1,n=[],s=Wg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(m_(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push($n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=a_(l);l=yd(l,1,u),c=yd(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new ia(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function p_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ia;case"vector":case"vector2":case"vector3":case"vector4":return Mo;case"color":return $p;case"quaternion":return sa;case"bool":case"boolean":return _r;case"string":return xr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function m_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=p_(i.type);if(i.times===void 0){const t=[],n=[];o_(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Md(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Md(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Md(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class g_{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const __=new g_;class br{constructor(e){this.manager=e!==void 0?e:__,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}br.DEFAULT_MATERIAL_NAME="__DEFAULT";const vi={};class x_ extends Error{constructor(e,t){super(e),this.response=t}}class Zp extends br{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ai.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(vi[e]!==void 0){vi[e].push({onLoad:t,onProgress:n,onError:s});return}vi[e]=[],vi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Pe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=vi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,m=p!==0;let _=0;const f=new ReadableStream({start(g){M();function M(){h.read().then(({done:w,value:v})=>{if(w)g.close();else{_+=v.byteLength;const S=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:p});for(let E=0,L=u.length;E<L;E++){const b=u[E];b.onProgress&&b.onProgress(S)}g.enqueue(v),M()}},w=>{g.error(w)})}}});return new Response(f)}else throw new x_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{Ai.add(`file:${e}`,c);const u=vi[e];delete vi[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=vi[e];if(u===void 0)throw this.manager.itemError(e),c;delete vi[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Vs=new WeakMap;class b_ extends br{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ai.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Vs.get(a);h===void 0&&(h=[],Vs.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=ta("img");function l(){u(),t&&t(this);const h=Vs.get(this)||[];for(let d=0;d<h.length;d++){const p=h[d];p.onLoad&&p.onLoad(this)}Vs.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Ai.remove(`image:${e}`);const d=Vs.get(this)||[];for(let p=0;p<d.length;p++){const m=d[p];m.onError&&m.onError(h)}Vs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ai.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class v_ extends br{constructor(e){super(e)}load(e,t,n,s){const r=new Yt,a=new b_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Yu extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Dl=new qe,wd=new F,Sd=new F;class $u{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=An,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wu,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(wd),Sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sd),t.updateMatrixWorld(),Dl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dl,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===ea||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Xa=new F,qa=new hi,Qn=new F;class Jp extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xa,qa,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,Qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xa,qa,Qn),Qn.x===1&&Qn.y===1&&Qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xa,qa,Qn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ki=new F,Ed=new Ke,Td=new Ke;class cn extends Jp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,Td),t.subVectors(Td,Ed)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class y_ extends $u{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=or*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class M_ extends Yu{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new y_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class w_ extends $u{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}}class S_ extends Yu{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new w_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Wo extends Jp{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class E_ extends $u{constructor(){super(new Wo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class T_ extends Yu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new E_}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Yr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const Nl=new WeakMap;class A_ extends br{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Pe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Pe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ai.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Nl.has(a)===!0?(s&&s(Nl.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){Ai.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e)}).catch(function(c){s&&s(c),Nl.set(l,c),Ai.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Ws=-90,Ks=1;class R_ extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(Ws,Ks,e,t);s.layers=this.layers,this.add(s);const r=new cn(Ws,Ks,e,t);r.layers=this.layers,this.add(r);const a=new cn(Ws,Ks,e,t);a.layers=this.layers,this.add(a);const o=new cn(Ws,Ks,e,t);o.layers=this.layers,this.add(o);const l=new cn(Ws,Ks,e,t);l.layers=this.layers,this.add(l);const c=new cn(Ws,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class C_ extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Zu="\\[\\]\\.:\\/",L_=new RegExp("["+Zu+"]","g"),Ju="[^"+Zu+"]",I_="[^"+Zu.replace("\\.","")+"]",P_=/((?:WC+[\/:])*)/.source.replace("WC",Ju),D_=/(WCOD+)?/.source.replace("WCOD",I_),N_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ju),k_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ju),U_=new RegExp("^"+P_+D_+N_+k_+"$"),F_=["material","materials","bones","map"];class O_{constructor(e,t,n){const s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pt{constructor(e,t,n){this.path=t,this.parsedPath=n||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new pt.Composite(e,t,n):new pt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(L_,"")}static parseTrackName(e){const t=U_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);F_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=O_;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Mh=class Mh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Mh.prototype.isMatrix2=!0;let Ad=Mh;function Rd(i,e,t,n){const s=B_(n);switch(t){case Cp:return i*e;case Nu:return i*e/s.components*s.byteLength;case ku:return i*e/s.components*s.byteLength;case vs:return i*e*2/s.components*s.byteLength;case Uu:return i*e*2/s.components*s.byteLength;case Lp:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case Fu:return i*e*4/s.components*s.byteLength;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Nc:return Math.max(i,16)*Math.max(e,8)/4;case Ic:case Dc:return Math.max(i,8)*Math.max(e,8)/2;case kc:case Uc:case Oc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:case go:case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case eu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tu:case nu:case iu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case su:case ru:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _o:case au:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B_(i){switch(i){case An:case Ep:return{byteLength:1,components:1};case Zr:case Tp:case Ii:return{byteLength:2,components:1};case Pu:case Du:return{byteLength:2,components:4};case ui:case Iu:case Un:return{byteLength:4,components:1};case Ap:case Rp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lu}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lu);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jp(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function z_(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<h.length;p++){const m=h[d],_=h[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let p=0,m=h.length;p<m;p++){const _=h[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var H_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G_=`#ifdef USE_ALPHAHASH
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
#endif`,V_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q_=`#ifdef USE_AOMAP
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
#endif`,Y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$_=`#ifdef USE_BATCHING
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
#endif`,Z_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ux=`#define PI 3.141592653589793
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
} // validated`,hx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dx=`vec3 transformedNormal = objectNormal;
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
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_x="gl_FragColor = linearToOutputTexel( gl_FragColor );",xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ex=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Px=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,Nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ox=`PhysicalMaterial material;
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
#endif`,Bx=`uniform sampler2D dfgLUT;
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
}`,zx=`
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
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jx=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ib=`#ifdef USE_MORPHTARGETS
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
#endif`,sb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ab=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ob=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ub=`#ifdef USE_NORMALMAP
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
#endif`,hb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,db=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_b=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
#endif`,Tb=`float getShadowMask() {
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
}`,Ab=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rb=`#ifdef USE_SKINNING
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
#endif`,Cb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lb=`#ifdef USE_SKINNING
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
#endif`,Ib=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Db=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kb=`#ifdef USE_TRANSMISSION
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
#endif`,Ub=`#ifdef USE_TRANSMISSION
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
#endif`,Fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gb=`uniform sampler2D t2D;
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
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qb=`#include <common>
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
}`,Yb=`#if DEPTH_PACKING == 3200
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
}`,$b=`#define DISTANCE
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
}`,Zb=`#define DISTANCE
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
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qb=`uniform float scale;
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#include <common>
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#define LAMBERT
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,ov=`#define NORMAL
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
}`,lv=`#define NORMAL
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
}`,cv=`#define PHONG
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
}`,uv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,dv=`#define STANDARD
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
}`,fv=`#define TOON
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
}`,pv=`#define TOON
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
}`,mv=`uniform float size;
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
}`,gv=`uniform vec3 diffuse;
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
}`,_v=`#include <common>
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
}`,xv=`uniform vec3 color;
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
}`,bv=`uniform float rotation;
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
}`,vv=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:H_,alphahash_pars_fragment:G_,alphamap_fragment:V_,alphamap_pars_fragment:W_,alphatest_fragment:K_,alphatest_pars_fragment:X_,aomap_fragment:q_,aomap_pars_fragment:Y_,batching_pars_vertex:$_,batching_vertex:Z_,begin_vertex:J_,beginnormal_vertex:j_,bsdfs:Q_,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ax,color_pars_fragment:ox,color_pars_vertex:lx,color_vertex:cx,common:ux,cube_uv_reflection_fragment:hx,defaultnormal_vertex:dx,displacementmap_pars_vertex:fx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:_x,colorspace_pars_fragment:xx,envmap_fragment:bx,envmap_common_pars_fragment:vx,envmap_pars_fragment:yx,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Dx,envmap_vertex:wx,fog_vertex:Sx,fog_pars_vertex:Ex,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Cx,lights_lambert_fragment:Lx,lights_lambert_pars_fragment:Ix,lights_pars_begin:Px,lights_toon_fragment:Nx,lights_toon_pars_fragment:kx,lights_phong_fragment:Ux,lights_phong_pars_fragment:Fx,lights_physical_fragment:Ox,lights_physical_pars_fragment:Bx,lights_fragment_begin:zx,lights_fragment_maps:Hx,lights_fragment_end:Gx,lightprobes_pars_fragment:Vx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Kx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:qx,map_fragment:Yx,map_pars_fragment:$x,map_particle_fragment:Zx,map_particle_pars_fragment:Jx,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Qx,morphinstance_vertex:eb,morphcolor_vertex:tb,morphnormal_vertex:nb,morphtarget_pars_vertex:ib,morphtarget_vertex:sb,normal_fragment_begin:rb,normal_fragment_maps:ab,normal_pars_fragment:ob,normal_pars_vertex:lb,normal_vertex:cb,normalmap_pars_fragment:ub,clearcoat_normal_fragment_begin:hb,clearcoat_normal_fragment_maps:db,clearcoat_pars_fragment:fb,iridescence_pars_fragment:pb,opaque_fragment:mb,packing:gb,premultiplied_alpha_fragment:_b,project_vertex:xb,dithering_fragment:bb,dithering_pars_fragment:vb,roughnessmap_fragment:yb,roughnessmap_pars_fragment:Mb,shadowmap_pars_fragment:wb,shadowmap_pars_vertex:Sb,shadowmap_vertex:Eb,shadowmask_pars_fragment:Tb,skinbase_vertex:Ab,skinning_pars_vertex:Rb,skinning_vertex:Cb,skinnormal_vertex:Lb,specularmap_fragment:Ib,specularmap_pars_fragment:Pb,tonemapping_fragment:Db,tonemapping_pars_fragment:Nb,transmission_fragment:kb,transmission_pars_fragment:Ub,uv_pars_fragment:Fb,uv_pars_vertex:Ob,uv_vertex:Bb,worldpos_vertex:zb,background_vert:Hb,background_frag:Gb,backgroundCube_vert:Vb,backgroundCube_frag:Wb,cube_vert:Kb,cube_frag:Xb,depth_vert:qb,depth_frag:Yb,distance_vert:$b,distance_frag:Zb,equirect_vert:Jb,equirect_frag:jb,linedashed_vert:Qb,linedashed_frag:ev,meshbasic_vert:tv,meshbasic_frag:nv,meshlambert_vert:iv,meshlambert_frag:sv,meshmatcap_vert:rv,meshmatcap_frag:av,meshnormal_vert:ov,meshnormal_frag:lv,meshphong_vert:cv,meshphong_frag:uv,meshphysical_vert:hv,meshphysical_frag:dv,meshtoon_vert:fv,meshtoon_frag:pv,points_vert:mv,points_frag:gv,shadow_vert:_v,shadow_frag:xv,sprite_vert:bv,sprite_frag:vv},be={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ri={basic:{uniforms:dn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:dn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:dn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:dn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:dn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Fe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:dn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:dn([be.points,be.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:dn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:dn([be.common,be.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:dn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:dn([be.sprite,be.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:dn([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:dn([be.lights,be.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};ri.physical={uniforms:dn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Ya={r:0,b:0,g:0},yv=new qe,Qp=new We;Qp.set(-1,0,0,0,1,0,0,0,1);function Mv(i,e,t,n,s,r){const a=new Fe(0);let o=s===!0?0:1,l,c,u=null,h=0,d=null;function p(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){const v=M.backgroundBlurriness>0;w=e.get(w,v)}return w}function m(M){let w=!1;const v=p(M);v===null?f(a,o):v&&v.isColor&&(f(v,1),w=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,w){const v=p(w);v&&(v.isCubeTexture||v.mapping===Go)?(c===void 0&&(c=new Ot(new Ni(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:ur(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qp),c.material.toneMapped=tt.getTransfer(v.colorSpace)!==dt,(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ot(new ws(2,2),new vn({name:"BackgroundMaterial",uniforms:ur(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=tt.getTransfer(v.colorSpace)!==dt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,w){M.getRGB(Ya,Yp(i)),t.buffers.color.setClear(Ya.r,Ya.g,Ya.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(a,o)},render:m,addToRenderList:_,dispose:g}}function wv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(R,D,J,Q,H){let $=!1;const q=h(R,Q,J,D);r!==q&&(r=q,c(r.object)),$=p(R,Q,J,H),$&&m(R,Q,J,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(R,D,J,Q),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,D,J,Q){const H=Q.wireframe===!0;let $=n[D.id];$===void 0&&($={},n[D.id]=$);const q=R.isInstancedMesh===!0?R.id:0;let ie=$[q];ie===void 0&&(ie={},$[q]=ie);let ee=ie[J.id];ee===void 0&&(ee={},ie[J.id]=ee);let ge=ee[H];return ge===void 0&&(ge=d(l()),ee[H]=ge),ge}function d(R){const D=[],J=[],Q=[];for(let H=0;H<t;H++)D[H]=0,J[H]=0,Q[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:J,attributeDivisors:Q,object:R,attributes:{},index:null}}function p(R,D,J,Q){const H=r.attributes,$=D.attributes;let q=0;const ie=J.getAttributes();for(const ee in ie)if(ie[ee].location>=0){const xe=H[ee];let Se=$[ee];if(Se===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(Se=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(Se=R.instanceColor)),xe===void 0||xe.attribute!==Se||Se&&xe.data!==Se.data)return!0;q++}return r.attributesNum!==q||r.index!==Q}function m(R,D,J,Q){const H={},$=D.attributes;let q=0;const ie=J.getAttributes();for(const ee in ie)if(ie[ee].location>=0){let xe=$[ee];xe===void 0&&(ee==="instanceMatrix"&&R.instanceMatrix&&(xe=R.instanceMatrix),ee==="instanceColor"&&R.instanceColor&&(xe=R.instanceColor));const Se={};Se.attribute=xe,xe&&xe.data&&(Se.data=xe.data),H[ee]=Se,q++}r.attributes=H,r.attributesNum=q,r.index=Q}function _(){const R=r.newAttributes;for(let D=0,J=R.length;D<J;D++)R[D]=0}function f(R){g(R,0)}function g(R,D){const J=r.newAttributes,Q=r.enabledAttributes,H=r.attributeDivisors;J[R]=1,Q[R]===0&&(i.enableVertexAttribArray(R),Q[R]=1),H[R]!==D&&(i.vertexAttribDivisor(R,D),H[R]=D)}function M(){const R=r.newAttributes,D=r.enabledAttributes;for(let J=0,Q=D.length;J<Q;J++)D[J]!==R[J]&&(i.disableVertexAttribArray(J),D[J]=0)}function w(R,D,J,Q,H,$,q){q===!0?i.vertexAttribIPointer(R,D,J,H,$):i.vertexAttribPointer(R,D,J,Q,H,$)}function v(R,D,J,Q){_();const H=Q.attributes,$=J.getAttributes(),q=D.defaultAttributeValues;for(const ie in $){const ee=$[ie];if(ee.location>=0){let ge=H[ie];if(ge===void 0&&(ie==="instanceMatrix"&&R.instanceMatrix&&(ge=R.instanceMatrix),ie==="instanceColor"&&R.instanceColor&&(ge=R.instanceColor)),ge!==void 0){const xe=ge.normalized,Se=ge.itemSize,rt=e.get(ge);if(rt===void 0)continue;const gt=rt.buffer,Qe=rt.type,te=rt.bytesPerElement,ue=Qe===i.INT||Qe===i.UNSIGNED_INT||ge.gpuType===Iu;if(ge.isInterleavedBufferAttribute){const ae=ge.data,Be=ae.stride,Ge=ge.offset;if(ae.isInstancedInterleavedBuffer){for(let De=0;De<ee.locationSize;De++)g(ee.location+De,ae.meshPerAttribute);R.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let De=0;De<ee.locationSize;De++)f(ee.location+De);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let De=0;De<ee.locationSize;De++)w(ee.location+De,Se/ee.locationSize,Qe,xe,Be*te,(Ge+Se/ee.locationSize*De)*te,ue)}else{if(ge.isInstancedBufferAttribute){for(let ae=0;ae<ee.locationSize;ae++)g(ee.location+ae,ge.meshPerAttribute);R.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ae=0;ae<ee.locationSize;ae++)f(ee.location+ae);i.bindBuffer(i.ARRAY_BUFFER,gt);for(let ae=0;ae<ee.locationSize;ae++)w(ee.location+ae,Se/ee.locationSize,Qe,xe,Se*te,Se/ee.locationSize*ae*te,ue)}}else if(q!==void 0){const xe=q[ie];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(ee.location,xe);break;case 3:i.vertexAttrib3fv(ee.location,xe);break;case 4:i.vertexAttrib4fv(ee.location,xe);break;default:i.vertexAttrib1fv(ee.location,xe)}}}}M()}function S(){T();for(const R in n){const D=n[R];for(const J in D){const Q=D[J];for(const H in Q){const $=Q[H];for(const q in $)u($[q].object),delete $[q];delete Q[H]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;const D=n[R.id];for(const J in D){const Q=D[J];for(const H in Q){const $=Q[H];for(const q in $)u($[q].object),delete $[q];delete Q[H]}}delete n[R.id]}function L(R){for(const D in n){const J=n[D];for(const Q in J){const H=J[Q];if(H[R.id]===void 0)continue;const $=H[R.id];for(const q in $)u($[q].object),delete $[q];delete H[R.id]}}}function b(R){for(const D in n){const J=n[D],Q=R.isInstancedMesh===!0?R.id:0,H=J[Q];if(H!==void 0){for(const $ in H){const q=H[$];for(const ie in q)u(q[ie].object),delete q[ie];delete H[$]}delete J[Q],Object.keys(J).length===0&&delete n[D]}}}function T(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:N,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:f,disableUnusedAttributes:M}}function Sv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ev(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==Fn&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){const b=L===Ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==An&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Un&&!b)}function l(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Pe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:v,maxSamples:S,samples:E}}function Tv(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new cs,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const m=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,g=i.get(h);if(!s||m===null||m.length===0||r&&!f)r?u(null):c();else{const M=r?0:n,w=M*4;let v=g.clippingState||null;l.value=v,v=u(m,d,w,p);for(let S=0;S!==w;++S)v[S]=t[S];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,m){const _=h!==null?h.length:0;let f=null;if(_!==0){if(f=l.value,m!==!0||f===null){const g=p+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<g)&&(f=new Float32Array(g));for(let w=0,v=p;w!==_;++w,v+=4)a.copy(h[w]).applyMatrix4(M,o),a.normal.toArray(f,v),f[v+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}const $i=4,Cd=[.125,.215,.35,.446,.526,.582],fs=20,Av=256,Pr=new Wo,Ld=new Fe;let kl=null,Ul=0,Fl=0,Ol=!1;const Rv=new F;class Id{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Rv}=r;kl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(kl,Ul,Fl),this._renderer.xr.enabled=Ol,e.scissorTest=!1,Xs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===bs||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kl=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Ii,format:Fn,colorSpace:Ln,depthBuffer:!1},s=Pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Cv(r)),this._blurMaterial=Iv(r,e,t),this._ggxMaterial=Lv(r,e,t)}return s}_compileMaterial(e){const t=new Ot(new pn,e);this._renderer.compile(t,Pr)}_sceneToCubeUV(e,t,n,s,r){const l=new cn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Ld),h.toneMapping=oi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ot(new Ni,new fn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,f=_.material;let g=!1;const M=e.background;M?M.isColor&&(f.color.copy(M),e.background=null,g=!0):(f.color.copy(Ld),g=!0);for(let w=0;w<6;w++){const v=w%3;v===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):v===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));const S=this._cubeSize;Xs(s,v*S,w>2?S:0,S,S),h.setRenderTarget(s),g&&h.render(_,l),h.render(e,l)}h.toneMapping=p,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===bs||e.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Xs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Pr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),d=0+c*1.25,p=h*d,{_lodMax:m}=this,_=this._sizeLods[n],f=3*_*(n>m-$i?n-m+$i:0),g=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=m-t,Xs(r,f,g,3*_,2*_),s.setRenderTarget(r),s.render(o,Pr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=m-n,Xs(e,f,g,3*_,2*_),s.setRenderTarget(e),s.render(o,Pr)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&ze("blur direction must be either latitudinal or longitudinal!");const u=3,h=this._lodMeshes[s];h.material=c;const d=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fs-1),_=r/m,f=isFinite(r)?1+Math.floor(u*_):fs;f>fs&&Pe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${fs}`);const g=[];let M=0;for(let L=0;L<fs;++L){const b=L/_,T=Math.exp(-b*b/2);g.push(T),L===0?M+=T:L<f&&(M+=2*T)}for(let L=0;L<g.length;L++)g[L]=g[L]/M;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=g,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:w}=this;d.dTheta.value=m,d.mipInt.value=w-n;const v=this._sizeLods[s],S=3*v*(s>w-$i?s-w+$i:0),E=4*(this._cubeSize-v);Xs(t,S,E,3*v,2*v),l.setRenderTarget(t),l.render(h,Pr)}}function Cv(i){const e=[],t=[],n=[];let s=i;const r=i-$i+1+Cd.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-$i?l=Cd[a-i+$i-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,m=6,_=3,f=2,g=1,M=new Float32Array(_*m*p),w=new Float32Array(f*m*p),v=new Float32Array(g*m*p);for(let E=0;E<p;E++){const L=E%3*2/3-1,b=E>2?0:-1,T=[L,b,0,L+2/3,b,0,L+2/3,b+1,0,L,b,0,L+2/3,b+1,0,L,b+1,0];M.set(T,_*m*E),w.set(d,f*m*E);const N=[E,E,E,E,E,E];v.set(N,g*m*E)}const S=new pn;S.setAttribute("position",new Dt(M,_)),S.setAttribute("uv",new Dt(w,f)),S.setAttribute("faceIndex",new Dt(v,g)),n.push(new Ot(S,null)),s>$i&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Pd(i,e,t){const n=new li(i,e,t);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Lv(i,e,t){return new vn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Av,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ko(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Iv(i,e,t){const n=new Float32Array(fs),s=new F(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ko(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Dd(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ko(),fragmentShader:`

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
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Nd(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ri,depthTest:!1,depthWrite:!1})}function Ko(){return`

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
	`}class em extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xp(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ni(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Ri});r.uniforms.tEquirect.value=t;const a=new Ot(s,r),o=t.minFilter;return t.minFilter===Ei&&(t.minFilter=qt),new R_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function Pv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){const p=d.mapping;if(p===il||p===sl)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const _=new em(m.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const p=d.mapping,m=p===il||p===sl,_=p===bs||p===ar;if(m||_){let f=t.get(d);const g=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Id(i)),f=m?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{const M=d.image;return m&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Id(i)),f=m?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,p){return p===il?d.mapping=bs:p===sl&&(d.mapping=ar),d}function l(d){let p=0;const m=6;for(let _=0;_<m;_++)d[_]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Dv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&er("WebGLRenderer: "+n+" extension not supported."),s}}}function Nv(i,e,t,n){const s={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(h,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(h){const d=[],p=h.index,m=h.attributes.position;let _=0;if(m===void 0)return;if(p!==null){const M=p.array;_=p.version;for(let w=0,v=M.length;w<v;w+=3){const S=M[w+0],E=M[w+1],L=M[w+2];d.push(S,E,E,L,L,S)}}else{const M=m.array;_=m.version;for(let w=0,v=M.length/3-1;w<v;w+=3){const S=w+0,E=w+1,L=w+2;d.push(S,E,E,L,L,S)}}const f=new(m.count>=65535?Op:Fp)(d,1);f.version=_;const g=r.get(h);g&&e.remove(g),r.set(h,f)}function u(h){const d=r.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function kv(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function c(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*a,p),t.update(d,n,p))}function u(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let _=0;for(let f=0;f<p;f++)_+=d[f];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Uv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fv(i,e,t){const n=new WeakMap,s=new xt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let T=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let w=0;p===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let v=o.attributes.position.count*w,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const E=new Float32Array(v*S*4*h),L=new Dp(E,v,S,h);L.type=Un,L.needsUpdate=!0;const b=w*4;for(let N=0;N<h;N++){const R=f[N],D=g[N],J=M[N],Q=v*S*4*N;for(let H=0;H<R.count;H++){const $=H*b;p===!0&&(s.fromBufferAttribute(R,H),E[Q+$+0]=s.x,E[Q+$+1]=s.y,E[Q+$+2]=s.z,E[Q+$+3]=0),m===!0&&(s.fromBufferAttribute(D,H),E[Q+$+4]=s.x,E[Q+$+5]=s.y,E[Q+$+6]=s.z,E[Q+$+7]=0),_===!0&&(s.fromBufferAttribute(J,H),E[Q+$+8]=s.x,E[Q+$+9]=s.y,E[Q+$+10]=s.z,E[Q+$+11]=J.itemSize===4?s.w:1)}}d={count:h,texture:L,size:new Ke(v,S)},n.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];const m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Ov(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Bv={[gp]:"LINEAR_TONE_MAPPING",[_p]:"REINHARD_TONE_MAPPING",[xp]:"CINEON_TONE_MAPPING",[bp]:"ACES_FILMIC_TONE_MAPPING",[yp]:"AGX_TONE_MAPPING",[Mp]:"NEUTRAL_TONE_MAPPING",[vp]:"CUSTOM_TONE_MAPPING"};function zv(i,e,t,n,s,r){const a=new li(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new cr(e,t):void 0}),o=new li(e,t,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new pn;l.setAttribute("position",new On([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new On([0,2,0,0,2,0],2));const c=new i_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(l,c),h=new Wo(-1,1,1,-1,0,1);let d=null,p=null,m=!1,_,f=null,g=[],M=!1;this.setSize=function(w,v){a.setSize(w,v),o.setSize(w,v);for(let S=0;S<g.length;S++){const E=g[S];E.setSize&&E.setSize(w,v)}},this.setEffects=function(w){g=w,M=g.length>0&&g[0].isRenderPass===!0;const v=a.width,S=a.height;for(let E=0;E<g.length;E++){const L=g[E];L.setSize&&L.setSize(v,S)}},this.begin=function(w,v){if(m||w.toneMapping===oi&&g.length===0)return!1;if(f=v,v!==null){const S=v.width,E=v.height;(a.width!==S||a.height!==E)&&this.setSize(S,E)}return M===!1&&w.setRenderTarget(a),_=w.toneMapping,w.toneMapping=oi,!0},this.hasRenderPass=function(){return M},this.end=function(w,v){w.toneMapping=_,m=!0;let S=a,E=o;for(let L=0;L<g.length;L++){const b=g[L];if(b.enabled!==!1&&(b.render(w,E,S,v),b.needsSwap!==!1)){const T=S;S=E,E=T}}if(d!==w.outputColorSpace||p!==w.toneMapping){d=w.outputColorSpace,p=w.toneMapping,c.defines={},tt.getTransfer(d)===dt&&(c.defines.SRGB_TRANSFER="");const L=Bv[p];L&&(c.defines[L]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=S.texture,w.setRenderTarget(f),w.render(u,h),f=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose()}}const tm=new Yt,du=new cr(1,1),nm=new Dp,im=new R0,sm=new Xp,kd=[],Ud=[],Fd=new Float32Array(16),Od=new Float32Array(9),Bd=new Float32Array(4);function vr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=kd[s];if(r===void 0&&(r=new Float32Array(s),kd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Xo(i,e){let t=Ud[e];t===void 0&&(t=new Int32Array(e),Ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Gv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function Vv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function Wv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function Kv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Bd.set(n),i.uniformMatrix2fv(this.addr,!1,Bd),Zt(t,n)}}function Xv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),Zt(t,n)}}function qv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),Zt(t,n)}}function Yv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $v(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function Zv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Jv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function jv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function ey(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function ty(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function ny(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(du.compareFunction=t.isReversedDepthBuffer()?Bu:Ou,r=du):r=tm,t.setTexture2D(e||r,s)}function iy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||im,s)}function sy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||sm,s)}function ry(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||nm,s)}function ay(i){switch(i){case 5126:return Hv;case 35664:return Gv;case 35665:return Vv;case 35666:return Wv;case 35674:return Kv;case 35675:return Xv;case 35676:return qv;case 5124:case 35670:return Yv;case 35667:case 35671:return $v;case 35668:case 35672:return Zv;case 35669:case 35673:return Jv;case 5125:return jv;case 36294:return Qv;case 36295:return ey;case 36296:return ty;case 35678:case 36198:case 36298:case 36306:case 35682:return ny;case 35679:case 36299:case 36307:return iy;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}function oy(i,e){i.uniform1fv(this.addr,e)}function ly(i,e){const t=vr(e,this.size,2);i.uniform2fv(this.addr,t)}function cy(i,e){const t=vr(e,this.size,3);i.uniform3fv(this.addr,t)}function uy(i,e){const t=vr(e,this.size,4);i.uniform4fv(this.addr,t)}function hy(i,e){const t=vr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dy(i,e){const t=vr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fy(i,e){const t=vr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function py(i,e){i.uniform1iv(this.addr,e)}function my(i,e){i.uniform2iv(this.addr,e)}function gy(i,e){i.uniform3iv(this.addr,e)}function _y(i,e){i.uniform4iv(this.addr,e)}function xy(i,e){i.uniform1uiv(this.addr,e)}function by(i,e){i.uniform2uiv(this.addr,e)}function vy(i,e){i.uniform3uiv(this.addr,e)}function yy(i,e){i.uniform4uiv(this.addr,e)}function My(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=du:a=tm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function wy(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||im,r[a])}function Sy(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||sm,r[a])}function Ey(i,e,t){const n=this.cache,s=e.length,r=Xo(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||nm,r[a])}function Ty(i){switch(i){case 5126:return oy;case 35664:return ly;case 35665:return cy;case 35666:return uy;case 35674:return hy;case 35675:return dy;case 35676:return fy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return _y;case 5125:return xy;case 36294:return by;case 36295:return vy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return Ey}}class Ay{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ay(t.type)}}class Ry{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ty(t.type)}}class Cy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Bl=/(\w+)(\])?(\[|\.)?/g;function zd(i,e){i.seq.push(e),i.map[e.id]=e}function Ly(i,e,t){const n=i.name,s=n.length;for(Bl.lastIndex=0;;){const r=Bl.exec(n),a=Bl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){zd(t,c===void 0?new Ay(o,i,e):new Ry(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Cy(o),zd(t,h)),t=h}}}class ho{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Ly(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Hd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Iy=37297;let Py=0;function Dy(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Gd=new We;function Ny(i){tt._getMatrix(Gd,tt.workingColorSpace,i);const e=`mat3( ${Gd.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case xo:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Dy(i.getShaderSource(e),o)}else return r}function ky(i,e){const t=Ny(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Uy={[gp]:"Linear",[_p]:"Reinhard",[xp]:"Cineon",[bp]:"ACESFilmic",[yp]:"AgX",[Mp]:"Neutral",[vp]:"Custom"};function Fy(i,e){const t=Uy[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $a=new F;function Oy(){tt.getLuminanceCoefficients($a);const i=$a.x.toFixed(4),e=$a.y.toFixed(4),t=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function By(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function zy(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hy(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Wr(i){return i!==""}function Wd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(Gy,Wy)}const Vy=new Map;function Wy(i,e){let t=$e[e];if(t===void 0){const n=Vy.get(e);if(n!==void 0)t=$e[n],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return fu(t)}const Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(Ky,Xy)}function Xy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const qy={[ro]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function Yy(i){return qy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const $y={[bs]:"ENVMAP_TYPE_CUBE",[ar]:"ENVMAP_TYPE_CUBE",[Go]:"ENVMAP_TYPE_CUBE_UV"};function Zy(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":$y[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Jy={[ar]:"ENVMAP_MODE_REFRACTION"};function jy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Qy={[mp]:"ENVMAP_BLENDING_MULTIPLY",[Hg]:"ENVMAP_BLENDING_MIX",[Gg]:"ENVMAP_BLENDING_ADD"};function eM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qy[i.combine]||"ENVMAP_BLENDING_NONE"}function tM(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function nM(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Yy(t),c=Zy(t),u=jy(t),h=eM(t),d=tM(t),p=By(t),m=zy(r),_=s.createProgram();let f,g,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Wr).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Wr).join(`
`),g.length>0&&(g+=`
`)):(f=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),g=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?$e.tonemapping_pars_fragment:"",t.toneMapping!==oi?Fy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,ky("linearToOutputTexel",t.outputColorSpace),Oy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=fu(a),a=Wd(a,t),a=Kd(a,t),o=fu(o),o=Wd(o,t),o=Kd(o,t),a=Xd(a),o=Xd(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const w=M+f+a,v=M+g+o,S=Hd(s,s.VERTEX_SHADER,w),E=Hd(s,s.FRAGMENT_SHADER,v);s.attachShader(_,S),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",J=s.getShaderInfoLog(S)||"",Q=s.getShaderInfoLog(E)||"",H=D.trim(),$=J.trim(),q=Q.trim();let ie=!0,ee=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,E);else{const ge=Vd(s,S,"vertex"),xe=Vd(s,E,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+ge+`
`+xe)}else H!==""?Pe("WebGLProgram: Program Info Log:",H):($===""||q==="")&&(ee=!1);ee&&(R.diagnostics={runnable:ie,programLog:H,vertexShader:{log:$,prefix:f},fragmentShader:{log:q,prefix:g}})}s.deleteShader(S),s.deleteShader(E),b=new ho(s,_),T=Hy(s,_)}let b;this.getUniforms=function(){return b===void 0&&L(this),b};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,Iy)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Py++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=E,this}let iM=0;class sM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new rM(e),t.set(e,n)),n}}class rM{constructor(e){this.id=iM++,this.code=e,this.usedTimes=0}}function aM(i){return i===vs||i===go||i===_o}function oM(i,e,t,n,s,r){const a=new Np,o=new sM,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer;let d=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(b){return l.add(b),b===0?"uv":`uv${b}`}function _(b,T,N,R,D,J){const Q=R.fog,H=D.geometry,$=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,q=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,ie=e.get(b.envMap||$,q),ee=ie&&ie.mapping===Go?ie.image.height:null,ge=p[b.type];b.precision!==null&&(d=n.getMaxPrecision(b.precision),d!==b.precision&&Pe("WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));const xe=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Se=xe!==void 0?xe.length:0;let rt=0;H.morphAttributes.position!==void 0&&(rt=1),H.morphAttributes.normal!==void 0&&(rt=2),H.morphAttributes.color!==void 0&&(rt=3);let gt,Qe,te,ue;if(ge){const Ce=ri[ge];gt=Ce.vertexShader,Qe=Ce.fragmentShader}else{gt=b.vertexShader,Qe=b.fragmentShader;const Ce=o.getVertexShaderStage(b),Nt=o.getFragmentShaderStage(b);o.update(b,Ce,Nt),te=Ce.id,ue=Nt.id}const ae=i.getRenderTarget(),Be=i.state.buffers.depth.getReversed(),Ge=D.isInstancedMesh===!0,De=D.isBatchedMesh===!0,At=!!b.map,Ve=!!b.matcap,et=!!ie,at=!!b.aoMap,it=!!b.lightMap,Rt=!!b.bumpMap&&b.wireframe===!1,Bt=!!b.normalMap,zt=!!b.displacementMap,Ct=!!b.emissiveMap,wt=!!b.metalnessMap,Lt=!!b.roughnessMap,U=b.anisotropy>0,Jt=b.clearcoat>0,ct=b.dispersion>0,A=b.iridescence>0,x=b.sheen>0,z=b.transmission>0,G=U&&!!b.anisotropyMap,j=Jt&&!!b.clearcoatMap,he=Jt&&!!b.clearcoatNormalMap,me=Jt&&!!b.clearcoatRoughnessMap,P=A&&!!b.iridescenceMap,X=A&&!!b.iridescenceThicknessMap,oe=x&&!!b.sheenColorMap,we=x&&!!b.sheenRoughnessMap,ce=!!b.specularMap,fe=!!b.specularColorMap,Ne=!!b.specularIntensityMap,Oe=z&&!!b.transmissionMap,He=z&&!!b.thicknessMap,k=!!b.gradientMap,pe=!!b.alphaMap,ne=b.alphaTest>0,_e=!!b.alphaHash,Me=!!b.extensions;let re=oi;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(re=i.toneMapping);const Ie={shaderID:ge,shaderType:b.type,shaderName:b.name,vertexShader:gt,fragmentShader:Qe,defines:b.defines,customVertexShaderID:te,customFragmentShaderID:ue,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:De,batchingColor:De&&D._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&D.instanceColor!==null,instancingMorph:Ge&&D.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:At,matcap:Ve,envMap:et,envMapMode:et&&ie.mapping,envMapCubeUVHeight:ee,aoMap:at,lightMap:it,bumpMap:Rt,normalMap:Bt,displacementMap:zt,emissiveMap:Ct,normalMapObjectSpace:Bt&&b.normalMapType===qg,normalMapTangentSpace:Bt&&b.normalMapType===lu,packedNormalMap:Bt&&b.normalMapType===lu&&aM(b.normalMap.format),metalnessMap:wt,roughnessMap:Lt,anisotropy:U,anisotropyMap:G,clearcoat:Jt,clearcoatMap:j,clearcoatNormalMap:he,clearcoatRoughnessMap:me,dispersion:ct,iridescence:A,iridescenceMap:P,iridescenceThicknessMap:X,sheen:x,sheenColorMap:oe,sheenRoughnessMap:we,specularMap:ce,specularColorMap:fe,specularIntensityMap:Ne,transmission:z,transmissionMap:Oe,thicknessMap:He,gradientMap:k,opaque:b.transparent===!1&&b.blending===Qs&&b.alphaToCoverage===!1,alphaMap:pe,alphaTest:ne,alphaHash:_e,combine:b.combine,mapUv:At&&m(b.map.channel),aoMapUv:at&&m(b.aoMap.channel),lightMapUv:it&&m(b.lightMap.channel),bumpMapUv:Rt&&m(b.bumpMap.channel),normalMapUv:Bt&&m(b.normalMap.channel),displacementMapUv:zt&&m(b.displacementMap.channel),emissiveMapUv:Ct&&m(b.emissiveMap.channel),metalnessMapUv:wt&&m(b.metalnessMap.channel),roughnessMapUv:Lt&&m(b.roughnessMap.channel),anisotropyMapUv:G&&m(b.anisotropyMap.channel),clearcoatMapUv:j&&m(b.clearcoatMap.channel),clearcoatNormalMapUv:he&&m(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&m(b.clearcoatRoughnessMap.channel),iridescenceMapUv:P&&m(b.iridescenceMap.channel),iridescenceThicknessMapUv:X&&m(b.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&m(b.sheenColorMap.channel),sheenRoughnessMapUv:we&&m(b.sheenRoughnessMap.channel),specularMapUv:ce&&m(b.specularMap.channel),specularColorMapUv:fe&&m(b.specularColorMap.channel),specularIntensityMapUv:Ne&&m(b.specularIntensityMap.channel),transmissionMapUv:Oe&&m(b.transmissionMap.channel),thicknessMapUv:He&&m(b.thicknessMap.channel),alphaMapUv:pe&&m(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Bt||U),vertexNormals:!!H.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(At||pe),fog:!!Q,useFog:b.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||H.attributes.normal===void 0&&Bt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Be,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:rt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:J.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:At&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===dt,decodeVideoTextureEmissive:Ct&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===dt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Tn,flipSided:b.side===bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Me&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&b.extensions.multiDraw===!0||De)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function f(b){const T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(const N in b.defines)T.push(N),T.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(g(T,b),M(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function g(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function M(b,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function w(b){const T=p[b.type];let N;if(T){const R=ri[T];N=e_.clone(R.uniforms)}else N=b.uniforms;return N}function v(b,T){let N=u.get(T);return N!==void 0?++N.usedTimes:(N=new nM(i,T,b,s),c.push(N),u.set(T,N)),N}function S(b){if(--b.usedTimes===0){const T=c.indexOf(b);c[T]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function E(b){o.remove(b)}function L(){o.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:w,acquireProgram:v,releaseProgram:S,releaseShaderCache:E,programs:c,dispose:L}}function lM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function cM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $d(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,m,_,f,g){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:p,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:g},i[e]=M):(M.id=d.id,M.object=d,M.geometry=p,M.material=m,M.materialVariant=a(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=f,M.group=g),e++,M}function l(d,p,m,_,f,g){const M=o(d,p,m,_,f,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(d,p,m,_,f,g){const M=o(d,p,m,_,f,g);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function u(d,p,m){t.length>1&&t.sort(d||cM),n.length>1&&n.sort(p||Yd),s.length>1&&s.sort(p||Yd),m&&(t.reverse(),n.reverse(),s.reverse())}function h(){for(let d=e,p=i.length;d<p;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function uM(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new $d,i.set(n,[a])):s>=r.length?(a=new $d,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function hM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Fe};break;case"SpotLight":t={position:new F,direction:new F,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function dM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let fM=0;function pM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mM(i){const e=new hM,t=dM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);const s=new F,r=new qe,a=new qe;function o(c){let u=0,h=0,d=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,m=0,_=0,f=0,g=0,M=0,w=0,v=0,S=0,E=0,L=0;c.sort(pM);for(let T=0,N=c.length;T<N;T++){const R=c[T],D=R.color,J=R.intensity,Q=R.distance;let H=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===vs?H=R.shadow.map.texture:H=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=D.r*J,h+=D.g*J,d+=D.b*J;else if(R.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(R.sh.coefficients[$],J);L++}else if(R.isDirectionalLight){const $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const q=R.shadow,ie=t.get(R);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=R.shadow.matrix,M++}n.directional[p]=$,p++}else if(R.isSpotLight){const $=e.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(D).multiplyScalar(J),$.distance=Q,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,n.spot[_]=$;const q=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,q.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[_]=q.matrix,R.castShadow){const ie=t.get(R);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,n.spotShadow[_]=ie,n.spotShadowMap[_]=H,v++}_++}else if(R.isRectAreaLight){const $=e.get(R);$.color.copy(D).multiplyScalar(J),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),n.rectArea[f]=$,f++}else if(R.isPointLight){const $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),$.distance=R.distance,$.decay=R.decay,R.castShadow){const q=R.shadow,ie=t.get(R);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,ie.shadowCameraNear=q.camera.near,ie.shadowCameraFar=q.camera.far,n.pointShadow[m]=ie,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,w++}n.point[m]=$,m++}else if(R.isHemisphereLight){const $=e.get(R);$.skyColor.copy(R.color).multiplyScalar(J),$.groundColor.copy(R.groundColor).multiplyScalar(J),n.hemi[g]=$,g++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=be.LTC_FLOAT_1,n.rectAreaLTC2=be.LTC_FLOAT_2):(n.rectAreaLTC1=be.LTC_HALF_1,n.rectAreaLTC2=be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const b=n.hash;(b.directionalLength!==p||b.pointLength!==m||b.spotLength!==_||b.rectAreaLength!==f||b.hemiLength!==g||b.numDirectionalShadows!==M||b.numPointShadows!==w||b.numSpotShadows!==v||b.numSpotMaps!==S||b.numLightProbes!==L)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=f,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=L,b.directionalLength=p,b.pointLength=m,b.spotLength=_,b.rectAreaLength=f,b.hemiLength=g,b.numDirectionalShadows=M,b.numPointShadows=w,b.numSpotShadows=v,b.numSpotMaps=S,b.numLightProbes=L,n.version=fM++)}function l(c,u){let h=0,d=0,p=0,m=0,_=0;const f=u.matrixWorldInverse;for(let g=0,M=c.length;g<M;g++){const w=c[g];if(w.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),h++}else if(w.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),p++}else if(w.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(w.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(f),d++}else if(w.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:n}}function Zd(i){const e=new mM(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){t.push(d)}function o(d){n.push(d)}function l(d){s.push(d)}function c(){e.setup(t)}function u(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function gM(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Zd(i),e.set(s,[o])):r>=a.length?(o=new Zd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const _M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xM=`uniform sampler2D shadow_pass;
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
}`,bM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],vM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Jd=new qe,Dr=new F,zl=new F;function yM(i,e,t){let n=new Wu;const s=new Ke,r=new Ke,a=new xt,o=new s_,l=new r_,c={},u=t.maxTextureSize,h={[Li]:bn,[bn]:Li,[Tn]:Tn},d=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:_M,fragmentShader:xM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new pn;m.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ot(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let g=this.type;this.render=function(E,L,b){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Mg&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ro);const T=i.getRenderTarget(),N=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ri),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const J=g!==this.type;J&&L.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(H=>H.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,H=E.length;Q<H;Q++){const $=E[Q],q=$.shadow;if(q===void 0){Pe("WebGLShadowMap:",$,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const ie=q.getFrameExtents();s.multiply(ie),r.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,q.mapSize.y=r.y));const ee=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=ee,q.map===null||J===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Gr){if($.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new li(s.x,s.y,{format:vs,type:Ii,minFilter:qt,magFilter:qt,generateMipmaps:!1}),q.map.texture.name=$.name+".shadowMap",q.map.depthTexture=new cr(s.x,s.y,Un),q.map.depthTexture.name=$.name+".shadowMapDepth",q.map.depthTexture.format=Pi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ut,q.map.depthTexture.magFilter=ut}else $.isPointLight?(q.map=new em(s.x),q.map.depthTexture=new J0(s.x,ui)):(q.map=new li(s.x,s.y),q.map.depthTexture=new cr(s.x,s.y,ui)),q.map.depthTexture.name=$.name+".shadowMap",q.map.depthTexture.format=Pi,this.type===ro?(q.map.depthTexture.compareFunction=ee?Bu:Ou,q.map.depthTexture.minFilter=qt,q.map.depthTexture.magFilter=qt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=ut,q.map.depthTexture.magFilter=ut);q.camera.updateProjectionMatrix()}const ge=q.map.isWebGLCubeRenderTarget?6:1;for(let xe=0;xe<ge;xe++){if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(q.map),i.clear());const Se=q.getViewport(xe);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),D.viewport(a)}if($.isPointLight){const Se=q.camera,rt=q.matrix,gt=$.distance||Se.far;gt!==Se.far&&(Se.far=gt,Se.updateProjectionMatrix()),Dr.setFromMatrixPosition($.matrixWorld),Se.position.copy(Dr),zl.copy(Se.position),zl.add(bM[xe]),Se.up.copy(vM[xe]),Se.lookAt(zl),Se.updateMatrixWorld(),rt.makeTranslation(-Dr.x,-Dr.y,-Dr.z),Jd.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Jd,Se.coordinateSystem,Se.reversedDepth)}else q.updateMatrices($);n=q.getFrustum(),v(L,b,q.camera,$,this.type)}q.isPointLightShadow!==!0&&this.type===Gr&&M(q,b),q.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(T,N,R)};function M(E,L){const b=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new li(s.x,s.y,{format:vs,type:Ii})),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(L,null,b,d,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(L,null,b,p,_,null)}function w(E,L,b,T){let N=null;const R=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)N=R;else if(N=b.isPointLight===!0?l:o,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const D=N.uuid,J=L.uuid;let Q=c[D];Q===void 0&&(Q={},c[D]=Q);let H=Q[J];H===void 0&&(H=N.clone(),Q[J]=H,L.addEventListener("dispose",S)),N=H}if(N.visible=L.visible,N.wireframe=L.wireframe,T===Gr?N.side=L.shadowSide!==null?L.shadowSide:L.side:N.side=L.shadowSide!==null?L.shadowSide:h[L.side],N.alphaMap=L.alphaMap,N.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,N.map=L.map,N.clipShadows=L.clipShadows,N.clippingPlanes=L.clippingPlanes,N.clipIntersection=L.clipIntersection,N.displacementMap=L.displacementMap,N.displacementScale=L.displacementScale,N.displacementBias=L.displacementBias,N.wireframeLinewidth=L.wireframeLinewidth,N.linewidth=L.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const D=i.properties.get(N);D.light=b}return N}function v(E,L,b,T,N){if(E.visible===!1)return;if(E.layers.test(L.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===Gr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);const J=e.update(E),Q=E.material;if(Array.isArray(Q)){const H=J.groups;for(let $=0,q=H.length;$<q;$++){const ie=H[$],ee=Q[ie.materialIndex];if(ee&&ee.visible){const ge=w(E,ee,T,N);E.onBeforeShadow(i,E,L,b,J,ge,ie),i.renderBufferDirect(b,null,J,ge,E,ie),E.onAfterShadow(i,E,L,b,J,ge,ie)}}}else if(Q.visible){const H=w(E,Q,T,N);E.onBeforeShadow(i,E,L,b,J,H,null),i.renderBufferDirect(b,null,J,H,E,null),E.onAfterShadow(i,E,L,b,J,H,null)}}const D=E.children;for(let J=0,Q=D.length;J<Q;J++)v(D[J],L,b,T,N)}function S(E){E.target.removeEventListener("dispose",S);for(const b in c){const T=c[b],N=E.target.uuid;N in T&&(T[N].dispose(),delete T[N])}}}function MM(i,e){function t(){let k=!1;const pe=new xt;let ne=null;const _e=new xt(0,0,0,0);return{setMask:function(Me){ne!==Me&&!k&&(i.colorMask(Me,Me,Me,Me),ne=Me)},setLocked:function(Me){k=Me},setClear:function(Me,re,Ie,Ce,Nt){Nt===!0&&(Me*=Ce,re*=Ce,Ie*=Ce),pe.set(Me,re,Ie,Ce),_e.equals(pe)===!1&&(i.clearColor(Me,re,Ie,Ce),_e.copy(pe))},reset:function(){k=!1,ne=null,_e.set(-1,0,0,0)}}}function n(){let k=!1,pe=!1,ne=null,_e=null,Me=null;return{setReversed:function(re){if(pe!==re){const Ie=e.get("EXT_clip_control");re?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),pe=re;const Ce=Me;Me=null,this.setClear(Ce)}},getReversed:function(){return pe},setTest:function(re){re?ae(i.DEPTH_TEST):Be(i.DEPTH_TEST)},setMask:function(re){ne!==re&&!k&&(i.depthMask(re),ne=re)},setFunc:function(re){if(pe&&(re=r0[re]),_e!==re){switch(re){case Sc:i.depthFunc(i.NEVER);break;case Ec:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Rc:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=re}},setLocked:function(re){k=re},setClear:function(re){Me!==re&&(Me=re,pe&&(re=1-re),i.clearDepth(re))},reset:function(){k=!1,ne=null,_e=null,Me=null,pe=!1}}}function s(){let k=!1,pe=null,ne=null,_e=null,Me=null,re=null,Ie=null,Ce=null,Nt=null;return{setTest:function(St){k||(St?ae(i.STENCIL_TEST):Be(i.STENCIL_TEST))},setMask:function(St){pe!==St&&!k&&(i.stencilMask(St),pe=St)},setFunc:function(St,Zn,Jn){(ne!==St||_e!==Zn||Me!==Jn)&&(i.stencilFunc(St,Zn,Jn),ne=St,_e=Zn,Me=Jn)},setOp:function(St,Zn,Jn){(re!==St||Ie!==Zn||Ce!==Jn)&&(i.stencilOp(St,Zn,Jn),re=St,Ie=Zn,Ce=Jn)},setLocked:function(St){k=St},setClear:function(St){Nt!==St&&(i.clearStencil(St),Nt=St)},reset:function(){k=!1,pe=null,ne=null,_e=null,Me=null,re=null,Ie=null,Ce=null,Nt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d={},p=new WeakMap,m=[],_=null,f=!1,g=null,M=null,w=null,v=null,S=null,E=null,L=null,b=new Fe(0,0,0),T=0,N=!1,R=null,D=null,J=null,Q=null,H=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,ie=0;const ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(ee)[1]),q=ie>=1):ee.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),q=ie>=2);let ge=null,xe={};const Se=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),gt=new xt().fromArray(Se),Qe=new xt().fromArray(rt);function te(k,pe,ne,_e){const Me=new Uint8Array(4),re=i.createTexture();i.bindTexture(k,re),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ie=0;Ie<ne;Ie++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(pe+Ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return re}const ue={};ue[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(rr),Rt(!1),Bt(Ph),ae(i.CULL_FACE),at(Ri);function ae(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Be(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Ge(k,pe){return d[k]!==pe?(i.bindFramebuffer(k,pe),d[k]=pe,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=pe),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function De(k,pe){let ne=m,_e=!1;if(k){ne=p.get(pe),ne===void 0&&(ne=[],p.set(pe,ne));const Me=k.textures;if(ne.length!==Me.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Ie=Me.length;re<Ie;re++)ne[re]=i.COLOR_ATTACHMENT0+re;ne.length=Me.length,_e=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ne)}function At(k){return _!==k?(i.useProgram(k),_=k,!0):!1}const Ve={[ds]:i.FUNC_ADD,[Sg]:i.FUNC_SUBTRACT,[Eg]:i.FUNC_REVERSE_SUBTRACT};Ve[Tg]=i.MIN,Ve[Ag]=i.MAX;const et={[Rg]:i.ZERO,[Cg]:i.ONE,[Lg]:i.SRC_COLOR,[Mc]:i.SRC_ALPHA,[Ug]:i.SRC_ALPHA_SATURATE,[Ng]:i.DST_COLOR,[Pg]:i.DST_ALPHA,[Ig]:i.ONE_MINUS_SRC_COLOR,[wc]:i.ONE_MINUS_SRC_ALPHA,[kg]:i.ONE_MINUS_DST_COLOR,[Dg]:i.ONE_MINUS_DST_ALPHA,[Fg]:i.CONSTANT_COLOR,[Og]:i.ONE_MINUS_CONSTANT_COLOR,[Bg]:i.CONSTANT_ALPHA,[zg]:i.ONE_MINUS_CONSTANT_ALPHA};function at(k,pe,ne,_e,Me,re,Ie,Ce,Nt,St){if(k===Ri){f===!0&&(Be(i.BLEND),f=!1);return}if(f===!1&&(ae(i.BLEND),f=!0),k!==wg){if(k!==g||St!==N){if((M!==ds||S!==ds)&&(i.blendEquation(i.FUNC_ADD),M=ds,S=ds),St)switch(k){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFunc(i.ONE,i.ONE);break;case Nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",k);break}else switch(k){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nh:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kh:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",k);break}w=null,v=null,E=null,L=null,b.set(0,0,0),T=0,g=k,N=St}return}Me=Me||pe,re=re||ne,Ie=Ie||_e,(pe!==M||Me!==S)&&(i.blendEquationSeparate(Ve[pe],Ve[Me]),M=pe,S=Me),(ne!==w||_e!==v||re!==E||Ie!==L)&&(i.blendFuncSeparate(et[ne],et[_e],et[re],et[Ie]),w=ne,v=_e,E=re,L=Ie),(Ce.equals(b)===!1||Nt!==T)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Nt),b.copy(Ce),T=Nt),g=k,N=!1}function it(k,pe){k.side===Tn?Be(i.CULL_FACE):ae(i.CULL_FACE);let ne=k.side===bn;pe&&(ne=!ne),Rt(ne),k.blending===Qs&&k.transparent===!1?at(Ri):at(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const _e=k.stencilWrite;o.setTest(_e),_e&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ct(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Be(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(k){R!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),R=k)}function Bt(k){k!==vg?(ae(i.CULL_FACE),k!==D&&(k===Ph?i.cullFace(i.BACK):k===yg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Be(i.CULL_FACE),D=k}function zt(k){k!==J&&(q&&i.lineWidth(k),J=k)}function Ct(k,pe,ne){k?(ae(i.POLYGON_OFFSET_FILL),(Q!==pe||H!==ne)&&(Q=pe,H=ne,a.getReversed()&&(pe=-pe),i.polygonOffset(pe,ne))):Be(i.POLYGON_OFFSET_FILL)}function wt(k){k?ae(i.SCISSOR_TEST):Be(i.SCISSOR_TEST)}function Lt(k){k===void 0&&(k=i.TEXTURE0+$-1),ge!==k&&(i.activeTexture(k),ge=k)}function U(k,pe,ne){ne===void 0&&(ge===null?ne=i.TEXTURE0+$-1:ne=ge);let _e=xe[ne];_e===void 0&&(_e={type:void 0,texture:void 0},xe[ne]=_e),(_e.type!==k||_e.texture!==pe)&&(ge!==ne&&(i.activeTexture(ne),ge=ne),i.bindTexture(k,pe||ue[k]),_e.type=k,_e.texture=pe)}function Jt(){const k=xe[ge];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(k){ze("WebGLState:",k)}}function A(){try{i.compressedTexImage3D(...arguments)}catch(k){ze("WebGLState:",k)}}function x(){try{i.texSubImage2D(...arguments)}catch(k){ze("WebGLState:",k)}}function z(){try{i.texSubImage3D(...arguments)}catch(k){ze("WebGLState:",k)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ze("WebGLState:",k)}}function j(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ze("WebGLState:",k)}}function he(){try{i.texStorage2D(...arguments)}catch(k){ze("WebGLState:",k)}}function me(){try{i.texStorage3D(...arguments)}catch(k){ze("WebGLState:",k)}}function P(){try{i.texImage2D(...arguments)}catch(k){ze("WebGLState:",k)}}function X(){try{i.texImage3D(...arguments)}catch(k){ze("WebGLState:",k)}}function oe(k){return h[k]!==void 0?h[k]:i.getParameter(k)}function we(k,pe){h[k]!==pe&&(i.pixelStorei(k,pe),h[k]=pe)}function ce(k){gt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),gt.copy(k))}function fe(k){Qe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Qe.copy(k))}function Ne(k,pe){let ne=c.get(pe);ne===void 0&&(ne=new WeakMap,c.set(pe,ne));let _e=ne.get(k);_e===void 0&&(_e=i.getUniformBlockIndex(pe,k.name),ne.set(k,_e))}function Oe(k,pe){const _e=c.get(pe).get(k);l.get(pe)!==_e&&(i.uniformBlockBinding(pe,_e,k.__bindingPointIndex),l.set(pe,_e))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},ge=null,xe={},d={},p=new WeakMap,m=[],_=null,f=!1,g=null,M=null,w=null,v=null,S=null,E=null,L=null,b=new Fe(0,0,0),T=0,N=!1,R=null,D=null,J=null,Q=null,H=null,gt.set(0,0,i.canvas.width,i.canvas.height),Qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Be,bindFramebuffer:Ge,drawBuffers:De,useProgram:At,setBlending:at,setMaterial:it,setFlipSided:Rt,setCullFace:Bt,setLineWidth:zt,setPolygonOffset:Ct,setScissorTest:wt,activeTexture:Lt,bindTexture:U,unbindTexture:Jt,compressedTexImage2D:ct,compressedTexImage3D:A,texImage2D:P,texImage3D:X,pixelStorei:we,getParameter:oe,updateUBOMapping:Ne,uniformBlockBinding:Oe,texStorage2D:he,texStorage3D:me,texSubImage2D:x,texSubImage3D:z,compressedTexSubImage2D:G,compressedTexSubImage3D:j,scissor:ce,viewport:fe,reset:He}}function wM(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,h=new Set;let d;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,x){return m?new OffscreenCanvas(A,x):ta("canvas")}function f(A,x,z){let G=1;const j=ct(A);if((j.width>z||j.height>z)&&(G=z/Math.max(j.width,j.height)),G<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const he=Math.floor(G*j.width),me=Math.floor(G*j.height);d===void 0&&(d=_(he,me));const P=x?_(he,me):d;return P.width=he,P.height=me,P.getContext("2d").drawImage(A,0,0,he,me),Pe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+he+"x"+me+")."),P}else return"data"in A&&Pe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function g(A){return A.generateMipmaps}function M(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(A,x,z,G,j,he=!1){if(A!==null){if(i[A]!==void 0)return i[A];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;G&&(me=e.get("EXT_texture_norm16"),me||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let P=x;if(x===i.RED&&(z===i.FLOAT&&(P=i.R32F),z===i.HALF_FLOAT&&(P=i.R16F),z===i.UNSIGNED_BYTE&&(P=i.R8),z===i.UNSIGNED_SHORT&&me&&(P=me.R16_EXT),z===i.SHORT&&me&&(P=me.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(P=i.R8UI),z===i.UNSIGNED_SHORT&&(P=i.R16UI),z===i.UNSIGNED_INT&&(P=i.R32UI),z===i.BYTE&&(P=i.R8I),z===i.SHORT&&(P=i.R16I),z===i.INT&&(P=i.R32I)),x===i.RG&&(z===i.FLOAT&&(P=i.RG32F),z===i.HALF_FLOAT&&(P=i.RG16F),z===i.UNSIGNED_BYTE&&(P=i.RG8),z===i.UNSIGNED_SHORT&&me&&(P=me.RG16_EXT),z===i.SHORT&&me&&(P=me.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(P=i.RG8UI),z===i.UNSIGNED_SHORT&&(P=i.RG16UI),z===i.UNSIGNED_INT&&(P=i.RG32UI),z===i.BYTE&&(P=i.RG8I),z===i.SHORT&&(P=i.RG16I),z===i.INT&&(P=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(P=i.RGB8UI),z===i.UNSIGNED_SHORT&&(P=i.RGB16UI),z===i.UNSIGNED_INT&&(P=i.RGB32UI),z===i.BYTE&&(P=i.RGB8I),z===i.SHORT&&(P=i.RGB16I),z===i.INT&&(P=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(P=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(P=i.RGBA16UI),z===i.UNSIGNED_INT&&(P=i.RGBA32UI),z===i.BYTE&&(P=i.RGBA8I),z===i.SHORT&&(P=i.RGBA16I),z===i.INT&&(P=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&me&&(P=me.RGB16_EXT),z===i.SHORT&&me&&(P=me.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(P=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(P=i.R11F_G11F_B10F)),x===i.RGBA){const X=he?xo:tt.getTransfer(j);z===i.FLOAT&&(P=i.RGBA32F),z===i.HALF_FLOAT&&(P=i.RGBA16F),z===i.UNSIGNED_BYTE&&(P=X===dt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&me&&(P=me.RGBA16_EXT),z===i.SHORT&&me&&(P=me.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(P=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(P=i.RGB5_A1)}return(P===i.R16F||P===i.R32F||P===i.RG16F||P===i.RG32F||P===i.RGBA16F||P===i.RGBA32F)&&e.get("EXT_color_buffer_float"),P}function S(A,x){let z;return A?x===null||x===ui||x===Jr?z=i.DEPTH24_STENCIL8:x===Un?z=i.DEPTH32F_STENCIL8:x===Zr&&(z=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ui||x===Jr?z=i.DEPTH_COMPONENT24:x===Un?z=i.DEPTH_COMPONENT32F:x===Zr&&(z=i.DEPTH_COMPONENT16),z}function E(A,x){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==ut&&A.minFilter!==qt?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function L(A){const x=A.target;x.removeEventListener("dispose",L),T(x),x.isVideoTexture&&u.delete(x),x.isHTMLTexture&&h.delete(x)}function b(A){const x=A.target;x.removeEventListener("dispose",b),R(x)}function T(A){const x=n.get(A);if(x.__webglInit===void 0)return;const z=A.source,G=p.get(z);if(G){const j=G[x.__cacheKey];j.usedTimes--,j.usedTimes===0&&N(A),Object.keys(G).length===0&&p.delete(z)}n.remove(A)}function N(A){const x=n.get(A);i.deleteTexture(x.__webglTexture);const z=A.source,G=p.get(z);delete G[x.__cacheKey],a.memory.textures--}function R(A){const x=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(x.__webglFramebuffer[G]))for(let j=0;j<x.__webglFramebuffer[G].length;j++)i.deleteFramebuffer(x.__webglFramebuffer[G][j]);else i.deleteFramebuffer(x.__webglFramebuffer[G]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[G])}else{if(Array.isArray(x.__webglFramebuffer))for(let G=0;G<x.__webglFramebuffer.length;G++)i.deleteFramebuffer(x.__webglFramebuffer[G]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let G=0;G<x.__webglColorRenderbuffer.length;G++)x.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[G]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=A.textures;for(let G=0,j=z.length;G<j;G++){const he=n.get(z[G]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(z[G])}n.remove(A)}let D=0;function J(){D=0}function Q(){return D}function H(A){D=A}function $(){const A=D;return A>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),D+=1,A}function q(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function ie(A,x){const z=n.get(A);if(A.isVideoTexture&&U(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){const G=A.image;if(G===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(z,A,x);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function ee(A,x){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Be(z,A,x);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function ge(A,x){const z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){Be(z,A,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function xe(A,x){const z=n.get(A);if(A.isCubeDepthTexture!==!0&&A.version>0&&z.__version!==A.version){Ge(z,A,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}const Se={[Ji]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},rt={[ut]:i.NEAREST,[Sp]:i.NEAREST_MIPMAP_NEAREST,[Vr]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[ao]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},gt={[Yg]:i.NEVER,[Qg]:i.ALWAYS,[$g]:i.LESS,[Ou]:i.LEQUAL,[Zg]:i.EQUAL,[Bu]:i.GEQUAL,[Jg]:i.GREATER,[jg]:i.NOTEQUAL};function Qe(A,x){if(x.type===Un&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===qt||x.magFilter===ao||x.magFilter===Vr||x.magFilter===Ei||x.minFilter===qt||x.minFilter===ao||x.minFilter===Vr||x.minFilter===Ei)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Se[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Se[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Se[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,rt[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,rt[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,gt[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ut||x.minFilter!==Vr&&x.minFilter!==Ei||x.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function te(A,x){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",L));const G=x.source;let j=p.get(G);j===void 0&&(j={},p.set(G,j));const he=q(x);if(he!==A.__cacheKey){j[he]===void 0&&(j[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[he].usedTimes++;const me=j[A.__cacheKey];me!==void 0&&(j[A.__cacheKey].usedTimes--,me.usedTimes===0&&N(x)),A.__cacheKey=he,A.__webglTexture=j[he].texture}return z}function ue(A,x,z){return Math.floor(Math.floor(A/z)/x)}function ae(A,x,z,G){const he=A.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,G,x.data);else{he.sort((we,ce)=>we.start-ce.start);let me=0;for(let we=1;we<he.length;we++){const ce=he[me],fe=he[we],Ne=ce.start+ce.count,Oe=ue(fe.start,x.width,4),He=ue(ce.start,x.width,4);fe.start<=Ne+1&&Oe===He&&ue(fe.start+fe.count-1,x.width,4)===Oe?ce.count=Math.max(ce.count,fe.start+fe.count-ce.start):(++me,he[me]=fe)}he.length=me+1;const P=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let we=0,ce=he.length;we<ce;we++){const fe=he[we],Ne=Math.floor(fe.start/4),Oe=Math.ceil(fe.count/4),He=Ne%x.width,k=Math.floor(Ne/x.width),pe=Oe,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,He,k,pe,ne,z,G,x.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,P),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Be(A,x,z){let G=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(G=i.TEXTURE_3D);const j=te(A,x),he=x.source;t.bindTexture(G,A.__webglTexture,i.TEXTURE0+z);const me=n.get(he);if(he.version!==me.__version||j===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const ne=tt.getPrimaries(tt.workingColorSpace),_e=x.colorSpace===Yi?null:tt.getPrimaries(x.colorSpace),Me=x.colorSpace===Yi||ne===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let X=f(x.image,!1,s.maxTextureSize);X=Jt(x,X);const oe=r.convert(x.format,x.colorSpace),we=r.convert(x.type);let ce=v(x.internalFormat,oe,we,x.normalized,x.colorSpace,x.isVideoTexture);Qe(G,x);let fe;const Ne=x.mipmaps,Oe=x.isVideoTexture!==!0,He=me.__version===void 0||j===!0,k=he.dataReady,pe=E(x,X);if(x.isDepthTexture)ce=S(x.format===ms,x.type),He&&(Oe?t.texStorage2D(i.TEXTURE_2D,1,ce,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,ce,X.width,X.height,0,oe,we,null));else if(x.isDataTexture)if(Ne.length>0){Oe&&He&&t.texStorage2D(i.TEXTURE_2D,pe,ce,Ne[0].width,Ne[0].height);for(let ne=0,_e=Ne.length;ne<_e;ne++)fe=Ne[ne],Oe?k&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,oe,we,fe.data):t.texImage2D(i.TEXTURE_2D,ne,ce,fe.width,fe.height,0,oe,we,fe.data);x.generateMipmaps=!1}else Oe?(He&&t.texStorage2D(i.TEXTURE_2D,pe,ce,X.width,X.height),k&&ae(x,X,oe,we)):t.texImage2D(i.TEXTURE_2D,0,ce,X.width,X.height,0,oe,we,X.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Oe&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ce,Ne[0].width,Ne[0].height,X.depth);for(let ne=0,_e=Ne.length;ne<_e;ne++)if(fe=Ne[ne],x.format!==Fn)if(oe!==null)if(Oe){if(k)if(x.layerUpdates.size>0){const Me=Rd(fe.width,fe.height,x.format,x.type);for(const re of x.layerUpdates){const Ie=fe.data.subarray(re*Me/fe.data.BYTES_PER_ELEMENT,(re+1)*Me/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,re,fe.width,fe.height,1,oe,Ie)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,X.depth,oe,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,ce,fe.width,fe.height,X.depth,0,fe.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,X.depth,oe,we,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,ce,fe.width,fe.height,X.depth,0,oe,we,fe.data)}else{Oe&&He&&t.texStorage2D(i.TEXTURE_2D,pe,ce,Ne[0].width,Ne[0].height);for(let ne=0,_e=Ne.length;ne<_e;ne++)fe=Ne[ne],x.format!==Fn?oe!==null?Oe?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,oe,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,ce,fe.width,fe.height,0,fe.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?k&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,oe,we,fe.data):t.texImage2D(i.TEXTURE_2D,ne,ce,fe.width,fe.height,0,oe,we,fe.data)}else if(x.isDataArrayTexture)if(Oe){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ce,X.width,X.height,X.depth),k)if(x.layerUpdates.size>0){const ne=Rd(X.width,X.height,x.format,x.type);for(const _e of x.layerUpdates){const Me=X.data.subarray(_e*ne/X.data.BYTES_PER_ELEMENT,(_e+1)*ne/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,X.width,X.height,1,oe,we,Me)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,oe,we,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,X.width,X.height,X.depth,0,oe,we,X.data);else if(x.isData3DTexture)Oe?(He&&t.texStorage3D(i.TEXTURE_3D,pe,ce,X.width,X.height,X.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,oe,we,X.data)):t.texImage3D(i.TEXTURE_3D,0,ce,X.width,X.height,X.depth,0,oe,we,X.data);else if(x.isFramebufferTexture){if(He)if(Oe)t.texStorage2D(i.TEXTURE_2D,pe,ce,X.width,X.height);else{let ne=X.width,_e=X.height;for(let Me=0;Me<pe;Me++)t.texImage2D(i.TEXTURE_2D,Me,ce,ne,_e,0,oe,we,null),ne>>=1,_e>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),X.parentNode!==ne){ne.appendChild(X),h.add(x),ne.onpaint=_e=>{const Me=_e.changedElements;for(const re of h)Me.includes(re.image)&&(re.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,X);else{const Me=i.RGBA,re=i.RGBA,Ie=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,re,Ie,X)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(Oe&&He){const ne=ct(Ne[0]);t.texStorage2D(i.TEXTURE_2D,pe,ce,ne.width,ne.height)}for(let ne=0,_e=Ne.length;ne<_e;ne++)fe=Ne[ne],Oe?k&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,we,fe):t.texImage2D(i.TEXTURE_2D,ne,ce,oe,we,fe);x.generateMipmaps=!1}else if(Oe){if(He){const ne=ct(X);t.texStorage2D(i.TEXTURE_2D,pe,ce,ne.width,ne.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,we,X)}else t.texImage2D(i.TEXTURE_2D,0,ce,oe,we,X);g(x)&&M(G),me.__version=he.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Ge(A,x,z){if(x.image.length!==6)return;const G=te(A,x),j=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);const he=n.get(j);if(j.version!==he.__version||G===!0){t.activeTexture(i.TEXTURE0+z);const me=tt.getPrimaries(tt.workingColorSpace),P=x.colorSpace===Yi?null:tt.getPrimaries(x.colorSpace),X=x.colorSpace===Yi||me===P?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const oe=x.isCompressedTexture||x.image[0].isCompressedTexture,we=x.image[0]&&x.image[0].isDataTexture,ce=[];for(let re=0;re<6;re++)!oe&&!we?ce[re]=f(x.image[re],!0,s.maxCubemapSize):ce[re]=we?x.image[re].image:x.image[re],ce[re]=Jt(x,ce[re]);const fe=ce[0],Ne=r.convert(x.format,x.colorSpace),Oe=r.convert(x.type),He=v(x.internalFormat,Ne,Oe,x.normalized,x.colorSpace),k=x.isVideoTexture!==!0,pe=he.__version===void 0||G===!0,ne=j.dataReady;let _e=E(x,fe);Qe(i.TEXTURE_CUBE_MAP,x);let Me;if(oe){k&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,He,fe.width,fe.height);for(let re=0;re<6;re++){Me=ce[re].mipmaps;for(let Ie=0;Ie<Me.length;Ie++){const Ce=Me[Ie];x.format!==Fn?Ne!==null?k?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,0,0,Ce.width,Ce.height,Ne,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,He,Ce.width,Ce.height,0,Ce.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,0,0,Ce.width,Ce.height,Ne,Oe,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie,He,Ce.width,Ce.height,0,Ne,Oe,Ce.data)}}}else{if(Me=x.mipmaps,k&&pe){Me.length>0&&_e++;const re=ct(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,He,re.width,re.height)}for(let re=0;re<6;re++)if(we){k?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ce[re].width,ce[re].height,Ne,Oe,ce[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,He,ce[re].width,ce[re].height,0,Ne,Oe,ce[re].data);for(let Ie=0;Ie<Me.length;Ie++){const Nt=Me[Ie].image[re].image;k?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,0,0,Nt.width,Nt.height,Ne,Oe,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,He,Nt.width,Nt.height,0,Ne,Oe,Nt.data)}}else{k?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ne,Oe,ce[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,He,Ne,Oe,ce[re]);for(let Ie=0;Ie<Me.length;Ie++){const Ce=Me[Ie];k?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,0,0,Ne,Oe,Ce.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ie+1,He,Ne,Oe,Ce.image[re])}}}g(x)&&M(i.TEXTURE_CUBE_MAP),he.__version=j.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function De(A,x,z,G,j,he){const me=r.convert(z.format,z.colorSpace),P=r.convert(z.type),X=v(z.internalFormat,me,P,z.normalized,z.colorSpace),oe=n.get(x),we=n.get(z);if(we.__renderTarget=x,!oe.__hasExternalTextures){const ce=Math.max(1,x.width>>he),fe=Math.max(1,x.height>>he);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,he,X,ce,fe,x.depth,0,me,P,null):t.texImage2D(j,he,X,ce,fe,0,me,P,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Lt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,j,we.__webglTexture,0,wt(x)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,j,we.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function At(A,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){const G=x.depthTexture,j=G&&G.isDepthTexture?G.type:null,he=S(x.stencilBuffer,j),me=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(x),he,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(x),he,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,he,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,A)}else{const G=x.textures;for(let j=0;j<G.length;j++){const he=G[j],me=r.convert(he.format,he.colorSpace),P=r.convert(he.type),X=v(he.internalFormat,me,P,he.normalized,he.colorSpace);Lt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(x),X,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(x),X,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,X,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(A,x,z){const G=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const j=n.get(x.depthTexture);if(j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),G){if(j.__webglInit===void 0&&(j.__webglInit=!0,x.depthTexture.addEventListener("dispose",L)),j.__webglTexture===void 0){j.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,x.depthTexture);const oe=r.convert(x.depthTexture.format),we=r.convert(x.depthTexture.type);let ce;x.depthTexture.format===Pi?ce=i.DEPTH_COMPONENT24:x.depthTexture.format===ms&&(ce=i.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ce,x.width,x.height,0,oe,we,null)}}else ie(x.depthTexture,0);const he=j.__webglTexture,me=wt(x),P=G?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,X=x.depthTexture.format===ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Pi)Lt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,P,he,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,X,P,he,0);else if(x.depthTexture.format===ms)Lt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,P,he,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,X,P,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function et(A){const x=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const G=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),G){const j=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,G.removeEventListener("dispose",j)};G.addEventListener("dispose",j),x.__depthDisposeCallback=j}x.__boundDepthTexture=G}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let G=0;G<6;G++)Ve(x.__webglFramebuffer[G],A,G);else{const G=A.texture.mipmaps;G&&G.length>0?Ve(x.__webglFramebuffer[0],A,0):Ve(x.__webglFramebuffer,A,0)}else if(z){x.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[G]),x.__webglDepthbuffer[G]===void 0)x.__webglDepthbuffer[G]=i.createRenderbuffer(),At(x.__webglDepthbuffer[G],A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,he)}}else{const G=A.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),At(x.__webglDepthbuffer,A,!1);else{const j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,he)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(A,x,z){const G=n.get(A);x!==void 0&&De(G.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&et(A)}function it(A){const x=A.texture,z=n.get(A),G=n.get(x);A.addEventListener("dispose",b);const j=A.textures,he=A.isWebGLCubeRenderTarget===!0,me=j.length>1;if(me||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=x.version,a.memory.textures++),he){z.__webglFramebuffer=[];for(let P=0;P<6;P++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[P]=[];for(let X=0;X<x.mipmaps.length;X++)z.__webglFramebuffer[P][X]=i.createFramebuffer()}else z.__webglFramebuffer[P]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let P=0;P<x.mipmaps.length;P++)z.__webglFramebuffer[P]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(me)for(let P=0,X=j.length;P<X;P++){const oe=n.get(j[P]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Lt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let P=0;P<j.length;P++){const X=j[P];z.__webglColorRenderbuffer[P]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[P]);const oe=r.convert(X.format,X.colorSpace),we=r.convert(X.type),ce=v(X.internalFormat,oe,we,X.normalized,X.colorSpace,A.isXRRenderTarget===!0),fe=wt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ce,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+P,i.RENDERBUFFER,z.__webglColorRenderbuffer[P])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),At(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,x);for(let P=0;P<6;P++)if(x.mipmaps&&x.mipmaps.length>0)for(let X=0;X<x.mipmaps.length;X++)De(z.__webglFramebuffer[P][X],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,X);else De(z.__webglFramebuffer[P],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);g(x)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let P=0,X=j.length;P<X;P++){const oe=j[P],we=n.get(oe);let ce=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ce=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,we.__webglTexture),Qe(ce,oe),De(z.__webglFramebuffer,A,oe,i.COLOR_ATTACHMENT0+P,ce,0),g(oe)&&M(ce)}t.unbindTexture()}else{let P=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,G.__webglTexture),Qe(P,x),x.mipmaps&&x.mipmaps.length>0)for(let X=0;X<x.mipmaps.length;X++)De(z.__webglFramebuffer[X],A,x,i.COLOR_ATTACHMENT0,P,X);else De(z.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,P,0);g(x)&&M(P),t.unbindTexture()}A.depthBuffer&&et(A)}function Rt(A){const x=A.textures;for(let z=0,G=x.length;z<G;z++){const j=x[z];if(g(j)){const he=w(A),me=n.get(j).__webglTexture;t.bindTexture(he,me),M(he),t.unbindTexture()}}}const Bt=[],zt=[];function Ct(A){if(A.samples>0){if(Lt(A)===!1){const x=A.textures,z=A.width,G=A.height;let j=i.COLOR_BUFFER_BIT;const he=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(A),P=x.length>1;if(P)for(let oe=0;oe<x.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);const X=A.texture.mipmaps;X&&X.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let oe=0;oe<x.length;oe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),P){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[oe]);const we=n.get(x[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,z,G,0,0,z,G,j,i.NEAREST),l===!0&&(Bt.length=0,zt.length=0,Bt.push(i.COLOR_ATTACHMENT0+oe),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Bt.push(he),zt.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,zt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),P)for(let oe=0;oe<x.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,me.__webglColorRenderbuffer[oe]);const we=n.get(x[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function wt(A){return Math.min(s.maxSamples,A.samples)}function Lt(A){const x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function U(A){const x=a.render.frame;u.get(A)!==x&&(u.set(A,x),A.update())}function Jt(A,x){const z=A.colorSpace,G=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Ln&&z!==Yi&&(tt.getTransfer(z)===dt?(G!==Fn||j!==An)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",z)),x}function ct(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.getTextureUnits=Q,this.setTextureUnits=H,this.setTexture2D=ie,this.setTexture2DArray=ee,this.setTexture3D=ge,this.setTextureCube=xe,this.rebindTextures=at,this.setupRenderTarget=it,this.updateRenderTargetMipmap=Rt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=De,this.useMultisampledRTT=Lt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function SM(i,e){function t(n,s=Yi){let r;const a=tt.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Pu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Du)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ap)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rp)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ep)return i.BYTE;if(n===Tp)return i.SHORT;if(n===Zr)return i.UNSIGNED_SHORT;if(n===Iu)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Ii)return i.HALF_FLOAT;if(n===Cp)return i.ALPHA;if(n===Lp)return i.RGB;if(n===Fn)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===Nu)return i.RED;if(n===ku)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===Uu)return i.RG_INTEGER;if(n===Fu)return i.RGBA_INTEGER;if(n===oo||n===lo||n===co||n===uo)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ic||n===Pc||n===Dc||n===Nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===Uc||n===Fc||n===Oc||n===Bc||n===go||n===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kc||n===Uc)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oc)return r.COMPRESSED_R11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===go)return r.COMPRESSED_RG11_EAC;if(n===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc||n===Kc||n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===Jc||n===jc||n===Qc||n===eu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Gc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$c)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eu)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tu||n===nu||n===iu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===tu)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===iu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===su||n===ru||n===_o||n===au)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===su)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ru)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===au)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const EM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TM=`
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

}`;class AM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new qp(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new vn({vertexShader:EM,fragmentShader:TM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class RM extends Ms{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,m=null;const _=typeof XRWebGLBinding<"u",f=new AM,g={},M=t.getContextAttributes();let w=null,v=null;const S=[],E=[],L=new Ke;let b=null;const T=new cn;T.viewport=new xt;const N=new cn;N.viewport=new xt;const R=[T,N],D=new C_;let J=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ue=S[te];return ue===void 0&&(ue=new hl,S[te]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(te){let ue=S[te];return ue===void 0&&(ue=new hl,S[te]=ue),ue.getGripSpace()},this.getHand=function(te){let ue=S[te];return ue===void 0&&(ue=new hl,S[te]=ue),ue.getHandSpace()};function H(te){const ue=E.indexOf(te.inputSource);if(ue===-1)return;const ae=S[ue];ae!==void 0&&(ae.update(te.inputSource,te.frame,c||a),ae.dispatchEvent({type:te.type,data:te.inputSource}))}function $(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",q);for(let te=0;te<S.length;te++){const ue=E[te];ue!==null&&(E[te]=null,S[te].disconnect(ue))}J=null,Q=null,f.reset();for(const te in g)delete g[te];e.setRenderTarget(w),p=null,d=null,h=null,s=null,v=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",$),s.addEventListener("inputsourceschange",q),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(L),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Be=null,Ge=null;M.depth&&(Ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=M.stencil?ms:Pi,Be=M.stencil?Jr:ui);const De={colorFormat:t.RGBA8,depthFormat:Ge,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(De),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new li(d.textureWidth,d.textureHeight,{format:Fn,type:An,depthTexture:new cr(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ae={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new li(p.framebufferWidth,p.framebufferHeight,{format:Fn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function q(te){for(let ue=0;ue<te.removed.length;ue++){const ae=te.removed[ue],Be=E.indexOf(ae);Be>=0&&(E[Be]=null,S[Be].disconnect(ae))}for(let ue=0;ue<te.added.length;ue++){const ae=te.added[ue];let Be=E.indexOf(ae);if(Be===-1){for(let De=0;De<S.length;De++)if(De>=E.length){E.push(ae),Be=De;break}else if(E[De]===null){E[De]=ae,Be=De;break}if(Be===-1)break}const Ge=S[Be];Ge&&Ge.connect(ae)}}const ie=new F,ee=new F;function ge(te,ue,ae){ie.setFromMatrixPosition(ue.matrixWorld),ee.setFromMatrixPosition(ae.matrixWorld);const Be=ie.distanceTo(ee),Ge=ue.projectionMatrix.elements,De=ae.projectionMatrix.elements,At=Ge[14]/(Ge[10]-1),Ve=Ge[14]/(Ge[10]+1),et=(Ge[9]+1)/Ge[5],at=(Ge[9]-1)/Ge[5],it=(Ge[8]-1)/Ge[0],Rt=(De[8]+1)/De[0],Bt=At*it,zt=At*Rt,Ct=Be/(-it+Rt),wt=Ct*-it;if(ue.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(wt),te.translateZ(Ct),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Ge[10]===-1)te.projectionMatrix.copy(ue.projectionMatrix),te.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const Lt=At+Ct,U=Ve+Ct,Jt=Bt-wt,ct=zt+(Be-wt),A=et*Ve/U*Lt,x=at*Ve/U*Lt;te.projectionMatrix.makePerspective(Jt,ct,A,x,Lt,U),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function xe(te,ue){ue===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ue.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ue=te.near,ae=te.far;f.texture!==null&&(f.depthNear>0&&(ue=f.depthNear),f.depthFar>0&&(ae=f.depthFar)),D.near=N.near=T.near=ue,D.far=N.far=T.far=ae,(J!==D.near||Q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),J=D.near,Q=D.far),D.layers.mask=te.layers.mask|6,T.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;const Be=te.parent,Ge=D.cameras;xe(D,Be);for(let De=0;De<Ge.length;De++)xe(Ge[De],Be);Ge.length===2?ge(D,T,N):D.projectionMatrix.copy(T.projectionMatrix),Se(te,D,Be)};function Se(te,ue,ae){ae===null?te.matrix.copy(ue.matrixWorld):(te.matrix.copy(ae.matrixWorld),te.matrix.invert(),te.matrix.multiply(ue.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ue.projectionMatrix),te.projectionMatrixInverse.copy(ue.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=or*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(te){return g[te]};let rt=null;function gt(te,ue){if(u=ue.getViewerPose(c||a),m=ue,u!==null){const ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Be=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,Be=!0);for(let Ve=0;Ve<ae.length;Ve++){const et=ae[Ve];let at=null;if(p!==null)at=p.getViewport(et);else{const Rt=h.getViewSubImage(d,et);at=Rt.viewport,Ve===0&&(e.setRenderTargetTextures(v,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(v))}let it=R[Ve];it===void 0&&(it=new cn,it.layers.enable(Ve),it.viewport=new xt,R[Ve]=it),it.matrix.fromArray(et.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(et.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(at.x,at.y,at.width,at.height),Ve===0&&(D.matrix.copy(it.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Be===!0&&D.cameras.push(it)}const Ge=s.enabledFeatures;if(Ge&&Ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const Ve=h.getDepthInformation(ae[0]);Ve&&Ve.isValid&&Ve.texture&&f.init(Ve,s.renderState)}if(Ge&&Ge.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Ve=0;Ve<ae.length;Ve++){const et=ae[Ve].camera;if(et){let at=g[et];at||(at=new qp,g[et]=at);const it=h.getCameraImage(et);at.sourceTexture=it}}}}for(let ae=0;ae<S.length;ae++){const Be=E[ae],Ge=S[ae];Be!==null&&Ge!==void 0&&Ge.update(Be,ue,c||a)}rt&&rt(te,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),m=null}const Qe=new jp;Qe.setAnimationLoop(gt),this.setAnimationLoop=function(te){rt=te},this.dispose=function(){}}}const CM=new qe,rm=new We;rm.set(-1,0,0,0,1,0,0,0,1);function LM(i,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function n(f,g){g.color.getRGB(f.fogColor.value,Yp(i)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function s(f,g,M,w,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(f,g):g.isMeshLambertMaterial?(r(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(f,g),h(f,g)):g.isMeshPhongMaterial?(r(f,g),u(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(f,g),d(f,g),g.isMeshPhysicalMaterial&&p(f,g,v)):g.isMeshMatcapMaterial?(r(f,g),m(f,g)):g.isMeshDepthMaterial?r(f,g):g.isMeshDistanceMaterial?(r(f,g),_(f,g)):g.isMeshNormalMaterial?r(f,g):g.isLineBasicMaterial?(a(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?l(f,g,M,w):g.isSpriteMaterial?c(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===bn&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===bn&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);const M=e.get(g),w=M.envMap,v=M.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(rm),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function a(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function l(f,g,M,w){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*M,f.scale.value=w*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function c(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function u(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function h(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function d(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,M){f.ior.value=g.ior,g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function _(f,g){const M=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function IM(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){const E=S.program;n.uniformBlockBinding(v,E)}function c(v,S){let E=s[v.id];E===void 0&&(f(v),E=u(v),s[v.id]=E,v.addEventListener("dispose",M));const L=S.program;n.updateUBOMapping(v,L);const b=e.render.frame;r[v.id]!==b&&(d(v),r[v.id]=b)}function u(v){const S=h();v.__bindingPointIndex=S;const E=i.createBuffer(),L=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,L,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,E),E}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return ze("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const S=s[v.id],E=v.uniforms,L=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,T=E.length;b<T;b++){const N=E[b];if(Array.isArray(N))for(let R=0,D=N.length;R<D;R++)p(N[R],b,R,L);else p(N,b,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,S,E,L){if(_(v,S,E,L)===!0){const b=v.__offset,T=v.value;if(Array.isArray(T)){let N=0;for(let R=0;R<T.length;R++){const D=T[R],J=g(D);m(D,v.__data,N),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(T,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function m(v,S,E){typeof v=="number"||typeof v=="boolean"?S[0]=v:v.isMatrix3?(S[0]=v.elements[0],S[1]=v.elements[1],S[2]=v.elements[2],S[3]=0,S[4]=v.elements[3],S[5]=v.elements[4],S[6]=v.elements[5],S[7]=0,S[8]=v.elements[6],S[9]=v.elements[7],S[10]=v.elements[8],S[11]=0):ArrayBuffer.isView(v)?S.set(new v.constructor(v.buffer,v.byteOffset,S.length)):v.toArray(S,E)}function _(v,S,E,L){const b=v.value,T=S+"_"+E;if(L[T]===void 0)return typeof b=="number"||typeof b=="boolean"?L[T]=b:ArrayBuffer.isView(b)?L[T]=b.slice():L[T]=b.clone(),!0;{const N=L[T];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return L[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(N.equals(b)===!1)return N.copy(b),!0}}return!1}function f(v){const S=v.uniforms;let E=0;const L=16;for(let T=0,N=S.length;T<N;T++){const R=Array.isArray(S[T])?S[T]:[S[T]];for(let D=0,J=R.length;D<J;D++){const Q=R[D],H=Array.isArray(Q.value)?Q.value:[Q.value];for(let $=0,q=H.length;$<q;$++){const ie=H[$],ee=g(ie),ge=E%L,xe=ge%ee.boundary,Se=ge+xe;E+=xe,Se!==0&&L-Se<ee.storage&&(E+=L-Se),Q.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=E,E+=ee.storage}}}const b=E%L;return b>0&&(E+=L-b),v.__size=E,v.__cache={},this}function g(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",v),S}function M(v){const S=v.target;S.removeEventListener("dispose",M);const E=a.indexOf(S.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function w(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:w}}const PM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ei=null;function DM(){return ei===null&&(ei=new Gu(PM,16,16,vs,Ii),ei.name="DFG_LUT",ei.minFilter=qt,ei.magFilter=qt,ei.wrapS=kn,ei.wrapT=kn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}class NM{constructor(e={}){const{canvas:t=i0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=An}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=p,f=new Set([Fu,Uu,ku]),g=new Set([An,ui,Zr,Jr,Pu,Du]),M=new Uint32Array(4),w=new Int32Array(4),v=new F;let S=null,E=null;const L=[],b=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let R=!1,D=null,J=null,Q=null,H=null;this._outputColorSpace=Ft;let $=0,q=0,ie=null,ee=-1,ge=null;const xe=new xt,Se=new xt;let rt=null;const gt=new Fe(0);let Qe=0,te=t.width,ue=t.height,ae=1,Be=null,Ge=null;const De=new xt(0,0,te,ue),At=new xt(0,0,te,ue);let Ve=!1;const et=new Wu;let at=!1,it=!1;const Rt=new qe,Bt=new F,zt=new xt,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Lt(){return ie===null?ae:1}let U=n;function Jt(y,O){return t.getContext(y,O)}try{const y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lu}`),t.addEventListener("webglcontextlost",Nt,!1),t.addEventListener("webglcontextrestored",St,!1),t.addEventListener("webglcontextcreationerror",Zn,!1),U===null){const O="webgl2";if(U=Jt(O,y),U===null)throw Jt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(y){throw ze("WebGLRenderer: "+y.message),y}let ct,A,x,z,G,j,he,me,P,X,oe,we,ce,fe,Ne,Oe,He,k,pe,ne,_e,Me,re;function Ie(){ct=new Dv(U),ct.init(),_e=new SM(U,ct),A=new Ev(U,ct,e,_e),x=new MM(U,ct),A.reversedDepthBuffer&&d&&x.buffers.depth.setReversed(!0),J=U.createFramebuffer(),Q=U.createFramebuffer(),H=U.createFramebuffer(),z=new Uv(U),G=new lM,j=new wM(U,ct,x,G,A,_e,z),he=new Pv(N),me=new z_(U),Me=new wv(U,me),P=new Nv(U,me,z,Me),X=new Ov(U,P,me,Me,z),k=new Fv(U,A,j),Ne=new Tv(G),oe=new oM(N,he,ct,A,Me,Ne),we=new LM(N,G),ce=new uM,fe=new gM(ct),He=new Mv(N,he,x,X,m,l),Oe=new yM(N,X,A),re=new IM(U,z,A,x),pe=new Sv(U,ct,z),ne=new kv(U,ct,z),z.programs=oe.programs,N.capabilities=A,N.extensions=ct,N.properties=G,N.renderLists=ce,N.shadowMap=Oe,N.state=x,N.info=z}Ie(),_!==An&&(T=new zv(_,t.width,t.height,o,s,r));const Ce=new RM(N,U);this.xr=Ce,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const y=ct.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=ct.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(y){y!==void 0&&(ae=y,this.setSize(te,ue,!1))},this.getSize=function(y){return y.set(te,ue)},this.setSize=function(y,O,Y=!0){if(Ce.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}te=y,ue=O,t.width=Math.floor(y*ae),t.height=Math.floor(O*ae),Y===!0&&(t.style.width=y+"px",t.style.height=O+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,y,O)},this.getDrawingBufferSize=function(y){return y.set(te*ae,ue*ae).floor()},this.setDrawingBufferSize=function(y,O,Y){te=y,ue=O,ae=Y,t.width=Math.floor(y*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,y,O)},this.setEffects=function(y){if(_===An){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let O=0;O<y.length;O++)if(y[O].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(xe)},this.getViewport=function(y){return y.copy(De)},this.setViewport=function(y,O,Y,V){y.isVector4?De.set(y.x,y.y,y.z,y.w):De.set(y,O,Y,V),x.viewport(xe.copy(De).multiplyScalar(ae).round())},this.getScissor=function(y){return y.copy(At)},this.setScissor=function(y,O,Y,V){y.isVector4?At.set(y.x,y.y,y.z,y.w):At.set(y,O,Y,V),x.scissor(Se.copy(At).multiplyScalar(ae).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(y){x.setScissorTest(Ve=y)},this.setOpaqueSort=function(y){Be=y},this.setTransparentSort=function(y){Ge=y},this.getClearColor=function(y){return y.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(y=!0,O=!0,Y=!0){let V=0;if(y){let W=!1;if(ie!==null){const ye=ie.texture.format;W=f.has(ye)}if(W){const ye=ie.texture.type,Ae=g.has(ye),ve=He.getClearColor(),Le=He.getClearAlpha(),ke=ve.r,Xe=ve.g,Ze=ve.b;Ae?(M[0]=ke,M[1]=Xe,M[2]=Ze,M[3]=Le,U.clearBufferuiv(U.COLOR,0,M)):(w[0]=ke,w[1]=Xe,w[2]=Ze,w[3]=Le,U.clearBufferiv(U.COLOR,0,w))}else V|=U.COLOR_BUFFER_BIT}O&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),D=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Nt,!1),t.removeEventListener("webglcontextrestored",St,!1),t.removeEventListener("webglcontextcreationerror",Zn,!1),He.dispose(),ce.dispose(),fe.dispose(),G.dispose(),he.dispose(),X.dispose(),Me.dispose(),re.dispose(),oe.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Sh),Ce.removeEventListener("sessionend",Eh),ts.stop()};function Nt(y){y.preventDefault(),bo("WebGLRenderer: Context Lost."),R=!0}function St(){bo("WebGLRenderer: Context Restored."),R=!1;const y=z.autoReset,O=Oe.enabled,Y=Oe.autoUpdate,V=Oe.needsUpdate,W=Oe.type;Ie(),z.autoReset=y,Oe.enabled=O,Oe.autoUpdate=Y,Oe.needsUpdate=V,Oe.type=W}function Zn(y){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Jn(y){const O=y.target;O.removeEventListener("dispose",Jn),hg(O)}function hg(y){dg(y),G.remove(y)}function dg(y){const O=G.get(y).programs;O!==void 0&&(O.forEach(function(Y){oe.releaseProgram(Y)}),y.isShaderMaterial&&oe.releaseShaderCache(y))}this.renderBufferDirect=function(y,O,Y,V,W,ye){O===null&&(O=Ct);const Ae=W.isMesh&&W.matrixWorld.determinantAffine()<0,ve=mg(y,O,Y,V,W);x.setMaterial(V,Ae);let Le=Y.index,ke=1;if(V.wireframe===!0){if(Le=P.getWireframeAttribute(Y),Le===void 0)return;ke=2}const Xe=Y.drawRange,Ze=Y.attributes.position;let Ue=Xe.start*ke,_t=(Xe.start+Xe.count)*ke;ye!==null&&(Ue=Math.max(Ue,ye.start*ke),_t=Math.min(_t,(ye.start+ye.count)*ke)),Le!==null?(Ue=Math.max(Ue,0),_t=Math.min(_t,Le.count)):Ze!=null&&(Ue=Math.max(Ue,0),_t=Math.min(_t,Ze.count));const Ht=_t-Ue;if(Ht<0||Ht===1/0)return;Me.setup(W,V,ve,Y,Le);let kt,bt=pe;if(Le!==null&&(kt=me.get(Le),bt=ne,bt.setIndex(kt)),W.isMesh)V.wireframe===!0?(x.setLineWidth(V.wireframeLinewidth*Lt()),bt.setMode(U.LINES)):bt.setMode(U.TRIANGLES);else if(W.isLine){let an=V.linewidth;an===void 0&&(an=1),x.setLineWidth(an*Lt()),W.isLineSegments?bt.setMode(U.LINES):W.isLineLoop?bt.setMode(U.LINE_LOOP):bt.setMode(U.LINE_STRIP)}else W.isPoints?bt.setMode(U.POINTS):W.isSprite&&bt.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))bt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const an=W._multiDrawStarts,Te=W._multiDrawCounts,Mn=W._multiDrawCount,ot=Le?me.get(Le).bytesPerElement:1,In=G.get(V).currentProgram.getUniforms();for(let jn=0;jn<Mn;jn++)In.setValue(U,"_gl_DrawID",jn),bt.render(an[jn]/ot,Te[jn])}else if(W.isInstancedMesh)bt.renderInstances(Ue,Ht,W.count);else if(Y.isInstancedBufferGeometry){const an=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Te=Math.min(Y.instanceCount,an);bt.renderInstances(Ue,Ht,Te)}else bt.render(Ue,Ht)};function wh(y,O,Y){y.transparent===!0&&y.side===Tn&&y.forceSinglePass===!1?(y.side=bn,y.needsUpdate=!0,ma(y,O,Y),y.side=Li,y.needsUpdate=!0,ma(y,O,Y),y.side=Tn):ma(y,O,Y)}this.compile=function(y,O,Y=null){Y===null&&(Y=y),E=fe.get(Y),E.init(O),b.push(E),Y.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),y!==Y&&y.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(E.pushLight(W),W.castShadow&&E.pushShadow(W))}),E.setupLights();const V=new Set;return y.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const ye=W.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){const ve=ye[Ae];wh(ve,Y,W),V.add(ve)}else wh(ye,Y,W),V.add(ye)}),E=b.pop(),V},this.compileAsync=function(y,O,Y=null){const V=this.compile(y,O,Y);return new Promise(W=>{function ye(){if(V.forEach(function(Ae){G.get(Ae).currentProgram.isReady()&&V.delete(Ae)}),V.size===0){W(y);return}setTimeout(ye,10)}ct.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let tl=null;function fg(y){tl&&tl(y)}function Sh(){ts.stop()}function Eh(){ts.start()}const ts=new jp;ts.setAnimationLoop(fg),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(y){tl=y,Ce.setAnimationLoop(y),y===null?ts.stop():ts.start()},Ce.addEventListener("sessionstart",Sh),Ce.addEventListener("sessionend",Eh),this.render=function(y,O){if(O!==void 0&&O.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(y,O);const Y=Ce.enabled===!0&&Ce.isPresenting===!0,V=T!==null&&(ie===null||Y)&&T.begin(N,ie);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(O),O=Ce.getCamera()),y.isScene===!0&&y.onBeforeRender(N,y,O,ie),E=fe.get(y,b.length),E.init(O),E.state.textureUnits=j.getTextureUnits(),b.push(E),Rt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),et.setFromProjectionMatrix(Rt,ai,O.reversedDepth),it=this.localClippingEnabled,at=Ne.init(this.clippingPlanes,it),S=ce.get(y,L.length),S.init(),L.push(S),Ce.enabled===!0&&Ce.isPresenting===!0){const Ae=N.xr.getDepthSensingMesh();Ae!==null&&nl(Ae,O,-1/0,N.sortObjects)}nl(y,O,0,N.sortObjects),S.finish(),N.sortObjects===!0&&S.sort(Be,Ge,O.reversedDepth),wt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,wt&&He.addToRenderList(S,y),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),at===!0&&Ne.beginShadows();const W=E.state.shadowsArray;if(Oe.render(W,y,O),at===!0&&Ne.endShadows(),(V&&T.hasRenderPass())===!1){const Ae=S.opaque,ve=S.transmissive;if(E.setupLights(),O.isArrayCamera){const Le=O.cameras;if(ve.length>0)for(let ke=0,Xe=Le.length;ke<Xe;ke++){const Ze=Le[ke];Ah(Ae,ve,y,Ze)}wt&&He.render(y);for(let ke=0,Xe=Le.length;ke<Xe;ke++){const Ze=Le[ke];Th(S,y,Ze,Ze.viewport)}}else ve.length>0&&Ah(Ae,ve,y,O),wt&&He.render(y),Th(S,y,O)}ie!==null&&q===0&&(j.updateMultisampleRenderTarget(ie),j.updateRenderTargetMipmap(ie)),V&&T.end(N),y.isScene===!0&&y.onAfterRender(N,y,O),Me.resetDefaultState(),ee=-1,ge=null,b.pop(),b.length>0?(E=b[b.length-1],j.setTextureUnits(E.state.textureUnits),at===!0&&Ne.setGlobalState(N.clippingPlanes,E.state.camera)):E=null,L.pop(),L.length>0?S=L[L.length-1]:S=null,D!==null&&D.renderEnd()};function nl(y,O,Y,V){if(y.visible===!1)return;if(y.layers.test(O.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(O);else if(y.isLightProbeGrid)E.pushLightProbeGrid(y);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||et.intersectsSprite(y)){V&&zt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Rt);const Ae=X.update(y),ve=y.material;ve.visible&&S.push(y,Ae,ve,Y,zt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||et.intersectsObject(y))){const Ae=X.update(y),ve=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),zt.copy(y.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),zt.copy(Ae.boundingSphere.center)),zt.applyMatrix4(y.matrixWorld).applyMatrix4(Rt)),Array.isArray(ve)){const Le=Ae.groups;for(let ke=0,Xe=Le.length;ke<Xe;ke++){const Ze=Le[ke],Ue=ve[Ze.materialIndex];Ue&&Ue.visible&&S.push(y,Ae,Ue,Y,zt.z,Ze)}}else ve.visible&&S.push(y,Ae,ve,Y,zt.z,null)}}const ye=y.children;for(let Ae=0,ve=ye.length;Ae<ve;Ae++)nl(ye[Ae],O,Y,V)}function Th(y,O,Y,V){const{opaque:W,transmissive:ye,transparent:Ae}=y;E.setupLightsView(Y),at===!0&&Ne.setGlobalState(N.clippingPlanes,Y),V&&x.viewport(xe.copy(V)),W.length>0&&pa(W,O,Y),ye.length>0&&pa(ye,O,Y),Ae.length>0&&pa(Ae,O,Y),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function Ah(y,O,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[V.id]===void 0){const Ue=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[V.id]=new li(1,1,{generateMipmaps:!0,type:Ue?Ii:An,minFilter:Ei,samples:Math.max(4,A.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const ye=E.state.transmissionRenderTarget[V.id],Ae=V.viewport||xe;ye.setSize(Ae.z*N.transmissionResolutionScale,Ae.w*N.transmissionResolutionScale);const ve=N.getRenderTarget(),Le=N.getActiveCubeFace(),ke=N.getActiveMipmapLevel();N.setRenderTarget(ye),N.getClearColor(gt),Qe=N.getClearAlpha(),Qe<1&&N.setClearColor(16777215,.5),N.clear(),wt&&He.render(Y);const Xe=N.toneMapping;N.toneMapping=oi;const Ze=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),E.setupLightsView(V),at===!0&&Ne.setGlobalState(N.clippingPlanes,V),pa(y,Y,V),j.updateMultisampleRenderTarget(ye),j.updateRenderTargetMipmap(ye),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let _t=0,Ht=O.length;_t<Ht;_t++){const kt=O[_t],{object:bt,geometry:an,material:Te,group:Mn}=kt;if(Te.side===Tn&&bt.layers.test(V.layers)){const ot=Te.side;Te.side=bn,Te.needsUpdate=!0,Rh(bt,Y,V,an,Te,Mn),Te.side=ot,Te.needsUpdate=!0,Ue=!0}}Ue===!0&&(j.updateMultisampleRenderTarget(ye),j.updateRenderTargetMipmap(ye))}N.setRenderTarget(ve,Le,ke),N.setClearColor(gt,Qe),Ze!==void 0&&(V.viewport=Ze),N.toneMapping=Xe}function pa(y,O,Y){const V=O.isScene===!0?O.overrideMaterial:null;for(let W=0,ye=y.length;W<ye;W++){const Ae=y[W],{object:ve,geometry:Le,group:ke}=Ae;let Xe=Ae.material;Xe.allowOverride===!0&&V!==null&&(Xe=V),ve.layers.test(Y.layers)&&Rh(ve,O,Y,Le,Xe,ke)}}function Rh(y,O,Y,V,W,ye){y.onBeforeRender(N,O,Y,V,W,ye),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),W.onBeforeRender(N,O,Y,V,y,ye),W.transparent===!0&&W.side===Tn&&W.forceSinglePass===!1?(W.side=bn,W.needsUpdate=!0,N.renderBufferDirect(Y,O,V,W,y,ye),W.side=Li,W.needsUpdate=!0,N.renderBufferDirect(Y,O,V,W,y,ye),W.side=Tn):N.renderBufferDirect(Y,O,V,W,y,ye),y.onAfterRender(N,O,Y,V,W,ye)}function ma(y,O,Y){O.isScene!==!0&&(O=Ct);const V=G.get(y),W=E.state.lights,ye=E.state.shadowsArray,Ae=W.state.version,ve=oe.getParameters(y,W.state,ye,O,Y,E.state.lightProbeGridArray),Le=oe.getProgramCacheKey(ve);let ke=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?O.environment:null,V.fog=O.fog;const Xe=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=he.get(y.envMap||V.environment,Xe),V.envMapRotation=V.environment!==null&&y.envMap===null?O.environmentRotation:y.envMapRotation,ke===void 0&&(y.addEventListener("dispose",Jn),ke=new Map,V.programs=ke);let Ze=ke.get(Le);if(Ze!==void 0){if(V.currentProgram===Ze&&V.lightsStateVersion===Ae)return Lh(y,ve),Ze}else ve.uniforms=oe.getUniforms(y),D!==null&&y.isNodeMaterial&&D.build(y,Y,ve),y.onBeforeCompile(ve,N),Ze=oe.acquireProgram(ve,Le),ke.set(Le,Ze),V.uniforms=ve.uniforms;const Ue=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ue.clippingPlanes=Ne.uniform),Lh(y,ve),V.needsLights=_g(y),V.lightsStateVersion=Ae,V.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.lightProbe.value=W.state.probe,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),V.lightProbeGrid=E.state.lightProbeGridArray.length>0,V.currentProgram=Ze,V.uniformsList=null,Ze}function Ch(y){if(y.uniformsList===null){const O=y.currentProgram.getUniforms();y.uniformsList=ho.seqWithValue(O.seq,y.uniforms)}return y.uniformsList}function Lh(y,O){const Y=G.get(y);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function pg(y,O){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;v.setFromMatrixPosition(O.matrixWorld);for(let Y=0,V=y.length;Y<V;Y++){const W=y[Y];if(W.texture!==null&&W.boundingBox.containsPoint(v))return W}return null}function mg(y,O,Y,V,W){O.isScene!==!0&&(O=Ct),j.resetTextureUnits();const ye=O.fog,Ae=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?O.environment:null,ve=ie===null?N.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:tt.workingColorSpace,Le=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,ke=he.get(V.envMap||Ae,Le),Xe=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ze=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ue=!!Y.morphAttributes.position,_t=!!Y.morphAttributes.normal,Ht=!!Y.morphAttributes.color;let kt=oi;V.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(kt=N.toneMapping);const bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,an=bt!==void 0?bt.length:0,Te=G.get(V),Mn=E.state.lights;if(at===!0&&(it===!0||y!==ge)){const Et=y===ge&&V.id===ee;Ne.setState(V,y,Et)}let ot=!1;V.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Mn.state.version||Te.outputColorSpace!==ve||W.isBatchedMesh&&Te.batching===!1||!W.isBatchedMesh&&Te.batching===!0||W.isBatchedMesh&&Te.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Te.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Te.instancing===!1||!W.isInstancedMesh&&Te.instancing===!0||W.isSkinnedMesh&&Te.skinning===!1||!W.isSkinnedMesh&&Te.skinning===!0||W.isInstancedMesh&&Te.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Te.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Te.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Te.instancingMorph===!1&&W.morphTexture!==null||Te.envMap!==ke||V.fog===!0&&Te.fog!==ye||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Ne.numPlanes||Te.numIntersection!==Ne.numIntersection)||Te.vertexAlphas!==Xe||Te.vertexTangents!==Ze||Te.morphTargets!==Ue||Te.morphNormals!==_t||Te.morphColors!==Ht||Te.toneMapping!==kt||Te.morphTargetsCount!==an||!!Te.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(ot=!0):(ot=!0,Te.__version=V.version);let In=Te.currentProgram;ot===!0&&(In=ma(V,O,W),D&&V.isNodeMaterial&&D.onUpdateProgram(V,In,Te));let jn=!1,Fi=!1,Es=!1;const vt=In.getUniforms(),Gt=Te.uniforms;if(x.useProgram(In.program)&&(jn=!0,Fi=!0,Es=!0),V.id!==ee&&(ee=V.id,Fi=!0),Te.needsLights){const Et=pg(E.state.lightProbeGridArray,W);Te.lightProbeGrid!==Et&&(Te.lightProbeGrid=Et,Fi=!0)}if(jn||ge!==y){x.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),vt.setValue(U,"projectionMatrix",y.projectionMatrix),vt.setValue(U,"viewMatrix",y.matrixWorldInverse);const Bi=vt.map.cameraPosition;Bi!==void 0&&Bi.setValue(U,Bt.setFromMatrixPosition(y.matrixWorld)),A.logarithmicDepthBuffer&&vt.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&vt.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),ge!==y&&(ge=y,Fi=!0,Es=!0)}if(Te.needsLights&&(Mn.state.directionalShadowMap.length>0&&vt.setValue(U,"directionalShadowMap",Mn.state.directionalShadowMap,j),Mn.state.spotShadowMap.length>0&&vt.setValue(U,"spotShadowMap",Mn.state.spotShadowMap,j),Mn.state.pointShadowMap.length>0&&vt.setValue(U,"pointShadowMap",Mn.state.pointShadowMap,j)),W.isSkinnedMesh){vt.setOptional(U,W,"bindMatrix"),vt.setOptional(U,W,"bindMatrixInverse");const Et=W.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),vt.setValue(U,"boneTexture",Et.boneTexture,j))}W.isBatchedMesh&&(vt.setOptional(U,W,"batchingTexture"),vt.setValue(U,"batchingTexture",W._matricesTexture,j),vt.setOptional(U,W,"batchingIdTexture"),vt.setValue(U,"batchingIdTexture",W._indirectTexture,j),vt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&vt.setValue(U,"batchingColorTexture",W._colorsTexture,j));const Oi=Y.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&k.update(W,Y,In),(Fi||Te.receiveShadow!==W.receiveShadow)&&(Te.receiveShadow=W.receiveShadow,vt.setValue(U,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&O.environment!==null&&(Gt.envMapIntensity.value=O.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=DM()),Fi){if(vt.setValue(U,"toneMappingExposure",N.toneMappingExposure),Te.needsLights&&gg(Gt,Es),ye&&V.fog===!0&&we.refreshFogUniforms(Gt,ye),we.refreshMaterialUniforms(Gt,V,ae,ue,E.state.transmissionRenderTarget[y.id]),Te.needsLights&&Te.lightProbeGrid){const Et=Te.lightProbeGrid;Gt.probesSH.value=Et.texture,Gt.probesMin.value.copy(Et.boundingBox.min),Gt.probesMax.value.copy(Et.boundingBox.max),Gt.probesResolution.value.copy(Et.resolution)}ho.upload(U,Ch(Te),Gt,j)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ho.upload(U,Ch(Te),Gt,j),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&vt.setValue(U,"center",W.center),vt.setValue(U,"modelViewMatrix",W.modelViewMatrix),vt.setValue(U,"normalMatrix",W.normalMatrix),vt.setValue(U,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){const Et=V.uniformsGroups;for(let Bi=0,Ts=Et.length;Bi<Ts;Bi++){const Ih=Et[Bi];re.update(Ih,In),re.bind(Ih,In)}}return In}function gg(y,O){y.ambientLightColor.needsUpdate=O,y.lightProbe.needsUpdate=O,y.directionalLights.needsUpdate=O,y.directionalLightShadows.needsUpdate=O,y.pointLights.needsUpdate=O,y.pointLightShadows.needsUpdate=O,y.spotLights.needsUpdate=O,y.spotLightShadows.needsUpdate=O,y.rectAreaLights.needsUpdate=O,y.hemisphereLights.needsUpdate=O}function _g(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(y,O,Y){const V=G.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),G.get(y.texture).__webglTexture=O,G.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,O){const Y=G.get(y);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(y,O=0,Y=0){ie=y,$=O,q=Y;let V=null,W=!1,ye=!1;if(y){const ve=G.get(y);if(ve.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(U.FRAMEBUFFER,ve.__webglFramebuffer),xe.copy(y.viewport),Se.copy(y.scissor),rt=y.scissorTest,x.viewport(xe),x.scissor(Se),x.setScissorTest(rt),ee=-1;return}else if(ve.__webglFramebuffer===void 0)j.setupRenderTarget(y);else if(ve.__hasExternalTextures)j.rebindTextures(y,G.get(y.texture).__webglTexture,G.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Xe=y.depthTexture;if(ve.__boundDepthTexture!==Xe){if(Xe!==null&&G.has(Xe)&&(y.width!==Xe.image.width||y.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(y)}}const Le=y.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ye=!0);const ke=G.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(ke[O])?V=ke[O][Y]:V=ke[O],W=!0):y.samples>0&&j.useMultisampledRTT(y)===!1?V=G.get(y).__webglMultisampledFramebuffer:Array.isArray(ke)?V=ke[Y]:V=ke,xe.copy(y.viewport),Se.copy(y.scissor),rt=y.scissorTest}else xe.copy(De).multiplyScalar(ae).floor(),Se.copy(At).multiplyScalar(ae).floor(),rt=Ve;if(Y!==0&&(V=J),x.bindFramebuffer(U.FRAMEBUFFER,V)&&x.drawBuffers(y,V),x.viewport(xe),x.scissor(Se),x.setScissorTest(rt),W){const ve=G.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,ve.__webglTexture,Y)}else if(ye){const ve=O;for(let Le=0;Le<y.textures.length;Le++){const ke=G.get(y.textures[Le]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Le,ke.__webglTexture,Y,ve)}}else if(y!==null&&Y!==0){const ve=G.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ve.__webglTexture,Y)}ee=-1},this.readRenderTargetPixels=function(y,O,Y,V,W,ye,Ae,ve=0){if(!(y&&y.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=G.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){x.bindFramebuffer(U.FRAMEBUFFER,Le);try{const ke=y.textures[ve],Xe=ke.format,Ze=ke.type;if(y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ve),!A.textureFormatReadable(Xe)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!A.textureTypeReadable(Ze)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=y.width-V&&Y>=0&&Y<=y.height-W&&U.readPixels(O,Y,V,W,_e.convert(Xe),_e.convert(Ze),ye)}finally{const ke=ie!==null?G.get(ie).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(y,O,Y,V,W,ye,Ae,ve=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=G.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le)if(O>=0&&O<=y.width-V&&Y>=0&&Y<=y.height-W){x.bindFramebuffer(U.FRAMEBUFFER,Le);const ke=y.textures[ve],Xe=ke.format,Ze=ke.type;if(y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ve),!A.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!A.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ue),U.bufferData(U.PIXEL_PACK_BUFFER,ye.byteLength,U.STREAM_READ),U.readPixels(O,Y,V,W,_e.convert(Xe),_e.convert(Ze),0);const _t=ie!==null?G.get(ie).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,_t);const Ht=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await s0(U,Ht,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ue),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ye),U.deleteBuffer(Ue),U.deleteSync(Ht),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,O=null,Y=0){const V=Math.pow(2,-Y),W=Math.floor(y.image.width*V),ye=Math.floor(y.image.height*V),Ae=O!==null?O.x:0,ve=O!==null?O.y:0;j.setTexture2D(y,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Ae,ve,W,ye),x.unbindTexture()},this.copyTextureToTexture=function(y,O,Y=null,V=null,W=0,ye=0){let Ae,ve,Le,ke,Xe,Ze,Ue,_t,Ht;const kt=y.isCompressedTexture?y.mipmaps[ye]:y.image;if(Y!==null)Ae=Y.max.x-Y.min.x,ve=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,ke=Y.min.x,Xe=Y.min.y,Ze=Y.isBox3?Y.min.z:0;else{const Gt=Math.pow(2,-W);Ae=Math.floor(kt.width*Gt),ve=Math.floor(kt.height*Gt),y.isDataArrayTexture?Le=kt.depth:y.isData3DTexture?Le=Math.floor(kt.depth*Gt):Le=1,ke=0,Xe=0,Ze=0}V!==null?(Ue=V.x,_t=V.y,Ht=V.z):(Ue=0,_t=0,Ht=0);const bt=_e.convert(O.format),an=_e.convert(O.type);let Te;O.isData3DTexture?(j.setTexture3D(O,0),Te=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(j.setTexture2DArray(O,0),Te=U.TEXTURE_2D_ARRAY):(j.setTexture2D(O,0),Te=U.TEXTURE_2D),x.activeTexture(U.TEXTURE0),x.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),x.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),x.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const Mn=x.getParameter(U.UNPACK_ROW_LENGTH),ot=x.getParameter(U.UNPACK_IMAGE_HEIGHT),In=x.getParameter(U.UNPACK_SKIP_PIXELS),jn=x.getParameter(U.UNPACK_SKIP_ROWS),Fi=x.getParameter(U.UNPACK_SKIP_IMAGES);x.pixelStorei(U.UNPACK_ROW_LENGTH,kt.width),x.pixelStorei(U.UNPACK_IMAGE_HEIGHT,kt.height),x.pixelStorei(U.UNPACK_SKIP_PIXELS,ke),x.pixelStorei(U.UNPACK_SKIP_ROWS,Xe),x.pixelStorei(U.UNPACK_SKIP_IMAGES,Ze);const Es=y.isDataArrayTexture||y.isData3DTexture,vt=O.isDataArrayTexture||O.isData3DTexture;if(y.isDepthTexture){const Gt=G.get(y),Oi=G.get(O),Et=G.get(Gt.__renderTarget),Bi=G.get(Oi.__renderTarget);x.bindFramebuffer(U.READ_FRAMEBUFFER,Et.__webglFramebuffer),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bi.__webglFramebuffer);for(let Ts=0;Ts<Le;Ts++)Es&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(y).__webglTexture,W,Ze+Ts),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,G.get(O).__webglTexture,ye,Ht+Ts)),U.blitFramebuffer(ke,Xe,Ae,ve,Ue,_t,Ae,ve,U.DEPTH_BUFFER_BIT,U.NEAREST);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||y.isRenderTargetTexture||G.has(y)){const Gt=G.get(y),Oi=G.get(O);x.bindFramebuffer(U.READ_FRAMEBUFFER,Q),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let Et=0;Et<Le;Et++)Es?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Gt.__webglTexture,W,Ze+Et):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Gt.__webglTexture,W),vt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oi.__webglTexture,ye,Ht+Et):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oi.__webglTexture,ye),W!==0?U.blitFramebuffer(ke,Xe,Ae,ve,Ue,_t,Ae,ve,U.COLOR_BUFFER_BIT,U.NEAREST):vt?U.copyTexSubImage3D(Te,ye,Ue,_t,Ht+Et,ke,Xe,Ae,ve):U.copyTexSubImage2D(Te,ye,Ue,_t,ke,Xe,Ae,ve);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vt?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Te,ye,Ue,_t,Ht,Ae,ve,Le,bt,an,kt.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,ye,Ue,_t,Ht,Ae,ve,Le,bt,kt.data):U.texSubImage3D(Te,ye,Ue,_t,Ht,Ae,ve,Le,bt,an,kt):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ye,Ue,_t,Ae,ve,bt,an,kt.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ye,Ue,_t,kt.width,kt.height,bt,kt.data):U.texSubImage2D(U.TEXTURE_2D,ye,Ue,_t,Ae,ve,bt,an,kt);x.pixelStorei(U.UNPACK_ROW_LENGTH,Mn),x.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ot),x.pixelStorei(U.UNPACK_SKIP_PIXELS,In),x.pixelStorei(U.UNPACK_SKIP_ROWS,jn),x.pixelStorei(U.UNPACK_SKIP_IMAGES,Fi),ye===0&&O.generateMipmaps&&U.generateMipmap(Te),x.unbindTexture()},this.initRenderTarget=function(y){G.get(y).__webglFramebuffer===void 0&&j.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?j.setTextureCube(y,0):y.isData3DTexture?j.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?j.setTexture2DArray(y,0):j.setTexture2D(y,0),x.unbindTexture()},this.resetState=function(){$=0,q=0,ie=null,x.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}function jd(i,e){if(e===Kg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ou||e===Ip){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===ou)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function kM(i){const e=new Map,t=new Map,n=i.clone();return am(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function am(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)am(i.children[n],e.children[n],t)}class UM extends br{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new HM(t)}),this.register(function(t){return new GM(t)}),this.register(function(t){return new JM(t)}),this.register(function(t){return new jM(t)}),this.register(function(t){return new QM(t)}),this.register(function(t){return new WM(t)}),this.register(function(t){return new KM(t)}),this.register(function(t){return new XM(t)}),this.register(function(t){return new qM(t)}),this.register(function(t){return new zM(t)}),this.register(function(t){return new YM(t)}),this.register(function(t){return new VM(t)}),this.register(function(t){return new ZM(t)}),this.register(function(t){return new $M(t)}),this.register(function(t){return new OM(t)}),this.register(function(t){return new Qd(t,je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Qd(t,je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ew(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Yr.extractUrlBase(e);a=Yr.resolveURL(c,this.path)}else a=Yr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Zp(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===om){try{a[je.KHR_BINARY_GLTF]=new tw(e)}catch(h){s&&s(h);return}r=JSON.parse(a[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new pw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case je.KHR_MATERIALS_UNLIT:a[h]=new BM;break;case je.KHR_DRACO_MESH_COMPRESSION:a[h]=new nw(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:a[h]=new iw;break;case je.KHR_MESH_QUANTIZATION:a[h]=new sw;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function FM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Vt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class OM{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new Fe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ln);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new T_(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new S_(u),c.distance=h;break;case"spot":c=new M_(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),si(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class BM{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(e,t,n){const s=[];e.color=new Fe(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Ln),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}}class zM{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class HM{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ke(r,r)}return Promise.all(s)}}class GM{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class VM{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class WM{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ln)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ft)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class KM{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class XM{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(r[0],r[1],r[2],Ln),Promise.all(s)}}class qM{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class YM{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(r[0],r[1],r[2],Ln),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ft)),Promise.all(s)}}class $M{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class ZM{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Vt(this.parser,e,this.name)!==null?pi:null}extendMaterialParams(e,t){const n=Vt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class JM{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class jM{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class QM{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Qd{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):a.ready.then(function(){const p=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}}class ew{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Dn.TRIANGLES&&c.mode!==Dn.TRIANGLE_STRIP&&c.mode!==Dn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(const m of h){const _=new qe,f=new F,g=new hi,M=new F(1,1,1),w=new Vp(m.geometry,m.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&f.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,v),l.SCALE&&M.fromBufferAttribute(l.SCALE,v),w.setMatrixAt(v,_.compose(f,g,M));for(const v in l)if(v==="_COLOR_0"){const S=l[v];w.instanceColor=new uu(S.array,S.itemSize,S.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);yt.prototype.copy.call(w,m),this.parser.assignFinalMaterial(w),p.push(w)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const om="glTF",Nr=12,ef={JSON:1313821514,BIN:5130562};class tw{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Nr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==om)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Nr,r=new DataView(e,Nr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===ef.JSON){const c=new Uint8Array(e,Nr+a,o);this.content=n.decode(c)}else if(l===ef.BIN){const c=Nr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class nw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const h=pu[u]||u.toLowerCase();o[h]=a[u]}for(const u in e.attributes){const h=pu[u]||u.toLowerCase();if(a[u]!==void 0){const d=n.accessors[e.attributes[u]],p=ir[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(const m in p.attributes){const _=p.attributes[m],f=l[m];f!==void 0&&(_.normalized=f)}h(p)},o,c,Ln,d)})})}}class iw{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class sw{constructor(){this.name=je.KHR_MESH_QUANTIZATION}}class lm extends gr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,h=(n-t)/u,d=h*h,p=d*h,m=e*c,_=m-c,f=-2*p+3*d,g=p-d,M=1-f,w=g-d+h;for(let v=0;v!==o;v++){const S=a[_+v+o],E=a[_+v+l]*u,L=a[m+v+o],b=a[m+v]*u;r[v]=M*S+w*E+f*L+g*b}return r}}const rw=new hi;class aw extends lm{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return rw.fromArray(r).normalize().toArray(r),r}}const Dn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tf={9728:ut,9729:qt,9984:Sp,9985:ao,9986:Vr,9987:Ei},nf={33071:kn,33648:mo,10497:Ji},Hl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},pu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Xi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ow={CUBICSPLINE:void 0,LINEAR:Qr,STEP:jr},Gl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new qu({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Li})),i.DefaultMaterial}function as(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function si(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cw(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function uw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hw(i){let e;const t=i.extensions&&i.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vl(t.attributes):e=i.indices+":"+Vl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Vl(i.targets[n]);return e}function Vl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function mu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const fw=new qe;class pw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new FM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new v_(this.options.manager):this.textureLoader=new A_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return as(r,o,s),si(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Yr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Hl[s.type],o=ir[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Dt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Hl[s.type],c=ir[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let _,f;if(p&&p!==h){const g=Math.floor(d/p),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let w=t.cache.get(M);w||(_=new c(o,g*p,s.count*p/u),w=new Bp(_,p/u),t.cache.add(M,w)),f=new na(w,l,d%p/u,m)}else o===null?_=new c(s.count*l):_=new c(o,d,s.count*l),f=new Dt(_,l,m);if(s.sparse!==void 0){const g=Hl.SCALAR,M=ir[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new M(a[1],w,s.sparse.count*g),E=new c(a[2],v,s.sparse.count*l);o!==null&&(f=new Dt(f.array.slice(),f.itemSize,f.normalized)),f.normalized=!1;for(let L=0,b=S.length;L<b;L++){const T=S[L];if(f.setX(T,E[L*l]),l>=2&&f.setY(T,E[L*l+1]),l>=3&&f.setZ(T,E[L*l+2]),l>=4&&f.setW(T,E[L*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}f.normalized=m}return f})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=tf[d.magFilter]||qt,u.minFilter=tf[d.minFilter]||Ei,u.wrapS=nf[d.wrapS]||Ji,u.wrapT=nf[d.wrapT]||Ji,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==ut&&u.minFilter!==qt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const d=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){const f=new Yt(_);f.needsUpdate=!0,d(f)}),t.load(Yr.resolveURL(h,r.path),m,void 0,p)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),si(h,a),h.userData.mimeType=a.mimeType||dw(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Kp,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Ku,Yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return qu}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[je.KHR_MATERIALS_UNLIT]){const h=s[je.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Fe(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ln),o.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,Ft)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Tn);const u=r.alphaMode||Gl.OPAQUE;if(u===Gl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Gl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==fn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ke(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==fn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==fn){const h=r.emissiveFactor;o.emissive=new Fe().setRGB(h[0],h[1],h[2],Ln)}return r.emissiveTexture!==void 0&&a!==fn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),si(h,r),t.associations.set(h,{materials:e}),r.extensions&&as(s,h,r),h})}createUniqueName(e){const t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return sf(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=hw(c),h=s[u];if(h)a.push(h.promise);else{let d;c.extensions&&c.extensions[je.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=sf(new pn,c,t),s[u]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?lw(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,m=u.length;p<m;p++){const _=u[p],f=a[p];let g;const M=c[p];if(f.mode===Dn.TRIANGLES||f.mode===Dn.TRIANGLE_STRIP||f.mode===Dn.TRIANGLE_FAN||f.mode===void 0)g=r.isSkinnedMesh===!0?new V0(_,M):new Ot(_,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),f.mode===Dn.TRIANGLE_STRIP?g.geometry=jd(g.geometry,Ip):f.mode===Dn.TRIANGLE_FAN&&(g.geometry=jd(g.geometry,ou));else if(f.mode===Dn.LINES)g=new Wp(_,M);else if(f.mode===Dn.LINE_STRIP)g=new Xu(_,M);else if(f.mode===Dn.LINE_LOOP)g=new $0(_,M);else if(f.mode===Dn.POINTS)g=new Z0(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+f.mode);Object.keys(g.geometry.morphAttributes).length>0&&uw(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),si(g,r),f.extensions&&as(s,g,f),t.assignFinalMaterial(g),h.push(g)}for(let p=0,m=h.length;p<m;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&as(s,h[0],r),h[0];const d=new Ti;r.extensions&&as(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,m=h.length;p<m;p++)d.add(h[p]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(M0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Wo(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),si(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const h=a[c];if(h){o.push(h);const d=new qe;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Vu(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const p=s.channels[h],m=s.samplers[p.sampler],_=p.target,f=_.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,M=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",f)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(m),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],p=h[1],m=h[2],_=h[3],f=h[4],g=[];for(let w=0,v=d.length;w<v;w++){const S=d[w],E=p[w],L=m[w],b=_[w],T=f[w];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const N=n._createAnimationTracks(S,E,L,b,T);if(N)for(let R=0;R<N.length;R++)g.push(N[R])}const M=new f_(r,void 0,g);return si(M,s),M})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,fw)});for(let p=0,m=h.length;p<m;p++)u.add(h[p]);if(u.userData.pivot!==void 0&&h.length>0){const p=u.userData.pivot,m=h[0];u.pivot=new F().fromArray(p),u.position.x-=p[0],u.position.y-=p[1],u.position.z-=p[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Gp:c.length>1?u=new Ti:c.length===1?u=c[0]:u=new yt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=a),si(u,r),r.extensions&&as(n,u,r),r.matrix!==void 0){const h=new qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Ti;n.name&&(r.name=s.createUniqueName(n.name)),si(r,n),n.extensions&&as(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,h=l.length;u<h;u++){const d=l[u];d.parent!==null?r.add(kM(d)):r.add(d)}const c=u=>{const h=new Map;for(const[d,p]of s.associations)(d instanceof Yn||d instanceof Yt)&&h.set(d,p);return u.traverse(d=>{const p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(p){p.morphTargetInfluences&&l.push(p.name?p.name:p.uuid)}Xi[r.path]===Xi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let u;switch(Xi[r.path]){case Xi.weights:u=ia;break;case Xi.rotation:u=sa;break;case Xi.translation:case Xi.scale:u=Mo;break;default:switch(n.itemSize){case 1:u=ia;break;case 2:case 3:default:u=Mo;break}break}const h=s.interpolation!==void 0?ow[s.interpolation]:Qr,d=this._getArrayFromAccessor(n);for(let p=0,m=l.length;p<m;p++){const _=new u(l[p]+"."+Xi[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=mu(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof sa?aw:lm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function mw(i,e,t){const n=e.attributes,s=new di;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){const u=mu(ir[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new F,l=new F;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],p=d.min,m=d.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),d.normalized){const _=mu(ir[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new fi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function sf(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=pu[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return tt.workingColorSpace!==Ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),si(i,e),mw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?cw(i,e.targets,t):i})}const gw=""+new URL("icons-1MDgmrzd.png",import.meta.url).href,_w=""+new URL("models-Byn2C4zu.glb",import.meta.url).href,Wl=16,xw=["leg_front_left","leg_front_right","leg_back_right","leg_back_left","leg_left","leg_right"];let ra=null,cm=null;function bw(i){const e=i.getAttribute("normal"),t=new Float32Array(e.count*3);for(let n=0;n<e.count;n++){const s=e.getY(n),r=s>.5?1:s<-.5?.55:Math.abs(e.getX(n))>.5?.72:.86;t.fill(r,n*3,n*3+3)}i.setAttribute("color",new Dt(t,3))}async function vw(){const i=new Image;i.src=gw;const[e]=await Promise.all([new UM().loadAsync(_w),i.decode()]),t=new Map;e.scene.traverse(n=>{if(!n.isMesh)return;const s=n.material;let r=t.get(s);r||(s.map&&(s.map.minFilter=ut,s.map.generateMipmaps=!1),r=new fn({map:s.map,alphaTest:.5,vertexColors:!0}),t.set(s,r)),n.material=r,bw(n.geometry)}),ra=e.scene,cm=i}function yw(i){const e=ra?.getObjectByName(i);return e?.isMesh?e.clone():null}function Mw(i,e,t){const n=ra?.getObjectByName(e)?.userData.icon;return typeof n!="number"?!1:(i.drawImage(cm,n*Wl,0,Wl,Wl,0,0,t,t),!0)}function ww(i,e,t){const n=e%4===0&&ra?.getObjectByName(`${i}_b`)||ra?.getObjectByName(i);if(!n)return null;const s=n.clone();let r=null;s.traverse(l=>{l instanceof Ot&&(r??(r=l.material.clone()),l.material=r)}),s.scale.setScalar(t/new di().setFromObject(s).max.y);const a=xw.map(l=>s.getObjectByName(`${n.name}_${l}`)).filter(Boolean),o=new Ti;return o.add(s),{group:o,legs:a,materials:[r],colors:[new Fe(1,1,1)]}}const le=16,Je=96,Ee=16,fo=le*Je*Ee,gn=34,Sw=1,Ew=600,aa=20,um=1e3/aa,wo=1.8,Tw=1.62,hm=.6,rf=5.5,af=6.5,hr=-28,ju=-60,Aw=4.3,Rw=5.9,of=11,Cw=8.6,Za=3.2,Kl=.82,Lw=.995,lf=.72,dm=.55,cf=3.5,Iw=1,uf=20,us=20,hs=20,ps=10,fm=9,Pw=1,Dw=4,Nw=fm*(Dw+Pw),sn=fm,Qu=64,kw=1,pm=6,mm=2,gm=12,Uw=.55,Fw=160,Ow=24,Bw=20,zw=300,hf=1.6,Zi=15,Qt=16,_n=16,Hw=60,Gw=2,ys={low:{renderDistance:4,pixelRatioCap:1,particles:60,entityShadows:!1,clouds:!1,fogDensity:1.35},medium:{renderDistance:6,pixelRatioCap:1.5,particles:160,entityShadows:!1,clouds:!0,fogDensity:1},high:{renderDistance:9,pixelRatioCap:2,particles:320,entityShadows:!0,clouds:!0,fogDensity:.85}},Vw=.3,Ww=.9,Kw=.2,Xw=1/60,qw=3.2,Yw=7,C={AIR:0,STONE:1,GRASS:2,DIRT:3,COBBLESTONE:4,SAND:5,SANDSTONE:6,GRAVEL:7,WATER:8,LOG:9,LEAVES:10,PLANKS:11,GLASS:12,COAL_ORE:13,COPPER_ORE:14,FERRITE_ORE:15,AURUM_ORE:16,AETHERITE_ORE:17,EMBER_ORE:18,BEDROCK:19,SNOW_BLOCK:20,SNOW_GRASS:21,ICE:22,PERMAFROST:23,FROSTGLASS:24,GLOWCRYSTAL:25,ICICLE:26,CACTUS:27,TALL_GRASS:28,FLOWER_RED:29,FLOWER_YELLOW:30,FLOWER_BLUE:31,MUSHROOM_RED:32,MUSHROOM_BROWN:33,DEAD_BUSH:34,TORCH:35,CRAFTING_TABLE:36,FURNACE:37,FURNACE_LIT:38,CHEST:39,BED:40,DOOR_CLOSED:41,DOOR_OPEN:42,BRICKS:43,STONE_BRICKS:44,MOSSY_STONE:45,SANDSTONE_BRICKS:46,EMBERSTONE:47,EMBERSTONE_BRICKS:48,RUSTROCK:49,RUSTROCK_BRICKS:50,EMBERLIGHT:51,UNDERSTONE:52,UNDERSTONE_BRICKS:53,FUME_VENT:54,FARMLAND:55,FARMLAND_WET:56,WHEAT_0:57,WHEAT_1:58,WHEAT_2:59,WHEAT_3:60,LOG_PINE:61,LEAVES_PINE:62,LOG_DUNE:63,LEAVES_DUNE:64,CLAY:65,VOIDROCK:66,WOOL:67,WOOL_RED:68,WOOL_BLUE:69,WOOL_YELLOW:70,FERRO_LANTERN:71,CAMPFIRE:72,GLOWSHROOM:73,CRYSTAL_BLOCK:74,AURUM_BLOCK:75,FERRITE_BLOCK:76,COPPER_BLOCK:77,COAL_BLOCK:78,SAPLING_SABLE:79,SAPLING_PINE:80,SAPLING_DUNE:81,DEWBERRY_FULL:82,DEWBERRY_EMPTY:83,ROSESTONE:84,PALESTONE:85,STRAW_BALE:86,WOOL_GREEN:87,WOOL_BLACK:88},Di=[];function de(i,e,t,n={}){const s={id:i,name:e,tiles:t,render:n.render??"cube",solid:n.solid??!0,opaque:n.opaque??!0,lightFilter:n.lightFilter??(n.opaque===!1?0:15),lightEmit:n.lightEmit??0,hardness:n.hardness??1,tool:n.tool===void 0?"pickaxe":n.tool,tier:n.tier??0,drops:n.drops??"self",material:n.material??"stone",stackSize:n.stackSize??Qu,liquid:n.liquid,replaceable:n.replaceable,flammable:n.flammable,interactive:n.interactive,growth:n.growth,needsSupport:n.needsSupport,climbable:n.climbable,creativeHidden:n.creativeHidden,fallHazard:n.fallHazard,saplingOf:n.saplingOf,plantedOn:n.plantedOn,particleTile:n.particleTile,emissiveTint:n.emissiveTint};return Di[i]=s,s}de(C.AIR,"air",{all:"air"},{render:"cube",solid:!1,opaque:!1,lightFilter:0,hardness:0,tool:null,drops:"none",creativeHidden:!0});de(C.STONE,"stone",{all:"stone"},{hardness:1.6,tool:"pickaxe",tier:1,drops:[{item:"cobblestone",min:1,max:1}],material:"stone"});de(C.GRASS,"grass",{top:"grass_top",bottom:"dirt",side:"grass_side"},{hardness:.7,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"grass"});de(C.DIRT,"dirt",{all:"dirt"},{hardness:.6,tool:"shovel",material:"dirt"});de(C.COBBLESTONE,"cobblestone",{all:"cobblestone"},{hardness:1.8,tool:"pickaxe",tier:1,material:"stone"});de(C.SAND,"sand",{all:"sand"},{hardness:.5,tool:"shovel",material:"sand"});de(C.SANDSTONE,"sandstone",{top:"sandstone_top",bottom:"sandstone_top",side:"sandstone_side"},{hardness:1.4,tool:"pickaxe",tier:1,material:"stone"});de(C.GRAVEL,"gravel",{all:"gravel"},{hardness:.65,tool:"shovel",material:"sand",drops:[{item:"gravel",min:1,max:1,chance:.85},{item:"stone_shard",min:1,max:1,chance:.15}]});de(C.WATER,"water",{all:"water"},{render:"liquid",solid:!1,opaque:!1,lightFilter:1,hardness:-1,tool:null,drops:"none",liquid:!0,replaceable:!0,material:"liquid",stackSize:1,creativeHidden:!0,particleTile:"water"});de(C.LOG,"log",{top:"log_top",bottom:"log_top",side:"log_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});de(C.LEAVES,"leaves",{all:"leaves"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_sable",min:1,max:1,chance:.12},{item:"apple",min:1,max:1,chance:.05},{item:"stick",min:1,max:2,chance:.1}]});de(C.PLANKS,"planks",{all:"planks"},{hardness:1.1,tool:"axe",material:"wood",flammable:!0});de(C.GLASS,"glass",{all:"glass"},{hardness:.4,tool:"pickaxe",opaque:!1,lightFilter:0,drops:"none",material:"glass"});de(C.COAL_ORE,"coal_ore",{all:"coal_ore"},{hardness:2.2,tool:"pickaxe",tier:1,drops:[{item:"coal",min:1,max:1}],material:"stone"});de(C.COPPER_ORE,"copper_ore",{all:"copper_ore"},{hardness:2.4,tool:"pickaxe",tier:1,drops:[{item:"raw_copper",min:2,max:3}],material:"stone"});de(C.FERRITE_ORE,"ferrite_ore",{all:"ferrite_ore"},{hardness:2.8,tool:"pickaxe",tier:2,drops:[{item:"raw_ferrite",min:1,max:1}],material:"stone"});de(C.AURUM_ORE,"aurum_ore",{all:"aurum_ore"},{hardness:3,tool:"pickaxe",tier:3,drops:[{item:"raw_aurum",min:1,max:1}],material:"stone"});de(C.AETHERITE_ORE,"aetherite_ore",{all:"aetherite_ore"},{hardness:3.4,tool:"pickaxe",tier:3,drops:[{item:"aetherite_gem",min:1,max:1}],material:"gem"});de(C.EMBER_ORE,"ember_ore",{all:"ember_ore"},{hardness:2.9,tool:"pickaxe",tier:2,drops:[{item:"ember_dust",min:3,max:5}],material:"stone",lightEmit:4});de(C.BEDROCK,"bedrock",{all:"bedrock"},{hardness:-1,tool:"pickaxe",tier:99,drops:"none",material:"stone",creativeHidden:!0});de(C.SNOW_BLOCK,"snow_block",{all:"snow"},{hardness:.4,tool:"shovel",material:"snow"});de(C.SNOW_GRASS,"snow_grass",{top:"snow",bottom:"dirt",side:"snow_grass_side"},{hardness:.7,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"snow"});de(C.ICE,"ice",{all:"ice"},{hardness:.6,tool:"pickaxe",tier:1,opaque:!1,lightFilter:3,drops:"none",material:"glass"});de(C.PERMAFROST,"permafrost",{all:"permafrost"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone"});de(C.FROSTGLASS,"frostglass",{all:"frostglass"},{hardness:.7,tool:"pickaxe",tier:1,opaque:!1,lightFilter:2,drops:"self",material:"glass"});de(C.GLOWCRYSTAL,"glowcrystal",{all:"glowcrystal"},{hardness:.8,tool:"pickaxe",tier:1,opaque:!1,lightFilter:4,lightEmit:13,material:"gem",needsSupport:!0});de(C.ICICLE,"icicle",{all:"icicle"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.3,tool:"pickaxe",drops:"none",material:"glass",needsSupport:!0,fallHazard:!0});de(C.CACTUS,"cactus",{top:"cactus_top",bottom:"cactus_top",side:"cactus_side"},{hardness:.6,tool:null,material:"plant",needsSupport:!0});de(C.TALL_GRASS,"tall_grass",{all:"tall_grass"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:"shears",material:"plant",flammable:!0,needsSupport:!0,drops:[{item:"seeds",min:1,max:2,chance:.3},{item:"tall_grass",min:1,max:1,chance:.6}]});de(C.FLOWER_RED,"flower_red",{all:"flower_red"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.FLOWER_YELLOW,"flower_yellow",{all:"flower_yellow"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.FLOWER_BLUE,"flower_blue",{all:"flower_blue"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.MUSHROOM_RED,"mushroom_red",{all:"mushroom_red"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.MUSHROOM_BROWN,"mushroom_brown",{all:"mushroom_brown"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.DEAD_BUSH,"dead_bush",{all:"dead_bush"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",flammable:!0,needsSupport:!0,drops:[{item:"stick",min:1,max:2,chance:.7}]});de(C.TORCH,"torch",{all:"torch"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,lightEmit:14,hardness:.05,tool:null,material:"wood",needsSupport:!0,emissiveTint:[1,.85,.5],particleTile:"torch"});de(C.CRAFTING_TABLE,"crafting_table",{top:"crafting_table_top",bottom:"planks",side:"crafting_table_side",front:"crafting_table_front"},{hardness:1.6,tool:"axe",material:"wood",interactive:"crafting",flammable:!0});de(C.FURNACE,"furnace",{top:"furnace_top",bottom:"furnace_top",side:"furnace_side",front:"furnace_front"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",interactive:"furnace"});de(C.FURNACE_LIT,"furnace_lit",{top:"furnace_top",bottom:"furnace_top",side:"furnace_side",front:"furnace_front_lit"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",interactive:"furnace",lightEmit:12,drops:[{item:"furnace",min:1,max:1}],creativeHidden:!0,emissiveTint:[1,.7,.35]});de(C.CHEST,"chest",{top:"chest_top",bottom:"chest_top",side:"chest_side",front:"chest_front"},{hardness:1.6,tool:"axe",material:"wood",interactive:"chest",flammable:!0});de(C.BED,"bed",{top:"bed_top",bottom:"planks",side:"bed_side"},{render:"cube",solid:!0,hardness:.9,tool:null,material:"wool",interactive:"bed",opaque:!1,lightFilter:0,stackSize:1});de(C.DOOR_CLOSED,"door_closed",{all:"door"},{hardness:1.4,tool:"axe",material:"wood",interactive:"door",opaque:!1,lightFilter:0,drops:[{item:"door_closed",min:1,max:1}],stackSize:1});de(C.DOOR_OPEN,"door_open",{all:"door"},{hardness:1.4,tool:"axe",material:"wood",interactive:"door",solid:!1,opaque:!1,lightFilter:0,drops:[{item:"door_closed",min:1,max:1}],creativeHidden:!0,stackSize:1});de(C.BRICKS,"bricks",{all:"bricks"},{hardness:2.1,tool:"pickaxe",tier:1,material:"stone"});de(C.STONE_BRICKS,"stone_bricks",{all:"stone_bricks"},{hardness:2,tool:"pickaxe",tier:1,material:"stone"});de(C.MOSSY_STONE,"mossy_stone",{all:"mossy_stone"},{hardness:2,tool:"pickaxe",tier:1,material:"stone"});de(C.SANDSTONE_BRICKS,"sandstone_bricks",{all:"sandstone_bricks"},{hardness:1.8,tool:"pickaxe",tier:1,material:"stone"});de(C.EMBERSTONE,"emberstone",{all:"emberstone"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.EMBERSTONE_BRICKS,"emberstone_bricks",{all:"emberstone_bricks"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.RUSTROCK,"rustrock",{all:"rustrock"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.RUSTROCK_BRICKS,"rustrock_bricks",{all:"rustrock_bricks"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.EMBERLIGHT,"emberlight",{all:"emberlight"},{hardness:1.2,tool:"pickaxe",tier:1,material:"gem",lightEmit:15,emissiveTint:[1,.75,.4]});de(C.UNDERSTONE,"understone",{all:"understone"},{hardness:2.2,tool:"pickaxe",tier:1,drops:[{item:"cobbled_understone",min:1,max:1}],material:"stone"});de(C.UNDERSTONE_BRICKS,"understone_bricks",{all:"understone_bricks"},{hardness:2.2,tool:"pickaxe",tier:1,material:"stone"});de(C.FUME_VENT,"fume_vent",{all:"fume_vent"},{hardness:2,tool:"pickaxe",tier:1,material:"stone",interactive:"fume"});de(C.FARMLAND,"farmland",{top:"farmland",bottom:"dirt",side:"dirt"},{hardness:.6,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"dirt"});de(C.FARMLAND_WET,"farmland_wet",{top:"farmland_wet",bottom:"dirt",side:"dirt"},{hardness:.6,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"dirt",creativeHidden:!0});const $w=["wheat_0","wheat_1","wheat_2","wheat_3"];for(let i=0;i<4;i++)de(C.WHEAT_0+i,`wheat_${i}`,{all:$w[i]},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,growth:{stage:i,next:i<3?C.WHEAT_0+i+1:null,crop:"wheat"},drops:i===3?[{item:"wheat",min:1,max:1},{item:"seeds",min:1,max:3}]:[{item:"seeds",min:1,max:1}],creativeHidden:i!==3,stackSize:Qu});de(C.LOG_PINE,"log_pine",{top:"log_pine_top",bottom:"log_pine_top",side:"log_pine_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});de(C.LEAVES_PINE,"leaves_pine",{all:"leaves_pine"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_pine",min:1,max:1,chance:.12},{item:"stick",min:1,max:2,chance:.08}]});de(C.LOG_DUNE,"log_dune",{top:"log_dune_top",bottom:"log_dune_top",side:"log_dune_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});de(C.LEAVES_DUNE,"leaves_dune",{all:"leaves_dune"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_dune",min:1,max:1,chance:.12}]});de(C.CLAY,"clay",{all:"clay"},{hardness:.6,tool:"shovel",drops:[{item:"clay_ball",min:4,max:4}],material:"dirt"});de(C.VOIDROCK,"voidrock",{all:"voidrock"},{hardness:8,tool:"pickaxe",tier:3,material:"stone"});de(C.WOOL,"wool",{all:"wool_white"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_RED,"wool_red",{all:"wool_red"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_BLUE,"wool_blue",{all:"wool_blue"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_YELLOW,"wool_yellow",{all:"wool_yellow"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.FERRO_LANTERN,"ferro_lantern",{all:"ferro_lantern"},{hardness:1.4,tool:"pickaxe",tier:1,material:"metal",lightEmit:15,emissiveTint:[1,.9,.7]});de(C.CAMPFIRE,"campfire",{top:"campfire_top",bottom:"log_top",side:"campfire_side"},{hardness:1.2,tool:"axe",material:"wood",lightEmit:13,opaque:!1,lightFilter:0,solid:!1,emissiveTint:[1,.6,.3]});de(C.GLOWSHROOM,"glowshroom",{all:"glowshroom"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,lightEmit:7,hardness:.1,tool:null,material:"plant",needsSupport:!0,emissiveTint:[.5,.9,1]});de(C.CRYSTAL_BLOCK,"crystal_block",{all:"crystal_block"},{hardness:2.4,tool:"pickaxe",tier:3,material:"gem",opaque:!1,lightFilter:3});de(C.AURUM_BLOCK,"aurum_block",{all:"aurum_block"},{hardness:2.6,tool:"pickaxe",tier:3,material:"metal"});de(C.FERRITE_BLOCK,"ferrite_block",{all:"ferrite_block"},{hardness:3.2,tool:"pickaxe",tier:2,material:"metal"});de(C.COPPER_BLOCK,"copper_block",{all:"copper_block"},{hardness:2.8,tool:"pickaxe",tier:2,material:"metal"});de(C.COAL_BLOCK,"coal_block",{all:"coal_block"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",flammable:!0});de(C.SAPLING_SABLE,"sapling_sable",{all:"sapling_sable"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["grass","dirt","farmland"],saplingOf:"tree_sable"});de(C.SAPLING_PINE,"sapling_pine",{all:"sapling_pine"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["grass","dirt","snow_grass","snow_block","farmland"],saplingOf:"tree_pine"});de(C.SAPLING_DUNE,"sapling_dune",{all:"sapling_dune"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["sand","dirt","farmland"],saplingOf:"tree_dune"});de(C.DEWBERRY_FULL,"dewberry_full",{all:"dewberry_full"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.1,tool:null,material:"plant",needsSupport:!0,growth:{stage:1,next:null,crop:"dewberry"},drops:[{item:"dewberry",min:1,max:2},{item:"dewberry_full",min:1,max:1,chance:.5}]});de(C.DEWBERRY_EMPTY,"dewberry_empty",{all:"dewberry_empty"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.1,tool:null,material:"plant",needsSupport:!0,growth:{stage:0,next:C.DEWBERRY_FULL,crop:"dewberry"},drops:[{item:"dewberry_empty",min:1,max:1,chance:.5}],creativeHidden:!0});const qo=Di;function mt(i){return Di[i]||Di[0]}const Zw=new Map;for(const i of Di)i&&Zw.set(i.name,i);function un(i){const e=Di[i];return e?e.solid:!1}function ha(i){return Di[i]?.liquid===!0}function eh(i){const e=Di[i];return e?e.lightFilter:15}function _m(i){const e=Di[i];return e?e.lightEmit:0}const th=new Set(["air","water","furnace_lit","door_open","farmland_wet"]),Jw=new Set([C.WHEAT_0,C.WHEAT_1,C.WHEAT_2,C.WHEAT_3,C.DEWBERRY_EMPTY]),jw=new Set([C.AIR,C.WATER,C.TALL_GRASS,C.DEAD_BUSH,C.FLOWER_RED,C.FLOWER_YELLOW,C.FLOWER_BLUE,C.MUSHROOM_RED,C.MUSHROOM_BROWN,C.SNOW_BLOCK]),Bn=new Map;function zn(i,e,t={}){const n={id:i,kind:e,blockId:t.blockId??-1,stackSize:t.stackSize??64,...t};return Bn.set(i,n),n}for(const i of qo)i&&(th.has(i.name)||zn(i.name,"block",{blockId:i.id,stackSize:i.stackSize}));const xm=["stick","coal","charcoal","raw_ferrite","ferrite_ingot","raw_copper","copper_ingot","raw_aurum","aurum_ingot","aetherite_gem","ember_dust","clay_ball","brick","stone_shard","string","leather","feather","bone","wheat","seeds","cobbled_understone"];for(const i of xm)zn(i,"material",{fuelSeconds:i==="coal"||i==="charcoal"?80:i==="stick"?5:void 0});const bm=[{id:"apple",hunger:4,saturation:2.4},{id:"bread",hunger:6,saturation:3.6},{id:"dewberry",hunger:2,saturation:1.2},{id:"raw_meat",hunger:3,saturation:1.2},{id:"cooked_meat",hunger:8,saturation:6.4}];for(const i of bm)zn(i.id,"food",{food:{hunger:i.hunger,saturation:i.saturation},useAction:"eat"});const vm=[{name:"wood",tier:1,efficiency:2,durability:60,swordDamage:4,materialItem:"planks"},{name:"stone",tier:2,efficiency:4,durability:132,swordDamage:5,materialItem:"cobblestone"},{name:"ferrite",tier:3,efficiency:6,durability:260,swordDamage:6,materialItem:"ferrite_ingot"},{name:"aurum",tier:4,efficiency:10,durability:40,swordDamage:4,materialItem:"aurum_ingot"},{name:"aetherite",tier:5,efficiency:12,durability:1600,swordDamage:8,materialItem:"aetherite_gem"}],ym=["pickaxe","axe","shovel","hoe","sword"];for(const i of vm)for(const e of ym)zn(`${i.name}_${e}`,"tool",{stackSize:1,tool:{kind:e,tier:i.tier,efficiency:i.efficiency,damage:e==="sword"?i.swordDamage:1+i.tier*.5,durability:i.durability}});zn("ferrite_shears","tool",{stackSize:1,tool:{kind:"shears",tier:3,efficiency:5,damage:1,durability:238}});const Mm=[{name:"leather",points:{head:1,chest:3,legs:2,feet:1},durability:80,toughness:0,materialItem:"leather"},{name:"ferrite",points:{head:2,chest:6,legs:5,feet:2},durability:240,toughness:0,materialItem:"ferrite_ingot"},{name:"aurum",points:{head:2,chest:5,legs:3,feet:1},durability:112,toughness:0,materialItem:"aurum_ingot"},{name:"aetherite",points:{head:3,chest:8,legs:6,feet:3},durability:528,toughness:2,materialItem:"aetherite_gem"}],wm=["head","chest","legs","feet"];for(const i of Mm)for(const e of wm)zn(`${i.name}_${e}`,"armor",{stackSize:1,armor:{slot:e,points:i.points[e],durability:i.durability,toughness:i.toughness}});zn("bow","misc",{stackSize:1,useAction:"bow",projectile:{damage:5,speed:34},fuelSeconds:15});zn("arrow","misc",{stackSize:64});zn("name_tag","misc",{stackSize:16});zn("ground_bone","misc",{stackSize:64,useAction:"bone_meal"});zn("bucket","misc",{stackSize:1});zn("water_bucket","misc",{stackSize:1,blockId:-99});de(C.ROSESTONE,"rosestone",{all:"rosestone"},{hardness:1.6,tool:"pickaxe",tier:1});de(C.PALESTONE,"palestone",{all:"palestone"},{hardness:1.6,tool:"pickaxe",tier:1});de(C.STRAW_BALE,"straw_bale",{top:"straw_bale_top",bottom:"straw_bale_top",side:"straw_bale_side"},{hardness:.5,tool:null,material:"plant",flammable:!0});de(C.WOOL_GREEN,"wool_green",{all:"wool_green"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_BLACK,"wool_black",{all:"wool_black"},{hardness:.8,tool:null,material:"wool",flammable:!0});const Qw={planks:15,log:15,log_pine:15,log_dune:15,coal_block:800,sapling_sable:5,sapling_pine:5,sapling_dune:5,dead_bush:5,tall_grass:3,wool:5,wool_red:5,wool_blue:5,wool_yellow:5,wool_green:5,wool_black:5,straw_bale:15,crafting_table:15,chest:15,door_closed:15};for(const[i,e]of Object.entries(Qw)){const t=Bn.get(i);t&&(t.fuelSeconds=e)}function gs(i){return Bn.get(i)}function Sm(){return[...Bn.values()]}function da(i){return Bn.get(i)?.stackSize??64}function dr(i){const e=Bn.get(i);return e?e.tool?e.tool.durability:e.armor?e.armor.durability:0:0}function ki(i){return Bn.get(i)?.tool}function Ja(i){return Bn.get(i)?.armor}function nh(i){return Bn.get(i)?.fuelSeconds??0}function So(i){return Bn.get(i)?.food}function oa(i){return Bn.get(i)?.blockId??-1}function ih(i){return Bn.get(i)?.kind==="block"}function sh(i){const e=mt(i);if(e&&!th.has(e.name))return e.name}const fa=[{id:"bramblehog",category:"passive",model:"quadruped",health:10,speed:2.1,hostileSpeed:2.1,damage:0,size:{w:.9,h:1.05},drops:[{item:"raw_meat",min:1,max:2},{item:"leather",min:0,max:1}],xpDrop:2,spawnLightMax:15,spawnBiome:["plains","forest","beach"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:11561558,head:12615528,accent:9062970,legs:8011828},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:8},{id:"woolback",category:"passive",model:"quadruped",health:10,speed:2,hostileSpeed:2,damage:0,size:{w:1,h:1.25},drops:[{item:"wool",min:1,max:2}],xpDrop:2,spawnLightMax:15,spawnBiome:["plains","forest","mountains"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:15262420,head:14208954,accent:12630180,legs:11577492},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,shearDrop:{item:"wool",min:1,max:3},fleeRadius:8},{id:"cluckhen",category:"passive",model:"bird",health:4,speed:2.2,hostileSpeed:2.2,damage:0,size:{w:.5,h:.75},drops:[{item:"feather",min:1,max:2},{item:"raw_meat",min:1,max:1}],xpDrop:1,spawnLightMax:15,spawnBiome:["plains","forest"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:16118506,head:16448245,accent:14174762,legs:14196784},babyScale:.5,breedItem:"seeds",breedCooldownSeconds:30,fleeRadius:7},{id:"hornbleat",category:"passive",model:"quadruped",health:10,speed:2,hostileSpeed:2,damage:0,size:{w:.95,h:1.3},drops:[{item:"raw_meat",min:1,max:2},{item:"leather",min:1,max:2}],xpDrop:2,spawnLightMax:15,spawnBiome:["mountains","plains"],spawnSurface:!0,spawnUnderground:!1,minY:30,maxY:95,burnsInDaylight:!1,colors:{body:9071178,head:8019006,accent:15260872,legs:6178096},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:8},{id:"mossback",category:"passive",model:"quadruped",health:14,speed:1.8,hostileSpeed:1.8,damage:0,size:{w:1.1,h:1.35},drops:[{item:"raw_meat",min:1,max:3},{item:"leather",min:0,max:2}],xpDrop:3,spawnLightMax:15,spawnBiome:["forest","plains"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:4885818,head:6794328,accent:3828270,legs:3828270},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:7},{id:"frostfawn",category:"passive",model:"quadruped",health:10,speed:2.7,hostileSpeed:2.7,damage:0,size:{w:.85,h:1.3},drops:[{item:"raw_meat",min:1,max:2},{item:"leather",min:1,max:1}],xpDrop:2,spawnLightMax:15,spawnBiome:["snow_taiga"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:95,burnsInDaylight:!1,colors:{body:14214892,head:15395578,accent:10669280,legs:9283528},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:10},{id:"dunepip",category:"passive",model:"bird",health:4,speed:2.8,hostileSpeed:2.8,damage:0,size:{w:.45,h:.6},drops:[{item:"feather",min:0,max:2},{item:"raw_meat",min:0,max:1}],xpDrop:1,spawnLightMax:15,spawnBiome:["desert"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:13280600,head:14335096,accent:15114040,legs:10388806},babyScale:.5,breedItem:"seeds",breedCooldownSeconds:30,fleeRadius:9},{id:"cave_crawler",category:"neutral",model:"crawler",health:12,speed:3.1,hostileSpeed:4.4,damage:2,size:{w:1.1,h:.8},drops:[{item:"string",min:1,max:2}],xpDrop:4,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!1,spawnUnderground:!0,minY:2,maxY:50,burnsInDaylight:!1,colors:{body:4868690,head:3816002,accent:9054762,legs:3026484},babyScale:.6,fleeRadius:0},{id:"shadewisp",category:"hostile",model:"wisp",health:16,speed:2.4,hostileSpeed:3.6,damage:3,size:{w:.7,h:1.8},drops:[{item:"ember_dust",min:0,max:1,chance:.3}],xpDrop:5,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:90,burnsInDaylight:!0,colors:{body:3812946,head:4864616,accent:10111704,legs:2760768},babyScale:.9},{id:"rattler",category:"hostile",model:"biped",health:14,speed:2.3,hostileSpeed:3.1,damage:2,size:{w:.7,h:1.8},drops:[{item:"bone",min:1,max:2},{item:"string",min:1,max:1,chance:.5}],xpDrop:5,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:90,burnsInDaylight:!0,ranged:{damage:3,speed:26,cooldown:2.2,range:16},colors:{body:14210248,head:14999764,accent:9078904,legs:12894384},babyScale:.9},{id:"rime_wisp",category:"hostile",model:"wisp",health:18,speed:2.2,hostileSpeed:3.2,damage:3,size:{w:.7,h:1.8},drops:[{item:"frostglass",min:1,max:1,chance:.4},{item:"aetherite_gem",min:1,max:1,chance:.04}],xpDrop:7,spawnLightMax:7,spawnBiome:["snow_taiga","mountains"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:95,burnsInDaylight:!1,slowsOnHit:!0,colors:{body:13625584,head:14742778,accent:7391464,legs:11065576},babyScale:.9},{id:"zombie",category:"hostile",model:"biped",health:20,speed:1.8,hostileSpeed:2.7,damage:3,size:{w:.7,h:1.9},drops:[{item:"leather",min:1,max:1,chance:.5},{item:"mushroom_red",min:1,max:1,chance:.25}],xpDrop:5,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:90,burnsInDaylight:!0,colors:{body:8007220,head:10722223,accent:10722223,legs:4997172},babyScale:.9},{id:"creeper",category:"hostile",model:"creeper",health:16,speed:2,hostileSpeed:3.2,damage:12,blast:{fuse:1.5,crater:2.3,reach:4.5},size:{w:.8,h:1.7},drops:[{item:"ember_dust",min:1,max:2}],xpDrop:6,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:90,burnsInDaylight:!1,colors:{body:6964336,head:6964336,accent:16751152,legs:3810368},babyScale:.9}],eS=new Map;for(const i of fa)eS.set(i.id,i);const Tt=1e-4;function Yo(i,e){return[Math.floor(i-e+Tt),Math.floor(i+e-Tt)]}function $o(i,e){return[Math.floor(i-e+Tt),Math.floor(i+e-Tt)]}function Qi(i,e,t,n,s,r){for(let a=s;a<=r;a++)for(let o=e;o<=t;o++)if(un(i.getBlock(o,n,a)))return!0;return!1}function tS(i,e,t,n,s,r){for(let a=s;a<=r;a++)for(let o=e;o<=t;o++)if(ha(i.getBlock(o,n,a)))return!0;return!1}function df(i,e,t,n,s,r){const a=s/2,[o,l]=Yo(e,a),[c,u]=$o(n,a);for(let h=Math.floor(t+Tt);h<=Math.floor(t+r-Tt);h++)if(Qi(i,o,l,h,c,u))return!0;return!1}function ff(i,e,t,n,s,r,a){if(s===0)return{x:e,blocked:!1};const o=r/2,[l,c]=$o(n,o),u=Math.floor(t+Tt),h=Math.floor(t+a-Tt),d=e+s;if(s>0){const p=Math.floor(e+o-Tt),m=Math.floor(d+o-Tt);for(let _=p+1;_<=m;_++)for(let f=u;f<=h;f++)if(Qi(i,_,_,f,l,c))return{x:_-o,blocked:!0}}else{const p=Math.floor(e-o+Tt),m=Math.floor(d-o+Tt);for(let _=p-1;_>=m;_--)for(let f=u;f<=h;f++)if(Qi(i,_,_,f,l,c))return{x:_+1+o,blocked:!0}}return{x:d,blocked:!1}}function nS(i,e,t,n,s,r,a){if(s===0)return{y:t,landed:!1,ceiling:!1};const o=r/2,[l,c]=Yo(e,o),[u,h]=$o(n,o),d=t+s;if(s<0){const p=Math.floor(t+Tt),m=Math.floor(d+Tt);for(let _=p;_>=m;_--)if(Qi(i,l,c,_,u,h))return{y:_+1,landed:!0,ceiling:!1}}else{const p=Math.floor(t+a-Tt),m=Math.floor(d+a-Tt);for(let _=p+1;_<=m;_++)if(Qi(i,l,c,_,u,h))return{y:_-a,landed:!1,ceiling:!0}}return{y:d,landed:!1,ceiling:!1}}function pf(i,e,t,n,s,r,a){if(s===0)return{z:n,blocked:!1};const o=r/2,[l,c]=Yo(e,o),u=Math.floor(t+Tt),h=Math.floor(t+a-Tt),d=n+s;if(s>0){const p=Math.floor(n+o-Tt),m=Math.floor(d+o-Tt);for(let _=p+1;_<=m;_++)for(let f=u;f<=h;f++)if(Qi(i,l,c,f,_,_))return{z:_-o,blocked:!0}}else{const p=Math.floor(n-o+Tt),m=Math.floor(d-o+Tt);for(let _=p-1;_>=m;_--)for(let f=u;f<=h;f++)if(Qi(i,l,c,f,_,_))return{z:_+1+o,blocked:!0}}return{z:d,blocked:!1}}function Em(i,e,t,n,s,r,a,o={}){const l=o.width??hm,c=o.height??wo,u=o.stepHeight??dm;let h=e,d=t,p=n,m=!1;const _=ff(i,h,d,p,s,l,c);if(_.blocked){const R=d+u,D=u>0&&!df(i,h,R,p,l,c)?ff(i,h,R,p,s,l,c):null;D&&!D.blocked?(h=D.x,d=R):(h=_.x,m=!0)}else h=_.x;const f=nS(i,h,d,p,r,l,c);d=f.y;const g=pf(i,h,d,p,a,l,c);if(g.blocked){const R=d+u,D=u>0&&!df(i,h,R,p,l,c)?pf(i,h,R,p,a,l,c):null;D&&!D.blocked?(p=D.z,d=R):(p=g.z,m=!0)}else p=g.z;const M=l/2,[w,v]=Yo(h,M),[S,E]=$o(p,M);let L=!1;const b=Math.floor(d+c-Tt);for(let R=Math.floor(d+Tt);R<=b;R++)if(tS(i,w,v,R,S,E)){L=!0;break}const T=Math.floor(d+Tt)-1,N=f.landed||Qi(i,w,v,T,S,E)&&d-(T+1)<Tt;return{x:h,y:d,z:p,onGround:N,hitCeiling:f.ceiling,hitWall:m,inWater:L}}function os(i,e){return`${i},${e}`}function Ut(i,e,t){return(e*Ee+t)*le+i}function qs(i,e,t){return i>=0&&i<le&&e>=0&&e<Je&&t>=0&&t<Ee}class iS{constructor(e,t){I(this,"cx");I(this,"cz");I(this,"blocks");I(this,"skyLight");I(this,"blockLight");I(this,"biomes");I(this,"heightMap");I(this,"generated",!1);I(this,"modified",!1);I(this,"meshDirty",!0);I(this,"lightDirty",!0);I(this,"entitiesLoaded",!1);this.cx=e,this.cz=t,this.blocks=new Uint8Array(fo),this.skyLight=new Uint8Array(fo),this.blockLight=new Uint8Array(fo),this.biomes=new Uint8Array(le*Ee),this.heightMap=new Uint8Array(le*Ee)}getBlock(e,t,n){return qs(e,t,n)?this.blocks[Ut(e,t,n)]:0}setBlockRaw(e,t,n,s){qs(e,t,n)&&(this.blocks[Ut(e,t,n)]=s,this.modified=!0)}getSky(e,t,n){return t>=Je?15:qs(e,t,n)?this.skyLight[Ut(e,t,n)]:0}setSky(e,t,n,s){qs(e,t,n)&&(this.skyLight[Ut(e,t,n)]=s)}getBlockLight(e,t,n){return qs(e,t,n)?this.blockLight[Ut(e,t,n)]:0}setBlockLight(e,t,n,s){qs(e,t,n)&&(this.blockLight[Ut(e,t,n)]=s)}getBiome(e,t){return this.biomes[t*le+e]}setBiome(e,t,n){this.biomes[t*le+e]=n}columnHeight(e,t){return this.heightMap[t*le+e]}recomputeHeight(e,t){for(let n=Je-1;n>=0;n--)if(this.blocks[Ut(e,n,t)]!==0)return this.heightMap[t*le+e]=n,n;return this.heightMap[t*le+e]=0,0}recomputeAllHeights(){for(let e=0;e<Ee;e++)for(let t=0;t<le;t++)this.recomputeHeight(t,e)}topSolidY(e,t){for(let n=Je-1;n>=0;n--){const s=this.blocks[Ut(e,n,t)];if(s!==0&&mt(s).solid)return n}return-1}forEachBlock(e){for(let t=0;t<Je;t++)for(let n=0;n<Ee;n++)for(let s=0;s<le;s++){const r=this.blocks[Ut(s,t,n)];e(r,s,t,n)}}}const Tm=0,Am=1,fr=2,Zo=3,_s=4,Jo=5,jo=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],gu=[[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],Rm=[[[0,0],[0,1],[1,1],[1,0]],[[0,0],[0,1],[1,1],[1,0]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]]],mf=[0,1,0],_u=[1,1,1,1],sS=[[0,0,0],[0,1,0],[1,1,1],[1,0,1]],rS=[[1,0,0],[1,1,0],[0,1,1],[0,0,1]],gf=[[0,0],[0,1],[1,1],[1,0]];function Xl(){return{positions:[],normals:[],uvs:[],sky:[],block:[],ao:[],indices:[]}}function aS(i,e,t){if(i&&e)return .5;const n=(i?1:0)+(e?1:0)+(t?1:0);return n===0?1:n===1?.82:n===2?.66:.5}function ql(i){return{positions:new Float32Array(i.positions),normals:new Float32Array(i.normals),uvs:new Float32Array(i.uvs),sky:new Float32Array(i.sky),block:new Float32Array(i.block),ao:new Float32Array(i.ao),indices:new Uint32Array(i.indices)}}function Eo(i,e,t,n,s,r,a,o,l,c,u){const h=s%Qt,d=s/Qt|0,p=i.positions.length/3;for(let m=0;m<4;m++)i.positions.push(l+e[m][0],c+e[m][1],u+e[m][2]),i.normals.push(n[0],n[1],n[2]),i.uvs.push((h+t[m][0])/Qt,(d+t[m][1])/Qt),i.sky.push(r),i.block.push(a),i.ao.push(o[m]);i.indices.push(p,p+1,p+2,p,p+2,p+3)}const _f=[1,1,1,1];function Yl(i,e,t,n){return mt(i.getBlock(e,t,n)).opaque}function oS(i,e,t,n,s,r){const a=jo[e],o=a[0]!==0?0:a[1]!==0?1:2,l=o===0?1:0,c=o===2?1:2,u=t+a[0],h=n+a[1],d=s+a[2];for(let p=0;p<4;p++){const m=r[p][l]===0?-1:1,_=r[p][c]===0?-1:1,f=l===0?u+m:u,g=l===1?h+m:h,M=l===2?d+m:d,w=c===0?u+_:u,v=c===1?h+_:h,S=c===2?d+_:d;_f[p]=aS(Yl(i,f,g,M),Yl(i,w,v,S),Yl(i,u+(l===0?m:0)+(c===0?_:0),h+(l===1?m:0)+(c===1?_:0),d+(l===2?m:0)+(c===2?_:0)))}return _f}function lS(i,e,t,n,s,r,a,o,l,c,u,h){const d=oS(e,t,a,o,l,gu[t]);Eo(i,gu[t],Rm[t],jo[t],n,s,r,d,c,u,h)}const cS=.1875;function uS(i,e,t,n){return un(i.getBlock(e-1,t,n))&&un(i.getBlock(e+1,t,n))?!0:!(un(i.getBlock(e,t,n-1))&&un(i.getBlock(e,t,n+1)))}function hS(i,e){const t=cS;return i?e?[0,0,0,t,1,1]:[0,0,0,1,1,t]:e?[0,0,.5-t/2,1,1,.5+t/2]:[.5-t/2,0,0,.5+t/2,1,1]}function dS(i,e,t,n,s,r,a,o,l,c){const[u,h,d,p,m,_]=t;for(let f=0;f<6;f++){const g=jo[f],M=e.getSkyLight(s+g[0],r+g[1],a+g[2])/Zi,w=e.getBlockLight(s+g[0],r+g[1],a+g[2])/Zi,v=gu[f].map(([S,E,L])=>[S?p:u,E?m:h,L?_:d]);Eo(i,v,Rm[f],g,n(f),M,w,_u,o,l,c)}}function fS(i,e,t,n,s,r,a){Eo(i,sS,gf,mf,e,t,n,_u,s,r,a),Eo(i,rS,gf,mf,e,t,n,_u,s,r,a)}function pS(i,e,t){const n=Xl(),s=Xl(),r=Xl(),a=e.cx*le,o=e.cz*Ee;for(let l=0;l<Je;l++)for(let c=0;c<Ee;c++)for(let u=0;u<le;u++){const h=e.blocks[Ut(u,l,c)];if(h===0)continue;const d=mt(h),p=a+u,m=o+c;if(h===C.DOOR_CLOSED||h===C.DOOR_OPEN){const f=uS(i,p,l,m);dS(n,i,hS(h===C.DOOR_OPEN,f),g=>t(h,g),p,l,m,u,l,c);continue}if(d.render==="cross"){const f=i.getSkyLight(p,l,m)/Zi,g=i.getBlockLight(p,l,m)/Zi;fS(r,t(h,fr),f,g,u,l,c);continue}const _=d.render==="liquid"?s:n;for(let f=0;f<6;f++){const g=jo[f],M=p+g[0],w=l+g[1],v=m+g[2],S=i.getBlock(M,w,v);if(S!==0){const b=mt(S);if(b.opaque||d.render==="liquid"&&ha(S)||d.render==="cube"&&S===h||d.render==="liquid"&&b.render==="cross")continue}const E=i.getSkyLight(M,w,v)/Zi,L=i.getBlockLight(M,w,v)/Zi;lS(_,i,f,t(h,f),E,L,p,l,m,u,l,c)}}return{opaque:ql(n),water:ql(s),plants:ql(r)}}function mS(i){return i!==C.AIR&&!ha(i)}function Cm(i,e,t,n,s,r,a,o){const l=Math.hypot(s,r,a);if(l===0||o<=0)return null;const c=s/l,u=r/l,h=a/l;let d=Math.floor(e),p=Math.floor(t),m=Math.floor(n);const _=c>0?1:c<0?-1:0,f=u>0?1:u<0?-1:0,g=h>0?1:h<0?-1:0,M=_===0?Number.POSITIVE_INFINITY:Math.abs(1/c),w=f===0?Number.POSITIVE_INFINITY:Math.abs(1/u),v=g===0?Number.POSITIVE_INFINITY:Math.abs(1/h),S=(R,D,J)=>J>0?D+1-R:J<0?R-D:Number.POSITIVE_INFINITY;let E=_===0?Number.POSITIVE_INFINITY:S(e,d,_)*M,L=f===0?Number.POSITIVE_INFINITY:S(t,p,f)*w,b=g===0?Number.POSITIVE_INFINITY:S(n,m,g)*v,T=fr,N=0;for(;N<=o;){const R=i.getBlock(d,p,m);if(mS(R))return{x:d,y:p,z:m,id:R,face:T,distance:N};E<L&&E<b?(N=E,d+=_,E+=M,T=_>0?Am:Tm):L<b?(N=L,p+=f,L+=w,T=f>0?Zo:fr):(N=b,m+=g,b+=v,T=g>0?Jo:_s)}return null}function gS(i,e,t,n,s){const r=Math.max(n.x,Math.min(i,n.x+1)),a=Math.max(n.y,Math.min(e,n.y+1)),o=Math.max(n.z,Math.min(t,n.z+1));return Math.hypot(i-r,t-o)<=s&&Math.abs(e-a)<=s}function _S(i,e,t){const n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,a=Math.hypot(n,s,r);return a===0?!0:Cm(i,e.x,e.y,e.z,n,s,r,a)===null}const xS=32,bS=40,vS=8,yS=1,MS=6,wS=.55,SS=1.45;function ES(i){return 1.1+i.size.w/2}function TS(i,e,t){return i.damage<=0&&!i.ranged?!1:i.category==="hostile"?e.isNight||e.light<vS:i.category==="neutral"?t:!1}function AS(i){return i.ranged?i.ranged.range:i.blast?2.5:ES(i)}function RS(i,e,t){const n=i.def,s=i.provoked>0,r=i.hurtTime>0;if(e.playerAlive&&TS(n,e,s)){const a=i.state==="approach"||i.state==="attack",o=a?bS:xS;if(e.distance<=o&&(e.canSee||a))return{state:e.distance<=AS(n)&&e.canSee?"attack":"approach"}}if(n.category==="passive"&&e.playerAlive){const a=n.fleeRadius??MS;if(r||i.state==="flee"&&i.stateTime<3&&e.distance<a*2)return{state:"flee",duration:3}}return i.state==="flee"||i.state==="approach"||i.state==="attack"?{state:"idle",duration:t.range(1,3)}:i.stateTime<i.stateDuration?{state:i.state}:i.state==="idle"?{state:"wander",heading:t.range(-Math.PI,Math.PI),duration:t.range(2,5)}:{state:"idle",duration:t.range(1,4)}}function CS(i,e){e.state!==i.state&&(i.state=e.state,i.stateTime=0),e.heading!==void 0&&(i.heading=e.heading),e.duration!==void 0&&(i.stateDuration=e.duration)}function LS(i){const e=i.def;switch(i.state){case"wander":return e.speed*wS;case"flee":return e.speed*SS;case"approach":return e.hostileSpeed;case"attack":return e.ranged||e.blast?0:e.hostileSpeed*.5;default:return 0}}const Kt={OCEAN:0,BEACH:1,PLAINS:2,FOREST:3,DESERT:4,MOUNTAINS:5,SNOW_TAIGA:6},To=[{id:Kt.OCEAN,name:"ocean",topBlock:C.SAND,fillerBlock:C.SAND,fillerDepth:3,tree:"none",treeAttempts:0,grassDensity:0,flowerDensity:0,cactusDensity:0,boulderChance:0,campChance:0,snow:!1},{id:Kt.BEACH,name:"beach",topBlock:C.SAND,fillerBlock:C.SAND,fillerDepth:3,tree:"none",treeAttempts:0,grassDensity:0,flowerDensity:0,cactusDensity:0,boulderChance:.01,campChance:.004,snow:!1},{id:Kt.PLAINS,name:"plains",topBlock:C.GRASS,fillerBlock:C.DIRT,fillerDepth:3,tree:"sable",treeAttempts:2,grassDensity:.14,flowerDensity:.02,cactusDensity:0,boulderChance:.006,campChance:.006,snow:!1},{id:Kt.FOREST,name:"forest",topBlock:C.GRASS,fillerBlock:C.DIRT,fillerDepth:3,tree:"sable",treeAttempts:11,grassDensity:.18,flowerDensity:.03,cactusDensity:0,boulderChance:.01,campChance:.005,snow:!1},{id:Kt.DESERT,name:"desert",topBlock:C.SAND,fillerBlock:C.SAND,fillerDepth:4,tree:"dune",treeAttempts:1,grassDensity:0,flowerDensity:0,cactusDensity:.012,boulderChance:.004,campChance:.008,snow:!1},{id:Kt.MOUNTAINS,name:"mountains",topBlock:C.STONE,fillerBlock:C.STONE,fillerDepth:3,tree:"pine",treeAttempts:2,grassDensity:.03,flowerDensity:.004,cactusDensity:0,boulderChance:.03,campChance:.002,snow:!0},{id:Kt.SNOW_TAIGA,name:"snow_taiga",topBlock:C.SNOW_GRASS,fillerBlock:C.DIRT,fillerDepth:3,tree:"pine",treeAttempts:6,grassDensity:.04,flowerDensity:.004,cactusDensity:0,boulderChance:.012,campChance:.003,snow:!0}];function Ys(i){return To[i]??To[Kt.PLAINS]}const IS=24,PS=48,DS=72,NS=24,kS=11;function Lm(i,e,t,n,s){const r=i.getSkyLight(e,t,n);return Math.max(i.getBlockLight(e,t,n),s?Math.max(0,r-kS):r)}function US(i){let e=0,t=0;for(const n of i)n.def.category==="hostile"?t++:e++;return{passive:e,hostile:t,total:i.length}}function FS(i,e,t){return To[i.getBiome(e,t)]?.name??""}function OS(i,e,t,n,s){const r=Math.ceil(e.size.h);for(let a=0;a<r;a++){const o=i.getBlock(t,n+a,s);if(un(o)||ha(o))return!1}return un(i.getBlock(t,n-1,s))}function BS(i,e,t,n,s,r){return n<e.minY||n>e.maxY||!e.spawnBiome.includes("*")&&!e.spawnBiome.includes(FS(i,t,s))||!OS(i,e,t,n,s)?!1:Lm(i,t,n,s,r)<=e.spawnLightMax}function zS(i,e,t,n){const s=t.range(0,Math.PI*2),r=t.range(IS,PS),a=Math.floor(e.x+Math.cos(s)*r),o=Math.floor(e.z+Math.sin(s)*r);if(!i.isBlockLoaded(a,o))return null;const l=i.highestSolidY(a,o)+1;if(!n)return{x:a,y:l,z:o};const c=Math.min(l-4,Je-2);if(c<=4)return null;for(let u=0;u<6;u++){const h=t.intRange(4,c);if(!un(i.getBlock(a,h,o))&&un(i.getBlock(a,h-1,o)))return{x:a,y:h,z:o}}return null}function HS(i,e,t,n,s,r=fa){if(n.total>=Fw)return null;const a=n.hostile<Ow,o=n.passive<Bw,l=r.filter(d=>d.category==="hostile"?a:o);if(l.length===0)return null;const c=l[s.nextInt(l.length)],u=c.spawnUnderground&&(!c.spawnSurface||s.next()<.5),h=zS(i,e,s,u);return!h||c.category==="passive"&&t||!BS(i,c,h.x,h.y,h.z,t)?null:{def:c,x:h.x+.5,y:h.y,z:h.z+.5}}function GS(i,e,t){const n=Math.hypot(i.x-e.x,i.z-e.z);return n>DS?!0:i.def.category==="hostile"&&!t&&n>NS}function $l(i){return i.model==="wisp"}const VS=.5,ja=.5,WS=20,xf=6,KS=4,XS=7.5,bf=48,qS=1;function YS(i,e){const t=[];for(const n of i.drops){if(n.chance!==void 0&&e.next()>=n.chance)continue;const s=e.intRange(n.min,n.max);s>0&&t.push({item:n.item,count:s})}return t}class $S{constructor(e){I(this,"entities",[]);I(this,"corpses",[]);I(this,"nextId",1);I(this,"playerHits",new WeakSet);I(this,"spawnTimer",0);I(this,"aiCursor",0);I(this,"spawningEnabled",!0);this.rng=e}create(e,t,n,s){const r={id:this.nextId++,def:e,x:t,y:n,z:s,vx:0,vy:0,vz:0,yaw:this.rng.range(-Math.PI,Math.PI),health:e.health,state:"idle",stateTime:0,stateDuration:this.rng.range(.5,2),heading:0,attackCooldown:0,hurtTime:0,provoked:0,onGround:!1,age:0,walkPhase:0,burnTimer:0};return this.entities.push(r),r}tick(e,t,n,s={}){for(let o=this.corpses.length-1;o>=0;o--)this.corpses[o].deadAge+=n,this.corpses[o].deadAge>.9&&this.corpses.splice(o,1);if(this.spawnTimer+=n,this.spawningEnabled&&this.spawnTimer>=VS){this.spawnTimer=0;const o=HS(e,t,e.isNight,US(this.entities),this.rng);o&&this.create(o.def,o.x,o.y,o.z)}const r=this.entities.length,a=new Set;for(let o=0;o<Math.min(r,bf);o++)a.add(this.entities[(this.aiCursor+o)%r]);this.aiCursor=r>0?(this.aiCursor+bf)%r:0;for(let o=this.entities.length-1;o>=0;o--){const l=this.entities[o];if(GS(l,t,e.isNight)){this.entities.splice(o,1);continue}e.isBlockLoaded(Math.floor(l.x),Math.floor(l.z))&&(this.update(e,l,t,n,a.has(l),s),l.health<=0?this.kill(o,s):l.fuse>=l.def.blast?.fuse&&(this.entities.splice(o,1),s.explode?.(l)))}}damage(e,t,n,s){if(e.health<=0||e.hurtTime>ja*.5)return;this.playerHits.add(e),e.health-=t,e.hurtTime=ja,e.provoked=WS;const r=e.x-n,a=e.z-s,o=Math.hypot(r,a)||1;e.vx=r/o*xf,e.vz=a/o*xf,e.vy=Math.max(e.vy,KS)}raycast(e,t,n){let s=null;for(const r of this.entities){const a=r.def.size.w/2,o=ZS(e,t,r.x-a,r.y,r.z-a,r.x+a,r.y+r.def.size.h,r.z+a);o===null||o>n||(!s||o<s.distance)&&(s={entity:r,distance:o})}return s}clear(){this.entities.length=0}toJSON(){return this.entities.map(e=>({type:e.def.id,x:e.x,y:e.y,z:e.z,yaw:e.yaw,health:e.health}))}load(e){if(this.clear(),!!Array.isArray(e))for(const t of e){if(!t||typeof t!="object")continue;const n=t,s=fa.find(a=>a.id===n.type);if(!s||![n.x,n.y,n.z].every(a=>typeof a=="number"&&Number.isFinite(a)))continue;const r=this.create(s,n.x,n.y,n.z);typeof n.yaw=="number"&&(r.yaw=n.yaw),typeof n.health=="number"&&n.health>0&&(r.health=Math.min(s.health,n.health))}}kill(e,t){const[n]=this.entities.splice(e,1);n.deadAge=0,n.hurtTime=1,this.corpses.push(n),t.onKill?.(n,this.playerHits.has(n));for(const s of YS(n.def,this.rng))t.dropLoot?.(s,n.x,n.y+.5,n.z)}update(e,t,n,s,r,a){const o=t.def;t.age+=s,t.stateTime+=s,t.hurtTime=Math.max(0,t.hurtTime-s),t.provoked=Math.max(0,t.provoked-s),t.attackCooldown=Math.max(0,t.attackCooldown-s);const l=n.x-t.x,c=n.z-t.z,u=Math.hypot(l,n.y-t.y,c);if(r){const _=Math.floor(t.x),f=Math.floor(t.y+o.size.h*.5),g=Math.floor(t.z),M={x:t.x,y:t.y+o.size.h*.85,z:t.z},w={x:n.x,y:n.y+n.eyeHeight,z:n.z},v={distance:u,canSee:u<40&&_S(e,M,w),light:Lm(e,_,f,g,e.isNight),isNight:e.isNight,playerAlive:n.alive};CS(t,RS(t,v,this.rng))}o.burnsInDaylight&&!e.isNight&&e.getSkyLight(Math.floor(t.x),Math.floor(t.y+o.size.h),Math.floor(t.z))>=15&&(t.burnTimer+=s,t.burnTimer>=1&&(t.burnTimer-=1,t.health-=qS,t.hurtTime=ja));let h=t.heading;(t.state==="approach"||t.state==="attack")&&(h=Math.atan2(l,c)),t.state==="flee"&&(h=Math.atan2(-l,-c));const d=LS(t);if(!(t.hurtTime>ja*.6)){const _=Math.min(1,s*8);t.vx+=(Math.sin(h)*d-t.vx)*_,t.vz+=(Math.cos(h)*d-t.vz)*_}if(d>0&&(t.yaw=h),$l(o)){const _=t.state==="approach"||t.state==="attack"?n.y+1:e.highestSolidY(Math.floor(t.x),Math.floor(t.z))+3;t.vy+=(Math.sign(_-t.y)*Math.min(2,Math.abs(_-t.y))-t.vy)*Math.min(1,s*3)}else t.vy=Math.max(ju,t.vy+hr*s);const p=Em(e,t.x,t.y,t.z,t.vx*s,t.vy*s,t.vz*s,{width:o.size.w,height:o.size.h,stepHeight:t.onGround?.55:0});p.hitWall&&p.onGround&&d>0&&!$l(o)?t.vy=XS:p.onGround&&t.vy<0&&(t.vy=0),p.hitCeiling&&t.vy>0&&(t.vy=0),p.inWater&&!$l(o)&&(t.vy=Math.max(t.vy,1.5));const m=Math.hypot(p.x-t.x,p.z-t.z);if(t.walkPhase+=m*2.4,t.x=p.x,t.y=p.y,t.z=p.z,t.onGround=p.onGround,o.blast){const _=t.state==="attack"&&n.alive;_&&!t.fuse&&a.fuseLit?.(t),t.fuse=Math.max(0,(t.fuse??0)+(_?s:-s))}else if(t.state==="attack"&&t.attackCooldown<=0&&n.alive){t.attackCooldown=o.ranged?o.ranged.cooldown:yS;const _=Math.hypot(l,c)||1;if(o.ranged){if(o.ranged.damage>0){const f={x:t.x,y:t.y+o.size.h*.85,z:t.z},g={x:n.x-f.x,y:n.y+n.eyeHeight-f.y,z:n.z-f.z};a.shootProjectile?a.shootProjectile(f,g,o.ranged.speed,o.ranged.damage):a.damagePlayer?.(o.ranged.damage,t,l/_,c/_)}}else o.damage>0&&a.damagePlayer?.(o.damage,t,l/_,c/_)}}}function ZS(i,e,t,n,s,r,a,o){let l=0,c=Number.POSITIVE_INFINITY;const u=[[i.x,e.x,t,r],[i.y,e.y,n,a],[i.z,e.z,s,o]];for(const[h,d,p,m]of u){if(Math.abs(d)<1e-12){if(h<p||h>m)return null;continue}let _=(p-h)/d,f=(m-h)/d;if(_>f&&([_,f]=[f,_]),l=Math.max(l,_),c=Math.min(c,f),l>c)return null}return l}function JS(i){let e=i|0;return e=Math.imul(e^e>>>16,73244475),e=Math.imul(e^e>>>16,73244475),(e^e>>>16)>>>0}function $r(i,e,t=0){let n=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435769);return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),(n^n>>>16)>>>0}function xu(i,e,t,n=0){let s=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,461845907)^Math.imul(n|0,2654435769);return s=Math.imul(s^s>>>15,2246822507),s=Math.imul(s^s>>>13,3266489909),(s^s>>>16)>>>0}function jS(i,e,t=0){return $r(i,e,t)/4294967296}function vf(i,e,t,n=0){return xu(i,e,t,n)/4294967296}class xs{constructor(e){I(this,"state");this.state=e>>>0,this.state===0&&(this.state=2654435769)}next(){let e=this.state+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}nextInt(e){return Math.floor(this.next()*e)}range(e,t){return e+this.next()*(t-e)}intRange(e,t){return e+Math.floor(this.next()*(t-e+1))}chance(e){return this.next()<e}pick(e){return e[this.nextInt(e.length)]}shuffle(e){for(let t=e.length-1;t>0;t--){const n=this.nextInt(t+1),s=e[t];e[t]=e[n],e[n]=s}return e}}const rh=[];let Im=0;function ht(i,e,t,n=1,s="table"){const r={type:"shaped",id:`r${Im++}`,pattern:i,key:e,result:{item:t,count:n},station:s};return rh.push(r),r}function rn(i,e,t=1,n="hand"){const s={type:"shapeless",id:`r${Im++}`,ingredients:i,result:{item:e,count:t},station:n};return rh.push(s),s}for(const i of["log","log_pine","log_dune"])rn([i],"planks",4,"hand");ht(["P","P"],{P:"planks"},"stick",4,"hand");ht(["PP","PP"],{P:"planks"},"crafting_table",1,"hand");ht(["CCC","C C","CCC"],{C:"cobblestone"},"furnace",1);ht(["PPP","P P","PPP"],{P:"planks"},"chest",1);ht(["P P","PPP","P P"],{P:"planks"},"door_closed",3);ht(["C","S"],{C:"coal",S:"stick"},"torch",4);ht(["C","S"],{C:"charcoal",S:"stick"},"torch",4);ht([" S ","SCS","SSS"],{S:"stick",C:"coal"},"campfire",1);ht(["WWW","PPP"],{W:"wool",P:"planks"},"bed",1);ht(["BB","BB"],{B:"brick"},"bricks",1);ht(["SS","SS"],{S:"stone"},"stone_bricks",4);ht(["SS","SS"],{S:"sandstone"},"sandstone_bricks",4);ht(["SS","SS"],{S:"understone"},"understone_bricks",4);ht(["SS","SS"],{S:"emberstone"},"emberstone_bricks",4);ht(["SS","SS"],{S:"rustrock"},"rustrock_bricks",4);rn(["cobblestone","tall_grass"],"mossy_stone",1);ht([" D ","DGD"," D "],{D:"ember_dust",G:"glass"},"emberlight",1);ht(["I I"," T ","I I"],{I:"ferrite_ingot",T:"torch"},"ferro_lantern",1);const QS={pickaxe:{pattern:["MMM"," S "," S "],station:"table"},axe:{pattern:["MM ","MS "," S "],station:"table"},shovel:{pattern:[" M "," S "," S "],station:"hand"},hoe:{pattern:["MM "," S "," S "],station:"table"},sword:{pattern:[" M "," M "," S "],station:"hand"}},e1={wood:"planks",stone:"cobblestone",ferrite:"ferrite_ingot",aurum:"aurum_ingot",aetherite:"aetherite_gem"};for(const[i,e]of Object.entries(e1))for(const[t,n]of Object.entries(QS))ht(n.pattern,{M:e,S:"stick"},`${i}_${t}`,1,n.station);ht(["I "," I"],{I:"ferrite_ingot"},"ferrite_shears",1);ht(["S T","S T","S T"],{S:"stick",T:"string"},"bow",1);ht(["F","S","H"],{F:"feather",S:"stick",H:"stone_shard"},"arrow",4);const t1={head:["MMM","M M"],chest:["M M","MMM","MMM"],legs:["MMM","M M","M M"],feet:["M M","M M"]},n1={leather:"leather",ferrite:"ferrite_ingot",aurum:"aurum_ingot",aetherite:"aetherite_gem"};for(const[i,e]of Object.entries(n1))for(const[t,n]of Object.entries(t1))ht(n,{M:e},`${i}_${t}`,1);rn(["string","leather"],"name_tag",1);rn(["bone"],"ground_bone",3,"hand");ht(["WWW"],{W:"wheat"},"bread",1,"hand");rn(["wool","flower_red"],"wool_red",1);rn(["wool","flower_blue"],"wool_blue",1);rn(["wool","flower_yellow"],"wool_yellow",1);rn(["wool","cactus"],"wool_green",1);rn(["wool","coal"],"wool_black",1);rn(["cobblestone","flower_red"],"rosestone",2);rn(["cobblestone","sand"],"palestone",2);ht(["WWW","WWW","WWW"],{W:"wheat"},"straw_bale",1);rn(["straw_bale"],"wheat",9);ht(["I I"," I "],{I:"ferrite_ingot"},"bucket",1);ht(["CCC","CCC","CCC"],{C:"coal"},"coal_block",1);rn(["coal_block"],"coal",9);ht(["III","III","III"],{I:"ferrite_ingot"},"ferrite_block",1);rn(["ferrite_block"],"ferrite_ingot",9);ht(["III","III","III"],{I:"aurum_ingot"},"aurum_block",1);rn(["aurum_block"],"aurum_ingot",9);ht(["III","III","III"],{I:"copper_ingot"},"copper_block",1);rn(["copper_block"],"copper_ingot",9);ht(["GGG","GGG","GGG"],{G:"aetherite_gem"},"crystal_block",1);rn(["crystal_block"],"aetherite_gem",9);const la=rh,ah=[{input:"raw_ferrite",output:"ferrite_ingot",count:1,seconds:10},{input:"raw_copper",output:"copper_ingot",count:1,seconds:10},{input:"raw_aurum",output:"aurum_ingot",count:1,seconds:10},{input:"sand",output:"glass",count:1,seconds:10},{input:"clay_ball",output:"brick",count:1,seconds:10},{input:"cobblestone",output:"stone",count:1,seconds:10},{input:"cobbled_understone",output:"understone",count:1,seconds:10},{input:"raw_meat",output:"cooked_meat",count:1,seconds:12},{input:"log",output:"charcoal",count:1,seconds:12},{input:"log_pine",output:"charcoal",count:1,seconds:12},{input:"log_dune",output:"charcoal",count:1,seconds:12}];function Qo(i){return ah.find(e=>e.input===i)}const Ao=0,bu=1,Ro=2,i1=.5;function s1(){return{kind:"furnace",slots:[null,null,null],burnLeft:0,burnTotal:0,progress:0}}function vu(i){return i.burnLeft>0}function r1(i){const e=i.slots[Ao];if(!e)return!1;const t=Qo(e.item);if(!t)return!1;const n=i.slots[Ro];return n?n.item===t.output&&n.count+t.count<=da(n.item):!0}function a1(i){const e=i.slots[Ao];return e?Qo(e.item)?.seconds??0:0}function yf(i,e){const t=i[e];t&&(i[e]=t.count>1?{item:t.item,count:t.count-1}:null)}function o1(i,e){const t=r1(i);if(i.burnLeft<=0&&t){const a=i.slots[bu],o=a?nh(a.item):0;o>0&&(yf(i.slots,bu),i.burnLeft=o,i.burnTotal=o)}if(i.burnLeft<=0){i.progress=Math.max(0,i.progress-e*2);return}if(i.burnLeft=Math.max(0,i.burnLeft-e),!t){i.progress=0;return}i.progress+=e;const n=i.slots[Ao],s=n?Qo(n.item):void 0;if(!s||i.progress<s.seconds)return;i.progress=0,yf(i.slots,Ao);const r=i.slots[Ro];i.slots[Ro]=r?{item:r.item,count:r.count+s.count}:{item:s.output,count:s.count}}function l1(i,e){const t=vu(i);let n=Math.max(0,e);for(;n>1e-9;){const r=Math.min(n,i1);o1(i,r),n-=r}const s=vu(i);return{lit:s,changed:s!==t}}function c1(i,e){return i===bu?nh(e.item)>0:i===Ro?!1:Qo(e.item)!==void 0}function u1(i){const e=i.burnTotal>0?Math.round(i.burnLeft/i.burnTotal*100):0,t=a1(i),n=t>0?Math.round(i.progress/t*100):0;return{lit:vu(i),fuel:e,smelt:n}}const Pm=27;function h1(i){if(!i||typeof i!="object")return null;const e=i;if(typeof e.item!="string"||typeof e.count!="number"||e.count<=0)return null;const t={item:e.item,count:Math.floor(e.count)};return typeof e.durability=="number"&&(t.durability=e.durability),t}function Mf(i,e){const t=Array.isArray(i)?i:[],n=[];for(let s=0;s<e;s++)n.push(h1(t[s]));return n}function Zl(i){return typeof i=="number"&&Number.isFinite(i)&&i>0?i:0}function Jl(i,e,t){return`${i},${e},${t}`}function d1(i){return i==="furnace"?s1():{kind:"chest",slots:new Array(Pm).fill(null)}}class Co{constructor(){I(this,"states",new Map)}get size(){return this.states.size}get(e,t,n){return this.states.get(Jl(e,t,n))}open(e,t,n,s){const r=Jl(t,n,s),a=this.states.get(r);if(a&&a.kind===e)return a;const o=d1(e);return this.states.set(r,o),o}remove(e,t,n){const s=Jl(e,t,n),r=this.states.get(s);return r?(this.states.delete(s),r.slots.filter(a=>a!==null)):[]}*furnaces(){for(const[e,t]of this.states){if(t.kind!=="furnace")continue;const[n,s,r]=e.split(",").map(Number);yield[n,s,r,t]}}toJSON(){return[...this.states.entries()].sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>({key:e,state:JSON.parse(JSON.stringify(t))}))}static fromJSON(e){const t=new Co;if(!Array.isArray(e))return t;for(const n of e){if(!n||typeof n!="object")continue;const{key:s,state:r}=n;if(typeof s!="string"||!/^-?\d+,-?\d+,-?\d+$/.test(s)||!r||typeof r!="object")continue;const a=r;a.kind==="chest"?t.states.set(s,{kind:"chest",slots:Mf(a.slots,Pm)}):a.kind==="furnace"&&t.states.set(s,{kind:"furnace",slots:Mf(a.slots,3),burnLeft:Zl(a.burnLeft),burnTotal:Zl(a.burnTotal),progress:Zl(a.progress)})}return t}}const f1=.4,p1=.75,wf=.125;function m1(i,e){const t=mt(i);if(t.drops==="none")return[];if(t.drops==="self"){const s=sh(i);return s?[{item:s,count:1}]:[]}const n=[];for(const s of t.drops){if(s.chance!==void 0&&e.next()>=s.chance)continue;const r=e.intRange(s.min,s.max);r>0&&gs(s.item)&&n.push({item:s.item,count:r})}return n}class g1{constructor(){I(this,"drops",[])}spawn(e,t,n,s,r=2.5,a=f1){if(e.count<=0)return;const o={item:e.item,count:e.count,x:t,y:n,z:s,vy:r,age:0,pickupDelay:a};e.durability!==void 0&&(o.durability=e.durability),this.drops.push(o)}tick(e,t,n,s){for(const r of this.drops)r.age+=t,r.pickupDelay=Math.max(0,r.pickupDelay-t),!(n&&r.pickupDelay<=0&&this.attract(r,n,t))&&this.fall(e,r,t);this.merge();for(let r=this.drops.length-1;r>=0;r--){const a=this.drops[r];if(a.age>=zw){this.drops.splice(r,1);continue}if(!n||a.pickupDelay>0)continue;const o=a.x-n.x,l=a.y-(n.y+wo/2),c=a.z-n.z;if(o*o+l*l+c*c>hf*hf)continue;const u={item:a.item,count:a.count};a.durability!==void 0&&(u.durability=a.durability);const h=s(u);h?a.count=h.count:this.drops.splice(r,1)}}clear(){this.drops.length=0}attract(e,t,n){const s=t.x-e.x,r=t.y+wo/2-e.y,a=t.z-e.z,o=Math.hypot(s,r,a);if(o>qw||o<1e-6)return!1;const l=Math.min(o,Yw*n)/o;return e.x+=s*l,e.y+=r*l,e.z+=a*l,e.vy=0,!0}fall(e,t,n){t.vy=Math.max(ju,t.vy+hr*n);const s=t.y+t.vy*n,r=Math.floor(s-wf);if(t.vy<=0&&un(e.getBlock(Math.floor(t.x),r,Math.floor(t.z)))){t.y=r+1+wf,t.vy=0;return}t.y=s}merge(){for(let e=0;e<this.drops.length;e++){const t=this.drops[e];if(!(dr(t.item)>0))for(let n=this.drops.length-1;n>e;n--){const s=this.drops[n];if(s.item!==t.item||Math.hypot(t.x-s.x,t.y-s.y,t.z-s.z)>p1)continue;const r=da(t.item)-t.count;if(r<=0)break;const a=Math.min(r,s.count);t.count+=a,t.age=Math.min(t.age,s.age),s.count-=a,s.count<=0&&this.drops.splice(n,1)}}}}const _1=4,x1=.6,b1=.25,v1=.3,y1={tree_sable:{log:C.LOG,leaves:C.LEAVES,shape:"round",minTrunk:4,maxTrunk:5},tree_pine:{log:C.LOG_PINE,leaves:C.LEAVES_PINE,shape:"cone",minTrunk:6,maxTrunk:8},tree_dune:{log:C.LOG_DUNE,leaves:C.LEAVES_DUNE,shape:"flat",minTrunk:3,maxTrunk:4}};function oh(i){const e=mt(i).growth;return e!==void 0&&e.crop==="wheat"}function M1(i,e,t,n,s=_1){for(let r=0;r<=1;r++)for(let a=-s;a<=s;a++)for(let o=-s;o<=s;o++)if(i.getBlock(e+o,t+r,n+a)===C.WATER)return!0;return!1}function w1(i,e,t,n){const s=i.getBlock(e,t,n);if(s!==C.FARMLAND&&s!==C.FARMLAND_WET)return s;if(un(i.getBlock(e,t+1,n)))return i.setBlock(e,t,n,C.DIRT),C.DIRT;const r=M1(i,e,t,n)?C.FARMLAND_WET:C.FARMLAND;return r!==s&&i.setBlock(e,t,n,r),r}function lh(i,e,t,n,s=1){let r=i.getBlock(e,t,n),a=!1;for(let o=0;o<s;o++){const l=mt(r).growth?.next;if(l==null)break;r=l,a=!0}return a&&i.setBlock(e,t,n,r),a}function S1(i,e,t,n,s){return!oh(i.getBlock(e,t,n))||i.getBlock(e,t-1,n)!==C.FARMLAND_WET||s.next()>=x1?!1:lh(i,e,t,n)}function kr(i,e,t,n,s){if(t<1||t>=Je)return;const r=i.getBlock(e,t,n);(r===C.AIR||r===C.TALL_GRASS||mt(r).render==="cross")&&i.setBlock(e,t,n,s)}function Dm(i,e,t,n,s){const r=mt(i.getBlock(e,t,n)),a=r.saplingOf?y1[r.saplingOf]:void 0;if(!a)return!1;const o=s.intRange(a.minTrunk,a.maxTrunk);if(t+o+3>=Je)return!1;for(let c=1;c<=o+1;c++){const u=i.getBlock(e,t+c,n);if(u!==C.AIR&&mt(u).render!=="cross")return!1}i.setBlock(e,t,n,a.log);for(let c=1;c<o;c++)i.setBlock(e,t+c,n,a.log);const l=t+o;if(a.shape==="round")for(let c=-2;c<=1;c++){const u=c<=-1?2:1;for(let h=-u;h<=u;h++)for(let d=-u;d<=u;d++)u===2&&Math.abs(h)===2&&Math.abs(d)===2||kr(i,e+h,l+c,n+d,a.leaves)}else if(a.shape==="cone"){let c=0;for(let u=l;u>=t+2;u--){for(let h=-c;h<=c;h++)for(let d=-c;d<=c;d++)Math.abs(h)+Math.abs(d)>c+1||kr(i,e+h,u,n+d,a.leaves);c=(c+1)%3}}else{for(let c=-2;c<=2;c++)for(let u=-2;u<=2;u++)Math.abs(c)===2&&Math.abs(u)===2||kr(i,e+c,l,n+u,a.leaves);for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++)kr(i,e+c,l+1,n+u,a.leaves)}return kr(i,e,l+1,n,a.leaves),!0}function E1(i,e,t,n,s){const r=i.getBlock(e,t,n);return oh(r)||r===C.DEWBERRY_EMPTY?lh(i,e,t,n,s.intRange(1,2)):mt(r).saplingOf?s.next()<.45?Dm(i,e,t,n,s):!0:!1}function T1(i,e,t,n,s){const r=i.getBlock(e,t,n);if(r===C.FARMLAND||r===C.FARMLAND_WET){w1(i,e,t,n);return}if(oh(r)){S1(i,e,t,n,s);return}if(r===C.DEWBERRY_EMPTY){s.next()<v1&&lh(i,e,t,n);return}mt(r).saplingOf&&s.next()<b1&&Dm(i,e,t,n,s)}const A1={[Tm]:[1,0,0],[Am]:[-1,0,0],[fr]:[0,1,0],[Zo]:[0,-1,0],[_s]:[0,0,1],[Jo]:[0,0,-1]},R1={farmland_wet:"farmland"};function C1(i){return i==="seeds"?C.WHEAT_0:i==="water_bucket"?C.WATER:ih(i)?oa(i):-1}function Nm(i){return jw.has(i)}function km(i){if(i.id!==C.AIR&&Nm(i.id))return{x:i.x,y:i.y,z:i.z};const[e,t,n]=A1[i.face]??[0,1,0];return{x:i.x+e,y:i.y+t,z:i.z+n}}function L1(i,e){const t=hm/2;return i.x<e.x+t&&i.x+1>e.x-t&&i.z<e.z+t&&i.z+1>e.z-t&&i.y<e.y+wo&&i.y+1>e.y}function I1(i){const e=mt(i).name;return R1[e]??e}function Um(i,e,t){const n=mt(t),s=i.getBlock(e.x,e.y-1,e.z);return Jw.has(t)&&t!==C.DEWBERRY_EMPTY?s===C.FARMLAND||s===C.FARMLAND_WET?null:"wrong-soil":n.plantedOn?n.plantedOn.includes(I1(s))?null:"wrong-soil":n.needsSupport&&!un(s)?"no-support":null}function P1(i,e,t,n){const s=C1(t);if(s<0||s===C.AIR)return{ok:!1,reason:"not-placeable"};const r=km(e);if(r.y<1||r.y>=Je)return{ok:!1,reason:"out-of-world"};if(!Nm(i.getBlock(r.x,r.y,r.z)))return{ok:!1,reason:"occupied"};const a=Um(i,r,s);if(a)return{ok:!1,reason:a};if(un(s)&&L1(r,n))return{ok:!1,reason:"player"};i.setBlock(r.x,r.y,r.z,s);const o=t==="water_bucket"?{item:"bucket",count:1}:null;return{ok:!0,x:r.x,y:r.y,z:r.z,blockId:s,give:o}}function D1(i,e,t){if(ki(t)?.kind==="hoe"){const n=i.getBlock(e.x,e.y+1,e.z);return(e.id===C.GRASS||e.id===C.DIRT)&&!un(n)?(i.setBlock(e.x,e.y,e.z,C.FARMLAND),{ok:!0,x:e.x,y:e.y,z:e.z,consume:!1,give:null,wear:1}):{ok:!1}}if(t==="bucket"){const n=km(e);return i.getBlock(n.x,n.y,n.z)!==C.WATER?{ok:!1}:(i.setBlock(n.x,n.y,n.z,C.AIR),{ok:!0,...n,consume:!0,give:{item:"water_bucket",count:1},wear:0})}return{ok:!1}}function N1(i,e,t){const n=i.getBlock(t.x,t.y,t.z);switch(mt(n).interactive){case"door":{const s=n===C.DOOR_CLOSED;return i.setBlock(t.x,t.y,t.z,s?C.DOOR_OPEN:C.DOOR_CLOSED),{kind:"door",open:s}}case"crafting":return{kind:"crafting"};case"chest":return{kind:"container",state:e.open("chest",t.x,t.y,t.z),at:t};case"furnace":return{kind:"container",state:e.open("furnace",t.x,t.y,t.z),at:t};case"fume":return{kind:"fume",at:t};case"bed":{const s={x:t.x+.5,y:t.y+1,z:t.z+.5};return i.isNight?(i.skipToMorning(),{kind:"bed",slept:!0,spawn:s}):{kind:"bed",slept:!1,spawn:s}}default:return null}}function Sf(i,e,t,n){const s=[];let r=t+1;for(let a=0;a<8;a++,r++){const o=i.getBlock(e,r,n),l=mt(o);if(!l.needsSupport&&!l.plantedOn||!Um(i,{x:e,y:r,z:n},o))break;i.setBlock(e,r,n,C.AIR),s.push({x:e,y:r,z:n,id:o})}return s}const jl=["head","chest","legs","feet"],k1=20;function U1(i,e,t){if(i<=0||t<=0)return 0;const n=Math.max(i/5,i-t/(e+8));return t*(Math.max(0,Math.min(k1,n))/25)}class Lo{constructor(){I(this,"slots",jl.map(()=>null))}get points(){let e=0;for(const t of this.slots)t&&(e+=Ja(t.item)?.points??0);return e}get toughness(){let e=0;for(const t of this.slots)t&&(e+=Ja(t.item)?.toughness??0);return e}accepts(e,t){return Ja(t.item)?.slot===jl[e]}wear(){for(let e=0;e<this.slots.length;e++){const t=this.slots[e];if(!t)continue;const n=dr(t.item);if(n<=0)continue;const s=(t.durability??n)-1;this.slots[e]=s<=0?null:{item:t.item,count:1,durability:s}}}clear(){for(let e=0;e<this.slots.length;e++)this.slots[e]=null}toJSON(){return{slots:this.slots.map(e=>e?e.durability===void 0?{item:e.item,count:1}:{item:e.item,count:1,durability:e.durability}:null)}}static fromJSON(e){const t=new Lo;if(!e||typeof e!="object")return t;const n=e.slots;if(!Array.isArray(n))return t;for(let s=0;s<t.slots.length;s++){const r=n[s];if(!r||typeof r.item!="string")continue;const a=Ja(r.item);if(!a||a.slot!==jl[s])continue;const o=typeof r.durability=="number"&&Number.isFinite(r.durability)?Math.max(1,Math.min(a.durability,Math.floor(r.durability))):void 0;t.slots[s]=o===void 0?{item:r.item,count:1}:{item:r.item,count:1,durability:o}}return t}}function yu(i,e,t){return Number.isFinite(i)?Math.max(e,Math.min(t,Math.floor(i))):e}function Ql(i){const e=gs(i);return e?e.tool?kw:e.stackSize:Qu}function Wn(i,e,t){const n=dr(i);if(n<=0)return{item:i,count:e};const s=t===void 0?n:yu(t,1,n);return{item:i,count:e,durability:s}}function Ef(i){return Wn(i.item,i.count,i.durability)}class Io{constructor(){I(this,"slots");I(this,"hotbarIndex");this.slots=new Array(Nw).fill(null),this.hotbarIndex=0}get selected(){return this.slots[this.hotbarIndex]??null}get selectedIndex(){return this.hotbarIndex}set selectedIndex(e){this.hotbarIndex=yu(e,0,sn-1)}add(e){if(!Number.isFinite(e.count)||e.count<=0)return null;const t=Ql(e.item),n=dr(e.item)>0;let s=Math.floor(e.count);if(!n)for(let r=0;r<this.slots.length&&s>0;r++){const a=this.slots[r];if(!a||a.item!==e.item)continue;const o=t-a.count;if(o<=0)continue;const l=Math.min(o,s);this.slots[r]={item:a.item,count:a.count+l},s-=l}for(let r=0;r<this.slots.length&&s>0;r++){if(this.slots[r]!==null)continue;const a=Math.min(t,s);this.slots[r]=Wn(e.item,a,e.durability),s-=a}return s<=0?null:Wn(e.item,s,e.durability)}removeAt(e,t){const n=this.stackAt(e);if(!n||!Number.isFinite(t)||t<=0)return null;const s=Math.min(Math.floor(t),n.count);return s<=0?null:(this.slots[e]=s===n.count?null:Wn(n.item,n.count-s,n.durability),Wn(n.item,s,n.durability))}swap(e,t){if(!this.inBounds(e)||!this.inBounds(t)||e===t)return!1;const n=this.slots[e];return this.slots[e]=this.slots[t],this.slots[t]=n,!0}split(e){const t=this.stackAt(e);if(!t||t.count<2)return null;let n=-1;for(let a=0;a<this.slots.length;a++)if(a!==e&&this.slots[a]===null){n=a;break}if(n<0)return null;const s=Math.floor(t.count/2),r=Wn(t.item,s,t.durability);return this.slots[e]=Wn(t.item,t.count-s,t.durability),this.slots[n]=r,r}moveTo(e,t){if(!this.inBounds(e)||!this.inBounds(t)||e===t)return!1;const n=this.slots[e];if(!n)return!1;const s=this.slots[t];if(!s)return this.slots[t]=Ef(n),this.slots[e]=null,!0;if(s.item!==n.item)return!1;const r=Ql(s.item)-s.count;if(r<=0)return!1;const a=Math.min(r,n.count);return this.slots[t]=Wn(s.item,s.count+a,s.durability),this.slots[e]=a===n.count?null:Wn(n.item,n.count-a,n.durability),!0}count(e){let t=0;for(const n of this.slots)n&&n.item===e&&(t+=n.count);return t}consume(e,t){if(!Number.isFinite(t))return!1;const n=Math.floor(t);if(n<=0)return!0;if(this.count(e)<n)return!1;let s=n;for(let r=0;r<this.slots.length&&s>0;r++){const a=this.slots[r];if(!a||a.item!==e)continue;const o=Math.min(a.count,s);this.slots[r]=o===a.count?null:Wn(a.item,a.count-o,a.durability),s-=o}return!0}damage(e,t=1){const n=this.stackAt(e);if(!n||!Number.isFinite(t)||t<=0)return!1;const s=dr(n.item);if(s<=0)return!1;const r=(n.durability??s)-Math.floor(t);return r<=0?(this.slots[e]=null,!0):(this.slots[e]={item:n.item,count:n.count,durability:r},!1)}toJSON(){return{slots:this.slots.map(e=>e?Ef(e):null),hotbarIndex:this.hotbarIndex}}static fromJSON(e){const t=new Io,n=Array.isArray(e?.slots)?e.slots:[];for(let s=0;s<t.slots.length;s++){const r=n[s];if(!r||typeof r.item!="string"||typeof r.count!="number")continue;const a=Math.min(Math.floor(r.count),Ql(r.item));if(a<=0)continue;const o=typeof r.durability=="number"?r.durability:void 0;t.slots[s]=Wn(r.item,a,o)}return t.hotbarIndex=yu(e?.hotbarIndex??0,0,sn-1),t}stackAt(e){return this.inBounds(e)?this.slots[e]:null}inBounds(e){return Number.isInteger(e)&&e>=0&&e<this.slots.length}}const F1=[{item:"bread",min:1,max:3,chance:.9},{item:"coal",min:2,max:6,chance:.8},{item:"stick",min:3,max:8,chance:.7},{item:"arrow",min:4,max:10,chance:.5},{item:"leather",min:1,max:2,chance:.4},{item:"ferrite_ingot",min:1,max:2,chance:.25},{item:"apple",min:1,max:2,chance:.35},{item:"torch",min:2,max:4,chance:.3}];function O1(i){const e=[];for(const t of F1){if(i.next()>=t.chance)continue;const n=i.intRange(t.min,t.max);n>0&&e.push({item:t.item,count:n})}return e}const B1=.3,z1=5,H1=.25;class G1{constructor(){I(this,"list",[])}get count(){return this.list.length}shoot(e,t,n,s,r=!1){const a=Math.hypot(t.x,t.y,t.z)||1,o={x:e.x,y:e.y,z:e.z,vx:t.x/a*n,vy:t.y/a*n,vz:t.z/a*n,damage:s,life:z1,hostile:r};return this.list.push(o),o}tick(e,t,n){const s=[];for(let r=this.list.length-1;r>=0;r--){const a=this.list[r];if(a.life-=t,a.life<=0){this.list.splice(r,1);continue}a.vy+=hr*B1*t;let o=Math.hypot(a.vx,a.vy,a.vz)*t;const l=Math.hypot(a.vx,a.vy,a.vz)||1,c={x:a.vx/l,y:a.vy/l,z:a.vz/l};let u=null;for(;o>0&&!u;){const h=Math.min(H1,o);if(o-=h,n(a,c,h)){u={x:a.x,y:a.y,z:a.z,blocked:!1};break}a.x+=c.x*h,a.y+=c.y*h,a.z+=c.z*h,un(e.getBlock(Math.floor(a.x),Math.floor(a.y),Math.floor(a.z)))&&(u={x:a.x,y:a.y,z:a.z,blocked:!0})}u&&(s.push(u),this.list.splice(r,1))}return s}clear(){this.list.length=0}}const Tf=1.5,V1=5;function Fm(i,e){const t=mt(i);if(t.hardness<0)return"unbreakable";const n=e?ki(e):void 0,s=!!n&&t.tool!==null&&n.kind===t.tool;return s&&n.tier<t.tier?"blocked":s?"fast":"slow"}function Om(i,e){return mt(i).tier<=0?!0:Fm(i,e)==="fast"}function W1(i,e){const t=mt(i),n=Fm(i,e);if(n==="unbreakable"||n==="blocked")return Number.POSITIVE_INFINITY;if(t.hardness===0)return 0;if(n==="fast"){const r=ki(e??"")?.efficiency??1;return t.hardness*Tf/r}const s=Om(i,e)?Tf:V1;return t.hardness*s}function K1(i,e){return!e||!ki(e)?0:mt(i).hardness>0?1:0}class X1{constructor(){I(this,"target",null);I(this,"progress",0);I(this,"blocked",!1)}reset(){this.target=null,this.progress=0,this.blocked=!1}tick(e,t,n,s,r){if(!t)return this.reset(),null;const a=e.getBlock(t.x,t.y,t.z);this.target!==null&&this.target.x===t.x&&this.target.y===t.y&&this.target.z===t.z&&this.target.id===a||(this.target={x:t.x,y:t.y,z:t.z,id:a},this.progress=0,this.blocked=!1);const o=r&&mt(a).hardness>=0?0:W1(a,n);if(!Number.isFinite(o)){const l=!this.blocked;return this.blocked=!0,l?{kind:"blocked",x:t.x,y:t.y,z:t.z,id:a}:null}return this.progress=o<=0?1:this.progress+s/o,this.progress<1?null:(e.setBlock(t.x,t.y,t.z,0),this.reset(),{kind:"broken",x:t.x,y:t.y,z:t.z,id:a,harvest:!r&&Om(a,n),wear:r?0:K1(a,n)})}}const q1=10,Y1=50,$1=100;class Z1{constructor(e){I(this,"blocks",0);I(this,"kills",0);I(this,"days",0);I(this,"startTicks",0);this.dayTicks=e}reset(e=0){this.blocks=0,this.kills=0,this.days=0,this.startTicks=e}blockBroken(){this.blocks++}kill(){this.kills++}update(e){this.days=Math.max(0,Math.floor((e-this.startTicks)/this.dayTicks))}get value(){return this.blocks*q1+this.kills*Y1+this.days*$1}}const Af=89*Math.PI/180,ec=1e-6,tc=Math.PI*2;function J1(i){return((i+Math.PI)%tc+tc)%tc-Math.PI}function j1(i){return Math.min(Af,Math.max(-Af,i))}function Qa(i,e,t,n){const s=1-Math.pow(t,n*aa);return i+(e-i)*s}class Q1{constructor(e,t,n={}){I(this,"state");I(this,"canFly");this.world=e,this.canFly=n.canFly??!1,this.state={position:{x:t.x,y:t.y,z:t.z},velocity:{x:0,y:0,z:0},yaw:0,pitch:0,onGround:!1,inWater:!1,flying:!1,sprinting:!1}}spawnAt(e){const{position:t,velocity:n}=this.state;t.x=e.x,t.y=e.y,t.z=e.z,n.x=0,n.y=0,n.z=0,this.state.onGround=!1,this.state.inWater=!1,this.state.flying=!1,this.state.sprinting=!1}look(e,t){this.state.yaw=J1(this.state.yaw+e),this.state.pitch=j1(this.state.pitch+t)}eyePosition(){const{x:e,y:t,z:n}=this.state.position;return{x:e,y:t+Tw,z:n}}lookDirection(){const{yaw:e,pitch:t}=this.state,n=Math.cos(t);return{x:-Math.sin(e)*n,y:Math.sin(t),z:-Math.cos(e)*n}}move(e,t){if(!(t>0))return;let n=t;for(;n>ec;){const s=Math.min(n,Xw);this.step(e,s),n-=s}}step(e,t){const n=this.state,{position:s,velocity:r}=n;if(this.world.isBlockLoaded&&!this.world.isBlockLoaded(Math.floor(s.x),Math.floor(s.z))){r.x=0,r.y=0,r.z=0;return}n.flying=this.canFly&&e.fly;let a=e.forward,o=e.strafe;const l=Math.hypot(a,o);l>1&&(a/=l,o/=l),n.sprinting=e.sprint&&a>0&&!e.sneak&&!n.inWater;let c=Aw;n.flying?c=of:n.inWater?c=Za:n.sprinting&&(c=Rw),e.sneak&&!n.flying&&(c*=Vw);const u=Math.sin(n.yaw),h=Math.cos(n.yaw),d=(-u*a+h*o)*c,p=(-h*a-u*o)*c;let m=Ww;if(n.flying||n.onGround?m=lf:n.inWater&&(m=Kl),r.x=Qa(r.x,d,m,t),r.z=Qa(r.z,p,m,t),n.flying){const w=(e.jump?1:0)-(e.sneak?1:0);r.y=Qa(r.y,w*of,lf,t)}else n.inWater?(r.y+=hr*Kw*t,e.jump&&(r.y=Qa(r.y,Za,Kl,t)),r.y*=Math.pow(Kl,t*aa),r.y=Math.min(Za,Math.max(-Za,r.y))):(e.jump&&n.onGround&&(r.y=Cw,n.onGround=!1),r.y+=hr*t,r.y*=Math.pow(Lw,t*aa),r.y=Math.max(ju,r.y));const _=r.x*t,f=r.y*t,g=r.z*t,M=Em(this.world,s.x,s.y,s.z,_,f,g,{stepHeight:n.onGround&&!n.flying?dm:0});Math.abs(M.x-s.x)+ec<Math.abs(_)&&(r.x=0),Math.abs(M.z-s.z)+ec<Math.abs(g)&&(r.z=0),(M.onGround&&r.y<0||M.hitCeiling&&r.y>0)&&(r.y=0),s.x=M.x,s.y=M.y,s.z=M.z,n.onGround=M.onGround,n.inWater=M.inWater}}const Rf=1,eE=5,tE=2,Cf=1,nE=1,Lf=4,iE=17,If=4,sE=3,nc=4,rE=.01,aE=.05,oE=.2,ic=5,lE=-16;function qi(i,e,t){return Math.min(t,Math.max(e,i))}function Ur(i,e){return typeof i=="number"&&Number.isFinite(i)?i:e}function cE(i){return i<=cf?0:Math.ceil((i-cf)*Iw)}class Po{constructor(){I(this,"health",us);I(this,"hunger",hs);I(this,"saturation",ic);I(this,"air",ps);I(this,"exhaustion",0);I(this,"armorPoints",0);I(this,"armorToughness",0);I(this,"lastDamage",null);I(this,"peakY",null);I(this,"drownTimer",0);I(this,"starveTimer",0);I(this,"regenTimer",0)}get dead(){return this.health<=0}damage(e,t){if(this.dead||e<=0)return{amount:0,source:t,died:!1};const n=t==="mob"||t==="fall"?U1(this.armorPoints,this.armorToughness,e):0,s=Math.round((e-n)*10)/10;this.health=Math.max(0,this.health-s),this.lastDamage=t;const r={amount:s,source:t,died:this.dead};return n>0&&(r.absorbed=n),r}heal(e){this.dead||(this.health=qi(this.health+e,0,us))}canEat(e){return!this.dead&&So(e)!==void 0&&this.hunger<hs}eat(e){const t=So(e);return!t||!this.canEat(e)?!1:(this.hunger=qi(this.hunger+t.hunger,0,hs),this.saturation=qi(this.saturation+t.saturation,0,this.hunger),!0)}addExhaustion(e){for(this.exhaustion+=e;this.exhaustion>=nc;)this.exhaustion-=nc,this.saturation>0?this.saturation=Math.max(0,this.saturation-1):this.hunger=Math.max(0,this.hunger-1)}tick(e,t){const n=[];if(this.dead||e<=0)return n;const s=a=>{a.amount>0&&n.push(a)};if(t.y<lE)return s(this.damage(this.health,"void")),n;if(t.flying||t.inWater?this.peakY=null:t.onGround?(this.peakY!==null&&s(this.damage(cE(this.peakY-t.y),"fall")),this.peakY=null):this.peakY=this.peakY===null?t.y:Math.max(this.peakY,t.y),t.headInWater){const a=Math.max(0,e-this.air/Rf);if(this.air=Math.max(0,this.air-Rf*e),a>0)for(this.drownTimer+=a;this.drownTimer>=Cf&&!this.dead;)this.drownTimer-=Cf,s(this.damage(tE,"drown"))}else this.air=Math.min(ps,this.air+eE*e),this.drownTimer=0;let r=rE;if(t.moving&&(r+=t.sprinting?oE:aE),this.addExhaustion(r*e),this.hunger<=0)for(this.starveTimer+=e;this.starveTimer>=Lf&&!this.dead;)this.starveTimer-=Lf,s(this.damage(nE,"starve"));else this.starveTimer=0;if(this.hunger>iE&&this.health<us&&!this.dead)for(this.regenTimer+=e;this.regenTimer>=If&&this.health<us;)this.regenTimer-=If,this.heal(1),this.addExhaustion(sE);else this.regenTimer=0;return n}respawn(){this.health=uf,this.hunger=hs,this.saturation=ic,this.air=ps,this.exhaustion=0,this.lastDamage=null,this.peakY=null,this.drownTimer=0,this.starveTimer=0,this.regenTimer=0}toJSON(){return{health:this.health,hunger:this.hunger,saturation:this.saturation,air:this.air,exhaustion:this.exhaustion}}static fromJSON(e){const t=new Po;if(!e||typeof e!="object")return t;const n=e;return t.health=qi(Ur(n.health,us),0,us),t.health<=0&&(t.health=uf),t.hunger=qi(Ur(n.hunger,hs),0,hs),t.saturation=qi(Ur(n.saturation,ic),0,t.hunger),t.air=qi(Ur(n.air,ps),0,ps),t.exhaustion=qi(Ur(n.exhaustion,0),0,nc),t}}function uE(i){const e=[];for(let t=0;t<i.slots.length;t++){const n=i.slots[t];n&&(e.push(n),i.slots[t]=null)}return e}class ci extends Error{}const hE=/^-?\d+,-?\d+$/;function Bm(i){const e=[];let t=0;for(;t<i.length;){const n=i[t];let s=1;for(;t+s<i.length&&i[t+s]===n&&s<255;)s++;e.push(s,n),t+=s}return Uint8Array.from(e)}function dE(i,e){if(i.length%2!==0)throw new ci("Corrupt chunk data");const t=new Uint8Array(e);let n=0;for(let s=0;s<i.length;s+=2){const r=i[s];if(r===0||n+r>e)throw new ci("Corrupt chunk data");t.fill(i[s+1],n,n+r),n+=r}if(n!==e)throw new ci("Corrupt chunk data");return t}function zm(i){let e="";for(let t=0;t<i.length;t+=32768)e+=String.fromCharCode(...i.subarray(t,t+32768));return btoa(e)}function fE(i){let e;try{e=atob(i)}catch{throw new ci("Corrupt chunk data")}const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}class pE{constructor(){I(this,"cache",new Map);I(this,"encoded",0)}encode(e,t,n){const s=this.cache.get(e);if(s&&s.revision===t)return s.text;const r=zm(Bm(n));return this.cache.set(e,{revision:t,text:r}),this.encoded++,r}get encodedCount(){return this.encoded}retain(e){const t=new Set(e);for(const n of[...this.cache.keys()])t.has(n)||this.cache.delete(n)}}function mE(i,e){const t={};for(const n of[...i.chunks.keys()].sort()){const s=i.chunks.get(n);s&&(t[n]=e?e(n,s):zm(Bm(s)))}return{version:Sw,seed:i.seed>>>0,mode:i.mode,time:Math.max(0,Math.floor(i.time)),player:i.player,stats:i.stats,inventory:i.inventory,armor:i.armor??null,containers:i.containers,entities:i.entities,chunks:t}}function Js(i){return typeof i=="number"&&Number.isFinite(i)}function gE(i){if(!i||typeof i!="object")throw new ci("Missing player");const e=i;if(![e.x,e.y,e.z].every(Js))throw new ci("Invalid player position");const t=e.respawn,n=t&&[t.x,t.y,t.z].every(Js)?{x:t.x,y:t.y,z:t.z}:null;return{x:e.x,y:e.y,z:e.z,yaw:Js(e.yaw)?e.yaw:0,pitch:Js(e.pitch)?e.pitch:0,respawn:n}}function _E(i){if(!i||typeof i!="object")throw new ci("Save is not an object");const e=i;switch(e.version){case 1:{if(!Js(e.seed))throw new ci("Invalid seed");const t={};if(e.chunks&&typeof e.chunks=="object")for(const[n,s]of Object.entries(e.chunks))hE.test(n)&&typeof s=="string"&&(t[n]=s);return{version:1,seed:e.seed>>>0,mode:e.mode==="creative"?"creative":"survival",time:Js(e.time)&&e.time>=0?Math.floor(e.time):0,player:gE(e.player),stats:e.stats??null,inventory:e.inventory??null,armor:e.armor??null,containers:e.containers??[],entities:e.entities??[],chunks:t}}default:throw new ci(`Unsupported save version: ${String(e.version)}`)}}function xE(i){const e=new Map;for(const[t,n]of Object.entries(i.chunks))e.set(t,dE(fE(n),fo));return e}function Pf(i,e){return`world:${i>>>0}:${e}`}async function bE(i,e,t){await i.put(e,JSON.stringify(t))}async function vE(i,e){const t=await i.get(e);if(t===null)return null;let n;try{n=JSON.parse(t)}catch{throw new ci("Save is not valid JSON")}return _E(n)}class yE{constructor(e,t){I(this,"elapsed",0);I(this,"saving",!1);this.intervalSeconds=e,this.save=t}tick(e){return this.elapsed+=e,this.elapsed<this.intervalSeconds||this.saving?!1:(this.elapsed=0,this.now(),!0)}async now(){if(!this.saving){this.saving=!0;try{await this.save()}finally{this.saving=!1}}}}const se=_n,ME=[[2,2],[13,2],[2,13],[13,13]];function wE(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Mt(i){return new xs(wE(i))}function Ye(i,e,t,n){i.fillStyle=n,i.fillRect(e,t,se,se)}function B(i,e,t,n,s,r,a,o){const l=Math.max(0,n),c=Math.max(0,s),u=Math.min(se,n+r),h=Math.min(se,s+a);u<=l||h<=c||(i.fillStyle=o,i.fillRect(e+l,t+c,u-l,h-c))}function Re(i,e,t,n,s,r){B(i,e,t,n,s,1,1,r)}function es(i,e,t,n,s,r){for(let a=0;a<r;a++)Re(i,e,t,n.nextInt(se),n.nextInt(se),n.pick(s))}function Ss(i,e,t,n,s,r){for(let a=0;a<se;a++)for(let o=0;o<se;o++)n.next()<r&&Re(i,e,t,o,a,n.pick(s))}function nn(i,e,t,n){return{name:i,draw(s,r,a){Ye(s,r,a,e),Ss(s,r,a,Mt(i),t,n)}}}function Fr(i,e,t,n,s){return{name:i,draw(r,a,o){Ye(r,a,o,e);const l=Mt(i);for(let c=0;c<4;c++){const u=c*4,h=c%2===0?0:-4;for(let d=h;d<se;d+=8)B(r,a,o,d,u,7,3,t),B(r,a,o,d,u+2,7,1,n),l.chance(.5)&&B(r,a,o,d,u,7,1,s)}}}}function SE(i,e,t){return{name:i,draw(n,s,r){Ye(n,s,r,e);const a=Mt(i);for(let o=0;o<4;o++){const l=o*4,c=o%2===0?0:-3;for(let u=c;u<se+1;u+=7){const h=5+a.nextInt(2);B(n,s,r,u,l,h,3,a.pick(t)),B(n,s,r,u,l,h,1,a.pick(t))}}}}}function $s(i,e,t,n,s,r){return{name:i,draw(a,o,l){Ye(a,o,l,e);const c=Mt(i);Ss(a,o,l,c,t,.28);const u=4+c.nextInt(3);for(let h=0;h<u;h++){const d=1+c.nextInt(11),p=1+c.nextInt(11),m=2+c.nextInt(2),_=2+c.nextInt(2);B(a,o,l,d,p,m,_,n),B(a,o,l,d,p,m,1,s),c.chance(.5)&&Re(a,o,l,d,p,r)}}}}function Df(i,e,t,n,s,r){return{name:i,draw(a,o,l){Ye(a,o,l,e);const c=Mt(i);Ss(a,o,l,c,t,.35);for(let u=0;u<se;u++){const h=3+c.nextInt(3);B(a,o,l,u,0,1,h,n),Re(a,o,l,u,h,s),c.chance(.3)&&Re(a,o,l,u,1,r)}}}}function EE(i,e,t,n,s){return{name:i,draw(r,a,o){Ye(r,a,o,e);const l=Mt(i);for(let c=0;c<4;c++){const u=c*4;B(r,a,o,0,u+3,se,1,t);for(let h=0;h<3;h++){const d=l.nextInt(se-3);B(r,a,o,d,u+l.nextInt(3),2+l.nextInt(3),1,l.chance(.5)?n:s)}}}}}function sc(i,e,t,n){return{name:i,draw(s,r,a){Ye(s,r,a,e);const o=Mt(i);for(let l=0;l<se;l++){const c=o.next();c<.3?B(s,r,a,l,o.nextInt(8),1,6+o.nextInt(10),t):c<.55&&B(s,r,a,l,o.nextInt(10),1,4+o.nextInt(8),n)}B(s,r,a,0,0,1,se,t),B(s,r,a,se-1,0,1,se,n)}}}function rc(i,e,t,n,s){return{name:i,draw(r,a,o){Ye(r,a,o,s);for(let l=0;l<se;l++)for(let c=0;c<se;c++){const u=c-7.5,h=l-7.5,d=Math.sqrt(u*u+h*h);d<=6.5&&(d<1.5?Re(r,a,o,c,l,n):Re(r,a,o,c,l,Math.floor(d)%2===0?e:t))}}}}function Zs(i,e,t,n){return{name:i,draw(s,r,a){Ye(s,r,a,e);const o=Mt(i);for(let l=0;l<se;l+=2)for(let c=l/2%2;c<se;c+=2)o.chance(.75)&&B(s,r,a,c,l,2,2,t);es(s,r,a,o,[n],8)}}}function Nf(i,e,t,n,s){return{name:i,draw(r,a,o){Ye(r,a,o,e);const l=Mt(i);for(let c=0;c<se;c+=2)B(r,a,o,0,c,se,1,l.chance(.5)?t:n);for(const[c,u]of ME)Re(r,a,o,c,u,t),Re(r,a,o,c+1,u,n);s&&es(r,a,o,l,[s],10)}}}function kf(i,e,t,n,s){return{name:i,draw(r,a,o){Ye(r,a,o,e),B(r,a,o,0,0,se,1,t),B(r,a,o,0,se-1,se,1,t),B(r,a,o,0,0,1,se,t),B(r,a,o,se-1,0,1,se,t),B(r,a,o,2,2,1,5,n),B(r,a,o,3,2,1,3,n),B(r,a,o,11,9,1,4,n),s&&(Re(r,a,o,11,3,s),Re(r,a,o,10,3,s),Re(r,a,o,12,3,s),Re(r,a,o,11,2,s),Re(r,a,o,11,4,s),Re(r,a,o,4,11,s),Re(r,a,o,3,11,s),Re(r,a,o,5,11,s))}}}function TE(i){return{name:i,draw(e,t,n){Ye(e,t,n,"#3a6ea8");const s=Mt(i);for(let r=0;r<10;r++){const a=s.nextInt(se),o=s.nextInt(se-6);B(e,t,n,o,a,4+s.nextInt(4),1,s.chance(.5)?"#4a80bc":"#2e5c90")}for(let r=0;r<6;r++)Re(e,t,n,s.nextInt(se),s.nextInt(se),"#5a90cc")}}}function AE(i){return{name:i,draw(e,t,n){Ye(e,t,n,"#8a8378");const s=Mt(i);for(let r=0;r<24;r++){const a=s.nextInt(se),o=s.nextInt(se);B(e,t,n,a,o,1+s.nextInt(2),1+s.nextInt(2),s.pick(["#9a938a","#6e675e","#7d766d","#a49c92"]))}}}}function RE(i){return{name:i,draw(e,t,n){Ye(e,t,n,"#d8c890"),B(e,t,n,0,2,se,1,"#d0bc7e"),B(e,t,n,0,5,se,2,"#e0d0a0"),B(e,t,n,0,9,se,1,"#cbb878"),B(e,t,n,0,12,se,2,"#d5c488"),es(e,t,n,Mt(i),["#efe4b8"],12)}}}function CE(i){return{name:i,draw(e,t,n){Ye(e,t,n,"#3a3a3e");const s=Mt(i);for(let r=0;r<16;r++)B(e,t,n,s.nextInt(14),s.nextInt(14),2+s.nextInt(2),2+s.nextInt(2),s.pick(["#2a2a2e","#4a4a50","#323236","#444448"]))}}}function LE(i){return{name:i,draw(e,t,n){Ye(e,t,n,"#a8d4f0");const s=Mt(i);for(let r=0;r<9;r++)B(e,t,n,s.nextInt(8),s.nextInt(se),4+s.nextInt(6),1,s.chance(.5)?"#c2e4f8":"#8fc0e0");es(e,t,n,s,["#e0f2fc"],8)}}}function IE(i){return{name:i,draw(e,t,n){Ye(e,t,n,"#1f9a90");const s=Mt(i);for(let r=0;r<5;r++)B(e,t,n,1+s.nextInt(10),1+s.nextInt(10),3+s.nextInt(4),3+s.nextInt(4),s.pick(["#2ab5a8","#188a80","#35c8ba"]));es(e,t,n,s,["#8af0e4","#d0fff8"],10)}}}function PE(i){return{name:i,draw(e,t,n){const s=Mt(i);for(let r=0;r<se;r++)for(let a=0;a<se;a++){const o=(a*2+r)%7,l=o<1?"#c8bef8":o<3?"#8a7ad0":o<5?"#6a5ab0":"#5a4a9a";Re(e,t,n,a,r,l)}es(e,t,n,s,["#e0d8ff"],8)}}}function DE(i){return{name:i,draw(e,t,n){const s=Mt(i);for(let r=0;r<se;r++)for(let a=0;a<se;a++){const o=(a+r)%6,l=o<1?"#f0d060":o<3?"#d4af37":o<5?"#b89028":"#c9a430";Re(e,t,n,a,r,l)}es(e,t,n,s,["#ffe890"],6)}}}function NE(i){return{name:i,draw(e,t,n){Ye(e,t,n,"#ff9a30");const s=Mt(i);Ss(e,t,n,s,["#ffb45a","#ff8a20","#ffd070"],.5),B(e,t,n,4,4,8,8,"#ffd060"),B(e,t,n,6,6,4,4,"#fff0c0")}}}function kE(i){return{name:i,draw(e,t,n){Ye(e,t,n,"#55585a");const s=Mt(i);for(let r=0;r<4;r++){const a=r*4,o=r%2===0?0:-4;for(let l=o;l<se;l+=8)B(e,t,n,l,a,7,3,s.chance(.5)?"#7d7d7b":"#787876"),B(e,t,n,l,a+2,7,1,"#686866")}for(let r=0;r<9;r++)B(e,t,n,s.nextInt(12),s.nextInt(12),2+s.nextInt(3),2+s.nextInt(2),s.pick(["#4a8a34","#3f7a2c","#5a9a44"]))}}}function UE(i){return{name:i,draw(e,t,n){Ye(e,t,n,"#4a2e22");const s=Mt(i);Ss(e,t,n,s,["#5a3830","#3a2218","#63382c"],.4);for(let r=0;r<6;r++){let a=s.nextInt(se),o=s.nextInt(se);const l=4+s.nextInt(5);for(let c=0;c<l;c++)Re(e,t,n,a,o,s.chance(.5)?"#ff7a2f":"#ffb45a"),a+=s.nextInt(3)-1,o+=s.nextInt(2)}}}}function FE(i){return{name:i,draw(e,t,n){Ye(e,t,n,"#5a3226");const s=Mt(i);for(let r=0;r<4;r++){const a=r*4,o=r%2===0?0:-4;for(let l=o;l<se;l+=8)B(e,t,n,l,a,7,3,s.chance(.5)?"#6a3c2c":"#5f3628"),B(e,t,n,l,a+2,7,1,"#3f2418")}for(let r=0;r<4;r++){let a=s.nextInt(se),o=s.nextInt(se);const l=3+s.nextInt(4);for(let c=0;c<l;c++)Re(e,t,n,a,o,s.chance(.5)?"#ff7a2f":"#ffb45a"),a+=s.nextInt(3)-1,o+=s.nextInt(2)}}}}function Uf(i,e,t,n){return{name:i,draw(s,r,a){Ye(s,r,a,e);for(const o of[2,6,10,14])B(s,r,a,0,o,se,1,t);es(s,r,a,Mt(i),[n],18)}}}function Ff(i,e){return{name:i,draw(t,n,s){Ye(t,n,s,"#6a6a6e");const r=Mt(i);if(Ss(t,n,s,r,["#5f5f63","#757579"],.3),B(t,n,s,4,5,8,8,"#2e2e32"),B(t,n,s,5,4,6,1,"#2e2e32"),e)B(t,n,s,5,9,6,4,"#ff7a20"),B(t,n,s,6,8,4,4,"#ff9a30"),B(t,n,s,7,10,2,3,"#ffd060"),Re(t,n,s,8,11,"#fff0b0"),Re(t,n,s,5,8,"#ffb45a"),Re(t,n,s,10,8,"#ffb45a");else for(let a=7;a<13;a+=2)B(t,n,s,5,a,6,1,"#1f1f23")}}}function OE(i){return{name:i,draw(e,t,n){Ye(e,t,n,"#4a9a3a");const s=Mt(i);for(let r=2;r<se;r+=4)B(e,t,n,r,0,1,se,"#3a7e2c");for(let r=0;r<se;r++)s.chance(.25)&&Re(e,t,n,r,s.nextInt(se),"#e8e0a0")}}}function eo(i,e){return{name:i,draw(t,n,s){const r=Mt(i),a=e===3?"#b08830":e===2?"#7aa83c":"#5aa03c",o=e===3?"#d8b040":"#8ab040",l=3+e;for(let c=0;c<l;c++){const u=2+c*3+r.nextInt(2),h=3+e*3+r.nextInt(3),d=se-h;B(t,n,s,u,d,1,h,a),e>=2&&(B(t,n,s,u-1,d,3,2,o),e===3&&Re(t,n,s,u,d-1,o))}}}}function ac(i,e,t){return(n,s,r)=>{B(n,s,r,7,8,2,8,"#3f7a2c"),B(n,s,r,5,10,2,1,"#3f7a2c"),B(n,s,r,9,12,2,1,"#3f7a2c"),B(n,s,r,5,3,6,5,i),B(n,s,r,6,2,4,7,i),B(n,s,r,6,4,2,2,e),B(n,s,r,7,5,2,2,t)}}function Of(i,e,t,n){return(s,r,a)=>{B(s,r,a,7,9,2,7,n),B(s,r,a,4,5,8,4,i),B(s,r,a,5,4,6,1,i),B(s,r,a,5,5,3,1,e),Re(s,r,a,6,6,t),Re(s,r,a,9,6,t),Re(s,r,a,8,7,t)}}function oc(i,e,t,n){return(s,r,a)=>{B(s,r,a,7,9,2,7,i),n?(B(s,r,a,7,1,2,2,e),B(s,r,a,6,3,4,2,e),B(s,r,a,5,5,6,2,e),B(s,r,a,4,7,8,3,e),Re(s,r,a,6,4,t),Re(s,r,a,9,6,t),Re(s,r,a,5,8,t)):(B(s,r,a,5,3,6,1,e),B(s,r,a,4,4,8,2,e),B(s,r,a,3,6,10,4,e),B(s,r,a,5,10,6,1,e),Re(s,r,a,6,5,t),Re(s,r,a,9,6,t),Re(s,r,a,5,8,t),Re(s,r,a,10,7,t))}}function Bf(i){return(e,t,n)=>{B(e,t,n,3,6,10,5,"#3f7a2c"),B(e,t,n,5,4,6,2,"#4a8e30"),B(e,t,n,4,11,8,2,"#356a24"),i?(Re(e,t,n,5,7,"#4060d0"),Re(e,t,n,6,7,"#4060d0"),Re(e,t,n,9,8,"#6080f0"),Re(e,t,n,10,8,"#6080f0"),Re(e,t,n,7,10,"#4060d0"),Re(e,t,n,8,10,"#7090ff")):(B(e,t,n,6,6,1,2,"#7a5a34"),B(e,t,n,9,7,1,2,"#7a5a34"),Re(e,t,n,7,9,"#8a6a44"))}}function BE(i,e,t){B(i,e,t,5,0,6,2,"#d0ecfa"),B(i,e,t,6,2,4,3,"#d0ecfa"),B(i,e,t,7,5,2,5,"#d0ecfa"),B(i,e,t,7,10,1,3,"#d0ecfa"),B(i,e,t,6,2,1,4,"#ffffff"),B(i,e,t,9,1,1,4,"#a8d0e8")}function zE(i,e,t){Ye(i,e,t,"#3f8a30"),B(i,e,t,1,1,14,14,"#4a9a3a"),B(i,e,t,3,3,10,10,"#56a844"),B(i,e,t,6,6,4,4,"#66b854"),Re(i,e,t,7,7,"#8ad078")}function HE(i,e,t){const n=[[3,9,"#4a8e30"],[5,12,"#5aa03c"],[7,10,"#3f7a2c"],[8,13,"#5aa03c"],[10,11,"#4a8e30"],[12,8,"#3f7a2c"]];for(const[s,r,a]of n)B(i,e,t,s,se-r,1,r,a)}function GE(i,e,t){B(i,e,t,7,10,1,6,"#7a5a34"),B(i,e,t,3,8,1,4,"#6a4c2a"),B(i,e,t,11,7,1,5,"#6a4c2a"),B(i,e,t,5,5,1,4,"#7a5a34"),B(i,e,t,9,4,1,5,"#7a5a34"),B(i,e,t,6,4,1,3,"#8a6a44"),B(i,e,t,10,5,1,3,"#8a6a44")}function VE(i,e,t){B(i,e,t,7,7,2,9,"#7a5a34"),B(i,e,t,7,7,1,9,"#8a6a44"),B(i,e,t,6,3,4,4,"#ff9a30"),B(i,e,t,7,2,2,3,"#ffd060"),B(i,e,t,7,1,2,1,"#fff0b0"),Re(i,e,t,6,4,"#ffc860"),Re(i,e,t,9,4,"#ff7a20")}function WE(i,e,t){B(i,e,t,7,8,2,8,"#9adfd8"),B(i,e,t,4,4,8,4,"#5ec4d4"),B(i,e,t,5,3,6,1,"#5ec4d4"),B(i,e,t,5,5,6,2,"#7ad8e4"),Re(i,e,t,6,5,"#c8f6ff"),Re(i,e,t,9,6,"#c8f6ff"),Re(i,e,t,7,6,"#e6fbff"),Re(i,e,t,7,12,"#7ad8e4")}function KE(i,e,t){Ye(i,e,t,"#5f5f63"),B(i,e,t,1,1,14,14,"#4a4a4e"),B(i,e,t,2,2,12,12,"#5a5a5e"),B(i,e,t,6,6,4,4,"#3a3a3e")}function XE(i,e,t){Ye(i,e,t,"#6a6a6e"),B(i,e,t,0,0,se,1,"#5a5a5e"),B(i,e,t,0,5,se,1,"#565656"),B(i,e,t,0,10,se,1,"#565656"),B(i,e,t,3,3,10,2,"#4a4a4e"),B(i,e,t,3,12,10,2,"#4a4a4e")}function qE(i,e,t){Ye(i,e,t,"#b08c54"),B(i,e,t,0,5,se,1,"#6e4f2e"),B(i,e,t,0,10,se,1,"#6e4f2e"),B(i,e,t,5,0,1,se,"#6e4f2e"),B(i,e,t,10,0,1,se,"#6e4f2e"),B(i,e,t,1,1,3,3,"#c0a070"),B(i,e,t,11,11,4,4,"#9a7a48")}function YE(i,e,t){Ye(i,e,t,"#a8804c"),B(i,e,t,0,5,se,1,"#8a6839"),B(i,e,t,0,11,se,1,"#8a6839"),B(i,e,t,2,6,12,6,"#7a5a34"),B(i,e,t,3,7,10,1,"#b0b0b8"),B(i,e,t,12,6,2,3,"#6e4f2e")}function $E(i,e,t){Ye(i,e,t,"#b08c54"),B(i,e,t,0,5,se,1,"#8a6839"),B(i,e,t,0,11,se,1,"#8a6839"),B(i,e,t,2,3,5,4,"#9a7a48"),B(i,e,t,9,3,5,4,"#9a7a48"),B(i,e,t,2,3,5,1,"#6e4f2e"),B(i,e,t,9,3,5,1,"#6e4f2e"),Re(i,e,t,4,5,"#d8c070"),Re(i,e,t,11,5,"#d8c070")}function ZE(i,e,t){Ye(i,e,t,"#a8804c"),B(i,e,t,0,0,se,1,"#6e4f2e"),B(i,e,t,0,se-1,se,1,"#6e4f2e"),B(i,e,t,0,0,1,se,"#6e4f2e"),B(i,e,t,se-1,0,1,se,"#6e4f2e"),B(i,e,t,0,7,se,1,"#8a6839"),B(i,e,t,1,1,3,1,"#c8a06a")}function JE(i,e,t){Ye(i,e,t,"#a8804c"),B(i,e,t,0,5,se,1,"#8a6839"),B(i,e,t,0,11,se,1,"#8a6839"),B(i,e,t,0,7,se,3,"#5a4a3a"),Re(i,e,t,2,8,"#8a7a60"),Re(i,e,t,13,8,"#8a7a60")}function jE(i,e,t){Ye(i,e,t,"#a8804c"),B(i,e,t,0,5,se,1,"#8a6839"),B(i,e,t,0,11,se,1,"#8a6839"),B(i,e,t,0,7,se,3,"#5a4a3a"),Re(i,e,t,2,8,"#8a7a60"),Re(i,e,t,13,8,"#8a7a60"),B(i,e,t,6,6,4,5,"#c8a840"),B(i,e,t,7,9,2,2,"#3a2a14")}function QE(i,e,t){Ye(i,e,t,"#c03040"),B(i,e,t,0,0,se,4,"#f0f0e8"),B(i,e,t,0,3,se,1,"#d0d0c8"),B(i,e,t,0,4,se,1,"#a02838");for(const n of[4,8,12])B(i,e,t,n,5,1,11,"#b02838")}function eT(i,e,t){Ye(i,e,t,"#c03040"),B(i,e,t,0,0,se,2,"#f0f0e8"),B(i,e,t,0,12,se,1,"#a02838"),B(i,e,t,0,13,se,3,"#6e4f2e"),B(i,e,t,1,13,2,3,"#5a3f24"),B(i,e,t,13,13,2,3,"#5a3f24")}function tT(i,e,t){Ye(i,e,t,"#8a6a3e"),B(i,e,t,5,0,1,se,"#6e4f2e"),B(i,e,t,10,0,1,se,"#6e4f2e"),B(i,e,t,0,3,se,2,"#6e4f2e"),B(i,e,t,0,11,se,2,"#6e4f2e"),B(i,e,t,11,7,2,2,"#c8a840"),B(i,e,t,1,0,4,1,"#a88858")}function nT(i,e,t){Ye(i,e,t,"#5a5a5e"),B(i,e,t,1,1,14,14,"#6a6a70");for(const n of[4,7,10])B(i,e,t,3,n,10,2,"#2a2a2e");Re(i,e,t,1,1,"#8a8a90"),Re(i,e,t,14,1,"#8a8a90"),Re(i,e,t,1,14,"#8a8a90"),Re(i,e,t,14,14,"#8a8a90")}function iT(i,e,t){Ye(i,e,t,"#3f3f46"),B(i,e,t,0,0,se,2,"#6a6a70"),B(i,e,t,0,se-2,se,2,"#6a6a70"),B(i,e,t,0,0,2,se,"#6a6a70"),B(i,e,t,se-2,0,2,se,"#6a6a70"),B(i,e,t,2,2,12,12,"#ffd070"),B(i,e,t,4,4,8,8,"#ffe8a0"),B(i,e,t,7,0,2,se,"#5a5a60"),B(i,e,t,0,7,se,2,"#5a5a60"),Re(i,e,t,2,2,"#8a8a90"),Re(i,e,t,13,13,"#8a8a90")}function sT(i,e,t){Ye(i,e,t,"#2e1f14");const n=Mt("campfire_top");for(let s=0;s<14;s++)Re(i,e,t,n.nextInt(se),n.nextInt(se),n.pick(["#ff7a2f","#ffb45a","#ff5a10"]));B(i,e,t,2,6,12,3,"#6e4f2e"),B(i,e,t,6,2,3,12,"#6e4f2e"),B(i,e,t,2,6,12,1,"#8a6a3e"),B(i,e,t,6,2,1,12,"#8a6a3e")}function rT(i,e,t){Ye(i,e,t,"#3a2a1c"),B(i,e,t,1,10,14,3,"#6e4f2e"),B(i,e,t,2,13,12,3,"#5a3f24"),B(i,e,t,1,10,14,1,"#8a6a3e"),B(i,e,t,3,9,10,1,"#ff7a2f"),B(i,e,t,4,4,8,5,"#ff9a30"),B(i,e,t,6,2,4,4,"#ffd060"),B(i,e,t,7,1,2,2,"#fff0b0"),Re(i,e,t,5,9,"#ffb45a"),Re(i,e,t,10,9,"#ffb45a")}function aT(i){const e={};for(let t=0;t<i.length;t++)e[i[t].name]=t;return e}const Mu=[{name:"air",draw:()=>{}},nn("stone","#7a7a78",["#6e6e6c","#878785","#747472"],.35),nn("grass_top","#5d9b3a",["#528f32","#6bb044","#4c8630"],.4),nn("dirt","#8a6247",["#75523a","#966e50","#6b4a34"],.35),Df("grass_side","#8a6247",["#75523a","#966e50"],"#5d9b3a","#4a8030","#6bb044"),SE("cobblestone","#4f4f4f",["#8a8a88","#7b7b79","#969694"]),nn("sand","#dbcf98",["#d0c288","#e4d9a8","#c8b87c"],.3),nn("sandstone_top","#d8c890",["#d0bc82","#e2d29c"],.25),RE("sandstone_side"),AE("gravel"),TE("water"),rc("log_top","#a3814f","#8f6f42","#6e5433","#6b4a2c"),sc("log_side","#6e4f2e","#5a3f24","#7d5c38"),nn("leaves","#3f8f2f",["#2f7a24","#4fa03c","#27661e"],.5),EE("planks","#b08c54","#8a6a3e","#a07c48","#c0a06a"),kf("glass","#d4ecf6","#a8c8dc","#ffffff"),$s("coal_ore","#7a7a78",["#6e6e6c","#878785"],"#2e2e30","#44444a","#6a6a70"),$s("copper_ore","#7a7a78",["#6e6e6c","#878785"],"#b06a3a","#c88450","#e0a070"),$s("ferrite_ore","#7a7a78",["#6e6e6c","#878785"],"#8a939d","#b0b8c0","#d8e0e8"),$s("aurum_ore","#7a7a78",["#6e6e6c","#878785"],"#b89028","#d4af37","#ffe890"),$s("aetherite_ore","#7a7a78",["#6e6e6c","#878785"],"#2ab5a8","#5ad8c8","#d0fff4"),$s("ember_ore","#7a7a78",["#6e6e6c","#878785"],"#ff6a1f","#ff9a30","#ffe0a0"),CE("bedrock"),nn("snow","#f2f6fa",["#e4ecf4","#ffffff"],.3),Df("snow_grass_side","#8a6247",["#75523a","#966e50"],"#f2f6fa","#d8e4ee","#ffffff"),LE("ice"),nn("permafrost","#7a8a96",["#6a7a86","#8a9aa6","#728290"],.3),kf("frostglass","#dcebf6","#b0cfe0","#ffffff","#a8c8dc"),IE("glowcrystal"),{name:"icicle",draw:BE},{name:"cactus_top",draw:zE},OE("cactus_side"),{name:"tall_grass",draw:HE},{name:"flower_red",draw:ac("#d83a3a","#f06050","#f0d040")},{name:"flower_yellow",draw:ac("#f0c832","#ffe070","#c07820")},{name:"flower_blue",draw:ac("#3a6ad8","#6090f0","#f0e040")},{name:"mushroom_red",draw:Of("#d83a3a","#f06050","#f0f0e8","#e8dcc8")},{name:"mushroom_brown",draw:Of("#8a5a3a","#a07048","#6a4428","#d8c8a8")},{name:"dead_bush",draw:GE},{name:"torch",draw:VE},{name:"crafting_table_top",draw:qE},{name:"crafting_table_side",draw:YE},{name:"crafting_table_front",draw:$E},{name:"furnace_top",draw:KE},{name:"furnace_side",draw:XE},Ff("furnace_front",!1),Ff("furnace_front_lit",!0),{name:"chest_top",draw:ZE},{name:"chest_side",draw:JE},{name:"chest_front",draw:jE},{name:"bed_top",draw:QE},{name:"bed_side",draw:eT},{name:"door",draw:tT},Fr("bricks","#8a7a70","#9e4a3a","#7a3428","#b05848"),Fr("stone_bricks","#55585a","#7d7d7b","#686866","#8a8a88"),kE("mossy_stone"),Fr("sandstone_bricks","#b8a878","#d0c090","#bcaa7c","#e0d2a4"),UE("emberstone"),FE("emberstone_bricks"),nn("rustrock","#7a5040",["#8f6050","#634030","#a06848"],.4),Fr("rustrock_bricks","#5a3828","#8a5a48","#6a4232","#a07058"),NE("emberlight"),nn("understone","#4a4452",["#3a3442","#5a5464","#524c5c"],.35),Fr("understone_bricks","#38323f","#524c5c","#443e4c","#5e5870"),{name:"fume_vent",draw:nT},Uf("farmland","#5a3e28","#422e1c","#6a4c32"),Uf("farmland_wet","#42301c","#2e2012","#5a4430"),eo("wheat_0",0),eo("wheat_1",1),eo("wheat_2",2),eo("wheat_3",3),rc("log_pine_top","#8a6a48","#75583a","#5a4428","#4e3824"),sc("log_pine_side","#4e3824","#3e2c1a","#5e4830"),nn("leaves_pine","#2a6a4a",["#1e5538","#358058","#225e42"],.5),rc("log_dune_top","#c8a868","#b89858","#9a7c40","#a88848"),sc("log_dune_side","#a88848","#987838","#b89858"),nn("leaves_dune","#7a9a3a",["#6a8a2e","#8aaa48","#5e7e28"],.5),nn("clay","#a8a098",["#b8b0a8","#989088","#b0a8a0"],.25),nn("voidrock","#1e1a28",["#141020","#2a2438","#4a3a6a"],.35),Zs("wool_white","#f0f0ec","#e4e4e0","#ffffff"),Zs("wool_red","#c03040","#b02838","#d04050"),Zs("wool_blue","#3050c0","#2844a8","#4060d0"),Zs("wool_yellow","#e0c030","#d0b028","#f0d040"),{name:"ferro_lantern",draw:iT},{name:"campfire_top",draw:sT},{name:"campfire_side",draw:rT},{name:"glowshroom",draw:WE},PE("crystal_block"),DE("aurum_block"),Nf("ferrite_block","#9aa3ad","#c0c8d0","#7a838d"),Nf("copper_block","#b06a3a","#c88450","#905830","#6a9a80"),nn("coal_block","#2a2a2c",["#3a3a40","#1e1e22","#333338"],.5),{name:"sapling_sable",draw:oc("#6e4f2e","#4a9a3a","#3a7e2c",!1)},{name:"sapling_pine",draw:oc("#4e3824","#2a6a4a","#1e5538",!0)},{name:"sapling_dune",draw:oc("#a88848","#7a9a3a","#6a8a2e",!1)},{name:"dewberry_full",draw:Bf(!0)},{name:"dewberry_empty",draw:Bf(!1)},nn("rosestone","#a8777a",["#b88a8c","#98666a","#a07074"],.35),nn("palestone","#bdbdb6",["#cfcfc8","#a9a9a2","#c4c4bc"],.35),{name:"straw_bale_top",draw(i,e,t){Ye(i,e,t,"#d6b449"),Ss(i,e,t,Mt("straw_bale_top"),["#e6c85e","#c4a23a"],.4)}},{name:"straw_bale_side",draw(i,e,t){Ye(i,e,t,"#cdaa3e");for(let n=0;n<se;n+=4)B(i,e,t,0,n,se,1,"#9a7c26");for(let n=2;n<se;n+=4)B(i,e,t,0,n,se,1,"#e0c05a");B(i,e,t,3,0,1,se,"#8a6a20"),B(i,e,t,se-4,0,1,se,"#8a6a20")}},Zs("wool_green","#4f9a3a","#448a30","#62ae4a"),Zs("wool_black","#26262a","#1c1c20","#38383e")],Hm=aT(Mu);function oT(i){for(let e=0;e<Mu.length;e++){const t=e%Qt*se,n=(Qt-1-Math.floor(e/Qt))*se;i.clearRect(t,n,se,se),Mu[e].draw(i,t,n)}}function lT(){const i=document.createElement("canvas");i.width=Qt*se,i.height=Qt*se;const e=i.getContext("2d");if(!e)throw new Error("Unable to acquire 2D context for atlas canvas");return e.imageSmoothingEnabled=!1,oT(e),i}function Do(i,e){const t=mt(i);if(!t)return 0;const n=t.tiles;let s;if(t.render==="cross"?s=n.all:e===fr?s=n.top??n.all??n.side??n.front:e===Zo?s=n.bottom??n.all??n.side??n.front:e===Jo?s=n.front??n.side??n.all:s=n.side??n.all??n.front,s===void 0)return 0;const r=Hm[s];return r===void 0?0:r}function Gm(){const i=new lr(lT());return i.magFilter=ut,i.minFilter=ut,i.generateMipmaps=!1,i.wrapS=kn,i.wrapT=kn,i.needsUpdate=!0,i}const lc=`
attribute float sky;
attribute float block;
attribute float ao;
varying float vSky;
varying float vBlock;
varying float vAo;
varying float vShade;
varying vec2 vUv;
varying vec3 vWorldPosition;
void main() {
  vec3 n = normalize(mat3(modelMatrix) * normal);
  vSky = sky;
  vBlock = block;
  vAo = ao;
  vShade = n.y > 0.5 ? 1.0 : n.y < -0.5 ? 0.5 : abs(n.z) > 0.5 ? 0.8 : 0.6;
  vUv = uv;
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vWorldPosition = worldPosition.xyz;
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`,cc=`
uniform sampler2D uAtlas;
uniform float uDay;
uniform float uMinLight;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uFogStartFactor;
uniform float uFogDistance;
uniform vec3 uCameraPosition;
uniform float uWaterAlpha;
uniform float uAlphaTest;
varying float vSky;
varying float vBlock;
varying float vAo;
varying float vShade;
varying vec2 vUv;
varying vec3 vWorldPosition;
void main() {
  vec4 tex = texture2D(uAtlas, vUv);
  if (tex.a < uAlphaTest) discard;
  float light = max(max(uDay * vSky, vBlock), uMinLight);
  vec3 litColor = tex.rgb * light * vShade * vAo;
  float fogStart = uFogDistance * uFogStartFactor;
  float fogRange = max(uFogDistance - fogStart, 0.0001);
  float fogProgress = clamp((distance(vWorldPosition, uCameraPosition) - fogStart) / fogRange, 0.0, 1.0);
  float fogAmount = 1.0 - exp(-3.0 * uFogDensity * fogProgress);
  float alpha = tex.a * uWaterAlpha;
  gl_FragColor = vec4(mix(litColor, uFogColor, fogAmount), alpha);
}
`;function Vm(i,e="medium"){const t={uAtlas:{value:i},uDay:{value:1},uMinLight:{value:.12},uFogColor:{value:new Fe(.62,.76,.9)},uFogDensity:{value:ys[e].fogDensity},uFogStartFactor:{value:Uw},uFogDistance:{value:pm*16},uCameraPosition:{value:new F}},n=(s,r)=>({...t,uWaterAlpha:{value:s},uAlphaTest:{value:r}});return{terrain:new vn({vertexShader:lc,fragmentShader:cc,uniforms:n(1,0)}),water:new vn({vertexShader:lc,fragmentShader:cc,uniforms:n(.75,0),transparent:!0,depthWrite:!1}),plants:new vn({vertexShader:lc,fragmentShader:cc,uniforms:n(1,.5),side:Tn,alphaTest:.5})}}function cT(i){const e=new pn;return e.setAttribute("position",new Dt(i.positions,3)),e.setAttribute("normal",new Dt(i.normals,3)),e.setAttribute("uv",new Dt(i.uvs,2)),e.setAttribute("sky",new Dt(i.sky,1)),e.setAttribute("block",new Dt(i.block,1)),e.setAttribute("ao",new Dt(i.ao,1)),e.setIndex(new Dt(i.indices,1)),e}class uT{constructor(e,t,n={}){I(this,"chunks",new Map);I(this,"dirty",new Map);I(this,"materials");I(this,"clock");I(this,"centerX",0);I(this,"centerZ",0);I(this,"sequence",0);this.scene=e,this.world=t;const s=n.atlas??Gm();this.materials=n.materials??Vm(s),this.clock=n.clock??(()=>performance.now())}update(e,t){this.centerX=e,this.centerZ=t;for(const n of this.world.chunks.values())(n.meshDirty||!this.chunks.has(this.key(n.cx,n.cz)))&&this.markDirty(n.cx,n.cz);this.sortDirty()}markDirty(e,t){const n=this.key(e,t);this.dirty.has(n)||this.dirty.set(n,{cx:e,cz:t,sequence:this.sequence++})}rebuildBudgeted(e){const t=this.clock();let n=0;for(;this.dirty.size>0;){const[s,r]=this.nextDirty();this.dirty.delete(s);const a=this.world.getChunkIfLoaded(r.cx,r.cz);if(a?(this.rebuild(a),n++):this.dispose(r.cx,r.cz),this.clock()-t>e)break}return n}dispose(e,t){const n=this.key(e,t);this.dirty.delete(n);const s=this.chunks.get(n);if(s){for(const r of s.meshes)this.scene.remove(r),r.geometry.dispose();this.chunks.delete(n)}}rebuild(e){const t=this.key(e.cx,e.cz),n=pS(this.world,e,Do),s=[{arrays:n.opaque,material:this.materials.terrain},{arrays:n.water,material:this.materials.water},{arrays:n.plants,material:this.materials.plants}],r=[];for(const a of s){if(a.arrays.indices.length===0)continue;const o=new Ot(cT(a.arrays),a.material);o.position.set(e.cx*le,0,e.cz*Ee),o.userData.chunkX=e.cx,o.userData.chunkZ=e.cz,r.push(o)}this.disposeRendered(t);for(const a of r)this.scene.add(a);this.chunks.set(t,{meshes:r}),e.meshDirty=!1}disposeRendered(e){const t=this.chunks.get(e);if(t)for(const n of t.meshes)this.scene.remove(n),n.geometry.dispose()}nextDirty(){this.sortDirty();const e=this.dirty.entries().next();if(e.done)throw new Error("Dirty chunk queue unexpectedly empty");return e.value}sortDirty(){const e=[...this.dirty.entries()].sort(([,t],[,n])=>this.distance(t)-this.distance(n)||t.sequence-n.sequence);this.dirty.clear();for(const[t,n]of e)this.dirty.set(t,n)}distance(e){const t=Math.abs(e.cx-this.centerX),n=Math.abs(e.cz-this.centerZ);return Math.max(t,n)+Math.min(t,n)/2}key(e,t){return`${e},${t}`}}const hT=.32,dT=.08;class fT{constructor(e,t){I(this,"sprites",new Map);I(this,"materials",new Map);this.scene=e,this.icons=t}sync(e,t){const n=new Set(e);for(const[s,r]of this.sprites)n.has(s)||(this.scene.remove(r),this.sprites.delete(s));for(const s of e){let r=this.sprites.get(s);if(!r){const o=yw(s.item);r=o??new z0(this.material(s.item)),r.scale.setScalar(o?.42:hT),this.scene.add(r),this.sprites.set(s,r)}const a=Math.sin(t*3+s.x*1.7+s.z)*dT;r.position.set(s.x,s.y+.05+a,s.z),r.isMesh&&(r.rotation.y=t*1.2+s.x)}}dispose(){for(const e of this.sprites.values())this.scene.remove(e);this.sprites.clear();for(const e of this.materials.values())e.map?.dispose(),e.dispose();this.materials.clear()}material(e){const t=this.materials.get(e);if(t)return t;const n=new lr(this.icons.canvasFor(e));n.magFilter=ut,n.minFilter=ut,n.colorSpace=Ft;const s=new zp({map:n,transparent:!0,alphaTest:.1});return this.materials.set(e,s),s}}const pT=new Fe(1,.25,.2),wu=new Ni(1,1,1);function mn(i,e,t,n,s,r,a,o,l,c){const u=new fn({color:e});l.push(u),c.push(new Fe(e));const h=new Ot(wu,u);return h.scale.set(t,n,s),h.position.set(r,a,o),i.add(h),h}function Or(i,e,t,n,s,r,a,o,l){const c=new yt;return c.position.set(s,a,r),i.add(c),mn(c,e,t,n,t,0,-n/2,0,o,l),c}function mT(i){const e=new Ti,t=[],n=[],s=[],{w:r,h:a}=i.size,o=i.colors;switch(i.model){case"quadruped":{const l=a*.38;mn(e,o.body,r*.8,a*.42,r*1.25,0,l+a*.21,0,t,n),mn(e,o.head,r*.55,a*.4,r*.5,0,l+a*.42,r*.78,t,n),mn(e,o.accent,r*.3,a*.12,r*.12,0,l+a*.33,r*1.06,t,n);for(const[c,u]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.push(Or(e,o.legs,r*.22,l,c*r*.26,u*r*.42,l,t,n));break}case"bird":{const l=a*.25;mn(e,o.body,r*.7,a*.45,r*.9,0,l+a*.22,0,t,n),mn(e,o.head,r*.45,a*.35,r*.45,0,l+a*.55,r*.35,t,n),mn(e,o.accent,r*.18,a*.1,r*.25,0,l+a*.5,r*.65,t,n);for(const c of[-1,1])s.push(Or(e,o.legs,r*.1,l,c*r*.16,0,l,t,n));break}case"wisp":{mn(e,o.body,r*.8,a*.6,r*.8,0,a*.5,0,t,n),mn(e,o.head,r*.45,a*.3,r*.45,0,a*.95,0,t,n),mn(e,o.accent,r*.3,a*.25,r*.3,0,a*.12,0,t,n);break}case"crawler":{mn(e,o.body,r,a*.5,r*1.2,0,a*.45,0,t,n),mn(e,o.head,r*.6,a*.45,r*.45,0,a*.5,r*.75,t,n);for(const l of[-1,1])for(const c of[-1,0,1])s.push(Or(e,o.legs,r*.12,a*.35,l*r*.55,c*r*.4,a*.35,t,n));break}default:{const l=a*.45;mn(e,o.body,r*.75,a*.35,r*.4,0,l+a*.18,0,t,n),mn(e,o.head,r*.6,a*.22,r*.55,0,l+a*.46,0,t,n);for(const c of[-1,1])s.push(Or(e,o.legs,r*.22,l,c*r*.2,0,l,t,n)),s.push(Or(e,o.accent,r*.16,a*.32,c*r*.48,0,l+a*.34,t,n))}}return{group:e,legs:s,materials:t,colors:n}}class gT{constructor(e,t){I(this,"cubeMats",new Map);I(this,"materials",[]);I(this,"textures",new Map);I(this,"heldKey","");I(this,"swing",0);I(this,"bob",0);I(this,"walk",0);this.icons=t,this.scene=new Up,this.camera=new cn(e,window.innerWidth/window.innerHeight,.01,10),this.root=new yt,this.scene.add(this.root);const n=r=>{const a=new fn({color:r});return this.materials.push([a,new Fe(r)]),a},s=(r,a,o,l,c,u,h)=>{const d=new Ot(wu,n(l));return d.scale.set(r,a,o),d.position.set(c,u,h),d};this.arm=new yt,this.arm.add(s(.09,.5,.09,"#a8262c",0,-.3,0)),this.arm.add(s(.094,.035,.094,"#e6b93c",0,-.06,0)),this.arm.add(s(.085,.09,.085,"#d8a57a",0,-0,0)),this.arm.position.set(.3,-.24,-.5),this.arm.rotation.set(-.95,.35,.1),this.root.add(this.arm),this.itemMat=new fn({transparent:!0,alphaTest:.1,side:Tn}),this.item=new Ot(new ws(.2,.2),this.itemMat),this.item.position.set(.26,-.2,-.5),this.item.rotation.set(-.15,-.7,.1),this.item.visible=!1,this.root.add(this.item),this.cube=new Ot(wu,[]),this.cube.scale.setScalar(.13),this.cube.position.set(.25,-.17,-.5),this.cube.rotation.set(.3,-.65,0),this.cube.visible=!1,this.root.add(this.cube)}cubeFor(e){let t=this.cubeMats.get(e);return t||(t=[[_s,.7],[_s,.7],[fr,1],[Zo,.5],[Jo,.85],[_s,.7]].map(([s,r])=>{const a=new lr(this.icons.tileCanvas(e,s));return a.magFilter=ut,a.minFilter=ut,a.colorSpace=Ft,{mat:new fn({map:a}),shade:r}}),this.cubeMats.set(e,t),t)}setItem(e){const t=e?.item??"";if(t===this.heldKey)return;if(this.heldKey=t,this.cube.visible=!1,!t){this.item.visible=!1,this.arm.visible=!0;return}if(ih(t)&&oa(t)>0&&mt(oa(t))?.render!=="cross"){this.curCube=this.cubeFor(t),this.cube.material=this.curCube.map(s=>s.mat),this.cube.visible=!0,this.item.visible=!1,this.arm.visible=!1;return}this.curCube=null;let n=this.textures.get(t);n||(n=new lr(this.icons.canvasFor(t)),n.magFilter=ut,n.minFilter=ut,n.colorSpace=Ft,this.textures.set(t,n)),this.itemMat.map=n,this.itemMat.needsUpdate=!0,this.item.visible=!0,this.arm.visible=!1}update(e,{swinging:t,speed:n,light:s}){const r=t||this.swing>0?this.swing+e*4:0;this.swing=r<1?r:t?r%1:0,this.bob+=e*Math.min(n,6)*1.6,this.walk+=(Math.min(n/4.3,1)-this.walk)*(1-Math.exp(-e*10));const a=Math.sin(this.swing*Math.PI),o=this.walk,l=Math.sin(this.bob)*.012*o,c=-Math.abs(Math.cos(this.bob))*.016*o,u=document.body.classList.contains("bw-touch")?.07:0;this.root.position.set(l-a*.1,c+a*.05+u,-a*.06),this.root.rotation.x=-a*.18,this.root.rotation.y=a*.25;for(const[h,d]of this.materials)h.color.copy(d).multiplyScalar(s);if(this.itemMat.color.setScalar(s),this.curCube&&this.cube.visible)for(const h of this.curCube)h.mat.color.setScalar(s*h.shade)}render(e,t){this.camera.aspect!==t&&(this.camera.aspect=t,this.camera.updateProjectionMatrix()),e.autoClear=!1,e.clearDepth(),e.render(this.scene,this.camera),e.autoClear=!0}}class _T{constructor(e,t){I(this,"models",new Map);this.scene=e,this.lights=t}sync(e,t,n,s,r){const a=new Set(e);for(const[o,l]of this.models)if(!a.has(o)){this.scene.remove(l.group);for(const c of l.materials)c.dispose();this.models.delete(o)}for(const o of e){let l=this.models.get(o);l||(l=ww(o.def.id,o.id,o.def.size.h)??mT(o.def),this.models.set(o,l),this.scene.add(l.group));const c=o.x-t.x,u=o.z-t.z;if(l.group.visible=c*c+u*u<=n*n,!l.group.visible)continue;const h=o.def.model==="wisp"?Math.sin(r*2.5+o.id)*.08:0;l.group.position.set(o.x,o.y+h,o.z),l.group.rotation.y=o.yaw;const d=o.deadAge!==void 0;l.group.rotation.z=d?Math.min(1,o.deadAge/.35)*(Math.PI/2):0,l.group.scale.setScalar(d?Math.max(.01,Math.min(1,(.9-o.deadAge)/.3)):1+(o.fuse??0)*.12);const p=d?0:Math.sin(o.walkPhase)*.6;l.legs.forEach((w,v)=>{w.rotation.x=v%2===0?p:-p});const m=Math.floor(o.x),_=Math.floor(o.y+o.def.size.h*.5),f=Math.floor(o.z),g=.25+.75*Math.max(this.lights.getSkyLight(m,_,f)/15*s,this.lights.getBlockLight(m,_,f)/15),M=o.hurtTime>0;l.materials.forEach((w,v)=>{w.color.copy(l.colors[v]).multiplyScalar(g),M&&w.color.lerp(pT,.55),o.fuse>0&&Math.sin(o.fuse*24)>0&&w.color.setScalar(2.2)})}}dispose(){for(const e of this.models.values()){this.scene.remove(e.group);for(const t of e.materials)t.dispose()}this.models.clear()}}const xT=84,ls=128,zf=6,bT=.6;function vT(i,e){const t=new Uint8Array(i*i),n=(s,r,a)=>{const o=Math.floor(s/a),l=Math.floor(r/a),c=s/a-o,u=r/a-l,h=i/a,d=(g,M)=>$r((g%h+h)%h,(M%h+h)%h,e)/4294967296,p=c*c*(3-2*c),m=u*u*(3-2*u),_=d(o,l)+(d(o+1,l)-d(o,l))*p,f=d(o,l+1)+(d(o+1,l+1)-d(o,l+1))*p;return _+(f-_)*m};for(let s=0;s<i;s++)for(let r=0;r<i;r++){const a=n(r,s,16)*.6+n(r,s,8)*.3+n(r,s,4)*.1;t[s*i+r]=a>.56?1:0}return t}function Hf(i,e,t){const s=document.createElement("canvas");s.width=128,s.height=128;const r=s.getContext("2d"),a=r.createRadialGradient(128/2,128/2,128*.2,128/2,128/2,128/2);a.addColorStop(0,e+"aa"),a.addColorStop(1,e+"00");const o=document.createElement("canvas");o.width=128,o.height=128;const l=o.getContext("2d");l.beginPath(),l.arc(128/2,128/2,128*.27,0,Math.PI*2),l.fillStyle=i,l.fill(),t&&(l.globalCompositeOperation="destination-out",l.beginPath(),l.arc(128*.6,128*.42,128*.23,0,Math.PI*2),l.fill()),r.fillStyle=a,r.fillRect(0,0,128,128),r.drawImage(o,0,0);const c=new lr(s);return c.colorSpace=Ft,c}class yT{constructor(e){this.material=new vn({uniforms:{uTop:{value:new Fe},uHorizon:{value:new Fe},uFog:{value:new Fe},uSunDir:{value:new F(0,1,0)},uGlow:{value:0}},vertexShader:`varying vec3 vDir;
void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uFog; uniform vec3 uSunDir; uniform float uGlow;
varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uFog, uHorizon, smoothstep(-0.02, 0.10, h));
  col = mix(col, uTop, smoothstep(0.10, 0.65, h));
  float sun = max(dot(d, normalize(uSunDir)), 0.0);
  col += vec3(1.0, 0.55, 0.25) * pow(sun, 6.0) * uGlow * (1.0 - smoothstep(0.0, 0.5, h));
  gl_FragColor = vec4(col, 1.0);
}`,side:1,depthWrite:!1,fog:!1}),this.dome=new Ot(new Ni(1,1,1),this.material),this.dome.renderOrder=-10,this.dome.frustumCulled=!1;const t=n=>{const s=new Ot(new ws(1,1),new fn({map:n,transparent:!0,depthWrite:!1,fog:!1}));return s.renderOrder=-9,s.frustumCulled=!1,s};this.sun=t(Hf("#fff3c9","#ffc95a",!1)),this.moon=t(Hf("#eef4f6","#9fc6d6",!0)),e.add(this.dome,this.sun,this.moon)}update(e,t,n){const s=e.far*.85,r=n*Math.PI*2,a=new F(Math.cos(r),Math.sin(r),.25).normalize(),o=this.material.uniforms;this.dome.position.copy(e.position),this.dome.scale.setScalar(s*1.15),o.uTop.value.setRGB(t.top[0],t.top[1],t.top[2]),o.uHorizon.value.setRGB(t.horizon[0],t.horizon[1],t.horizon[2]),o.uFog.value.setRGB(t.fog[0],t.fog[1],t.fog[2]),o.uSunDir.value.copy(a),o.uGlow.value=Math.max(0,1-Math.abs(a.y)*3.2)*.85;for(const[l,c,u]of[[this.sun,a,.3],[this.moon,a.clone().multiplyScalar(-1),.24]])l.position.copy(e.position).addScaledVector(c,s),l.scale.setScalar(s*u),l.lookAt(e.position)}}class MT{constructor(e,t,n){I(this,"mesh");I(this,"texture");I(this,"material");I(this,"span");const s=document.createElement("canvas");s.width=ls,s.height=ls;const r=s.getContext("2d"),a=vT(ls,t);if(r){const l=r.createImageData(ls,ls);for(let c=0;c<a.length;c++)l.data[c*4]=255,l.data[c*4+1]=255,l.data[c*4+2]=255,l.data[c*4+3]=a[c]?215:0;r.putImageData(l,0,0)}this.texture=new lr(s),this.texture.magFilter=ut,this.texture.minFilter=ut,this.texture.wrapS=Ji,this.texture.wrapT=Ji,this.span=Math.max(256,n*3);const o=this.span/(ls*zf);this.texture.repeat.set(o,o),this.material=new fn({map:this.texture,transparent:!0,depthWrite:!1,side:Tn,fog:!1}),this.mesh=new Ot(new ws(this.span,this.span),this.material),this.mesh.rotation.x=-Math.PI/2,this.mesh.renderOrder=2,e.add(this.mesh)}update(e,t,n,s){this.mesh.position.set(e,xT,t);const r=ls*zf,a=n*bT;this.texture.offset.set((e+a)/r,-t/r),this.material.color.setScalar(Math.max(.25,s))}setVisible(e){this.mesh.visible=e}dispose(e){e.remove(this.mesh),this.mesh.geometry.dispose(),this.material.dispose(),this.texture.dispose()}}const wT=[[3,3],[12,4],[7,8],[4,12],[11,11],[8,2]];class ST{constructor(e){I(this,"cache",new Map);I(this,"ctx");this.ctx=e.getContext("2d",{willReadFrequently:!0})}colorsFor(e){const t=this.cache.get(e);if(t)return t;const n=mt(e),s=(n.particleTile?Hm[n.particleTile]:void 0)??Do(e,_s),r=s%Qt*_n,a=(Qt-1-Math.floor(s/Qt))*_n,o=[];if(this.ctx){const l=this.ctx.getImageData(r,a,_n,_n).data;for(const[c,u]of wT){const h=(u*_n+c)*4;l[h+3]<128||o.push(l[h]<<16|l[h+1]<<8|l[h+2])}}return o.length===0&&o.push(8947848),this.cache.set(e,o),o}}class ET{constructor(e,t){I(this,"mesh");I(this,"matrix",new qe);I(this,"color",new Fe);I(this,"quaternion",new hi);I(this,"position",new F);I(this,"scale",new F);this.scene=e,this.capacity=t;const n=new fn({color:16777215});this.mesh=new Vp(new Ni(1,1,1),n,Math.max(1,t)),this.mesh.instanceMatrix.setUsage(e0),this.mesh.frustumCulled=!1,this.mesh.count=0,e.add(this.mesh)}sync(e,t){const n=Math.min(e.length,this.capacity);for(let s=0;s<n;s++){const r=e[s],a=Math.min(1,r.life/(r.maxLife*.4));this.position.set(r.x,r.y,r.z),this.scale.setScalar(r.size*a),this.matrix.compose(this.position,this.quaternion,this.scale),this.mesh.setMatrixAt(s,this.matrix),this.mesh.setColorAt(s,this.color.setHex(r.color).multiplyScalar(t))}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const TT=8,AT=12,RT=.45,CT=.9,LT=.9;class IT{constructor(e){I(this,"particles",[]);this.cap=e}burst(e,t,n,s,r,a){if(s.length===0||this.cap<=0)return 0;const o=a??r.intRange(TT,AT);let l=0;for(let c=0;c<o;c++){this.particles.length>=this.cap&&this.particles.shift();const u=r.range(RT,CT);this.particles.push({x:e+r.range(-.35,.35),y:t+r.range(-.35,.35),z:n+r.range(-.35,.35),vx:r.range(-2,2),vy:r.range(1.5,4.5),vz:r.range(-2,2),life:u,maxLife:u,color:s[r.nextInt(s.length)],size:r.range(.07,.13)}),l++}return l}step(e,t=null){const n=Math.pow(LT,e*20);for(let s=this.particles.length-1;s>=0;s--){const r=this.particles[s];if(r.life-=e,r.life<=0){this.particles.splice(s,1);continue}r.vy+=hr*.6*e,r.vx*=n,r.vz*=n;const a=r.y+r.vy*e;t&&r.vy<0&&un(t.getBlock(Math.floor(r.x),Math.floor(a-r.size/2),Math.floor(r.z)))?(r.y=Math.floor(a-r.size/2)+1+r.size/2,r.vy=0,r.vx*=.5,r.vz*=.5):r.y=a,r.x+=r.vx*e,r.z+=r.vz*e}}setCap(e){this.cap=Math.max(0,Math.floor(e)),this.particles.length>this.cap&&this.particles.splice(0,this.particles.length-this.cap)}clear(){this.particles.length=0}}const sr=.08,PT={top:[.03,.04,.1],horizon:[.07,.08,.16],fog:[.05,.06,.12],sunIntensity:.05},Gf={top:[.32,.28,.44],horizon:[.86,.54,.32],fog:[.52,.42,.46],sunIntensity:.35},DT={top:[.36,.58,.88],horizon:[.74,.86,.96],fog:[.62,.76,.92],sunIntensity:1};function po(i,e,t){return i+(e-i)*t}function uc(i,e,t){return[po(i[0],e[0],t),po(i[1],e[1],t),po(i[2],e[2],t)]}function Vf(i,e,t){return{top:uc(i.top,e.top,t),horizon:uc(i.horizon,e.horizon,t),fog:uc(i.fog,e.fog,t),sunIntensity:po(i.sunIntensity,e.sunIntensity,t)}}function NT(i){const e=Math.min(1,Math.max(sr,i));return e<=.5?Vf(PT,Gf,(e-sr)/(.5-sr)):Vf(Gf,DT,(e-.5)/.5)}const Wf=[[1,0],[-1,0],[0,1],[0,-1]];function Kf(i){const e=[[0,0]];for(let t=1;t<=i;t++){for(let n=-t;n<=t;n++)e.push([n,-t]);for(let n=-t+1;n<=t;n++)e.push([t,n]);for(let n=t-1;n>=-t;n--)e.push([n,t]);for(let n=t-1;n>-t;n--)e.push([-t,n])}return e}function to(i,e){return Math.floor(i/e)}class Xf{constructor(e,t,n={}){I(this,"renderDistance");I(this,"unloadMargin");I(this,"loadsPerUpdate");I(this,"offsets");I(this,"counters",{centerCx:0,centerCz:0,loaded:0,pending:0,loadedLastUpdate:0,unloadedLastUpdate:0,loadedTotal:0,unloadedTotal:0});this.world=e,this.renderer=t,this.renderDistance=Math.max(0,Math.floor(n.renderDistance??pm)),this.unloadMargin=Math.max(0,Math.floor(n.unloadMargin??Gw)),this.loadsPerUpdate=Math.max(1,Math.floor(n.loadsPerUpdate??2)),this.offsets=Kf(this.renderDistance)}get stats(){return this.counters}update(e,t){const n=to(e,le),s=to(t,Ee);return this.counters.centerCx=n,this.counters.centerCz=s,this.counters.unloadedLastUpdate=this.unloadFar(n,s),this.counters.loadedLastUpdate=this.loadNear(n,s),this.counters.loaded=this.countLoaded(),this.counters.pending=this.countPending(n,s),this.counters}loadAllNow(e,t,n=this.renderDistance){const s=to(e,le),r=to(t,Ee),a=n===this.renderDistance?this.offsets:Kf(Math.min(n,this.renderDistance));let o=0;for(const[l,c]of a)this.load(s+l,r+c)&&o++;return this.counters.loaded=this.countLoaded(),this.counters.pending=this.countPending(s,r),o}loadNear(e,t){let n=0;for(const[s,r]of this.offsets){if(n>=this.loadsPerUpdate)break;this.load(e+s,t+r)&&n++}return n}load(e,t){if(this.world.isChunkLoaded(e,t))return!1;this.world.ensureChunk(e,t),this.renderer.markDirty(e,t);for(const[n,s]of Wf)this.world.isChunkLoaded(e+n,t+s)&&this.renderer.markDirty(e+n,t+s);return this.counters.loadedTotal++,!0}unloadFar(e,t){const n=this.renderDistance+this.unloadMargin,s=[];for(const r of this.world.chunks.values())Math.max(Math.abs(r.cx-e),Math.abs(r.cz-t))>n&&s.push([r.cx,r.cz]);for(const[r,a]of s){this.world.unloadChunk(r,a),this.renderer.dispose(r,a);for(const[o,l]of Wf)this.world.isChunkLoaded(r+o,a+l)&&this.renderer.markDirty(r+o,a+l)}return this.counters.unloadedTotal+=s.length,s.length}countLoaded(){return this.world.chunks.size}countPending(e,t){let n=0;for(const[s,r]of this.offsets)this.world.isChunkLoaded(e+s,t+r)||n++;return n}}function Br(i){return i*i*i*(i*(i*6-15)+10)}function ti(i,e,t){return i+(e-i)*t}const hc=new Int8Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);class yi{constructor(e){I(this,"perm",new Uint8Array(512));const t=new Uint8Array(256);for(let s=0;s<256;s++)t[s]=s;const n=new xs(e);for(let s=255;s>0;s--){const r=n.nextInt(s+1),a=t[s];t[s]=t[r],t[r]=a}for(let s=0;s<512;s++)this.perm[s]=t[s&255]}noise2(e,t){const n=Math.floor(e),s=Math.floor(t),r=n&255,a=s&255,o=e-n,l=t-s,c=Br(o),u=Br(l),h=this.perm,d=h[h[r]+a],p=h[h[r]+a+1],m=h[h[r+1]+a],_=h[h[r+1]+a+1],f=this.grad2(d,o,l),g=this.grad2(m,o-1,l),M=this.grad2(p,o,l-1),w=this.grad2(_,o-1,l-1);return ti(ti(f,g,c),ti(M,w,c),u)}noise3(e,t,n){const s=Math.floor(e),r=Math.floor(t),a=Math.floor(n),o=s&255,l=r&255,c=a&255,u=e-s,h=t-r,d=n-a,p=Br(u),m=Br(h),_=Br(d),f=this.perm,g=f[f[f[o]+l]+c],M=f[f[f[o]+l+1]+c],w=f[f[f[o]+l]+c+1],v=f[f[f[o]+l+1]+c+1],S=f[f[f[o+1]+l]+c],E=f[f[f[o+1]+l+1]+c],L=f[f[f[o+1]+l]+c+1],b=f[f[f[o+1]+l+1]+c+1],T=this.grad3(g,u,h,d),N=this.grad3(S,u-1,h,d),R=this.grad3(M,u,h-1,d),D=this.grad3(E,u-1,h-1,d),J=this.grad3(w,u,h,d-1),Q=this.grad3(L,u-1,h,d-1),H=this.grad3(v,u,h-1,d-1),$=this.grad3(b,u-1,h-1,d-1),q=ti(T,N,p),ie=ti(R,D,p),ee=ti(J,Q,p),ge=ti(H,$,p),xe=ti(q,ie,m),Se=ti(ee,ge,m);return ti(xe,Se,_)}fbm2(e,t,n,s=2,r=.5){let a=0,o=1,l=1,c=0;for(let u=0;u<n;u++)a+=this.noise2(e*l,t*l)*o,c+=o,o*=r,l*=s;return a/c}fbm3(e,t,n,s,r=2,a=.5){let o=0,l=1,c=1,u=0;for(let h=0;h<s;h++)o+=this.noise3(e*c,t*c,n*c)*l,u+=l,l*=a,c*=r;return o/u}ridged2(e,t,n){let s=0,r=1,a=1,o=0;for(let l=0;l<n;l++){const c=1-Math.abs(this.noise2(e*a,t*a));s+=c*c*r,o+=r,r*=.5,a*=2}return s/o}grad2(e,t,n){const s=e&7,r=s<4?t:n,a=s<4?n:t;return(s&1?-r:r)+(s&2?-a:a)}grad3(e,t,n,s){const r=e%12*3;return hc[r]*t+hc[r+1]*n+hc[r+2]*s}}function No(i,e,t){return i<e?e:i>t?t:i}function kT(i,e,t){const n=No((t-i)/(e-i),0,1);return n*n*(3-2*n)}const ch=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Wm(i,e,t,n){let s=0;for(;s<t.length;){const r=t[s++],a=t[s++],o=t[s++],l=t[s++];for(const c of ch){const u=r+c[0],h=a+c[1],d=o+c[2],p=i(u,h,d);p!==0&&(p<l?(e(u,h,d,0),t.push(u,h,d,p)):n.push(u,h,d,p))}}t.length=0}let no=null;function ko(i,e,t){if(!no){no=new Uint8Array(256);for(let l=0;l<256;l++)no[l]=eh(l)}const n=no;let s=Number.NaN,r=Number.NaN,a,o=0;for(;o<t.length;){const l=t[o++],c=t[o++],u=t[o++],h=t[o++];if(h<=1||c<0||c>=Je)continue;const d=l>>4,p=u>>4;if((d!==s||p!==r)&&(a=i.chunkAt(d,p),s=d,r=p),!(!a||(e?a.skyLight:a.blockLight)[c<<8|(u&15)<<4|l&15]!==h))for(let _=0;_<6;_++){let f=l,g=c,M=u;if(_===0?f++:_===1?f--:_===2?g++:_===3?g--:_===4?M++:M--,g<0||g>=Je)continue;const w=f>>4,v=M>>4;if((w!==s||v!==r)&&(a=i.chunkAt(w,v),s=w,r=v),!a)continue;const S=g<<8|(M&15)<<4|f&15,E=n[a.blocks[S]],L=h-(E>1?E:1);if(L<=0)continue;const b=e?a.skyLight:a.blockLight;b[S]<L&&(b[S]=L,t.push(f,g,M,L))}}t.length=0}function UT(i,e,t){let n=Zi;for(let s=Je-1;s>=0;s--){const r=i.blocks[Ut(e,s,t)],a=eh(r);a>=15?n=0:n=Math.max(0,n-a),i.skyLight[Ut(e,s,t)]=n}i.recomputeHeight(e,t)}function FT(i,e,t,n,s,r){const a=t+s,o=n+r,l=e.cx+s,c=e.cz+r,u=i.getChunkIfLoaded(l,c);if(!u)return Je-1;const h=(a%le+le)%le,d=(o%Ee+Ee)%Ee;return u.columnHeight(h,d)}function qf(i,e){const t=[],n=[];for(let s=0;s<Ee;s++)for(let r=0;r<le;r++)UT(e,r,s);for(let s=0;s<Ee;s++)for(let r=0;r<le;r++){const a=e.cx*le+r,o=e.cz*Ee+s;let l=e.columnHeight(r,s);for(const c of[[1,0],[-1,0],[0,1],[0,-1]]){const u=FT(i,e,a,o,c[0],c[1]);u>l&&(l=u)}l>=Je-1&&(l=Je-2);for(let c=1;c<=l;c++){const u=Ut(r,c,s);e.skyLight[u]>0&&t.push(a,c,o,e.skyLight[u])}}for(let s=0;s<Je;s++)for(let r=0;r<Ee;r++)for(let a=0;a<le;a++){const o=e.blocks[Ut(a,s,r)],l=_m(o);if(l>0){const c=Ut(a,s,r);e.blockLight[c]=l,n.push(e.cx*le+a,s,e.cz*Ee+r,l)}}OT(i,e,t,n),ko(i,!0,t),ko(i,!1,n)}function OT(i,e,t,n){const s=(a,o)=>{const l=e.cx*le+a,c=e.cz*Ee+o;for(let u=0;u<Je;u++){const h=Ut(a,u,o),d=e.skyLight[h];d>0&&t.push(l,u,c,d);const p=e.blockLight[h];p>0&&n.push(l,u,c,p)}};for(let a=0;a<le;a++)s(a,0),s(a,Ee-1);for(let a=0;a<Ee;a++)s(0,a),s(le-1,a);const r=(a,o,l)=>{const c=i.getChunkIfLoaded(a,o);if(c)for(let u=0;u<le;u++){const{lx:h,lz:d}=l(u),p=a*le+h,m=o*Ee+d;for(let _=0;_<Je;_++){const f=Ut(h,_,d),g=c.skyLight[f];g>0&&t.push(p,_,m,g);const M=c.blockLight[f];M>0&&n.push(p,_,m,M)}}};r(e.cx-1,e.cz,a=>({lx:le-1,lz:a})),r(e.cx+1,e.cz,a=>({lx:0,lz:a})),r(e.cx,e.cz-1,a=>({lx:a,lz:Ee-1})),r(e.cx,e.cz+1,a=>({lx:a,lz:0}))}function BT(i,e,t){const n=[],s=[],r=new Int16Array(Je);for(let c=0;c<Je;c++)r[c]=i.getSkyLight(e,c,t);let a=Zi;for(let c=Je-1;c>=0;c--){const u=i.getBlock(e,c,t),h=eh(u);h>=15?a=0:a=Math.max(0,a-h);const d=r[c];d!==a&&(i.setSkyLight(e,c,t,a),a<d&&n.push(e,c,t,d)),d<a&&s.push(e,c,t,a)}for(let c=0;c<Je;c++)for(const u of ch){const h=e+u[0],d=c+u[1],p=t+u[2];if(d<0||d>=Je)continue;const m=i.getSkyLight(h,d,p);m>0&&s.push(h,d,p,m)}Wm((c,u,h)=>i.getSkyLight(c,u,h),(c,u,h,d)=>i.setSkyLight(c,u,h,d),n,s),ko(i,!0,s)}function zT(i,e,t,n,s){const r=[],a=[],o=i.getBlockLight(e,t,n);o>0&&(i.setBlockLight(e,t,n,0),r.push(e,t,n,o)),s>0&&(i.setBlockLight(e,t,n,s),a.push(e,t,n,s));for(const u of ch){const h=e+u[0],d=t+u[1],p=n+u[2];if(d<0||d>=Je)continue;const m=i.getBlockLight(h,d,p);m>0&&a.push(h,d,p,m)}Wm((u,h,d)=>i.getBlockLight(u,h,d),(u,h,d,p)=>i.setBlockLight(u,h,d,p),r,a),ko(i,!1,a)}const dc=15,fc=77,pc=31,HT=601,GT=733,VT=909;class WT{constructor(e){I(this,"seedInt");I(this,"campChests",new Set);I(this,"pHeight");I(this,"pDetail");I(this,"pRidge");I(this,"pMountMask");I(this,"pTemp");I(this,"pHumid");I(this,"pCave");I(this,"pCave2");I(this,"pUnderstone");this.seedInt=e>>>0,this.pHeight=new yi(this.seedInt+1),this.pDetail=new yi(this.seedInt+2),this.pRidge=new yi(this.seedInt+3),this.pMountMask=new yi(this.seedInt+dc),this.pTemp=new yi(this.seedInt+fc),this.pHumid=new yi(this.seedInt+pc),this.pCave=new yi(this.seedInt+HT),this.pCave2=new yi(this.seedInt+GT),this.pUnderstone=new yi(this.seedInt+VT)}mountainMaskAt(e,t){return kT(.12,.52,this.pMountMask.fbm2(e*8e-4+dc,t*8e-4+dc,2))}temperatureAt(e,t,n){return this.pTemp.noise2(e*.0011,t*.0011)*.75+this.pTemp.noise2(e*.004+fc,t*.004+fc)*.25-(n-gn)*.007}humidityAt(e,t){return this.pHumid.noise2(e*.0013+pc,t*.0013+pc)}columnHeight(e,t){const n=this.pHeight.fbm2(e*.0016,t*.0016,4),s=this.pRidge.ridged2(e*.0045,t*.0045,3),r=this.mountainMaskAt(e,t),a=this.pDetail.fbm2(e*.02,t*.02,3),o=gn+n*12+r*(s*34-4)+a*2.5;return No(Math.round(o),3,Je-12)}biomeAtColumn(e,t,n){if(n<gn-1)return Kt.OCEAN;if(n<=gn+1)return Kt.BEACH;const s=this.mountainMaskAt(e,t);if(n>gn+26||s>.3&&n>gn+12)return Kt.MOUNTAINS;const r=this.temperatureAt(e,t,n),a=this.humidityAt(e,t);return r>.18&&a<.15?Kt.DESERT:r<-.25?Kt.SNOW_TAIGA:a>.05?Kt.FOREST:Kt.PLAINS}generateChunk(e){const t=new Int16Array(le*Ee),n=new Uint8Array(le*Ee);for(let s=0;s<Ee;s++)for(let r=0;r<le;r++){const a=e.cx*le+r,o=e.cz*Ee+s,l=this.columnHeight(a,o);t[s*le+r]=l;const c=this.biomeAtColumn(a,o,l);n[s*le+r]=c,e.setBiome(r,s,c),this.fillColumn(e,r,s,a,o,l,c)}this.placeOreVeins(e,t),this.decorateCaves(e,n,t),this.decorateSurface(e,n,t),this.placeStructures(e,n,t),e.blocks[Ut(0,0,0)]=C.BEDROCK,e.generated=!0,e.recomputeAllHeights(),e.modified=!1}fillColumn(e,t,n,s,r,a,o){const l=Ys(o),c=a<=gn,u=a<gn-7;e.setBlockRaw(t,0,n,C.BEDROCK);for(let h=1;h<=a;h++){let d;h===a?d=u&&o===Kt.OCEAN?jS(s,r,this.seedInt)<.5?C.GRAVEL:C.SAND:l.topBlock:h>=a-l.fillerDepth?d=l.fillerBlock:h>1&&o===Kt.DESERT&&h>a-6?d=C.SANDSTONE:d=this.understoneTop(s,r)>h?C.UNDERSTONE:C.STONE,this.shouldCarve(s,h,r,a,c)&&(d=C.AIR),d!==C.AIR&&e.setBlockRaw(t,h,n,d)}if(a<gn)for(let h=a+1;h<=gn;h++)e.setBlockRaw(t,h,n,C.WATER);l.snow&&!c&&a+1<Je&&this.shouldSnowCap(o,a)&&e.getBlock(t,a+1,n)===C.AIR&&!this.shouldCarve(s,a+1,r,a,c)&&e.setBlockRaw(t,a+1,n,C.SNOW_BLOCK)}shouldSnowCap(e,t){return e===Kt.MOUNTAINS&&t>gn+16}understoneTop(e,t){return 15+Math.round(this.pUnderstone.fbm2(e*.01,t*.01,2)*7)}shouldCarve(e,t,n,s,r){return t<=1||r&&t>s-5?!1:this.pCave.noise3(e*.05,t*.075,n*.05)>.6||t<40&&this.pCave2.noise3(e*.085,t*.11,n*.085)>.72}placeOreVeins(e,t){const n=new xs($r(e.cx,e.cz,this.seedInt^24301)),s=[{ore:C.COAL_ORE,count:10,minY:6,maxY:58,size:8},{ore:C.COPPER_ORE,count:6,minY:6,maxY:46,size:7},{ore:C.FERRITE_ORE,count:5,minY:4,maxY:40,size:6},{ore:C.EMBER_ORE,count:3,minY:4,maxY:30,size:5},{ore:C.AURUM_ORE,count:2,minY:2,maxY:24,size:5},{ore:C.AETHERITE_ORE,count:1,minY:2,maxY:15,size:4}];for(const r of s)for(let a=0;a<r.count;a++){const o=n.nextInt(le),l=n.nextInt(Ee),c=t[l*le+o],u=n.intRange(Math.min(r.minY,c-1),Math.min(r.maxY,Math.max(r.minY,c-2)));let h=o,d=u,p=l;const m=n.intRange(Math.max(2,r.size-3),r.size);for(let _=0;_<m;_++){if(d>1&&d<Je){const g=e.getBlock(h,d,p);(g===C.STONE||g===C.UNDERSTONE)&&e.setBlockRaw(h,d,p,r.ore)}const f=n.nextInt(6);f===0&&h<le-1?h++:f===1&&h>0?h--:f===2?d++:f===3?d--:f===4&&p<Ee-1?p++:f===5&&p>0&&p--}}}decorateCaves(e,t,n){for(let s=0;s<Ee;s++)for(let r=0;r<le;r++){const a=n[s*le+r],o=t[s*le+r],l=Ys(o),c=e.cx*le+r,u=e.cz*Ee+s,h=Math.min(a-2,52);for(let d=2;d<=h;d++){if(e.getBlock(r,d,s)!==C.AIR)continue;const p=e.getBlock(r,d-1,s),m=e.getBlock(r,d+1,s);if(p===C.AIR||m!==C.AIR)continue;const _=vf(c,d,u,this.seedInt^51729);(p===C.STONE||p===C.UNDERSTONE||p===C.DIRT||p===C.SAND)&&(_<.012?e.setBlockRaw(r,d,s,C.GLOWSHROOM):_<.016&&d<30&&p===C.UNDERSTONE?e.setBlockRaw(r,d,s,C.GLOWCRYSTAL):_<.02&&d<22&&p===C.UNDERSTONE?e.setBlockRaw(r,d,s,C.FUME_VENT):_<.05&&l.snow&&m===C.AIR&&e.setBlockRaw(r,d,s,C.ICICLE))}}}decorateSurface(e,t,n){for(let s=0;s<Ee;s++)for(let r=0;r<le;r++){const a=n[s*le+r],o=Ys(t[s*le+r]),l=e.cx*le+r,c=e.cz*Ee+s,u=e.getBlock(r,a,s);if(e.getBlock(r,a+1,s)!==C.AIR||u===C.WATER||u===C.AIR)continue;const h=vf(l,9871,c,this.seedInt);if(u===C.GRASS||u===C.SNOW_GRASS)if(h<o.grassDensity)e.setBlockRaw(r,a+1,s,C.TALL_GRASS);else if(h<o.grassDensity+o.flowerDensity){const d=xu(l,555,c,this.seedInt)%3;e.setBlockRaw(r,a+1,s,d===0?C.FLOWER_RED:d===1?C.FLOWER_YELLOW:C.FLOWER_BLUE)}else h<o.grassDensity+o.flowerDensity+.004&&e.setBlockRaw(r,a+1,s,C.DEWBERRY_FULL);else if(u===C.SAND&&o.id===Kt.DESERT)if(h<o.cactusDensity){const d=1+xu(l,999,c,this.seedInt)%3;for(let p=1;p<=d&&a+p<Je;p++)e.setBlockRaw(r,a+p,s,C.CACTUS)}else h<o.cactusDensity+.003&&e.setBlockRaw(r,a+1,s,C.DEAD_BUSH)}this.placeTrees(e,t,n)}placeTrees(e,t,n){const s=new xs($r(e.cx,e.cz,this.seedInt^32485));let r=Ys(t[Ee/2*le+le/2]).treeAttempts;if(r!==0)for(let a=0;a<r;a++){const o=s.intRange(3,le-4),l=s.intRange(3,Ee-4),c=n[l*le+o],u=Ys(t[l*le+o]);if(u.tree==="none")continue;const h=e.getBlock(o,c,l),d=e.getBlock(o,c+1,l);!(h===u.topBlock||u.tree==="pine"&&(h===C.STONE||h===C.SNOW_GRASS||h===C.PERMAFROST))||d!==C.AIR||u.treeAttempts>4&&!s.chance(.85)||(u.tree==="sable"?this.placeSableTree(e,o,c+1,l,s):u.tree==="pine"?this.placePineTree(e,o,c+1,l,s):u.tree==="dune"&&this.placeDuneTree(e,o,c+1,l,s))}}setIfReplaceable(e,t,n,s,r){if(t<0||t>=le||s<0||s>=Ee||n<0||n>=Je)return;const a=e.getBlock(t,n,s);(a===C.AIR||a===C.LEAVES||a===C.LEAVES_PINE||a===C.LEAVES_DUNE||a===C.TALL_GRASS)&&e.setBlockRaw(t,n,s,r)}placeSableTree(e,t,n,s,r){const a=r.intRange(4,5);for(let c=0;c<a;c++)this.setIfReplaceable(e,t,n+c,s,C.LOG);const o=n+a,l=[{dy:-1,r:2},{dy:0,r:2},{dy:1,r:1},{dy:2,r:1}];for(const c of l)for(let u=-c.r;u<=c.r;u++)for(let h=-c.r;h<=c.r;h++)u===0&&h===0&&c.dy<=1||Math.abs(u)===c.r&&Math.abs(h)===c.r&&c.r>1||this.setIfReplaceable(e,t+u,o+c.dy,s+h,C.LEAVES);this.setIfReplaceable(e,t,o+2,s,C.LEAVES)}placePineTree(e,t,n,s,r){const a=r.intRange(6,9);for(let c=0;c<a;c++)this.setIfReplaceable(e,t,n+c,s,C.LOG_PINE);const o=n+a-1;let l=0;for(let c=o+1;c>=n+1;c--){for(let u=-l;u<=l;u++)for(let h=-l;h<=l;h++)u===0&&h===0&&c<=o||Math.abs(u)+Math.abs(h)>l+1||this.setIfReplaceable(e,t+u,c,s+h,C.LEAVES_PINE);l=(l+1)%3}this.setIfReplaceable(e,t,o+1,s,C.LEAVES_PINE)}placeDuneTree(e,t,n,s,r){const a=r.intRange(3,4);for(let l=0;l<a;l++)this.setIfReplaceable(e,t,n+l,s,C.LOG_DUNE);const o=n+a;for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++)Math.abs(l)===2&&Math.abs(c)===2||this.setIfReplaceable(e,t+l,o,s+c,C.LEAVES_DUNE);for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)this.setIfReplaceable(e,t+l,o+1,s+c,C.LEAVES_DUNE);this.setIfReplaceable(e,t,o+2,s,C.LEAVES_DUNE)}placeStructures(e,t,n){const s=new xs($r(e.cx,e.cz,this.seedInt^22300)),r=Ys(t[Ee/2*le+le/2]);if(s.chance(r.boulderChance)){const a=s.intRange(2,le-3),o=s.intRange(2,Ee-3),l=n[o*le+a],c=s.intRange(3,7);for(let u=0;u<c;u++){const h=a+s.intRange(-2,2),d=o+s.intRange(-2,2),p=l+s.intRange(0,1);h<0||h>=le||d<0||d>=Ee||e.getBlock(h,p,d)===C.AIR&&e.setBlockRaw(h,p,d,s.chance(.6)?C.MOSSY_STONE:C.STONE)}}if(s.chance(r.campChance)){const a=s.intRange(4,le-5),o=s.intRange(4,Ee-5),l=n[o*le+a];let c=!0,u=l,h=l;for(let d=-2;d<=2;d++)for(let p=-2;p<=2;p++){const m=n[(o+p)*le+(a+d)];m>u&&(u=m),m<h&&(h=m)}if(u-h>2&&(c=!1),c)for(let d=-2;d<=2&&c;d++)for(let p=-2;p<=2;p++){const m=n[(o+p)*le+(a+d)];if(e.getBlock(a+d,m,o+p)===C.WATER){c=!1;break}const _=Math.min(gn+2,Je-1);for(let f=m+1;f<=_;f++)if(e.getBlock(a+d,f,o+p)===C.WATER){c=!1;break}if(!c)break}if(c){const d=u;for(let p=-2;p<=2;p++)for(let m=-2;m<=2;m++){const _=e.getBlock(a+p,d,o+m);_!==C.WATER&&_!==C.BEDROCK&&e.setBlockRaw(a+p,d,o+m,C.PLANKS);for(let f=1;f<=3;f++){const g=e.getBlock(a+p,d+f,o+m);g!==C.AIR&&g!==C.PLANKS&&g!==C.WATER&&e.setBlockRaw(a+p,d+f,o+m,C.AIR)}}e.setBlockRaw(a,d+1,o,C.CAMPFIRE),e.setBlockRaw(a+1,d+1,o,C.LOG),e.setBlockRaw(a-1,d+1,o,C.LOG),e.setBlockRaw(a+2,d+1,o+2,C.CHEST),this.campChests.add(`${e.cx*le+a+2},${d+1},${e.cz*Ee+o+2}`)}}}}const wi=Ew*aa;class KT{constructor(e,t){I(this,"seedInt");I(this,"generator");I(this,"chunks",new Map);I(this,"storedChunks",new Map);I(this,"revisions",new Map);I(this,"time",0);I(this,"cacheKeys",new Float64Array(16).fill(Number.NaN));I(this,"cacheChunks",new Array(16).fill(void 0));this.seedInt=e>>>0,this.generator=t??new WT(this.seedInt)}chunkAt(e,t){const n=(e*31+t&15)>>>0,s=e*1e5+t;if(this.cacheKeys[n]===s)return this.cacheChunks[n];const r=this.chunks.get(os(e,t));return this.cacheKeys[n]=s,this.cacheChunks[n]=r,r}invalidateChunkCache(){this.cacheKeys.fill(Number.NaN),this.cacheChunks.fill(void 0)}get loadedChunkCount(){return this.chunks.size}isChunkLoaded(e,t){return this.chunks.has(os(e,t))}getChunkIfLoaded(e,t){return this.chunkAt(e,t)}ensureChunk(e,t){const n=os(e,t),s=this.chunks.get(n);if(s)return s;const r=new iS(e,t);this.generator.generateChunk(r);const a=this.storedChunks.get(n);return a&&a.length===r.blocks.length&&(r.blocks.set(a),r.modified=!0,r.recomputeAllHeights(),this.storedChunks.delete(n)),this.chunks.set(n,r),this.invalidateChunkCache(),qf(this,r),r}unloadChunk(e,t){const n=os(e,t),s=this.chunks.get(n);return s&&(s.modified&&this.storedChunks.set(n,s.blocks.slice()),this.chunks.delete(n),this.invalidateChunkCache()),s}getBlock(e,t,n){if(t<0)return C.BEDROCK;if(t>=Je)return C.AIR;const s=Math.floor(e/le),r=Math.floor(n/Ee),a=this.chunkAt(s,r);return a?a.blocks[Ut(e-s*le,t,n-r*Ee)]:C.AIR}isCampChest(e,t,n){return this.generator.campChests.has(`${e},${t},${n}`)}isBlockLoaded(e,t){return this.isChunkLoaded(Math.floor(e/le),Math.floor(t/Ee))}setBlock(e,t,n,s){if(t<1||t>=Je)return!1;const r=Math.floor(e/le),a=Math.floor(n/Ee),o=this.chunkAt(r,a);if(!o)return!1;const l=e-r*le,c=n-a*Ee;return o.blocks[Ut(l,t,c)]===s?!1:(o.setBlockRaw(l,t,c,s),o.recomputeHeight(l,c),this.markMeshArea(e,n),BT(this,e,n),zT(this,e,t,n,_m(s)),this.bumpRevision(os(r,a)),!0)}markMeshArea(e,t){const n=Math.floor(e/le),s=Math.floor(t/Ee);for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const o=r===0?0:r===1?(n+1)*le-e:e-(n*le-1),l=a===0?0:a===1?(s+1)*Ee-t:t-(s*Ee-1);if(o*o+l*l>15*15)continue;const c=this.getChunkIfLoaded(n+r,s+a);c&&(c.meshDirty=!0)}}getSkyLight(e,t,n){if(t>=Je)return 15;if(t<0)return 0;const s=Math.floor(e/le),r=Math.floor(n/Ee),a=this.chunkAt(s,r);return a?a.skyLight[Ut(e-s*le,t,n-r*Ee)]:0}setSkyLight(e,t,n,s){if(t<0||t>=Je)return;const r=Math.floor(e/le),a=Math.floor(n/Ee),o=this.chunkAt(r,a);o&&o.setSky(e-r*le,t,n-a*Ee,s)}getBlockLight(e,t,n){if(t<0||t>=Je)return 0;const s=Math.floor(e/le),r=Math.floor(n/Ee),a=this.chunkAt(s,r);return a?a.blockLight[Ut(e-s*le,t,n-r*Ee)]:0}setBlockLight(e,t,n,s){if(t<0||t>=Je)return;const r=Math.floor(e/le),a=Math.floor(n/Ee),o=this.chunkAt(r,a);o&&o.setBlockLight(e-r*le,t,n-a*Ee,s)}relightChunk(e){e.skyLight.fill(0),e.blockLight.fill(0),qf(this,e)}applySavedBlocks(e,t,n){const s=this.ensureChunk(e,t);s.blocks.set(n),s.modified=!0,this.bumpRevision(os(e,t)),s.recomputeAllHeights(),this.relightChunk(s),s.meshDirty=!0}getBiome(e,t){const n=Math.floor(e/le),s=Math.floor(t/Ee),r=this.getChunkIfLoaded(n,s);if(r)return r.getBiome(e-n*le,t-s*Ee);const a=this.generator.columnHeight(e,t);return this.generator.biomeAtColumn(e,t,a)}columnHeight(e,t){const n=Math.floor(e/le),s=Math.floor(t/Ee),r=this.getChunkIfLoaded(n,s);return r?r.columnHeight(e-n*le,t-s*Ee):this.generator.columnHeight(e,t)}highestSolidY(e,t){const n=Math.floor(e/le),s=Math.floor(t/Ee),r=this.getChunkIfLoaded(n,s);return r?r.topSolidY(e-n*le,t-s*Ee):this.generator.columnHeight(e,t)}findSpawn(){const e=(n,s)=>{const r=this.generator.columnHeight(n,s);return this.generator.biomeAtColumn(n,s,r)===Kt.OCEAN||r<=gn+1?null:{x:n+.5,y:r+1.02,z:s+.5}},t=e(0,0);if(t)return t;for(let n=1;n<=48;n++){const s=[[n,0],[-n,0],[0,n],[0,-n],[n,n],[-n,n],[n,-n],[-n,-n]];for(const[r,a]of s){const o=e(r,a);if(o)return o}}return{x:.5,y:gn+2,z:.5}}advanceTime(e){this.time+=e}get dayFraction(){const e=this.time%wi;return(e<0?e+wi:e)/wi}get dayFactor(){return No(.5+.75*Math.sin(this.dayFraction*Math.PI*2),.08,1)}get isNight(){return this.dayFraction>.5}setTimeOfDay(e){const t=No(e,0,.999);this.time=Math.floor(this.time/wi)*wi+Math.floor(t*wi)}skipToMorning(){this.time=(Math.floor(this.time/wi)+1)*wi}chunkRevision(e){return this.revisions.get(e)??0}bumpRevision(e){this.revisions.set(e,(this.revisions.get(e)??0)+1)}modifiedChunkData(){const e=new Map(this.storedChunks);for(const t of this.getModifiedChunks())e.set(os(t.cx,t.cz),t.blocks);return e}getModifiedChunks(){const e=[];for(const t of this.chunks.values())t.modified&&e.push(t);return e}}const XT=70,qT=.1,YT=4,$T=1,ZT=.25,JT=6,jT=.45,QT=.6,eA=.05,tA=1,Yf=7,nA=1.7,iA=.24,sA=400;function rA(i){return i==="peaceful"?0:i==="easy"?.6:i==="hard"?1.5:1}class aA{constructor(e,t,n={}){I(this,"world");I(this,"renderer");I(this,"scene");I(this,"camera");I(this,"materials");I(this,"chunkRenderer");I(this,"player");I(this,"streamer");I(this,"playerPosition",new F);I(this,"mode");I(this,"difficulty","normal");I(this,"inventory",new Io);I(this,"equipment",new Lo);I(this,"mining",new X1);I(this,"drops",new g1);I(this,"projectiles",new G1);I(this,"score",new Z1(wi));I(this,"chunkEncoder",new pE);I(this,"containers",new Co);I(this,"entities");I(this,"stats",new Po);I(this,"entityRenderer");I(this,"attackCooldown",0);I(this,"bowCooldown",0);I(this,"trailTimer",0);I(this,"particles",new IT(0));I(this,"particleRenderer",null);I(this,"blockColors",null);I(this,"clouds",null);I(this,"stepDistance",0);I(this,"digSoundTimer",0);I(this,"quality");I(this,"respawnPoint",null);I(this,"events",{});I(this,"target",null);I(this,"dropRenderer",null);I(this,"rng");I(this,"selection");I(this,"atlas");I(this,"background",new Fe);I(this,"clock");I(this,"lastFrame");I(this,"heldView",null);I(this,"showHand",!0);I(this,"handInput",{swinging:!1,used:0});I(this,"lastHandFrame",0);I(this,"mobHurtSeen",new WeakMap);const s=n.quality??"medium";this.quality=s;const r=ys[s],a=n.renderDistance??r.renderDistance,o=t.findSpawn();this.world=t,this.score.reset(t.time),this.clock=n.clock??(()=>performance.now()),this.lastFrame=this.clock(),this.mode=n.mode??"survival",this.difficulty=n.difficulty??"normal",this.rng=new xs(t.seedInt^24301),this.player=new Q1(t,o,{canFly:this.mode==="creative"}),this.entities=new $S(new xs(t.seedInt^12648430)),this.renderer=new NM({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,r.pixelRatioCap)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=Ft,this.scene=new Up,this.scene.background=this.background,this.camera=new cn(XT,window.innerWidth/window.innerHeight,qT,(a+2)*16),this.camera.rotation.order="YXZ",this.selection=new Wp(new j0(new Ni(1.004,1.004,1.004)),new Ku({color:1053720,transparent:!0,opacity:.7})),this.selection.visible=!1,this.scene.add(this.selection),this.entityRenderer=new _T(this.scene,t),this.particles.setCap(r.particles),this.particleRenderer=new ET(this.scene,sA),this.clouds=new MT(this.scene,t.seedInt,a*16),this.clouds.setVisible(r.clouds),this.atlas=Gm(),this.materials=Vm(this.atlas,s);for(const l of[this.materials.terrain,this.materials.water,this.materials.plants])l.uniforms.uFogDistance.value=a*16;this.chunkRenderer=new uT(this.scene,t,{atlas:this.atlas,materials:this.materials}),this.streamer=new Xf(t,this.chunkRenderer,{renderDistance:a}),this.streamer.loadAllNow(o.x,o.z,$T),this.syncCamera(),this.chunkRenderer.update(this.chunkX,this.chunkZ),this.applySky()}get streamStats(){return this.streamer.stats}get atlasCanvas(){return this.atlas.image}attachIcons(e){this.blockColors=new ST(this.atlasCanvas),this.dropRenderer?.dispose(),this.dropRenderer=new fT(this.scene,e),this.heldView=new gT(this.camera.fov,e)}snapshot(){const{position:e,yaw:t,pitch:n}=this.player.state;return{seed:this.world.seedInt,mode:this.mode,time:this.world.time,player:{x:e.x,y:e.y,z:e.z,yaw:t,pitch:n,respawn:this.respawnPoint},stats:this.stats.toJSON(),inventory:this.inventory.toJSON(),armor:this.equipment.toJSON(),containers:this.containers.toJSON(),entities:this.entities.toJSON(),chunks:this.world.modifiedChunkData()}}saveFile(){const e=this.snapshot(),t=mE(e,(n,s)=>this.chunkEncoder.encode(n,this.world.chunkRevision(n),s));return this.chunkEncoder.retain(e.chunks.keys()),t}restore(e){this.world.time=e.time,this.score.reset(this.world.time),this.inventory=Io.fromJSON(e.inventory),this.equipment=Lo.fromJSON(e.armor),this.stats=Po.fromJSON(e.stats),this.containers=Co.fromJSON(e.containers),this.entities.load(e.entities),this.respawnPoint=e.player.respawn,this.drops.clear(),this.projectiles.clear(),this.mining.reset(),this.player.spawnAt(e.player),this.player.state.yaw=e.player.yaw,this.player.state.pitch=e.player.pitch,this.streamer.loadAllNow(e.player.x,e.player.z,1),this.syncCamera()}setRenderDistance(e){if(e!==this.streamer.renderDistance){this.streamer=new Xf(this.world,this.chunkRenderer,{renderDistance:e}),this.camera.far=(e+2)*16,this.camera.updateProjectionMatrix();for(const t of[this.materials.terrain,this.materials.water,this.materials.plants])t.uniforms.uFogDistance.value=e*16}}setPixelRatioCap(e){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1)}get creative(){return this.mode==="creative"}damageScale(){return rA(this.difficulty)}update(e){const t=this.clock(),n=Math.min(Math.max((t-this.lastFrame)/1e3,0),ZT);this.lastFrame=t,this.handInput={swinging:!!(e.active&&(e.attack||e.uses>0))},this.inventory.selectedIndex=e.hotbarSlot,e.active&&this.playerAlive&&(this.player.look(e.dyaw,e.dpitch),this.player.move(e.move,n));const{x:s,y:r,z:a}=this.player.state.position;this.streamer.update(s,a),this.syncCamera(),this.updateTarget(),e.active&&this.playerAlive?(this.tickStats(n,e.move),this.tickEntities(n),this.playerAlive&&this.interact(e,n)):this.mining.reset(),e.active&&(this.drops.tick(this.world,n,{x:s,y:r,z:a},o=>{const l=this.inventory.add(o);return(!l||l.count<o.count)&&this.sound("pickup","plant"),l}),this.tickProjectiles(n)),this.particles.step(n,this.world),e.active&&this.footsteps(n)}playerHit(e,t,n){const s=this.player.state.position;return Math.abs(e-s.x)<.45&&t>s.y-.2&&t<s.y+1.9&&Math.abs(n-s.z)<.45}tickProjectiles(e){if(this.projectiles.count===0)return;if(this.trailTimer+=e,this.trailTimer>=eA){this.trailTimer=0;for(const n of this.projectiles.list)this.trailParticle(n.x,n.y,n.z,n.hostile)}const t=this.projectiles.tick(this.world,e,(n,s,r)=>{if(n.hostile){const o=Math.max(1,Math.ceil(r/.15));for(let l=1;l<=o;l++){const c=r*l/o;if(this.playerHit(n.x+s.x*c,n.y+s.y*c,n.z+s.z*c))return this.playerAlive&&!this.creative&&this.hurtPlayer(n.damage,"mob",null),!0}return!1}const a=this.entities.raycast(n,s,r);return a?(this.entities.damage(a.entity,n.damage,n.x,n.z),this.sound("hurt","wool"),!0):!1});for(const n of t)n.blocked&&this.particles.burst(n.x,n.y,n.z,[15262415],this.rng,3)}trailParticle(e,t,n,s=!1){const r=this.particles;r.cap<=0||r.particles.length>=r.cap||r.particles.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:.16,maxLife:.16,color:s?16739166:15262415,size:s?.09:.06})}sound(e,t,n=1){this.events.onSound?.(e,t,n)}creatureSounds(e){const{x:t,y:n,z:s}=this.player.state.position;for(const r of this.entities.entities){const a=Math.hypot(r.x-t,r.y-n,r.z-s);if(a>18)continue;const o=Math.max(0,1-a/18),l=r.def.model??"biped",c=this.mobHurtSeen.get(r)??0;r.hurtTime>c&&this.sound("mob_hurt",l,o),this.mobHurtSeen.set(r,r.hurtTime),Math.random()<e*.07&&this.sound(`mob_${l}`,l,o*.8)}}materialOf(e){return mt(e).material}footsteps(e){const t=this.player.state;if(!t.onGround||t.flying){this.stepDistance=0;return}if(this.stepDistance+=Math.hypot(t.velocity.x,t.velocity.z)*e,this.stepDistance<nA)return;this.stepDistance=0;const{x:n,y:s,z:r}=t.position,a=this.world.getBlock(Math.floor(n),Math.floor(s)-1,Math.floor(r));a!==C.AIR&&this.sound("step",this.materialOf(a))}setQuality(e){this.quality=e;const t=ys[e];this.particles.setCap(t.particles),this.clouds?.setVisible(t.clouds)}updateTarget(){const e=this.player.eyePosition(),t=this.player.lookDirection(),n=this.creative?af:rf,s=Cm(this.world,e.x,e.y,e.z,t.x,t.y,t.z,n*Math.SQRT2+.001);this.target=s&&gS(e.x,e.y,e.z,s,n)?s:null,this.selection.visible=this.target!==null,this.target&&this.selection.position.set(this.target.x+.5,this.target.y+.5,this.target.z+.5)}tickEntities(e){if(this.difficulty==="peaceful")for(let a=this.entities.entities.length-1;a>=0;a--)this.entities.entities[a].def.category==="hostile"&&this.entities.entities.splice(a,1);const{x:t,y:n,z:s}=this.player.state.position,r=this.difficulty==="peaceful";this.entities.tick(this.world,{x:t,y:n,z:s,alive:this.playerAlive&&!this.creative&&!r,eyeHeight:this.player.eyePosition().y-n},e,{damagePlayer:(a,o,l,c)=>{const u=a*this.damageScale();if(u<=0)return;const h=this.player.state.velocity;h.x+=l*Yf,h.z+=c*Yf,h.y=Math.max(h.y,4),this.hurtPlayer(u,"mob",o)},dropLoot:(a,o,l,c)=>this.drops.spawn(a,o,l,c),onKill:(a,o)=>{o&&!this.creative&&this.score.kill(),o&&this.events.onKilled?.()},shootProjectile:(a,o,l,c)=>{this.difficulty!=="peaceful"&&(this.projectiles.shoot(a,o,l,c*this.damageScale(),!0),this.sound("place","wood"))},fuseLit:()=>this.sound("fuse"),explode:a=>this.explode(a)}),this.creatureSounds(e)}explode(e){const{crater:t,reach:n}=e.def.blast,s=this.player.state,r=s.position.x-e.x,a=s.position.z-e.z,o=Math.hypot(r,s.position.y-e.y,a);if(o<n&&!this.creative){const c=Math.hypot(r,a)||1;s.velocity.x+=r/c*9,s.velocity.z+=a/c*9,s.velocity.y=Math.max(s.velocity.y,6),this.hurtPlayer(Math.ceil(e.def.damage*(1-o/n))*this.damageScale(),"mob",e)}const l=Math.ceil(t);for(let c=-l;c<=l;c++)for(let u=-l;u<=l;u++)for(let h=-l;h<=l;h++){if(Math.hypot(c,u,h)>t)continue;const d={x:Math.floor(e.x)+c,y:Math.floor(e.y)+u,z:Math.floor(e.z)+h},p=this.world.getBlock(d.x,d.y,d.z),{hardness:m,material:_}=mt(p);if(!(p===C.AIR||m<0||!["grass","dirt","sand","snow","plant"].includes(_))){this.world.setBlock(d.x,d.y,d.z,C.AIR);for(const f of[{...d,id:p},...Sf(this.world,d.x,d.y,d.z)])this.rng.next()<.3&&this.dropBlock(f.id,f)}}this.particles.burst(e.x,e.y+.8,e.z,[16751152,16769136,6964336],this.rng,40),this.sound("explode","stone",Math.max(.2,1-o/24))}get playerAlive(){return!this.stats.dead}hurtPlayer(e,t,n=null){if(this.creative||this.stats.dead)return;this.syncArmor();const s=this.stats.damage(e,t);s.amount<=0||((s.absorbed??0)>0&&this.equipment.wear(),this.events.onPlayerDamaged?.(s.amount,t,n),this.sound("hurt","wool"),s.died&&this.die())}die(){const{x:e,y:t,z:n}=this.player.state.position,s=uE(this.inventory);for(const r of this.equipment.slots)r&&s.push(r);this.equipment.clear();for(const r of s)this.drops.spawn(r,e+this.rng.range(-.6,.6),t+1,n+this.rng.range(-.6,.6),this.rng.range(2,5),1.5);this.mining.reset(),this.score.update(this.world.time),this.events.onDeath?.(this.stats.lastDamage)}respawn(){const e=this.respawnPoint??this.world.findSpawn();this.player.spawnAt(e),this.stats.respawn(),this.score.reset(this.world.time),this.streamer.loadAllNow(e.x,e.z,1),this.syncCamera()}syncArmor(){this.stats.armorPoints=this.equipment.points,this.stats.armorToughness=this.equipment.toughness}tickStats(e,t){if(this.creative||this.stats.dead)return;this.difficulty==="peaceful"&&this.stats.hunger<20&&(this.stats.hunger=20),this.syncArmor();const n=this.player.state,s=this.player.eyePosition(),r=this.stats.tick(e,{y:n.position.y,onGround:n.onGround,inWater:n.inWater,headInWater:ha(this.world.getBlock(Math.floor(s.x),Math.floor(s.y),Math.floor(s.z))),flying:n.flying,moving:t.forward!==0||t.strafe!==0,sprinting:n.sprinting});for(const a of r)(a.absorbed??0)>0&&this.equipment.wear(),this.events.onPlayerDamaged?.(a.amount,a.source,null),this.sound("hurt","wool"),a.died&&this.die()}hitEntity(){const e=this.player.eyePosition(),t=this.player.lookDirection(),n=this.creative?af:rf,s=this.target?this.target.distance:n,r=this.entities.raycast(e,t,Math.min(n,s+.01));if(!r)return!1;if(this.attackCooldown>0)return!0;this.attackCooldown=jT;const a=this.inventory.selected,o=a?ki(a.item):void 0,{x:l,z:c}=this.player.state.position;return this.entities.damage(r.entity,o?o.damage:tA,l,c),o&&!this.creative&&this.inventory.damage(this.inventory.selectedIndex,1),!0}interact(e,t){const n=this.inventory.selected?.item??null;if(this.attackCooldown=Math.max(0,this.attackCooldown-t),this.bowCooldown=Math.max(0,this.bowCooldown-t),e.attack&&this.hitEntity())this.mining.reset();else if(e.attack){const s=this.mining.tick(this.world,this.target,n,t,this.creative);s&&this.onMiningEvent(s),this.digSoundTimer-=t,!s&&this.target&&this.mining.progress>0&&this.digSoundTimer<=0&&(this.digSoundTimer=iA,this.sound("dig",this.materialOf(this.target.id)))}else this.mining.reset();if(e.uses>0&&gs(n??"")?.useAction==="bow")this.fireArrow();else for(let s=0;s<e.uses&&this.target;s++)this.use(this.target,e.move.sneak)}fireArrow(){if(this.bowCooldown>0)return;const e=gs("bow")?.projectile;if(!e||!this.creative&&!this.inventory.consume("arrow",1))return;this.bowCooldown=QT;const t=this.player.eyePosition(),n=this.player.lookDirection();this.projectiles.shoot({x:t.x+n.x*.4,y:t.y+n.y*.4,z:t.z+n.z*.4},n,e.speed,e.damage),this.sound("place","wood")}fumeBurst(e){this.particles.burst(e.x+.5,e.y+1.05,e.z+.5,[12174025],this.rng,10),this.sound("dig","stone")}seedCampChest(e){if(!this.world.isCampChest(e.x,e.y,e.z)||this.containers.get(e.x,e.y,e.z))return;const t=this.containers.open("chest",e.x,e.y,e.z);if(t.kind!=="chest")return;let n=0;for(const s of O1(this.rng)){if(n>=t.slots.length)break;t.slots[n++]=s}}onMiningEvent(e){if(this.events.onMining?.(e),e.kind==="broken"){this.creative||this.score.blockBroken(),this.sound("break",this.materialOf(e.id)),this.blockColors&&this.particles.burst(e.x+.5,e.y+.5,e.z+.5,this.blockColors.colorsFor(e.id),this.rng),e.harvest&&this.dropBlock(e.id,e);for(const t of this.containers.remove(e.x,e.y,e.z))this.drops.spawn(t,e.x+.5,e.y+.5,e.z+.5);for(const t of Sf(this.world,e.x,e.y,e.z))this.creative||this.dropBlock(t.id,t);e.wear>0&&this.inventory.damage(this.inventory.selectedIndex,e.wear)}}dropBlock(e,t){for(const n of m1(e,this.rng))this.drops.spawn(n,t.x+.5,t.y+.5,t.z+.5)}use(e,t){if(!t){this.seedCampChest(e);const o=N1(this.world,this.containers,e);if(o){o.kind==="bed"&&(this.respawnPoint=o.spawn),o.kind==="fume"&&this.fumeBurst(o.at),this.events.onInteract?.(o);return}}const n=this.inventory.selectedIndex,s=this.inventory.selected;if(!s)return;if(So(s.item)){!this.creative&&this.stats.eat(s.item)&&(this.inventory.removeAt(n,1),this.sound("eat","plant"));return}if(gs(s.item)?.useAction==="bone_meal"){E1(this.world,e.x,e.y,e.z,this.rng)&&!this.creative&&this.inventory.removeAt(n,1);return}const r=D1(this.world,e,s.item);if(r.ok){r.wear>0&&!this.creative&&this.inventory.damage(n,r.wear),r.consume&&!this.creative&&this.inventory.removeAt(n,1),r.give&&this.giveOrDrop(r.give);return}const a=P1(this.world,e,s.item,this.player.state.position);if(!a.ok){this.events.onPlaceFailed?.(a.reason);return}this.sound("place",this.materialOf(a.blockId)),this.events.onPlaced?.(),this.creative||(this.inventory.removeAt(n,1),a.give&&this.giveOrDrop(a.give))}giveOrDrop(e){const t=this.inventory.add(e);if(!t)return;const{x:n,y:s,z:r}=this.player.state.position;this.drops.spawn(t,n,s+1,r)}tick(){this.world.advanceTime(1),this.creative||this.score.update(this.world.time);const e=um/1e3;for(const[t,n,s,r]of this.containers.furnaces()){const a=l1(r,e);if(!a.changed)continue;const o=this.world.getBlock(t,n,s);(o===C.FURNACE||o===C.FURNACE_LIT)&&this.world.setBlock(t,n,s,a.lit?C.FURNACE_LIT:C.FURNACE)}for(const t of this.world.chunks.values())for(let n=0;n<JT;n++){const s=t.cx*le+this.rng.nextInt(le),r=t.cz*Ee+this.rng.nextInt(Ee),a=1+this.rng.nextInt(Je-2);T1(this.world,s,a,r,this.rng)}}render(){this.applySky(),this.chunkRenderer.update(this.chunkX,this.chunkZ),this.chunkRenderer.rebuildBudgeted(YT),this.dropRenderer?.sync(this.drops.drops,this.clock()/1e3),this.entityRenderer.sync(this.entities.entities.concat(this.entities.corpses),this.camera.position,this.camera.far,Math.max(this.world.dayFactor,sr),this.clock()/1e3);const e=Math.max(this.world.dayFactor,sr);this.particleRenderer?.sync(this.particles.particles,.35+.65*e),this.clouds?.update(this.camera.position.x,this.camera.position.z,this.clock()/1e3,e),this.renderer.render(this.scene,this.camera);const t=this.heldView;if(t&&this.showHand&&this.playerAlive){const n=this.clock(),s=Math.min(Math.max((n-this.lastHandFrame)/1e3,0),.1),r=this.player.state.velocity,{x:a,y:o,z:l}=this.player.eyePosition(),c=.3+.7*Math.max(this.world.getSkyLight(Math.floor(a),Math.floor(o),Math.floor(l))/15*e,this.world.getBlockLight(Math.floor(a),Math.floor(o),Math.floor(l))/15);this.lastHandFrame=n,t.setItem(this.inventory.slots[this.inventory.selectedIndex]??null),t.update(s,{swinging:this.handInput.swinging,speed:this.player.state.onGround?Math.hypot(r.x,r.z):0,light:Math.min(1,c)}),t.render(this.renderer,this.camera.aspect)}}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}dispose(){this.dropRenderer?.dispose(),this.particleRenderer?.dispose(),this.clouds?.dispose(this.scene),this.entityRenderer.dispose();for(const e of this.world.chunks.values())this.chunkRenderer.dispose(e.cx,e.cz);this.materials.terrain.dispose(),this.materials.water.dispose(),this.materials.plants.dispose(),this.atlas.dispose(),this.renderer.dispose()}get chunkX(){return Math.floor(this.player.state.position.x/le)}get chunkZ(){return Math.floor(this.player.state.position.z/Ee)}syncCamera(){const{position:e,yaw:t,pitch:n}=this.player.state,s=this.player.eyePosition();this.playerPosition.set(e.x,e.y,e.z),this.camera.position.set(s.x,s.y,s.z),this.camera.rotation.set(n,t,0)}applySky(){const e=Math.max(this.world.dayFactor,sr),t=NT(e);this.background.setRGB(t.horizon[0],t.horizon[1],t.horizon[2]),(this.sky??(this.sky=new yT(this.scene))).update(this.camera,t,this.world.dayFraction);for(const n of[this.materials.terrain,this.materials.water,this.materials.plants])n.uniforms.uDay.value=e,n.uniforms.uFogColor.value.setRGB(t.fog[0],t.fog[1],t.fog[2]),n.uniforms.uCameraPosition.value.copy(this.camera.position)}}const oA=300,Km=.0025,lA=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight"]),Xn={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",sneak:"ShiftLeft",inventory:"KeyE",fly:"KeyF"};let Uo=new Map,Su=new Set;function $f(i){Uo=new Map,Su=new Set;const e=new Set(Object.values(i));for(const t of Object.keys(Xn))i[t]!==Xn[t]&&(Uo.set(i[t],Xn[t]),e.has(Xn[t])||Su.add(Xn[t]))}function cA(i){return Uo.has(i)?Uo.get(i):Su.has(i)?"Unbound":i}function uA(i){return i.replace(/^Key/,"").replace(/^Digit/,"").replace("Arrow","").replace("Left","L ").replace("Right","R ").replace("Space","Space").trim()}const Si={prev:[],moving:!1,t:0};function hA(i,e,t,n,s,r){const a=Math.min(.05,(t-(Si.t||t))/1e3);Si.t=t;const o=n&&navigator.getGamepads?[...navigator.getGamepads()].find(f=>f&&f.connected):null;if(!o){Si.moving&&(i.analogForward=0,i.analogStrafe=0,Si.moving=!1);return}const l=f=>Math.abs(f)<.2?0:f,c=f=>!!o.buttons[f]?.pressed,u=Si.prev,h=f=>c(f)&&!u[f],d=l(o.axes[0]??0),p=l(o.axes[1]??0),m=l(o.axes[2]??0),_=l(o.axes[3]??0);h(9)&&i.locked&&r(),i.locked&&((d||p||Si.moving)&&(i.analogStrafe=d,i.analogForward=-p,Si.moving=!!(d||p)),(m||_)&&uh(i,m*a*650,_*a*650,Km),c(0)!==!!u[0]&&(c(0)?i.held.add("Space"):i.held.delete("Space")),c(1)!==!!u[1]&&(c(1)?i.held.add("ShiftLeft"):i.held.delete("ShiftLeft")),c(7)!==!!u[7]&&(i.attack=c(7)),h(6)&&i.usePresses++,h(4)&&Fo(i,i.hotbarSlot-1,e),h(5)&&Fo(i,i.hotbarSlot+1,e),h(3)&&e.onToggleInventory?.(),h(2)&&hh(i,"KeyF",!0,!1,t,e,{canFly:s}),h(10)&&(i.sprintLatched=!i.sprintLatched));for(let f=0;f<17;f++)u[f]=c(f)}function dA(){return{held:new Set,jumpAt:null,locked:!1,flying:!1,sprintLatched:!1,lastForwardTapMs:Number.NEGATIVE_INFINITY,lookYaw:0,lookPitch:0,hotbarSlot:0,attack:!1,usePresses:0,analogForward:0,analogStrafe:0,lookScale:1,invertY:!1}}function Zf(i,e,t){const n=e.some(r=>i.held.has(r))?1:0,s=t.some(r=>i.held.has(r))?1:0;return n-s}function Jf(i){return Math.max(-1,Math.min(1,i))}function Xm(i){i.jumpAt=performance.now(),i.jumpSeen=!1}function fA(i){const e=i.jumpAt!==null&&(!i.jumpSeen||performance.now()-i.jumpAt<150);return i.jumpSeen=!0,e||(i.jumpAt=null),e||i.held.has("Space")}function pA(i){const e=Jf(Zf(i,["KeyW","ArrowUp"],["KeyS","ArrowDown"])+i.analogForward),t=Jf(Zf(i,["KeyD","ArrowRight"],["KeyA","ArrowLeft"])+i.analogStrafe);return{forward:e,strafe:t,jump:fA(i),sneak:i.held.has("ShiftLeft")||i.held.has("ShiftRight"),sprint:e>0&&i.sprintLatched,fly:i.flying}}function uh(i,e,t,n){i.locked&&(i.lookYaw-=e*n*i.lookScale,i.lookPitch-=t*n*i.lookScale*(i.invertY?-1:1))}function mA(i){const e={dyaw:i.lookYaw,dpitch:i.lookPitch};return i.lookYaw=0,i.lookPitch=0,e}function Eu(i){i.held.clear(),i.jumpAt=null,i.sprintLatched=!1,i.attack=!1,i.usePresses=0,i.analogForward=0,i.analogStrafe=0}function gA(i,e,t){return e===0?(i.attack=t&&i.locked,i.locked):e===2?(t&&i.locked&&i.usePresses++,i.locked):!1}function _A(i){const e=i.usePresses;return i.usePresses=0,e}function Fo(i,e,t){const n=(Math.floor(e)%sn+sn)%sn;n!==i.hotbarSlot&&(i.hotbarSlot=n,t.onHotbarSelect?.(n))}function Tu(i,e,t){i.locked!==e&&(i.locked=e,e||Eu(i),t.onPauseChange?.(!e))}function hh(i,e,t,n,s,r,a){if(e==="F3")return t&&!n&&r.onToggleDebug?.(),!0;if(e==="KeyE")return t&&!n&&r.onToggleInventory?.(),!0;if(e.startsWith("Digit")){const o=Number(e.slice(5))-1;return Number.isInteger(o)&&o>=0&&o<sn?(t&&!n&&(i.hotbarSlot=o,r.onHotbarSelect?.(o)),!0):!1}return i.locked?e==="KeyF"?(t&&!n&&a.canFly&&(i.flying=!i.flying,r.onFlyChange?.(i.flying)),!0):lA.has(e)?(t?(e==="KeyW"&&!n&&(s-i.lastForwardTapMs<=oA&&(i.sprintLatched=!0),i.lastForwardTapMs=s),e==="Space"&&!n&&Xm(i),i.held.add(e)):(i.held.delete(e),e==="KeyW"&&(i.sprintLatched=!1)),!0):!1:(t||i.held.delete(e),!1)}function xA(i,e,t={},n={}){const s=n.sensitivity??Km,r=n.now??(()=>performance.now()),a={canFly:n.canFly??!1},o=()=>{if(document.pointerLockElement!==i){const f=i.requestPointerLock();f instanceof Promise&&f.catch(()=>{})}},l=()=>{Tu(e,document.pointerLockElement===i,t)},c=f=>{const g=f.target;g instanceof HTMLElement&&(g.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(g.tagName))||hh(e,cA(f.code),f.type==="keydown",f.repeat,r(),t,a)&&f.preventDefault()},u=()=>document.pointerLockElement===i,h=f=>{u()&&uh(e,f.movementX,f.movementY,s)},d=f=>{u()&&gA(e,f.button,f.type==="mousedown")&&f.preventDefault()},p=f=>{!u()||!e.locked||f.deltaY===0||(f.preventDefault(),Fo(e,e.hotbarSlot+Math.sign(f.deltaY),t))},m=()=>{Eu(e)},_=f=>{f.preventDefault()};return i.addEventListener("click",o),i.addEventListener("contextmenu",_),document.addEventListener("pointerlockchange",l),document.addEventListener("mousemove",h),document.addEventListener("mousedown",d),document.addEventListener("mouseup",d),window.addEventListener("wheel",p,{passive:!1}),window.addEventListener("keydown",c),window.addEventListener("keyup",c),window.addEventListener("blur",m),()=>{i.removeEventListener("click",o),i.removeEventListener("contextmenu",_),document.removeEventListener("pointerlockchange",l),document.removeEventListener("mousemove",h),document.removeEventListener("mousedown",d),document.removeEventListener("mouseup",d),window.removeEventListener("wheel",p),window.removeEventListener("keydown",c),window.removeEventListener("keyup",c),window.removeEventListener("blur",m),document.pointerLockElement===i&&document.exitPointerLock(),Eu(e)}}const qm=["en","ar"],bA=new Set(["ar"]),en=new Map,tn=new Map;function yn(i){return i.split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}const Oo={wool:"White Wool",wool_red:"Red Wool",wool_blue:"Blue Wool",wool_yellow:"Yellow Wool",flower_red:"Red Flower",flower_yellow:"Yellow Flower",flower_blue:"Blue Flower",mushroom_red:"Red Mushroom",mushroom_brown:"Brown Mushroom",ferro_lantern:"Ferro Lantern",furnace_lit:"Furnace (Lit)",door_closed:"Oak Door",door_open:"Oak Door (Open)",farmland_wet:"Wet Farmland",dewberry_full:"Dewberry Bush",dewberry_empty:"Dewberry Bush (Empty)",rosestone:"Rosestone",palestone:"Palestone",straw_bale:"Straw Bale",wool_green:"Green Wool",wool_black:"Black Wool",emberlight:"Emberlight",glowshroom:"Glowshroom",understone:"Understone",understone_bricks:"Understone Bricks",permafrost:"Permafrost",frostglass:"Frostglass",ice:"Ice",cactus:"Cactus",wheat_0:"Wheat Sprout",wheat_1:"Young Wheat",wheat_2:"Growing Wheat",wheat_3:"Ripe Wheat",sapling_sable:"Sable Sapling",sapling_pine:"Pine Sapling",sapling_dune:"Dune Willow Sapling",log:"Sable Log",leaves:"Sable Leaves",log_pine:"Pine Log",leaves_pine:"Pine Leaves",log_dune:"Dune Willow Log",leaves_dune:"Dune Willow Leaves",stone_shard:"Stone Shard",cobbled_understone:"Cobbled Understone"},Ym={air:"الهواء",stone:"حجر",grass:"عشب",dirt:"تراب",cobblestone:"حجر مكسر",sand:"رمل",sandstone:"حجر رملي",gravel:"حصى",water:"ماء",log:"جذع سابل",leaves:"أوراق سابل",planks:"ألواح خشبية",glass:"زجاج",coal_ore:"خام الفحم",copper_ore:"خام النحاس",ferrite_ore:"خام الفيريت",aurum_ore:"خام الأوروم",aetherite_ore:"خام الإيثريت",ember_ore:"خام الجمر",bedrock:"صخر الأساس",snow_block:"كتلة ثلج",snow_grass:"عشب ثلجي",ice:"جليد",permafrost:"أرض متجمدة",frostglass:"زجاج صقيعي",glowcrystal:"بلورة مضيئة",icicle:"دلاية جليدية",cactus:"صبار",tall_grass:"عشب طويل",flower_red:"زهرة حمراء",flower_yellow:"زهرة صفراء",flower_blue:"زهرة زرقاء",mushroom_red:"فطر أحمر",mushroom_brown:"فطر بني",dead_bush:"شجيرة يابسة",torch:"مشعل",crafting_table:"طاولة صناعة",furnace:"فرن",furnace_lit:"فرن موقَد",chest:"صندوق",bed:"سرير",door_closed:"باب خشبي",door_open:"باب خشبي (مفتوح)",bricks:"طوب",stone_bricks:"طوب حجري",mossy_stone:"حجر مطحلب",sandstone_bricks:"طوب رملي",emberstone:"حجر الجمر",emberstone_bricks:"طوب الجمر",rustrock:"صخر الصدأ",rustrock_bricks:"طوب الصدأ",emberlight:"ضوء الجمر",understone:"حجر الأعماق",understone_bricks:"طوب الأعماق",fume_vent:"فتحة أبخرة",farmland:"أرض زراعية",farmland_wet:"أرض زراعية مبللة",wheat_0:"شتلة قمح",wheat_1:"قمح صغير",wheat_2:"قمح متوسط",wheat_3:"قمح ناضج",log_pine:"جذع صنوبر",leaves_pine:"أوراق صنوبر",log_dune:"جذع صفصاف الدون",leaves_dune:"أوراق صفصاف الدون",clay:"طين",voidrock:"صخر العدم",wool:"صوف أبيض",wool_red:"صوف أحمر",wool_blue:"صوف أزرق",wool_yellow:"صوف أصفر",ferro_lantern:"فانوس فيريتي",campfire:"نار مخيم",glowshroom:"فطر مضيء",crystal_block:"كتلة بلورية",aurum_block:"كتلة أوروم",ferrite_block:"كتلة فيريت",copper_block:"كتلة نحاس",coal_block:"كتلة فحم",sapling_sable:"شتلة سابل",sapling_pine:"شتلة صنوبر",sapling_dune:"شتلة صفصاف الدون",dewberry_full:"نبتة توت الندى",dewberry_empty:"نبتة توت الندى (فارغة)",rosestone:"حجر وردي",palestone:"حجر شاحب",straw_bale:"بالة قش",wool_green:"صوف أخضر",wool_black:"صوف أسود"},vA={stick:"عصا",coal:"فحم",charcoal:"فحم نباتي",raw_ferrite:"فيريت خام",ferrite_ingot:"سبيكة فيريت",raw_copper:"نحاس خام",copper_ingot:"سبيكة نحاس",raw_aurum:"أوروم خام",aurum_ingot:"سبيكة أوروم",aetherite_gem:"جوهرة إيثريت",ember_dust:"غبار الجمر",clay_ball:"كرة طين",brick:"طوبة",stone_shard:"شظية حجر",string:"خيط",leather:"جلد",feather:"ريشة",bone:"عظم",ground_bone:"عظم مطحون",wheat:"قمح",seeds:"بذور",cobbled_understone:"حجر أعماق مكسر"},yA={apple:"تفاحة",bread:"خبز",dewberry:"توت الندى",raw_meat:"لحم نيء",cooked_meat:"لحم مشوي"},MA={pickaxe:"معول",axe:"فأس",shovel:"مجرفة",hoe:"معزقة",sword:"سيف"},wA={head:"خوذة",chest:"درع صدر",legs:"بنطال",feet:"حذاء"},SA={wood:"Wooden",stone:"Stone",ferrite:"Ferrite",aurum:"Aurum",aetherite:"Aetherite"},$m={wood:"خشبي",stone:"حجري",ferrite:"فيريتي",aurum:"أورومي",aetherite:"إيثريتي"},EA={head:"Helmet",chest:"Chestplate",legs:"Leggings",feet:"Boots"};for(const i of qo)i&&(en.set(`block.${i.name}`,Oo[i.name]??yn(i.name)),tn.set(`block.${i.name}`,Ym[i.name]??Oo[i.name]??yn(i.name)));for(const i of qo)i&&(th.has(i.name)||(en.set(`item.${i.name}`,Oo[i.name]??yn(i.name)),tn.set(`item.${i.name}`,Ym[i.name]??yn(i.name))));for(const i of xm)en.set(`item.${i}`,Oo[i]??yn(i)),tn.set(`item.${i}`,vA[i]??yn(i));for(const i of bm)en.set(`item.${i.id}`,yn(i.id)),tn.set(`item.${i.id}`,yA[i.id]??yn(i.id));en.set("item.bow","Shortbow");tn.set("item.bow","قوس قصير");en.set("item.arrow","Arrow");tn.set("item.arrow","سهم");en.set("item.ground_bone","Ground Bone");tn.set("item.ground_bone","عظم مطحون");en.set("item.name_tag","Name Tag");tn.set("item.name_tag","بطاقة تسمية");en.set("item.bucket","Bucket");tn.set("item.bucket","دلو");en.set("item.water_bucket","Water Bucket");tn.set("item.water_bucket","دلو ماء");for(const i of vm)for(const e of ym)en.set(`item.${i.name}_${e}`,`${SA[i.name]} ${yn(e)}`),tn.set(`item.${i.name}_${e}`,`${MA[e]??yn(e)} ${$m[i.name]}`);en.set("item.ferrite_shears","Ferrite Shears");tn.set("item.ferrite_shears","مقص فيريتي");for(const i of Mm)for(const e of wm)en.set(`item.${i.name}_${e}`,`${yn(i.name)} ${EA[e]}`),tn.set(`item.${i.name}_${e}`,`${wA[e]} ${$m[i.name]??yn(i.name)}`);const TA={bramblehog:"Bramblehog",woolback:"Woolback",cluckhen:"Cluckhen",hornbleat:"Hornbleat",mossback:"Mossback",frostfawn:"Frostfawn",dunepip:"Dunepip",cave_crawler:"Cave Crawler",shadewisp:"Shadewisp",rattler:"Rattler",rime_wisp:"Rime Wisp",zombie:"Zombie",creeper:"Creeper"},AA={bramblehog:"شوكي",woolback:"صوفان",cluckhen:"دجاجة",hornbleat:"قرنان",mossback:"طحلبي",frostfawn:"ظبي الصقيع",dunepip:"عصفور الكثبان",cave_crawler:"زاحف الكهوف",shadewisp:"وهج الظل",rattler:"قعقع",rime_wisp:"وهج الصقيع",zombie:"زومبي",creeper:"كريبر"};for(const i of fa)en.set(`creature.${i.id}`,TA[i.id]??yn(i.id)),tn.set(`creature.${i.id}`,AA[i.id]??yn(i.id));const RA={ocean:"Ocean",beach:"Beach",plains:"Plains",forest:"Forest",desert:"Desert",mountains:"Mountains",snow_taiga:"Snowy Taiga"},CA={ocean:"محيط",beach:"شاطئ",plains:"سهول",forest:"غابة",desert:"صحراء",mountains:"جبال",snow_taiga:"تايغا ثلجية"};for(const[i,e]of Object.entries(RA))en.set(`biome.${i}`,e),tn.set(`biome.${i}`,CA[i]??e);const LA={"ui.play":"Play","ui.new_world":"New World","ui.continue":"Continue","ui.world_name":"World Name","ui.seed":"Seed","ui.seed_placeholder":"leave empty for random","ui.game_mode":"Game Mode","ui.survival":"Survival","ui.creative":"Creative","ui.create":"Create","ui.load":"Load","ui.delete":"Delete","ui.back":"Back","ui.resume":"Resume","ui.settings":"Settings","ui.save_and_quit":"Save and Quit","ui.paused":"Paused","ui.inventory":"Inventory","ui.crafting":"Crafting","ui.creative_inventory":"Creative Inventory","ui.encyclopedia":"Encyclopedia","ui.health":"Health","ui.hunger":"Hunger","ui.breath":"Breath","ui.xp":"Experience","ui.level":"Level","ui.day":"Day","ui.time":"Time","ui.death_title":"You Died!","ui.respawn":"Respawn","ui.time_survived":"Time survived","ui.drops_lost":"Your items dropped where you died","ui.language":"Language","ui.render_distance":"Render Distance","ui.fov":"Field of View","ui.mouse_sensitivity":"Mouse Sensitivity","ui.volume_master":"Master Volume","ui.volume_music":"Music Volume","ui.volume_sfx":"Effects Volume","ui.invert_y":"Invert Y Axis","ui.quality":"Graphics Quality","ui.quality_low":"Low","ui.quality_medium":"Medium","ui.quality_high":"High","ui.fullscreen":"Fullscreen","ui.vsync":"VSync","ui.on":"On","ui.off":"Off","ui.keybinds":"Controls","ui.move_forward":"Move Forward","ui.move_back":"Move Back","ui.move_left":"Move Left","ui.move_right":"Move Right","ui.jump":"Jump","ui.sneak":"Sneak","ui.sprint":"Sprint","ui.inventory_key":"Inventory","ui.drop":"Drop Item","ui.attack":"Attack / Mine","ui.use":"Use / Place","ui.pick_block":"Pick Block","ui.toggle_fly":"Toggle Flight (Creative)","ui.encyclopedia_key":"Encyclopedia","ui.recipe_hint":"Recipes you can make are highlighted","ui.smelt":"Smelting","ui.fuel":"Fuel","ui.input":"Input","ui.output":"Output","ui.empty":"Empty","ui.search":"Search","ui.all":"All","ui.blocks":"Blocks","ui.items":"Items","ui.tools":"Tools","ui.armor":"Armor","ui.food":"Food","ui.creatures":"Creatures","ui.biomes":"Biomes","ui.obtained":"Obtained","ui.not_obtained":"Not obtained","ui.how_to_craft":"How to craft","ui.drops":"Drops","ui.hp":"Health","ui.found_in":"Found in","ui.at_y":"Below y =","ui.light":"Light","ui.day_light":"Daylight","ui.night_light":"Nightlight","ui.tool_required":"Tool","ui.any_tool":"Any tool","ui.hand":"Hand","ui.respawn_set":"Respawn point set","ui.sleeping":"Sleeping...","ui.morning":"Good morning!","ui.must_be_night":"You can only sleep at night","ui.monsters_nearby":"There are monsters nearby","ui.renamed":"Renamed to","ui.tamed":"Tamed!","ui.breed_ready":"Love mode","ui.baby_born":"A baby was born!","ui.food_level":"Food","ui.saturation":"Saturation","ui.eat_hint":"Right-click to eat","ui.place_hint":"Right-click to place","ui.no_room":"Not enough room","ui.night_speed":"Sleep to skip the night","ui.saved":"World saved","ui.autosaving":"Autosaving...","ui.loading":"Generating world...","ui.loading_chunks":"Loading chunks...","ui.controls_hint":"WASD move · Space jump · Shift sneak · E inventory · Q drop · F flight (creative) · Esc pause","ui.click_to_play":"Click to Play","ui.release_mouse":"Press Esc to release the mouse","ui.hide_ui":"F1 to hide interface","ui.help":"Help","ui.enable_audio":"Sound","ui.break_blocks":"To break blocks you need","ui.creative_only":"Creative mode only","ui.copied":"Copied to clipboard","ui.unknown_recipe":"No matching recipe","ui.learned":"Learned","ui.muted":"Muted"},IA={"ui.play":"العب","ui.new_world":"عالم جديد","ui.continue":"متابعة","ui.world_name":"اسم العالم","ui.seed":"البذرة","ui.seed_placeholder":"اتركه فارغًا لعشوائية","ui.game_mode":"نمط اللعب","ui.survival":"البقاء","ui.creative":"الإبداع","ui.create":"إنشاء","ui.load":"تحميل","ui.delete":"حذف","ui.back":"رجوع","ui.resume":"استئناف","ui.settings":"الإعدادات","ui.save_and_quit":"حفظ وخروج","ui.paused":"متوقف مؤقتًا","ui.inventory":"حقيبة","ui.crafting":"صناعة","ui.creative_inventory":"حقيبة الإبداع","ui.encyclopedia":"الموسوعة","ui.health":"الصحة","ui.hunger":"الجوع","ui.breath":"النفس","ui.xp":"الخبرة","ui.level":"المستوى","ui.day":"اليوم","ui.time":"الوقت","ui.death_title":"لقد متّ!","ui.respawn":"إعادة الظهور","ui.time_survived":"مدة البقاء","ui.drops_lost":"سقطت أدواتك حيث مت","ui.language":"اللغة","ui.render_distance":"مسافة العرض","ui.fov":"مجال الرؤية","ui.mouse_sensitivity":"حساسية الفأرة","ui.volume_master":"الصوت العام","ui.volume_music":"الموسيقى","ui.volume_sfx":"المؤثرات الصوتية","ui.invert_y":"اعكس المحور Y","ui.quality":"جودة الرسوميات","ui.quality_low":"منخفضة","ui.quality_medium":"متوسطة","ui.quality_high":"عالية","ui.fullscreen":"ملء الشاشة","ui.vsync":"مزامنة عمودية","ui.on":"تشغيل","ui.off":"إيقاف","ui.keybinds":"التحكم","ui.move_forward":"تقدّم","ui.move_back":"تراجع","ui.move_left":"يسار","ui.move_right":"يمين","ui.jump":"قفز","ui.sneak":"انخفاض","ui.sprint":"عدو","ui.inventory_key":"الحقيبة","ui.drop":"إسقاط العنصر","ui.attack":"هجوم / تعدين","ui.use":"استخدام / وضع","ui.pick_block":"التقاط الكتلة","ui.toggle_fly":"تفعيل الطيران (الإبداع)","ui.encyclopedia_key":"الموسوعة","ui.recipe_hint":"الوصفات المتاحة مميزة","ui.smelt":"صهر","ui.fuel":"وقود","ui.input":"المدخل","ui.output":"المخرج","ui.empty":"فارغ","ui.search":"بحث","ui.all":"الكل","ui.blocks":"كتل","ui.items":"عناصر","ui.tools":"أدوات","ui.armor":"دروع","ui.food":"طعام","ui.creatures":"مخلوقات","ui.biomes":"بيئات","ui.obtained":"تم الحصول عليه","ui.not_obtained":"لم يتم الحصول عليه","ui.how_to_craft":"طريقة الصناعة","ui.drops":"الإسقاطات","ui.hp":"الصحة","ui.found_in":"يتواجد في","ui.at_y":"تحت مستوى","ui.light":"الضوء","ui.day_light":"ضوء النهار","ui.night_light":"ضوء الليل","ui.tool_required":"الأداة","ui.any_tool":"أي أداة","ui.hand":"اليد","ui.respawn_set":"تم تحديد نقطة الظهور","ui.sleeping":"أنت نائم...","ui.morning":"صباح الخير!","ui.must_be_night":"يمكنك النوم في الليل فقط","ui.monsters_nearby":"هناك وحوش قريبة","ui.renamed":"تم التسمية","ui.tamed":"تم الترويض!","ui.breed_ready":"جاهز للتزاوج","ui.baby_born":"وُلد صغير!","ui.food_level":"الشبع","ui.saturation":"الإشباع","ui.eat_hint":"انقر بالزر الأيمن للأكل","ui.place_hint":"انقر بالزر الأيمن للوضع","ui.no_room":"لا توجد مساحة كافية","ui.night_speed":"نم لتخطي الليل","ui.saved":"تم حفظ العالم","ui.autosaving":"جارٍ الحفظ التلقائي...","ui.loading":"جارٍ توليد العالم...","ui.loading_chunks":"جارٍ تحميل المقاطع...","ui.controls_hint":"WASD للحركة · مسافة للقفز · Shift للانخفاض · E للحقيبة · Q للإسقاط · F للطيران (الإبداع) · Esc للإيقاف","ui.click_to_play":"انقر للعب","ui.release_mouse":"اضغط Esc لتحرير الفأرة","ui.hide_ui":"F1 لإخفاء الواجهة","ui.help":"مساعدة","ui.enable_audio":"الصوت","ui.break_blocks":"لكسر هذه الكتلة تحتاج","ui.creative_only":"في نمط الإبداع فقط","ui.copied":"تم النسخ","ui.unknown_recipe":"لا توجد وصفة مطابقة","ui.learned":"مكتشفة","ui.muted":"صامت"};for(const[i,e]of Object.entries(LA))en.set(i,e);for(const[i,e]of Object.entries(IA))tn.set(i,e);const PA={"game.title":"King Craft","ui.game_menu":"Game Menu","ui.save_quit":"Save and Quit to Title","game.save_now":"Save now","game.new_world_confirm":"Delete this saved world and start again?","game.info_save_loaded":"save loaded","game.info_new_world":"new world","game.info_no_saving":"saving unavailable in this browser","game.controls_desktop":`Left mouse break · Right mouse place or use · Wheel or 1-9 hotbar
WASD move · Space jump · Shift sneak · double-tap W sprint
E inventory · J encyclopedia · F fly (creative) · F3 debug · Esc pause`,"game.food":"Food","game.air":"Air","game.close":"Close","game.crafting_table":"Crafting table","game.chest":"Chest","game.furnace":"Furnace","game.furnace_slots":"Input · Fuel · Output","game.all_items":"All items","game.furnace_burning":"Fuel {fuel}% · Smelting {smelt}%","game.furnace_idle":"Not burning","game.toast_stronger_tool":"This needs a stronger tool","game.toast_no_support":"Needs a solid block below","game.toast_wrong_soil":"Cannot be planted here","game.toast_hit_by":"Hit by {name} (-{amount})","game.toast_drowning":"You are drowning","game.toast_starving":"You are starving","game.toast_saved":"World saved","game.toast_saved_session":"Saved for this session only","game.toast_save_failed":"Saving failed","game.toast_load_failed":"The saved world could not be loaded. Starting fresh.","game.toast_slept":"You slept through the night. Spawn point set.","game.toast_bed_day":"Spawn point set. You can only sleep at night.","game.death_mob":"You were defeated by a creature.","game.death_fall":"You fell from a high place.","game.death_drown":"You ran out of air.","game.death_starve":"You starved.","game.death_void":"You fell out of the world.","game.death_items":"Your items were dropped where you fell.","game.view_distance":"View distance","game.look_speed":"Look speed","game.hud_size":"HUD size","game.touch_controls":"Touch controls","game.auto":"Auto","game.sound":"Sound","game.difficulty":"Difficulty","game.mode":"Game mode","ui.tab_general":"General","ui.tab_video":"Video","ui.tab_audio":"Audio","ui.tab_controls":"Controls","game.invert_y":"Invert Y axis","game.gamepad":"Gamepad","game.keybinds":"Key bindings","game.press_key":"Press a key…","game.reset_keys":"Reset keys","game.gamepad_note":"Click inside the game once, then use the controller.","act.forward":"Forward","act.back":"Back","act.left":"Left","act.right":"Right","act.jump":"Jump","act.sneak":"Sneak","act.inventory":"Inventory","act.fly":"Fly (creative)","ui.worlds":"Worlds","ui.world_word":"World","ui.world_play":"Play","ui.world_delete":"Delete","ui.world_current":"Current","ui.world_name":"World name (optional)","ui.world_none":"No saved worlds yet.","game.world_delete_confirm":"Delete this world forever?","game.world_switch_confirm":"Save this world and switch to the other one?","ui.achievements":"Achievements","ui.achievement":"Achievement","ach.mine":"First block broken","ach.place":"First block placed","ach.wood":"Gathered wood","ach.craft":"Crafted something","ach.pickaxe":"Got a pickaxe","ach.kill":"Defeated a creature","ach.deep":"Went deep underground","tut.move":"Move with W A S D and look with the mouse.","tut.move_touch":"Move with the stick on the left and drag the screen to look.","tut.break":"Hold the mouse button on a block to break it.","tut.break_touch":"Press and hold on a block to break it, tap to place.","tut.bag":"Open the bag (E) and craft planks from wood.","tut.bag_touch":"Open the bag and craft planks from wood.","ui.create_world":"Create New World","ui.create":"Create World","ui.cancel":"Cancel","game.mode_change_confirm":"Switch game mode? The other mode has its own saved world.","game.rotate_button":"Play in landscape","game.rotate_failed":"Turn on auto-rotate on your phone, then turn it sideways.","game.diff_peaceful":"Peaceful","game.diff_easy":"Easy","game.diff_normal":"Normal","game.diff_hard":"Hard","game.settings_note":"Quality sets the default view distance and pixel density. Settings are saved in this browser.","game.language_note":"The new language applies instantly, without saving and reloading.","game.touch_bag":"Bag","game.touch_pause":"Pause","game.touch_sneak":"Sneak","game.touch_break":"Break","game.touch_place":"Place","game.touch_fly":"Fly","game.touch_sprint":"Sprint","game.touch_down":"Down","game.rotate_title":"Turn your phone sideways","game.rotate_hint":"King Craft is played in landscape.","game.touch_jump":"Jump","game.recipes":"Recipes","game.search_placeholder":"Search by name","game.no_results":"Nothing found","game.entries":"{count} entries","game.fact_hardness":"Hardness {value}","game.fact_unbreakable":"Cannot be broken","game.fact_tool":"Best tool: {tool}","game.fact_tier":"Needs a tool of tier {tier} or better to drop anything","game.fact_drops":"Drops: {items}","game.fact_drops_nothing":"Drops nothing","game.fact_light":"Gives off light level {value}","game.fact_made_by_hand":"Crafted by hand","game.fact_made_at_table":"Crafted at a crafting table","game.fact_ingredients":"Ingredients: {items}","game.fact_makes":"Makes {count} × {item}","game.fact_smelts_into":"Smelts into {item} in {seconds} s","game.fact_smelted_from":"Smelted from {item}","game.fact_used_in":"Used to make: {items}","game.fact_material":"A crafting material","game.fact_fuel":"Burns as fuel for {seconds} s","game.fact_food":"Restores {hunger} food","game.fact_tool_stats":"{kind}, tier {tier}, durability {durability}, damage {damage}","game.fact_health":"Health {value}","game.fact_behaviour_passive":"Peaceful, runs away when hurt","game.fact_behaviour_neutral":"Peaceful until attacked","game.fact_behaviour_hostile":"Hostile at night and in the dark","game.fact_damage":"Attack damage {value}","game.fact_ranged":"Attacks from up to {range} blocks away","game.fact_burns":"Burns in direct sunlight","game.fact_blast":"Explodes next to you and digs a small hole; back away to put out its fuse","game.fact_found_in":"Found in: {places}","game.fact_underground":"underground","game.anywhere":"anywhere","game.tool_pickaxe":"Pickaxe","game.tool_axe":"Axe","game.tool_shovel":"Shovel","game.tool_hoe":"Hoe","game.tool_sword":"Sword","game.tool_shears":"Shears"},DA={"game.title":"كينغ كرافت","ui.game_menu":"قائمة اللعبة","ui.save_quit":"احفظ واخرج إلى البداية","game.save_now":"احفظ الآن","game.new_world_confirm":"هل تريد حذف هذا العالم المحفوظ والبدء من جديد؟","game.info_save_loaded":"تم تحميل الحفظ","game.info_new_world":"عالم جديد","game.info_no_saving":"الحفظ غير متاح في هذا المتصفح","game.controls_desktop":`زر الفأرة الأيسر للكسر · الأيمن للوضع أو الاستخدام · العجلة أو 1-9 للشريط
WASD للحركة · المسافة للقفز · Shift للتسلل · W مرتين للركض
E للحقيبة · J للموسوعة · F للطيران (الإبداع) · F3 للتشخيص · Esc للإيقاف`,"game.food":"الطعام","game.air":"الهواء","game.close":"إغلاق","game.crafting_table":"طاولة الصناعة","game.chest":"الصندوق","game.furnace":"الفرن","game.furnace_slots":"المادة · الوقود · الناتج","game.all_items":"كل العناصر","game.furnace_burning":"الوقود {fuel}% · الصهر {smelt}%","game.furnace_idle":"الفرن مطفأ","game.toast_stronger_tool":"تحتاج أداة أقوى","game.toast_no_support":"تحتاج كتلة صلبة تحتها","game.toast_wrong_soil":"لا يمكن زراعتها هنا","game.toast_hit_by":"أصابك {name} (-{amount})","game.toast_drowning":"أنت تغرق","game.toast_starving":"أنت تتضوّر جوعاً","game.toast_saved":"تم حفظ العالم","game.toast_saved_session":"حُفظ لهذه الجلسة فقط","game.toast_save_failed":"فشل الحفظ","game.toast_load_failed":"تعذّر تحميل العالم المحفوظ، فبدأ عالم جديد.","game.toast_slept":"نمت حتى الصباح، وحُدّدت نقطة العودة.","game.toast_bed_day":"حُدّدت نقطة العودة. لا يمكنك النوم إلا ليلاً.","game.death_mob":"هزمك أحد المخلوقات.","game.death_fall":"سقطت من مكان مرتفع.","game.death_drown":"نفد منك الهواء.","game.death_starve":"مت من الجوع.","game.death_void":"سقطت خارج العالم.","game.death_items":"سقطت أغراضك في المكان الذي مت فيه.","game.view_distance":"مدى الرؤية","game.look_speed":"سرعة الالتفات","game.hud_size":"حجم الواجهة","game.touch_controls":"أزرار اللمس","game.auto":"تلقائي","game.sound":"الصوت","game.difficulty":"الصعوبة","game.mode":"نمط اللعب","ui.tab_general":"عام","ui.tab_video":"الصورة","ui.tab_audio":"الصوت","ui.tab_controls":"التحكم","game.invert_y":"عكس المحور الرأسي","game.gamepad":"يد الألعاب","game.keybinds":"مفاتيح التحكم","game.press_key":"اضغط مفتاحاً…","game.reset_keys":"إعادة المفاتيح الافتراضية","game.gamepad_note":"اضغط داخل اللعبة مرة واحدة، ثم استخدم اليد.","act.forward":"للأمام","act.back":"للخلف","act.left":"يسار","act.right":"يمين","act.jump":"قفز","act.sneak":"تسلل","act.inventory":"الحقيبة","act.fly":"طيران (إبداعي)","ui.worlds":"العوالم","ui.world_word":"عالم","ui.world_play":"العب","ui.world_delete":"احذف","ui.world_current":"الحالي","ui.world_name":"اسم العالم (اختياري)","ui.world_none":"لا توجد عوالم محفوظة بعد.","game.world_delete_confirm":"حذف هذا العالم نهائياً؟","game.world_switch_confirm":"حفظ هذا العالم والانتقال إلى الآخر؟","ui.achievements":"الإنجازات","ui.achievement":"إنجاز","ach.mine":"أول كتلة تكسرها","ach.place":"أول كتلة تضعها","ach.wood":"جمعت خشباً","ach.craft":"صنعت شيئاً","ach.pickaxe":"حصلت على معول","ach.kill":"هزمت مخلوقاً","ach.deep":"نزلت عميقاً تحت الأرض","tut.move":"تحرّك بالأزرار W A S D وانظر بالفأرة.","tut.move_touch":"تحرّك بالعصا على اليسار واسحب الشاشة للنظر.","tut.break":"اضغط مطولاً بزر الفأرة على كتلة لكسرها.","tut.break_touch":"اضغط مطولاً على كتلة لكسرها، واضغط مرة لوضع كتلة.","tut.bag":"افتح الحقيبة (E) واصنع ألواحاً من الخشب.","tut.bag_touch":"افتح الحقيبة واصنع ألواحاً من الخشب.","ui.create_world":"إنشاء عالم جديد","ui.create":"إنشاء العالم","ui.cancel":"إلغاء","game.mode_change_confirm":"تغيير نمط اللعب؟ لكل نمط عالمه المحفوظ الخاص.","game.rotate_button":"العب بالوضع الأفقي","game.rotate_failed":"شغّل التدوير التلقائي في جوالك، ثم اقلبه على جنب.","game.diff_peaceful":"مسالم","game.diff_easy":"سهل","game.diff_normal":"عادي","game.diff_hard":"صعب","game.settings_note":"تحدد الجودة مدى الرؤية الافتراضي ودقة العرض. تُحفظ الإعدادات في هذا المتصفح.","game.language_note":"اللغة الجديدة تُطبَّق فورًا، دون حفظ الصفحة ولا إعادة تحميلها.","game.touch_bag":"الحقيبة","game.touch_pause":"إيقاف","game.touch_sneak":"تسلل","game.touch_break":"كسر","game.touch_place":"وضع","game.touch_fly":"طيران","game.touch_sprint":"ركض","game.touch_down":"نزول","game.rotate_title":"اقلب جوالك على جنب","game.rotate_hint":"كينغ كرافت تُلعب بالوضع الأفقي.","game.touch_jump":"قفز","game.recipes":"الوصفات","game.search_placeholder":"ابحث بالاسم","game.no_results":"لا توجد نتائج","game.entries":"{count} مدخلاً","game.fact_hardness":"الصلابة {value}","game.fact_unbreakable":"لا يمكن كسرها","game.fact_tool":"الأداة المناسبة: {tool}","game.fact_tier":"تحتاج أداة من المستوى {tier} أو أعلى لتسقط شيئاً","game.fact_drops":"تُسقط: {items}","game.fact_drops_nothing":"لا تُسقط شيئاً","game.fact_light":"تُصدر ضوءاً بمستوى {value}","game.fact_made_by_hand":"تُصنع باليد","game.fact_made_at_table":"تُصنع على طاولة الصناعة","game.fact_ingredients":"المكونات: {items}","game.fact_makes":"تنتج {count} × {item}","game.fact_smelts_into":"تُصهر إلى {item} في {seconds} ث","game.fact_smelted_from":"تُصهر من {item}","game.fact_used_in":"تُستخدم لصنع: {items}","game.fact_material":"مادة للصناعة","game.fact_fuel":"تشتعل وقوداً لمدة {seconds} ث","game.fact_food":"تعيد {hunger} من الطعام","game.fact_tool_stats":"{kind}، المستوى {tier}، المتانة {durability}، الضرر {damage}","game.fact_health":"الصحة {value}","game.fact_behaviour_passive":"مسالم، يهرب إذا أُصيب","game.fact_behaviour_neutral":"مسالم ما لم تهاجمه","game.fact_behaviour_hostile":"عدائي ليلاً وفي الظلام","game.fact_damage":"ضرر الهجوم {value}","game.fact_ranged":"يهاجم من مسافة تصل إلى {range} كتلة","game.fact_burns":"يحترق تحت أشعة الشمس المباشرة","game.fact_blast":"ينفجر قربك ويحفر حفرة صغيرة، وابتعادك يطفئ فتيله","game.fact_found_in":"يوجد في: {places}","game.fact_underground":"تحت الأرض","game.anywhere":"في كل مكان","game.tool_pickaxe":"معول","game.tool_axe":"فأس","game.tool_shovel":"مجرفة","game.tool_hoe":"معزقة","game.tool_sword":"سيف","game.tool_shears":"مقص"};for(const[i,e]of Object.entries(PA))en.set(i,e);for(const[i,e]of Object.entries(DA))tn.set(i,e);const Bo={en,ar:tn},NA=[{id:"en",label:"English"},{id:"ar",label:"العربية"}];function st(i,e,t){let n=Bo[e]?.get(i);if(n===void 0&&(n=Bo.en.get(i)),n===void 0)return i;if(t)for(const[s,r]of Object.entries(t))n=n.split(`{${s}}`).join(String(r));return n}function kA(i,e){return st(`block.${i}`,e)}function Cn(i,e){const t=Bo[e]?.get(`item.${i}`);if(t!==void 0)return t;const n=Bo.en.get(`item.${i}`);return n!==void 0?n:st(`block.${i}`,e)}function Zm(i,e){return st(`creature.${i}`,e)}function UA(i,e){return st(`biome.${i}`,e)}function FA(i){return bA.has(i)?"rtl":"ltr"}let el="en";function OA(i){for(const e of i){const t=e.toLowerCase().split("-")[0];if(qm.includes(t))return t}return"en"}function BA(i){return typeof i=="string"&&qm.includes(i)}function jf(i,e=typeof document>"u"?null:document.documentElement){el=i,e&&(e.lang=i,e.dir=FA(i))}function K(i,e){return st(i,el,e)}function Jm(i){return Cn(i,el)}function zA(i){return Zm(i,el)}const HA=.006,js=56,GA=220,Qf=10,VA=350,ep="bw-touch-styles",WA=`
.bw-touch-root{position:absolute;inset:0;z-index:1;pointer-events:none;touch-action:none;-webkit-user-select:none;user-select:none}
.bw-look{position:absolute;inset:0;pointer-events:auto}
.bw-stick{position:absolute;left:calc(18px + env(safe-area-inset-left));bottom:calc(18px + env(safe-area-inset-bottom));width:${js*2}px;height:${js*2}px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);pointer-events:auto}
.bw-knob{position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:50%;background:rgba(255,255,255,.45)}
.bw-pad{position:absolute;right:calc(16px + env(safe-area-inset-right));bottom:calc(16px + env(safe-area-inset-bottom));display:grid;grid-template-columns:60px 68px;grid-template-rows:60px 68px;grid-template-areas:"a b" "s j";gap:8px;pointer-events:none;direction:ltr}
.bw-tbtn{width:56px;height:56px;border-radius:18px;border:1px solid rgba(255,255,255,.3);background:rgba(7,34,43,.55);color:#eef;font:600 12px/1 var(--ui-font);pointer-events:auto;touch-action:none;display:flex;align-items:center;justify-content:center;text-align:center;-webkit-tap-highlight-color:transparent}
.bw-tbtn:active{background:rgba(255,255,255,.28)}
.bw-tbtn.ico{background-repeat:no-repeat;background-position:center;background-size:36px 36px;image-rendering:pixelated}
.bw-tbtn.on{background-color:rgba(245,179,43,.6);border-color:#f5b32b}
.bw-tbtn.off{visibility:hidden}
.bw-pad .bw-tbtn{width:100%;height:100%}
.bw-pad .sprint,.bw-pad .fly{grid-area:a}
.bw-pad .down{grid-area:b}
.bw-pad .sneak{grid-area:s}
.bw-pad .jump{grid-area:j;background-size:44px 44px}
.bw-top{position:absolute;right:calc(14px + env(safe-area-inset-right));top:calc(10px + env(safe-area-inset-top));display:flex;gap:8px;pointer-events:none;direction:ltr}
.bw-top .bw-tbtn{width:44px;height:44px;background-size:28px 28px}
.bw-rotate{display:none;position:fixed;inset:0;z-index:50;pointer-events:auto;touch-action:manipulation;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#14100c;color:#fff;font:700 18px/1.4 var(--ui-font);text-align:center;padding:24px;text-shadow:2px 2px 0 #000}
.bw-rotate p{margin:0;font-weight:500;font-size:14px;opacity:.75;max-width:320px}
.bw-rotate .bw-btn{margin-top:10px;font-size:16px;padding:12px 22px}
.bw-rotate i{width:72px;height:72px;background-size:72px 72px;image-rendering:pixelated;animation:bw-turn 2.2s ease-in-out infinite}
@keyframes bw-turn{0%,25%{transform:rotate(0)}55%,100%{transform:rotate(-90deg)}}
@media (orientation:portrait){body.bw-mobile .bw-rotate{display:flex}}
.bw-touch .bw-bottom{bottom:calc(150px + env(safe-area-inset-bottom))}
@media (orientation:landscape){.bw-touch .bw-bottom{bottom:calc(6px + env(safe-area-inset-bottom))}}
.bw-touch .bw-hud{z-index:2}
.bw-touch .bw-hotbar{pointer-events:auto}
`;function dh(){if(document.getElementById(ep))return;const i=document.createElement("style");i.id=ep,i.textContent=WA+uR(),document.head.append(i)}let ni=null;function KA(i){if(dh(),document.body.classList.add("bw-mobile"),!ni){ni=Nn("div","bw-rotate",i),Nn("i","phone",ni),Nn("div","t",ni),Nn("p","",ni);const e=Nn("button","bw-btn primary",ni);e.type="button",e.addEventListener("click",()=>{jm().then(t=>{window.setTimeout(()=>{(!t||window.matchMedia("(orientation: portrait)").matches)&&(ni.querySelector("p").textContent=K("game.rotate_failed"))},800)})})}ni.querySelector(".t").textContent=K("game.rotate_title"),ni.querySelector("p").textContent=K("game.rotate_hint"),ni.querySelector("button").textContent=K("game.rotate_button")}function XA(){document.body.classList.remove("bw-mobile")}function jm(){const i=()=>screen.orientation?.lock?screen.orientation.lock("landscape").then(()=>!0,()=>!1):Promise.resolve(!1);try{const e=document.documentElement;return!document.fullscreenElement&&e.requestFullscreen?e.requestFullscreen({navigationUI:"hide"}).then(i,i):i()}catch{return Promise.resolve(!1)}}function Nn(i,e,t,n=""){const s=document.createElement(i);return s.className=e,n&&(s.textContent=n),t.append(s),s}function tp(i,e,t,n){dh();const s=Nn("div","bw-touch-root hidden",i),r=Nn("div","bw-look",s),a=Nn("div","bw-stick",s),o=Nn("div","bw-knob",a),l=Nn("div","bw-top",s),c=Nn("div","bw-pad",s),u=[],h=(R,D,J)=>{R.addEventListener(D,J),u.push(()=>R.removeEventListener(D,J))};let d=null;const p=(R,D)=>{const J=Math.hypot(R,D),Q=J>js?js/J:1,H=R*Q,$=D*Q;o.style.transform=`translate(${H}px,${$}px)`,e.analogStrafe=H/js,e.analogForward=-$/js},m=()=>{const R=a.getBoundingClientRect();return{x:R.left+R.width/2,y:R.top+R.height/2}};h(a,"pointerdown",R=>{R.preventDefault(),d=R.pointerId,a.setPointerCapture(R.pointerId);const D=m();p(R.clientX-D.x,R.clientY-D.y)}),h(a,"pointermove",R=>{if(R.pointerId!==d)return;const D=m();p(R.clientX-D.x,R.clientY-D.y)});const _=R=>{R.pointerId===d&&(d=null,p(0,0))};h(a,"pointerup",_),h(a,"pointercancel",_);const f=new Map;h(r,"pointerdown",R=>{R.preventDefault(),r.setPointerCapture(R.pointerId);const D={x:R.clientX,y:R.clientY,startX:R.clientX,startY:R.clientY,start:performance.now(),timer:0,holding:!1};D.timer=window.setTimeout(()=>{Math.hypot(D.x-D.startX,D.y-D.startY)<=Qf&&(D.holding=!0,e.attack=e.locked)},VA),f.set(R.pointerId,D)}),h(r,"pointermove",R=>{const D=f.get(R.pointerId);D&&(uh(e,R.clientX-D.x,R.clientY-D.y,HA),D.x=R.clientX,D.y=R.clientY)});const g=R=>{const D=f.get(R.pointerId);if(!D)return;f.delete(R.pointerId),window.clearTimeout(D.timer),D.holding&&(e.attack=!1);const J=Math.hypot(R.clientX-D.startX,R.clientY-D.startY);!D.holding&&J<=Qf&&performance.now()-D.start<=GA&&e.locked&&e.usePresses++};h(r,"pointerup",g),h(r,"pointercancel",g);const M=(R,D,J,Q,H)=>{const $=Nn("button",`bw-tbtn ${H?`ico ${H}`:""}`,R);return $.type="button",$.setAttribute("aria-label",D),$.title=D,h($,"pointerdown",q=>{q.preventDefault(),q.stopPropagation(),$.setPointerCapture(q.pointerId),J()}),Q&&(h($,"pointerup",()=>Q()),h($,"pointercancel",()=>Q())),$},w=R=>[()=>e.held.add(R),()=>e.held.delete(R)];M(l,K("game.touch_pause"),()=>n.onPause(),void 0,"pause"),M(l,K("game.touch_bag"),()=>t.onToggleInventory?.(),void 0,"bag");const[v,S]=w("Space");let E=null,L=null,b=null,T=null;const N=()=>{E?.classList.toggle("on",e.held.has("ShiftLeft")),b?.classList.toggle("on",e.sprintLatched),L?.classList.toggle("on",e.flying),T?.classList.toggle("off",!e.flying)};return n.canFly?L=M(c,K("game.touch_fly"),()=>{hh(e,"KeyF",!0,!1,performance.now(),t,{canFly:!0}),N()},void 0,"fly"):b=M(c,K("game.touch_sprint"),()=>{e.sprintLatched=!e.sprintLatched,N()},void 0,"sprint"),n.canFly&&(T=M(c,K("game.touch_down"),...w("ShiftRight"),"down")),E=M(c,K("game.touch_sneak"),()=>{e.held.has("ShiftLeft")?e.held.delete("ShiftLeft"):e.held.add("ShiftLeft"),N()},void 0,"sneak"),M(c,K("game.touch_jump"),()=>(Xm(e),v()),S,"jump"),{root:s,setVisible(R){s.classList.toggle("hidden",!R),document.body.classList.toggle("bw-touch",R),R&&N()},detach(){for(const R of u)R();s.remove(),document.body.classList.remove("bw-touch")}}}const En=(i,e)=>i+Math.random()*(e-i);function Xt(i,e,t,n,s,r=0){return{type:"noise",filter:e,frequency:i,q:t,duration:n,gain:s,delay:r}}function It(i,e,t,n,s,r=0){return{type:"tone",wave:i,from:e,to:t,duration:n,gain:s,delay:r}}const np={grass:[3400,.9],plant:[4600,.8],sand:[5200,.6],snow:[3800,.5],dirt:[1500,.7]};function zr(i,e,t){const n=[],s=e;if(np[i]){const[r,a]=np[i],o=Math.round(3+e*6);for(let l=0;l<o;l++)n.push(Xt(r*t*En(.8,1.25),"bandpass",a,En(.015,.035),s*En(.22,.45),En(0,.025+e*.05)));return i==="dirt"&&n.push(Xt(380*t,"lowpass",.8,.07,s*.45)),n}switch(i){case"wood":return[Xt(2200*t,"bandpass",1.5,.012,s*.35),It("sine",230*t,190*t,.09+e*.06,s*.32),It("triangle",510*t,470*t,.06,s*.14)];case"glass":return[Xt(5200*t,"highpass",.7,.02,s*.25),It("sine",2600*t,2550*t,.12+e*.2,s*.12),It("sine",3900*t,3850*t,.09+e*.15,s*.08)];case"metal":case"gem":return[Xt(3e3*t,"bandpass",4,.015,s*.3),It("sine",1180*t,1170*t,.14+e*.2,s*.12),It("sine",1870*t,1860*t,.1+e*.15,s*.08)];case"wool":return[Xt(420*t,"lowpass",.5,.05+e*.05,s*.35)];case"liquid":return[It("sine",320*t,640*t,.07,s*.2),It("sine",420*t,880*t,.05,s*.14,En(.03,.08))];default:return[Xt(2600*t,"bandpass",1.6,.012,s*.45),Xt(900*t,"bandpass",1.1,.05+e*.05,s*.35),Xt(240*t,"lowpass",.7,.06,s*.3)]}}function qA(i,e="stone"){const t=En(.9,1.1);switch(i){case"dig":return zr(e,.55,t);case"break":return[...zr(e,1,t),...zr(e,.5,t*.8).map(n=>({...n,delay:n.delay+.06}))];case"place":return[...zr(e,.7,t*.85),It("sine",150*t,95*t,.08,.22)];case"step":return zr(e,.35,t).map(n=>({...n,gain:n.gain*.9}));case"hurt":return[It("triangle",300*t,150*t,.17,.24),It("sine",150*t,90*t,.14,.2,.02),Xt(700,"lowpass",.7,.1,.22)];case"craft":return[Xt(1800,"bandpass",1.4,.03,.2),It("triangle",660,660,.08,.16,.02),It("triangle",990,990,.12,.14,.09)];case"eat":return[0,.14,.28].map(n=>Xt(En(1100,1700),"bandpass",1.4,En(.05,.08),En(.22,.32),n+En(0,.02)));case"pickup":return[It("sine",780*t,1500*t,.07,.16),It("sine",1170*t,1900*t,.05,.08,.03)];case"mob_bird":return[0,En(.09,.14),En(.2,.28)].slice(0,Math.random()<.5?2:3).map(n=>It("sine",2300*t,3300*t,.06,.1,n));case"mob_quadruped":return[It("sawtooth",150*t,112*t,.38,.06),It("triangle",300*t,230*t,.38,.08)];case"mob_crawler":return[Xt(3400*t,"highpass",.6,.5,.14),Xt(1200*t,"bandpass",3,.3,.06,.1)];case"mob_biped":return[0,.06,.11,.19].map(n=>Xt(2600*t,"bandpass",6,.03,.42,n+En(0,.015)));case"mob_wisp":return[It("sine",600*t,900*t,.5,.07),It("sine",900*t,1350*t,.45,.05,.05)];case"fuse":return[Xt(4200,"highpass",.7,1.3,.2),It("sawtooth",180,420,1.3,.03)];case"explode":return[Xt(180,"lowpass",.7,.9,.9),Xt(700*t,"lowpass",.6,.35,.5),It("sine",95*t,32,.6,.6)];case"mob_hurt":return[It("triangle",520*t,260*t,.14,.2),Xt(1500,"bandpass",1,.08,.18)];default:return[]}}const YA=.035;class $A{constructor(){I(this,"ctx",null);I(this,"master",null);I(this,"noiseBuffer",null);I(this,"volume",.7);I(this,"lastPlayed",new Map)}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.master&&(this.master.gain.value=this.volume)}get muted(){return this.volume<=0}unlock(){if(this.volume<=0)return;const e=window.AudioContext??window.webkitAudioContext;if(e){if(!this.ctx){this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const t=Math.floor(this.ctx.sampleRate*.5);this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);let s=38177486;for(let r=0;r<t;r++)s=s*1664525+1013904223>>>0,n[r]=s/2147483648-1}this.ctx.state==="suspended"&&this.ctx.resume()}}play(e,t="stone",n=1){const s=this.ctx,r=this.master;if(!s||!r||this.volume<=0||s.state!=="running"||n<=.01)return;const a=`${e}:${t}`,o=s.currentTime;if(!(o-(this.lastPlayed.get(a)??-1)<YA)){this.lastPlayed.set(a,o);for(const l of qA(e,t)){const c=o+l.delay,u=s.createGain();if(u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,l.gain*n),c+.005),u.gain.exponentialRampToValueAtTime(1e-4,c+l.duration),u.connect(r),l.type==="noise"&&this.noiseBuffer){const h=s.createBufferSource();h.buffer=this.noiseBuffer;const d=s.createBiquadFilter();d.type=l.filter,d.frequency.value=l.frequency,d.Q.value=l.q,h.connect(d),d.connect(u),h.start(c,Math.random()*.3,l.duration+.02)}else if(l.type==="tone"){const h=s.createOscillator();h.type=l.wave,h.frequency.setValueAtTime(l.from,c),h.frequency.exponentialRampToValueAtTime(Math.max(1,l.to),c+l.duration),h.connect(u),h.start(c),h.stop(c+l.duration+.02)}}}}}const ZA=250,JA=500;class jA{constructor(e,t){I(this,"raf",0);I(this,"last",0);I(this,"accumulator",0);I(this,"running",!1);I(this,"frames",0);I(this,"windowStarted",0);I(this,"fpsValue",0);I(this,"tickMs");I(this,"handlers");I(this,"step",e=>{if(!this.running)return;const t=Math.min(e-this.last,ZA);for(this.last=e,this.accumulator+=t;this.accumulator>=this.tickMs;)this.handlers.tick(),this.accumulator-=this.tickMs;this.handlers.render(),this.frames+=1,e-this.windowStarted>=JA&&(this.fpsValue=this.frames*1e3/(e-this.windowStarted),this.frames=0,this.windowStarted=e),this.raf=requestAnimationFrame(this.step)});this.tickMs=e,this.handlers=t}get fps(){return this.fpsValue}get isRunning(){return this.running}start(){this.running||(this.running=!0,this.last=performance.now(),this.windowStarted=this.last,this.frames=0,this.accumulator=0,this.raf=requestAnimationFrame(this.step))}stop(){this.running&&(this.running=!1,cancelAnimationFrame(this.raf))}}class QA{constructor(e=60){I(this,"samples",[]);this.window=e}add(e){!Number.isFinite(e)||e<0||(this.samples.push(e),this.samples.length>this.window&&this.samples.shift())}get average(){return this.samples.length===0?0:this.samples.reduce((e,t)=>e+t,0)/this.samples.length}get worst(){return this.samples.length===0?0:Math.max(...this.samples)}}function eR(i,e,t,n,s){return[`Frame ${i.average.toFixed(1)} ms avg  ${i.worst.toFixed(1)} ms worst`,`Draw calls ${e.calls}  triangles ${e.triangles}`,`Geometries ${e.geometries}  textures ${e.textures}`,`Chunks +${t.loadedTotal} -${t.unloadedTotal}  entities ${n}  particles ${s}`]}class ip{constructor(){I(this,"persistent",!1);I(this,"data",new Map)}async get(e){return this.data.get(e)??null}async put(e,t){this.data.set(e,t)}async delete(e){this.data.delete(e)}async keys(){return[...this.data.keys()]}}const tR="blockworld",ii="saves";function io(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error??new Error("IndexedDB request failed"))})}class fh{constructor(e){I(this,"persistent",!0);this.db=e}static open(e){return new Promise((t,n)=>{const s=e.open(tR,1);s.onupgradeneeded=()=>{s.result.objectStoreNames.contains(ii)||s.result.createObjectStore(ii)},s.onsuccess=()=>t(new fh(s.result)),s.onerror=()=>n(s.error??new Error("IndexedDB open failed")),s.onblocked=()=>n(new Error("IndexedDB open blocked"))})}async get(e){const t=await io(this.db.transaction(ii,"readonly").objectStore(ii).get(e));return typeof t=="string"?t:null}async put(e,t){await io(this.db.transaction(ii,"readwrite").objectStore(ii).put(t,e))}async delete(e){await io(this.db.transaction(ii,"readwrite").objectStore(ii).delete(e))}async keys(){return(await io(this.db.transaction(ii,"readonly").objectStore(ii).getAllKeys())).map(String)}}async function nR(i){if(!i)return new ip;try{return await fh.open(i)}catch{return new ip}}function iR(){return Sm().filter(i=>i.kind!=="block"||!mt(i.blockId).creativeHidden).map(i=>i.id)}function sR(){const i=iR(),e=()=>i.map(n=>({item:n,count:da(n)})),t={title:K("game.all_items"),slots:e(),accepts:()=>!1,onChange:()=>{const n=e();for(let s=0;s<n.length;s++)t.slots[s]=n[s]}};return t}const sp="bw-ui-styles",rR=1800,aR=`
.bw-hud{position:absolute;inset:0;pointer-events:none;font:13px/1.4 var(--ui-font);color:#e8eef4;--hud-scale:1}
.bw-crosshair{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;background:linear-gradient(#fff,#fff) center/2px 14px no-repeat,linear-gradient(#fff,#fff) center/14px 2px no-repeat;mix-blend-mode:difference}
.bw-progress{position:absolute;left:50%;top:calc(50% + 16px);width:44px;height:4px;margin-left:-22px;background:rgba(0,0,0,.45);border-radius:2px;overflow:hidden}
.bw-progress>i{display:block;height:100%;width:0;background:#f2f2f2}
.bw-bottom{position:absolute;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%) scale(var(--hud-scale));transform-origin:50% 100%;display:flex;flex-direction:column;align-items:center;gap:6px}
.bw-vitals{display:flex;justify-content:space-between;width:100%;direction:ltr;gap:12px}
.bw-vcol{display:flex;flex-direction:column;gap:2px;align-items:flex-start}
.bw-vcol.right{align-items:flex-end}
.bw-icons{display:flex;gap:0;height:18px}
.bw-vcol.right .bw-icons{flex-direction:row-reverse}
.bw-icons.off{visibility:hidden}
.bw-icon.air.empty{visibility:hidden}
.bw-icon{display:block;width:18px;height:18px;background-size:18px 18px;image-rendering:pixelated;filter:drop-shadow(0 1px 0 rgba(0,0,0,.35))}
.bw-icons.low .bw-icon:nth-child(odd){animation:bw-jitter .3s steps(2) infinite}
.bw-icons.low .bw-icon:nth-child(even){animation:bw-jitter .3s steps(2) infinite reverse}
.bw-icons.hurt .bw-icon{filter:brightness(1.9) drop-shadow(0 0 1px #fff)}
@keyframes bw-jitter{0%{transform:translateY(0)}50%{transform:translateY(-2px)}100%{transform:translateY(0)}}
.bw-itemname{min-height:18px;font-weight:700;font-size:14px;color:#fff;text-shadow:2px 2px 0 #3f3f3f;opacity:0;transition:opacity .25s}
.bw-itemname.show{opacity:1}
.bw-hotbar{display:flex;gap:0;padding:2px;background:rgba(20,20,20,.55);border:2px solid #111;box-shadow:inset 0 0 0 2px rgba(255,255,255,.12)}
.bw-hotbar .bw-slot{width:44px;height:44px;border-radius:0;background:rgba(139,139,139,.28);border:2px solid;border-color:#3a3a3a #9a9a9a #9a9a9a #3a3a3a}
.bw-hotbar .bw-slot.sel{border:3px solid #f4f4f4;outline:2px solid #111;outline-offset:-1px;background:rgba(255,255,255,.18);z-index:1}
.bw-hotbar .bw-slot img{left:4px;top:4px}
.bw-hotbar .bw-slot.sel img{left:3px;top:3px}
.bw-hotbar .bw-slot .n{font-family:monospace}
.bw-slot{position:relative;width:44px;height:44px;border-radius:6px;background:rgba(255,255,255,.06);border:2px solid transparent;box-sizing:border-box}
.bw-slot.sel{border-color:#f3f6f9;background:rgba(255,255,255,.16)}
.bw-slot img{position:absolute;left:4px;top:4px;width:32px;height:32px;image-rendering:pixelated}
.bw-slot .n{position:absolute;right:3px;bottom:1px;font-size:12px;font-weight:600;text-shadow:0 1px 2px #000,0 0 2px #000}
.bw-slot .d{position:absolute;left:5px;right:5px;bottom:3px;height:3px;background:#222}
.bw-slot .d>i{display:block;height:100%}
.bw-slot .k{position:absolute;left:3px;top:1px;font-size:10px;opacity:.55}
[dir=rtl] .bw-hotbar,[dir=rtl] .bw-grid,[dir=rtl] .bw-debug{direction:ltr}
.bw-debug{position:absolute;left:calc(10px + env(safe-area-inset-left));top:calc(10px + env(safe-area-inset-top));padding:8px 12px;white-space:pre;font:12px/1.5 ui-monospace,Consolas,monospace}
.bw-toast{position:absolute;left:50%;bottom:calc(120px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:6px 14px;border-radius:8px;background:rgba(12,16,22,.85);opacity:0;transition:opacity .2s}
.bw-toast.show{opacity:1}
.bw-screen{position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;background:rgba(5,8,12,.55);pointer-events:auto;touch-action:none}
.bw-inv{direction:ltr;text-align:left;background:#c6c6c6;color:#3f3f3f;border:2px solid #000;box-shadow:inset 3px 3px 0 #fff,inset -3px -3px 0 #555,0 6px 0 rgba(0,0,0,.35);padding:12px 14px}
.bw-inv .bw-slot{width:40px;height:40px;border-radius:0;background:#8b8b8b;border:2px solid;border-color:#373737 #fff #fff #373737}
.bw-inv .bw-slot img{left:2px;top:2px;width:32px;height:32px}
.bw-inv .bw-slot .n{right:1px;bottom:-1px;color:#fff;font-family:monospace;font-size:13px;text-shadow:2px 2px 0 #3f3f3f}
.bw-inv .bw-slot .k{display:none}
.bw-inv .bw-slot.out{width:52px;height:52px}
.bw-inv .bw-slot.out img{left:8px;top:8px}
.bw-inv .bw-slot:hover{background:#a8a8a8}
.bw-inv .bw-grid{gap:0;grid-template-columns:repeat(var(--cols),max-content)}
.bw-inv-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.bw-inv h2{margin:0;font-size:15px;font-weight:700;color:#3f3f3f}
.bw-inv-close{width:26px;height:26px;padding:0;border:2px solid #000;background:#8b8b8b;color:#fff;font:700 18px/1 sans-serif;box-shadow:inset 2px 2px 0 #bbb,inset -2px -2px 0 #555;cursor:pointer}
.bw-inv .bw-inv-label{text-align:left}
.bw-inv-label{font-size:13px;font-weight:700;color:#3f3f3f;margin:4px 0 3px}
.bw-inv-top{display:flex;gap:14px;align-items:flex-start;justify-content:space-between;margin-bottom:6px}
.bw-inv-extra.armor{order:0}
.bw-inv-figure{order:1;width:104px;height:160px;background:#000;border:2px solid;border-color:#373737 #fff #fff #373737;display:flex;align-items:center;justify-content:center}
.bw-inv-figure img{height:144px;image-rendering:pixelated}
.bw-inv-craft{order:2;align-self:center;display:flex;flex-direction:column;align-items:flex-start}
.bw-inv-craft .bw-inv-label{margin:0 0 4px}
.bw-inv-craftrow{display:flex;align-items:center;gap:12px}
.bw-inv-arrow{display:block;width:36px;height:36px;background-size:36px 36px;image-rendering:pixelated}
.bw-inv-status{display:block;font-size:12px;margin-top:4px}
.bw-inv-list .bw-grid{max-height:200px;overflow-y:auto;overflow-x:hidden}
.bw-tip{position:fixed;z-index:12;pointer-events:none;padding:4px 8px;background:rgba(16,0,16,.94);border:2px solid #2a0a5e;outline:1px solid #100010;color:#fff;font-size:14px;font-weight:600;text-shadow:2px 2px 0 #3f3f3f;white-space:nowrap}
@media (max-height:500px){.bw-inv{padding:8px 10px}.bw-inv .bw-slot{width:30px;height:30px}.bw-inv .bw-slot img{left:1px;top:1px;width:24px;height:24px}.bw-inv .bw-slot.out{width:40px;height:40px}.bw-inv .bw-slot.out img{left:6px;top:6px}.bw-inv-figure{width:70px;height:120px}.bw-inv-figure img{height:104px}.bw-inv-label{margin:2px 0}.bw-inv-list .bw-grid{max-height:120px}.bw-inv .bw-sep{height:4px}}
.bw-window{padding:16px 18px;max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box}
.bw-window h2{margin:0 0 10px;font-size:16px;font-weight:600}
.bw-grid{display:grid;gap:4px;grid-template-columns:repeat(var(--cols),44px)}
.bw-row{display:flex;gap:18px;align-items:center;margin-bottom:12px;flex-wrap:wrap}
.bw-arrow{font-size:22px;opacity:.7}
.bw-sep{height:10px}
.bw-cursor{position:fixed;width:32px;height:32px;pointer-events:none;z-index:10;transform:translate(-16px,-16px)}
.bw-cursor img{width:32px;height:32px;image-rendering:pixelated}
.bw-cursor .n{position:absolute;right:-4px;bottom:-4px;font-size:12px;font-weight:600;text-shadow:0 1px 2px #000}
.bw-menu{display:flex;flex-direction:column;gap:10px;min-width:min(260px,calc(100vw - 32px));max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);overflow:auto;box-sizing:border-box;padding:20px 24px;text-align:center}
.bw-menu h1{margin:0 0 4px;font-size:22px;text-shadow:2px 2px 0 #3f3f3f}
.bw-logo{display:none;width:100%;margin:0 auto 18px;image-rendering:pixelated;filter:drop-shadow(0 4px 0 rgba(0,0,0,.35))}
.bw-title{background:radial-gradient(ellipse at center,rgba(0,0,0,0) 30%,rgba(0,0,0,.55) 100%)}
.bw-title .bw-logo{display:block}
.bw-title h1{display:none}
.bw-title .bw-panel.bw-menu{background:none;border:0;box-shadow:none;width:min(520px,calc(100vw - 32px));overflow:visible}
.bw-title .bw-menu .bw-btn{margin:0 40px}
.bw-title .bw-menu p{position:fixed;left:calc(8px + env(safe-area-inset-left));bottom:calc(6px + env(safe-area-inset-bottom));text-align:left;font-size:12px;opacity:.85;text-shadow:1px 1px 0 #000;max-width:60vw}
.bw-death .bw-panel.bw-menu{background:none;border:0;box-shadow:none}
.bw-create{width:min(440px,calc(100vw - 32px))}
.bw-create-label{font-size:13px;font-weight:700;opacity:.85;margin-top:4px;text-align:start}
.bw-create-row{display:flex;gap:6px;flex-wrap:wrap}
.bw-create-row .bw-btn{flex:1 1 0;min-width:0;padding:8px 6px;font-size:14px}
.bw-create-seed{font:inherit;font-size:15px;padding:9px 10px;background:#000;color:#fff;border:2px solid #a0a0a0;outline:none;direction:ltr}
.bw-create-seed:focus{border-color:#fff}
.bw-worlds{display:flex;flex-direction:column;gap:6px;max-height:calc(100vh - 220px);overflow-y:auto}
.bw-world-row{display:flex;gap:6px;align-items:center;background:rgba(0,0,0,.25);padding:6px}
.bw-world-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;text-align:start}
.bw-world-info b{font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bw-world-info span{font-size:12px;opacity:.7}
.bw-world-info em{font-size:11px;color:#9be37a;font-style:normal}
.bw-world-row .bw-btn{padding:6px 10px;font-size:13px;min-width:0}
.bw-ach-mark{color:#f2c744;font-size:20px;width:24px;text-align:center}
.bw-world-row .bw-btn:disabled{opacity:.4;pointer-events:none}
.bw-death h1{font-size:42px;text-shadow:3px 3px 0 #3f3f3f}
.bw-menu p{margin:0;font-size:13px;opacity:.8;white-space:pre-line}
.bw-menu .bw-btn{min-height:44px}
@media (max-height:500px){.bw-menu{padding:12px 18px;gap:6px}.bw-menu h1{font-size:18px}.bw-menu .bw-btn{min-height:36px}.bw-title .bw-panel.bw-menu{width:min(400px,calc(100vw - 32px))}.bw-logo{margin-bottom:6px}.bw-death h1{font-size:30px}}
@media (max-width:520px){
.bw-window{padding:10px;max-width:calc(100vw - 16px)}
.bw-window .bw-grid{grid-template-columns:repeat(var(--cols),32px);gap:2px}
.bw-window .bw-slot{width:32px;height:32px}
.bw-window .bw-slot img{left:2px;top:2px;width:24px;height:24px}
.bw-row{gap:10px}
}
/* King Craft look: deep teal surfaces, gold accents, rounded shapes. */
.bw-crosshair{width:10px;height:10px;margin:-5px 0 0 -5px;box-sizing:border-box;border:2px solid #fff;border-radius:50%;background:none;box-shadow:0 0 0 1px rgba(0,0,0,.35)}
.bw-progress>i{background:#f5b32b}
.bw-vitals{align-items:flex-end;margin-bottom:4px}
.bw-vcol{gap:4px}
.bw-icons{position:relative;height:10px;margin:0 0 0 18px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}
.bw-vcol.right .bw-icons{margin:0 18px 0 0}
.bw-icons::before{content:"";position:absolute;left:-18px;top:-1px;width:12px;height:12px;border-radius:4px;transform:rotate(45deg)}
.bw-vcol.right .bw-icons::before{left:auto;right:-18px}
.bw-icons.food::before{border-radius:50%}
.bw-icons.armor::before{border-radius:2px 2px 6px 6px;transform:none}
.bw-icons.air::before{border-radius:50% 50% 50% 0;transform:rotate(-45deg)}
.bw-icon{width:16px;height:10px;filter:none}
.bw-vcol:not(.right) .bw-icon:first-child,.bw-vcol.right .bw-icon:last-child{border-radius:5px 0 0 5px}
.bw-vcol:not(.right) .bw-icon:last-child,.bw-vcol.right .bw-icon:first-child{border-radius:0 5px 5px 0}
.bw-icons.low .bw-icon:nth-child(n){animation:bw-pulse .7s ease-in-out infinite alternate}
.bw-icons.hurt .bw-icon{filter:brightness(1.6)}
@keyframes bw-pulse{to{opacity:.45}}
.bw-itemname{text-shadow:0 1px 3px #000}
.bw-hotbar{gap:5px;padding:6px;background:rgba(7,34,43,.72);border:0;border-radius:16px;box-shadow:none}
.bw-hotbar .bw-slot{border:2px solid transparent;border-radius:11px;background:rgba(255,255,255,.1)}
.bw-hotbar .bw-slot.sel{border:2px solid #f5b32b;outline:0;background:rgba(245,179,43,.24)}
.bw-hotbar .bw-slot.sel img{left:4px;top:4px}
.bw-hotbar .bw-slot .n{font-family:inherit}
.bw-slot .d{border-radius:2px;overflow:hidden}
.bw-toast{background:rgba(7,34,43,.9);border-radius:12px}
.bw-inv{background:#0b2f3a;color:#dbe7ea;border:0;border-radius:20px;box-shadow:0 18px 50px rgba(0,0,0,.45);padding:16px 18px}
.bw-inv h2,.bw-inv-label{color:#dbe7ea}
.bw-inv .bw-grid{gap:4px}
.bw-inv .bw-slot{border:2px solid transparent;border-radius:9px;background:#174553}
.bw-inv .bw-slot:hover{background:#22606f;border-color:#f5b32b}
.bw-inv .bw-slot .n{font-family:inherit;text-shadow:0 1px 2px #000}
.bw-inv-close{border:0;border-radius:50%;background:#174553;box-shadow:none}
.bw-inv-figure{background:#07222b;border:0;border-radius:14px}
.bw-tip{background:#07222b;border:1px solid #f5b32b;outline:0;border-radius:8px;text-shadow:none}
.bw-menu h1{text-shadow:none;color:#f5b32b}
.bw-logo{width:min(400px,82%);margin:0 auto 10px;image-rendering:auto;filter:drop-shadow(0 6px 18px rgba(0,0,0,.45))}
.bw-title{background:linear-gradient(90deg,rgba(7,34,43,.25),rgba(7,34,43,.72) 50%,rgba(7,34,43,.25))}
.bw-create-seed{background:#07222b;border:2px solid #2a6170;border-radius:12px}
.bw-create-seed:focus{border-color:#f5b32b}
.bw-world-row{background:rgba(255,255,255,.06);border-radius:12px;padding:8px 10px}
.bw-world-info em{color:#4fe3f5}
.bw-death h1{text-shadow:0 3px 14px rgba(0,0,0,.6);color:#fff}
@media (max-height:500px){.bw-logo{width:min(230px,60%);margin-bottom:2px}.bw-inv{padding:9px 12px;border-radius:16px}.bw-inv .bw-grid{gap:2px}}
`;function Ui(){if(document.getElementById(sp))return;const i=document.createElement("style");i.id=sp,i.textContent=aR,document.head.append(i)}function Z(i,e="",t){const n=document.createElement(i);return e&&(n.className=e),t?.append(n),n}function Au(i,e,t){if(i.replaceChildren(),delete i.dataset.name,!e)return;const n=Z("img","",i);n.src=t.urlFor(e.item),n.alt=e.item,n.draggable=!1,i.dataset.name=Jm(e.item),e.count>1&&(Z("span","n",i).textContent=String(e.count));const s=dr(e.item);if(s>0&&e.durability!==void 0&&e.durability<s){const r=e.durability/s,a=Z("i","",Z("span","d",i));a.style.width=`${Math.round(r*100)}%`,a.style.background=`hsl(${Math.round(r*120)},80%,50%)`}}function Ru(i){return i?`${i.item}:${i.count}:${i.durability??""}`:"-"}const oR={K:"#1b1414",R:"#e0262b",D:"#8f1015",W:"#ffffff",E:"#3a3232",M:"#c4622d",N:"#7d3a17",H:"#f2a46a",O:"#e8e2cf",A:"#c9cdd2",G:"#868c94",B:"#3f8fe0",L:"#b9dcff",S:"#8b8b8b"};function lR(i){const e=document.createElement("canvas");e.width=9,e.height=9;const t=e.getContext("2d");return i.forEach((n,s)=>[...n].forEach((r,a)=>{r!=="."&&(t.fillStyle=oR[r],t.fillRect(a,s,1,1))})),`url(${e.toDataURL()})`}const cR={jump:["....K....","...KWK...","..KWWWK..",".KWWWWWK.","KKKWWWKKK","..KWWWK..","..KWWWK..","..KWWWK..","..KKKKK.."],sneak:[".........","KK.....KK","KWK...KWK",".KWK.KWK.","..KWKWK..","KK.KWK.KK","KWK.K.KWK",".KWK.KWK.","..KWKWK.."],down:["..KKKKK..","..KWWWK..","KKKWWWKKK",".KWWWWWK.","..KWWWK..","...KWK...","....K....","KKKKKKKKK","KWWWWWWWK"],sprint:[".KK..KK..",".KWK.KWK.","..KWK.KWK","...KWK.KW","...KWK.KW","..KWK.KWK",".KWK.KWK.",".KK..KK..","........."],fly:["KKKK.....","KWWWKK...",".KWWWWKK.","..KWWWWWK","KKKWWWWWK","KWWWWWWK.",".KWWWWK..","..KKKK...","........."],pause:["KKKK.KKKK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KKKK.KKKK"],bag:["...KKK...","..K...K..","KKKKKKKKK","KMMMMMMMK","KMMMKMMMK","KNNKWKNNK","KMMMKMMMK","KMMMMMMMK","KKKKKKKKK"],arrow:[".........","....S....","....SS...","SSSSSSS..","SSSSSSSS.","SSSSSSS..","....SS...","....S....","........."],phone:[".KKKKKKK.",".KWWWWWK.",".KWBBBWK.",".KWBBBWK.",".KWBBBWK.",".KWBBBWK.",".KWWWWWK.",".KWWKWWK.",".KKKKKKK."]};let mc=null;function uR(){return mc||(mc=Object.entries(cR).map(([i,e])=>`.bw-tbtn.${i},.bw-rotate i.${i},.bw-inv-arrow.${i}{background-image:${lR(e)}}`).join(`
`))}let gc=null;function hR(){if(gc)return gc;const i=document.createElement("canvas");i.width=16,i.height=32;const e=i.getContext("2d"),t=(n,s,r,a,o)=>(e.fillStyle=o,e.fillRect(n,s,r,a));return t(4,0,8,8,"#d8a57a"),t(4,0,8,2,"#1d1a1a"),t(4,2,1,3,"#1d1a1a"),t(11,2,1,3,"#1d1a1a"),t(4,6,8,2,"#1d1a1a"),t(6,6,4,1,"#d8a57a"),t(6,3,1,1,"#fff"),t(7,3,1,1,"#3b2a1a"),t(9,3,1,1,"#3b2a1a"),t(10,3,1,1,"#fff"),t(4,0,8,1,"#e6b93c"),t(4,0,1,2,"#e6b93c"),t(7,0,2,2,"#e6b93c"),t(11,0,1,2,"#e6b93c"),t(7,1,1,1,"#d23b32"),t(4,8,8,12,"#a8262c"),t(7,8,2,12,"#f1e7d0"),t(0,8,4,12,"#a8262c"),t(12,8,4,12,"#a8262c"),t(0,8,4,2,"#f1e7d0"),t(12,8,4,2,"#f1e7d0"),t(0,17,4,3,"#d8a57a"),t(12,17,4,3,"#d8a57a"),t(4,18,8,2,"#e6b93c"),t(4,20,8,9,"#4a3426"),t(7,22,2,7,"#3a281c"),t(4,29,8,3,"#1f1f1f"),gc=i.toDataURL()}let _c=null;const dR={heart:"#e0426a",food:"#f5b32b",armor:"#9db4bb",air:"#4fe3f5"};function fR(){if(_c)return _c;const i="rgba(4,20,26,.72)",e=[];for(const[t,n]of Object.entries(dR))e.push(`.bw-icon.${t}.full{background:${n}}`,`.bw-icon.${t}.half{background:linear-gradient(90deg,${n} 50%,${i} 50%)}`,`.bw-vcol.right .bw-icon.${t}.half{background:linear-gradient(270deg,${n} 50%,${i} 50%)}`,`.bw-icon.${t}.empty{background:${i}}`,`.bw-icons.${t}::before{background:${n}}`);return _c=e.join(`
`)}class pR{constructor(e,t){I(this,"root");I(this,"crosshair");I(this,"progress");I(this,"progressFill");I(this,"vitals");I(this,"rows");I(this,"itemName");I(this,"itemNameTimer",0);I(this,"lastSelected",-1);I(this,"lastHealth");I(this,"hurtTimer");I(this,"slots",[]);I(this,"debug");I(this,"toastEl");I(this,"hotbarKey","");I(this,"toastTimer",0);if(this.icons=t,Ui(),this.root=Z("div","bw-hud",e),this.crosshair=Z("div","bw-crosshair hidden",this.root),this.progress=Z("div","bw-progress hidden",this.root),this.progressFill=Z("i","",this.progress),!document.getElementById("bw-hud-icons")){const l=document.createElement("style");l.id="bw-hud-icons",l.textContent=fR(),document.head.append(l)}const n=Z("div","bw-bottom",this.root);this.itemName=Z("div","bw-itemname",n),this.vitals=Z("div","bw-vitals",n);const s=Z("div","bw-vcol",this.vitals),r=Z("div","bw-vcol right",this.vitals),a=(l,c)=>{const u=Z("div",`bw-icons ${c}`,l),h=[];for(let d=0;d<10;d++)h.push(Z("i",`bw-icon ${c} empty`,u));return{el:u,icons:h}};this.rows={armor:a(s,"armor"),health:a(s,"heart"),air:a(r,"air"),hunger:a(r,"food")},this.lastHealth=-1,this.hurtTimer=0,this.relabel();const o=Z("div","bw-hotbar",n);for(let l=0;l<sn;l++){const c=Z("div","bw-slot",o);this.slots.push(c)}this.debug=Z("div","bw-panel bw-debug hidden",this.root),this.toastEl=Z("div","bw-toast",this.root)}enableHotbarTaps(e){this.slots.forEach((t,n)=>{t.addEventListener("pointerdown",s=>{s.preventDefault(),e(n)})})}setPlaying(e){this.crosshair.classList.toggle("hidden",!e),e||this.setMiningProgress(0)}setHotbar(e,t){const n=`${t}|${e.slice(0,sn).map(Ru).join(",")}`;if(n!==this.hotbarKey){this.hotbarKey=n;for(let r=0;r<sn;r++){const a=this.slots[r];Au(a,e[r]??null,this.icons),Z("span","k",a).textContent=String(r+1),a.classList.toggle("sel",r===t)}const s=e[t]??null;t!==this.lastSelected&&this.lastSelected!==-1&&s&&(this.itemName.textContent=Jm(s.item),this.itemName.classList.add("show"),window.clearTimeout(this.itemNameTimer),this.itemNameTimer=window.setTimeout(()=>this.itemName.classList.remove("show"),1600)),this.lastSelected=t}}setVitals(e){if(this.vitals.classList.toggle("hidden",e===null),!e)return;const t=(n,s,r)=>{const a=Math.max(0,Math.min(20,Math.round(s/r*20)));n.icons.forEach((o,l)=>{const c=a>=l*2+2?"full":a===l*2+1?"half":"empty";o.dataset.mode!==c&&(o.dataset.mode=c,o.classList.remove("full","half","empty"),o.classList.add(c))})};t(this.rows.health,e.health,e.maxHealth),t(this.rows.hunger,e.hunger,e.maxHunger),t(this.rows.air,e.air,e.maxAir),t(this.rows.armor,e.armor??0,20),this.rows.air.el.classList.toggle("off",!e.showAir),this.rows.armor.el.classList.toggle("off",!(e.armor>0)),this.rows.health.el.classList.toggle("low",e.health<=4),this.rows.hunger.el.classList.toggle("low",e.hunger<=6),this.lastHealth>=0&&e.health<this.lastHealth&&(this.rows.health.el.classList.add("hurt"),window.clearTimeout(this.hurtTimer),this.hurtTimer=window.setTimeout(()=>this.rows.health.el.classList.remove("hurt"),350)),this.lastHealth=e.health}relabel(){this.rows.health.el.title=K("ui.health"),this.rows.hunger.el.title=K("game.food"),this.rows.air.el.title=K("game.air")}setMiningProgress(e){const t=e>0&&e<1;this.progress.classList.toggle("hidden",!t),t&&(this.progressFill.style.width=`${Math.round(e*100)}%`)}toggleDebug(){this.debug.classList.toggle("hidden")}get debugVisible(){return!this.debug.classList.contains("hidden")}setDebug(e){this.debug.textContent=e.join(`
`)}toast(e){this.toastEl.textContent=e,this.toastEl.classList.add("show"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.remove("show"),rR)}}const mR={mob:"game.death_mob",fall:"game.death_fall",drown:"game.death_drown",starve:"game.death_starve",void:"game.death_void"};class gR{constructor(e,t){I(this,"root");I(this,"cause");I(this,"titleEl");I(this,"itemsEl");I(this,"respawnBtn");Ui(),this.root=Z("div","bw-screen bw-death hidden",e),this.root.style.background="linear-gradient(rgba(120,10,10,.35),rgba(80,0,0,.75))";const n=Z("div","bw-panel bw-menu",this.root);this.titleEl=Z("h1","",n),this.titleEl.textContent=K("ui.death_title"),this.cause=Z("p","",n),this.itemsEl=Z("p","",n),this.itemsEl.textContent=K("game.death_items");const s=Z("button","bw-btn primary",n);s.type="button",s.textContent=K("ui.respawn"),s.addEventListener("click",t),this.respawnBtn=s}relabel(){this.titleEl.textContent=K("ui.death_title"),this.itemsEl.textContent=K("game.death_items"),this.respawnBtn.textContent=K("ui.respawn")}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.cause.textContent=e?K(mR[e]):"",this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}}const Mi=32,_R={1:"#a8793f",2:"#8d8f93",3:"#cfc8bd",4:"#e6b93c",5:"#4fd2c4"},xR=[["ferrite","#cfc8bd"],["copper","#d0814a"],["aurum","#e6b93c"],["aetherite","#4fd2c4"],["ember","#e2553a"],["coal","#2c2c30"],["charcoal","#3a3330"],["clay","#a9b0bd"],["brick","#a5533a"],["bone","#e8e2cf"],["leather","#8a5a34"],["string","#eeeeee"],["feather","#f4f4f0"],["wheat","#d9bf55"],["seeds","#7aa83f"],["apple","#d23b32"],["bread","#c48a43"],["dewberry","#6a4fc2"],["meat","#c25a4f"],["stone","#8d8f93"],["stick","#8a6236"],["bucket","#b9bec6"]];function lt(i,e,t,n,s,r){i.fillStyle=r,i.fillRect(e*2,t*2,n*2,s*2)}function xn(i,e){const t=Number.parseInt(i.slice(1),16),n=Math.min(255,Math.round((t>>16&255)*e)),s=Math.min(255,Math.round((t>>8&255)*e)),r=Math.min(255,Math.round((t&255)*e));return`rgb(${n},${s},${r})`}function Kr(i,e){for(let t=e;t<14;t++)lt(i,14-t,t+1,2,1,"#7a5430")}const bR={pickaxe:(i,e)=>{Kr(i,3);for(let t=0;t<9;t++)lt(i,4+t,2+Math.abs(4-t)*.5,1,2,e);lt(i,9,3,3,2,xn(e,.8))},axe:(i,e)=>{Kr(i,3),lt(i,6,1,5,5,e),lt(i,5,2,2,3,xn(e,1.15))},shovel:(i,e)=>{Kr(i,5),lt(i,9,1,5,5,e),lt(i,10,2,3,3,xn(e,1.15))},hoe:(i,e)=>{Kr(i,3),lt(i,6,2,6,2,e),lt(i,6,4,2,2,xn(e,.8))},sword:(i,e)=>{for(let t=0;t<10;t++)lt(i,4+t,11-t,2,2,t<2?"#7a5430":e);lt(i,3,9,5,2,xn(e,.7))},shears:(i,e)=>{lt(i,3,3,4,8,e),lt(i,9,3,4,8,xn(e,.85)),lt(i,3,11,4,3,"#a03a32"),lt(i,9,11,4,3,"#a03a32")}};function vR(i){for(const[e,t]of xR)if(i.includes(e))return t;return`hsl(${JS(i.length*131+i.charCodeAt(0)*7+i.charCodeAt(i.length-1))%360},45%,55%)`}function yR(i,e){const t=vR(e),n=gs(e);if(e==="stick"){Kr(i,1);return}if(e.endsWith("bucket")){lt(i,3,4,10,9,t),lt(i,4,12,8,2,xn(t,.8)),e==="water_bucket"&&lt(i,4,5,8,3,"#3a74d0");return}if(e.endsWith("_ingot")||e==="brick"){lt(i,2,6,12,5,t),lt(i,3,5,10,1,xn(t,1.2)),lt(i,2,10,12,1,xn(t,.7));return}if(e.endsWith("_gem")||e.endsWith("_dust")){for(let s=0;s<6;s++)lt(i,8-s,3+s,s*2,1,t);for(let s=0;s<6;s++)lt(i,3+s,9+s,10-s*2,1,xn(t,.75));return}if(e==="seeds"){for(const[s,r]of[[4,5],[9,4],[6,9],[11,9],[8,12]])lt(i,s,r,2,2,t);return}if(e==="wheat"){for(let s=0;s<3;s++)lt(i,4+s*3,2,2,12,s===1?t:xn(t,.85));return}if(n?.kind==="food"){lt(i,4,4,8,9,t),lt(i,3,6,10,5,t),lt(i,5,5,3,2,xn(t,1.3));return}lt(i,3,4,10,9,t),lt(i,4,3,8,11,t),lt(i,5,5,3,2,xn(t,1.25)),lt(i,4,11,8,2,xn(t,.7))}class MR{constructor(e){I(this,"canvases",new Map);I(this,"urls",new Map);this.atlas=e}canvasFor(e){const t=this.canvases.get(e);if(t)return t;const n=document.createElement("canvas");n.width=Mi,n.height=Mi;const s=n.getContext("2d");return s&&(s.imageSmoothingEnabled=!1,this.paint(s,e)),this.canvases.set(e,n),n}tileCanvas(e,t){const n=`${e}#${t}`,s=this.canvases.get(n);if(s)return s;const r=document.createElement("canvas");r.width=Mi,r.height=Mi;const a=r.getContext("2d"),o=oa(e);if(a&&o>0){a.imageSmoothingEnabled=!1;const l=Do(o,t);a.drawImage(this.atlas,l%Qt*_n,(Qt-1-Math.floor(l/Qt))*_n,_n,_n,0,0,Mi,Mi)}return this.canvases.set(n,r),r}urlFor(e){const t=this.urls.get(e);if(t)return t;const n=this.canvasFor(e).toDataURL();return this.urls.set(e,n),n}paint(e,t){const n=ih(t)?oa(t):-1;if(n>0){const r=Do(n,_s),a=r%Qt*_n,o=(Qt-1-Math.floor(r/Qt))*_n;e.drawImage(this.atlas,a,o,_n,_n,0,0,Mi,Mi);return}if(Mw(e,t,Mi))return;const s=ki(t);if(s){const r=bR[s.kind];if(r){r(e,_R[s.tier]??"#cccccc");return}}yR(e,t)}}function ca(i){return!!i&&i.count>0}function wR(i,e){let t=e,n=e,s=-1,r=-1;for(let c=0;c<e;c++)for(let u=0;u<e;u++)ca(i[c*e+u])&&(u<t&&(t=u),c<n&&(n=c),u>s&&(s=u),c>r&&(r=c));if(s<0||r<0)return null;const a=s-t+1,o=r-n+1,l=[];for(let c=0;c<o;c++)for(let u=0;u<a;u++){const h=i[(c+n)*e+(u+t)];l.push(ca(h)?h:null)}return{width:a,height:o,cells:l}}function SR(i){let e=0;for(const o of i)o.length>e&&(e=o.length);if(e===0)return null;let t=e,n=i.length,s=-1,r=-1;for(let o=0;o<i.length;o++){const l=i[o];for(let c=0;c<l.length;c++)l[c]!==" "&&(c<t&&(t=c),o<n&&(n=o),c>s&&(s=c),o>r&&(r=o))}if(s<0||r<0)return null;const a=[];for(let o=n;o<=r;o++){const l=i[o];let c="";for(let u=t;u<=s;u++)c+=u<l.length?l[u]:" ";a.push(c)}return{width:s-t+1,height:r-n+1,rows:a}}function ER(i,e){const t=SR(i.pattern);if(!t||t.width!==e.width||t.height!==e.height)return!1;for(let n=0;n<t.height;n++)for(let s=0;s<t.width;s++){const r=e.cells[n*e.width+s],a=t.rows[n][s];if(a===" "){if(ca(r))return!1}else{const o=i.key[a];if(!o||!r||r.item!==o)return!1}}return!0}function TR(i,e){const t=new Map;let n=0;for(const s of e.cells)ca(s)&&(n++,t.set(s.item,(t.get(s.item)??0)+1));if(n!==i.ingredients.length)return!1;for(const s of i.ingredients){const r=t.get(s)??0;if(r<=0)return!1;t.set(s,r-1)}return!0}function Qm(i,e){const t=wR(i,e);if(!t)return null;for(const n of la)if(n.type==="shaped"&&ER(n,t))return n;for(const n of la)if(n.type==="shapeless"&&TR(n,t))return n;return null}function AR(i,e,t){const n=Math.max(1,da(e));let s=t;for(;s>0;){const r=i.length>0?i[i.length-1]:void 0;if(r&&r.item===e&&r.count<n){const a=Math.min(n-r.count,s);r.count+=a,s-=a}else{const a=Math.min(n,s);i.push({item:e,count:a}),s-=a}}}function eg(i,e,t){const n=e*e,s=[];for(let a=0;a<n;a++){const o=i[a];s.push(ca(o)?{item:o.item,count:o.count}:null)}const r=[];for(;;){const a=Qm(s,e);if(!a)break;for(let o=0;o<n;o++){const l=s[o];l&&(l.count-=1,l.count<=0&&(s[o]=null))}AR(r,a.result.item,a.result.count);break}return{output:r,remaining:s}}function pr(i){return ki(i)?1:Math.max(1,da(i))}function Pt(i,e){if(!i)return null;const t=e??i.count;if(t<=0)return null;const n={item:i.item,count:t};return i.durability!==void 0&&(n.durability=i.durability),n}function zo(i,e){return i.item===e.item&&i.durability===e.durability&&pr(i.item)>1}function RR(i,e,t){if(t==="left"){if(!e)return{slot:null,cursor:Pt(i)};if(!i)return{slot:Pt(e),cursor:null};if(zo(i,e)){const n=pr(i.item)-i.count,s=Math.min(n,e.count);return{slot:Pt(i,i.count+s),cursor:Pt(e,e.count-s)}}return{slot:Pt(e),cursor:Pt(i)}}if(!e){if(!i)return{slot:null,cursor:null};const n=Math.ceil(i.count/2);return{slot:Pt(i,i.count-n),cursor:Pt(i,n)}}return i?zo(i,e)&&i.count<pr(i.item)?{slot:Pt(i,i.count+1),cursor:Pt(e,e.count-1)}:{slot:Pt(i),cursor:Pt(e)}:{slot:Pt(e,1),cursor:Pt(e,e.count-1)}}function mr(i,e,t,n){let s=Pt(e);for(let r=t;r<n&&s;r++){const a=i[r];if(a&&zo(a,s)){const o=Math.min(pr(a.item)-a.count,s.count);if(o<=0)continue;i[r]=Pt(a,a.count+o),s=Pt(s,s.count-o)}}for(let r=t;r<n&&s;r++){if(i[r])continue;const a=Math.min(pr(s.item),s.count);i[r]=Pt(s,a),s=Pt(s,s.count-a)}return s}function rp(i,e){const t=i[e];if(!t)return!1;const n=e<sn?mr(i,t,sn,i.length):mr(i,t,0,sn);return n&&n.count===t.count?!1:(i[e]=n,!0)}function ph(i,e){const t=Qm(i,e);return!t||t.station==="table"&&e===2?null:{item:t.result.item,count:t.result.count}}function CR(i,e,t){const n=ph(i,e);if(!n||t&&(!zo(t,n)||t.count+n.count>pr(t.item)))return null;const s=eg(i,e),r=s.output[0];if(!r)return null;const a=t?Pt(t,t.count+r.count):Pt(r);return{grid:s.remaining,cursor:a}}function LR(i,e,t){let n=i.map(r=>Pt(r)),s=0;for(let r=0;r<64;r++){const a=ph(n,e);if(!a)break;const o=t.map(c=>Pt(c));if(mr(o,a,0,o.length))break;const l=eg(n,e);if(l.output.length===0)break;for(const c of l.output)mr(t,c,0,t.length);n=l.remaining,s+=a.count}return{grid:n,crafted:s}}const IR=4;class PR{constructor(e,t){I(this,"root");I(this,"cursorEl");I(this,"inventory",null);I(this,"grid",[]);I(this,"craftSize",2);I(this,"extra");I(this,"cursor",null);I(this,"onLeftover",()=>{});I(this,"dragFrom",null);I(this,"dragStart",{x:0,y:0});I(this,"elements",new Map);I(this,"statusEl",null);I(this,"closeHandler",()=>{});I(this,"craftHandler",()=>{});I(this,"tipEl",null);I(this,"onPointerDown",e=>{const t=this.refAt(e.target);t&&(e.preventDefault(),this.dragFrom=this.cursor?null:t,this.dragStart={x:e.clientX,y:e.clientY},this.apply(t,e.button===2?"right":"left",e.shiftKey),this.refresh(),this.moveCursor(e))});I(this,"onPointerUp",e=>{const t=this.dragFrom;if(this.dragFrom=null,!t||!this.cursor||!(Math.hypot(e.clientX-this.dragStart.x,e.clientY-this.dragStart.y)>IR))return;const n=this.refAt(document.elementFromPoint(e.clientX,e.clientY));!n||this.key(n)===this.key(t)||n.kind==="output"||(this.apply(n,"left",!1),this.refresh())});I(this,"onPointerMove",e=>{this.moveCursor(e),this.showTip(e)});this.icons=t,Ui(),this.root=Z("div","bw-screen hidden",e),this.cursorEl=Z("div","bw-cursor hidden",e),this.root.addEventListener("pointerdown",this.onPointerDown),this.root.addEventListener("pointerup",this.onPointerUp),this.root.addEventListener("pointermove",this.onPointerMove),this.root.addEventListener("contextmenu",n=>n.preventDefault())}setCraftHandler(e){this.craftHandler=e}setCloseHandler(e){this.closeHandler=e}get isOpen(){return this.inventory!==null}open(e,t,n){this.inventory=e,this.craftSize=t.craftSize,this.grid=new Array(t.craftSize*t.craftSize).fill(null),this.extra=t.extra,this.cursor=null,this.onLeftover=n,this.build(t.title),this.root.classList.remove("hidden"),this.refresh()}close(){const e=this.inventory;if(e){for(const t of[...this.grid,this.cursor]){if(!t)continue;const n=e.add(t);n&&this.onLeftover(n)}this.grid=[],this.cursor=null,this.inventory=null,this.extra=void 0,this.root.classList.add("hidden"),this.cursorEl.classList.add("hidden"),this.cursorEl.dataset.stack="-"}}refresh(){if(!this.inventory)return;for(const[t,n]of this.elements){const s=this.stackAt(this.parseKey(t)),r=Ru(s);n.dataset.stack!==r&&(n.dataset.stack=r,Au(n,s,this.icons))}this.statusEl&&this.extra?.render&&(this.statusEl.textContent=this.extra.render());const e=Ru(this.cursor);this.cursorEl.dataset.stack!==e&&(this.cursorEl.dataset.stack=e,this.cursorEl.classList.toggle("hidden",!this.cursor),Au(this.cursorEl,this.cursor,this.icons))}build(e){dh(),this.root.replaceChildren(),this.elements.clear();const t=Z("div","bw-panel bw-window bw-inv",this.root),n=Z("div","bw-inv-head",t);Z("h2","",n).textContent=e;const s=Z("button","bw-inv-close",n);s.type="button",s.textContent="×",s.setAttribute("aria-label",K("game.close")),s.title=K("game.close"),s.addEventListener("click",()=>this.closeHandler());const r=Z("div","bw-inv-top",t),a=this.extra,o=a&&this.craftSize===2&&a.slots.length===4,l=a&&a.slots.length>18;if(a&&!l){const _=Z("div",`bw-inv-extra${o?" armor":""}`,r);o||(Z("div","bw-inv-label",_).textContent=a.title);const f=Z("div","bw-grid",_);if(f.style.setProperty("--cols",String(o?1:Math.min(9,a.slots.length))),a.slots.forEach((g,M)=>this.slotEl(f,{kind:"extra",index:M})),this.statusEl=Z("span","bw-inv-status",_),o){const g=Z("div","bw-inv-figure",r);Z("img","",g).src=hR()}}else this.statusEl=null;const c=Z("div","bw-inv-craft",r);Z("div","bw-inv-label",c).textContent=K("ui.crafting");const u=Z("div","bw-inv-craftrow",c),h=Z("div","bw-grid",u);if(h.style.setProperty("--cols",String(this.craftSize)),this.grid.forEach((_,f)=>this.slotEl(h,{kind:"grid",index:f})),Z("i","bw-inv-arrow arrow",u),this.slotEl(u,{kind:"output"}).classList.add("out"),l){const _=Z("div","bw-inv-list",t);Z("div","bw-inv-label",_).textContent=a.title;const f=Z("div","bw-grid",_);f.style.setProperty("--cols",String(sn)),a.slots.forEach((g,M)=>this.slotEl(f,{kind:"extra",index:M}))}Z("div","bw-inv-label",t).textContent=K("ui.inventory");const d=Z("div","bw-grid",t);d.style.setProperty("--cols",String(sn));const p=this.inventory?.slots.length??0;for(let _=sn;_<p;_++)this.slotEl(d,{kind:"inv",index:_});Z("div","bw-sep",t);const m=Z("div","bw-grid",t);m.style.setProperty("--cols",String(sn));for(let _=0;_<sn;_++)this.slotEl(m,{kind:"inv",index:_});this.tipEl=Z("div","bw-tip hidden",this.root)}showTip(e){if(!this.tipEl)return;const t=e.pointerType==="mouse"&&!this.cursor&&e.target instanceof HTMLElement?e.target.closest("[data-slot]"):null,n=t?.dataset.name;this.tipEl.classList.toggle("hidden",!n),n&&(this.tipEl.textContent=n,this.tipEl.style.left=`${e.clientX+14}px`,this.tipEl.style.top=`${e.clientY-30}px`)}slotEl(e,t){const n=Z("div","bw-slot",e),s=this.key(t);return n.dataset.slot=s,this.elements.set(s,n),n}key(e){return e.kind==="output"?"output":`${e.kind}:${e.index}`}parseKey(e){if(e==="output")return{kind:"output"};const[t,n]=e.split(":"),s=Number(n);return t==="grid"?{kind:"grid",index:s}:t==="extra"?{kind:"extra",index:s}:{kind:"inv",index:s}}stackAt(e){return e.kind==="inv"?this.inventory?.slots[e.index]??null:e.kind==="grid"?this.grid[e.index]??null:e.kind==="extra"?this.extra?.slots[e.index]??null:ph(this.grid,this.craftSize)}setStack(e,t){e.kind==="inv"&&this.inventory?this.inventory.slots[e.index]=t:e.kind==="grid"?this.grid[e.index]=t:e.kind==="extra"&&this.extra&&(this.extra.slots[e.index]=t,this.extra.onChange?.())}refAt(e){const t=e instanceof HTMLElement?e.closest("[data-slot]"):null;return t?.dataset.slot?this.parseKey(t.dataset.slot):null}apply(e,t,n){const s=this.inventory;if(!s)return;if(e.kind==="output"){if(n){const a=LR(this.grid,this.craftSize,s.slots);this.grid=a.grid,a.crafted>0&&this.craftHandler()}else{const a=CR(this.grid,this.craftSize,this.cursor);a&&(this.grid=a.grid,this.cursor=a.cursor,this.craftHandler())}return}if(e.kind==="extra"&&this.extra?.readOnly?.includes(e.index)&&this.cursor)return;if(n){this.shiftMove(e);return}if(e.kind==="extra"&&this.cursor&&this.extra?.accepts&&!this.extra.accepts(e.index,this.cursor))return;const r=RR(this.stackAt(e),this.cursor,t);this.setStack(e,r.slot),this.cursor=r.cursor}shiftMove(e){const t=this.inventory;if(!t)return;if(e.kind==="inv"){if(this.extra){const s=t.slots[e.index];if(!s)return;const r=this.extra.slots.findIndex((o,l)=>!this.extra?.readOnly?.includes(l)&&(this.extra?.accepts?.(l,s)??!0));if(r<0){rp(t.slots,e.index);return}const a=mr(this.extra.slots,s,r,this.extra.accepts?r+1:this.extra.slots.length);t.slots[e.index]=a,this.extra.onChange?.();return}rp(t.slots,e.index);return}const n=this.stackAt(e);n&&this.setStack(e,mr(t.slots,n,0,t.slots.length))}moveCursor(e){this.cursorEl.style.left=`${e.clientX}px`,this.cursorEl.style.top=`${e.clientY}px`}}let xc=null;function DR(){if(xc)return xc;const i=1e3,e=300,t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d"),s=n.createLinearGradient(0,120,0,270);s.addColorStop(0,"#fff0bd"),s.addColorStop(.5,"#f5b32b"),s.addColorStop(1,"#b9741a");const r=i/2;n.beginPath(),n.moveTo(r-74,104),n.lineTo(r-92,40),n.quadraticCurveTo(r-52,84,r-42,66),n.quadraticCurveTo(r-14,58,r,20),n.quadraticCurveTo(r+14,58,r+42,66),n.quadraticCurveTo(r+52,84,r+92,40),n.lineTo(r+74,104),n.closePath(),n.fillStyle="#f5b32b",n.fill();for(const[a,o,l]of[[-92,36,"#4fe3f5"],[0,16,"#e0426a"],[92,36,"#4fe3f5"]])n.beginPath(),n.arc(r+a,o,11,0,Math.PI*2),n.fillStyle=l,n.fill();return n.font="800 150px Cinzel, 'Palatino Linotype', Palatino, Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=16,n.strokeStyle="#07222b",n.strokeText("King Craft",r,250,i-40),n.fillStyle=s,n.fillText("King Craft",r,250,i-40),xc=t.toDataURL()}class NR{constructor(e,t){I(this,"root");I(this,"menu");I(this,"heading");I(this,"infoEl");I(this,"resume");I(this,"extras");I(this,"logo");I(this,"titleMode",!0);Ui(),this.root=Z("div","bw-screen",e),this.menu=Z("div","bw-panel bw-menu",this.root),this.logo=Z("img","bw-logo",this.menu),this.logo.src=DR(),this.logo.alt=t.title,this.logo.draggable=!1,this.heading=Z("h1","",this.menu),this.heading.textContent=t.title,this.resume=Z("button","bw-btn primary",this.menu),this.resume.type="button",this.resume.textContent=K("ui.play"),this.resume.addEventListener("click",()=>t.onResume()),this.extras=Z("div","bw-menu",this.menu),this.extras.style.padding="0",this.extras.style.minWidth="0",this.infoEl=Z("p","",this.menu),this.infoEl.textContent=t.info}setTitleMode(e){this.titleMode=e,this.root.classList.toggle("bw-title",e),this.relabel()}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.resume.textContent=e??K(this.titleMode?"ui.play":"ui.resume"),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}setInfo(e){this.infoEl.textContent=e}setTitle(e){this.heading.textContent=e}relabel(){this.resume.textContent=K(this.titleMode?"ui.play":"ui.resume"),this.logo.alt=K("game.title"),this.setTitle(K(this.titleMode?"game.title":"ui.game_menu"))}setButtons(e){this.extras.replaceChildren();for(const t of e){const n=Z("button","bw-btn",this.extras);n.type="button",n.textContent=t.label,n.addEventListener("click",()=>t.onClick())}}}const tg="blockworld.settings.v1",ng=.2,ig=3,sg=.6,mh=1.5,kR=["low","medium","high"],UR=["auto","on","off"],FR=["peaceful","easy","normal","hard"];function Xr(i,e,t){return Math.min(t,Math.max(e,i))}function so(i,e){return typeof i=="number"&&Number.isFinite(i)?i:e}function OR(i){const e=i.cores??4,t=i.memoryGb??4;return e<=2||t<=2?"low":i.coarsePointer?e>=8&&t>=6?"medium":"low":e>=8&&t>=8?"high":"medium"}function Cu(i){const e=OR(i);return{quality:e,renderDistance:ys[e].renderDistance,sensitivity:1,hudScale:1,touch:"auto",volume:.7,language:OA(i.languages??[]),difficulty:"normal",invertY:!1,gamepad:!0,keys:{...Xn}}}function BR(i){const e={...Xn};if(!i||typeof i!="object")return e;for(const t of Object.keys(Xn))typeof i[t]=="string"&&/^[A-Za-z0-9]{1,16}$/.test(i[t])&&(e[t]=i[t]);return new Set(Object.values(e)).size===Object.keys(e).length?e:{...Xn}}function zR(i,e){const t=Cu(e);if(!i||typeof i!="object")return t;const n=i,s=kR.includes(n.quality)?n.quality:t.quality;return{quality:s,renderDistance:Math.round(Xr(so(n.renderDistance,ys[s].renderDistance),mm,gm)),sensitivity:Xr(so(n.sensitivity,t.sensitivity),ng,ig),hudScale:Xr(so(n.hudScale,t.hudScale),sg,mh),touch:UR.includes(n.touch)?n.touch:t.touch,difficulty:FR.includes(n.difficulty)?n.difficulty:t.difficulty,volume:Xr(so(n.volume,t.volume),0,1),language:BA(n.language)?n.language:t.language,invertY:n.invertY===!0,gamepad:n.gamepad!==!1,keys:BR(n.keys)}}function HR(i,e){if(!i)return Cu(e);try{const t=i.getItem(tg);return zR(t?JSON.parse(t):null,e)}catch{return Cu(e)}}function ap(i,e){if(!i)return!1;try{return i.setItem(tg,JSON.stringify(e)),!0}catch{return!1}}function GR(i,e){return{...i,quality:e,renderDistance:ys[e].renderDistance}}function op(i,e){return i.touch==="on"?!0:i.touch==="off"?!1:e.coarsePointer}function VR(i,e,t){const n=Math.min(1,(i-24)/476,(e-24)/360);return Xr(Math.max(.55,n)*t,.45,mh)}function WR(){const i=navigator,e=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(hover: none)").matches:"ontouchstart"in window;return{cores:typeof i.hardwareConcurrency=="number"?i.hardwareConcurrency:void 0,memoryGb:typeof i.deviceMemory=="number"?i.deviceMemory:void 0,coarsePointer:e,languages:navigator.languages?.length?navigator.languages:[navigator.language]}}function KR(){try{return window.localStorage??null}catch{return null}}function bc(i,e){i.style.setProperty("--hud-scale",String(VR(window.innerWidth,window.innerHeight,e)))}const XR=`
.bw-settings label{display:grid;grid-template-columns:minmax(84px,120px) minmax(90px,1fr) 44px;gap:10px;align-items:center;text-align:left;font-size:14px;min-height:44px}
.bw-settings input[type=range]{width:100%;min-height:32px;accent-color:#f5b32b}
.bw-settings select{font:inherit;font-size:16px;padding:6px 8px;background:#07222b;color:#eef6f8;border:1px solid #2a6170;border-radius:10px}
.bw-settings small{grid-column:1/-1;opacity:.65;font-size:12px}
.bw-settings .bw-tabs{display:flex;gap:4px;margin-bottom:8px}
.bw-settings .bw-tabs .bw-btn{flex:1 1 0;min-width:0;padding:8px 4px;font-size:14px}
.bw-settings .bw-key{padding:6px 8px;font-size:14px;min-width:0}
.bw-settings-body{max-height:calc(100vh - 190px);overflow-y:auto;padding-inline-end:4px}
`,rg="kingcraft:achievements",lp="kingcraft:tutorial",cp=["mine","place","wood","craft","pickaxe","kill","deep"];function qR(){try{return new Set(JSON.parse(window.localStorage.getItem(rg)||"[]"))}catch{return new Set}}function YR(i){try{window.localStorage.setItem(rg,JSON.stringify([...i]))}catch{}}class $R{constructor(e,t,n){Ui(),this.root=Z("div","bw-screen hidden",e),this.panel=Z("div","bw-panel bw-menu bw-create",this.root),this.done=t,this.onBack=n}get isVisible(){return!this.root.classList.contains("hidden")}show(){this.render(),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}render(){const e=this.panel;e.replaceChildren(),Z("h1","",e).textContent=`${K("ui.achievements")} ${this.done.size}/${cp.length}`;const t=Z("div","bw-worlds",e);for(const s of cp){const r=Z("div","bw-world-row",t),a=this.done.has(s);Z("b","bw-ach-mark",r).textContent=a?"★":"☆",Z("div","bw-world-info",r).textContent=K(`ach.${s}`),r.style.opacity=a?"1":"0.55"}const n=Z("button","bw-btn",e);n.type="button",n.textContent=K("ui.back"),n.addEventListener("click",()=>this.onBack())}}const gh="kingcraft:worlds";function _h(){try{return JSON.parse(window.localStorage.getItem(gh)||"{}")||{}}catch{return{}}}function up(i,e){try{const t=_h();t[i]={...t[i]||{},...e?{name:e}:{},played:Date.now()},window.localStorage.setItem(gh,JSON.stringify(t))}catch{}}function ZR(i){try{const e=_h();delete e[i],window.localStorage.setItem(gh,JSON.stringify(e))}catch{}}class JR{constructor(e,t){Ui(),this.root=Z("div","bw-screen hidden",e),this.panel=Z("div","bw-panel bw-menu bw-create",this.root),this.h=t}get isVisible(){return!this.root.classList.contains("hidden")}async show(e){this.currentKey=e,this.root.classList.remove("hidden"),await this.render()}hide(){this.root.classList.add("hidden")}async render(){const e=this.panel,t=_h();e.replaceChildren(),Z("h1","",e).textContent=K("ui.worlds");let n=[];try{n=(await this.h.listKeys()).filter(a=>/^world:\d+:(survival|creative)$/.test(a))}catch{}n.includes(this.currentKey)||n.push(this.currentKey),n.sort((a,o)=>(t[o]?.played??0)-(t[a]?.played??0));const s=Z("div","bw-worlds",e);n.length||(Z("small","",s).textContent=K("ui.world_none"));for(const a of n){const[,o,l]=a.split(":"),c=Z("div","bw-world-row",s),u=Z("div","bw-world-info",c),h=t[a]?.name||`${K("ui.world_word")} ${o}`;Z("b","",u).textContent=h;const d=t[a]?.played?` · ${new Date(t[a].played).toLocaleDateString()}`:"";Z("span","",u).textContent=`${K(l==="creative"?"ui.creative":"ui.survival")} · ${K("ui.seed")} ${o}${d}`;const p=a===this.currentKey;p&&(Z("em","",u).textContent=K("ui.world_current"));const m=Z("button","bw-btn primary",c);m.type="button",m.textContent=K("ui.world_play"),m.disabled=p,m.addEventListener("click",()=>this.h.onPlay(Number(o),l));const _=Z("button","bw-btn danger",c);_.type="button",_.textContent=K("ui.world_delete"),_.disabled=p,_.addEventListener("click",async()=>{window.confirm(K("game.world_delete_confirm"))&&(await this.h.onDelete(a),ZR(a),this.render())})}const r=Z("button","bw-btn",e);r.type="button",r.textContent=K("ui.back"),r.addEventListener("click",()=>this.h.onBack())}}class jR{constructor(e,t,n){I(this,"mode","survival");I(this,"difficulty","normal");Ui(),this.root=Z("div","bw-screen hidden",e),this.panel=Z("div","bw-panel bw-menu bw-create",this.root),this.onCreate=t,this.onCancel=n}get isVisible(){return!this.root.classList.contains("hidden")}show(e,t){this.mode=e,this.difficulty=t,this.render(),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}render(){const e=this.panel;e.replaceChildren(),Z("h1","",e).textContent=K("ui.create_world");const t=(o,l,c,u)=>{Z("div","bw-create-label",e).textContent=o;const h=Z("div","bw-create-row",e);for(const[d,p]of c){const m=Z("button",`bw-btn${d===l?" primary":""}`,h);m.type="button",m.textContent=p,m.setAttribute("aria-pressed",String(d===l)),m.addEventListener("click",()=>(u(d),this.render()))}};t(K("game.mode"),this.mode,[["survival",K("ui.survival")],["creative",K("ui.creative")]],o=>this.mode=o),this.mode==="survival"&&t(K("game.difficulty"),this.difficulty,[["peaceful",K("game.diff_peaceful")],["easy",K("game.diff_easy")],["normal",K("game.diff_normal")],["hard",K("game.diff_hard")]],o=>this.difficulty=o),Z("div","bw-create-label",e).textContent=K("ui.seed");const n=Z("input","bw-create-seed",e);n.type="text",n.inputMode="numeric",n.placeholder=K("ui.seed_placeholder"),Z("div","bw-create-label",e).textContent=K("ui.world_name");const s=Z("input","bw-create-seed",e);s.type="text",s.maxLength=32,s.style.direction="auto";const r=Z("button","bw-btn primary",e);r.type="button",r.textContent=K("ui.create"),r.addEventListener("click",()=>{const o=Number(n.value.trim());this.onCreate({mode:this.mode,difficulty:this.difficulty,seed:n.value.trim()&&Number.isSafeInteger(o)&&o>0?o>>>0:null,name:s.value.trim().slice(0,32)})});const a=Z("button","bw-btn",e);a.type="button",a.textContent=K("ui.cancel"),a.addEventListener("click",()=>this.onCancel())}}class QR{constructor(e,t,n,s){I(this,"root");I(this,"body");I(this,"heading");I(this,"backBtn");I(this,"settings");I(this,"gameMode","survival");I(this,"onModeChange",null);I(this,"tab","general");if(this.onChange=n,Ui(),!document.getElementById("bw-settings-styles")){const o=document.createElement("style");o.id="bw-settings-styles",o.textContent=XR,document.head.append(o)}this.settings=t,this.root=Z("div","bw-screen hidden",e);const r=Z("div","bw-panel bw-menu bw-settings",this.root);this.heading=Z("h1","",r),this.heading.textContent=K("ui.settings"),this.body=Z("div","bw-settings-body",r);const a=Z("button","bw-btn primary",r);a.type="button",a.textContent=K("ui.back"),a.addEventListener("click",s),this.backBtn=a}relabel(){this.heading.textContent=K("ui.settings"),this.backBtn.textContent=K("ui.back"),this.isVisible&&this.render()}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.settings=e,this.render(),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}commit(e){this.settings=e,this.onChange(e),this.render()}render(){this.body.replaceChildren();const e=this.settings,t=Z("div","bw-tabs",this.body);for(const o of["general","video","audio","controls"]){const l=Z("button",`bw-btn${o===this.tab?" primary":""}`,t);l.type="button",l.textContent=K(`ui.tab_${o}`),l.setAttribute("aria-pressed",String(o===this.tab)),l.addEventListener("click",()=>(this.tab=o,this.render()))}const n=(o,l,c,u)=>{const h=Z("label","",this.body);Z("span","",h).textContent=o;const d=Z("select","",h);for(const[p,m]of c){const _=Z("option","",d);_.value=p,_.textContent=m,_.selected=p===l}Z("span","",h),d.addEventListener("change",()=>this.commit(u(d.value)))},s=(o,l,c,u,h,d,p)=>{const m=Z("label","",this.body);Z("span","",m).textContent=o;const _=Z("input","",m);_.type="range",_.min=String(c),_.max=String(u),_.step=String(h),_.value=String(l);const f=Z("span","",m);f.textContent=d(l),_.addEventListener("input",()=>f.textContent=d(Number(_.value))),_.addEventListener("change",()=>this.commit(p(Number(_.value))))},r=(o,l,c)=>n(o,l?"on":"off",[["on",K("ui.on")],["off",K("ui.off")]],u=>c(u==="on"));if(this.tab==="general")n(K("ui.language"),e.language,NA.map(o=>[o.id,o.label]),o=>({...e,language:o})),n(K("game.mode"),this.gameMode,[["survival",K("ui.survival")],["creative",K("ui.creative")]],o=>(this.onModeChange?.(o),e)),n(K("game.difficulty"),e.difficulty,[["peaceful",K("game.diff_peaceful")],["easy",K("game.diff_easy")],["normal",K("game.diff_normal")],["hard",K("game.diff_hard")]],o=>({...e,difficulty:o}));else if(this.tab==="video")n(K("ui.quality"),e.quality,[["low",K("ui.quality_low")],["medium",K("ui.quality_medium")],["high",K("ui.quality_high")]],o=>GR(e,o)),s(K("game.view_distance"),e.renderDistance,mm,gm,1,o=>`${o}`,o=>({...e,renderDistance:o})),s(K("game.hud_size"),e.hudScale,sg,mh,.05,o=>`${Math.round(o*100)}%`,o=>({...e,hudScale:o}));else if(this.tab==="audio")s(K("game.sound"),e.volume,0,1,.05,o=>o<=0?K("ui.off"):`${Math.round(o*100)}%`,o=>({...e,volume:o}));else{s(K("game.look_speed"),e.sensitivity,ng,ig,.1,l=>`${l.toFixed(1)}x`,l=>({...e,sensitivity:l})),r(K("game.invert_y"),e.invertY,l=>({...e,invertY:l})),n(K("game.touch_controls"),e.touch,[["auto",K("game.auto")],["on",K("ui.on")],["off",K("ui.off")]],l=>({...e,touch:l})),r(K("game.gamepad"),e.gamepad,l=>({...e,gamepad:l})),Z("div","bw-create-label",this.body).textContent=K("game.keybinds");for(const l of Object.keys(Xn)){const c=Z("label","",this.body);Z("span","",c).textContent=K(`act.${l}`);const u=Z("button","bw-btn bw-key",c);u.type="button",u.textContent=uA(e.keys[l]),Z("span","",c),u.addEventListener("click",()=>{u.textContent=K("game.press_key");const h=d=>{d.preventDefault(),d.stopImmediatePropagation(),window.removeEventListener("keydown",h,!0);const p=d.code;if(p==="Escape"||p==="F3"||/^Digit\d$/.test(p)||p==="Unidentified")return this.render();const m={...e.keys},_=Object.keys(m).find(f=>f!==l&&m[f]===p);_&&(m[_]=m[l]),m[l]=p,this.commit({...e,keys:m})};window.addEventListener("keydown",h,!0)})}const o=Z("button","bw-btn",this.body);o.type="button",o.textContent=K("game.reset_keys"),o.addEventListener("click",()=>this.commit({...e,keys:{...Xn}})),Z("small","",this.body).textContent=K("game.gamepad_note")}const a=Z("small","",this.body);a.textContent=`${K("game.settings_note")} ${K("game.language_note")}`}}function ua(i,e){return i.join(e==="ar"?"، ":", ")}function ag(i){const e=new Map,t=n=>{e.set(n,(e.get(n)??0)+1)};if(i.type==="shaped")for(const n of i.pattern)for(const s of n){const r=i.key[s];s!==" "&&r&&t(r)}else for(const n of i.ingredients)t(n);return e}function og(i,e){const t=[...ag(i)].map(([n,s])=>`${s} × ${Cn(n,e)}`);return[st(i.station==="table"?"game.fact_made_at_table":"game.fact_made_by_hand",e),st("game.fact_ingredients",e,{items:ua(t,e)}),st("game.fact_makes",e,{count:i.result.count,item:Cn(i.result.item,e)})]}function lg(i,e){const t=[],n=ki(i);n&&t.push(st("game.fact_tool_stats",e,{kind:st(`game.tool_${n.kind}`,e),tier:n.tier,durability:n.durability,damage:n.damage}));const s=So(i);s&&t.push(st("game.fact_food",e,{hunger:s.hunger}));const r=nh(i);r>0&&t.push(st("game.fact_fuel",e,{seconds:r}));for(const o of ah)o.input===i&&t.push(st("game.fact_smelts_into",e,{item:Cn(o.output,e),seconds:o.seconds})),o.output===i&&t.push(st("game.fact_smelted_from",e,{item:Cn(o.input,e)}));for(const o of la)if(o.result.item===i){t.push(...og(o,e));break}const a=[...new Set(la.filter(o=>ag(o).has(i)).map(o=>Cn(o.result.item,e)))];return a.length>0&&t.push(st("game.fact_used_in",e,{items:ua(a.slice(0,8),e)})),t.length===0&&t.push(st("game.fact_material",e)),t}function e2(i,e){const t=[];i.hardness<0?t.push(st("game.fact_unbreakable",e)):t.push(st("game.fact_hardness",e,{value:i.hardness})),i.tool&&t.push(st("game.fact_tool",e,{tool:st(`game.tool_${i.tool}`,e)})),i.tier>0&&t.push(st("game.fact_tier",e,{tier:i.tier})),i.drops==="none"?t.push(st("game.fact_drops_nothing",e)):Array.isArray(i.drops)&&i.drops.length>0&&t.push(st("game.fact_drops",e,{items:ua(i.drops.map(s=>Cn(s.item,e)),e)})),i.lightEmit>0&&t.push(st("game.fact_light",e,{value:i.lightEmit}));const n=sh(i.id);return n&&t.push(...lg(n,e).filter(s=>!t.includes(s))),t}function t2(i,e){const t=[st("game.fact_health",e,{value:i.health}),st(`game.fact_behaviour_${i.category}`,e)];i.damage>0&&t.push(st("game.fact_damage",e,{value:i.damage})),i.ranged&&t.push(st("game.fact_ranged",e,{range:i.ranged.range})),i.burnsInDaylight&&t.push(st("game.fact_burns",e)),i.blast&&t.push(st("game.fact_blast",e));const n=i.spawnBiome.includes("*")?[st("game.anywhere",e)]:i.spawnBiome.map(s=>UA(s,e));return i.spawnUnderground&&n.push(st("game.fact_underground",e)),t.push(st("game.fact_found_in",e,{places:ua(n,e)})),i.drops.length>0&&t.push(st("game.fact_drops",e,{items:ua(i.drops.map(s=>Cn(s.item,e)),e)})),t}function Hr(i,e,t,n,s){return{id:i,category:e,name:t,icon:n,facts:s,search:`${t} ${i}`.toLowerCase()}}function hp(i){const e=[];for(const t of qo)!t||t.id===0||t.creativeHidden||e.push(Hr(`block:${t.name}`,"blocks",kA(t.name,i),sh(t.id)??null,e2(t,i)));for(const t of Sm())t.kind!=="block"&&e.push(Hr(`item:${t.id}`,"items",Cn(t.id,i),t.id,lg(t.id,i)));for(const t of fa)e.push(Hr(`creature:${t.id}`,"creatures",Zm(t.id,i),null,t2(t,i)));for(const t of la){const n=gs(t.result.item)?t.result.item:null;e.push(Hr(`recipe:${t.id}`,"recipes",Cn(t.result.item,i),n,og(t,i)))}for(const t of ah)e.push(Hr(`smelt:${t.input}`,"recipes",Cn(t.output,i),t.output,[st("game.fact_smelts_into",i,{item:Cn(t.output,i),seconds:t.seconds}),st("game.fact_smelted_from",i,{item:Cn(t.input,i)})]));return e}function n2(i,e,t){const n=e.trim().toLowerCase();return i.filter(s=>(t==="all"||s.category===t)&&(n===""||s.search.includes(n))).sort((s,r)=>s.name.localeCompare(r.name))}const i2=`
.bw-ency{display:flex;flex-direction:column;width:min(760px,calc(100vw - 16px));height:min(560px,calc(100vh - 16px));padding:12px;box-sizing:border-box;gap:8px}
.bw-ency-head{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.bw-ency-head h2{margin:0;flex:1;font-size:18px}
.bw-ency input{font:inherit;font-size:16px;padding:8px 10px;border-radius:8px;border:1px solid rgba(140,165,190,.4);background:#141b23;color:#e8eef4;min-width:0;flex:1 1 160px}
.bw-ency-tabs{display:flex;gap:6px;flex-wrap:wrap}
.bw-ency-tabs .bw-btn{min-height:40px;padding:6px 12px}
.bw-ency-tabs .bw-btn.on{border-color:#e8eef4}
.bw-ency-body{display:grid;grid-template-columns:minmax(150px,240px) 1fr;gap:10px;min-height:0;flex:1}
.bw-ency-list{overflow:auto;display:flex;flex-direction:column;gap:2px}
.bw-ency-list button{display:flex;align-items:center;gap:8px;min-height:40px;text-align:start;font:inherit;color:inherit;background:rgba(255,255,255,.04);border:1px solid transparent;border-radius:6px;padding:4px 8px;cursor:pointer}
.bw-ency-list button.on,.bw-ency-list button:focus-visible{border-color:#e8eef4;outline:none}
.bw-ency-list img,.bw-ency-detail img{width:28px;height:28px;image-rendering:pixelated}
.bw-ency-cat{margin-inline-start:auto;opacity:.55;font-size:12px}
.bw-ency-detail{overflow:auto;padding:4px 8px}
.bw-ency-detail h3{display:flex;align-items:center;gap:10px;margin:0 0 8px;font-size:18px}
.bw-ency-detail li{margin:4px 0}
@media (max-width:560px){.bw-ency-body{grid-template-columns:1fr;grid-template-rows:minmax(120px,40%) 1fr}}
`;class s2{constructor(e,t,n,s){I(this,"root");I(this,"listEl");I(this,"detailEl");I(this,"searchEl");I(this,"headingEl");I(this,"closeBtn");I(this,"tabs",new Map);I(this,"entries",[]);I(this,"category","all");I(this,"selected",null);I(this,"onListKey",e=>{if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();const t=[...this.listEl.querySelectorAll("button[data-entry]")],n=t.findIndex(r=>r.dataset.entry===this.selected),s=t[Math.max(0,Math.min(t.length-1,n+(e.key==="ArrowDown"?1:-1)))];s?.dataset.entry&&(this.select(s.dataset.entry),s.focus())});if(this.icons=t,this.locale=n,Ui(),!document.getElementById("bw-ency-styles")){const h=document.createElement("style");h.id="bw-ency-styles",h.textContent=i2,document.head.append(h)}this.root=Z("div","bw-screen hidden",e);const r=Z("div","bw-panel bw-ency",this.root),a=Z("div","bw-ency-head",r);this.headingEl=Z("h2","",a),this.headingEl.textContent=K("ui.encyclopedia"),this.searchEl=Z("input","",a),this.searchEl.type="search",this.searchEl.placeholder=K("game.search_placeholder"),this.searchEl.setAttribute("aria-label",K("ui.search")),this.searchEl.addEventListener("input",()=>this.renderList());const o=Z("button","bw-btn",a);o.type="button",o.textContent=K("game.close"),o.addEventListener("click",s),this.closeBtn=o;const l=Z("div","bw-ency-tabs",r),c=[["all",K("ui.all")],["blocks",K("ui.blocks")],["items",K("ui.items")],["creatures",K("ui.creatures")],["recipes",K("game.recipes")]];for(const[h,d]of c){const p=Z("button","bw-btn",l);p.type="button",p.textContent=d,p.addEventListener("click",()=>{this.category=h,this.renderList()}),this.tabs.set(h,p)}const u=Z("div","bw-ency-body",r);this.listEl=Z("div","bw-ency-list",u),this.listEl.setAttribute("role","listbox"),this.listEl.addEventListener("keydown",this.onListKey),this.detailEl=Z("div","bw-ency-detail",u)}get isOpen(){return!this.root.classList.contains("hidden")}setLocale(e){if(e===this.locale)return;this.locale=e,this.entries=[],this.headingEl.textContent=K("ui.encyclopedia"),this.searchEl.placeholder=K("game.search_placeholder"),this.searchEl.setAttribute("aria-label",K("ui.search")),this.closeBtn.textContent=K("game.close");const t=[["all",K("ui.all")],["blocks",K("ui.blocks")],["items",K("ui.items")],["creatures",K("ui.creatures")],["recipes",K("game.recipes")]];for(const[n,s]of t){const r=this.tabs.get(n);r&&(r.textContent=s)}this.isOpen&&(this.entries=hp(e),this.renderList())}open(){this.entries.length===0&&(this.entries=hp(this.locale)),this.root.classList.remove("hidden"),this.renderList(),this.searchEl.focus()}close(){this.root.classList.add("hidden")}renderList(){for(const[t,n]of this.tabs)n.classList.toggle("on",t===this.category);const e=n2(this.entries,this.searchEl.value,this.category);if(this.listEl.replaceChildren(),e.length===0){Z("p","",this.listEl).textContent=K("game.no_results"),this.detailEl.replaceChildren();return}(!this.selected||!e.some(t=>t.id===this.selected))&&(this.selected=e[0].id);for(const t of e.slice(0,400)){const n=Z("button",t.id===this.selected?"on":"",this.listEl);if(n.type="button",n.dataset.entry=t.id,n.setAttribute("role","option"),t.icon){const s=Z("img","",n);s.src=this.icons.urlFor(t.icon),s.alt=""}Z("span","",n).textContent=t.name,Z("small","bw-ency-cat",n).textContent=this.categoryLabel(t.category),n.addEventListener("click",()=>this.select(t.id))}this.renderDetail()}categoryLabel(e){return K(e==="recipes"?"game.recipes":`ui.${e}`)}select(e){this.selected=e;for(const t of this.listEl.querySelectorAll("button[data-entry]"))t.classList.toggle("on",t.dataset.entry===e);this.renderDetail()}renderDetail(){const e=this.entries.find(s=>s.id===this.selected);if(this.detailEl.replaceChildren(),!e)return;const t=Z("h3","",this.detailEl);if(e.icon){const s=Z("img","",t);s.src=this.icons.urlFor(e.icon),s.alt=""}Z("span","",t).textContent=e.name;const n=Z("ul","",this.detailEl);for(const s of e.facts)Z("li","",n).textContent=s}}const dp=271828,r2=250,cg="kingcraft:seed";function a2(){try{const i=Number(window.localStorage.getItem(cg));return Number.isSafeInteger(i)&&i>0?i>>>0:null}catch{return null}}function fp(i){try{window.localStorage.setItem(cg,String(i>>>0))}catch{}}const ug="kingcraft:mode";function o2(){try{return window.localStorage.getItem(ug)}catch{return null}}function vc(i){try{window.localStorage.setItem(ug,i)}catch{}}function yc(){const i=new URL(window.location.href);i.searchParams.delete("seed"),i.searchParams.delete("mode"),i.searchParams.delete("difficulty"),window.location.replace(i.toString())}function l2(){const i=new Uint32Array(1);return crypto.getRandomValues(i),i[0]||1}function c2(i){const e=new URLSearchParams(i).get("seed");if(e===null)return a2()??dp;const t=Number(e);return Number.isSafeInteger(t)?t>>>0:dp}function u2(i){const e=Math.floor((i+.25)%1*24*60);return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}async function h2(){const i=document.querySelector("#game-canvas"),e=document.querySelector("#ui-root");if(!i||!e)throw new Error("Block World requires #game-canvas and #ui-root in index.html");const t=new URLSearchParams(window.location.search),n=new KT(c2(window.location.search)),s=(t.get("mode")??o2())==="creative"?"creative":"survival",r=t.get("difficulty"),a=r==="peaceful"||r==="easy"||r==="hard"?r:"normal",o=t.has("difficulty"),l=await nR(typeof indexedDB>"u"?void 0:indexedDB),c=Pf(n.seedInt,s);up(c);let u=null,h="";try{if(u=await vE(l,c),u)for(const[P,X]of xE(u))n.storedChunks.set(P,X)}catch(P){u=null,n.storedChunks.clear(),h=P instanceof Error?P.message:String(P),console.warn("Save could not be loaded, starting a new world:",h)}const d=WR(),p=KR();let m=HR(p,d);jf(m.language);let _=op(m,d);const f=new aA(i,n,{mode:s,quality:m.quality,renderDistance:m.renderDistance,difficulty:o?a:m.difficulty});u&&f.restore(u);const g=Number(t.get("time"));t.has("time")&&Number.isFinite(g)&&g>=0&&g<1&&n.setTimeOfDay(g),await vw().catch(P=>console.warn("Models could not be loaded, using painted ones:",P));const M=new MR(f.atlasCanvas);f.attachIcons(M);const w=new pR(e,M),v=new PR(e,M),S=dA();S.lookScale=m.sensitivity,S.invertY=m.invertY,$f(m.keys);const E=new $A;E.setVolume(m.volume),f.events.onSound=(P,X,oe)=>E.play(P,X,oe);const L=new QA;bc(w.root,m.hudScale);let b="paused",T=!0,N=0,R=0;const D={};let J=0,Q=performance.now();const H=()=>{document.pointerLockElement!==i&&(v.isOpen||Ct.isOpen||gt.isVisible||ue.isVisible||(ee.isVisible||ee.show(),w.setPlaying(!1),b="paused"))},$=()=>{if(E.unlock(),A(),_){jm(),Tu(S,!0,D);return}const P=i.requestPointerLock();P instanceof Promise&&P.catch(()=>H())},q=()=>{_?Tu(S,!1,D):document.pointerLockElement===i&&document.exitPointerLock()},ie=()=>`${K(f.mode==="creative"?"ui.creative":"ui.survival")} · ${K("ui.seed")} ${n.seedInt} · ${K(l.persistent?u?"game.info_save_loaded":"game.info_new_world":"game.info_no_saving")}${_||T?"":`

${K("game.controls_desktop")}`}`,ee=new NR(e,{title:K("game.title"),info:ie(),onResume:$});ee.show(K("ui.play"));const ge=P=>{const{x:X,y:oe,z:we}=f.player.state.position;f.drops.spawn(P,X,oe+1.2,we)},xe=()=>({title:K("ui.armor"),slots:f.equipment.slots,accepts:(P,X)=>f.equipment.accepts(P,X)}),Se=(P,X,oe)=>{b="inventory",v.open(f.inventory,{craftSize:P,title:X,extra:oe},ge),w.setPlaying(!1),q()},rt=()=>{v.close(),b="paused",$()};f.events.onMining=P=>{P.kind==="broken"&&Ve("mine"),P.kind==="blocked"&&w.toast(K("game.toast_stronger_tool"))},f.events.onPlaced=()=>Ve("place"),f.events.onKilled=()=>Ve("kill"),f.events.onInteract=P=>{if(P.kind==="crafting")Se(3,K("game.crafting_table"));else if(P.kind==="bed")w.toast(K(P.slept?"game.toast_slept":"game.toast_bed_day"));else if(P.kind==="container"&&P.state.kind==="chest")Se(2,K("game.chest"),{title:K("game.chest"),slots:P.state.slots});else if(P.kind==="container"&&P.state.kind==="furnace"){const X=P.state;Se(2,K("game.furnace"),{title:K("game.furnace_slots"),slots:X.slots,accepts:c1,render:()=>{const oe=u1(X);return oe.lit?K("game.furnace_burning",{fuel:oe.fuel,smelt:oe.smelt}):K("game.furnace_idle")}})}};const gt=new gR(e,()=>{gt.hide(),f.respawn(),$()});f.events.onPlayerDamaged=(P,X,oe)=>{oe?w.toast(K("game.toast_hit_by",{name:zA(oe.def.id),amount:P})):X==="drown"?w.toast(K("game.toast_drowning")):X==="starve"&&w.toast(K("game.toast_starving"))},f.events.onDeath=P=>{v.isOpen&&v.close(),b="paused",gt.show(P);const X=f.score.value;X>0&&window.parent!==window&&window.parent.postMessage({source:"kingcraft",channel:"king",type:"gameover",score:X},"*"),ee.hide(),q()},f.events.onPlaceFailed=P=>{P==="no-support"?w.toast(K("game.toast_no_support")):P==="wrong-soil"&&w.toast(K("game.toast_wrong_soil"))};let Qe=tp(e,S,D,{canFly:f.player.canFly,onPause:q});const te=()=>(ee.setInfo(ie()),_?KA(e):XA());te(),window.matchMedia("(orientation: portrait)").addEventListener("change",P=>{P.matches&&_&&b==="playing"&&q()});const ue=new QR(e,m,P=>{const X=P.language!==m.language;if(m=P,ap(p,m),X){jf(m.language),ee.relabel(),ee.setInfo(ie()),ee.setButtons(U()),w.relabel(),gt.relabel(),ue.relabel(),Ct.setLocale(m.language),Qe.detach(),Qe=tp(e,S,D,{canFly:f.player.canFly,onPause:q}),Qe.setVisible(_&&b==="playing"),te();return}f.difficulty=m.difficulty,f.setRenderDistance(m.renderDistance),f.setPixelRatioCap(ys[m.quality].pixelRatioCap),f.setQuality(m.quality),E.setVolume(m.volume),S.lookScale=m.sensitivity,S.invertY=m.invertY,$f(m.keys),bc(w.root,m.hudScale),_=op(m,d),te()},()=>{ue.hide(),ee.show()}),ae=new yE(Hw,()=>bE(l,c,f.saveFile())),Be=new jR(e,P=>{G.stop(),m={...m,difficulty:P.difficulty},ap(p,m),vc(P.mode);const X=P.seed??l2();fp(X),up(Pf(X,P.mode),P.name),ae.now().catch(()=>{}).finally(yc)},()=>(Be.hide(),ee.show())),Ge=new JR(e,{listKeys:()=>l.keys(),onPlay:(P,X)=>window.confirm(K("game.world_switch_confirm"))&&(G.stop(),vc(X),fp(P),ae.now().catch(()=>{}).finally(yc)),onDelete:P=>l.delete(P),onBack:()=>(Ge.hide(),ee.show())}),De=qR(),At=new $R(e,De,()=>(At.hide(),ee.show())),Ve=P=>{De.has(P)||(De.add(P),YR(De),w.toast(`★ ${K("ui.achievement")}: ${K(`ach.${P}`)}`))};let et=0,at=0,it=0,Rt=0;try{window.localStorage.getItem(lp)==="done"&&(et=9)}catch{}const Bt=(P,X)=>{if(b!=="playing"||T)return;if(Rt+=X*1e3,P-it>500){it=P;const we=f.inventory.slots;for(const ce of we)ce&&((ce.item==="log"||ce.item==="log_pine"||ce.item==="log_dune")&&Ve("wood"),ki(ce.item)?.kind==="pickaxe"&&Ve("pickaxe"));f.player.state.position.y<24&&Ve("deep")}const oe=we=>w.toast(K(_?`${we}_touch`:we));if(et===0&&Rt>1500)oe("tut.move"),et=1,at=Rt;else if(et===1&&Rt-at>5e3)oe("tut.break"),et=2;else if(et===2&&De.has("mine"))oe("tut.bag"),et=3;else if(et===3&&De.has("craft")){et=9;try{window.localStorage.setItem(lp,"done")}catch{}}};ue.gameMode=s,ue.onModeChange=P=>{P===s||(window.confirm(K("game.mode_change_confirm"))?(G.stop(),vc(P),ae.now().catch(()=>{}).finally(yc)):ue.render())};let zt=!1;const Ct=new s2(e,M,m.language,()=>Lt()),wt=P=>{zt=P,b="book",ee.hide(),w.setPlaying(!1),Ct.open(),q()},Lt=()=>{Ct.close(),b="paused",zt?ee.show():$()},U=()=>T?[{label:K("ui.encyclopedia"),onClick:()=>wt(!0)},{label:K("ui.settings"),onClick:()=>{ee.hide(),ue.show(m)}},{label:K("ui.new_world"),onClick:()=>(ee.hide(),Be.show(s,m.difficulty))},{label:K("ui.worlds"),onClick:()=>(ee.hide(),Ge.show(c))},{label:K("ui.achievements"),onClick:()=>(ee.hide(),At.show())}]:[{label:K("ui.encyclopedia"),onClick:()=>wt(!0)},{label:K("ui.settings"),onClick:()=>{ee.hide(),ue.show(m)}},{label:K("ui.achievements"),onClick:()=>(ee.hide(),At.show())},{label:K("ui.save_quit"),onClick:()=>{ae.now().catch(()=>w.toast(K("game.toast_save_failed"))),ct()}}],Jt=()=>(ee.setTitleMode(T),ee.setButtons(U()),ee.setInfo(ie()),w.root.classList.toggle("hidden",T),f.showHand=!T),ct=()=>{T=!0,N=f.player.state.yaw,Jt(),ee.show()},A=()=>{T&&(T=!1,f.player.state.yaw=N,Jt())};N=f.player.state.yaw,Jt(),ee.setButtons(U()),h&&w.toast(K("game.toast_load_failed")),v.setCloseHandler(()=>rt()),v.setCraftHandler(()=>(E.play("craft","wood"),Ve("craft"))),w.enableHotbarTaps(P=>Fo(S,P,D)),D.onToggleDebug=()=>w.toggleDebug(),D.onToggleInventory=()=>{v.isOpen?rt():b==="playing"&&Se(2,K("ui.inventory"),f.creative?sR():xe())},D.onPauseChange=P=>{if(Qe.setVisible(_&&!P),!P){v.isOpen&&v.close(),Ct.isOpen&&Ct.close(),b="playing",ee.hide(),w.setPlaying(!0);return}w.setPlaying(!1),!(b==="inventory"||b==="book"||gt.isVisible)&&(b="paused",ee.show())};const x=xA(i,S,D,{canFly:f.player.canFly}),z=P=>{P.code!=="Escape"&&P.target instanceof HTMLInputElement||(P.code==="Escape"&&v.isOpen?(P.preventDefault(),rt()):P.code==="Escape"&&Ct.isOpen?(P.preventDefault(),Lt()):P.code==="KeyJ"&&b==="playing"&&!P.repeat&&(P.preventDefault(),wt(!1)))},G=new jA(um,{tick:()=>{b==="playing"&&f.tick()},render:()=>{const P=performance.now();L.add(P-Q),S.locked&&ae.tick((P-Q)/1e3),Q=P,T&&ee.isVisible&&f.player.look(Math.min(.05,(P-R)/1e3)*.08,0),R=P,hA(S,D,P,m.gamepad,f.player.canFly,q),Bt(P,Math.min(.1,(P-(Si.ach??P))/1e3)),Si.ach=P;const X=mA(S);f.update({move:pA(S),dyaw:X.dyaw,dpitch:X.dpitch,attack:S.attack,uses:_A(S),hotbarSlot:S.hotbarSlot,active:S.locked&&b==="playing"}),f.render(),w.setHotbar(f.inventory.slots,f.inventory.selectedIndex),w.setMiningProgress(f.mining.progress),w.setVitals(f.creative?null:{health:f.stats.health,maxHealth:us,hunger:f.stats.hunger,maxHunger:hs,air:f.stats.air,maxAir:ps,showAir:f.stats.air<ps,armor:f.stats.armorPoints}),v.isOpen&&v.refresh();const oe=performance.now();if(w.debugVisible&&oe-J>=r2){J=oe;const we=f.player.state,ce=we.position,fe=Math.floor(ce.x),Ne=Math.floor(ce.y),Oe=Math.floor(ce.z),He=f.streamStats,k=we.flying?"fly":we.inWater?"swim":we.onGround?"ground":"air",pe=f.target?`${f.target.x} ${f.target.y} ${f.target.z} ${mt(n.getBlock(f.target.x,f.target.y,f.target.z)).name}`:"none";w.setDebug([`FPS ${G.fps.toFixed(0)}  ${f.mode}`,`XYZ ${ce.x.toFixed(2)} ${ce.y.toFixed(2)} ${ce.z.toFixed(2)}  ${k}`,`Biome ${To[n.getBiome(fe,Oe)]?.name??"unknown"}`,`Light sky ${n.getSkyLight(fe,Ne,Oe)} block ${n.getBlockLight(fe,Ne,Oe)}`,`Time ${u2(n.dayFraction)}  day ${(n.dayFactor*100).toFixed(0)}%`,`Chunks ${He.loaded} loaded  ${He.pending} pending`,`Creatures ${f.entities.entities.length}  night ${n.isNight?"yes":"no"}`,`Facing yaw ${(we.yaw*180/Math.PI).toFixed(0)} pitch ${(we.pitch*180/Math.PI).toFixed(0)}  target ${pe}`,...eR(L,{calls:f.renderer.info.render.calls,triangles:f.renderer.info.render.triangles,geometries:f.renderer.info.memory.geometries,textures:f.renderer.info.memory.textures},He,f.entities.entities.length,f.particles.particles.length),`Sound ${E.muted?"off":"on"}  quality ${f.quality}`])}}}),j=()=>{f.resize(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight)),bc(w.root,m.hudScale)},he=()=>{document.visibilityState==="hidden"&&ae.now()},me=()=>{ae.now(),G.stop(),x(),Qe.detach(),f.dispose()};window.addEventListener("resize",j),window.addEventListener("keydown",z),document.addEventListener("pointerlockerror",H),window.addEventListener("pagehide",me,{once:!0}),document.addEventListener("visibilitychange",he),j(),G.start(),window.parent!==window&&window.parent.postMessage({source:"kingcraft",type:"ready"},"*")}function pp(){h2().catch(i=>{console.error("Block World failed to start:",i),window.parent!==window&&window.parent.postMessage({source:"kingcraft",type:"error"},"*")})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",pp,{once:!0}):pp();
