var Op=Object.defineProperty;var Bp=(i,e,t)=>e in i?Op(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var L=(i,e,t)=>Bp(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fc="185",zp=0,Ru=1,Gp=2,wa=1,Hp=2,xs=3,Di=0,fn=1,An=2,ci=0,Ur=1,Cu=2,Lu=3,Pu=4,Vp=5,Ki=100,Wp=101,Xp=102,Kp=103,qp=104,Yp=200,$p=201,Zp=202,Jp=203,Dl=204,Nl=205,Qp=206,jp=207,em=208,tm=209,nm=210,im=211,rm=212,sm=213,am=214,kl=0,Ul=1,Fl=2,zr=3,Ol=4,Bl=5,zl=6,Gl=7,Hd=0,om=1,lm=2,Jn=0,Vd=1,Wd=2,Xd=3,Kd=4,qd=5,Yd=6,$d=7,Zd=300,er=301,Gr=302,yo=303,So=304,oo=306,Ms=1e3,Fn=1001,Hl=1002,gt=1003,cm=1004,Fs=1005,rn=1006,wo=1007,$i=1008,Rn=1009,Jd=1010,Qd=1011,Es=1012,Oc=1013,ei=1014,On=1015,di=1016,Bc=1017,zc=1018,Ts=1020,jd=35902,ef=35899,tf=1021,nf=1022,Bn=1023,fi=1026,Zi=1027,Gc=1028,Hc=1029,tr=1030,Vc=1031,Wc=1033,Ma=33776,Ea=33777,Ta=33778,Aa=33779,Vl=35840,Wl=35841,Xl=35842,Kl=35843,ql=36196,Yl=37492,$l=37496,Zl=37488,Jl=37489,Ia=37490,Ql=37491,jl=37808,ec=37809,tc=37810,nc=37811,ic=37812,rc=37813,sc=37814,ac=37815,oc=37816,lc=37817,cc=37818,uc=37819,hc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,_c=36284,Da=36285,xc=36286,um=3200,Iu=0,hm=1,Ci="",Zt="srgb",Na="srgb-linear",ka="linear",ct="srgb",hr=7680,Du=519,dm=512,fm=513,pm=514,Xc=515,mm=516,gm=517,Kc=518,_m=519,vc=35044,xm=35048,Nu="300 es",Zn=2e3,Ua=2001;function vm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bm(){const i=Fa("canvas");return i.style.display="block",i}const ku={};function Oa(...i){const e="THREE."+i.shift();console.log(e,...i)}function rf(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=rf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=rf(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fr(...i){const e=i.join(" ");e in ku||(ku[e]=!0,Oe(...i))}function ym(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const Sm={[kl]:Ul,[Fl]:zl,[Ol]:Gl,[zr]:Bl,[Ul]:kl,[zl]:Fl,[Gl]:Ol,[Bl]:zr};class rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ra=Math.PI/180,bc=180/Math.PI;function Ii(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function wm(i,e){return(i%e+e)%e}function Mo(i,e,t){return(1-t)*i+t*e}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const pu=class pu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pu.prototype.isVector2=!0;let $e=pu;class sr{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],d=n[r+3],u=s[a+0],p=s[a+1],g=s[a+2],_=s[a+3];if(d!==_||l!==u||c!==p||h!==g){let f=l*u+c*p+h*g+d*_;f<0&&(u=-u,p=-p,g=-g,_=-_,f=-f);let m=1-o;if(f<.9995){const S=Math.acos(f),E=Math.sin(S);m=Math.sin(m*S)/E,o=Math.sin(o*S)/E,l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,d=d*m+_*o}else{l=l*m+u*o,c=c*m+p*o,h=h*m+g*o,d=d*m+_*o;const S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],d=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+h*d+l*p-c*u,e[t+1]=l*g+h*u+c*d-o*p,e[t+2]=c*g+h*p+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),d=o(s/2),u=l(n/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const mu=class mu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eo.copy(this).projectOnVector(e),this.sub(Eo)}reflect(e){return this.sub(Eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mu.prototype.isVector3=!0;let B=mu;const Eo=new B,Uu=new sr,gu=class gu{constructor(e,t,n,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],p=n[5],g=n[8],_=r[0],f=r[3],m=r[6],S=r[1],E=r[4],y=r[7],R=r[2],T=r[5],P=r[8];return s[0]=a*_+o*S+l*R,s[3]=a*f+o*E+l*T,s[6]=a*m+o*y+l*P,s[1]=c*_+h*S+d*R,s[4]=c*f+h*E+d*T,s[7]=c*m+h*y+d*P,s[2]=u*_+p*S+g*R,s[5]=u*f+p*E+g*T,s[8]=u*m+p*y+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,p=c*s-a*l,g=t*d+n*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(r*c-h*n)*_,e[2]=(o*n-r*a)*_,e[3]=u*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(To.makeScale(e,t)),this}rotate(e){return Fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(To.makeRotation(-e)),this}translate(e,t){return Fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(To.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gu.prototype.isMatrix3=!0;let He=gu;const To=new He,Fu=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mm(){const i={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ct&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ci?ka:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Fr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Fr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Na]:{primaries:e,whitePoint:n,transfer:ka,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}const et=Mm();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let dr;class Em{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=Fa("canvas")),dr.width=e.width,dr.height=e.height;const r=dr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ui(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tm=0;class qc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ao(r[a].image)):s.push(Ao(r[a]))}else s=Ao(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Em.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}let Am=0;const Ro=new B;class an extends rr{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,n=Fn,r=Fn,s=rn,a=$i,o=Bn,l=Rn,c=an.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ii(),this.name="",this.source=new qc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ms:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case Hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ms:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case Hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Zd;an.DEFAULT_ANISOTROPY=1;const _u=class _u{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,y=(p+1)/2,R=(m+1)/2,T=(h+u)/4,P=(d+_)/4,v=(g+f)/4;return E>y&&E>R?E<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(E),r=T/n,s=P/n):y>R?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=T/r,s=v/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=P/s,r=v/s),this.set(n,r,s,t),this}let S=Math.sqrt((f-g)*(f-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(f-g)/S,this.y=(d-_)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};_u.prototype.isVector4=!0;let Pt=_u;class Rm extends rr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},s=new an(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new qc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Rm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class sf extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gt,this.minFilter=gt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cm extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=gt,this.minFilter=gt,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ao=class ao{constructor(e,t,n,r,s,a,o,l,c,h,d,u,p,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,d,u,p,g,_,f)}set(e,t,n,r,s,a,o,l,c,h,d,u,p,g,_,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ao().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/fr.setFromMatrixColumn(e,0).length(),s=1/fr.setFromMatrixColumn(e,1).length(),a=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*h,p=l*d,g=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*h,p=a*d,g=o*h,_=o*d;t[0]=l*h,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){const u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lm,e,Pm)}lookAt(e,t,n){const r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),yi.crossVectors(n,_n),yi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),yi.crossVectors(n,_n)),yi.normalize(),Os.crossVectors(_n,yi),r[0]=yi.x,r[4]=Os.x,r[8]=_n.x,r[1]=yi.y,r[5]=Os.y,r[9]=_n.y,r[2]=yi.z,r[6]=Os.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],p=n[13],g=n[2],_=n[6],f=n[10],m=n[14],S=n[3],E=n[7],y=n[11],R=n[15],T=r[0],P=r[4],v=r[8],M=r[12],U=r[1],A=r[5],D=r[9],J=r[13],te=r[2],G=r[6],Z=r[10],H=r[14],ie=r[3],j=r[7],ge=r[11],xe=r[15];return s[0]=a*T+o*U+l*te+c*ie,s[4]=a*P+o*A+l*G+c*j,s[8]=a*v+o*D+l*Z+c*ge,s[12]=a*M+o*J+l*H+c*xe,s[1]=h*T+d*U+u*te+p*ie,s[5]=h*P+d*A+u*G+p*j,s[9]=h*v+d*D+u*Z+p*ge,s[13]=h*M+d*J+u*H+p*xe,s[2]=g*T+_*U+f*te+m*ie,s[6]=g*P+_*A+f*G+m*j,s[10]=g*v+_*D+f*Z+m*ge,s[14]=g*M+_*J+f*H+m*xe,s[3]=S*T+E*U+y*te+R*ie,s[7]=S*P+E*A+y*G+R*j,s[11]=S*v+E*D+y*Z+R*ge,s[15]=S*M+E*J+y*H+R*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],f=e[11],m=e[15],S=l*p-c*u,E=o*p-c*d,y=o*u-l*d,R=a*p-c*h,T=a*u-l*h,P=a*d-o*h;return t*(_*S-f*E+m*y)-n*(g*S-f*R+m*T)+r*(g*E-_*R+m*P)-s*(g*y-_*T+f*P)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],f=e[14],m=e[15],S=t*o-n*a,E=t*l-r*a,y=t*c-s*a,R=n*l-r*o,T=n*c-s*o,P=r*c-s*l,v=h*_-d*g,M=h*f-u*g,U=h*m-p*g,A=d*f-u*_,D=d*m-p*_,J=u*m-p*f,te=S*J-E*D+y*A+R*U-T*M+P*v;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/te;return e[0]=(o*J-l*D+c*A)*G,e[1]=(r*D-n*J-s*A)*G,e[2]=(_*P-f*T+m*R)*G,e[3]=(u*T-d*P-p*R)*G,e[4]=(l*U-a*J-c*M)*G,e[5]=(t*J-r*U+s*M)*G,e[6]=(f*y-g*P-m*E)*G,e[7]=(h*P-u*y+p*E)*G,e[8]=(a*D-o*U+c*v)*G,e[9]=(n*U-t*D-s*v)*G,e[10]=(g*T-_*y+m*S)*G,e[11]=(d*y-h*T-p*S)*G,e[12]=(o*M-a*A-l*v)*G,e[13]=(t*A-n*M+r*v)*G,e[14]=(_*E-g*R-f*S)*G,e[15]=(h*R-d*E+u*S)*G,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,d=o+o,u=s*c,p=s*h,g=s*d,_=a*h,f=a*d,m=o*d,S=l*c,E=l*h,y=l*d,R=n.x,T=n.y,P=n.z;return r[0]=(1-(_+m))*R,r[1]=(p+y)*R,r[2]=(g-E)*R,r[3]=0,r[4]=(p-y)*T,r[5]=(1-(u+m))*T,r[6]=(f+S)*T,r[7]=0,r[8]=(g+E)*P,r[9]=(f-S)*P,r[10]=(1-(u+_))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=fr.set(r[0],r[1],r[2]).length();const o=fr.set(r[4],r[5],r[6]).length(),l=fr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),In.copy(this);const c=1/a,h=1/o,d=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,a,o=Zn,l=!1){const c=this.elements,h=2*s/(t-e),d=2*s/(n-r),u=(t+e)/(t-e),p=(n+r)/(n-r);let g,_;if(l)g=s/(a-s),_=a*s/(a-s);else if(o===Zn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===Ua)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Zn,l=!1){const c=this.elements,h=2/(t-e),d=2/(n-r),u=-(t+e)/(t-e),p=-(n+r)/(n-r);let g,_;if(l)g=1/(a-s),_=a/(a-s);else if(o===Zn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===Ua)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ao.prototype.isMatrix4=!0;let St=ao;const fr=new B,In=new St,Lm=new B(0,0,0),Pm=new B(1,1,1),yi=new B,Os=new B,_n=new B,Bu=new St,zu=new sr;class nr{constructor(e=0,t=0,n=0,r=nr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}nr.DEFAULT_ORDER="XYZ";class af{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Im=0;const Gu=new B,pr=new sr,ti=new St,Bs=new B,jr=new B,Dm=new B,Nm=new sr,Hu=new B(1,0,0),Vu=new B(0,1,0),Wu=new B(0,0,1),Xu={type:"added"},km={type:"removed"},mr={type:"childadded",child:null},Co={type:"childremoved",child:null};class Kt extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new B,t=new nr,n=new sr,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new St},normalMatrix:{value:new He}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new af,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Vu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Gu.copy(e).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Vu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bs.copy(e):Bs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(jr,Bs,this.up):ti.lookAt(Bs,jr,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),pr.setFromRotationMatrix(ti),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xu),mr.child=e,this.dispatchEvent(mr),mr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(km),Co.child=e,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xu),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,Dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Kt.DEFAULT_UP=new B(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vs extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Um={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const f=t.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Po(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=et.workingColorSpace){if(e=wm(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Po(a,s,e+1/3),this.g=Po(a,s,e),this.b=Po(a,s,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function n(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return et.workingToColorSpace(tn.copy(this),e),Math.round(tt(tn.r*255,0,255))*65536+Math.round(tt(tn.g*255,0,255))*256+Math.round(tt(tn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(tn.copy(this),t);const n=tn.r,r=tn.g,s=tn.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Zt){et.workingToColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,r=tn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(zs);const n=Mo(Si.h,zs.h,t),r=Mo(Si.s,zs.s,t),s=Mo(Si.l,zs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Xe;Xe.NAMES=of;class lf extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nr,this.environmentIntensity=1,this.environmentRotation=new nr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Dn=new B,ni=new B,Io=new B,ii=new B,gr=new B,_r=new B,Ku=new B,Do=new B,No=new B,ko=new B,Uo=new Pt,Fo=new Pt,Oo=new Pt;class yn{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Dn.subVectors(e,t),r.cross(Dn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Dn.subVectors(r,t),ni.subVectors(n,t),Io.subVectors(e,t);const a=Dn.dot(Dn),o=Dn.dot(ni),l=Dn.dot(Io),c=ni.dot(ni),h=ni.dot(Io),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Uo.setScalar(0),Fo.setScalar(0),Oo.setScalar(0),Uo.fromBufferAttribute(e,t),Fo.fromBufferAttribute(e,n),Oo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Uo,s.x),a.addScaledVector(Fo,s.y),a.addScaledVector(Oo,s.z),a}static isFrontFacing(e,t,n,r){return Dn.subVectors(n,t),ni.subVectors(e,t),Dn.cross(ni).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Dn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;gr.subVectors(r,n),_r.subVectors(s,n),Do.subVectors(e,n);const l=gr.dot(Do),c=_r.dot(Do);if(l<=0&&c<=0)return t.copy(n);No.subVectors(e,r);const h=gr.dot(No),d=_r.dot(No);if(h>=0&&d<=h)return t.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(gr,a);ko.subVectors(e,s);const p=gr.dot(ko),g=_r.dot(ko);if(g>=0&&p<=g)return t.copy(s);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(_r,o);const f=h*g-p*d;if(f<=0&&d-h>=0&&p-g>=0)return Ku.subVectors(s,r),o=(d-h)/(d-h+(p-g)),t.copy(r).addScaledVector(Ku,o);const m=1/(f+_+u);return a=_*m,o=u*m,t.copy(n).addScaledVector(gr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ar{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(s,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gs.copy(n.boundingBox)),Gs.applyMatrix4(e.matrixWorld),this.union(Gs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(es),Hs.subVectors(this.max,es),xr.subVectors(e.a,es),vr.subVectors(e.b,es),br.subVectors(e.c,es),wi.subVectors(vr,xr),Mi.subVectors(br,vr),Fi.subVectors(xr,br);let t=[0,-wi.z,wi.y,0,-Mi.z,Mi.y,0,-Fi.z,Fi.y,wi.z,0,-wi.x,Mi.z,0,-Mi.x,Fi.z,0,-Fi.x,-wi.y,wi.x,0,-Mi.y,Mi.x,0,-Fi.y,Fi.x,0];return!Bo(t,xr,vr,br,Hs)||(t=[1,0,0,0,1,0,0,0,1],!Bo(t,xr,vr,br,Hs))?!1:(Vs.crossVectors(wi,Mi),t=[Vs.x,Vs.y,Vs.z],Bo(t,xr,vr,br,Hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ri=[new B,new B,new B,new B,new B,new B,new B,new B],Nn=new B,Gs=new ar,xr=new B,vr=new B,br=new B,wi=new B,Mi=new B,Fi=new B,es=new B,Hs=new B,Vs=new B,Oi=new B;function Bo(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Oi.fromArray(i,s);const o=r.x*Math.abs(Oi.x)+r.y*Math.abs(Oi.y)+r.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ft=new B,Ws=new $e;let Fm=0;class Bt extends rr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vc&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class cf extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class uf extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Cn extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Om=new ar,ts=new B,zo=new B;class Zr{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Om.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);const t=ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ts,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(zo)),this.expandByPoint(ts.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Bm=0;const En=new St,Go=new Kt,yr=new B,xn=new ar,ns=new ar,Wt=new B;class wn extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vm(e)?uf:cf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Go.lookAt(e),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Cn(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ns.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(xn.min,ns.min),xn.expandByPoint(Wt),Wt.addVectors(xn.max,ns.max),xn.expandByPoint(Wt)):(xn.expandByPoint(ns.min),xn.expandByPoint(ns.max))}xn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Wt.fromBufferAttribute(o,c),l&&(yr.fromBufferAttribute(e,c),Wt.add(yr)),r=Math.max(r,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new B,l[v]=new B;const c=new B,h=new B,d=new B,u=new $e,p=new $e,g=new $e,_=new B,f=new B;function m(v,M,U){c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,U),u.fromBufferAttribute(s,v),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,U),h.sub(c),d.sub(c),p.sub(u),g.sub(u);const A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(A),f.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(A),o[v].add(_),o[M].add(_),o[U].add(_),l[v].add(f),l[M].add(f),l[U].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let v=0,M=S.length;v<M;++v){const U=S[v],A=U.start,D=U.count;for(let J=A,te=A+D;J<te;J+=3)m(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const E=new B,y=new B,R=new B,T=new B;function P(v){R.fromBufferAttribute(r,v),T.copy(R);const M=o[v];E.copy(M),E.sub(R.multiplyScalar(R.dot(M))).normalize(),y.crossVectors(T,M);const A=y.dot(l[v])<0?-1:1;a.setXYZW(v,E.x,E.y,E.z,A)}for(let v=0,M=S.length;v<M;++v){const U=S[v],A=U.start,D=U.count;for(let J=A,te=A+D;J<te;J+=3)P(e.getX(J+0)),P(e.getX(J+1)),P(e.getX(J+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const r=new B,s=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),_=e.getX(u+1),f=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[p++]}return new Bt(u,h,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wn,n=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,n);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new B;class Ba{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ba(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Gm=0;class Jr extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=Ur,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dl,this.blendDst=Nl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ur&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dl&&(n.blendSrc=this.blendSrc),this.blendDst!==Nl&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class hf extends Jr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Sr;const is=new B,wr=new B,Mr=new B,Er=new $e,rs=new $e,df=new St,Xs=new B,ss=new B,Ks=new B,qu=new $e,Ho=new $e,Yu=new $e;class Hm extends Kt{constructor(e=new hf){if(super(),this.isSprite=!0,this.type="Sprite",Sr===void 0){Sr=new wn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new zm(t,5);Sr.setIndex([0,1,2,0,2,3]),Sr.setAttribute("position",new Ba(n,3,0,!1)),Sr.setAttribute("uv",new Ba(n,2,3,!1))}this.geometry=Sr,this.material=e,this.center=new $e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),df.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Mr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;qs(Xs.set(-.5,-.5,0),Mr,a,wr,r,s),qs(ss.set(.5,-.5,0),Mr,a,wr,r,s),qs(Ks.set(.5,.5,0),Mr,a,wr,r,s),qu.set(0,0),Ho.set(1,0),Yu.set(1,1);let o=e.ray.intersectTriangle(Xs,ss,Ks,!1,is);if(o===null&&(qs(ss.set(-.5,.5,0),Mr,a,wr,r,s),Ho.set(0,1),o=e.ray.intersectTriangle(Xs,Ks,ss,!1,is),o===null))return;const l=e.ray.origin.distanceTo(is);l<e.near||l>e.far||t.push({distance:l,point:is.clone(),uv:yn.getInterpolation(is,Xs,ss,Ks,qu,Ho,Yu,new $e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function qs(i,e,t,n,r,s){Er.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(rs.x=s*Er.x-r*Er.y,rs.y=r*Er.x+s*Er.y):rs.copy(Er),i.copy(e),i.x+=rs.x,i.y+=rs.y,i.applyMatrix4(df)}const si=new B,Vo=new B,Ys=new B,Ei=new B,Wo=new B,$s=new B,Xo=new B;class ff{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vo.copy(e).add(t).multiplyScalar(.5),Ys.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Vo);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ys),o=Ei.dot(this.direction),l=-Ei.dot(Ys),c=Ei.lengthSq(),h=Math.abs(1-a*a);let d,u,p,g;if(h>0)if(d=a*l-o,u=a*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Vo).addScaledVector(Ys,u),p}intersectSphere(e,t){si.subVectors(e.center,this.origin);const n=si.dot(this.direction),r=si.dot(si)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,r,s){Wo.subVectors(t,e),$s.subVectors(n,e),Xo.crossVectors(Wo,$s);let a=this.direction.dot(Xo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,e);const l=o*this.direction.dot($s.crossVectors(Ei,$s));if(l<0)return null;const c=o*this.direction.dot(Wo.cross(Ei));if(c<0||l+c>a)return null;const h=-o*Ei.dot(Xo);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hi extends Jr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nr,this.combine=Hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $u=new St,Bi=new ff,Zs=new Zr,Zu=new B,Js=new B,Qs=new B,js=new B,Ko=new B,ea=new B,Ju=new B,ta=new B;class zt extends Kt{constructor(e=new wn,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ea.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(Ko.fromBufferAttribute(d,e),a?ea.addScaledVector(Ko,h):ea.addScaledVector(Ko.sub(t),h))}t.add(ea)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),Bi.copy(e.ray).recast(e.near),!(Zs.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Zs,Zu)===null||Bi.origin.distanceToSquared(Zu)>(e.far-e.near)**2))&&($u.copy(s).invert(),Bi.copy(e.ray).applyMatrix4($u),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const f=u[g],m=a[f.materialIndex],S=Math.max(f.start,p.start),E=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let y=S,R=E;y<R;y+=3){const T=o.getX(y),P=o.getX(y+1),v=o.getX(y+2);r=na(this,m,e,n,c,h,d,T,P,v),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const S=o.getX(f),E=o.getX(f+1),y=o.getX(f+2);r=na(this,a,e,n,c,h,d,S,E,y),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){const f=u[g],m=a[f.materialIndex],S=Math.max(f.start,p.start),E=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let y=S,R=E;y<R;y+=3){const T=y,P=y+1,v=y+2;r=na(this,m,e,n,c,h,d,T,P,v),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const S=f,E=f+1,y=f+2;r=na(this,a,e,n,c,h,d,S,E,y),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}}function Vm(i,e,t,n,r,s,a,o){let l;if(e.side===fn?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Di,o),l===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ta);return c<t.near||c>t.far?null:{distance:c,point:ta.clone(),object:i}}function na(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,Js),i.getVertexPosition(l,Qs),i.getVertexPosition(c,js);const h=Vm(i,e,t,n,Js,Qs,js,Ju);if(h){const d=new B;yn.getBarycoord(Ju,Js,Qs,js,d),r&&(h.uv=yn.getInterpolatedAttribute(r,o,l,c,d,new $e)),s&&(h.uv1=yn.getInterpolatedAttribute(s,o,l,c,d,new $e)),a&&(h.normal=yn.getInterpolatedAttribute(a,o,l,c,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new B,materialIndex:0};yn.getNormal(Js,Qs,js,u.normal),h.face=u,h.barycoord=d}return h}class pf extends an{constructor(e=null,t=1,n=1,r,s,a,o,l,c=gt,h=gt,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qu extends Bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Tr=new St,ju=new St,ia=[],eh=new ar,Wm=new St,as=new zt,os=new Zr;class Xm extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Wm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ar),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),eh.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(eh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),os.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(as.geometry=this.geometry,as.material=this.material,as.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),os.copy(this.boundingSphere),os.applyMatrix4(n),e.ray.intersectsSphere(os)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Tr),ju.multiplyMatrices(n,Tr),as.matrixWorld=ju,as.raycast(e,ia);for(let a=0,o=ia.length;a<o;a++){const l=ia[a];l.instanceId=s,l.object=this,t.push(l)}ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Qu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new pf(new Float32Array(r*this.count),r,this.count,Gc,On));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qo=new B,Km=new B,qm=new He;class Vi{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=qo.subVectors(n,t).cross(Km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(qo),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qm.getNormalMatrix(e),r=this.coplanarPoint(qo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new Zr,Ym=new $e(.5,.5),ra=new B;class mf{constructor(e=new Vi,t=new Vi,n=new Vi,r=new Vi,s=new Vi,a=new Vi){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],p=s[7],g=s[8],_=s[9],f=s[10],m=s[11],S=s[12],E=s[13],y=s[14],R=s[15];if(r[0].setComponents(c-a,p-h,m-g,R-S).normalize(),r[1].setComponents(c+a,p+h,m+g,R+S).normalize(),r[2].setComponents(c+o,p+d,m+_,R+E).normalize(),r[3].setComponents(c-o,p-d,m-_,R-E).normalize(),n)r[4].setComponents(l,u,f,y).normalize(),r[5].setComponents(c-l,p-u,m-f,R-y).normalize();else if(r[4].setComponents(c-l,p-u,m-f,R-y).normalize(),t===Zn)r[5].setComponents(c+l,p+u,m+f,R+y).normalize();else if(t===Ua)r[5].setComponents(l,u,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);const t=Ym.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ra.x=r.normal.x>0?e.max.x:e.min.x,ra.y=r.normal.y>0?e.max.y:e.min.y,ra.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ra)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gf extends Jr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const za=new B,Ga=new B,th=new St,ls=new ff,sa=new Zr,Yo=new B,nh=new B;class $m extends Kt{constructor(e=new wn,t=new gf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)za.fromBufferAttribute(t,r-1),Ga.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=za.distanceTo(Ga);e.setAttribute("lineDistance",new Cn(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),sa.radius+=s,e.ray.intersectsSphere(sa)===!1)return;th.copy(r).invert(),ls.copy(e.ray).applyMatrix4(th);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=h.getX(_),S=h.getX(_+1),E=aa(this,e,ls,l,m,S,_);E&&t.push(E)}if(this.isLineLoop){const _=h.getX(g-1),f=h.getX(p),m=aa(this,e,ls,l,_,f,g-1);m&&t.push(m)}}else{const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=aa(this,e,ls,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=aa(this,e,ls,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function aa(i,e,t,n,r,s,a){const o=i.geometry.attributes.position;if(za.fromBufferAttribute(o,r),Ga.fromBufferAttribute(o,s),t.distanceSqToSegment(za,Ga,Yo,nh)>n)return;Yo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Yo);if(!(c<e.near||c>e.far))return{distance:c,point:nh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ih=new B,rh=new B;class Zm extends $m{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)ih.fromBufferAttribute(t,r),rh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ih.distanceTo(rh);e.setAttribute("lineDistance",new Cn(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class _f extends an{constructor(e=[],t=er,n,r,s,a,o,l,c,h){super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hr extends an{constructor(e,t,n,r,s,a,o,l,c){super(e,t,n,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vr extends an{constructor(e,t,n=ei,r,s,a,o=gt,l=gt,c,h=fi,d=1){if(h!==fi&&h!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Jm extends Vr{constructor(e,t=ei,n=er,r,s,a=gt,o=gt,l,c=fi){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class xf extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class mi extends wn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Cn(c,3)),this.setAttribute("normal",new Cn(h,3)),this.setAttribute("uv",new Cn(d,2));function g(_,f,m,S,E,y,R,T,P,v,M){const U=y/P,A=R/v,D=y/2,J=R/2,te=T/2,G=P+1,Z=v+1;let H=0,ie=0;const j=new B;for(let ge=0;ge<Z;ge++){const xe=ge*A-J;for(let Me=0;Me<G;Me++){const je=Me*U-D;j[_]=je*S,j[f]=xe*E,j[m]=te,c.push(j.x,j.y,j.z),j[_]=0,j[f]=0,j[m]=T>0?1:-1,h.push(j.x,j.y,j.z),d.push(Me/P),d.push(1-ge/v),H+=1}}for(let ge=0;ge<v;ge++)for(let xe=0;xe<P;xe++){const Me=u+xe+G*ge,je=u+xe+G*(ge+1),ut=u+(xe+1)+G*(ge+1),Ze=u+(xe+1)+G*ge;l.push(Me,je,Ze),l.push(je,ut,Ze),ie+=6}o.addGroup(p,ie,M),p+=ie,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}const oa=new B,la=new B,$o=new B,ca=new yn;class Qm extends wn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(Ra*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:f,c:m}=ca;if(_.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),ca.getNormal($o),d[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let S=0;S<3;S++){const E=(S+1)%3,y=d[S],R=d[E],T=ca[h[S]],P=ca[h[E]],v=`${y}_${R}`,M=`${R}_${y}`;M in u&&u[M]?($o.dot(u[M].normal)<=s&&(p.push(T.x,T.y,T.z),p.push(P.x,P.y,P.z)),u[M]=null):v in u||(u[v]={index0:c[S],index1:c[E],normal:$o.clone()})}}for(const g in u)if(u[g]){const{index0:_,index1:f}=u[g];oa.fromBufferAttribute(o,_),la.fromBufferAttribute(o,f),p.push(oa.x,oa.y,oa.z),p.push(la.x,la.y,la.z)}this.setAttribute("position",new Cn(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class or extends wn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=t/l,p=[],g=[],_=[],f=[];for(let m=0;m<h;m++){const S=m*u-a;for(let E=0;E<c;E++){const y=E*d-s;g.push(y,-S,0),_.push(0,0,1),f.push(E/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){const E=S+c*m,y=S+c*(m+1),R=S+1+c*(m+1),T=S+1+c*m;p.push(E,y,T),p.push(y,R,T)}this.setIndex(p),this.setAttribute("position",new Cn(g,3)),this.setAttribute("normal",new Cn(_,3)),this.setAttribute("uv",new Cn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new or(e.width,e.height,e.widthSegments,e.heightSegments)}}function Wr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(sh(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(sh(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=Wr(i[t]);for(const r in n)e[r]=n[r]}return e}function sh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const eg={clone:Wr,merge:ln};var tg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends Jr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tg,this.fragmentShader=ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=jm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[n].value=new $e().fromArray(r.value);break;case"v3":this.uniforms[n].value=new B().fromArray(r.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new He().fromArray(r.value);break;case"m4":this.uniforms[n].value=new St().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ig extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class rg extends Jr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sg extends Jr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ua=new B,ha=new sr,Vn=new B;class bf extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ua,ha,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,ha,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ua,ha,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,ha,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new B,ah=new $e,oh=new $e;class bn extends bf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=bc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bc*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,ah,oh),t.subVectors(oh,ah)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class yf extends bf{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ar=-90,Rr=1;class ag extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new bn(Ar,Rr,e,t);r.layers=this.layers,this.add(r);const s=new bn(Ar,Rr,e,t);s.layers=this.layers,this.add(s);const a=new bn(Ar,Rr,e,t);a.layers=this.layers,this.add(a);const o=new bn(Ar,Rr,e,t);o.layers=this.layers,this.add(o);const l=new bn(Ar,Rr,e,t);l.layers=this.layers,this.add(l);const c=new bn(Ar,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class og extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const xu=class xu{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};xu.prototype.isMatrix2=!0;let lh=xu;function ch(i,e,t,n){const r=lg(n);switch(t){case tf:return i*e;case Gc:return i*e/r.components*r.byteLength;case Hc:return i*e/r.components*r.byteLength;case tr:return i*e*2/r.components*r.byteLength;case Vc:return i*e*2/r.components*r.byteLength;case nf:return i*e*3/r.components*r.byteLength;case Bn:return i*e*4/r.components*r.byteLength;case Wc:return i*e*4/r.components*r.byteLength;case Ma:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wl:case Kl:return Math.max(i,16)*Math.max(e,8)/4;case Vl:case Xl:return Math.max(i,8)*Math.max(e,8)/2;case ql:case Yl:case Zl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $l:case Ia:case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case fc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Da:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lg(i){switch(i){case Rn:case Jd:return{byteLength:1,components:1};case Es:case Qd:case di:return{byteLength:2,components:1};case Bc:case zc:return{byteLength:2,components:4};case ei:case Oc:case On:return{byteLength:4,components:1};case jd:case ef:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fc}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sf(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function cg(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){const g=d[u],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var ug=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hg=`#ifdef USE_ALPHAHASH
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
#endif`,dg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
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
#endif`,_g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Mg=`#ifdef USE_BUMPMAP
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,Ng=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jg=`#ifdef USE_GRADIENTMAP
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
}`,Qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,l0=`uniform sampler2D dfgLUT;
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
}`,c0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`#include <common>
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
}`,__=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,v_=`#define DISTANCE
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S_=`uniform float scale;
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
}`,w_=`uniform vec3 diffuse;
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
}`,M_=`#include <common>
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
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
}`,R_=`#define MATCAP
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
}`,C_=`#define MATCAP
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
}`,L_=`#define NORMAL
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
}`,P_=`#define NORMAL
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
}`,I_=`#define PHONG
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
}`,D_=`#define PHONG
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
}`,N_=`#define STANDARD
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
}`,k_=`#define STANDARD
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
}`,U_=`#define TOON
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
}`,F_=`#define TOON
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
}`,O_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,G_=`uniform vec3 color;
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
}`,H_=`uniform float rotation;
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
}`,V_=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:ug,alphahash_pars_fragment:hg,alphamap_fragment:dg,alphamap_pars_fragment:fg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:_g,batching_pars_vertex:xg,batching_vertex:vg,begin_vertex:bg,beginnormal_vertex:yg,bsdfs:Sg,iridescence_fragment:wg,bumpmap_pars_fragment:Mg,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Tg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:Rg,color_fragment:Cg,color_pars_fragment:Lg,color_pars_vertex:Pg,color_vertex:Ig,common:Dg,cube_uv_reflection_fragment:Ng,defaultnormal_vertex:kg,displacementmap_pars_vertex:Ug,displacementmap_vertex:Fg,emissivemap_fragment:Og,emissivemap_pars_fragment:Bg,colorspace_fragment:zg,colorspace_pars_fragment:Gg,envmap_fragment:Hg,envmap_common_pars_fragment:Vg,envmap_pars_fragment:Wg,envmap_pars_vertex:Xg,envmap_physical_pars_fragment:n0,envmap_vertex:Kg,fog_vertex:qg,fog_pars_vertex:Yg,fog_fragment:$g,fog_pars_fragment:Zg,gradientmap_pars_fragment:Jg,lightmap_pars_fragment:Qg,lights_lambert_fragment:jg,lights_lambert_pars_fragment:e0,lights_pars_begin:t0,lights_toon_fragment:i0,lights_toon_pars_fragment:r0,lights_phong_fragment:s0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:l0,lights_fragment_begin:c0,lights_fragment_maps:u0,lights_fragment_end:h0,lightprobes_pars_fragment:d0,logdepthbuf_fragment:f0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:_0,map_pars_fragment:x0,map_particle_fragment:v0,map_particle_pars_fragment:b0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:S0,morphinstance_vertex:w0,morphcolor_vertex:M0,morphnormal_vertex:E0,morphtarget_pars_vertex:T0,morphtarget_vertex:A0,normal_fragment_begin:R0,normal_fragment_maps:C0,normal_pars_fragment:L0,normal_pars_vertex:P0,normal_vertex:I0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:z0,project_vertex:G0,dithering_fragment:H0,dithering_pars_fragment:V0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:$0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:Q0,skinnormal_vertex:j0,specularmap_fragment:e_,specularmap_pars_fragment:t_,tonemapping_fragment:n_,tonemapping_pars_fragment:i_,transmission_fragment:r_,transmission_pars_fragment:s_,uv_pars_fragment:a_,uv_pars_vertex:o_,uv_vertex:l_,worldpos_vertex:c_,background_vert:u_,background_frag:h_,backgroundCube_vert:d_,backgroundCube_frag:f_,cube_vert:p_,cube_frag:m_,depth_vert:g_,depth_frag:__,distance_vert:x_,distance_frag:v_,equirect_vert:b_,equirect_frag:y_,linedashed_vert:S_,linedashed_frag:w_,meshbasic_vert:M_,meshbasic_frag:E_,meshlambert_vert:T_,meshlambert_frag:A_,meshmatcap_vert:R_,meshmatcap_frag:C_,meshnormal_vert:L_,meshnormal_frag:P_,meshphong_vert:I_,meshphong_frag:D_,meshphysical_vert:N_,meshphysical_frag:k_,meshtoon_vert:U_,meshtoon_frag:F_,points_vert:O_,points_frag:B_,shadow_vert:z_,shadow_frag:G_,sprite_vert:H_,sprite_frag:V_},ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Yn={basic:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:ln([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:ln([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:ln([ve.points,ve.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:ln([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:ln([ve.common,ve.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:ln([ve.sprite,ve.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:ln([ve.common,ve.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:ln([ve.lights,ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Yn.physical={uniforms:ln([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const da={r:0,b:0,g:0},W_=new St,wf=new He;wf.set(-1,0,0,0,1,0,0,0,1);function X_(i,e,t,n,r,s){const a=new Xe(0);let o=r===!0?0:1,l,c,h=null,d=0,u=null;function p(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){const y=S.backgroundBlurriness>0;E=e.get(E,y)}return E}function g(S){let E=!1;const y=p(S);y===null?f(a,o):y&&y.isColor&&(f(y,1),E=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,E){const y=p(E);y&&(y.isCubeTexture||y.mapping===oo)?(c===void 0&&(c=new zt(new mi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Wr(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(wf),c.material.toneMapped=et.getTransfer(y.colorSpace)!==ct,(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new zt(new or(2,2),new pn({name:"BackgroundMaterial",uniforms:Wr(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=et.getTransfer(y.colorSpace)!==ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function f(S,E){S.getRGB(da,vf(i)),t.buffers.color.setClear(da.r,da.g,da.b,E,s)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),o=E,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,f(a,o)},render:g,addToRenderList:_,dispose:m}}function K_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,a=!1;function o(A,D,J,te,G){let Z=!1;const H=d(A,te,J,D);s!==H&&(s=H,c(s.object)),Z=p(A,te,J,G),Z&&g(A,te,J,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(A,D,J,te),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function d(A,D,J,te){const G=te.wireframe===!0;let Z=n[D.id];Z===void 0&&(Z={},n[D.id]=Z);const H=A.isInstancedMesh===!0?A.id:0;let ie=Z[H];ie===void 0&&(ie={},Z[H]=ie);let j=ie[J.id];j===void 0&&(j={},ie[J.id]=j);let ge=j[G];return ge===void 0&&(ge=u(l()),j[G]=ge),ge}function u(A){const D=[],J=[],te=[];for(let G=0;G<t;G++)D[G]=0,J[G]=0,te[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:J,attributeDivisors:te,object:A,attributes:{},index:null}}function p(A,D,J,te){const G=s.attributes,Z=D.attributes;let H=0;const ie=J.getAttributes();for(const j in ie)if(ie[j].location>=0){const xe=G[j];let Me=Z[j];if(Me===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(Me=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(Me=A.instanceColor)),xe===void 0||xe.attribute!==Me||Me&&xe.data!==Me.data)return!0;H++}return s.attributesNum!==H||s.index!==te}function g(A,D,J,te){const G={},Z=D.attributes;let H=0;const ie=J.getAttributes();for(const j in ie)if(ie[j].location>=0){let xe=Z[j];xe===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(xe=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(xe=A.instanceColor));const Me={};Me.attribute=xe,xe&&xe.data&&(Me.data=xe.data),G[j]=Me,H++}s.attributes=G,s.attributesNum=H,s.index=te}function _(){const A=s.newAttributes;for(let D=0,J=A.length;D<J;D++)A[D]=0}function f(A){m(A,0)}function m(A,D){const J=s.newAttributes,te=s.enabledAttributes,G=s.attributeDivisors;J[A]=1,te[A]===0&&(i.enableVertexAttribArray(A),te[A]=1),G[A]!==D&&(i.vertexAttribDivisor(A,D),G[A]=D)}function S(){const A=s.newAttributes,D=s.enabledAttributes;for(let J=0,te=D.length;J<te;J++)D[J]!==A[J]&&(i.disableVertexAttribArray(J),D[J]=0)}function E(A,D,J,te,G,Z,H){H===!0?i.vertexAttribIPointer(A,D,J,G,Z):i.vertexAttribPointer(A,D,J,te,G,Z)}function y(A,D,J,te){_();const G=te.attributes,Z=J.getAttributes(),H=D.defaultAttributeValues;for(const ie in Z){const j=Z[ie];if(j.location>=0){let ge=G[ie];if(ge===void 0&&(ie==="instanceMatrix"&&A.instanceMatrix&&(ge=A.instanceMatrix),ie==="instanceColor"&&A.instanceColor&&(ge=A.instanceColor)),ge!==void 0){const xe=ge.normalized,Me=ge.itemSize,je=e.get(ge);if(je===void 0)continue;const ut=je.buffer,Ze=je.type,ee=je.bytesPerElement,ue=Ze===i.INT||Ze===i.UNSIGNED_INT||ge.gpuType===Oc;if(ge.isInterleavedBufferAttribute){const ae=ge.data,Fe=ae.stride,ze=ge.offset;if(ae.isInstancedInterleavedBuffer){for(let Ie=0;Ie<j.locationSize;Ie++)m(j.location+Ie,ae.meshPerAttribute);A.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ie=0;Ie<j.locationSize;Ie++)f(j.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Ie=0;Ie<j.locationSize;Ie++)E(j.location+Ie,Me/j.locationSize,Ze,xe,Fe*ee,(ze+Me/j.locationSize*Ie)*ee,ue)}else{if(ge.isInstancedBufferAttribute){for(let ae=0;ae<j.locationSize;ae++)m(j.location+ae,ge.meshPerAttribute);A.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ae=0;ae<j.locationSize;ae++)f(j.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let ae=0;ae<j.locationSize;ae++)E(j.location+ae,Me/j.locationSize,Ze,xe,Me*ee,Me/j.locationSize*ae*ee,ue)}}else if(H!==void 0){const xe=H[ie];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(j.location,xe);break;case 3:i.vertexAttrib3fv(j.location,xe);break;case 4:i.vertexAttrib4fv(j.location,xe);break;default:i.vertexAttrib1fv(j.location,xe)}}}}S()}function R(){M();for(const A in n){const D=n[A];for(const J in D){const te=D[J];for(const G in te){const Z=te[G];for(const H in Z)h(Z[H].object),delete Z[H];delete te[G]}}delete n[A]}}function T(A){if(n[A.id]===void 0)return;const D=n[A.id];for(const J in D){const te=D[J];for(const G in te){const Z=te[G];for(const H in Z)h(Z[H].object),delete Z[H];delete te[G]}}delete n[A.id]}function P(A){for(const D in n){const J=n[D];for(const te in J){const G=J[te];if(G[A.id]===void 0)continue;const Z=G[A.id];for(const H in Z)h(Z[H].object),delete Z[H];delete G[A.id]}}}function v(A){for(const D in n){const J=n[D],te=A.isInstancedMesh===!0?A.id:0,G=J[te];if(G!==void 0){for(const Z in G){const H=G[Z];for(const ie in H)h(H[ie].object),delete H[ie];delete G[Z]}delete J[te],Object.keys(J).length===0&&delete n[D]}}}function M(){U(),a=!0,s!==r&&(s=r,c(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:M,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:v,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:f,disableUnusedAttributes:S}}function q_(i,e,t){let n;function r(l){n=l}function s(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Y_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(P){return!(P!==Bn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const v=P===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Rn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==On&&!v)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,maxSamples:R,samples:T}}function $_(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Vi,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||n!==0||r;return r=u,n=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){const g=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!r||g===null||g.length===0||s&&!f)s?h(null):c();else{const S=s?0:n,E=S*4;let y=m.clippingState||null;l.value=y,y=h(g,u,E,p);for(let R=0;R!==E;++R)y[R]=t[R];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,g){const _=d!==null?d.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const m=p+_*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(f===null||f.length<m)&&(f=new Float32Array(m));for(let E=0,y=p;E!==_;++E,y+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}const Li=4,uh=[.125,.215,.35,.446,.526,.582],qi=20,Z_=256,cs=new yf,hh=new Xe;let Zo=null,Jo=0,Qo=0,jo=!1;const J_=new B;class dh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=J_}=s;Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Zo,Jo,Qo),this._renderer.xr.enabled=jo,e.scissorTest=!1,Cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===er||e.mapping===Gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:di,format:Bn,colorSpace:Na,depthBuffer:!1},r=fh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fh(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Q_(s)),this._blurMaterial=ex(s,e,t),this._ggxMaterial=j_(s,e,t)}return r}_compileMaterial(e){const t=new zt(new wn,e);this._renderer.compile(t,cs)}_sceneToCubeUV(e,t,n,r,s){const l=new bn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(hh),d.toneMapping=Jn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new zt(new mi,new hi({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,f=_.material;let m=!1;const S=e.background;S?S.isColor&&(f.color.copy(S),e.background=null,m=!0):(f.color.copy(hh),m=!0);for(let E=0;E<6;E++){const y=E%3;y===0?(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[E],s.y,s.z)):y===1?(l.up.set(0,0,c[E]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[E],s.z)):(l.up.set(0,c[E],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[E]));const R=this._cubeSize;Cr(r,y*R,E>2?R:0,R,R),d.setRenderTarget(r),m&&d.render(_,l),d.render(e,l)}d.toneMapping=p,d.autoClear=u,e.background=S}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===er||e.mapping===Gr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;Cr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,cs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=0+c*1.25,p=d*u,{_lodMax:g}=this,_=this._sizeLods[n],f=3*_*(n>g-Li?n-g+Li:0),m=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,Cr(s,f,m,3*_,2*_),r.setRenderTarget(s),r.render(o,cs),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-n,Cr(e,f,m,3*_,2*_),r.setRenderTarget(e),r.render(o,cs)}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&rt("blur direction must be either latitudinal or longitudinal!");const h=3,d=this._lodMeshes[r];d.material=c;const u=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*qi-1),_=s/g,f=isFinite(s)?1+Math.floor(h*_):qi;f>qi&&Oe(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${qi}`);const m=[];let S=0;for(let P=0;P<qi;++P){const v=P/_,M=Math.exp(-v*v/2);m.push(M),P===0?S+=M:P<f&&(S+=2*M)}for(let P=0;P<m.length;P++)m[P]=m[P]/S;u.envMap.value=e.texture,u.samples.value=f,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:E}=this;u.dTheta.value=g,u.mipInt.value=E-n;const y=this._sizeLods[r],R=3*y*(r>E-Li?r-E+Li:0),T=4*(this._cubeSize-y);Cr(t,R,T,3*y,2*y),l.setRenderTarget(t),l.render(d,cs)}}function Q_(i){const e=[],t=[],n=[];let r=i;const s=i-Li+1+uh.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let l=1/o;a>i-Li?l=uh[a-i+Li-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,f=2,m=1,S=new Float32Array(_*g*p),E=new Float32Array(f*g*p),y=new Float32Array(m*g*p);for(let T=0;T<p;T++){const P=T%3*2/3-1,v=T>2?0:-1,M=[P,v,0,P+2/3,v,0,P+2/3,v+1,0,P,v,0,P+2/3,v+1,0,P,v+1,0];S.set(M,_*g*T),E.set(u,f*g*T);const U=[T,T,T,T,T,T];y.set(U,m*g*T)}const R=new wn;R.setAttribute("position",new Bt(S,_)),R.setAttribute("uv",new Bt(E,f)),R.setAttribute("faceIndex",new Bt(y,m)),n.push(new zt(R,null)),r>Li&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function fh(i,e,t){const n=new Qn(i,e,t);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function j_(i,e,t){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Z_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:lo(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function ex(i,e,t){const n=new Float32Array(qi),r=new B(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:lo(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function ph(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lo(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function mh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function lo(){return`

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
	`}class Mf extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new _f(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mi(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ci});s.uniforms.tEquirect.value=t;const a=new zt(r,s),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=rn),new ag(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}function tx(i){let e=new WeakMap,t=new WeakMap,n=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===yo||p===So)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const _=new Mf(g.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){const p=u.mapping,g=p===yo||p===So,_=p===er||p===Gr;if(g||_){let f=t.get(u);const m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new dh(i)),f=g?n.fromEquirectangular(u,f):n.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{const S=u.image;return g&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new dh(i)),f=g?n.fromEquirectangular(u):n.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",h),f.texture):null}}}return u}function o(u,p){return p===yo?u.mapping=er:p===So&&(u.mapping=Gr),u}function l(u){let p=0;const g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function c(u){const p=u.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function nx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Fr("WebGLRenderer: "+n+" extension not supported."),r}}}function ix(i,e,t,n){const r={},s=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete r[u.id];const p=s.get(u);p&&(e.remove(p),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return r[u.id]===!0||(u.addEventListener("dispose",a),r[u.id]=!0,t.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)e.update(u[p],i.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,g=d.attributes.position;let _=0;if(g===void 0)return;if(p!==null){const S=p.array;_=p.version;for(let E=0,y=S.length;E<y;E+=3){const R=S[E+0],T=S[E+1],P=S[E+2];u.push(R,T,T,P,P,R)}}else{const S=g.array;_=g.version;for(let E=0,y=S.length/3-1;E<y;E+=3){const R=E+0,T=E+1,P=E+2;u.push(R,T,T,P,P,R)}}const f=new(g.count>=65535?uf:cf)(u,1);f.version=_;const m=s.get(d);m&&e.remove(m),s.set(d,f)}function h(d){const u=s.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function rx(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,s,d*a),t.update(u,n,1)}function c(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,s,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,d,0,p);let _=0;for(let f=0;f<p;f++)_+=u[f];t.update(_,n,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sx(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function ax(i,e,t){const n=new WeakMap,r=new Pt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let U=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",U)};var p=U;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),f===!0&&(y=3);let R=o.attributes.position.count*y,T=1;R>e.maxTextureSize&&(T=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const P=new Float32Array(R*T*4*d),v=new sf(P,R,T,d);v.type=On,v.needsUpdate=!0;const M=y*4;for(let A=0;A<d;A++){const D=m[A],J=S[A],te=E[A],G=R*T*4*A;for(let Z=0;Z<D.count;Z++){const H=Z*M;g===!0&&(r.fromBufferAttribute(D,Z),P[G+H+0]=r.x,P[G+H+1]=r.y,P[G+H+2]=r.z,P[G+H+3]=0),_===!0&&(r.fromBufferAttribute(J,Z),P[G+H+4]=r.x,P[G+H+5]=r.y,P[G+H+6]=r.z,P[G+H+7]=0),f===!0&&(r.fromBufferAttribute(te,Z),P[G+H+8]=r.x,P[G+H+9]=r.y,P[G+H+10]=r.z,P[G+H+11]=te.itemSize===4?r.w:1)}}u={count:d,texture:v,size:new $e(R,T)},n.set(o,u),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function ox(i,e,t,n,r){let s=new WeakMap;function a(c){const h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const lx={[Vd]:"LINEAR_TONE_MAPPING",[Wd]:"REINHARD_TONE_MAPPING",[Xd]:"CINEON_TONE_MAPPING",[Kd]:"ACES_FILMIC_TONE_MAPPING",[Yd]:"AGX_TONE_MAPPING",[$d]:"NEUTRAL_TONE_MAPPING",[qd]:"CUSTOM_TONE_MAPPING"};function cx(i,e,t,n,r,s){const a=new Qn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,depthTexture:r?new Vr(e,t):void 0}),o=new Qn(e,t,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new wn;l.setAttribute("position",new Cn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Cn([0,2,0,0,2,0],2));const c=new ig({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new zt(l,c),d=new yf(-1,1,1,-1,0,1);let u=null,p=null,g=!1,_,f=null,m=[],S=!1;this.setSize=function(E,y){a.setSize(E,y),o.setSize(E,y);for(let R=0;R<m.length;R++){const T=m[R];T.setSize&&T.setSize(E,y)}},this.setEffects=function(E){m=E,S=m.length>0&&m[0].isRenderPass===!0;const y=a.width,R=a.height;for(let T=0;T<m.length;T++){const P=m[T];P.setSize&&P.setSize(y,R)}},this.begin=function(E,y){if(g||E.toneMapping===Jn&&m.length===0)return!1;if(f=y,y!==null){const R=y.width,T=y.height;(a.width!==R||a.height!==T)&&this.setSize(R,T)}return S===!1&&E.setRenderTarget(a),_=E.toneMapping,E.toneMapping=Jn,!0},this.hasRenderPass=function(){return S},this.end=function(E,y){E.toneMapping=_,g=!0;let R=a,T=o;for(let P=0;P<m.length;P++){const v=m[P];if(v.enabled!==!1&&(v.render(E,T,R,y),v.needsSwap!==!1)){const M=R;R=T,T=M}}if(u!==E.outputColorSpace||p!==E.toneMapping){u=E.outputColorSpace,p=E.toneMapping,c.defines={},et.getTransfer(u)===ct&&(c.defines.SRGB_TRANSFER="");const P=lx[p];P&&(c.defines[P]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(f),E.render(h,d),f=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose()}}const Ef=new an,yc=new Vr(1,1),Tf=new sf,Af=new Cm,Rf=new _f,gh=[],_h=[],xh=new Float32Array(16),vh=new Float32Array(9),bh=new Float32Array(4);function Qr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=gh[r];if(s===void 0&&(s=new Float32Array(r),gh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function co(i,e){let t=_h[e];t===void 0&&(t=new Int32Array(e),_h[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ux(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function hx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function dx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function px(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;bh.set(n),i.uniformMatrix2fv(this.addr,!1,bh),Ht(t,n)}}function mx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;vh.set(n),i.uniformMatrix3fv(this.addr,!1,vh),Ht(t,n)}}function gx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;xh.set(n),i.uniformMatrix4fv(this.addr,!1,xh),Ht(t,n)}}function _x(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function vx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function bx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function yx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Sx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function wx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Ex(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(yc.compareFunction=t.isReversedDepthBuffer()?Kc:Xc,s=yc):s=Ef,t.setTexture2D(e||s,r)}function Tx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Af,r)}function Ax(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Rf,r)}function Rx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Tf,r)}function Cx(i){switch(i){case 5126:return ux;case 35664:return hx;case 35665:return dx;case 35666:return fx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return _x;case 35667:case 35671:return xx;case 35668:case 35672:return vx;case 35669:case 35673:return bx;case 5125:return yx;case 36294:return Sx;case 36295:return wx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Tx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}function Lx(i,e){i.uniform1fv(this.addr,e)}function Px(i,e){const t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ix(i,e){const t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Dx(i,e){const t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Nx(i,e){const t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kx(i,e){const t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ux(i,e){const t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fx(i,e){i.uniform1iv(this.addr,e)}function Ox(i,e){i.uniform2iv(this.addr,e)}function Bx(i,e){i.uniform3iv(this.addr,e)}function zx(i,e){i.uniform4iv(this.addr,e)}function Gx(i,e){i.uniform1uiv(this.addr,e)}function Hx(i,e){i.uniform2uiv(this.addr,e)}function Vx(i,e){i.uniform3uiv(this.addr,e)}function Wx(i,e){i.uniform4uiv(this.addr,e)}function Xx(i,e,t){const n=this.cache,r=e.length,s=co(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=yc:a=Ef;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Kx(i,e,t){const n=this.cache,r=e.length,s=co(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Af,s[a])}function qx(i,e,t){const n=this.cache,r=e.length,s=co(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Rf,s[a])}function Yx(i,e,t){const n=this.cache,r=e.length,s=co(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Ht(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Tf,s[a])}function $x(i){switch(i){case 5126:return Lx;case 35664:return Px;case 35665:return Ix;case 35666:return Dx;case 35674:return Nx;case 35675:return kx;case 35676:return Ux;case 5124:case 35670:return Fx;case 35667:case 35671:return Ox;case 35668:case 35672:return Bx;case 35669:case 35673:return zx;case 5125:return Gx;case 36294:return Hx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return qx;case 36289:case 36303:case 36311:case 36292:return Yx}}class Zx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cx(t.type)}}class Jx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$x(t.type)}}class Qx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const el=/(\w+)(\])?(\[|\.)?/g;function yh(i,e){i.seq.push(e),i.map[e.id]=e}function jx(i,e,t){const n=i.name,r=n.length;for(el.lastIndex=0;;){const s=el.exec(n),a=el.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){yh(t,c===void 0?new Zx(o,i,e):new Jx(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Qx(o),yh(t,d)),t=d}}}class Ca{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);jx(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function Sh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ev=37297;let tv=0;function nv(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const wh=new He;function iv(i){et._getMatrix(wh,et.workingColorSpace,i);const e=`mat3( ${wh.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case ka:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+nv(i.getShaderSource(e),o)}else return s}function rv(i,e){const t=iv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const sv={[Vd]:"Linear",[Wd]:"Reinhard",[Xd]:"Cineon",[Kd]:"ACESFilmic",[Yd]:"AgX",[$d]:"Neutral",[qd]:"Custom"};function av(i,e){const t=sv[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fa=new B;function ov(){et.getLuminanceCoefficients(fa);const i=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bs).join(`
`)}function cv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function uv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function bs(i){return i!==""}function Eh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Th(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(hv,fv)}const dv=new Map;function fv(i,e){let t=Ke[e];if(t===void 0){const n=dv.get(e);if(n!==void 0)t=Ke[n],Oe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Sc(t)}const pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(i){return i.replace(pv,mv)}function mv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const gv={[wa]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function _v(i){return gv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xv={[er]:"ENVMAP_TYPE_CUBE",[Gr]:"ENVMAP_TYPE_CUBE",[oo]:"ENVMAP_TYPE_CUBE_UV"};function vv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":xv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const bv={[Gr]:"ENVMAP_MODE_REFRACTION"};function yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sv={[Hd]:"ENVMAP_BLENDING_MULTIPLY",[om]:"ENVMAP_BLENDING_MIX",[lm]:"ENVMAP_BLENDING_ADD"};function wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sv[i.combine]||"ENVMAP_BLENDING_NONE"}function Mv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Ev(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=_v(t),c=vv(t),h=yv(t),d=wv(t),u=Mv(t),p=lv(t),g=cv(s),_=r.createProgram();let f,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(bs).join(`
`),m.length>0&&(m+=`
`)):(f=[Rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),m=[Rh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Jn?av("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,rv("linearToOutputTexel",t.outputColorSpace),ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),a=Sc(a),a=Eh(a,t),a=Th(a,t),o=Sc(o),o=Eh(o,t),o=Th(o,t),a=Ah(a),o=Ah(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=S+f+a,y=S+m+o,R=Sh(r,r.VERTEX_SHADER,E),T=Sh(r,r.FRAGMENT_SHADER,y);r.attachShader(_,R),r.attachShader(_,T),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function P(A){if(i.debug.checkShaderErrors){const D=r.getProgramInfoLog(_)||"",J=r.getShaderInfoLog(R)||"",te=r.getShaderInfoLog(T)||"",G=D.trim(),Z=J.trim(),H=te.trim();let ie=!0,j=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,R,T);else{const ge=Mh(r,R,"vertex"),xe=Mh(r,T,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+G+`
`+ge+`
`+xe)}else G!==""?Oe("WebGLProgram: Program Info Log:",G):(Z===""||H==="")&&(j=!1);j&&(A.diagnostics={runnable:ie,programLog:G,vertexShader:{log:Z,prefix:f},fragmentShader:{log:H,prefix:m}})}r.deleteShader(R),r.deleteShader(T),v=new Ca(r,_),M=uv(r,_)}let v;this.getUniforms=function(){return v===void 0&&P(this),v};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(_,ev)),U},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=T,this}let Tv=0;class Av{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Rv(e),t.set(e,n)),n}}class Rv{constructor(e){this.id=Tv++,this.code=e,this.usedTimes=0}}function Cv(i){return i===tr||i===Ia||i===Da}function Lv(i,e,t,n,r,s){const a=new af,o=new Av,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer;let u=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,M,U,A,D,J){const te=A.fog,G=D.geometry,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ie=e.get(v.envMap||Z,H),j=ie&&ie.mapping===oo?ie.image.height:null,ge=p[v.type];v.precision!==null&&(u=n.getMaxPrecision(v.precision),u!==v.precision&&Oe("WebGLProgram.getParameters:",v.precision,"not supported, using",u,"instead."));const xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Me=xe!==void 0?xe.length:0;let je=0;G.morphAttributes.position!==void 0&&(je=1),G.morphAttributes.normal!==void 0&&(je=2),G.morphAttributes.color!==void 0&&(je=3);let ut,Ze,ee,ue;if(ge){const Ce=Yn[ge];ut=Ce.vertexShader,Ze=Ce.fragmentShader}else{ut=v.vertexShader,Ze=v.fragmentShader;const Ce=o.getVertexShaderStage(v),Rt=o.getFragmentShaderStage(v);o.update(v,Ce,Rt),ee=Ce.id,ue=Rt.id}const ae=i.getRenderTarget(),Fe=i.state.buffers.depth.getReversed(),ze=D.isInstancedMesh===!0,Ie=D.isBatchedMesh===!0,wt=!!v.map,Ge=!!v.matcap,Je=!!ie,it=!!v.aoMap,Qe=!!v.lightMap,Mt=!!v.bumpMap&&v.wireframe===!1,It=!!v.normalMap,Dt=!!v.displacementMap,Et=!!v.emissiveMap,xt=!!v.metalnessMap,Tt=!!v.roughnessMap,k=v.anisotropy>0,Vt=v.clearcoat>0,ot=v.dispersion>0,w=v.iridescence>0,x=v.sheen>0,z=v.transmission>0,V=k&&!!v.anisotropyMap,Q=Vt&&!!v.clearcoatMap,he=Vt&&!!v.clearcoatNormalMap,me=Vt&&!!v.clearcoatRoughnessMap,I=w&&!!v.iridescenceMap,q=w&&!!v.iridescenceThicknessMap,oe=x&&!!v.sheenColorMap,we=x&&!!v.sheenRoughnessMap,ce=!!v.specularMap,fe=!!v.specularColorMap,De=!!v.specularIntensityMap,Ue=z&&!!v.transmissionMap,Be=z&&!!v.thicknessMap,N=!!v.gradientMap,pe=!!v.alphaMap,ne=v.alphaTest>0,_e=!!v.alphaHash,Se=!!v.extensions;let se=Jn;v.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(se=i.toneMapping);const Pe={shaderID:ge,shaderType:v.type,shaderName:v.name,vertexShader:ut,fragmentShader:Ze,defines:v.defines,customVertexShaderID:ee,customFragmentShaderID:ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:u,batching:Ie,batchingColor:Ie&&D._colorsTexture!==null,instancing:ze,instancingColor:ze&&D.instanceColor!==null,instancingMorph:ze&&D.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:wt,matcap:Ge,envMap:Je,envMapMode:Je&&ie.mapping,envMapCubeUVHeight:j,aoMap:it,lightMap:Qe,bumpMap:Mt,normalMap:It,displacementMap:Dt,emissiveMap:Et,normalMapObjectSpace:It&&v.normalMapType===hm,normalMapTangentSpace:It&&v.normalMapType===Iu,packedNormalMap:It&&v.normalMapType===Iu&&Cv(v.normalMap.format),metalnessMap:xt,roughnessMap:Tt,anisotropy:k,anisotropyMap:V,clearcoat:Vt,clearcoatMap:Q,clearcoatNormalMap:he,clearcoatRoughnessMap:me,dispersion:ot,iridescence:w,iridescenceMap:I,iridescenceThicknessMap:q,sheen:x,sheenColorMap:oe,sheenRoughnessMap:we,specularMap:ce,specularColorMap:fe,specularIntensityMap:De,transmission:z,transmissionMap:Ue,thicknessMap:Be,gradientMap:N,opaque:v.transparent===!1&&v.blending===Ur&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:ne,alphaHash:_e,combine:v.combine,mapUv:wt&&g(v.map.channel),aoMapUv:it&&g(v.aoMap.channel),lightMapUv:Qe&&g(v.lightMap.channel),bumpMapUv:Mt&&g(v.bumpMap.channel),normalMapUv:It&&g(v.normalMap.channel),displacementMapUv:Dt&&g(v.displacementMap.channel),emissiveMapUv:Et&&g(v.emissiveMap.channel),metalnessMapUv:xt&&g(v.metalnessMap.channel),roughnessMapUv:Tt&&g(v.roughnessMap.channel),anisotropyMapUv:V&&g(v.anisotropyMap.channel),clearcoatMapUv:Q&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:I&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:q&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:we&&g(v.sheenRoughnessMap.channel),specularMapUv:ce&&g(v.specularMap.channel),specularColorMapUv:fe&&g(v.specularColorMap.channel),specularIntensityMapUv:De&&g(v.specularIntensityMap.channel),transmissionMapUv:Ue&&g(v.transmissionMap.channel),thicknessMapUv:Be&&g(v.thicknessMap.channel),alphaMapUv:pe&&g(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(It||k),vertexNormals:!!G.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(wt||pe),fog:!!te,useFog:v.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||G.attributes.normal===void 0&&It===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Fe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:je,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:J.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:wt&&v.map.isVideoTexture===!0&&et.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:Et&&v.emissiveMap.isVideoTexture===!0&&et.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function f(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const U in v.defines)M.push(U),M.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(m(M,v),S(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function S(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function E(v){const M=p[v.type];let U;if(M){const A=Yn[M];U=eg.clone(A.uniforms)}else U=v.uniforms;return U}function y(v,M){let U=h.get(M);return U!==void 0?++U.usedTimes:(U=new Ev(i,M,v,r),c.push(U),h.set(M,U)),U}function R(v){if(--v.usedTimes===0){const M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function P(){o.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:E,acquireProgram:y,releaseProgram:R,releaseShaderCache:T,programs:c,dispose:P}}function Pv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,_,f,m){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:f,group:m},i[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=g,S.materialVariant=a(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=f,S.group=m),e++,S}function l(u,p,g,_,f,m){const S=o(u,p,g,_,f,m);g.transmission>0?n.push(S):g.transparent===!0?r.push(S):t.push(S)}function c(u,p,g,_,f,m){const S=o(u,p,g,_,f,m);g.transmission>0?n.unshift(S):g.transparent===!0?r.unshift(S):t.unshift(S)}function h(u,p,g){t.length>1&&t.sort(u||Iv),n.length>1&&n.sort(p||Ch),r.length>1&&r.sort(p||Ch),g&&(t.reverse(),n.reverse(),r.reverse())}function d(){for(let u=e,p=i.length;u<p;u++){const g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function Dv(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new Lh,i.set(n,[a])):r>=s.length?(a=new Lh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Xe};break;case"SpotLight":t={position:new B,direction:new B,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function kv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Uv=0;function Fv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ov(i){const e=new Nv,t=kv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const r=new B,s=new St,a=new St;function o(c){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,_=0,f=0,m=0,S=0,E=0,y=0,R=0,T=0,P=0;c.sort(Fv);for(let M=0,U=c.length;M<U;M++){const A=c[M],D=A.color,J=A.intensity,te=A.distance;let G=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===tr?G=A.shadow.map.texture:G=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=D.r*J,d+=D.g*J,u+=D.b*J;else if(A.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(A.sh.coefficients[Z],J);P++}else if(A.isDirectionalLight){const Z=e.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const H=A.shadow,ie=t.get(A);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=A.shadow.matrix,S++}n.directional[p]=Z,p++}else if(A.isSpotLight){const Z=e.get(A);Z.position.setFromMatrixPosition(A.matrixWorld),Z.color.copy(D).multiplyScalar(J),Z.distance=te,Z.coneCos=Math.cos(A.angle),Z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Z.decay=A.decay,n.spot[_]=Z;const H=A.shadow;if(A.map&&(n.spotLightMap[R]=A.map,R++,H.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[_]=H.matrix,A.castShadow){const ie=t.get(A);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,n.spotShadow[_]=ie,n.spotShadowMap[_]=G,y++}_++}else if(A.isRectAreaLight){const Z=e.get(A);Z.color.copy(D).multiplyScalar(J),Z.halfWidth.set(A.width*.5,0,0),Z.halfHeight.set(0,A.height*.5,0),n.rectArea[f]=Z,f++}else if(A.isPointLight){const Z=e.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),Z.distance=A.distance,Z.decay=A.decay,A.castShadow){const H=A.shadow,ie=t.get(A);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,ie.shadowCameraNear=H.camera.near,ie.shadowCameraFar=H.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=A.shadow.matrix,E++}n.point[g]=Z,g++}else if(A.isHemisphereLight){const Z=e.get(A);Z.skyColor.copy(A.color).multiplyScalar(J),Z.groundColor.copy(A.groundColor).multiplyScalar(J),n.hemi[m]=Z,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const v=n.hash;(v.directionalLength!==p||v.pointLength!==g||v.spotLength!==_||v.rectAreaLength!==f||v.hemiLength!==m||v.numDirectionalShadows!==S||v.numPointShadows!==E||v.numSpotShadows!==y||v.numSpotMaps!==R||v.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=y+R-T,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,v.directionalLength=p,v.pointLength=g,v.spotLength=_,v.rectAreaLength=f,v.hemiLength=m,v.numDirectionalShadows=S,v.numPointShadows=E,v.numSpotShadows=y,v.numSpotMaps=R,v.numLightProbes=P,n.version=Uv++)}function l(c,h){let d=0,u=0,p=0,g=0,_=0;const f=h.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const E=c[m];if(E.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),d++}else if(E.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),p++}else if(E.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(f),a.identity(),s.copy(E.matrixWorld),s.premultiply(f),a.extractRotation(s),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(f),u++}else if(E.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:n}}function Ph(i){const e=new Ov(i),t=[],n=[],r=[];function s(u){d.camera=u,t.length=0,n.length=0,r.length=0}function a(u){t.push(u)}function o(u){n.push(u)}function l(u){r.push(u)}function c(){e.setup(t)}function h(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Bv(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Ph(i),e.set(r,[o])):s>=a.length?(o=new Ph(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`,Hv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Vv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ih=new St,us=new B,tl=new B;function Wv(i,e,t){let n=new mf;const r=new $e,s=new $e,a=new Pt,o=new rg,l=new sg,c={},h=t.maxTextureSize,d={[Di]:fn,[fn]:Di,[An]:An},u=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:zv,fragmentShader:Gv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new wn;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new zt(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let m=this.type;this.render=function(T,P,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;this.type===Hp&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=wa);const M=i.getRenderTarget(),U=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ci),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const J=m!==this.type;J&&P.traverse(function(te){te.material&&(Array.isArray(te.material)?te.material.forEach(G=>G.needsUpdate=!0):te.material.needsUpdate=!0)});for(let te=0,G=T.length;te<G;te++){const Z=T[te],H=Z.shadow;if(H===void 0){Oe("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const ie=H.getFrameExtents();r.multiply(ie),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ie.x),r.x=s.x*ie.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ie.y),r.y=s.y*ie.y,H.mapSize.y=s.y));const j=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=j,H.map===null||J===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===xs){if(Z.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Qn(r.x,r.y,{format:tr,type:di,minFilter:rn,magFilter:rn,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new Vr(r.x,r.y,On),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=fi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=gt,H.map.depthTexture.magFilter=gt}else Z.isPointLight?(H.map=new Mf(r.x),H.map.depthTexture=new Jm(r.x,ei)):(H.map=new Qn(r.x,r.y),H.map.depthTexture=new Vr(r.x,r.y,ei)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=fi,this.type===wa?(H.map.depthTexture.compareFunction=j?Kc:Xc,H.map.depthTexture.minFilter=rn,H.map.depthTexture.magFilter=rn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=gt,H.map.depthTexture.magFilter=gt);H.camera.updateProjectionMatrix()}const ge=H.map.isWebGLCubeRenderTarget?6:1;for(let xe=0;xe<ge;xe++){if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(H.map),i.clear());const Me=H.getViewport(xe);a.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),D.viewport(a)}if(Z.isPointLight){const Me=H.camera,je=H.matrix,ut=Z.distance||Me.far;ut!==Me.far&&(Me.far=ut,Me.updateProjectionMatrix()),us.setFromMatrixPosition(Z.matrixWorld),Me.position.copy(us),tl.copy(Me.position),tl.add(Hv[xe]),Me.up.copy(Vv[xe]),Me.lookAt(tl),Me.updateMatrixWorld(),je.makeTranslation(-us.x,-us.y,-us.z),Ih.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Ih,Me.coordinateSystem,Me.reversedDepth)}else H.updateMatrices(Z);n=H.getFrustum(),y(P,v,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===xs&&S(H,v),H.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(M,U,A)};function S(T,P){const v=e.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qn(r.x,r.y,{format:tr,type:di})),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(P,null,v,u,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(P,null,v,p,_,null)}function E(T,P,v,M){let U=null;const A=v.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)U=A;else if(U=v.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const D=U.uuid,J=P.uuid;let te=c[D];te===void 0&&(te={},c[D]=te);let G=te[J];G===void 0&&(G=U.clone(),te[J]=G,P.addEventListener("dispose",R)),U=G}if(U.visible=P.visible,U.wireframe=P.wireframe,M===xs?U.side=P.shadowSide!==null?P.shadowSide:P.side:U.side=P.shadowSide!==null?P.shadowSide:d[P.side],U.alphaMap=P.alphaMap,U.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,U.map=P.map,U.clipShadows=P.clipShadows,U.clippingPlanes=P.clippingPlanes,U.clipIntersection=P.clipIntersection,U.displacementMap=P.displacementMap,U.displacementScale=P.displacementScale,U.displacementBias=P.displacementBias,U.wireframeLinewidth=P.wireframeLinewidth,U.linewidth=P.linewidth,v.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const D=i.properties.get(U);D.light=v}return U}function y(T,P,v,M,U){if(T.visible===!1)return;if(T.layers.test(P.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===xs)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,T.matrixWorld);const J=e.update(T),te=T.material;if(Array.isArray(te)){const G=J.groups;for(let Z=0,H=G.length;Z<H;Z++){const ie=G[Z],j=te[ie.materialIndex];if(j&&j.visible){const ge=E(T,j,M,U);T.onBeforeShadow(i,T,P,v,J,ge,ie),i.renderBufferDirect(v,null,J,ge,T,ie),T.onAfterShadow(i,T,P,v,J,ge,ie)}}}else if(te.visible){const G=E(T,te,M,U);T.onBeforeShadow(i,T,P,v,J,G,null),i.renderBufferDirect(v,null,J,G,T,null),T.onAfterShadow(i,T,P,v,J,G,null)}}const D=T.children;for(let J=0,te=D.length;J<te;J++)y(D[J],P,v,M,U)}function R(T){T.target.removeEventListener("dispose",R);for(const v in c){const M=c[v],U=T.target.uuid;U in M&&(M[U].dispose(),delete M[U])}}}function Xv(i,e){function t(){let N=!1;const pe=new Pt;let ne=null;const _e=new Pt(0,0,0,0);return{setMask:function(Se){ne!==Se&&!N&&(i.colorMask(Se,Se,Se,Se),ne=Se)},setLocked:function(Se){N=Se},setClear:function(Se,se,Pe,Ce,Rt){Rt===!0&&(Se*=Ce,se*=Ce,Pe*=Ce),pe.set(Se,se,Pe,Ce),_e.equals(pe)===!1&&(i.clearColor(Se,se,Pe,Ce),_e.copy(pe))},reset:function(){N=!1,ne=null,_e.set(-1,0,0,0)}}}function n(){let N=!1,pe=!1,ne=null,_e=null,Se=null;return{setReversed:function(se){if(pe!==se){const Pe=e.get("EXT_clip_control");se?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),pe=se;const Ce=Se;Se=null,this.setClear(Ce)}},getReversed:function(){return pe},setTest:function(se){se?ae(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(se){ne!==se&&!N&&(i.depthMask(se),ne=se)},setFunc:function(se){if(pe&&(se=Sm[se]),_e!==se){switch(se){case kl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Fl:i.depthFunc(i.LESS);break;case zr:i.depthFunc(i.LEQUAL);break;case Ol:i.depthFunc(i.EQUAL);break;case Bl:i.depthFunc(i.GEQUAL);break;case zl:i.depthFunc(i.GREATER);break;case Gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=se}},setLocked:function(se){N=se},setClear:function(se){Se!==se&&(Se=se,pe&&(se=1-se),i.clearDepth(se))},reset:function(){N=!1,ne=null,_e=null,Se=null,pe=!1}}}function r(){let N=!1,pe=null,ne=null,_e=null,Se=null,se=null,Pe=null,Ce=null,Rt=null;return{setTest:function(vt){N||(vt?ae(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(vt){pe!==vt&&!N&&(i.stencilMask(vt),pe=vt)},setFunc:function(vt,zn,Gn){(ne!==vt||_e!==zn||Se!==Gn)&&(i.stencilFunc(vt,zn,Gn),ne=vt,_e=zn,Se=Gn)},setOp:function(vt,zn,Gn){(se!==vt||Pe!==zn||Ce!==Gn)&&(i.stencilOp(vt,zn,Gn),se=vt,Pe=zn,Ce=Gn)},setLocked:function(vt){N=vt},setClear:function(vt){Rt!==vt&&(i.clearStencil(vt),Rt=vt)},reset:function(){N=!1,pe=null,ne=null,_e=null,Se=null,se=null,Pe=null,Ce=null,Rt=null}}}const s=new t,a=new n,o=new r,l=new WeakMap,c=new WeakMap;let h={},d={},u={},p=new WeakMap,g=[],_=null,f=!1,m=null,S=null,E=null,y=null,R=null,T=null,P=null,v=new Xe(0,0,0),M=0,U=!1,A=null,D=null,J=null,te=null,G=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ie=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=ie>=1):j.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=ie>=2);let ge=null,xe={};const Me=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),ut=new Pt().fromArray(Me),Ze=new Pt().fromArray(je);function ee(N,pe,ne,_e){const Se=new Uint8Array(4),se=i.createTexture();i.bindTexture(N,se),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ne;Pe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(pe+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return se}const ue={};ue[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(zr),Mt(!1),It(Ru),ae(i.CULL_FACE),it(ci);function ae(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Fe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ze(N,pe){return u[N]!==pe?(i.bindFramebuffer(N,pe),u[N]=pe,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pe),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ie(N,pe){let ne=g,_e=!1;if(N){ne=p.get(pe),ne===void 0&&(ne=[],p.set(pe,ne));const Se=N.textures;if(ne.length!==Se.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Pe=Se.length;se<Pe;se++)ne[se]=i.COLOR_ATTACHMENT0+se;ne.length=Se.length,_e=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ne)}function wt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}const Ge={[Ki]:i.FUNC_ADD,[Wp]:i.FUNC_SUBTRACT,[Xp]:i.FUNC_REVERSE_SUBTRACT};Ge[Kp]=i.MIN,Ge[qp]=i.MAX;const Je={[Yp]:i.ZERO,[$p]:i.ONE,[Zp]:i.SRC_COLOR,[Dl]:i.SRC_ALPHA,[nm]:i.SRC_ALPHA_SATURATE,[em]:i.DST_COLOR,[Qp]:i.DST_ALPHA,[Jp]:i.ONE_MINUS_SRC_COLOR,[Nl]:i.ONE_MINUS_SRC_ALPHA,[tm]:i.ONE_MINUS_DST_COLOR,[jp]:i.ONE_MINUS_DST_ALPHA,[im]:i.CONSTANT_COLOR,[rm]:i.ONE_MINUS_CONSTANT_COLOR,[sm]:i.CONSTANT_ALPHA,[am]:i.ONE_MINUS_CONSTANT_ALPHA};function it(N,pe,ne,_e,Se,se,Pe,Ce,Rt,vt){if(N===ci){f===!0&&(Fe(i.BLEND),f=!1);return}if(f===!1&&(ae(i.BLEND),f=!0),N!==Vp){if(N!==m||vt!==U){if((S!==Ki||R!==Ki)&&(i.blendEquation(i.FUNC_ADD),S=Ki,R=Ki),vt)switch(N){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFunc(i.ONE,i.ONE);break;case Lu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lu:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",N);break}E=null,y=null,T=null,P=null,v.set(0,0,0),M=0,m=N,U=vt}return}Se=Se||pe,se=se||ne,Pe=Pe||_e,(pe!==S||Se!==R)&&(i.blendEquationSeparate(Ge[pe],Ge[Se]),S=pe,R=Se),(ne!==E||_e!==y||se!==T||Pe!==P)&&(i.blendFuncSeparate(Je[ne],Je[_e],Je[se],Je[Pe]),E=ne,y=_e,T=se,P=Pe),(Ce.equals(v)===!1||Rt!==M)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Rt),v.copy(Ce),M=Rt),m=N,U=!1}function Qe(N,pe){N.side===An?Fe(i.CULL_FACE):ae(i.CULL_FACE);let ne=N.side===fn;pe&&(ne=!ne),Mt(ne),N.blending===Ur&&N.transparent===!1?it(ci):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const _e=N.stencilWrite;o.setTest(_e),_e&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Et(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(N){A!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),A=N)}function It(N){N!==zp?(ae(i.CULL_FACE),N!==D&&(N===Ru?i.cullFace(i.BACK):N===Gp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),D=N}function Dt(N){N!==J&&(H&&i.lineWidth(N),J=N)}function Et(N,pe,ne){N?(ae(i.POLYGON_OFFSET_FILL),(te!==pe||G!==ne)&&(te=pe,G=ne,a.getReversed()&&(pe=-pe),i.polygonOffset(pe,ne))):Fe(i.POLYGON_OFFSET_FILL)}function xt(N){N?ae(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function Tt(N){N===void 0&&(N=i.TEXTURE0+Z-1),ge!==N&&(i.activeTexture(N),ge=N)}function k(N,pe,ne){ne===void 0&&(ge===null?ne=i.TEXTURE0+Z-1:ne=ge);let _e=xe[ne];_e===void 0&&(_e={type:void 0,texture:void 0},xe[ne]=_e),(_e.type!==N||_e.texture!==pe)&&(ge!==ne&&(i.activeTexture(ne),ge=ne),i.bindTexture(N,pe||ue[N]),_e.type=N,_e.texture=pe)}function Vt(){const N=xe[ge];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function w(){try{i.compressedTexImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function x(){try{i.texSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function z(){try{i.texSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function he(){try{i.texStorage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function me(){try{i.texStorage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function I(){try{i.texImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function q(){try{i.texImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function oe(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function we(N,pe){d[N]!==pe&&(i.pixelStorei(N,pe),d[N]=pe)}function ce(N){ut.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ut.copy(N))}function fe(N){Ze.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ze.copy(N))}function De(N,pe){let ne=c.get(pe);ne===void 0&&(ne=new WeakMap,c.set(pe,ne));let _e=ne.get(N);_e===void 0&&(_e=i.getUniformBlockIndex(pe,N.name),ne.set(N,_e))}function Ue(N,pe){const _e=c.get(pe).get(N);l.get(pe)!==_e&&(i.uniformBlockBinding(pe,_e,N.__bindingPointIndex),l.set(pe,_e))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ge=null,xe={},u={},p=new WeakMap,g=[],_=null,f=!1,m=null,S=null,E=null,y=null,R=null,T=null,P=null,v=new Xe(0,0,0),M=0,U=!1,A=null,D=null,J=null,te=null,G=null,ut.set(0,0,i.canvas.width,i.canvas.height),Ze.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:Fe,bindFramebuffer:ze,drawBuffers:Ie,useProgram:wt,setBlending:it,setMaterial:Qe,setFlipSided:Mt,setCullFace:It,setLineWidth:Dt,setPolygonOffset:Et,setScissorTest:xt,activeTexture:Tt,bindTexture:k,unbindTexture:Vt,compressedTexImage2D:ot,compressedTexImage3D:w,texImage2D:I,texImage3D:q,pixelStorei:we,getParameter:oe,updateUBOMapping:De,uniformBlockBinding:Ue,texStorage2D:he,texStorage3D:me,texSubImage2D:x,texSubImage3D:z,compressedTexSubImage2D:V,compressedTexSubImage3D:Q,scissor:ce,viewport:fe,reset:Be}}function Kv(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,h=new WeakMap,d=new Set;let u;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,x){return g?new OffscreenCanvas(w,x):Fa("canvas")}function f(w,x,z){let V=1;const Q=ot(w);if((Q.width>z||Q.height>z)&&(V=z/Math.max(Q.width,Q.height)),V<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const he=Math.floor(V*Q.width),me=Math.floor(V*Q.height);u===void 0&&(u=_(he,me));const I=x?_(he,me):u;return I.width=he,I.height=me,I.getContext("2d").drawImage(w,0,0,he,me),Oe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+he+"x"+me+")."),I}else return"data"in w&&Oe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function m(w){return w.generateMipmaps}function S(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,x,z,V,Q,he=!1){if(w!==null){if(i[w]!==void 0)return i[w];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let me;V&&(me=e.get("EXT_texture_norm16"),me||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=x;if(x===i.RED&&(z===i.FLOAT&&(I=i.R32F),z===i.HALF_FLOAT&&(I=i.R16F),z===i.UNSIGNED_BYTE&&(I=i.R8),z===i.UNSIGNED_SHORT&&me&&(I=me.R16_EXT),z===i.SHORT&&me&&(I=me.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(I=i.R8UI),z===i.UNSIGNED_SHORT&&(I=i.R16UI),z===i.UNSIGNED_INT&&(I=i.R32UI),z===i.BYTE&&(I=i.R8I),z===i.SHORT&&(I=i.R16I),z===i.INT&&(I=i.R32I)),x===i.RG&&(z===i.FLOAT&&(I=i.RG32F),z===i.HALF_FLOAT&&(I=i.RG16F),z===i.UNSIGNED_BYTE&&(I=i.RG8),z===i.UNSIGNED_SHORT&&me&&(I=me.RG16_EXT),z===i.SHORT&&me&&(I=me.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(I=i.RG8UI),z===i.UNSIGNED_SHORT&&(I=i.RG16UI),z===i.UNSIGNED_INT&&(I=i.RG32UI),z===i.BYTE&&(I=i.RG8I),z===i.SHORT&&(I=i.RG16I),z===i.INT&&(I=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(I=i.RGB8UI),z===i.UNSIGNED_SHORT&&(I=i.RGB16UI),z===i.UNSIGNED_INT&&(I=i.RGB32UI),z===i.BYTE&&(I=i.RGB8I),z===i.SHORT&&(I=i.RGB16I),z===i.INT&&(I=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),z===i.UNSIGNED_INT&&(I=i.RGBA32UI),z===i.BYTE&&(I=i.RGBA8I),z===i.SHORT&&(I=i.RGBA16I),z===i.INT&&(I=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&me&&(I=me.RGB16_EXT),z===i.SHORT&&me&&(I=me.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),x===i.RGBA){const q=he?ka:et.getTransfer(Q);z===i.FLOAT&&(I=i.RGBA32F),z===i.HALF_FLOAT&&(I=i.RGBA16F),z===i.UNSIGNED_BYTE&&(I=q===ct?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&me&&(I=me.RGBA16_EXT),z===i.SHORT&&me&&(I=me.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return(I===i.R16F||I===i.R32F||I===i.RG16F||I===i.RG32F||I===i.RGBA16F||I===i.RGBA32F)&&e.get("EXT_color_buffer_float"),I}function R(w,x){let z;return w?x===null||x===ei||x===Ts?z=i.DEPTH24_STENCIL8:x===On?z=i.DEPTH32F_STENCIL8:x===Es&&(z=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ei||x===Ts?z=i.DEPTH_COMPONENT24:x===On?z=i.DEPTH_COMPONENT32F:x===Es&&(z=i.DEPTH_COMPONENT16),z}function T(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==gt&&w.minFilter!==rn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function P(w){const x=w.target;x.removeEventListener("dispose",P),M(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&d.delete(x)}function v(w){const x=w.target;x.removeEventListener("dispose",v),A(x)}function M(w){const x=n.get(w);if(x.__webglInit===void 0)return;const z=w.source,V=p.get(z);if(V){const Q=V[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&U(w),Object.keys(V).length===0&&p.delete(z)}n.remove(w)}function U(w){const x=n.get(w);i.deleteTexture(x.__webglTexture);const z=w.source,V=p.get(z);delete V[x.__cacheKey],a.memory.textures--}function A(w){const x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(x.__webglFramebuffer[V]))for(let Q=0;Q<x.__webglFramebuffer[V].length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[V][Q]);else i.deleteFramebuffer(x.__webglFramebuffer[V]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[V])}else{if(Array.isArray(x.__webglFramebuffer))for(let V=0;V<x.__webglFramebuffer.length;V++)i.deleteFramebuffer(x.__webglFramebuffer[V]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let V=0;V<x.__webglColorRenderbuffer.length;V++)x.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[V]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=w.textures;for(let V=0,Q=z.length;V<Q;V++){const he=n.get(z[V]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(z[V])}n.remove(w)}let D=0;function J(){D=0}function te(){return D}function G(w){D=w}function Z(){const w=D;return w>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),D+=1,w}function H(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function ie(w,x){const z=n.get(w);if(w.isVideoTexture&&k(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){const V=w.image;if(V===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(z,w,x);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function j(w,x){const z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Fe(z,w,x);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function ge(w,x){const z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Fe(z,w,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function xe(w,x){const z=n.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&z.__version!==w.version){ze(z,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}const Me={[Ms]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[Hl]:i.MIRRORED_REPEAT},je={[gt]:i.NEAREST,[cm]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[wo]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},ut={[dm]:i.NEVER,[_m]:i.ALWAYS,[fm]:i.LESS,[Xc]:i.LEQUAL,[pm]:i.EQUAL,[Kc]:i.GEQUAL,[mm]:i.GREATER,[gm]:i.NOTEQUAL};function Ze(w,x){if(x.type===On&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===rn||x.magFilter===wo||x.magFilter===Fs||x.magFilter===$i||x.minFilter===rn||x.minFilter===wo||x.minFilter===Fs||x.minFilter===$i)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Me[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Me[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Me[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,je[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,je[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ut[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===gt||x.minFilter!==Fs&&x.minFilter!==$i||x.type===On&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(w,x){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",P));const V=x.source;let Q=p.get(V);Q===void 0&&(Q={},p.set(V,Q));const he=H(x);if(he!==w.__cacheKey){Q[he]===void 0&&(Q[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[he].usedTimes++;const me=Q[w.__cacheKey];me!==void 0&&(Q[w.__cacheKey].usedTimes--,me.usedTimes===0&&U(x)),w.__cacheKey=he,w.__webglTexture=Q[he].texture}return z}function ue(w,x,z){return Math.floor(Math.floor(w/z)/x)}function ae(w,x,z,V){const he=w.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,V,x.data);else{he.sort((we,ce)=>we.start-ce.start);let me=0;for(let we=1;we<he.length;we++){const ce=he[me],fe=he[we],De=ce.start+ce.count,Ue=ue(fe.start,x.width,4),Be=ue(ce.start,x.width,4);fe.start<=De+1&&Ue===Be&&ue(fe.start+fe.count-1,x.width,4)===Ue?ce.count=Math.max(ce.count,fe.start+fe.count-ce.start):(++me,he[me]=fe)}he.length=me+1;const I=t.getParameter(i.UNPACK_ROW_LENGTH),q=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let we=0,ce=he.length;we<ce;we++){const fe=he[we],De=Math.floor(fe.start/4),Ue=Math.ceil(fe.count/4),Be=De%x.width,N=Math.floor(De/x.width),pe=Ue,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Be,N,pe,ne,z,V,x.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,I),t.pixelStorei(i.UNPACK_SKIP_PIXELS,q),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Fe(w,x,z){let V=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(V=i.TEXTURE_3D);const Q=ee(w,x),he=x.source;t.bindTexture(V,w.__webglTexture,i.TEXTURE0+z);const me=n.get(he);if(he.version!==me.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const ne=et.getPrimaries(et.workingColorSpace),_e=x.colorSpace===Ci?null:et.getPrimaries(x.colorSpace),Se=x.colorSpace===Ci||ne===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let q=f(x.image,!1,r.maxTextureSize);q=Vt(x,q);const oe=s.convert(x.format,x.colorSpace),we=s.convert(x.type);let ce=y(x.internalFormat,oe,we,x.normalized,x.colorSpace,x.isVideoTexture);Ze(V,x);let fe;const De=x.mipmaps,Ue=x.isVideoTexture!==!0,Be=me.__version===void 0||Q===!0,N=he.dataReady,pe=T(x,q);if(x.isDepthTexture)ce=R(x.format===Zi,x.type),Be&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,ce,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,ce,q.width,q.height,0,oe,we,null));else if(x.isDataTexture)if(De.length>0){Ue&&Be&&t.texStorage2D(i.TEXTURE_2D,pe,ce,De[0].width,De[0].height);for(let ne=0,_e=De.length;ne<_e;ne++)fe=De[ne],Ue?N&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,oe,we,fe.data):t.texImage2D(i.TEXTURE_2D,ne,ce,fe.width,fe.height,0,oe,we,fe.data);x.generateMipmaps=!1}else Ue?(Be&&t.texStorage2D(i.TEXTURE_2D,pe,ce,q.width,q.height),N&&ae(x,q,oe,we)):t.texImage2D(i.TEXTURE_2D,0,ce,q.width,q.height,0,oe,we,q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ue&&Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ce,De[0].width,De[0].height,q.depth);for(let ne=0,_e=De.length;ne<_e;ne++)if(fe=De[ne],x.format!==Bn)if(oe!==null)if(Ue){if(N)if(x.layerUpdates.size>0){const Se=ch(fe.width,fe.height,x.format,x.type);for(const se of x.layerUpdates){const Pe=fe.data.subarray(se*Se/fe.data.BYTES_PER_ELEMENT,(se+1)*Se/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,se,fe.width,fe.height,1,oe,Pe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,q.depth,oe,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,ce,fe.width,fe.height,q.depth,0,fe.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,q.depth,oe,we,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,ce,fe.width,fe.height,q.depth,0,oe,we,fe.data)}else{Ue&&Be&&t.texStorage2D(i.TEXTURE_2D,pe,ce,De[0].width,De[0].height);for(let ne=0,_e=De.length;ne<_e;ne++)fe=De[ne],x.format!==Bn?oe!==null?Ue?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,oe,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,ce,fe.width,fe.height,0,fe.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?N&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,oe,we,fe.data):t.texImage2D(i.TEXTURE_2D,ne,ce,fe.width,fe.height,0,oe,we,fe.data)}else if(x.isDataArrayTexture)if(Ue){if(Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ce,q.width,q.height,q.depth),N)if(x.layerUpdates.size>0){const ne=ch(q.width,q.height,x.format,x.type);for(const _e of x.layerUpdates){const Se=q.data.subarray(_e*ne/q.data.BYTES_PER_ELEMENT,(_e+1)*ne/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,q.width,q.height,1,oe,we,Se)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,oe,we,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,q.width,q.height,q.depth,0,oe,we,q.data);else if(x.isData3DTexture)Ue?(Be&&t.texStorage3D(i.TEXTURE_3D,pe,ce,q.width,q.height,q.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,oe,we,q.data)):t.texImage3D(i.TEXTURE_3D,0,ce,q.width,q.height,q.depth,0,oe,we,q.data);else if(x.isFramebufferTexture){if(Be)if(Ue)t.texStorage2D(i.TEXTURE_2D,pe,ce,q.width,q.height);else{let ne=q.width,_e=q.height;for(let Se=0;Se<pe;Se++)t.texImage2D(i.TEXTURE_2D,Se,ce,ne,_e,0,oe,we,null),ne>>=1,_e>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),q.parentNode!==ne){ne.appendChild(q),d.add(x),ne.onpaint=_e=>{const Se=_e.changedElements;for(const se of d)Se.includes(se.image)&&(se.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,q);else{const Se=i.RGBA,se=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Se,se,Pe,q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(Ue&&Be){const ne=ot(De[0]);t.texStorage2D(i.TEXTURE_2D,pe,ce,ne.width,ne.height)}for(let ne=0,_e=De.length;ne<_e;ne++)fe=De[ne],Ue?N&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,we,fe):t.texImage2D(i.TEXTURE_2D,ne,ce,oe,we,fe);x.generateMipmaps=!1}else if(Ue){if(Be){const ne=ot(q);t.texStorage2D(i.TEXTURE_2D,pe,ce,ne.width,ne.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,we,q)}else t.texImage2D(i.TEXTURE_2D,0,ce,oe,we,q);m(x)&&S(V),me.__version=he.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ze(w,x,z){if(x.image.length!==6)return;const V=ee(w,x),Q=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);const he=n.get(Q);if(Q.version!==he.__version||V===!0){t.activeTexture(i.TEXTURE0+z);const me=et.getPrimaries(et.workingColorSpace),I=x.colorSpace===Ci?null:et.getPrimaries(x.colorSpace),q=x.colorSpace===Ci||me===I?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const oe=x.isCompressedTexture||x.image[0].isCompressedTexture,we=x.image[0]&&x.image[0].isDataTexture,ce=[];for(let se=0;se<6;se++)!oe&&!we?ce[se]=f(x.image[se],!0,r.maxCubemapSize):ce[se]=we?x.image[se].image:x.image[se],ce[se]=Vt(x,ce[se]);const fe=ce[0],De=s.convert(x.format,x.colorSpace),Ue=s.convert(x.type),Be=y(x.internalFormat,De,Ue,x.normalized,x.colorSpace),N=x.isVideoTexture!==!0,pe=he.__version===void 0||V===!0,ne=Q.dataReady;let _e=T(x,fe);Ze(i.TEXTURE_CUBE_MAP,x);let Se;if(oe){N&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Be,fe.width,fe.height);for(let se=0;se<6;se++){Se=ce[se].mipmaps;for(let Pe=0;Pe<Se.length;Pe++){const Ce=Se[Pe];x.format!==Bn?De!==null?N?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,0,0,Ce.width,Ce.height,De,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,Be,Ce.width,Ce.height,0,Ce.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,0,0,Ce.width,Ce.height,De,Ue,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe,Be,Ce.width,Ce.height,0,De,Ue,Ce.data)}}}else{if(Se=x.mipmaps,N&&pe){Se.length>0&&_e++;const se=ot(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Be,se.width,se.height)}for(let se=0;se<6;se++)if(we){N?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,ce[se].width,ce[se].height,De,Ue,ce[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Be,ce[se].width,ce[se].height,0,De,Ue,ce[se].data);for(let Pe=0;Pe<Se.length;Pe++){const Rt=Se[Pe].image[se].image;N?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,0,0,Rt.width,Rt.height,De,Ue,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,Be,Rt.width,Rt.height,0,De,Ue,Rt.data)}}else{N?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,De,Ue,ce[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Be,De,Ue,ce[se]);for(let Pe=0;Pe<Se.length;Pe++){const Ce=Se[Pe];N?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,0,0,De,Ue,Ce.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Pe+1,Be,De,Ue,Ce.image[se])}}}m(x)&&S(i.TEXTURE_CUBE_MAP),he.__version=Q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Ie(w,x,z,V,Q,he){const me=s.convert(z.format,z.colorSpace),I=s.convert(z.type),q=y(z.internalFormat,me,I,z.normalized,z.colorSpace),oe=n.get(x),we=n.get(z);if(we.__renderTarget=x,!oe.__hasExternalTextures){const ce=Math.max(1,x.width>>he),fe=Math.max(1,x.height>>he);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,he,q,ce,fe,x.depth,0,me,I,null):t.texImage2D(Q,he,q,ce,fe,0,me,I,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Tt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,Q,we.__webglTexture,0,xt(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,Q,we.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(w,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){const V=x.depthTexture,Q=V&&V.isDepthTexture?V.type:null,he=R(x.stencilBuffer,Q),me=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(x),he,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(x),he,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,he,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,w)}else{const V=x.textures;for(let Q=0;Q<V.length;Q++){const he=V[Q],me=s.convert(he.format,he.colorSpace),I=s.convert(he.type),q=y(he.internalFormat,me,I,he.normalized,he.colorSpace);Tt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(x),q,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(x),q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(w,x,z){const V=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(x.depthTexture);if(Q.__renderTarget=x,(!Q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),V){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,x.depthTexture.addEventListener("dispose",P)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,x.depthTexture);const oe=s.convert(x.depthTexture.format),we=s.convert(x.depthTexture.type);let ce;x.depthTexture.format===fi?ce=i.DEPTH_COMPONENT24:x.depthTexture.format===Zi&&(ce=i.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ce,x.width,x.height,0,oe,we,null)}}else ie(x.depthTexture,0);const he=Q.__webglTexture,me=xt(x),I=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,q=x.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===fi)Tt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,I,he,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,q,I,he,0);else if(x.depthTexture.format===Zi)Tt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,I,he,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,q,I,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(w){const x=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const V=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),V){const Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,V.removeEventListener("dispose",Q)};V.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=V}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let V=0;V<6;V++)Ge(x.__webglFramebuffer[V],w,V);else{const V=w.texture.mipmaps;V&&V.length>0?Ge(x.__webglFramebuffer[0],w,0):Ge(x.__webglFramebuffer,w,0)}else if(z){x.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[V]),x.__webglDepthbuffer[V]===void 0)x.__webglDepthbuffer[V]=i.createRenderbuffer(),wt(x.__webglDepthbuffer[V],w,!1);else{const Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,he)}}else{const V=w.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),wt(x.__webglDepthbuffer,w,!1);else{const Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,he)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(w,x,z){const V=n.get(w);x!==void 0&&Ie(V.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Je(w)}function Qe(w){const x=w.texture,z=n.get(w),V=n.get(x);w.addEventListener("dispose",v);const Q=w.textures,he=w.isWebGLCubeRenderTarget===!0,me=Q.length>1;if(me||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=x.version,a.memory.textures++),he){z.__webglFramebuffer=[];for(let I=0;I<6;I++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[I]=[];for(let q=0;q<x.mipmaps.length;q++)z.__webglFramebuffer[I][q]=i.createFramebuffer()}else z.__webglFramebuffer[I]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let I=0;I<x.mipmaps.length;I++)z.__webglFramebuffer[I]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(me)for(let I=0,q=Q.length;I<q;I++){const oe=n.get(Q[I]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Tt(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let I=0;I<Q.length;I++){const q=Q[I];z.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[I]);const oe=s.convert(q.format,q.colorSpace),we=s.convert(q.type),ce=y(q.internalFormat,oe,we,q.normalized,q.colorSpace,w.isXRRenderTarget===!0),fe=xt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,z.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,x);for(let I=0;I<6;I++)if(x.mipmaps&&x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)Ie(z.__webglFramebuffer[I][q],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,q);else Ie(z.__webglFramebuffer[I],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(x)&&S(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let I=0,q=Q.length;I<q;I++){const oe=Q[I],we=n.get(oe);let ce=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ce=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,we.__webglTexture),Ze(ce,oe),Ie(z.__webglFramebuffer,w,oe,i.COLOR_ATTACHMENT0+I,ce,0),m(oe)&&S(ce)}t.unbindTexture()}else{let I=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(I=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,V.__webglTexture),Ze(I,x),x.mipmaps&&x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)Ie(z.__webglFramebuffer[q],w,x,i.COLOR_ATTACHMENT0,I,q);else Ie(z.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,I,0);m(x)&&S(I),t.unbindTexture()}w.depthBuffer&&Je(w)}function Mt(w){const x=w.textures;for(let z=0,V=x.length;z<V;z++){const Q=x[z];if(m(Q)){const he=E(w),me=n.get(Q).__webglTexture;t.bindTexture(he,me),S(he),t.unbindTexture()}}}const It=[],Dt=[];function Et(w){if(w.samples>0){if(Tt(w)===!1){const x=w.textures,z=w.width,V=w.height;let Q=i.COLOR_BUFFER_BIT;const he=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(w),I=x.length>1;if(I)for(let oe=0;oe<x.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);const q=w.texture.mipmaps;q&&q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let oe=0;oe<x.length;oe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[oe]);const we=n.get(x[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,z,V,0,0,z,V,Q,i.NEAREST),l===!0&&(It.length=0,Dt.length=0,It.push(i.COLOR_ATTACHMENT0+oe),w.depthBuffer&&w.resolveDepthBuffer===!1&&(It.push(he),Dt.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let oe=0;oe<x.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,me.__webglColorRenderbuffer[oe]);const we=n.get(x[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function xt(w){return Math.min(r.maxSamples,w.samples)}function Tt(w){const x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function k(w){const x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Vt(w,x){const z=w.colorSpace,V=w.format,Q=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Na&&z!==Ci&&(et.getTransfer(z)===ct?(V!==Bn||Q!==Rn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",z)),x}function ot(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=J,this.getTextureUnits=te,this.setTextureUnits=G,this.setTexture2D=ie,this.setTexture2DArray=j,this.setTexture3D=ge,this.setTextureCube=xe,this.rebindTextures=it,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Tt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function qv(i,e){function t(n,r=Ci){let s;const a=et.getTransfer(r);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Bc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ef)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jd)return i.BYTE;if(n===Qd)return i.SHORT;if(n===Es)return i.UNSIGNED_SHORT;if(n===Oc)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===tf)return i.ALPHA;if(n===nf)return i.RGB;if(n===Bn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Gc)return i.RED;if(n===Hc)return i.RED_INTEGER;if(n===tr)return i.RG;if(n===Vc)return i.RG_INTEGER;if(n===Wc)return i.RGBA_INTEGER;if(n===Ma||n===Ea||n===Ta||n===Aa)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Wl||n===Xl||n===Kl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Yl||n===$l||n===Zl||n===Jl||n===Ia||n===Ql)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ql||n===Yl)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$l)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zl)return s.COMPRESSED_R11_EAC;if(n===Jl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return s.COMPRESSED_RG11_EAC;if(n===Ql)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jl||n===ec||n===tc||n===nc||n===ic||n===rc||n===sc||n===ac||n===oc||n===lc||n===cc||n===uc||n===hc||n===dc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===jl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===fc)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===_c||n===Da||n===xc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===gc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===_c)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$v=`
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

}`;class Zv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new xf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pn({vertexShader:Yv,fragmentShader:$v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new or(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jv extends rr{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",f=new Zv,m={},S=t.getContextAttributes();let E=null,y=null;const R=[],T=[],P=new $e;let v=null;const M=new bn;M.viewport=new Pt;const U=new bn;U.viewport=new Pt;const A=[M,U],D=new og;let J=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ue=R[ee];return ue===void 0&&(ue=new Lo,R[ee]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ee){let ue=R[ee];return ue===void 0&&(ue=new Lo,R[ee]=ue),ue.getGripSpace()},this.getHand=function(ee){let ue=R[ee];return ue===void 0&&(ue=new Lo,R[ee]=ue),ue.getHandSpace()};function G(ee){const ue=T.indexOf(ee.inputSource);if(ue===-1)return;const ae=R[ue];ae!==void 0&&(ae.update(ee.inputSource,ee.frame,c||a),ae.dispatchEvent({type:ee.type,data:ee.inputSource}))}function Z(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",H);for(let ee=0;ee<R.length;ee++){const ue=T[ee];ue!==null&&(T[ee]=null,R[ee].disconnect(ue))}J=null,te=null,f.reset();for(const ee in m)delete m[ee];e.setRenderTarget(E),p=null,u=null,d=null,r=null,y=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",H),S.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Fe=null,ze=null;S.depth&&(ze=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=S.stencil?Zi:fi,Fe=S.stencil?Ts:ei);const Ie={colorFormat:t.RGBA8,depthFormat:ze,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Ie),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Qn(u.textureWidth,u.textureHeight,{format:Bn,type:Rn,depthTexture:new Vr(u.textureWidth,u.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const ae={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Qn(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ze.setContext(r),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function H(ee){for(let ue=0;ue<ee.removed.length;ue++){const ae=ee.removed[ue],Fe=T.indexOf(ae);Fe>=0&&(T[Fe]=null,R[Fe].disconnect(ae))}for(let ue=0;ue<ee.added.length;ue++){const ae=ee.added[ue];let Fe=T.indexOf(ae);if(Fe===-1){for(let Ie=0;Ie<R.length;Ie++)if(Ie>=T.length){T.push(ae),Fe=Ie;break}else if(T[Ie]===null){T[Ie]=ae,Fe=Ie;break}if(Fe===-1)break}const ze=R[Fe];ze&&ze.connect(ae)}}const ie=new B,j=new B;function ge(ee,ue,ae){ie.setFromMatrixPosition(ue.matrixWorld),j.setFromMatrixPosition(ae.matrixWorld);const Fe=ie.distanceTo(j),ze=ue.projectionMatrix.elements,Ie=ae.projectionMatrix.elements,wt=ze[14]/(ze[10]-1),Ge=ze[14]/(ze[10]+1),Je=(ze[9]+1)/ze[5],it=(ze[9]-1)/ze[5],Qe=(ze[8]-1)/ze[0],Mt=(Ie[8]+1)/Ie[0],It=wt*Qe,Dt=wt*Mt,Et=Fe/(-Qe+Mt),xt=Et*-Qe;if(ue.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(xt),ee.translateZ(Et),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ze[10]===-1)ee.projectionMatrix.copy(ue.projectionMatrix),ee.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const Tt=wt+Et,k=Ge+Et,Vt=It-xt,ot=Dt+(Fe-xt),w=Je*Ge/k*Tt,x=it*Ge/k*Tt;ee.projectionMatrix.makePerspective(Vt,ot,w,x,Tt,k),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function xe(ee,ue){ue===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ue.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ue=ee.near,ae=ee.far;f.texture!==null&&(f.depthNear>0&&(ue=f.depthNear),f.depthFar>0&&(ae=f.depthFar)),D.near=U.near=M.near=ue,D.far=U.far=M.far=ae,(J!==D.near||te!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),J=D.near,te=D.far),D.layers.mask=ee.layers.mask|6,M.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;const Fe=ee.parent,ze=D.cameras;xe(D,Fe);for(let Ie=0;Ie<ze.length;Ie++)xe(ze[Ie],Fe);ze.length===2?ge(D,M,U):D.projectionMatrix.copy(M.projectionMatrix),Me(ee,D,Fe)};function Me(ee,ue,ae){ae===null?ee.matrix.copy(ue.matrixWorld):(ee.matrix.copy(ae.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ue.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ue.projectionMatrix),ee.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=bc*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(ee){return m[ee]};let je=null;function ut(ee,ue){if(h=ue.getViewerPose(c||a),g=ue,h!==null){const ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Fe=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,Fe=!0);for(let Ge=0;Ge<ae.length;Ge++){const Je=ae[Ge];let it=null;if(p!==null)it=p.getViewport(Je);else{const Mt=d.getViewSubImage(u,Je);it=Mt.viewport,Ge===0&&(e.setRenderTargetTextures(y,Mt.colorTexture,Mt.depthStencilTexture),e.setRenderTarget(y))}let Qe=A[Ge];Qe===void 0&&(Qe=new bn,Qe.layers.enable(Ge),Qe.viewport=new Pt,A[Ge]=Qe),Qe.matrix.fromArray(Je.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(Je.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(it.x,it.y,it.width,it.height),Ge===0&&(D.matrix.copy(Qe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Fe===!0&&D.cameras.push(Qe)}const ze=r.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Ge=d.getDepthInformation(ae[0]);Ge&&Ge.isValid&&Ge.texture&&f.init(Ge,r.renderState)}if(ze&&ze.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ge=0;Ge<ae.length;Ge++){const Je=ae[Ge].camera;if(Je){let it=m[Je];it||(it=new xf,m[Je]=it);const Qe=d.getCameraImage(Je);it.sourceTexture=Qe}}}}for(let ae=0;ae<R.length;ae++){const Fe=T[ae],ze=R[ae];Fe!==null&&ze!==void 0&&ze.update(Fe,ue,c||a)}je&&je(ee,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}const Ze=new Sf;Ze.setAnimationLoop(ut),this.setAnimationLoop=function(ee){je=ee},this.dispose=function(){}}}const Qv=new St,Cf=new He;Cf.set(-1,0,0,0,1,0,0,0,1);function jv(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,vf(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function r(f,m,S,E,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(f,m):m.isMeshLambertMaterial?(s(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(f,m),d(f,m)):m.isMeshPhongMaterial?(s(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,y)):m.isMeshMatcapMaterial?(s(f,m),g(f,m)):m.isMeshDepthMaterial?s(f,m):m.isMeshDistanceMaterial?(s(f,m),_(f,m)):m.isMeshNormalMaterial?s(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,S,E):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===fn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===fn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const S=e.get(m),E=S.envMap,y=S.envMapRotation;E&&(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Cf),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,S,E){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*S,f.scale.value=E*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,S){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){const S=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function eb(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,R){const T=R.program;n.uniformBlockBinding(y,T)}function c(y,R){let T=r[y.id];T===void 0&&(f(y),T=h(y),r[y.id]=T,y.addEventListener("dispose",S));const P=R.program;n.updateUBOMapping(y,P);const v=e.render.frame;s[y.id]!==v&&(u(y),s[y.id]=v)}function h(y){const R=d();y.__bindingPointIndex=R;const T=i.createBuffer(),P=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,P,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,T),T}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const R=r[y.id],T=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let v=0,M=T.length;v<M;v++){const U=T[v];if(Array.isArray(U))for(let A=0,D=U.length;A<D;A++)p(U[A],v,A,P);else p(U,v,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,R,T,P){if(_(y,R,T,P)===!0){const v=y.__offset,M=y.value;if(Array.isArray(M)){let U=0;for(let A=0;A<M.length;A++){const D=M[A],J=m(D);g(D,y.__data,U),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(U+=J.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(M,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function g(y,R,T){typeof y=="number"||typeof y=="boolean"?R[0]=y:y.isMatrix3?(R[0]=y.elements[0],R[1]=y.elements[1],R[2]=y.elements[2],R[3]=0,R[4]=y.elements[3],R[5]=y.elements[4],R[6]=y.elements[5],R[7]=0,R[8]=y.elements[6],R[9]=y.elements[7],R[10]=y.elements[8],R[11]=0):ArrayBuffer.isView(y)?R.set(new y.constructor(y.buffer,y.byteOffset,R.length)):y.toArray(R,T)}function _(y,R,T,P){const v=y.value,M=R+"_"+T;if(P[M]===void 0)return typeof v=="number"||typeof v=="boolean"?P[M]=v:ArrayBuffer.isView(v)?P[M]=v.slice():P[M]=v.clone(),!0;{const U=P[M];if(typeof v=="number"||typeof v=="boolean"){if(U!==v)return P[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(U.equals(v)===!1)return U.copy(v),!0}}return!1}function f(y){const R=y.uniforms;let T=0;const P=16;for(let M=0,U=R.length;M<U;M++){const A=Array.isArray(R[M])?R[M]:[R[M]];for(let D=0,J=A.length;D<J;D++){const te=A[D],G=Array.isArray(te.value)?te.value:[te.value];for(let Z=0,H=G.length;Z<H;Z++){const ie=G[Z],j=m(ie),ge=T%P,xe=ge%j.boundary,Me=ge+xe;T+=xe,Me!==0&&P-Me<j.storage&&(T+=P-Me),te.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=T,T+=j.storage}}}const v=T%P;return v>0&&(T+=P-v),y.__size=T,y.__cache={},this}function m(y){const R={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(R.boundary=4,R.storage=4):y.isVector2?(R.boundary=8,R.storage=8):y.isVector3||y.isColor?(R.boundary=16,R.storage=12):y.isVector4?(R.boundary=16,R.storage=16):y.isMatrix3?(R.boundary=48,R.storage=48):y.isMatrix4?(R.boundary=64,R.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(R.boundary=16,R.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),R}function S(y){const R=y.target;R.removeEventListener("dispose",S);const T=a.indexOf(R.__bindingPointIndex);a.splice(T,1),i.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function E(){for(const y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:c,dispose:E}}const tb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wn=null;function nb(){return Wn===null&&(Wn=new pf(tb,16,16,tr,di),Wn.name="DFG_LUT",Wn.minFilter=rn,Wn.magFilter=rn,Wn.wrapS=Fn,Wn.wrapT=Fn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}class ib{constructor(e={}){const{canvas:t=bm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=p,f=new Set([Wc,Vc,Hc]),m=new Set([Rn,ei,Es,Ts,Bc,zc]),S=new Uint32Array(4),E=new Int32Array(4),y=new B;let R=null,T=null;const P=[],v=[];let M=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let A=!1,D=null,J=null,te=null,G=null;this._outputColorSpace=Zt;let Z=0,H=0,ie=null,j=-1,ge=null;const xe=new Pt,Me=new Pt;let je=null;const ut=new Xe(0);let Ze=0,ee=t.width,ue=t.height,ae=1,Fe=null,ze=null;const Ie=new Pt(0,0,ee,ue),wt=new Pt(0,0,ee,ue);let Ge=!1;const Je=new mf;let it=!1,Qe=!1;const Mt=new St,It=new B,Dt=new Pt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function Tt(){return ie===null?ae:1}let k=n;function Vt(b,F){return t.getContext(b,F)}try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Fc}`),t.addEventListener("webglcontextlost",Rt,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",zn,!1),k===null){const F="webgl2";if(k=Vt(F,b),k===null)throw Vt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(b){throw rt("WebGLRenderer: "+b.message),b}let ot,w,x,z,V,Q,he,me,I,q,oe,we,ce,fe,De,Ue,Be,N,pe,ne,_e,Se,se;function Pe(){ot=new nx(k),ot.init(),_e=new qv(k,ot),w=new Y_(k,ot,e,_e),x=new Xv(k,ot),w.reversedDepthBuffer&&u&&x.buffers.depth.setReversed(!0),J=k.createFramebuffer(),te=k.createFramebuffer(),G=k.createFramebuffer(),z=new sx(k),V=new Pv,Q=new Kv(k,ot,x,V,w,_e,z),he=new tx(U),me=new cg(k),Se=new K_(k,me),I=new ix(k,me,z,Se),q=new ox(k,I,me,Se,z),N=new ax(k,w,Q),De=new $_(V),oe=new Lv(U,he,ot,w,Se,De),we=new jv(U,V),ce=new Dv,fe=new Bv(ot),Be=new X_(U,he,x,q,g,l),Ue=new Wv(U,q,w),se=new eb(k,z,w,x),pe=new q_(k,ot,z),ne=new rx(k,ot,z),z.programs=oe.programs,U.capabilities=w,U.extensions=ot,U.properties=V,U.renderLists=ce,U.shadowMap=Ue,U.state=x,U.info=z}Pe(),_!==Rn&&(M=new cx(_,t.width,t.height,o,r,s));const Ce=new Jv(U,k);this.xr=Ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const b=ot.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ot.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(b){b!==void 0&&(ae=b,this.setSize(ee,ue,!1))},this.getSize=function(b){return b.set(ee,ue)},this.setSize=function(b,F,Y=!0){if(Ce.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=b,ue=F,t.width=Math.floor(b*ae),t.height=Math.floor(F*ae),Y===!0&&(t.style.width=b+"px",t.style.height=F+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(ee*ae,ue*ae).floor()},this.setDrawingBufferSize=function(b,F,Y){ee=b,ue=F,ae=Y,t.width=Math.floor(b*Y),t.height=Math.floor(F*Y),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(_===Rn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(xe)},this.getViewport=function(b){return b.copy(Ie)},this.setViewport=function(b,F,Y,W){b.isVector4?Ie.set(b.x,b.y,b.z,b.w):Ie.set(b,F,Y,W),x.viewport(xe.copy(Ie).multiplyScalar(ae).round())},this.getScissor=function(b){return b.copy(wt)},this.setScissor=function(b,F,Y,W){b.isVector4?wt.set(b.x,b.y,b.z,b.w):wt.set(b,F,Y,W),x.scissor(Me.copy(wt).multiplyScalar(ae).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(b){x.setScissorTest(Ge=b)},this.setOpaqueSort=function(b){Fe=b},this.setTransparentSort=function(b){ze=b},this.getClearColor=function(b){return b.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Y=!0){let W=0;if(b){let X=!1;if(ie!==null){const ye=ie.texture.format;X=f.has(ye)}if(X){const ye=ie.texture.type,Ae=m.has(ye),be=Be.getClearColor(),Le=Be.getClearAlpha(),Ne=be.r,Ve=be.g,qe=be.b;Ae?(S[0]=Ne,S[1]=Ve,S[2]=qe,S[3]=Le,k.clearBufferuiv(k.COLOR,0,S)):(E[0]=Ne,E[1]=Ve,E[2]=qe,E[3]=Le,k.clearBufferiv(k.COLOR,0,E))}else W|=k.COLOR_BUFFER_BIT}F&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Rt,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",zn,!1),Be.dispose(),ce.dispose(),fe.dispose(),V.dispose(),he.dispose(),q.dispose(),Se.dispose(),se.dispose(),oe.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",bu),Ce.removeEventListener("sessionend",yu),Ui.stop()};function Rt(b){b.preventDefault(),Oa("WebGLRenderer: Context Lost."),A=!0}function vt(){Oa("WebGLRenderer: Context Restored."),A=!1;const b=z.autoReset,F=Ue.enabled,Y=Ue.autoUpdate,W=Ue.needsUpdate,X=Ue.type;Pe(),z.autoReset=b,Ue.enabled=F,Ue.autoUpdate=Y,Ue.needsUpdate=W,Ue.type=X}function zn(b){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Gn(b){const F=b.target;F.removeEventListener("dispose",Gn),Pp(F)}function Pp(b){Ip(b),V.remove(b)}function Ip(b){const F=V.get(b).programs;F!==void 0&&(F.forEach(function(Y){oe.releaseProgram(Y)}),b.isShaderMaterial&&oe.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,Y,W,X,ye){F===null&&(F=Et);const Ae=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=kp(b,F,Y,W,X);x.setMaterial(W,Ae);let Le=Y.index,Ne=1;if(W.wireframe===!0){if(Le=I.getWireframeAttribute(Y),Le===void 0)return;Ne=2}const Ve=Y.drawRange,qe=Y.attributes.position;let ke=Ve.start*Ne,ht=(Ve.start+Ve.count)*Ne;ye!==null&&(ke=Math.max(ke,ye.start*Ne),ht=Math.min(ht,(ye.start+ye.count)*Ne)),Le!==null?(ke=Math.max(ke,0),ht=Math.min(ht,Le.count)):qe!=null&&(ke=Math.max(ke,0),ht=Math.min(ht,qe.count));const Nt=ht-ke;if(Nt<0||Nt===1/0)return;Se.setup(X,W,be,Y,Le);let Ct,pt=pe;if(Le!==null&&(Ct=me.get(Le),pt=ne,pt.setIndex(Ct)),X.isMesh)W.wireframe===!0?(x.setLineWidth(W.wireframeLinewidth*Tt()),pt.setMode(k.LINES)):pt.setMode(k.TRIANGLES);else if(X.isLine){let jt=W.linewidth;jt===void 0&&(jt=1),x.setLineWidth(jt*Tt()),X.isLineSegments?pt.setMode(k.LINES):X.isLineLoop?pt.setMode(k.LINE_LOOP):pt.setMode(k.LINE_STRIP)}else X.isPoints?pt.setMode(k.POINTS):X.isSprite&&pt.setMode(k.TRIANGLES);if(X.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))pt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const jt=X._multiDrawStarts,Te=X._multiDrawCounts,gn=X._multiDrawCount,st=Le?me.get(Le).bytesPerElement:1,Mn=V.get(W).currentProgram.getUniforms();for(let Hn=0;Hn<gn;Hn++)Mn.setValue(k,"_gl_DrawID",Hn),pt.render(jt[Hn]/st,Te[Hn])}else if(X.isInstancedMesh)pt.renderInstances(ke,Nt,X.count);else if(Y.isInstancedBufferGeometry){const jt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Te=Math.min(Y.instanceCount,jt);pt.renderInstances(ke,Nt,Te)}else pt.render(ke,Nt)};function vu(b,F,Y){b.transparent===!0&&b.side===An&&b.forceSinglePass===!1?(b.side=fn,b.needsUpdate=!0,Us(b,F,Y),b.side=Di,b.needsUpdate=!0,Us(b,F,Y),b.side=An):Us(b,F,Y)}this.compile=function(b,F,Y=null){Y===null&&(Y=b),T=fe.get(Y),T.init(F),v.push(T),Y.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),b!==Y&&b.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights();const W=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ye=X.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){const be=ye[Ae];vu(be,Y,X),W.add(be)}else vu(ye,Y,X),W.add(ye)}),T=v.pop(),W},this.compileAsync=function(b,F,Y=null){const W=this.compile(b,F,Y);return new Promise(X=>{function ye(){if(W.forEach(function(Ae){V.get(Ae).currentProgram.isReady()&&W.delete(Ae)}),W.size===0){X(b);return}setTimeout(ye,10)}ot.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let vo=null;function Dp(b){vo&&vo(b)}function bu(){Ui.stop()}function yu(){Ui.start()}const Ui=new Sf;Ui.setAnimationLoop(Dp),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(b){vo=b,Ce.setAnimationLoop(b),b===null?Ui.stop():Ui.start()},Ce.addEventListener("sessionstart",bu),Ce.addEventListener("sessionend",yu),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;D!==null&&D.renderStart(b,F);const Y=Ce.enabled===!0&&Ce.isPresenting===!0,W=M!==null&&(ie===null||Y)&&M.begin(U,ie);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(F),F=Ce.getCamera()),b.isScene===!0&&b.onBeforeRender(U,b,F,ie),T=fe.get(b,v.length),T.init(F),T.state.textureUnits=Q.getTextureUnits(),v.push(T),Mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Je.setFromProjectionMatrix(Mt,Zn,F.reversedDepth),Qe=this.localClippingEnabled,it=De.init(this.clippingPlanes,Qe),R=ce.get(b,P.length),R.init(),P.push(R),Ce.enabled===!0&&Ce.isPresenting===!0){const Ae=U.xr.getDepthSensingMesh();Ae!==null&&bo(Ae,F,-1/0,U.sortObjects)}bo(b,F,0,U.sortObjects),R.finish(),U.sortObjects===!0&&R.sort(Fe,ze,F.reversedDepth),xt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,xt&&Be.addToRenderList(R,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),it===!0&&De.beginShadows();const X=T.state.shadowsArray;if(Ue.render(X,b,F),it===!0&&De.endShadows(),(W&&M.hasRenderPass())===!1){const Ae=R.opaque,be=R.transmissive;if(T.setupLights(),F.isArrayCamera){const Le=F.cameras;if(be.length>0)for(let Ne=0,Ve=Le.length;Ne<Ve;Ne++){const qe=Le[Ne];wu(Ae,be,b,qe)}xt&&Be.render(b);for(let Ne=0,Ve=Le.length;Ne<Ve;Ne++){const qe=Le[Ne];Su(R,b,qe,qe.viewport)}}else be.length>0&&wu(Ae,be,b,F),xt&&Be.render(b),Su(R,b,F)}ie!==null&&H===0&&(Q.updateMultisampleRenderTarget(ie),Q.updateRenderTargetMipmap(ie)),W&&M.end(U),b.isScene===!0&&b.onAfterRender(U,b,F),Se.resetDefaultState(),j=-1,ge=null,v.pop(),v.length>0?(T=v[v.length-1],Q.setTextureUnits(T.state.textureUnits),it===!0&&De.setGlobalState(U.clippingPlanes,T.state.camera)):T=null,P.pop(),P.length>0?R=P[P.length-1]:R=null,D!==null&&D.renderEnd()};function bo(b,F,Y,W){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLightProbeGrid)T.pushLightProbeGrid(b);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Je.intersectsSprite(b)){W&&Dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Mt);const Ae=q.update(b),be=b.material;be.visible&&R.push(b,Ae,be,Y,Dt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Je.intersectsObject(b))){const Ae=q.update(b),be=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Dt.copy(b.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Dt.copy(Ae.boundingSphere.center)),Dt.applyMatrix4(b.matrixWorld).applyMatrix4(Mt)),Array.isArray(be)){const Le=Ae.groups;for(let Ne=0,Ve=Le.length;Ne<Ve;Ne++){const qe=Le[Ne],ke=be[qe.materialIndex];ke&&ke.visible&&R.push(b,Ae,ke,Y,Dt.z,qe)}}else be.visible&&R.push(b,Ae,be,Y,Dt.z,null)}}const ye=b.children;for(let Ae=0,be=ye.length;Ae<be;Ae++)bo(ye[Ae],F,Y,W)}function Su(b,F,Y,W){const{opaque:X,transmissive:ye,transparent:Ae}=b;T.setupLightsView(Y),it===!0&&De.setGlobalState(U.clippingPlanes,Y),W&&x.viewport(xe.copy(W)),X.length>0&&ks(X,F,Y),ye.length>0&&ks(ye,F,Y),Ae.length>0&&ks(Ae,F,Y),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function wu(b,F,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){const ke=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new Qn(1,1,{generateMipmaps:!0,type:ke?di:Rn,minFilter:$i,samples:Math.max(4,w.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace})}const ye=T.state.transmissionRenderTarget[W.id],Ae=W.viewport||xe;ye.setSize(Ae.z*U.transmissionResolutionScale,Ae.w*U.transmissionResolutionScale);const be=U.getRenderTarget(),Le=U.getActiveCubeFace(),Ne=U.getActiveMipmapLevel();U.setRenderTarget(ye),U.getClearColor(ut),Ze=U.getClearAlpha(),Ze<1&&U.setClearColor(16777215,.5),U.clear(),xt&&Be.render(Y);const Ve=U.toneMapping;U.toneMapping=Jn;const qe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),it===!0&&De.setGlobalState(U.clippingPlanes,W),ks(b,Y,W),Q.updateMultisampleRenderTarget(ye),Q.updateRenderTargetMipmap(ye),ot.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let ht=0,Nt=F.length;ht<Nt;ht++){const Ct=F[ht],{object:pt,geometry:jt,material:Te,group:gn}=Ct;if(Te.side===An&&pt.layers.test(W.layers)){const st=Te.side;Te.side=fn,Te.needsUpdate=!0,Mu(pt,Y,W,jt,Te,gn),Te.side=st,Te.needsUpdate=!0,ke=!0}}ke===!0&&(Q.updateMultisampleRenderTarget(ye),Q.updateRenderTargetMipmap(ye))}U.setRenderTarget(be,Le,Ne),U.setClearColor(ut,Ze),qe!==void 0&&(W.viewport=qe),U.toneMapping=Ve}function ks(b,F,Y){const W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ye=b.length;X<ye;X++){const Ae=b[X],{object:be,geometry:Le,group:Ne}=Ae;let Ve=Ae.material;Ve.allowOverride===!0&&W!==null&&(Ve=W),be.layers.test(Y.layers)&&Mu(be,F,Y,Le,Ve,Ne)}}function Mu(b,F,Y,W,X,ye){b.onBeforeRender(U,F,Y,W,X,ye),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(U,F,Y,W,b,ye),X.transparent===!0&&X.side===An&&X.forceSinglePass===!1?(X.side=fn,X.needsUpdate=!0,U.renderBufferDirect(Y,F,W,X,b,ye),X.side=Di,X.needsUpdate=!0,U.renderBufferDirect(Y,F,W,X,b,ye),X.side=An):U.renderBufferDirect(Y,F,W,X,b,ye),b.onAfterRender(U,F,Y,W,X,ye)}function Us(b,F,Y){F.isScene!==!0&&(F=Et);const W=V.get(b),X=T.state.lights,ye=T.state.shadowsArray,Ae=X.state.version,be=oe.getParameters(b,X.state,ye,F,Y,T.state.lightProbeGridArray),Le=oe.getProgramCacheKey(be);let Ne=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;const Ve=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=he.get(b.envMap||W.environment,Ve),W.envMapRotation=W.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ne===void 0&&(b.addEventListener("dispose",Gn),Ne=new Map,W.programs=Ne);let qe=Ne.get(Le);if(qe!==void 0){if(W.currentProgram===qe&&W.lightsStateVersion===Ae)return Tu(b,be),qe}else be.uniforms=oe.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,Y,be),b.onBeforeCompile(be,U),qe=oe.acquireProgram(be,Le),Ne.set(Le,qe),W.uniforms=be.uniforms;const ke=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=De.uniform),Tu(b,be),W.needsLights=Fp(b),W.lightsStateVersion=Ae,W.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=T.state.lightProbeGridArray.length>0,W.currentProgram=qe,W.uniformsList=null,qe}function Eu(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=Ca.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Tu(b,F){const Y=V.get(b);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Np(b,F){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;y.setFromMatrixPosition(F.matrixWorld);for(let Y=0,W=b.length;Y<W;Y++){const X=b[Y];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function kp(b,F,Y,W,X){F.isScene!==!0&&(F=Et),Q.resetTextureUnits();const ye=F.fog,Ae=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,be=ie===null?U.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:et.workingColorSpace,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ne=he.get(W.envMap||Ae,Le),Ve=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qe=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),ke=!!Y.morphAttributes.position,ht=!!Y.morphAttributes.normal,Nt=!!Y.morphAttributes.color;let Ct=Jn;W.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ct=U.toneMapping);const pt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,jt=pt!==void 0?pt.length:0,Te=V.get(W),gn=T.state.lights;if(it===!0&&(Qe===!0||b!==ge)){const bt=b===ge&&W.id===j;De.setState(W,b,bt)}let st=!1;W.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==gn.state.version||Te.outputColorSpace!==be||X.isBatchedMesh&&Te.batching===!1||!X.isBatchedMesh&&Te.batching===!0||X.isBatchedMesh&&Te.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Te.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Te.instancing===!1||!X.isInstancedMesh&&Te.instancing===!0||X.isSkinnedMesh&&Te.skinning===!1||!X.isSkinnedMesh&&Te.skinning===!0||X.isInstancedMesh&&Te.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Te.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Te.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Te.instancingMorph===!1&&X.morphTexture!==null||Te.envMap!==Ne||W.fog===!0&&Te.fog!==ye||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==De.numPlanes||Te.numIntersection!==De.numIntersection)||Te.vertexAlphas!==Ve||Te.vertexTangents!==qe||Te.morphTargets!==ke||Te.morphNormals!==ht||Te.morphColors!==Nt||Te.toneMapping!==Ct||Te.morphTargetsCount!==jt||!!Te.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(st=!0):(st=!0,Te.__version=W.version);let Mn=Te.currentProgram;st===!0&&(Mn=Us(W,F,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,Mn,Te));let Hn=!1,xi=!1,cr=!1;const mt=Mn.getUniforms(),kt=Te.uniforms;if(x.useProgram(Mn.program)&&(Hn=!0,xi=!0,cr=!0),W.id!==j&&(j=W.id,xi=!0),Te.needsLights){const bt=Np(T.state.lightProbeGridArray,X);Te.lightProbeGrid!==bt&&(Te.lightProbeGrid=bt,xi=!0)}if(Hn||ge!==b){x.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue(k,"projectionMatrix",b.projectionMatrix),mt.setValue(k,"viewMatrix",b.matrixWorldInverse);const bi=mt.map.cameraPosition;bi!==void 0&&bi.setValue(k,It.setFromMatrixPosition(b.matrixWorld)),w.logarithmicDepthBuffer&&mt.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&mt.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),ge!==b&&(ge=b,xi=!0,cr=!0)}if(Te.needsLights&&(gn.state.directionalShadowMap.length>0&&mt.setValue(k,"directionalShadowMap",gn.state.directionalShadowMap,Q),gn.state.spotShadowMap.length>0&&mt.setValue(k,"spotShadowMap",gn.state.spotShadowMap,Q),gn.state.pointShadowMap.length>0&&mt.setValue(k,"pointShadowMap",gn.state.pointShadowMap,Q)),X.isSkinnedMesh){mt.setOptional(k,X,"bindMatrix"),mt.setOptional(k,X,"bindMatrixInverse");const bt=X.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),mt.setValue(k,"boneTexture",bt.boneTexture,Q))}X.isBatchedMesh&&(mt.setOptional(k,X,"batchingTexture"),mt.setValue(k,"batchingTexture",X._matricesTexture,Q),mt.setOptional(k,X,"batchingIdTexture"),mt.setValue(k,"batchingIdTexture",X._indirectTexture,Q),mt.setOptional(k,X,"batchingColorTexture"),X._colorsTexture!==null&&mt.setValue(k,"batchingColorTexture",X._colorsTexture,Q));const vi=Y.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&N.update(X,Y,Mn),(xi||Te.receiveShadow!==X.receiveShadow)&&(Te.receiveShadow=X.receiveShadow,mt.setValue(k,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(kt.envMapIntensity.value=F.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=nb()),xi){if(mt.setValue(k,"toneMappingExposure",U.toneMappingExposure),Te.needsLights&&Up(kt,cr),ye&&W.fog===!0&&we.refreshFogUniforms(kt,ye),we.refreshMaterialUniforms(kt,W,ae,ue,T.state.transmissionRenderTarget[b.id]),Te.needsLights&&Te.lightProbeGrid){const bt=Te.lightProbeGrid;kt.probesSH.value=bt.texture,kt.probesMin.value.copy(bt.boundingBox.min),kt.probesMax.value.copy(bt.boundingBox.max),kt.probesResolution.value.copy(bt.resolution)}Ca.upload(k,Eu(Te),kt,Q)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ca.upload(k,Eu(Te),kt,Q),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&mt.setValue(k,"center",X.center),mt.setValue(k,"modelViewMatrix",X.modelViewMatrix),mt.setValue(k,"normalMatrix",X.normalMatrix),mt.setValue(k,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const bt=W.uniformsGroups;for(let bi=0,ur=bt.length;bi<ur;bi++){const Au=bt[bi];se.update(Au,Mn),se.bind(Au,Mn)}}return Mn}function Up(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Fp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(b,F,Y){const W=V.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),V.get(b.texture).__webglTexture=F,V.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const Y=V.get(b);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,Y=0){ie=b,Z=F,H=Y;let W=null,X=!1,ye=!1;if(b){const be=V.get(b);if(be.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),xe.copy(b.viewport),Me.copy(b.scissor),je=b.scissorTest,x.viewport(xe),x.scissor(Me),x.setScissorTest(je),j=-1;return}else if(be.__webglFramebuffer===void 0)Q.setupRenderTarget(b);else if(be.__hasExternalTextures)Q.rebindTextures(b,V.get(b.texture).__webglTexture,V.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ve=b.depthTexture;if(be.__boundDepthTexture!==Ve){if(Ve!==null&&V.has(Ve)&&(b.width!==Ve.image.width||b.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(b)}}const Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ye=!0);const Ne=V.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ne[F])?W=Ne[F][Y]:W=Ne[F],X=!0):b.samples>0&&Q.useMultisampledRTT(b)===!1?W=V.get(b).__webglMultisampledFramebuffer:Array.isArray(Ne)?W=Ne[Y]:W=Ne,xe.copy(b.viewport),Me.copy(b.scissor),je=b.scissorTest}else xe.copy(Ie).multiplyScalar(ae).floor(),Me.copy(wt).multiplyScalar(ae).floor(),je=Ge;if(Y!==0&&(W=J),x.bindFramebuffer(k.FRAMEBUFFER,W)&&x.drawBuffers(b,W),x.viewport(xe),x.scissor(Me),x.setScissorTest(je),X){const be=V.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,Y)}else if(ye){const be=F;for(let Le=0;Le<b.textures.length;Le++){const Ne=V.get(b.textures[Le]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Le,Ne.__webglTexture,Y,be)}}else if(b!==null&&Y!==0){const be=V.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,Y)}j=-1},this.readRenderTargetPixels=function(b,F,Y,W,X,ye,Ae,be=0){if(!(b&&b.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=V.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){x.bindFramebuffer(k.FRAMEBUFFER,Le);try{const Ne=b.textures[be],Ve=Ne.format,qe=Ne.type;if(b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be),!w.textureFormatReadable(Ve)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!w.textureTypeReadable(qe)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-W&&Y>=0&&Y<=b.height-X&&k.readPixels(F,Y,W,X,_e.convert(Ve),_e.convert(qe),ye)}finally{const Ne=ie!==null?V.get(ie).__webglFramebuffer:null;x.bindFramebuffer(k.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(b,F,Y,W,X,ye,Ae,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=V.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le)if(F>=0&&F<=b.width-W&&Y>=0&&Y<=b.height-X){x.bindFramebuffer(k.FRAMEBUFFER,Le);const Ne=b.textures[be],Ve=Ne.format,qe=Ne.type;if(b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be),!w.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!w.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(F,Y,W,X,_e.convert(Ve),_e.convert(qe),0);const ht=ie!==null?V.get(ie).__webglFramebuffer:null;x.bindFramebuffer(k.FRAMEBUFFER,ht);const Nt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ym(k,Nt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.deleteBuffer(ke),k.deleteSync(Nt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Y=0){const W=Math.pow(2,-Y),X=Math.floor(b.image.width*W),ye=Math.floor(b.image.height*W),Ae=F!==null?F.x:0,be=F!==null?F.y:0;Q.setTexture2D(b,0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Ae,be,X,ye),x.unbindTexture()},this.copyTextureToTexture=function(b,F,Y=null,W=null,X=0,ye=0){let Ae,be,Le,Ne,Ve,qe,ke,ht,Nt;const Ct=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(Y!==null)Ae=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,Ne=Y.min.x,Ve=Y.min.y,qe=Y.isBox3?Y.min.z:0;else{const kt=Math.pow(2,-X);Ae=Math.floor(Ct.width*kt),be=Math.floor(Ct.height*kt),b.isDataArrayTexture?Le=Ct.depth:b.isData3DTexture?Le=Math.floor(Ct.depth*kt):Le=1,Ne=0,Ve=0,qe=0}W!==null?(ke=W.x,ht=W.y,Nt=W.z):(ke=0,ht=0,Nt=0);const pt=_e.convert(F.format),jt=_e.convert(F.type);let Te;F.isData3DTexture?(Q.setTexture3D(F,0),Te=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Q.setTexture2DArray(F,0),Te=k.TEXTURE_2D_ARRAY):(Q.setTexture2D(F,0),Te=k.TEXTURE_2D),x.activeTexture(k.TEXTURE0),x.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),x.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),x.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const gn=x.getParameter(k.UNPACK_ROW_LENGTH),st=x.getParameter(k.UNPACK_IMAGE_HEIGHT),Mn=x.getParameter(k.UNPACK_SKIP_PIXELS),Hn=x.getParameter(k.UNPACK_SKIP_ROWS),xi=x.getParameter(k.UNPACK_SKIP_IMAGES);x.pixelStorei(k.UNPACK_ROW_LENGTH,Ct.width),x.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct.height),x.pixelStorei(k.UNPACK_SKIP_PIXELS,Ne),x.pixelStorei(k.UNPACK_SKIP_ROWS,Ve),x.pixelStorei(k.UNPACK_SKIP_IMAGES,qe);const cr=b.isDataArrayTexture||b.isData3DTexture,mt=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const kt=V.get(b),vi=V.get(F),bt=V.get(kt.__renderTarget),bi=V.get(vi.__renderTarget);x.bindFramebuffer(k.READ_FRAMEBUFFER,bt.__webglFramebuffer),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let ur=0;ur<Le;ur++)cr&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,V.get(b).__webglTexture,X,qe+ur),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,V.get(F).__webglTexture,ye,Nt+ur)),k.blitFramebuffer(Ne,Ve,Ae,be,ke,ht,Ae,be,k.DEPTH_BUFFER_BIT,k.NEAREST);x.bindFramebuffer(k.READ_FRAMEBUFFER,null),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||V.has(b)){const kt=V.get(b),vi=V.get(F);x.bindFramebuffer(k.READ_FRAMEBUFFER,te),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,G);for(let bt=0;bt<Le;bt++)cr?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,kt.__webglTexture,X,qe+bt):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,kt.__webglTexture,X),mt?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,vi.__webglTexture,ye,Nt+bt):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,vi.__webglTexture,ye),X!==0?k.blitFramebuffer(Ne,Ve,Ae,be,ke,ht,Ae,be,k.COLOR_BUFFER_BIT,k.NEAREST):mt?k.copyTexSubImage3D(Te,ye,ke,ht,Nt+bt,Ne,Ve,Ae,be):k.copyTexSubImage2D(Te,ye,ke,ht,Ne,Ve,Ae,be);x.bindFramebuffer(k.READ_FRAMEBUFFER,null),x.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else mt?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(Te,ye,ke,ht,Nt,Ae,be,Le,pt,jt,Ct.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Te,ye,ke,ht,Nt,Ae,be,Le,pt,Ct.data):k.texSubImage3D(Te,ye,ke,ht,Nt,Ae,be,Le,pt,jt,Ct):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,ke,ht,Ae,be,pt,jt,Ct.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,ke,ht,Ct.width,Ct.height,pt,Ct.data):k.texSubImage2D(k.TEXTURE_2D,ye,ke,ht,Ae,be,pt,jt,Ct);x.pixelStorei(k.UNPACK_ROW_LENGTH,gn),x.pixelStorei(k.UNPACK_IMAGE_HEIGHT,st),x.pixelStorei(k.UNPACK_SKIP_PIXELS,Mn),x.pixelStorei(k.UNPACK_SKIP_ROWS,Hn),x.pixelStorei(k.UNPACK_SKIP_IMAGES,xi),ye===0&&F.generateMipmaps&&k.generateMipmap(Te),x.unbindTexture()},this.initRenderTarget=function(b){V.get(b).__webglFramebuffer===void 0&&Q.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Q.setTextureCube(b,0):b.isData3DTexture?Q.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Q.setTexture2DArray(b,0):Q.setTexture2D(b,0),x.unbindTexture()},this.resetState=function(){Z=0,H=0,ie=null,x.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}const le=16,Ye=96,Ee=16,La=le*Ye*Ee,un=34,rb=1,sb=600,As=20,Lf=1e3/As,Ha=1.8,ab=1.62,Pf=.6,Dh=5.5,Nh=6.5,Xr=-28,Yc=-60,ob=4.3,lb=5.9,kh=11,cb=8.6,pa=3.2,nl=.82,ub=.995,Uh=.72,If=.55,Fh=3.5,hb=1,Oh=20,Wi=20,Xi=20,Yi=10,Df=9,db=1,fb=4,pb=Df*(fb+db),Jt=Df,$c=64,mb=1,Nf=6,kf=2,Uf=12,gb=.55,_b=160,xb=24,vb=20,bb=300,Bh=1.6,Pi=15,Xt=16,hn=16,yb=60,Sb=2,ir={low:{renderDistance:4,pixelRatioCap:1,particles:60,entityShadows:!1,clouds:!1,fogDensity:1.35},medium:{renderDistance:6,pixelRatioCap:1.5,particles:160,entityShadows:!1,clouds:!0,fogDensity:1},high:{renderDistance:9,pixelRatioCap:2,particles:320,entityShadows:!0,clouds:!0,fogDensity:.85}},wb=.3,Mb=.9,Eb=.2,Tb=1/60,Ab=3.2,Rb=7,C={AIR:0,STONE:1,GRASS:2,DIRT:3,COBBLESTONE:4,SAND:5,SANDSTONE:6,GRAVEL:7,WATER:8,LOG:9,LEAVES:10,PLANKS:11,GLASS:12,COAL_ORE:13,COPPER_ORE:14,FERRITE_ORE:15,AURUM_ORE:16,AETHERITE_ORE:17,EMBER_ORE:18,BEDROCK:19,SNOW_BLOCK:20,SNOW_GRASS:21,ICE:22,PERMAFROST:23,FROSTGLASS:24,GLOWCRYSTAL:25,ICICLE:26,CACTUS:27,TALL_GRASS:28,FLOWER_RED:29,FLOWER_YELLOW:30,FLOWER_BLUE:31,MUSHROOM_RED:32,MUSHROOM_BROWN:33,DEAD_BUSH:34,TORCH:35,CRAFTING_TABLE:36,FURNACE:37,FURNACE_LIT:38,CHEST:39,BED:40,DOOR_CLOSED:41,DOOR_OPEN:42,BRICKS:43,STONE_BRICKS:44,MOSSY_STONE:45,SANDSTONE_BRICKS:46,EMBERSTONE:47,EMBERSTONE_BRICKS:48,RUSTROCK:49,RUSTROCK_BRICKS:50,EMBERLIGHT:51,UNDERSTONE:52,UNDERSTONE_BRICKS:53,FUME_VENT:54,FARMLAND:55,FARMLAND_WET:56,WHEAT_0:57,WHEAT_1:58,WHEAT_2:59,WHEAT_3:60,LOG_PINE:61,LEAVES_PINE:62,LOG_DUNE:63,LEAVES_DUNE:64,CLAY:65,VOIDROCK:66,WOOL:67,WOOL_RED:68,WOOL_BLUE:69,WOOL_YELLOW:70,FERRO_LANTERN:71,CAMPFIRE:72,GLOWSHROOM:73,CRYSTAL_BLOCK:74,AURUM_BLOCK:75,FERRITE_BLOCK:76,COPPER_BLOCK:77,COAL_BLOCK:78,SAPLING_SABLE:79,SAPLING_PINE:80,SAPLING_DUNE:81,DEWBERRY_FULL:82,DEWBERRY_EMPTY:83,ROSESTONE:84,PALESTONE:85,STRAW_BALE:86,WOOL_GREEN:87,WOOL_BLACK:88},pi=[];function de(i,e,t,n={}){const r={id:i,name:e,tiles:t,render:n.render??"cube",solid:n.solid??!0,opaque:n.opaque??!0,lightFilter:n.lightFilter??(n.opaque===!1?0:15),lightEmit:n.lightEmit??0,hardness:n.hardness??1,tool:n.tool===void 0?"pickaxe":n.tool,tier:n.tier??0,drops:n.drops??"self",material:n.material??"stone",stackSize:n.stackSize??$c,liquid:n.liquid,replaceable:n.replaceable,flammable:n.flammable,interactive:n.interactive,growth:n.growth,needsSupport:n.needsSupport,climbable:n.climbable,creativeHidden:n.creativeHidden,fallHazard:n.fallHazard,saplingOf:n.saplingOf,plantedOn:n.plantedOn,particleTile:n.particleTile,emissiveTint:n.emissiveTint};return pi[i]=r,r}de(C.AIR,"air",{all:"air"},{render:"cube",solid:!1,opaque:!1,lightFilter:0,hardness:0,tool:null,drops:"none",creativeHidden:!0});de(C.STONE,"stone",{all:"stone"},{hardness:1.6,tool:"pickaxe",tier:1,drops:[{item:"cobblestone",min:1,max:1}],material:"stone"});de(C.GRASS,"grass",{top:"grass_top",bottom:"dirt",side:"grass_side"},{hardness:.7,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"grass"});de(C.DIRT,"dirt",{all:"dirt"},{hardness:.6,tool:"shovel",material:"dirt"});de(C.COBBLESTONE,"cobblestone",{all:"cobblestone"},{hardness:1.8,tool:"pickaxe",tier:1,material:"stone"});de(C.SAND,"sand",{all:"sand"},{hardness:.5,tool:"shovel",material:"sand"});de(C.SANDSTONE,"sandstone",{top:"sandstone_top",bottom:"sandstone_top",side:"sandstone_side"},{hardness:1.4,tool:"pickaxe",tier:1,material:"stone"});de(C.GRAVEL,"gravel",{all:"gravel"},{hardness:.65,tool:"shovel",material:"sand",drops:[{item:"gravel",min:1,max:1,chance:.85},{item:"stone_shard",min:1,max:1,chance:.15}]});de(C.WATER,"water",{all:"water"},{render:"liquid",solid:!1,opaque:!1,lightFilter:1,hardness:-1,tool:null,drops:"none",liquid:!0,replaceable:!0,material:"liquid",stackSize:1,creativeHidden:!0,particleTile:"water"});de(C.LOG,"log",{top:"log_top",bottom:"log_top",side:"log_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});de(C.LEAVES,"leaves",{all:"leaves"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_sable",min:1,max:1,chance:.12},{item:"apple",min:1,max:1,chance:.05},{item:"stick",min:1,max:2,chance:.1}]});de(C.PLANKS,"planks",{all:"planks"},{hardness:1.1,tool:"axe",material:"wood",flammable:!0});de(C.GLASS,"glass",{all:"glass"},{hardness:.4,tool:"pickaxe",opaque:!1,lightFilter:0,drops:"none",material:"glass"});de(C.COAL_ORE,"coal_ore",{all:"coal_ore"},{hardness:2.2,tool:"pickaxe",tier:1,drops:[{item:"coal",min:1,max:1}],material:"stone"});de(C.COPPER_ORE,"copper_ore",{all:"copper_ore"},{hardness:2.4,tool:"pickaxe",tier:1,drops:[{item:"raw_copper",min:2,max:3}],material:"stone"});de(C.FERRITE_ORE,"ferrite_ore",{all:"ferrite_ore"},{hardness:2.8,tool:"pickaxe",tier:2,drops:[{item:"raw_ferrite",min:1,max:1}],material:"stone"});de(C.AURUM_ORE,"aurum_ore",{all:"aurum_ore"},{hardness:3,tool:"pickaxe",tier:3,drops:[{item:"raw_aurum",min:1,max:1}],material:"stone"});de(C.AETHERITE_ORE,"aetherite_ore",{all:"aetherite_ore"},{hardness:3.4,tool:"pickaxe",tier:3,drops:[{item:"aetherite_gem",min:1,max:1}],material:"gem"});de(C.EMBER_ORE,"ember_ore",{all:"ember_ore"},{hardness:2.9,tool:"pickaxe",tier:2,drops:[{item:"ember_dust",min:3,max:5}],material:"stone",lightEmit:4});de(C.BEDROCK,"bedrock",{all:"bedrock"},{hardness:-1,tool:"pickaxe",tier:99,drops:"none",material:"stone",creativeHidden:!0});de(C.SNOW_BLOCK,"snow_block",{all:"snow"},{hardness:.4,tool:"shovel",material:"snow"});de(C.SNOW_GRASS,"snow_grass",{top:"snow",bottom:"dirt",side:"snow_grass_side"},{hardness:.7,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"snow"});de(C.ICE,"ice",{all:"ice"},{hardness:.6,tool:"pickaxe",tier:1,opaque:!1,lightFilter:3,drops:"none",material:"glass"});de(C.PERMAFROST,"permafrost",{all:"permafrost"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone"});de(C.FROSTGLASS,"frostglass",{all:"frostglass"},{hardness:.7,tool:"pickaxe",tier:1,opaque:!1,lightFilter:2,drops:"self",material:"glass"});de(C.GLOWCRYSTAL,"glowcrystal",{all:"glowcrystal"},{hardness:.8,tool:"pickaxe",tier:1,opaque:!1,lightFilter:4,lightEmit:13,material:"gem",needsSupport:!0});de(C.ICICLE,"icicle",{all:"icicle"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.3,tool:"pickaxe",drops:"none",material:"glass",needsSupport:!0,fallHazard:!0});de(C.CACTUS,"cactus",{top:"cactus_top",bottom:"cactus_top",side:"cactus_side"},{hardness:.6,tool:null,material:"plant",needsSupport:!0});de(C.TALL_GRASS,"tall_grass",{all:"tall_grass"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:"shears",material:"plant",flammable:!0,needsSupport:!0,drops:[{item:"seeds",min:1,max:2,chance:.3},{item:"tall_grass",min:1,max:1,chance:.6}]});de(C.FLOWER_RED,"flower_red",{all:"flower_red"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.FLOWER_YELLOW,"flower_yellow",{all:"flower_yellow"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.FLOWER_BLUE,"flower_blue",{all:"flower_blue"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.MUSHROOM_RED,"mushroom_red",{all:"mushroom_red"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.MUSHROOM_BROWN,"mushroom_brown",{all:"mushroom_brown"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.DEAD_BUSH,"dead_bush",{all:"dead_bush"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",flammable:!0,needsSupport:!0,drops:[{item:"stick",min:1,max:2,chance:.7}]});de(C.TORCH,"torch",{all:"torch"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,lightEmit:14,hardness:.05,tool:null,material:"wood",needsSupport:!0,emissiveTint:[1,.85,.5],particleTile:"torch"});de(C.CRAFTING_TABLE,"crafting_table",{top:"crafting_table_top",bottom:"planks",side:"crafting_table_side",front:"crafting_table_front"},{hardness:1.6,tool:"axe",material:"wood",interactive:"crafting",flammable:!0});de(C.FURNACE,"furnace",{top:"furnace_top",bottom:"furnace_top",side:"furnace_side",front:"furnace_front"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",interactive:"furnace"});de(C.FURNACE_LIT,"furnace_lit",{top:"furnace_top",bottom:"furnace_top",side:"furnace_side",front:"furnace_front_lit"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",interactive:"furnace",lightEmit:12,drops:[{item:"furnace",min:1,max:1}],creativeHidden:!0,emissiveTint:[1,.7,.35]});de(C.CHEST,"chest",{top:"chest_top",bottom:"chest_top",side:"chest_side",front:"chest_front"},{hardness:1.6,tool:"axe",material:"wood",interactive:"chest",flammable:!0});de(C.BED,"bed",{top:"bed_top",bottom:"planks",side:"bed_side"},{render:"cube",solid:!0,hardness:.9,tool:null,material:"wool",interactive:"bed",opaque:!1,lightFilter:0,stackSize:1});de(C.DOOR_CLOSED,"door_closed",{all:"door"},{hardness:1.4,tool:"axe",material:"wood",interactive:"door",opaque:!1,lightFilter:0,drops:[{item:"door_closed",min:1,max:1}],stackSize:1});de(C.DOOR_OPEN,"door_open",{all:"door"},{hardness:1.4,tool:"axe",material:"wood",interactive:"door",solid:!1,opaque:!1,lightFilter:0,drops:[{item:"door_closed",min:1,max:1}],creativeHidden:!0,stackSize:1});de(C.BRICKS,"bricks",{all:"bricks"},{hardness:2.1,tool:"pickaxe",tier:1,material:"stone"});de(C.STONE_BRICKS,"stone_bricks",{all:"stone_bricks"},{hardness:2,tool:"pickaxe",tier:1,material:"stone"});de(C.MOSSY_STONE,"mossy_stone",{all:"mossy_stone"},{hardness:2,tool:"pickaxe",tier:1,material:"stone"});de(C.SANDSTONE_BRICKS,"sandstone_bricks",{all:"sandstone_bricks"},{hardness:1.8,tool:"pickaxe",tier:1,material:"stone"});de(C.EMBERSTONE,"emberstone",{all:"emberstone"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.EMBERSTONE_BRICKS,"emberstone_bricks",{all:"emberstone_bricks"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.RUSTROCK,"rustrock",{all:"rustrock"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.RUSTROCK_BRICKS,"rustrock_bricks",{all:"rustrock_bricks"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.EMBERLIGHT,"emberlight",{all:"emberlight"},{hardness:1.2,tool:"pickaxe",tier:1,material:"gem",lightEmit:15,emissiveTint:[1,.75,.4]});de(C.UNDERSTONE,"understone",{all:"understone"},{hardness:2.2,tool:"pickaxe",tier:1,drops:[{item:"cobbled_understone",min:1,max:1}],material:"stone"});de(C.UNDERSTONE_BRICKS,"understone_bricks",{all:"understone_bricks"},{hardness:2.2,tool:"pickaxe",tier:1,material:"stone"});de(C.FUME_VENT,"fume_vent",{all:"fume_vent"},{hardness:2,tool:"pickaxe",tier:1,material:"stone",interactive:"fume"});de(C.FARMLAND,"farmland",{top:"farmland",bottom:"dirt",side:"dirt"},{hardness:.6,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"dirt"});de(C.FARMLAND_WET,"farmland_wet",{top:"farmland_wet",bottom:"dirt",side:"dirt"},{hardness:.6,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"dirt",creativeHidden:!0});const Cb=["wheat_0","wheat_1","wheat_2","wheat_3"];for(let i=0;i<4;i++)de(C.WHEAT_0+i,`wheat_${i}`,{all:Cb[i]},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,growth:{stage:i,next:i<3?C.WHEAT_0+i+1:null,crop:"wheat"},drops:i===3?[{item:"wheat",min:1,max:1},{item:"seeds",min:1,max:3}]:[{item:"seeds",min:1,max:1}],creativeHidden:i!==3,stackSize:$c});de(C.LOG_PINE,"log_pine",{top:"log_pine_top",bottom:"log_pine_top",side:"log_pine_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});de(C.LEAVES_PINE,"leaves_pine",{all:"leaves_pine"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_pine",min:1,max:1,chance:.12},{item:"stick",min:1,max:2,chance:.08}]});de(C.LOG_DUNE,"log_dune",{top:"log_dune_top",bottom:"log_dune_top",side:"log_dune_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});de(C.LEAVES_DUNE,"leaves_dune",{all:"leaves_dune"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_dune",min:1,max:1,chance:.12}]});de(C.CLAY,"clay",{all:"clay"},{hardness:.6,tool:"shovel",drops:[{item:"clay_ball",min:4,max:4}],material:"dirt"});de(C.VOIDROCK,"voidrock",{all:"voidrock"},{hardness:8,tool:"pickaxe",tier:3,material:"stone"});de(C.WOOL,"wool",{all:"wool_white"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_RED,"wool_red",{all:"wool_red"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_BLUE,"wool_blue",{all:"wool_blue"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_YELLOW,"wool_yellow",{all:"wool_yellow"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.FERRO_LANTERN,"ferro_lantern",{all:"ferro_lantern"},{hardness:1.4,tool:"pickaxe",tier:1,material:"metal",lightEmit:15,emissiveTint:[1,.9,.7]});de(C.CAMPFIRE,"campfire",{top:"campfire_top",bottom:"log_top",side:"campfire_side"},{hardness:1.2,tool:"axe",material:"wood",lightEmit:13,opaque:!1,lightFilter:0,solid:!1,emissiveTint:[1,.6,.3]});de(C.GLOWSHROOM,"glowshroom",{all:"glowshroom"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,lightEmit:7,hardness:.1,tool:null,material:"plant",needsSupport:!0,emissiveTint:[.5,.9,1]});de(C.CRYSTAL_BLOCK,"crystal_block",{all:"crystal_block"},{hardness:2.4,tool:"pickaxe",tier:3,material:"gem",opaque:!1,lightFilter:3});de(C.AURUM_BLOCK,"aurum_block",{all:"aurum_block"},{hardness:2.6,tool:"pickaxe",tier:3,material:"metal"});de(C.FERRITE_BLOCK,"ferrite_block",{all:"ferrite_block"},{hardness:3.2,tool:"pickaxe",tier:2,material:"metal"});de(C.COPPER_BLOCK,"copper_block",{all:"copper_block"},{hardness:2.8,tool:"pickaxe",tier:2,material:"metal"});de(C.COAL_BLOCK,"coal_block",{all:"coal_block"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",flammable:!0});de(C.SAPLING_SABLE,"sapling_sable",{all:"sapling_sable"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["grass","dirt","farmland"],saplingOf:"tree_sable"});de(C.SAPLING_PINE,"sapling_pine",{all:"sapling_pine"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["grass","dirt","snow_grass","snow_block","farmland"],saplingOf:"tree_pine"});de(C.SAPLING_DUNE,"sapling_dune",{all:"sapling_dune"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["sand","dirt","farmland"],saplingOf:"tree_dune"});de(C.DEWBERRY_FULL,"dewberry_full",{all:"dewberry_full"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.1,tool:null,material:"plant",needsSupport:!0,growth:{stage:1,next:null,crop:"dewberry"},drops:[{item:"dewberry",min:1,max:2},{item:"dewberry_full",min:1,max:1,chance:.5}]});de(C.DEWBERRY_EMPTY,"dewberry_empty",{all:"dewberry_empty"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.1,tool:null,material:"plant",needsSupport:!0,growth:{stage:0,next:C.DEWBERRY_FULL,crop:"dewberry"},drops:[{item:"dewberry_empty",min:1,max:1,chance:.5}],creativeHidden:!0});const uo=pi;function ft(i){return pi[i]||pi[0]}const Lb=new Map;for(const i of pi)i&&Lb.set(i.name,i);function sn(i){const e=pi[i];return e?e.solid:!1}function Is(i){return pi[i]?.liquid===!0}function Zc(i){const e=pi[i];return e?e.lightFilter:15}function Ff(i){const e=pi[i];return e?e.lightEmit:0}const Jc=new Set(["air","water","furnace_lit","door_open","farmland_wet"]),Pb=new Set([C.WHEAT_0,C.WHEAT_1,C.WHEAT_2,C.WHEAT_3,C.DEWBERRY_EMPTY]),Ib=new Set([C.AIR,C.WATER,C.TALL_GRASS,C.DEAD_BUSH,C.FLOWER_RED,C.FLOWER_YELLOW,C.FLOWER_BLUE,C.MUSHROOM_RED,C.MUSHROOM_BROWN,C.SNOW_BLOCK]),Ln=new Map;function Pn(i,e,t={}){const n={id:i,kind:e,blockId:t.blockId??-1,stackSize:t.stackSize??64,...t};return Ln.set(i,n),n}for(const i of uo)i&&(Jc.has(i.name)||Pn(i.name,"block",{blockId:i.id,stackSize:i.stackSize}));const Of=["stick","coal","charcoal","raw_ferrite","ferrite_ingot","raw_copper","copper_ingot","raw_aurum","aurum_ingot","aetherite_gem","ember_dust","clay_ball","brick","stone_shard","string","leather","feather","bone","wheat","seeds","cobbled_understone"];for(const i of Of)Pn(i,"material",{fuelSeconds:i==="coal"||i==="charcoal"?80:i==="stick"?5:void 0});const Bf=[{id:"apple",hunger:4,saturation:2.4},{id:"bread",hunger:6,saturation:3.6},{id:"dewberry",hunger:2,saturation:1.2},{id:"raw_meat",hunger:3,saturation:1.2},{id:"cooked_meat",hunger:8,saturation:6.4}];for(const i of Bf)Pn(i.id,"food",{food:{hunger:i.hunger,saturation:i.saturation},useAction:"eat"});const zf=[{name:"wood",tier:1,efficiency:2,durability:60,swordDamage:4,materialItem:"planks"},{name:"stone",tier:2,efficiency:4,durability:132,swordDamage:5,materialItem:"cobblestone"},{name:"ferrite",tier:3,efficiency:6,durability:260,swordDamage:6,materialItem:"ferrite_ingot"},{name:"aurum",tier:4,efficiency:10,durability:40,swordDamage:4,materialItem:"aurum_ingot"},{name:"aetherite",tier:5,efficiency:12,durability:1600,swordDamage:8,materialItem:"aetherite_gem"}],Gf=["pickaxe","axe","shovel","hoe","sword"];for(const i of zf)for(const e of Gf)Pn(`${i.name}_${e}`,"tool",{stackSize:1,tool:{kind:e,tier:i.tier,efficiency:i.efficiency,damage:e==="sword"?i.swordDamage:1+i.tier*.5,durability:i.durability}});Pn("ferrite_shears","tool",{stackSize:1,tool:{kind:"shears",tier:3,efficiency:5,damage:1,durability:238}});const Hf=[{name:"leather",points:{head:1,chest:3,legs:2,feet:1},durability:80,toughness:0,materialItem:"leather"},{name:"ferrite",points:{head:2,chest:6,legs:5,feet:2},durability:240,toughness:0,materialItem:"ferrite_ingot"},{name:"aurum",points:{head:2,chest:5,legs:3,feet:1},durability:112,toughness:0,materialItem:"aurum_ingot"},{name:"aetherite",points:{head:3,chest:8,legs:6,feet:3},durability:528,toughness:2,materialItem:"aetherite_gem"}],Vf=["head","chest","legs","feet"];for(const i of Hf)for(const e of Vf)Pn(`${i.name}_${e}`,"armor",{stackSize:1,armor:{slot:e,points:i.points[e],durability:i.durability,toughness:i.toughness}});Pn("bow","misc",{stackSize:1,useAction:"bow",projectile:{damage:5,speed:34},fuelSeconds:15});Pn("arrow","misc",{stackSize:64});Pn("name_tag","misc",{stackSize:16});Pn("ground_bone","misc",{stackSize:64,useAction:"bone_meal"});Pn("bucket","misc",{stackSize:1});Pn("water_bucket","misc",{stackSize:1,blockId:-99});de(C.ROSESTONE,"rosestone",{all:"rosestone"},{hardness:1.6,tool:"pickaxe",tier:1});de(C.PALESTONE,"palestone",{all:"palestone"},{hardness:1.6,tool:"pickaxe",tier:1});de(C.STRAW_BALE,"straw_bale",{top:"straw_bale_top",bottom:"straw_bale_top",side:"straw_bale_side"},{hardness:.5,tool:null,material:"plant",flammable:!0});de(C.WOOL_GREEN,"wool_green",{all:"wool_green"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_BLACK,"wool_black",{all:"wool_black"},{hardness:.8,tool:null,material:"wool",flammable:!0});const Db={planks:15,log:15,log_pine:15,log_dune:15,coal_block:800,sapling_sable:5,sapling_pine:5,sapling_dune:5,dead_bush:5,tall_grass:3,wool:5,wool_red:5,wool_blue:5,wool_yellow:5,wool_green:5,wool_black:5,straw_bale:15,crafting_table:15,chest:15,door_closed:15};for(const[i,e]of Object.entries(Db)){const t=Ln.get(i);t&&(t.fuelSeconds=e)}function Ji(i){return Ln.get(i)}function Wf(){return[...Ln.values()]}function Ds(i){return Ln.get(i)?.stackSize??64}function Kr(i){const e=Ln.get(i);return e?e.tool?e.tool.durability:e.armor?e.armor.durability:0:0}function gi(i){return Ln.get(i)?.tool}function ma(i){return Ln.get(i)?.armor}function Qc(i){return Ln.get(i)?.fuelSeconds??0}function Va(i){return Ln.get(i)?.food}function Rs(i){return Ln.get(i)?.blockId??-1}function jc(i){return Ln.get(i)?.kind==="block"}function eu(i){const e=ft(i);if(e&&!Jc.has(e.name))return e.name}const Ns=[{id:"bramblehog",category:"passive",model:"quadruped",health:10,speed:2.1,hostileSpeed:2.1,damage:0,size:{w:.9,h:1.05},drops:[{item:"raw_meat",min:1,max:2},{item:"leather",min:0,max:1}],xpDrop:2,spawnLightMax:15,spawnBiome:["plains","forest","beach"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:11561558,head:12615528,accent:9062970,legs:8011828},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:8},{id:"woolback",category:"passive",model:"quadruped",health:10,speed:2,hostileSpeed:2,damage:0,size:{w:1,h:1.25},drops:[{item:"wool",min:1,max:2}],xpDrop:2,spawnLightMax:15,spawnBiome:["plains","forest","mountains"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:15262420,head:14208954,accent:12630180,legs:11577492},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,shearDrop:{item:"wool",min:1,max:3},fleeRadius:8},{id:"cluckhen",category:"passive",model:"bird",health:4,speed:2.2,hostileSpeed:2.2,damage:0,size:{w:.5,h:.75},drops:[{item:"feather",min:1,max:2},{item:"raw_meat",min:1,max:1}],xpDrop:1,spawnLightMax:15,spawnBiome:["plains","forest"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:16118506,head:16448245,accent:14174762,legs:14196784},babyScale:.5,breedItem:"seeds",breedCooldownSeconds:30,fleeRadius:7},{id:"hornbleat",category:"passive",model:"quadruped",health:10,speed:2,hostileSpeed:2,damage:0,size:{w:.95,h:1.3},drops:[{item:"raw_meat",min:1,max:2},{item:"leather",min:1,max:2}],xpDrop:2,spawnLightMax:15,spawnBiome:["mountains","plains"],spawnSurface:!0,spawnUnderground:!1,minY:30,maxY:95,burnsInDaylight:!1,colors:{body:9071178,head:8019006,accent:15260872,legs:6178096},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:8},{id:"mossback",category:"passive",model:"quadruped",health:14,speed:1.8,hostileSpeed:1.8,damage:0,size:{w:1.1,h:1.35},drops:[{item:"raw_meat",min:1,max:3},{item:"leather",min:0,max:2}],xpDrop:3,spawnLightMax:15,spawnBiome:["forest","plains"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:4885818,head:6794328,accent:3828270,legs:3828270},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:7},{id:"frostfawn",category:"passive",model:"quadruped",health:10,speed:2.7,hostileSpeed:2.7,damage:0,size:{w:.85,h:1.3},drops:[{item:"raw_meat",min:1,max:2},{item:"leather",min:1,max:1}],xpDrop:2,spawnLightMax:15,spawnBiome:["snow_taiga"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:95,burnsInDaylight:!1,colors:{body:14214892,head:15395578,accent:10669280,legs:9283528},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:10},{id:"dunepip",category:"passive",model:"bird",health:4,speed:2.8,hostileSpeed:2.8,damage:0,size:{w:.45,h:.6},drops:[{item:"feather",min:0,max:2},{item:"raw_meat",min:0,max:1}],xpDrop:1,spawnLightMax:15,spawnBiome:["desert"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:13280600,head:14335096,accent:15114040,legs:10388806},babyScale:.5,breedItem:"seeds",breedCooldownSeconds:30,fleeRadius:9},{id:"cave_crawler",category:"neutral",model:"crawler",health:12,speed:3.1,hostileSpeed:4.4,damage:2,size:{w:1.1,h:.8},drops:[{item:"string",min:1,max:2}],xpDrop:4,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!1,spawnUnderground:!0,minY:2,maxY:50,burnsInDaylight:!1,colors:{body:4868690,head:3816002,accent:9054762,legs:3026484},babyScale:.6,fleeRadius:0},{id:"shadewisp",category:"hostile",model:"wisp",health:16,speed:2.4,hostileSpeed:3.6,damage:3,size:{w:.7,h:1.8},drops:[{item:"ember_dust",min:0,max:1,chance:.3}],xpDrop:5,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:90,burnsInDaylight:!0,colors:{body:3812946,head:4864616,accent:10111704,legs:2760768},babyScale:.9},{id:"rattler",category:"hostile",model:"biped",health:14,speed:2.3,hostileSpeed:3.1,damage:2,size:{w:.7,h:1.8},drops:[{item:"bone",min:1,max:2},{item:"string",min:1,max:1,chance:.5}],xpDrop:5,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:90,burnsInDaylight:!0,ranged:{damage:3,speed:26,cooldown:2.2,range:16},colors:{body:14210248,head:14999764,accent:9078904,legs:12894384},babyScale:.9},{id:"rime_wisp",category:"hostile",model:"wisp",health:18,speed:2.2,hostileSpeed:3.2,damage:3,size:{w:.7,h:1.8},drops:[{item:"frostglass",min:1,max:1,chance:.4},{item:"aetherite_gem",min:1,max:1,chance:.04}],xpDrop:7,spawnLightMax:7,spawnBiome:["snow_taiga","mountains"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:95,burnsInDaylight:!1,slowsOnHit:!0,colors:{body:13625584,head:14742778,accent:7391464,legs:11065576},babyScale:.9}],Nb=new Map;for(const i of Ns)Nb.set(i.id,i);const yt=1e-4;function ho(i,e){return[Math.floor(i-e+yt),Math.floor(i+e-yt)]}function fo(i,e){return[Math.floor(i-e+yt),Math.floor(i+e-yt)]}function Ni(i,e,t,n,r,s){for(let a=r;a<=s;a++)for(let o=e;o<=t;o++)if(sn(i.getBlock(o,n,a)))return!0;return!1}function kb(i,e,t,n,r,s){for(let a=r;a<=s;a++)for(let o=e;o<=t;o++)if(Is(i.getBlock(o,n,a)))return!0;return!1}function zh(i,e,t,n,r,s){const a=r/2,[o,l]=ho(e,a),[c,h]=fo(n,a);for(let d=Math.floor(t+yt);d<=Math.floor(t+s-yt);d++)if(Ni(i,o,l,d,c,h))return!0;return!1}function Gh(i,e,t,n,r,s,a){if(r===0)return{x:e,blocked:!1};const o=s/2,[l,c]=fo(n,o),h=Math.floor(t+yt),d=Math.floor(t+a-yt),u=e+r;if(r>0){const p=Math.floor(e+o-yt),g=Math.floor(u+o-yt);for(let _=p+1;_<=g;_++)for(let f=h;f<=d;f++)if(Ni(i,_,_,f,l,c))return{x:_-o,blocked:!0}}else{const p=Math.floor(e-o+yt),g=Math.floor(u-o+yt);for(let _=p-1;_>=g;_--)for(let f=h;f<=d;f++)if(Ni(i,_,_,f,l,c))return{x:_+1+o,blocked:!0}}return{x:u,blocked:!1}}function Ub(i,e,t,n,r,s,a){if(r===0)return{y:t,landed:!1,ceiling:!1};const o=s/2,[l,c]=ho(e,o),[h,d]=fo(n,o),u=t+r;if(r<0){const p=Math.floor(t+yt),g=Math.floor(u+yt);for(let _=p;_>=g;_--)if(Ni(i,l,c,_,h,d))return{y:_+1,landed:!0,ceiling:!1}}else{const p=Math.floor(t+a-yt),g=Math.floor(u+a-yt);for(let _=p+1;_<=g;_++)if(Ni(i,l,c,_,h,d))return{y:_-a,landed:!1,ceiling:!0}}return{y:u,landed:!1,ceiling:!1}}function Hh(i,e,t,n,r,s,a){if(r===0)return{z:n,blocked:!1};const o=s/2,[l,c]=ho(e,o),h=Math.floor(t+yt),d=Math.floor(t+a-yt),u=n+r;if(r>0){const p=Math.floor(n+o-yt),g=Math.floor(u+o-yt);for(let _=p+1;_<=g;_++)for(let f=h;f<=d;f++)if(Ni(i,l,c,f,_,_))return{z:_-o,blocked:!0}}else{const p=Math.floor(n-o+yt),g=Math.floor(u-o+yt);for(let _=p-1;_>=g;_--)for(let f=h;f<=d;f++)if(Ni(i,l,c,f,_,_))return{z:_+1+o,blocked:!0}}return{z:u,blocked:!1}}function Xf(i,e,t,n,r,s,a,o={}){const l=o.width??Pf,c=o.height??Ha,h=o.stepHeight??If;let d=e,u=t,p=n,g=!1;const _=Gh(i,d,u,p,r,l,c);if(_.blocked){const A=u+h,D=h>0&&!zh(i,d,A,p,l,c)?Gh(i,d,A,p,r,l,c):null;D&&!D.blocked?(d=D.x,u=A):(d=_.x,g=!0)}else d=_.x;const f=Ub(i,d,u,p,s,l,c);u=f.y;const m=Hh(i,d,u,p,a,l,c);if(m.blocked){const A=u+h,D=h>0&&!zh(i,d,A,p,l,c)?Hh(i,d,A,p,a,l,c):null;D&&!D.blocked?(p=D.z,u=A):(p=m.z,g=!0)}else p=m.z;const S=l/2,[E,y]=ho(d,S),[R,T]=fo(p,S);let P=!1;const v=Math.floor(u+c-yt);for(let A=Math.floor(u+yt);A<=v;A++)if(kb(i,E,y,A,R,T)){P=!0;break}const M=Math.floor(u+yt)-1,U=f.landed||Ni(i,E,y,M,R,T)&&u-(M+1)<yt;return{x:d,y:u,z:p,onGround:U,hitCeiling:f.ceiling,hitWall:g,inWater:P}}function Gi(i,e){return`${i},${e}`}function Lt(i,e,t){return(e*Ee+t)*le+i}function Lr(i,e,t){return i>=0&&i<le&&e>=0&&e<Ye&&t>=0&&t<Ee}class Fb{constructor(e,t){L(this,"cx");L(this,"cz");L(this,"blocks");L(this,"skyLight");L(this,"blockLight");L(this,"biomes");L(this,"heightMap");L(this,"generated",!1);L(this,"modified",!1);L(this,"meshDirty",!0);L(this,"lightDirty",!0);L(this,"entitiesLoaded",!1);this.cx=e,this.cz=t,this.blocks=new Uint8Array(La),this.skyLight=new Uint8Array(La),this.blockLight=new Uint8Array(La),this.biomes=new Uint8Array(le*Ee),this.heightMap=new Uint8Array(le*Ee)}getBlock(e,t,n){return Lr(e,t,n)?this.blocks[Lt(e,t,n)]:0}setBlockRaw(e,t,n,r){Lr(e,t,n)&&(this.blocks[Lt(e,t,n)]=r,this.modified=!0)}getSky(e,t,n){return t>=Ye?15:Lr(e,t,n)?this.skyLight[Lt(e,t,n)]:0}setSky(e,t,n,r){Lr(e,t,n)&&(this.skyLight[Lt(e,t,n)]=r)}getBlockLight(e,t,n){return Lr(e,t,n)?this.blockLight[Lt(e,t,n)]:0}setBlockLight(e,t,n,r){Lr(e,t,n)&&(this.blockLight[Lt(e,t,n)]=r)}getBiome(e,t){return this.biomes[t*le+e]}setBiome(e,t,n){this.biomes[t*le+e]=n}columnHeight(e,t){return this.heightMap[t*le+e]}recomputeHeight(e,t){for(let n=Ye-1;n>=0;n--)if(this.blocks[Lt(e,n,t)]!==0)return this.heightMap[t*le+e]=n,n;return this.heightMap[t*le+e]=0,0}recomputeAllHeights(){for(let e=0;e<Ee;e++)for(let t=0;t<le;t++)this.recomputeHeight(t,e)}topSolidY(e,t){for(let n=Ye-1;n>=0;n--){const r=this.blocks[Lt(e,n,t)];if(r!==0&&ft(r).solid)return n}return-1}forEachBlock(e){for(let t=0;t<Ye;t++)for(let n=0;n<Ee;n++)for(let r=0;r<le;r++){const s=this.blocks[Lt(r,t,n)];e(s,r,t,n)}}}const Kf=0,qf=1,qr=2,po=3,Qi=4,mo=5,go=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],wc=[[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],Yf=[[[0,0],[0,1],[1,1],[1,0]],[[0,0],[0,1],[1,1],[1,0]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]]],Vh=[0,1,0],Mc=[1,1,1,1],Ob=[[0,0,0],[0,1,0],[1,1,1],[1,0,1]],Bb=[[1,0,0],[1,1,0],[0,1,1],[0,0,1]],Wh=[[0,0],[0,1],[1,1],[1,0]];function il(){return{positions:[],normals:[],uvs:[],sky:[],block:[],ao:[],indices:[]}}function zb(i,e,t){if(i&&e)return .5;const n=(i?1:0)+(e?1:0)+(t?1:0);return n===0?1:n===1?.82:n===2?.66:.5}function rl(i){return{positions:new Float32Array(i.positions),normals:new Float32Array(i.normals),uvs:new Float32Array(i.uvs),sky:new Float32Array(i.sky),block:new Float32Array(i.block),ao:new Float32Array(i.ao),indices:new Uint32Array(i.indices)}}function Wa(i,e,t,n,r,s,a,o,l,c,h){const d=r%Xt,u=r/Xt|0,p=i.positions.length/3;for(let g=0;g<4;g++)i.positions.push(l+e[g][0],c+e[g][1],h+e[g][2]),i.normals.push(n[0],n[1],n[2]),i.uvs.push((d+t[g][0])/Xt,(u+t[g][1])/Xt),i.sky.push(s),i.block.push(a),i.ao.push(o[g]);i.indices.push(p,p+1,p+2,p,p+2,p+3)}const Xh=[1,1,1,1];function sl(i,e,t,n){return ft(i.getBlock(e,t,n)).opaque}function Gb(i,e,t,n,r,s){const a=go[e],o=a[0]!==0?0:a[1]!==0?1:2,l=o===0?1:0,c=o===2?1:2,h=t+a[0],d=n+a[1],u=r+a[2];for(let p=0;p<4;p++){const g=s[p][l]===0?-1:1,_=s[p][c]===0?-1:1,f=l===0?h+g:h,m=l===1?d+g:d,S=l===2?u+g:u,E=c===0?h+_:h,y=c===1?d+_:d,R=c===2?u+_:u;Xh[p]=zb(sl(i,f,m,S),sl(i,E,y,R),sl(i,h+(l===0?g:0)+(c===0?_:0),d+(l===1?g:0)+(c===1?_:0),u+(l===2?g:0)+(c===2?_:0)))}return Xh}function Hb(i,e,t,n,r,s,a,o,l,c,h,d){const u=Gb(e,t,a,o,l,wc[t]);Wa(i,wc[t],Yf[t],go[t],n,r,s,u,c,h,d)}const Vb=.1875;function Wb(i,e,t,n){return sn(i.getBlock(e-1,t,n))&&sn(i.getBlock(e+1,t,n))?!0:!(sn(i.getBlock(e,t,n-1))&&sn(i.getBlock(e,t,n+1)))}function Xb(i,e){const t=Vb;return i?e?[0,0,0,t,1,1]:[0,0,0,1,1,t]:e?[0,0,.5-t/2,1,1,.5+t/2]:[.5-t/2,0,0,.5+t/2,1,1]}function Kb(i,e,t,n,r,s,a,o,l,c){const[h,d,u,p,g,_]=t;for(let f=0;f<6;f++){const m=go[f],S=e.getSkyLight(r+m[0],s+m[1],a+m[2])/Pi,E=e.getBlockLight(r+m[0],s+m[1],a+m[2])/Pi,y=wc[f].map(([R,T,P])=>[R?p:h,T?g:d,P?_:u]);Wa(i,y,Yf[f],m,n(f),S,E,Mc,o,l,c)}}function qb(i,e,t,n,r,s,a){Wa(i,Ob,Wh,Vh,e,t,n,Mc,r,s,a),Wa(i,Bb,Wh,Vh,e,t,n,Mc,r,s,a)}function Yb(i,e,t){const n=il(),r=il(),s=il(),a=e.cx*le,o=e.cz*Ee;for(let l=0;l<Ye;l++)for(let c=0;c<Ee;c++)for(let h=0;h<le;h++){const d=e.blocks[Lt(h,l,c)];if(d===0)continue;const u=ft(d),p=a+h,g=o+c;if(d===C.DOOR_CLOSED||d===C.DOOR_OPEN){const f=Wb(i,p,l,g);Kb(n,i,Xb(d===C.DOOR_OPEN,f),m=>t(d,m),p,l,g,h,l,c);continue}if(u.render==="cross"){const f=i.getSkyLight(p,l,g)/Pi,m=i.getBlockLight(p,l,g)/Pi;qb(s,t(d,qr),f,m,h,l,c);continue}const _=u.render==="liquid"?r:n;for(let f=0;f<6;f++){const m=go[f],S=p+m[0],E=l+m[1],y=g+m[2],R=i.getBlock(S,E,y);if(R!==0){const v=ft(R);if(v.opaque||u.render==="liquid"&&Is(R)||u.render==="cube"&&R===d||u.render==="liquid"&&v.render==="cross")continue}const T=i.getSkyLight(S,E,y)/Pi,P=i.getBlockLight(S,E,y)/Pi;Hb(_,i,f,t(d,f),T,P,p,l,g,h,l,c)}}return{opaque:rl(n),water:rl(r),plants:rl(s)}}function $b(i){return i!==C.AIR&&!Is(i)}function $f(i,e,t,n,r,s,a,o){const l=Math.hypot(r,s,a);if(l===0||o<=0)return null;const c=r/l,h=s/l,d=a/l;let u=Math.floor(e),p=Math.floor(t),g=Math.floor(n);const _=c>0?1:c<0?-1:0,f=h>0?1:h<0?-1:0,m=d>0?1:d<0?-1:0,S=_===0?Number.POSITIVE_INFINITY:Math.abs(1/c),E=f===0?Number.POSITIVE_INFINITY:Math.abs(1/h),y=m===0?Number.POSITIVE_INFINITY:Math.abs(1/d),R=(A,D,J)=>J>0?D+1-A:J<0?A-D:Number.POSITIVE_INFINITY;let T=_===0?Number.POSITIVE_INFINITY:R(e,u,_)*S,P=f===0?Number.POSITIVE_INFINITY:R(t,p,f)*E,v=m===0?Number.POSITIVE_INFINITY:R(n,g,m)*y,M=qr,U=0;for(;U<=o;){const A=i.getBlock(u,p,g);if($b(A))return{x:u,y:p,z:g,id:A,face:M,distance:U};T<P&&T<v?(U=T,u+=_,T+=S,M=_>0?qf:Kf):P<v?(U=P,p+=f,P+=E,M=f>0?po:qr):(U=v,g+=m,v+=y,M=m>0?mo:Qi)}return null}function Zb(i,e,t,n,r){const s=Math.max(n.x,Math.min(i,n.x+1)),a=Math.max(n.y,Math.min(e,n.y+1)),o=Math.max(n.z,Math.min(t,n.z+1));return Math.hypot(i-s,t-o)<=r&&Math.abs(e-a)<=r}function Jb(i,e,t){const n=t.x-e.x,r=t.y-e.y,s=t.z-e.z,a=Math.hypot(n,r,s);return a===0?!0:$f(i,e.x,e.y,e.z,n,r,s,a)===null}const Qb=32,jb=40,ey=8,ty=1,ny=6,iy=.55,ry=1.45;function sy(i){return 1.1+i.size.w/2}function ay(i,e,t){return i.damage<=0&&!i.ranged?!1:i.category==="hostile"?e.isNight||e.light<ey:i.category==="neutral"?t:!1}function oy(i){return i.ranged?i.ranged.range:sy(i)}function ly(i,e,t){const n=i.def,r=i.provoked>0,s=i.hurtTime>0;if(e.playerAlive&&ay(n,e,r)){const a=i.state==="approach"||i.state==="attack",o=a?jb:Qb;if(e.distance<=o&&(e.canSee||a))return{state:e.distance<=oy(n)&&e.canSee?"attack":"approach"}}if(n.category==="passive"&&e.playerAlive){const a=n.fleeRadius??ny;if(s||i.state==="flee"&&i.stateTime<3&&e.distance<a*2)return{state:"flee",duration:3}}return i.state==="flee"||i.state==="approach"||i.state==="attack"?{state:"idle",duration:t.range(1,3)}:i.stateTime<i.stateDuration?{state:i.state}:i.state==="idle"?{state:"wander",heading:t.range(-Math.PI,Math.PI),duration:t.range(2,5)}:{state:"idle",duration:t.range(1,4)}}function cy(i,e){e.state!==i.state&&(i.state=e.state,i.stateTime=0),e.heading!==void 0&&(i.heading=e.heading),e.duration!==void 0&&(i.stateDuration=e.duration)}function uy(i){const e=i.def;switch(i.state){case"wander":return e.speed*iy;case"flee":return e.speed*ry;case"approach":return e.hostileSpeed;case"attack":return e.ranged?0:e.hostileSpeed*.5;default:return 0}}const Ot={OCEAN:0,BEACH:1,PLAINS:2,FOREST:3,DESERT:4,MOUNTAINS:5,SNOW_TAIGA:6},Xa=[{id:Ot.OCEAN,name:"ocean",topBlock:C.SAND,fillerBlock:C.SAND,fillerDepth:3,tree:"none",treeAttempts:0,grassDensity:0,flowerDensity:0,cactusDensity:0,boulderChance:0,campChance:0,snow:!1},{id:Ot.BEACH,name:"beach",topBlock:C.SAND,fillerBlock:C.SAND,fillerDepth:3,tree:"none",treeAttempts:0,grassDensity:0,flowerDensity:0,cactusDensity:0,boulderChance:.01,campChance:.004,snow:!1},{id:Ot.PLAINS,name:"plains",topBlock:C.GRASS,fillerBlock:C.DIRT,fillerDepth:3,tree:"sable",treeAttempts:2,grassDensity:.14,flowerDensity:.02,cactusDensity:0,boulderChance:.006,campChance:.006,snow:!1},{id:Ot.FOREST,name:"forest",topBlock:C.GRASS,fillerBlock:C.DIRT,fillerDepth:3,tree:"sable",treeAttempts:11,grassDensity:.18,flowerDensity:.03,cactusDensity:0,boulderChance:.01,campChance:.005,snow:!1},{id:Ot.DESERT,name:"desert",topBlock:C.SAND,fillerBlock:C.SAND,fillerDepth:4,tree:"dune",treeAttempts:1,grassDensity:0,flowerDensity:0,cactusDensity:.012,boulderChance:.004,campChance:.008,snow:!1},{id:Ot.MOUNTAINS,name:"mountains",topBlock:C.STONE,fillerBlock:C.STONE,fillerDepth:3,tree:"pine",treeAttempts:2,grassDensity:.03,flowerDensity:.004,cactusDensity:0,boulderChance:.03,campChance:.002,snow:!0},{id:Ot.SNOW_TAIGA,name:"snow_taiga",topBlock:C.SNOW_GRASS,fillerBlock:C.DIRT,fillerDepth:3,tree:"pine",treeAttempts:6,grassDensity:.04,flowerDensity:.004,cactusDensity:0,boulderChance:.012,campChance:.003,snow:!0}];function Pr(i){return Xa[i]??Xa[Ot.PLAINS]}const hy=24,dy=48,fy=72,py=24,my=11;function Zf(i,e,t,n,r){const s=i.getSkyLight(e,t,n);return Math.max(i.getBlockLight(e,t,n),r?Math.max(0,s-my):s)}function gy(i){let e=0,t=0;for(const n of i)n.def.category==="hostile"?t++:e++;return{passive:e,hostile:t,total:i.length}}function _y(i,e,t){return Xa[i.getBiome(e,t)]?.name??""}function xy(i,e,t,n,r){const s=Math.ceil(e.size.h);for(let a=0;a<s;a++){const o=i.getBlock(t,n+a,r);if(sn(o)||Is(o))return!1}return sn(i.getBlock(t,n-1,r))}function vy(i,e,t,n,r,s){return n<e.minY||n>e.maxY||!e.spawnBiome.includes("*")&&!e.spawnBiome.includes(_y(i,t,r))||!xy(i,e,t,n,r)?!1:Zf(i,t,n,r,s)<=e.spawnLightMax}function by(i,e,t,n){const r=t.range(0,Math.PI*2),s=t.range(hy,dy),a=Math.floor(e.x+Math.cos(r)*s),o=Math.floor(e.z+Math.sin(r)*s);if(!i.isBlockLoaded(a,o))return null;const l=i.highestSolidY(a,o)+1;if(!n)return{x:a,y:l,z:o};const c=Math.min(l-4,Ye-2);if(c<=4)return null;for(let h=0;h<6;h++){const d=t.intRange(4,c);if(!sn(i.getBlock(a,d,o))&&sn(i.getBlock(a,d-1,o)))return{x:a,y:d,z:o}}return null}function yy(i,e,t,n,r,s=Ns){if(n.total>=_b)return null;const a=n.hostile<xb,o=n.passive<vb,l=s.filter(u=>u.category==="hostile"?a:o);if(l.length===0)return null;const c=l[r.nextInt(l.length)],h=c.spawnUnderground&&(!c.spawnSurface||r.next()<.5),d=by(i,e,r,h);return!d||c.category==="passive"&&t||!vy(i,c,d.x,d.y,d.z,t)?null:{def:c,x:d.x+.5,y:d.y,z:d.z+.5}}function Sy(i,e,t){const n=Math.hypot(i.x-e.x,i.z-e.z);return n>fy?!0:i.def.category==="hostile"&&!t&&n>py}function al(i){return i.model==="wisp"}const wy=.5,ga=.5,My=20,Kh=6,Ey=4,Ty=7.5,qh=48,Ay=1;function Ry(i,e){const t=[];for(const n of i.drops){if(n.chance!==void 0&&e.next()>=n.chance)continue;const r=e.intRange(n.min,n.max);r>0&&t.push({item:n.item,count:r})}return t}class Cy{constructor(e){L(this,"entities",[]);L(this,"corpses",[]);L(this,"nextId",1);L(this,"playerHits",new WeakSet);L(this,"spawnTimer",0);L(this,"aiCursor",0);L(this,"spawningEnabled",!0);this.rng=e}create(e,t,n,r){const s={id:this.nextId++,def:e,x:t,y:n,z:r,vx:0,vy:0,vz:0,yaw:this.rng.range(-Math.PI,Math.PI),health:e.health,state:"idle",stateTime:0,stateDuration:this.rng.range(.5,2),heading:0,attackCooldown:0,hurtTime:0,provoked:0,onGround:!1,age:0,walkPhase:0,burnTimer:0};return this.entities.push(s),s}tick(e,t,n,r={}){for(let o=this.corpses.length-1;o>=0;o--)this.corpses[o].deadAge+=n,this.corpses[o].deadAge>.9&&this.corpses.splice(o,1);if(this.spawnTimer+=n,this.spawningEnabled&&this.spawnTimer>=wy){this.spawnTimer=0;const o=yy(e,t,e.isNight,gy(this.entities),this.rng);o&&this.create(o.def,o.x,o.y,o.z)}const s=this.entities.length,a=new Set;for(let o=0;o<Math.min(s,qh);o++)a.add(this.entities[(this.aiCursor+o)%s]);this.aiCursor=s>0?(this.aiCursor+qh)%s:0;for(let o=this.entities.length-1;o>=0;o--){const l=this.entities[o];if(Sy(l,t,e.isNight)){this.entities.splice(o,1);continue}e.isBlockLoaded(Math.floor(l.x),Math.floor(l.z))&&(this.update(e,l,t,n,a.has(l),r),l.health<=0&&this.kill(o,r))}}damage(e,t,n,r){if(e.health<=0||e.hurtTime>ga*.5)return;this.playerHits.add(e),e.health-=t,e.hurtTime=ga,e.provoked=My;const s=e.x-n,a=e.z-r,o=Math.hypot(s,a)||1;e.vx=s/o*Kh,e.vz=a/o*Kh,e.vy=Math.max(e.vy,Ey)}raycast(e,t,n){let r=null;for(const s of this.entities){const a=s.def.size.w/2,o=Ly(e,t,s.x-a,s.y,s.z-a,s.x+a,s.y+s.def.size.h,s.z+a);o===null||o>n||(!r||o<r.distance)&&(r={entity:s,distance:o})}return r}clear(){this.entities.length=0}toJSON(){return this.entities.map(e=>({type:e.def.id,x:e.x,y:e.y,z:e.z,yaw:e.yaw,health:e.health}))}load(e){if(this.clear(),!!Array.isArray(e))for(const t of e){if(!t||typeof t!="object")continue;const n=t,r=Ns.find(a=>a.id===n.type);if(!r||![n.x,n.y,n.z].every(a=>typeof a=="number"&&Number.isFinite(a)))continue;const s=this.create(r,n.x,n.y,n.z);typeof n.yaw=="number"&&(s.yaw=n.yaw),typeof n.health=="number"&&n.health>0&&(s.health=Math.min(r.health,n.health))}}kill(e,t){const[n]=this.entities.splice(e,1);n.deadAge=0,n.hurtTime=1,this.corpses.push(n),t.onKill?.(n,this.playerHits.has(n));for(const r of Ry(n.def,this.rng))t.dropLoot?.(r,n.x,n.y+.5,n.z)}update(e,t,n,r,s,a){const o=t.def;t.age+=r,t.stateTime+=r,t.hurtTime=Math.max(0,t.hurtTime-r),t.provoked=Math.max(0,t.provoked-r),t.attackCooldown=Math.max(0,t.attackCooldown-r);const l=n.x-t.x,c=n.z-t.z,h=Math.hypot(l,n.y-t.y,c);if(s){const _=Math.floor(t.x),f=Math.floor(t.y+o.size.h*.5),m=Math.floor(t.z),S={x:t.x,y:t.y+o.size.h*.85,z:t.z},E={x:n.x,y:n.y+n.eyeHeight,z:n.z},y={distance:h,canSee:h<40&&Jb(e,S,E),light:Zf(e,_,f,m,e.isNight),isNight:e.isNight,playerAlive:n.alive};cy(t,ly(t,y,this.rng))}o.burnsInDaylight&&!e.isNight&&e.getSkyLight(Math.floor(t.x),Math.floor(t.y+o.size.h),Math.floor(t.z))>=15&&(t.burnTimer+=r,t.burnTimer>=1&&(t.burnTimer-=1,t.health-=Ay,t.hurtTime=ga));let d=t.heading;(t.state==="approach"||t.state==="attack")&&(d=Math.atan2(l,c)),t.state==="flee"&&(d=Math.atan2(-l,-c));const u=uy(t);if(!(t.hurtTime>ga*.6)){const _=Math.min(1,r*8);t.vx+=(Math.sin(d)*u-t.vx)*_,t.vz+=(Math.cos(d)*u-t.vz)*_}if(u>0&&(t.yaw=d),al(o)){const _=t.state==="approach"||t.state==="attack"?n.y+1:e.highestSolidY(Math.floor(t.x),Math.floor(t.z))+3;t.vy+=(Math.sign(_-t.y)*Math.min(2,Math.abs(_-t.y))-t.vy)*Math.min(1,r*3)}else t.vy=Math.max(Yc,t.vy+Xr*r);const p=Xf(e,t.x,t.y,t.z,t.vx*r,t.vy*r,t.vz*r,{width:o.size.w,height:o.size.h,stepHeight:t.onGround?.55:0});p.hitWall&&p.onGround&&u>0&&!al(o)?t.vy=Ty:p.onGround&&t.vy<0&&(t.vy=0),p.hitCeiling&&t.vy>0&&(t.vy=0),p.inWater&&!al(o)&&(t.vy=Math.max(t.vy,1.5));const g=Math.hypot(p.x-t.x,p.z-t.z);if(t.walkPhase+=g*2.4,t.x=p.x,t.y=p.y,t.z=p.z,t.onGround=p.onGround,t.state==="attack"&&t.attackCooldown<=0&&n.alive){t.attackCooldown=o.ranged?o.ranged.cooldown:ty;const _=Math.hypot(l,c)||1;if(o.ranged){if(o.ranged.damage>0){const f={x:t.x,y:t.y+o.size.h*.85,z:t.z},m={x:n.x-f.x,y:n.y+n.eyeHeight-f.y,z:n.z-f.z};a.shootProjectile?a.shootProjectile(f,m,o.ranged.speed,o.ranged.damage):a.damagePlayer?.(o.ranged.damage,t,l/_,c/_)}}else o.damage>0&&a.damagePlayer?.(o.damage,t,l/_,c/_)}}}function Ly(i,e,t,n,r,s,a,o){let l=0,c=Number.POSITIVE_INFINITY;const h=[[i.x,e.x,t,s],[i.y,e.y,n,a],[i.z,e.z,r,o]];for(const[d,u,p,g]of h){if(Math.abs(u)<1e-12){if(d<p||d>g)return null;continue}let _=(p-d)/u,f=(g-d)/u;if(_>f&&([_,f]=[f,_]),l=Math.max(l,_),c=Math.min(c,f),l>c)return null}return l}function Py(i){let e=i|0;return e=Math.imul(e^e>>>16,73244475),e=Math.imul(e^e>>>16,73244475),(e^e>>>16)>>>0}function ws(i,e,t=0){let n=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435769);return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),(n^n>>>16)>>>0}function Ec(i,e,t,n=0){let r=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,461845907)^Math.imul(n|0,2654435769);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),(r^r>>>16)>>>0}function Iy(i,e,t=0){return ws(i,e,t)/4294967296}function Yh(i,e,t,n=0){return Ec(i,e,t,n)/4294967296}class ji{constructor(e){L(this,"state");this.state=e>>>0,this.state===0&&(this.state=2654435769)}next(){let e=this.state+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}nextInt(e){return Math.floor(this.next()*e)}range(e,t){return e+this.next()*(t-e)}intRange(e,t){return e+Math.floor(this.next()*(t-e+1))}chance(e){return this.next()<e}pick(e){return e[this.nextInt(e.length)]}shuffle(e){for(let t=e.length-1;t>0;t--){const n=this.nextInt(t+1),r=e[t];e[t]=e[n],e[n]=r}return e}}const tu=[];let Jf=0;function lt(i,e,t,n=1,r="table"){const s={type:"shaped",id:`r${Jf++}`,pattern:i,key:e,result:{item:t,count:n},station:r};return tu.push(s),s}function Qt(i,e,t=1,n="hand"){const r={type:"shapeless",id:`r${Jf++}`,ingredients:i,result:{item:e,count:t},station:n};return tu.push(r),r}for(const i of["log","log_pine","log_dune"])Qt([i],"planks",4,"hand");lt(["P","P"],{P:"planks"},"stick",4,"hand");lt(["PP","PP"],{P:"planks"},"crafting_table",1,"hand");lt(["CCC","C C","CCC"],{C:"cobblestone"},"furnace",1);lt(["PPP","P P","PPP"],{P:"planks"},"chest",1);lt(["P P","PPP","P P"],{P:"planks"},"door_closed",3);lt(["C","S"],{C:"coal",S:"stick"},"torch",4);lt(["C","S"],{C:"charcoal",S:"stick"},"torch",4);lt([" S ","SCS","SSS"],{S:"stick",C:"coal"},"campfire",1);lt(["WWW","PPP"],{W:"wool",P:"planks"},"bed",1);lt(["BB","BB"],{B:"brick"},"bricks",1);lt(["SS","SS"],{S:"stone"},"stone_bricks",4);lt(["SS","SS"],{S:"sandstone"},"sandstone_bricks",4);lt(["SS","SS"],{S:"understone"},"understone_bricks",4);lt(["SS","SS"],{S:"emberstone"},"emberstone_bricks",4);lt(["SS","SS"],{S:"rustrock"},"rustrock_bricks",4);Qt(["cobblestone","tall_grass"],"mossy_stone",1);lt([" D ","DGD"," D "],{D:"ember_dust",G:"glass"},"emberlight",1);lt(["I I"," T ","I I"],{I:"ferrite_ingot",T:"torch"},"ferro_lantern",1);const Dy={pickaxe:{pattern:["MMM"," S "," S "],station:"table"},axe:{pattern:["MM ","MS "," S "],station:"table"},shovel:{pattern:[" M "," S "," S "],station:"hand"},hoe:{pattern:["MM "," S "," S "],station:"table"},sword:{pattern:[" M "," M "," S "],station:"hand"}},Ny={wood:"planks",stone:"cobblestone",ferrite:"ferrite_ingot",aurum:"aurum_ingot",aetherite:"aetherite_gem"};for(const[i,e]of Object.entries(Ny))for(const[t,n]of Object.entries(Dy))lt(n.pattern,{M:e,S:"stick"},`${i}_${t}`,1,n.station);lt(["I "," I"],{I:"ferrite_ingot"},"ferrite_shears",1);lt(["S T","S T","S T"],{S:"stick",T:"string"},"bow",1);lt(["F","S","H"],{F:"feather",S:"stick",H:"stone_shard"},"arrow",4);const ky={head:["MMM","M M"],chest:["M M","MMM","MMM"],legs:["MMM","M M","M M"],feet:["M M","M M"]},Uy={leather:"leather",ferrite:"ferrite_ingot",aurum:"aurum_ingot",aetherite:"aetherite_gem"};for(const[i,e]of Object.entries(Uy))for(const[t,n]of Object.entries(ky))lt(n,{M:e},`${i}_${t}`,1);Qt(["string","leather"],"name_tag",1);Qt(["bone"],"ground_bone",3,"hand");lt(["WWW"],{W:"wheat"},"bread",1,"hand");Qt(["wool","flower_red"],"wool_red",1);Qt(["wool","flower_blue"],"wool_blue",1);Qt(["wool","flower_yellow"],"wool_yellow",1);Qt(["wool","cactus"],"wool_green",1);Qt(["wool","coal"],"wool_black",1);Qt(["cobblestone","flower_red"],"rosestone",2);Qt(["cobblestone","sand"],"palestone",2);lt(["WWW","WWW","WWW"],{W:"wheat"},"straw_bale",1);Qt(["straw_bale"],"wheat",9);lt(["I I"," I "],{I:"ferrite_ingot"},"bucket",1);lt(["CCC","CCC","CCC"],{C:"coal"},"coal_block",1);Qt(["coal_block"],"coal",9);lt(["III","III","III"],{I:"ferrite_ingot"},"ferrite_block",1);Qt(["ferrite_block"],"ferrite_ingot",9);lt(["III","III","III"],{I:"aurum_ingot"},"aurum_block",1);Qt(["aurum_block"],"aurum_ingot",9);lt(["III","III","III"],{I:"copper_ingot"},"copper_block",1);Qt(["copper_block"],"copper_ingot",9);lt(["GGG","GGG","GGG"],{G:"aetherite_gem"},"crystal_block",1);Qt(["crystal_block"],"aetherite_gem",9);const Cs=tu,nu=[{input:"raw_ferrite",output:"ferrite_ingot",count:1,seconds:10},{input:"raw_copper",output:"copper_ingot",count:1,seconds:10},{input:"raw_aurum",output:"aurum_ingot",count:1,seconds:10},{input:"sand",output:"glass",count:1,seconds:10},{input:"clay_ball",output:"brick",count:1,seconds:10},{input:"cobblestone",output:"stone",count:1,seconds:10},{input:"cobbled_understone",output:"understone",count:1,seconds:10},{input:"raw_meat",output:"cooked_meat",count:1,seconds:12},{input:"log",output:"charcoal",count:1,seconds:12},{input:"log_pine",output:"charcoal",count:1,seconds:12},{input:"log_dune",output:"charcoal",count:1,seconds:12}];function _o(i){return nu.find(e=>e.input===i)}const Ka=0,Tc=1,qa=2,Fy=.5;function Oy(){return{kind:"furnace",slots:[null,null,null],burnLeft:0,burnTotal:0,progress:0}}function Ac(i){return i.burnLeft>0}function By(i){const e=i.slots[Ka];if(!e)return!1;const t=_o(e.item);if(!t)return!1;const n=i.slots[qa];return n?n.item===t.output&&n.count+t.count<=Ds(n.item):!0}function zy(i){const e=i.slots[Ka];return e?_o(e.item)?.seconds??0:0}function $h(i,e){const t=i[e];t&&(i[e]=t.count>1?{item:t.item,count:t.count-1}:null)}function Gy(i,e){const t=By(i);if(i.burnLeft<=0&&t){const a=i.slots[Tc],o=a?Qc(a.item):0;o>0&&($h(i.slots,Tc),i.burnLeft=o,i.burnTotal=o)}if(i.burnLeft<=0){i.progress=Math.max(0,i.progress-e*2);return}if(i.burnLeft=Math.max(0,i.burnLeft-e),!t){i.progress=0;return}i.progress+=e;const n=i.slots[Ka],r=n?_o(n.item):void 0;if(!r||i.progress<r.seconds)return;i.progress=0,$h(i.slots,Ka);const s=i.slots[qa];i.slots[qa]=s?{item:s.item,count:s.count+r.count}:{item:r.output,count:r.count}}function Hy(i,e){const t=Ac(i);let n=Math.max(0,e);for(;n>1e-9;){const s=Math.min(n,Fy);Gy(i,s),n-=s}const r=Ac(i);return{lit:r,changed:r!==t}}function Vy(i,e){return i===Tc?Qc(e.item)>0:i===qa?!1:_o(e.item)!==void 0}function Wy(i){const e=i.burnTotal>0?Math.round(i.burnLeft/i.burnTotal*100):0,t=zy(i),n=t>0?Math.round(i.progress/t*100):0;return{lit:Ac(i),fuel:e,smelt:n}}const Qf=27;function Xy(i){if(!i||typeof i!="object")return null;const e=i;if(typeof e.item!="string"||typeof e.count!="number"||e.count<=0)return null;const t={item:e.item,count:Math.floor(e.count)};return typeof e.durability=="number"&&(t.durability=e.durability),t}function Zh(i,e){const t=Array.isArray(i)?i:[],n=[];for(let r=0;r<e;r++)n.push(Xy(t[r]));return n}function ol(i){return typeof i=="number"&&Number.isFinite(i)&&i>0?i:0}function ll(i,e,t){return`${i},${e},${t}`}function Ky(i){return i==="furnace"?Oy():{kind:"chest",slots:new Array(Qf).fill(null)}}class Ya{constructor(){L(this,"states",new Map)}get size(){return this.states.size}get(e,t,n){return this.states.get(ll(e,t,n))}open(e,t,n,r){const s=ll(t,n,r),a=this.states.get(s);if(a&&a.kind===e)return a;const o=Ky(e);return this.states.set(s,o),o}remove(e,t,n){const r=ll(e,t,n),s=this.states.get(r);return s?(this.states.delete(r),s.slots.filter(a=>a!==null)):[]}*furnaces(){for(const[e,t]of this.states){if(t.kind!=="furnace")continue;const[n,r,s]=e.split(",").map(Number);yield[n,r,s,t]}}toJSON(){return[...this.states.entries()].sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>({key:e,state:JSON.parse(JSON.stringify(t))}))}static fromJSON(e){const t=new Ya;if(!Array.isArray(e))return t;for(const n of e){if(!n||typeof n!="object")continue;const{key:r,state:s}=n;if(typeof r!="string"||!/^-?\d+,-?\d+,-?\d+$/.test(r)||!s||typeof s!="object")continue;const a=s;a.kind==="chest"?t.states.set(r,{kind:"chest",slots:Zh(a.slots,Qf)}):a.kind==="furnace"&&t.states.set(r,{kind:"furnace",slots:Zh(a.slots,3),burnLeft:ol(a.burnLeft),burnTotal:ol(a.burnTotal),progress:ol(a.progress)})}return t}}const qy=.4,Yy=.75,Jh=.125;function $y(i,e){const t=ft(i);if(t.drops==="none")return[];if(t.drops==="self"){const r=eu(i);return r?[{item:r,count:1}]:[]}const n=[];for(const r of t.drops){if(r.chance!==void 0&&e.next()>=r.chance)continue;const s=e.intRange(r.min,r.max);s>0&&Ji(r.item)&&n.push({item:r.item,count:s})}return n}class Zy{constructor(){L(this,"drops",[])}spawn(e,t,n,r,s=2.5,a=qy){if(e.count<=0)return;const o={item:e.item,count:e.count,x:t,y:n,z:r,vy:s,age:0,pickupDelay:a};e.durability!==void 0&&(o.durability=e.durability),this.drops.push(o)}tick(e,t,n,r){for(const s of this.drops)s.age+=t,s.pickupDelay=Math.max(0,s.pickupDelay-t),!(n&&s.pickupDelay<=0&&this.attract(s,n,t))&&this.fall(e,s,t);this.merge();for(let s=this.drops.length-1;s>=0;s--){const a=this.drops[s];if(a.age>=bb){this.drops.splice(s,1);continue}if(!n||a.pickupDelay>0)continue;const o=a.x-n.x,l=a.y-(n.y+Ha/2),c=a.z-n.z;if(o*o+l*l+c*c>Bh*Bh)continue;const h={item:a.item,count:a.count};a.durability!==void 0&&(h.durability=a.durability);const d=r(h);d?a.count=d.count:this.drops.splice(s,1)}}clear(){this.drops.length=0}attract(e,t,n){const r=t.x-e.x,s=t.y+Ha/2-e.y,a=t.z-e.z,o=Math.hypot(r,s,a);if(o>Ab||o<1e-6)return!1;const l=Math.min(o,Rb*n)/o;return e.x+=r*l,e.y+=s*l,e.z+=a*l,e.vy=0,!0}fall(e,t,n){t.vy=Math.max(Yc,t.vy+Xr*n);const r=t.y+t.vy*n,s=Math.floor(r-Jh);if(t.vy<=0&&sn(e.getBlock(Math.floor(t.x),s,Math.floor(t.z)))){t.y=s+1+Jh,t.vy=0;return}t.y=r}merge(){for(let e=0;e<this.drops.length;e++){const t=this.drops[e];if(!(Kr(t.item)>0))for(let n=this.drops.length-1;n>e;n--){const r=this.drops[n];if(r.item!==t.item||Math.hypot(t.x-r.x,t.y-r.y,t.z-r.z)>Yy)continue;const s=Ds(t.item)-t.count;if(s<=0)break;const a=Math.min(s,r.count);t.count+=a,t.age=Math.min(t.age,r.age),r.count-=a,r.count<=0&&this.drops.splice(n,1)}}}}const Jy=4,Qy=.6,jy=.25,eS=.3,tS={tree_sable:{log:C.LOG,leaves:C.LEAVES,shape:"round",minTrunk:4,maxTrunk:5},tree_pine:{log:C.LOG_PINE,leaves:C.LEAVES_PINE,shape:"cone",minTrunk:6,maxTrunk:8},tree_dune:{log:C.LOG_DUNE,leaves:C.LEAVES_DUNE,shape:"flat",minTrunk:3,maxTrunk:4}};function iu(i){const e=ft(i).growth;return e!==void 0&&e.crop==="wheat"}function nS(i,e,t,n,r=Jy){for(let s=0;s<=1;s++)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++)if(i.getBlock(e+o,t+s,n+a)===C.WATER)return!0;return!1}function iS(i,e,t,n){const r=i.getBlock(e,t,n);if(r!==C.FARMLAND&&r!==C.FARMLAND_WET)return r;if(sn(i.getBlock(e,t+1,n)))return i.setBlock(e,t,n,C.DIRT),C.DIRT;const s=nS(i,e,t,n)?C.FARMLAND_WET:C.FARMLAND;return s!==r&&i.setBlock(e,t,n,s),s}function ru(i,e,t,n,r=1){let s=i.getBlock(e,t,n),a=!1;for(let o=0;o<r;o++){const l=ft(s).growth?.next;if(l==null)break;s=l,a=!0}return a&&i.setBlock(e,t,n,s),a}function rS(i,e,t,n,r){return!iu(i.getBlock(e,t,n))||i.getBlock(e,t-1,n)!==C.FARMLAND_WET||r.next()>=Qy?!1:ru(i,e,t,n)}function hs(i,e,t,n,r){if(t<1||t>=Ye)return;const s=i.getBlock(e,t,n);(s===C.AIR||s===C.TALL_GRASS||ft(s).render==="cross")&&i.setBlock(e,t,n,r)}function jf(i,e,t,n,r){const s=ft(i.getBlock(e,t,n)),a=s.saplingOf?tS[s.saplingOf]:void 0;if(!a)return!1;const o=r.intRange(a.minTrunk,a.maxTrunk);if(t+o+3>=Ye)return!1;for(let c=1;c<=o+1;c++){const h=i.getBlock(e,t+c,n);if(h!==C.AIR&&ft(h).render!=="cross")return!1}i.setBlock(e,t,n,a.log);for(let c=1;c<o;c++)i.setBlock(e,t+c,n,a.log);const l=t+o;if(a.shape==="round")for(let c=-2;c<=1;c++){const h=c<=-1?2:1;for(let d=-h;d<=h;d++)for(let u=-h;u<=h;u++)h===2&&Math.abs(d)===2&&Math.abs(u)===2||hs(i,e+d,l+c,n+u,a.leaves)}else if(a.shape==="cone"){let c=0;for(let h=l;h>=t+2;h--){for(let d=-c;d<=c;d++)for(let u=-c;u<=c;u++)Math.abs(d)+Math.abs(u)>c+1||hs(i,e+d,h,n+u,a.leaves);c=(c+1)%3}}else{for(let c=-2;c<=2;c++)for(let h=-2;h<=2;h++)Math.abs(c)===2&&Math.abs(h)===2||hs(i,e+c,l,n+h,a.leaves);for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++)hs(i,e+c,l+1,n+h,a.leaves)}return hs(i,e,l+1,n,a.leaves),!0}function sS(i,e,t,n,r){const s=i.getBlock(e,t,n);return iu(s)||s===C.DEWBERRY_EMPTY?ru(i,e,t,n,r.intRange(1,2)):ft(s).saplingOf?r.next()<.45?jf(i,e,t,n,r):!0:!1}function aS(i,e,t,n,r){const s=i.getBlock(e,t,n);if(s===C.FARMLAND||s===C.FARMLAND_WET){iS(i,e,t,n);return}if(iu(s)){rS(i,e,t,n,r);return}if(s===C.DEWBERRY_EMPTY){r.next()<eS&&ru(i,e,t,n);return}ft(s).saplingOf&&r.next()<jy&&jf(i,e,t,n,r)}const oS={[Kf]:[1,0,0],[qf]:[-1,0,0],[qr]:[0,1,0],[po]:[0,-1,0],[Qi]:[0,0,1],[mo]:[0,0,-1]},lS={farmland_wet:"farmland"};function cS(i){return i==="seeds"?C.WHEAT_0:i==="water_bucket"?C.WATER:jc(i)?Rs(i):-1}function ep(i){return Ib.has(i)}function tp(i){if(i.id!==C.AIR&&ep(i.id))return{x:i.x,y:i.y,z:i.z};const[e,t,n]=oS[i.face]??[0,1,0];return{x:i.x+e,y:i.y+t,z:i.z+n}}function uS(i,e){const t=Pf/2;return i.x<e.x+t&&i.x+1>e.x-t&&i.z<e.z+t&&i.z+1>e.z-t&&i.y<e.y+Ha&&i.y+1>e.y}function hS(i){const e=ft(i).name;return lS[e]??e}function np(i,e,t){const n=ft(t),r=i.getBlock(e.x,e.y-1,e.z);return Pb.has(t)&&t!==C.DEWBERRY_EMPTY?r===C.FARMLAND||r===C.FARMLAND_WET?null:"wrong-soil":n.plantedOn?n.plantedOn.includes(hS(r))?null:"wrong-soil":n.needsSupport&&!sn(r)?"no-support":null}function dS(i,e,t,n){const r=cS(t);if(r<0||r===C.AIR)return{ok:!1,reason:"not-placeable"};const s=tp(e);if(s.y<1||s.y>=Ye)return{ok:!1,reason:"out-of-world"};if(!ep(i.getBlock(s.x,s.y,s.z)))return{ok:!1,reason:"occupied"};const a=np(i,s,r);if(a)return{ok:!1,reason:a};if(sn(r)&&uS(s,n))return{ok:!1,reason:"player"};i.setBlock(s.x,s.y,s.z,r);const o=t==="water_bucket"?{item:"bucket",count:1}:null;return{ok:!0,x:s.x,y:s.y,z:s.z,blockId:r,give:o}}function fS(i,e,t){if(gi(t)?.kind==="hoe"){const n=i.getBlock(e.x,e.y+1,e.z);return(e.id===C.GRASS||e.id===C.DIRT)&&!sn(n)?(i.setBlock(e.x,e.y,e.z,C.FARMLAND),{ok:!0,x:e.x,y:e.y,z:e.z,consume:!1,give:null,wear:1}):{ok:!1}}if(t==="bucket"){const n=tp(e);return i.getBlock(n.x,n.y,n.z)!==C.WATER?{ok:!1}:(i.setBlock(n.x,n.y,n.z,C.AIR),{ok:!0,...n,consume:!0,give:{item:"water_bucket",count:1},wear:0})}return{ok:!1}}function pS(i,e,t){const n=i.getBlock(t.x,t.y,t.z);switch(ft(n).interactive){case"door":{const r=n===C.DOOR_CLOSED;return i.setBlock(t.x,t.y,t.z,r?C.DOOR_OPEN:C.DOOR_CLOSED),{kind:"door",open:r}}case"crafting":return{kind:"crafting"};case"chest":return{kind:"container",state:e.open("chest",t.x,t.y,t.z),at:t};case"furnace":return{kind:"container",state:e.open("furnace",t.x,t.y,t.z),at:t};case"fume":return{kind:"fume",at:t};case"bed":{const r={x:t.x+.5,y:t.y+1,z:t.z+.5};return i.isNight?(i.skipToMorning(),{kind:"bed",slept:!0,spawn:r}):{kind:"bed",slept:!1,spawn:r}}default:return null}}function mS(i,e,t,n){const r=[];let s=t+1;for(let a=0;a<8;a++,s++){const o=i.getBlock(e,s,n),l=ft(o);if(!l.needsSupport&&!l.plantedOn||!np(i,{x:e,y:s,z:n},o))break;i.setBlock(e,s,n,C.AIR),r.push({x:e,y:s,z:n,id:o})}return r}const cl=["head","chest","legs","feet"],gS=20;function _S(i,e,t){if(i<=0||t<=0)return 0;const n=Math.max(i/5,i-t/(e+8));return t*(Math.max(0,Math.min(gS,n))/25)}class $a{constructor(){L(this,"slots",cl.map(()=>null))}get points(){let e=0;for(const t of this.slots)t&&(e+=ma(t.item)?.points??0);return e}get toughness(){let e=0;for(const t of this.slots)t&&(e+=ma(t.item)?.toughness??0);return e}accepts(e,t){return ma(t.item)?.slot===cl[e]}wear(){for(let e=0;e<this.slots.length;e++){const t=this.slots[e];if(!t)continue;const n=Kr(t.item);if(n<=0)continue;const r=(t.durability??n)-1;this.slots[e]=r<=0?null:{item:t.item,count:1,durability:r}}}clear(){for(let e=0;e<this.slots.length;e++)this.slots[e]=null}toJSON(){return{slots:this.slots.map(e=>e?e.durability===void 0?{item:e.item,count:1}:{item:e.item,count:1,durability:e.durability}:null)}}static fromJSON(e){const t=new $a;if(!e||typeof e!="object")return t;const n=e.slots;if(!Array.isArray(n))return t;for(let r=0;r<t.slots.length;r++){const s=n[r];if(!s||typeof s.item!="string")continue;const a=ma(s.item);if(!a||a.slot!==cl[r])continue;const o=typeof s.durability=="number"&&Number.isFinite(s.durability)?Math.max(1,Math.min(a.durability,Math.floor(s.durability))):void 0;t.slots[r]=o===void 0?{item:s.item,count:1}:{item:s.item,count:1,durability:o}}return t}}function Rc(i,e,t){return Number.isFinite(i)?Math.max(e,Math.min(t,Math.floor(i))):e}function ul(i){const e=Ji(i);return e?e.tool?mb:e.stackSize:$c}function kn(i,e,t){const n=Kr(i);if(n<=0)return{item:i,count:e};const r=t===void 0?n:Rc(t,1,n);return{item:i,count:e,durability:r}}function Qh(i){return kn(i.item,i.count,i.durability)}class Za{constructor(){L(this,"slots");L(this,"hotbarIndex");this.slots=new Array(pb).fill(null),this.hotbarIndex=0}get selected(){return this.slots[this.hotbarIndex]??null}get selectedIndex(){return this.hotbarIndex}set selectedIndex(e){this.hotbarIndex=Rc(e,0,Jt-1)}add(e){if(!Number.isFinite(e.count)||e.count<=0)return null;const t=ul(e.item),n=Kr(e.item)>0;let r=Math.floor(e.count);if(!n)for(let s=0;s<this.slots.length&&r>0;s++){const a=this.slots[s];if(!a||a.item!==e.item)continue;const o=t-a.count;if(o<=0)continue;const l=Math.min(o,r);this.slots[s]={item:a.item,count:a.count+l},r-=l}for(let s=0;s<this.slots.length&&r>0;s++){if(this.slots[s]!==null)continue;const a=Math.min(t,r);this.slots[s]=kn(e.item,a,e.durability),r-=a}return r<=0?null:kn(e.item,r,e.durability)}removeAt(e,t){const n=this.stackAt(e);if(!n||!Number.isFinite(t)||t<=0)return null;const r=Math.min(Math.floor(t),n.count);return r<=0?null:(this.slots[e]=r===n.count?null:kn(n.item,n.count-r,n.durability),kn(n.item,r,n.durability))}swap(e,t){if(!this.inBounds(e)||!this.inBounds(t)||e===t)return!1;const n=this.slots[e];return this.slots[e]=this.slots[t],this.slots[t]=n,!0}split(e){const t=this.stackAt(e);if(!t||t.count<2)return null;let n=-1;for(let a=0;a<this.slots.length;a++)if(a!==e&&this.slots[a]===null){n=a;break}if(n<0)return null;const r=Math.floor(t.count/2),s=kn(t.item,r,t.durability);return this.slots[e]=kn(t.item,t.count-r,t.durability),this.slots[n]=s,s}moveTo(e,t){if(!this.inBounds(e)||!this.inBounds(t)||e===t)return!1;const n=this.slots[e];if(!n)return!1;const r=this.slots[t];if(!r)return this.slots[t]=Qh(n),this.slots[e]=null,!0;if(r.item!==n.item)return!1;const s=ul(r.item)-r.count;if(s<=0)return!1;const a=Math.min(s,n.count);return this.slots[t]=kn(r.item,r.count+a,r.durability),this.slots[e]=a===n.count?null:kn(n.item,n.count-a,n.durability),!0}count(e){let t=0;for(const n of this.slots)n&&n.item===e&&(t+=n.count);return t}consume(e,t){if(!Number.isFinite(t))return!1;const n=Math.floor(t);if(n<=0)return!0;if(this.count(e)<n)return!1;let r=n;for(let s=0;s<this.slots.length&&r>0;s++){const a=this.slots[s];if(!a||a.item!==e)continue;const o=Math.min(a.count,r);this.slots[s]=o===a.count?null:kn(a.item,a.count-o,a.durability),r-=o}return!0}damage(e,t=1){const n=this.stackAt(e);if(!n||!Number.isFinite(t)||t<=0)return!1;const r=Kr(n.item);if(r<=0)return!1;const s=(n.durability??r)-Math.floor(t);return s<=0?(this.slots[e]=null,!0):(this.slots[e]={item:n.item,count:n.count,durability:s},!1)}toJSON(){return{slots:this.slots.map(e=>e?Qh(e):null),hotbarIndex:this.hotbarIndex}}static fromJSON(e){const t=new Za,n=Array.isArray(e?.slots)?e.slots:[];for(let r=0;r<t.slots.length;r++){const s=n[r];if(!s||typeof s.item!="string"||typeof s.count!="number")continue;const a=Math.min(Math.floor(s.count),ul(s.item));if(a<=0)continue;const o=typeof s.durability=="number"?s.durability:void 0;t.slots[r]=kn(s.item,a,o)}return t.hotbarIndex=Rc(e?.hotbarIndex??0,0,Jt-1),t}stackAt(e){return this.inBounds(e)?this.slots[e]:null}inBounds(e){return Number.isInteger(e)&&e>=0&&e<this.slots.length}}const xS=[{item:"bread",min:1,max:3,chance:.9},{item:"coal",min:2,max:6,chance:.8},{item:"stick",min:3,max:8,chance:.7},{item:"arrow",min:4,max:10,chance:.5},{item:"leather",min:1,max:2,chance:.4},{item:"ferrite_ingot",min:1,max:2,chance:.25},{item:"apple",min:1,max:2,chance:.35},{item:"torch",min:2,max:4,chance:.3}];function vS(i){const e=[];for(const t of xS){if(i.next()>=t.chance)continue;const n=i.intRange(t.min,t.max);n>0&&e.push({item:t.item,count:n})}return e}const bS=.3,yS=5,SS=.25;class wS{constructor(){L(this,"list",[])}get count(){return this.list.length}shoot(e,t,n,r,s=!1){const a=Math.hypot(t.x,t.y,t.z)||1,o={x:e.x,y:e.y,z:e.z,vx:t.x/a*n,vy:t.y/a*n,vz:t.z/a*n,damage:r,life:yS,hostile:s};return this.list.push(o),o}tick(e,t,n){const r=[];for(let s=this.list.length-1;s>=0;s--){const a=this.list[s];if(a.life-=t,a.life<=0){this.list.splice(s,1);continue}a.vy+=Xr*bS*t;let o=Math.hypot(a.vx,a.vy,a.vz)*t;const l=Math.hypot(a.vx,a.vy,a.vz)||1,c={x:a.vx/l,y:a.vy/l,z:a.vz/l};let h=null;for(;o>0&&!h;){const d=Math.min(SS,o);if(o-=d,n(a,c,d)){h={x:a.x,y:a.y,z:a.z,blocked:!1};break}a.x+=c.x*d,a.y+=c.y*d,a.z+=c.z*d,sn(e.getBlock(Math.floor(a.x),Math.floor(a.y),Math.floor(a.z)))&&(h={x:a.x,y:a.y,z:a.z,blocked:!0})}h&&(r.push(h),this.list.splice(s,1))}return r}clear(){this.list.length=0}}const jh=1.5,MS=5;function ip(i,e){const t=ft(i);if(t.hardness<0)return"unbreakable";const n=e?gi(e):void 0,r=!!n&&t.tool!==null&&n.kind===t.tool;return r&&n.tier<t.tier?"blocked":r?"fast":"slow"}function rp(i,e){return ft(i).tier<=0?!0:ip(i,e)==="fast"}function ES(i,e){const t=ft(i),n=ip(i,e);if(n==="unbreakable"||n==="blocked")return Number.POSITIVE_INFINITY;if(t.hardness===0)return 0;if(n==="fast"){const s=gi(e??"")?.efficiency??1;return t.hardness*jh/s}const r=rp(i,e)?jh:MS;return t.hardness*r}function TS(i,e){return!e||!gi(e)?0:ft(i).hardness>0?1:0}class AS{constructor(){L(this,"target",null);L(this,"progress",0);L(this,"blocked",!1)}reset(){this.target=null,this.progress=0,this.blocked=!1}tick(e,t,n,r,s){if(!t)return this.reset(),null;const a=e.getBlock(t.x,t.y,t.z);this.target!==null&&this.target.x===t.x&&this.target.y===t.y&&this.target.z===t.z&&this.target.id===a||(this.target={x:t.x,y:t.y,z:t.z,id:a},this.progress=0,this.blocked=!1);const o=s&&ft(a).hardness>=0?0:ES(a,n);if(!Number.isFinite(o)){const l=!this.blocked;return this.blocked=!0,l?{kind:"blocked",x:t.x,y:t.y,z:t.z,id:a}:null}return this.progress=o<=0?1:this.progress+r/o,this.progress<1?null:(e.setBlock(t.x,t.y,t.z,0),this.reset(),{kind:"broken",x:t.x,y:t.y,z:t.z,id:a,harvest:!s&&rp(a,n),wear:s?0:TS(a,n)})}}const RS=10,CS=50,LS=100;class PS{constructor(e){L(this,"blocks",0);L(this,"kills",0);L(this,"days",0);L(this,"startTicks",0);this.dayTicks=e}reset(e=0){this.blocks=0,this.kills=0,this.days=0,this.startTicks=e}blockBroken(){this.blocks++}kill(){this.kills++}update(e){this.days=Math.max(0,Math.floor((e-this.startTicks)/this.dayTicks))}get value(){return this.blocks*RS+this.kills*CS+this.days*LS}}const ed=89*Math.PI/180,hl=1e-6,dl=Math.PI*2;function IS(i){return((i+Math.PI)%dl+dl)%dl-Math.PI}function DS(i){return Math.min(ed,Math.max(-ed,i))}function _a(i,e,t,n){const r=1-Math.pow(t,n*As);return i+(e-i)*r}class NS{constructor(e,t,n={}){L(this,"state");L(this,"canFly");this.world=e,this.canFly=n.canFly??!1,this.state={position:{x:t.x,y:t.y,z:t.z},velocity:{x:0,y:0,z:0},yaw:0,pitch:0,onGround:!1,inWater:!1,flying:!1,sprinting:!1}}spawnAt(e){const{position:t,velocity:n}=this.state;t.x=e.x,t.y=e.y,t.z=e.z,n.x=0,n.y=0,n.z=0,this.state.onGround=!1,this.state.inWater=!1,this.state.flying=!1,this.state.sprinting=!1}look(e,t){this.state.yaw=IS(this.state.yaw+e),this.state.pitch=DS(this.state.pitch+t)}eyePosition(){const{x:e,y:t,z:n}=this.state.position;return{x:e,y:t+ab,z:n}}lookDirection(){const{yaw:e,pitch:t}=this.state,n=Math.cos(t);return{x:-Math.sin(e)*n,y:Math.sin(t),z:-Math.cos(e)*n}}move(e,t){if(!(t>0))return;let n=t;for(;n>hl;){const r=Math.min(n,Tb);this.step(e,r),n-=r}}step(e,t){const n=this.state,{position:r,velocity:s}=n;if(this.world.isBlockLoaded&&!this.world.isBlockLoaded(Math.floor(r.x),Math.floor(r.z))){s.x=0,s.y=0,s.z=0;return}n.flying=this.canFly&&e.fly;let a=e.forward,o=e.strafe;const l=Math.hypot(a,o);l>1&&(a/=l,o/=l),n.sprinting=e.sprint&&a>0&&!e.sneak&&!n.inWater;let c=ob;n.flying?c=kh:n.inWater?c=pa:n.sprinting&&(c=lb),e.sneak&&!n.flying&&(c*=wb);const h=Math.sin(n.yaw),d=Math.cos(n.yaw),u=(-h*a+d*o)*c,p=(-d*a-h*o)*c;let g=Mb;if(n.flying||n.onGround?g=Uh:n.inWater&&(g=nl),s.x=_a(s.x,u,g,t),s.z=_a(s.z,p,g,t),n.flying){const E=(e.jump?1:0)-(e.sneak?1:0);s.y=_a(s.y,E*kh,Uh,t)}else n.inWater?(s.y+=Xr*Eb*t,e.jump&&(s.y=_a(s.y,pa,nl,t)),s.y*=Math.pow(nl,t*As),s.y=Math.min(pa,Math.max(-pa,s.y))):(e.jump&&n.onGround&&(s.y=cb,n.onGround=!1),s.y+=Xr*t,s.y*=Math.pow(ub,t*As),s.y=Math.max(Yc,s.y));const _=s.x*t,f=s.y*t,m=s.z*t,S=Xf(this.world,r.x,r.y,r.z,_,f,m,{stepHeight:n.onGround&&!n.flying?If:0});Math.abs(S.x-r.x)+hl<Math.abs(_)&&(s.x=0),Math.abs(S.z-r.z)+hl<Math.abs(m)&&(s.z=0),(S.onGround&&s.y<0||S.hitCeiling&&s.y>0)&&(s.y=0),r.x=S.x,r.y=S.y,r.z=S.z,n.onGround=S.onGround,n.inWater=S.inWater}}const td=1,kS=5,US=2,nd=1,FS=1,id=4,OS=17,rd=4,BS=3,fl=4,zS=.01,GS=.05,HS=.2,pl=5,VS=-16;function Ai(i,e,t){return Math.min(t,Math.max(e,i))}function ds(i,e){return typeof i=="number"&&Number.isFinite(i)?i:e}function WS(i){return i<=Fh?0:Math.ceil((i-Fh)*hb)}class Ja{constructor(){L(this,"health",Wi);L(this,"hunger",Xi);L(this,"saturation",pl);L(this,"air",Yi);L(this,"exhaustion",0);L(this,"armorPoints",0);L(this,"armorToughness",0);L(this,"lastDamage",null);L(this,"peakY",null);L(this,"drownTimer",0);L(this,"starveTimer",0);L(this,"regenTimer",0)}get dead(){return this.health<=0}damage(e,t){if(this.dead||e<=0)return{amount:0,source:t,died:!1};const n=t==="mob"||t==="fall"?_S(this.armorPoints,this.armorToughness,e):0,r=Math.round((e-n)*10)/10;this.health=Math.max(0,this.health-r),this.lastDamage=t;const s={amount:r,source:t,died:this.dead};return n>0&&(s.absorbed=n),s}heal(e){this.dead||(this.health=Ai(this.health+e,0,Wi))}canEat(e){return!this.dead&&Va(e)!==void 0&&this.hunger<Xi}eat(e){const t=Va(e);return!t||!this.canEat(e)?!1:(this.hunger=Ai(this.hunger+t.hunger,0,Xi),this.saturation=Ai(this.saturation+t.saturation,0,this.hunger),!0)}addExhaustion(e){for(this.exhaustion+=e;this.exhaustion>=fl;)this.exhaustion-=fl,this.saturation>0?this.saturation=Math.max(0,this.saturation-1):this.hunger=Math.max(0,this.hunger-1)}tick(e,t){const n=[];if(this.dead||e<=0)return n;const r=a=>{a.amount>0&&n.push(a)};if(t.y<VS)return r(this.damage(this.health,"void")),n;if(t.flying||t.inWater?this.peakY=null:t.onGround?(this.peakY!==null&&r(this.damage(WS(this.peakY-t.y),"fall")),this.peakY=null):this.peakY=this.peakY===null?t.y:Math.max(this.peakY,t.y),t.headInWater){const a=Math.max(0,e-this.air/td);if(this.air=Math.max(0,this.air-td*e),a>0)for(this.drownTimer+=a;this.drownTimer>=nd&&!this.dead;)this.drownTimer-=nd,r(this.damage(US,"drown"))}else this.air=Math.min(Yi,this.air+kS*e),this.drownTimer=0;let s=zS;if(t.moving&&(s+=t.sprinting?HS:GS),this.addExhaustion(s*e),this.hunger<=0)for(this.starveTimer+=e;this.starveTimer>=id&&!this.dead;)this.starveTimer-=id,r(this.damage(FS,"starve"));else this.starveTimer=0;if(this.hunger>OS&&this.health<Wi&&!this.dead)for(this.regenTimer+=e;this.regenTimer>=rd&&this.health<Wi;)this.regenTimer-=rd,this.heal(1),this.addExhaustion(BS);else this.regenTimer=0;return n}respawn(){this.health=Oh,this.hunger=Xi,this.saturation=pl,this.air=Yi,this.exhaustion=0,this.lastDamage=null,this.peakY=null,this.drownTimer=0,this.starveTimer=0,this.regenTimer=0}toJSON(){return{health:this.health,hunger:this.hunger,saturation:this.saturation,air:this.air,exhaustion:this.exhaustion}}static fromJSON(e){const t=new Ja;if(!e||typeof e!="object")return t;const n=e;return t.health=Ai(ds(n.health,Wi),0,Wi),t.health<=0&&(t.health=Oh),t.hunger=Ai(ds(n.hunger,Xi),0,Xi),t.saturation=Ai(ds(n.saturation,pl),0,t.hunger),t.air=Ai(ds(n.air,Yi),0,Yi),t.exhaustion=Ai(ds(n.exhaustion,0),0,fl),t}}function XS(i){const e=[];for(let t=0;t<i.slots.length;t++){const n=i.slots[t];n&&(e.push(n),i.slots[t]=null)}return e}class jn extends Error{}const KS=/^-?\d+,-?\d+$/;function sp(i){const e=[];let t=0;for(;t<i.length;){const n=i[t];let r=1;for(;t+r<i.length&&i[t+r]===n&&r<255;)r++;e.push(r,n),t+=r}return Uint8Array.from(e)}function qS(i,e){if(i.length%2!==0)throw new jn("Corrupt chunk data");const t=new Uint8Array(e);let n=0;for(let r=0;r<i.length;r+=2){const s=i[r];if(s===0||n+s>e)throw new jn("Corrupt chunk data");t.fill(i[r+1],n,n+s),n+=s}if(n!==e)throw new jn("Corrupt chunk data");return t}function ap(i){let e="";for(let t=0;t<i.length;t+=32768)e+=String.fromCharCode(...i.subarray(t,t+32768));return btoa(e)}function YS(i){let e;try{e=atob(i)}catch{throw new jn("Corrupt chunk data")}const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}class $S{constructor(){L(this,"cache",new Map);L(this,"encoded",0)}encode(e,t,n){const r=this.cache.get(e);if(r&&r.revision===t)return r.text;const s=ap(sp(n));return this.cache.set(e,{revision:t,text:s}),this.encoded++,s}get encodedCount(){return this.encoded}retain(e){const t=new Set(e);for(const n of[...this.cache.keys()])t.has(n)||this.cache.delete(n)}}function ZS(i,e){const t={};for(const n of[...i.chunks.keys()].sort()){const r=i.chunks.get(n);r&&(t[n]=e?e(n,r):ap(sp(r)))}return{version:rb,seed:i.seed>>>0,mode:i.mode,time:Math.max(0,Math.floor(i.time)),player:i.player,stats:i.stats,inventory:i.inventory,armor:i.armor??null,containers:i.containers,entities:i.entities,chunks:t}}function Nr(i){return typeof i=="number"&&Number.isFinite(i)}function JS(i){if(!i||typeof i!="object")throw new jn("Missing player");const e=i;if(![e.x,e.y,e.z].every(Nr))throw new jn("Invalid player position");const t=e.respawn,n=t&&[t.x,t.y,t.z].every(Nr)?{x:t.x,y:t.y,z:t.z}:null;return{x:e.x,y:e.y,z:e.z,yaw:Nr(e.yaw)?e.yaw:0,pitch:Nr(e.pitch)?e.pitch:0,respawn:n}}function QS(i){if(!i||typeof i!="object")throw new jn("Save is not an object");const e=i;switch(e.version){case 1:{if(!Nr(e.seed))throw new jn("Invalid seed");const t={};if(e.chunks&&typeof e.chunks=="object")for(const[n,r]of Object.entries(e.chunks))KS.test(n)&&typeof r=="string"&&(t[n]=r);return{version:1,seed:e.seed>>>0,mode:e.mode==="creative"?"creative":"survival",time:Nr(e.time)&&e.time>=0?Math.floor(e.time):0,player:JS(e.player),stats:e.stats??null,inventory:e.inventory??null,armor:e.armor??null,containers:e.containers??[],entities:e.entities??[],chunks:t}}default:throw new jn(`Unsupported save version: ${String(e.version)}`)}}function jS(i){const e=new Map;for(const[t,n]of Object.entries(i.chunks))e.set(t,qS(YS(n),La));return e}function sd(i,e){return`world:${i>>>0}:${e}`}async function ew(i,e,t){await i.put(e,JSON.stringify(t))}async function tw(i,e){const t=await i.get(e);if(t===null)return null;let n;try{n=JSON.parse(t)}catch{throw new jn("Save is not valid JSON")}return QS(n)}class nw{constructor(e,t){L(this,"elapsed",0);L(this,"saving",!1);this.intervalSeconds=e,this.save=t}tick(e){return this.elapsed+=e,this.elapsed<this.intervalSeconds||this.saving?!1:(this.elapsed=0,this.now(),!0)}async now(){if(!this.saving){this.saving=!0;try{await this.save()}finally{this.saving=!1}}}}const re=hn,iw=[[2,2],[13,2],[2,13],[13,13]];function rw(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function _t(i){return new ji(rw(i))}function We(i,e,t,n){i.fillStyle=n,i.fillRect(e,t,re,re)}function O(i,e,t,n,r,s,a,o){const l=Math.max(0,n),c=Math.max(0,r),h=Math.min(re,n+s),d=Math.min(re,r+a);h<=l||d<=c||(i.fillStyle=o,i.fillRect(e+l,t+c,h-l,d-c))}function Re(i,e,t,n,r,s){O(i,e,t,n,r,1,1,s)}function ki(i,e,t,n,r,s){for(let a=0;a<s;a++)Re(i,e,t,n.nextInt(re),n.nextInt(re),n.pick(r))}function lr(i,e,t,n,r,s){for(let a=0;a<re;a++)for(let o=0;o<re;o++)n.next()<s&&Re(i,e,t,o,a,n.pick(r))}function $t(i,e,t,n){return{name:i,draw(r,s,a){We(r,s,a,e),lr(r,s,a,_t(i),t,n)}}}function fs(i,e,t,n,r){return{name:i,draw(s,a,o){We(s,a,o,e);const l=_t(i);for(let c=0;c<4;c++){const h=c*4,d=c%2===0?0:-4;for(let u=d;u<re;u+=8)O(s,a,o,u,h,7,3,t),O(s,a,o,u,h+2,7,1,n),l.chance(.5)&&O(s,a,o,u,h,7,1,r)}}}}function sw(i,e,t){return{name:i,draw(n,r,s){We(n,r,s,e);const a=_t(i);for(let o=0;o<4;o++){const l=o*4,c=o%2===0?0:-3;for(let h=c;h<re+1;h+=7){const d=5+a.nextInt(2);O(n,r,s,h,l,d,3,a.pick(t)),O(n,r,s,h,l,d,1,a.pick(t))}}}}}function Ir(i,e,t,n,r,s){return{name:i,draw(a,o,l){We(a,o,l,e);const c=_t(i);lr(a,o,l,c,t,.28);const h=4+c.nextInt(3);for(let d=0;d<h;d++){const u=1+c.nextInt(11),p=1+c.nextInt(11),g=2+c.nextInt(2),_=2+c.nextInt(2);O(a,o,l,u,p,g,_,n),O(a,o,l,u,p,g,1,r),c.chance(.5)&&Re(a,o,l,u,p,s)}}}}function ad(i,e,t,n,r,s){return{name:i,draw(a,o,l){We(a,o,l,e);const c=_t(i);lr(a,o,l,c,t,.35);for(let h=0;h<re;h++){const d=3+c.nextInt(3);O(a,o,l,h,0,1,d,n),Re(a,o,l,h,d,r),c.chance(.3)&&Re(a,o,l,h,1,s)}}}}function aw(i,e,t,n,r){return{name:i,draw(s,a,o){We(s,a,o,e);const l=_t(i);for(let c=0;c<4;c++){const h=c*4;O(s,a,o,0,h+3,re,1,t);for(let d=0;d<3;d++){const u=l.nextInt(re-3);O(s,a,o,u,h+l.nextInt(3),2+l.nextInt(3),1,l.chance(.5)?n:r)}}}}}function ml(i,e,t,n){return{name:i,draw(r,s,a){We(r,s,a,e);const o=_t(i);for(let l=0;l<re;l++){const c=o.next();c<.3?O(r,s,a,l,o.nextInt(8),1,6+o.nextInt(10),t):c<.55&&O(r,s,a,l,o.nextInt(10),1,4+o.nextInt(8),n)}O(r,s,a,0,0,1,re,t),O(r,s,a,re-1,0,1,re,n)}}}function gl(i,e,t,n,r){return{name:i,draw(s,a,o){We(s,a,o,r);for(let l=0;l<re;l++)for(let c=0;c<re;c++){const h=c-7.5,d=l-7.5,u=Math.sqrt(h*h+d*d);u<=6.5&&(u<1.5?Re(s,a,o,c,l,n):Re(s,a,o,c,l,Math.floor(u)%2===0?e:t))}}}}function Dr(i,e,t,n){return{name:i,draw(r,s,a){We(r,s,a,e);const o=_t(i);for(let l=0;l<re;l+=2)for(let c=l/2%2;c<re;c+=2)o.chance(.75)&&O(r,s,a,c,l,2,2,t);ki(r,s,a,o,[n],8)}}}function od(i,e,t,n,r){return{name:i,draw(s,a,o){We(s,a,o,e);const l=_t(i);for(let c=0;c<re;c+=2)O(s,a,o,0,c,re,1,l.chance(.5)?t:n);for(const[c,h]of iw)Re(s,a,o,c,h,t),Re(s,a,o,c+1,h,n);r&&ki(s,a,o,l,[r],10)}}}function ld(i,e,t,n,r){return{name:i,draw(s,a,o){We(s,a,o,e),O(s,a,o,0,0,re,1,t),O(s,a,o,0,re-1,re,1,t),O(s,a,o,0,0,1,re,t),O(s,a,o,re-1,0,1,re,t),O(s,a,o,2,2,1,5,n),O(s,a,o,3,2,1,3,n),O(s,a,o,11,9,1,4,n),r&&(Re(s,a,o,11,3,r),Re(s,a,o,10,3,r),Re(s,a,o,12,3,r),Re(s,a,o,11,2,r),Re(s,a,o,11,4,r),Re(s,a,o,4,11,r),Re(s,a,o,3,11,r),Re(s,a,o,5,11,r))}}}function ow(i){return{name:i,draw(e,t,n){We(e,t,n,"#3a6ea8");const r=_t(i);for(let s=0;s<10;s++){const a=r.nextInt(re),o=r.nextInt(re-6);O(e,t,n,o,a,4+r.nextInt(4),1,r.chance(.5)?"#4a80bc":"#2e5c90")}for(let s=0;s<6;s++)Re(e,t,n,r.nextInt(re),r.nextInt(re),"#5a90cc")}}}function lw(i){return{name:i,draw(e,t,n){We(e,t,n,"#8a8378");const r=_t(i);for(let s=0;s<24;s++){const a=r.nextInt(re),o=r.nextInt(re);O(e,t,n,a,o,1+r.nextInt(2),1+r.nextInt(2),r.pick(["#9a938a","#6e675e","#7d766d","#a49c92"]))}}}}function cw(i){return{name:i,draw(e,t,n){We(e,t,n,"#d8c890"),O(e,t,n,0,2,re,1,"#d0bc7e"),O(e,t,n,0,5,re,2,"#e0d0a0"),O(e,t,n,0,9,re,1,"#cbb878"),O(e,t,n,0,12,re,2,"#d5c488"),ki(e,t,n,_t(i),["#efe4b8"],12)}}}function uw(i){return{name:i,draw(e,t,n){We(e,t,n,"#3a3a3e");const r=_t(i);for(let s=0;s<16;s++)O(e,t,n,r.nextInt(14),r.nextInt(14),2+r.nextInt(2),2+r.nextInt(2),r.pick(["#2a2a2e","#4a4a50","#323236","#444448"]))}}}function hw(i){return{name:i,draw(e,t,n){We(e,t,n,"#a8d4f0");const r=_t(i);for(let s=0;s<9;s++)O(e,t,n,r.nextInt(8),r.nextInt(re),4+r.nextInt(6),1,r.chance(.5)?"#c2e4f8":"#8fc0e0");ki(e,t,n,r,["#e0f2fc"],8)}}}function dw(i){return{name:i,draw(e,t,n){We(e,t,n,"#1f9a90");const r=_t(i);for(let s=0;s<5;s++)O(e,t,n,1+r.nextInt(10),1+r.nextInt(10),3+r.nextInt(4),3+r.nextInt(4),r.pick(["#2ab5a8","#188a80","#35c8ba"]));ki(e,t,n,r,["#8af0e4","#d0fff8"],10)}}}function fw(i){return{name:i,draw(e,t,n){const r=_t(i);for(let s=0;s<re;s++)for(let a=0;a<re;a++){const o=(a*2+s)%7,l=o<1?"#c8bef8":o<3?"#8a7ad0":o<5?"#6a5ab0":"#5a4a9a";Re(e,t,n,a,s,l)}ki(e,t,n,r,["#e0d8ff"],8)}}}function pw(i){return{name:i,draw(e,t,n){const r=_t(i);for(let s=0;s<re;s++)for(let a=0;a<re;a++){const o=(a+s)%6,l=o<1?"#f0d060":o<3?"#d4af37":o<5?"#b89028":"#c9a430";Re(e,t,n,a,s,l)}ki(e,t,n,r,["#ffe890"],6)}}}function mw(i){return{name:i,draw(e,t,n){We(e,t,n,"#ff9a30");const r=_t(i);lr(e,t,n,r,["#ffb45a","#ff8a20","#ffd070"],.5),O(e,t,n,4,4,8,8,"#ffd060"),O(e,t,n,6,6,4,4,"#fff0c0")}}}function gw(i){return{name:i,draw(e,t,n){We(e,t,n,"#55585a");const r=_t(i);for(let s=0;s<4;s++){const a=s*4,o=s%2===0?0:-4;for(let l=o;l<re;l+=8)O(e,t,n,l,a,7,3,r.chance(.5)?"#7d7d7b":"#787876"),O(e,t,n,l,a+2,7,1,"#686866")}for(let s=0;s<9;s++)O(e,t,n,r.nextInt(12),r.nextInt(12),2+r.nextInt(3),2+r.nextInt(2),r.pick(["#4a8a34","#3f7a2c","#5a9a44"]))}}}function _w(i){return{name:i,draw(e,t,n){We(e,t,n,"#4a2e22");const r=_t(i);lr(e,t,n,r,["#5a3830","#3a2218","#63382c"],.4);for(let s=0;s<6;s++){let a=r.nextInt(re),o=r.nextInt(re);const l=4+r.nextInt(5);for(let c=0;c<l;c++)Re(e,t,n,a,o,r.chance(.5)?"#ff7a2f":"#ffb45a"),a+=r.nextInt(3)-1,o+=r.nextInt(2)}}}}function xw(i){return{name:i,draw(e,t,n){We(e,t,n,"#5a3226");const r=_t(i);for(let s=0;s<4;s++){const a=s*4,o=s%2===0?0:-4;for(let l=o;l<re;l+=8)O(e,t,n,l,a,7,3,r.chance(.5)?"#6a3c2c":"#5f3628"),O(e,t,n,l,a+2,7,1,"#3f2418")}for(let s=0;s<4;s++){let a=r.nextInt(re),o=r.nextInt(re);const l=3+r.nextInt(4);for(let c=0;c<l;c++)Re(e,t,n,a,o,r.chance(.5)?"#ff7a2f":"#ffb45a"),a+=r.nextInt(3)-1,o+=r.nextInt(2)}}}}function cd(i,e,t,n){return{name:i,draw(r,s,a){We(r,s,a,e);for(const o of[2,6,10,14])O(r,s,a,0,o,re,1,t);ki(r,s,a,_t(i),[n],18)}}}function ud(i,e){return{name:i,draw(t,n,r){We(t,n,r,"#6a6a6e");const s=_t(i);if(lr(t,n,r,s,["#5f5f63","#757579"],.3),O(t,n,r,4,5,8,8,"#2e2e32"),O(t,n,r,5,4,6,1,"#2e2e32"),e)O(t,n,r,5,9,6,4,"#ff7a20"),O(t,n,r,6,8,4,4,"#ff9a30"),O(t,n,r,7,10,2,3,"#ffd060"),Re(t,n,r,8,11,"#fff0b0"),Re(t,n,r,5,8,"#ffb45a"),Re(t,n,r,10,8,"#ffb45a");else for(let a=7;a<13;a+=2)O(t,n,r,5,a,6,1,"#1f1f23")}}}function vw(i){return{name:i,draw(e,t,n){We(e,t,n,"#4a9a3a");const r=_t(i);for(let s=2;s<re;s+=4)O(e,t,n,s,0,1,re,"#3a7e2c");for(let s=0;s<re;s++)r.chance(.25)&&Re(e,t,n,s,r.nextInt(re),"#e8e0a0")}}}function xa(i,e){return{name:i,draw(t,n,r){const s=_t(i),a=e===3?"#b08830":e===2?"#7aa83c":"#5aa03c",o=e===3?"#d8b040":"#8ab040",l=3+e;for(let c=0;c<l;c++){const h=2+c*3+s.nextInt(2),d=3+e*3+s.nextInt(3),u=re-d;O(t,n,r,h,u,1,d,a),e>=2&&(O(t,n,r,h-1,u,3,2,o),e===3&&Re(t,n,r,h,u-1,o))}}}}function _l(i,e,t){return(n,r,s)=>{O(n,r,s,7,8,2,8,"#3f7a2c"),O(n,r,s,5,10,2,1,"#3f7a2c"),O(n,r,s,9,12,2,1,"#3f7a2c"),O(n,r,s,5,3,6,5,i),O(n,r,s,6,2,4,7,i),O(n,r,s,6,4,2,2,e),O(n,r,s,7,5,2,2,t)}}function hd(i,e,t,n){return(r,s,a)=>{O(r,s,a,7,9,2,7,n),O(r,s,a,4,5,8,4,i),O(r,s,a,5,4,6,1,i),O(r,s,a,5,5,3,1,e),Re(r,s,a,6,6,t),Re(r,s,a,9,6,t),Re(r,s,a,8,7,t)}}function xl(i,e,t,n){return(r,s,a)=>{O(r,s,a,7,9,2,7,i),n?(O(r,s,a,7,1,2,2,e),O(r,s,a,6,3,4,2,e),O(r,s,a,5,5,6,2,e),O(r,s,a,4,7,8,3,e),Re(r,s,a,6,4,t),Re(r,s,a,9,6,t),Re(r,s,a,5,8,t)):(O(r,s,a,5,3,6,1,e),O(r,s,a,4,4,8,2,e),O(r,s,a,3,6,10,4,e),O(r,s,a,5,10,6,1,e),Re(r,s,a,6,5,t),Re(r,s,a,9,6,t),Re(r,s,a,5,8,t),Re(r,s,a,10,7,t))}}function dd(i){return(e,t,n)=>{O(e,t,n,3,6,10,5,"#3f7a2c"),O(e,t,n,5,4,6,2,"#4a8e30"),O(e,t,n,4,11,8,2,"#356a24"),i?(Re(e,t,n,5,7,"#4060d0"),Re(e,t,n,6,7,"#4060d0"),Re(e,t,n,9,8,"#6080f0"),Re(e,t,n,10,8,"#6080f0"),Re(e,t,n,7,10,"#4060d0"),Re(e,t,n,8,10,"#7090ff")):(O(e,t,n,6,6,1,2,"#7a5a34"),O(e,t,n,9,7,1,2,"#7a5a34"),Re(e,t,n,7,9,"#8a6a44"))}}function bw(i,e,t){O(i,e,t,5,0,6,2,"#d0ecfa"),O(i,e,t,6,2,4,3,"#d0ecfa"),O(i,e,t,7,5,2,5,"#d0ecfa"),O(i,e,t,7,10,1,3,"#d0ecfa"),O(i,e,t,6,2,1,4,"#ffffff"),O(i,e,t,9,1,1,4,"#a8d0e8")}function yw(i,e,t){We(i,e,t,"#3f8a30"),O(i,e,t,1,1,14,14,"#4a9a3a"),O(i,e,t,3,3,10,10,"#56a844"),O(i,e,t,6,6,4,4,"#66b854"),Re(i,e,t,7,7,"#8ad078")}function Sw(i,e,t){const n=[[3,9,"#4a8e30"],[5,12,"#5aa03c"],[7,10,"#3f7a2c"],[8,13,"#5aa03c"],[10,11,"#4a8e30"],[12,8,"#3f7a2c"]];for(const[r,s,a]of n)O(i,e,t,r,re-s,1,s,a)}function ww(i,e,t){O(i,e,t,7,10,1,6,"#7a5a34"),O(i,e,t,3,8,1,4,"#6a4c2a"),O(i,e,t,11,7,1,5,"#6a4c2a"),O(i,e,t,5,5,1,4,"#7a5a34"),O(i,e,t,9,4,1,5,"#7a5a34"),O(i,e,t,6,4,1,3,"#8a6a44"),O(i,e,t,10,5,1,3,"#8a6a44")}function Mw(i,e,t){O(i,e,t,7,7,2,9,"#7a5a34"),O(i,e,t,7,7,1,9,"#8a6a44"),O(i,e,t,6,3,4,4,"#ff9a30"),O(i,e,t,7,2,2,3,"#ffd060"),O(i,e,t,7,1,2,1,"#fff0b0"),Re(i,e,t,6,4,"#ffc860"),Re(i,e,t,9,4,"#ff7a20")}function Ew(i,e,t){O(i,e,t,7,8,2,8,"#9adfd8"),O(i,e,t,4,4,8,4,"#5ec4d4"),O(i,e,t,5,3,6,1,"#5ec4d4"),O(i,e,t,5,5,6,2,"#7ad8e4"),Re(i,e,t,6,5,"#c8f6ff"),Re(i,e,t,9,6,"#c8f6ff"),Re(i,e,t,7,6,"#e6fbff"),Re(i,e,t,7,12,"#7ad8e4")}function Tw(i,e,t){We(i,e,t,"#5f5f63"),O(i,e,t,1,1,14,14,"#4a4a4e"),O(i,e,t,2,2,12,12,"#5a5a5e"),O(i,e,t,6,6,4,4,"#3a3a3e")}function Aw(i,e,t){We(i,e,t,"#6a6a6e"),O(i,e,t,0,0,re,1,"#5a5a5e"),O(i,e,t,0,5,re,1,"#565656"),O(i,e,t,0,10,re,1,"#565656"),O(i,e,t,3,3,10,2,"#4a4a4e"),O(i,e,t,3,12,10,2,"#4a4a4e")}function Rw(i,e,t){We(i,e,t,"#b08c54"),O(i,e,t,0,5,re,1,"#6e4f2e"),O(i,e,t,0,10,re,1,"#6e4f2e"),O(i,e,t,5,0,1,re,"#6e4f2e"),O(i,e,t,10,0,1,re,"#6e4f2e"),O(i,e,t,1,1,3,3,"#c0a070"),O(i,e,t,11,11,4,4,"#9a7a48")}function Cw(i,e,t){We(i,e,t,"#a8804c"),O(i,e,t,0,5,re,1,"#8a6839"),O(i,e,t,0,11,re,1,"#8a6839"),O(i,e,t,2,6,12,6,"#7a5a34"),O(i,e,t,3,7,10,1,"#b0b0b8"),O(i,e,t,12,6,2,3,"#6e4f2e")}function Lw(i,e,t){We(i,e,t,"#b08c54"),O(i,e,t,0,5,re,1,"#8a6839"),O(i,e,t,0,11,re,1,"#8a6839"),O(i,e,t,2,3,5,4,"#9a7a48"),O(i,e,t,9,3,5,4,"#9a7a48"),O(i,e,t,2,3,5,1,"#6e4f2e"),O(i,e,t,9,3,5,1,"#6e4f2e"),Re(i,e,t,4,5,"#d8c070"),Re(i,e,t,11,5,"#d8c070")}function Pw(i,e,t){We(i,e,t,"#a8804c"),O(i,e,t,0,0,re,1,"#6e4f2e"),O(i,e,t,0,re-1,re,1,"#6e4f2e"),O(i,e,t,0,0,1,re,"#6e4f2e"),O(i,e,t,re-1,0,1,re,"#6e4f2e"),O(i,e,t,0,7,re,1,"#8a6839"),O(i,e,t,1,1,3,1,"#c8a06a")}function Iw(i,e,t){We(i,e,t,"#a8804c"),O(i,e,t,0,5,re,1,"#8a6839"),O(i,e,t,0,11,re,1,"#8a6839"),O(i,e,t,0,7,re,3,"#5a4a3a"),Re(i,e,t,2,8,"#8a7a60"),Re(i,e,t,13,8,"#8a7a60")}function Dw(i,e,t){We(i,e,t,"#a8804c"),O(i,e,t,0,5,re,1,"#8a6839"),O(i,e,t,0,11,re,1,"#8a6839"),O(i,e,t,0,7,re,3,"#5a4a3a"),Re(i,e,t,2,8,"#8a7a60"),Re(i,e,t,13,8,"#8a7a60"),O(i,e,t,6,6,4,5,"#c8a840"),O(i,e,t,7,9,2,2,"#3a2a14")}function Nw(i,e,t){We(i,e,t,"#c03040"),O(i,e,t,0,0,re,4,"#f0f0e8"),O(i,e,t,0,3,re,1,"#d0d0c8"),O(i,e,t,0,4,re,1,"#a02838");for(const n of[4,8,12])O(i,e,t,n,5,1,11,"#b02838")}function kw(i,e,t){We(i,e,t,"#c03040"),O(i,e,t,0,0,re,2,"#f0f0e8"),O(i,e,t,0,12,re,1,"#a02838"),O(i,e,t,0,13,re,3,"#6e4f2e"),O(i,e,t,1,13,2,3,"#5a3f24"),O(i,e,t,13,13,2,3,"#5a3f24")}function Uw(i,e,t){We(i,e,t,"#8a6a3e"),O(i,e,t,5,0,1,re,"#6e4f2e"),O(i,e,t,10,0,1,re,"#6e4f2e"),O(i,e,t,0,3,re,2,"#6e4f2e"),O(i,e,t,0,11,re,2,"#6e4f2e"),O(i,e,t,11,7,2,2,"#c8a840"),O(i,e,t,1,0,4,1,"#a88858")}function Fw(i,e,t){We(i,e,t,"#5a5a5e"),O(i,e,t,1,1,14,14,"#6a6a70");for(const n of[4,7,10])O(i,e,t,3,n,10,2,"#2a2a2e");Re(i,e,t,1,1,"#8a8a90"),Re(i,e,t,14,1,"#8a8a90"),Re(i,e,t,1,14,"#8a8a90"),Re(i,e,t,14,14,"#8a8a90")}function Ow(i,e,t){We(i,e,t,"#3f3f46"),O(i,e,t,0,0,re,2,"#6a6a70"),O(i,e,t,0,re-2,re,2,"#6a6a70"),O(i,e,t,0,0,2,re,"#6a6a70"),O(i,e,t,re-2,0,2,re,"#6a6a70"),O(i,e,t,2,2,12,12,"#ffd070"),O(i,e,t,4,4,8,8,"#ffe8a0"),O(i,e,t,7,0,2,re,"#5a5a60"),O(i,e,t,0,7,re,2,"#5a5a60"),Re(i,e,t,2,2,"#8a8a90"),Re(i,e,t,13,13,"#8a8a90")}function Bw(i,e,t){We(i,e,t,"#2e1f14");const n=_t("campfire_top");for(let r=0;r<14;r++)Re(i,e,t,n.nextInt(re),n.nextInt(re),n.pick(["#ff7a2f","#ffb45a","#ff5a10"]));O(i,e,t,2,6,12,3,"#6e4f2e"),O(i,e,t,6,2,3,12,"#6e4f2e"),O(i,e,t,2,6,12,1,"#8a6a3e"),O(i,e,t,6,2,1,12,"#8a6a3e")}function zw(i,e,t){We(i,e,t,"#3a2a1c"),O(i,e,t,1,10,14,3,"#6e4f2e"),O(i,e,t,2,13,12,3,"#5a3f24"),O(i,e,t,1,10,14,1,"#8a6a3e"),O(i,e,t,3,9,10,1,"#ff7a2f"),O(i,e,t,4,4,8,5,"#ff9a30"),O(i,e,t,6,2,4,4,"#ffd060"),O(i,e,t,7,1,2,2,"#fff0b0"),Re(i,e,t,5,9,"#ffb45a"),Re(i,e,t,10,9,"#ffb45a")}function Gw(i){const e={};for(let t=0;t<i.length;t++)e[i[t].name]=t;return e}const Cc=[{name:"air",draw:()=>{}},$t("stone","#7a7a78",["#6e6e6c","#878785","#747472"],.35),$t("grass_top","#5d9b3a",["#528f32","#6bb044","#4c8630"],.4),$t("dirt","#8a6247",["#75523a","#966e50","#6b4a34"],.35),ad("grass_side","#8a6247",["#75523a","#966e50"],"#5d9b3a","#4a8030","#6bb044"),sw("cobblestone","#4f4f4f",["#8a8a88","#7b7b79","#969694"]),$t("sand","#dbcf98",["#d0c288","#e4d9a8","#c8b87c"],.3),$t("sandstone_top","#d8c890",["#d0bc82","#e2d29c"],.25),cw("sandstone_side"),lw("gravel"),ow("water"),gl("log_top","#a3814f","#8f6f42","#6e5433","#6b4a2c"),ml("log_side","#6e4f2e","#5a3f24","#7d5c38"),$t("leaves","#3f8f2f",["#2f7a24","#4fa03c","#27661e"],.5),aw("planks","#b08c54","#8a6a3e","#a07c48","#c0a06a"),ld("glass","#d4ecf6","#a8c8dc","#ffffff"),Ir("coal_ore","#7a7a78",["#6e6e6c","#878785"],"#2e2e30","#44444a","#6a6a70"),Ir("copper_ore","#7a7a78",["#6e6e6c","#878785"],"#b06a3a","#c88450","#e0a070"),Ir("ferrite_ore","#7a7a78",["#6e6e6c","#878785"],"#8a939d","#b0b8c0","#d8e0e8"),Ir("aurum_ore","#7a7a78",["#6e6e6c","#878785"],"#b89028","#d4af37","#ffe890"),Ir("aetherite_ore","#7a7a78",["#6e6e6c","#878785"],"#2ab5a8","#5ad8c8","#d0fff4"),Ir("ember_ore","#7a7a78",["#6e6e6c","#878785"],"#ff6a1f","#ff9a30","#ffe0a0"),uw("bedrock"),$t("snow","#f2f6fa",["#e4ecf4","#ffffff"],.3),ad("snow_grass_side","#8a6247",["#75523a","#966e50"],"#f2f6fa","#d8e4ee","#ffffff"),hw("ice"),$t("permafrost","#7a8a96",["#6a7a86","#8a9aa6","#728290"],.3),ld("frostglass","#dcebf6","#b0cfe0","#ffffff","#a8c8dc"),dw("glowcrystal"),{name:"icicle",draw:bw},{name:"cactus_top",draw:yw},vw("cactus_side"),{name:"tall_grass",draw:Sw},{name:"flower_red",draw:_l("#d83a3a","#f06050","#f0d040")},{name:"flower_yellow",draw:_l("#f0c832","#ffe070","#c07820")},{name:"flower_blue",draw:_l("#3a6ad8","#6090f0","#f0e040")},{name:"mushroom_red",draw:hd("#d83a3a","#f06050","#f0f0e8","#e8dcc8")},{name:"mushroom_brown",draw:hd("#8a5a3a","#a07048","#6a4428","#d8c8a8")},{name:"dead_bush",draw:ww},{name:"torch",draw:Mw},{name:"crafting_table_top",draw:Rw},{name:"crafting_table_side",draw:Cw},{name:"crafting_table_front",draw:Lw},{name:"furnace_top",draw:Tw},{name:"furnace_side",draw:Aw},ud("furnace_front",!1),ud("furnace_front_lit",!0),{name:"chest_top",draw:Pw},{name:"chest_side",draw:Iw},{name:"chest_front",draw:Dw},{name:"bed_top",draw:Nw},{name:"bed_side",draw:kw},{name:"door",draw:Uw},fs("bricks","#8a7a70","#9e4a3a","#7a3428","#b05848"),fs("stone_bricks","#55585a","#7d7d7b","#686866","#8a8a88"),gw("mossy_stone"),fs("sandstone_bricks","#b8a878","#d0c090","#bcaa7c","#e0d2a4"),_w("emberstone"),xw("emberstone_bricks"),$t("rustrock","#7a5040",["#8f6050","#634030","#a06848"],.4),fs("rustrock_bricks","#5a3828","#8a5a48","#6a4232","#a07058"),mw("emberlight"),$t("understone","#4a4452",["#3a3442","#5a5464","#524c5c"],.35),fs("understone_bricks","#38323f","#524c5c","#443e4c","#5e5870"),{name:"fume_vent",draw:Fw},cd("farmland","#5a3e28","#422e1c","#6a4c32"),cd("farmland_wet","#42301c","#2e2012","#5a4430"),xa("wheat_0",0),xa("wheat_1",1),xa("wheat_2",2),xa("wheat_3",3),gl("log_pine_top","#8a6a48","#75583a","#5a4428","#4e3824"),ml("log_pine_side","#4e3824","#3e2c1a","#5e4830"),$t("leaves_pine","#2a6a4a",["#1e5538","#358058","#225e42"],.5),gl("log_dune_top","#c8a868","#b89858","#9a7c40","#a88848"),ml("log_dune_side","#a88848","#987838","#b89858"),$t("leaves_dune","#7a9a3a",["#6a8a2e","#8aaa48","#5e7e28"],.5),$t("clay","#a8a098",["#b8b0a8","#989088","#b0a8a0"],.25),$t("voidrock","#1e1a28",["#141020","#2a2438","#4a3a6a"],.35),Dr("wool_white","#f0f0ec","#e4e4e0","#ffffff"),Dr("wool_red","#c03040","#b02838","#d04050"),Dr("wool_blue","#3050c0","#2844a8","#4060d0"),Dr("wool_yellow","#e0c030","#d0b028","#f0d040"),{name:"ferro_lantern",draw:Ow},{name:"campfire_top",draw:Bw},{name:"campfire_side",draw:zw},{name:"glowshroom",draw:Ew},fw("crystal_block"),pw("aurum_block"),od("ferrite_block","#9aa3ad","#c0c8d0","#7a838d"),od("copper_block","#b06a3a","#c88450","#905830","#6a9a80"),$t("coal_block","#2a2a2c",["#3a3a40","#1e1e22","#333338"],.5),{name:"sapling_sable",draw:xl("#6e4f2e","#4a9a3a","#3a7e2c",!1)},{name:"sapling_pine",draw:xl("#4e3824","#2a6a4a","#1e5538",!0)},{name:"sapling_dune",draw:xl("#a88848","#7a9a3a","#6a8a2e",!1)},{name:"dewberry_full",draw:dd(!0)},{name:"dewberry_empty",draw:dd(!1)},$t("rosestone","#a8777a",["#b88a8c","#98666a","#a07074"],.35),$t("palestone","#bdbdb6",["#cfcfc8","#a9a9a2","#c4c4bc"],.35),{name:"straw_bale_top",draw(i,e,t){We(i,e,t,"#d6b449"),lr(i,e,t,_t("straw_bale_top"),["#e6c85e","#c4a23a"],.4)}},{name:"straw_bale_side",draw(i,e,t){We(i,e,t,"#cdaa3e");for(let n=0;n<re;n+=4)O(i,e,t,0,n,re,1,"#9a7c26");for(let n=2;n<re;n+=4)O(i,e,t,0,n,re,1,"#e0c05a");O(i,e,t,3,0,1,re,"#8a6a20"),O(i,e,t,re-4,0,1,re,"#8a6a20")}},Dr("wool_green","#4f9a3a","#448a30","#62ae4a"),Dr("wool_black","#26262a","#1c1c20","#38383e")],op=Gw(Cc);function Hw(i){for(let e=0;e<Cc.length;e++){const t=e%Xt*re,n=(Xt-1-Math.floor(e/Xt))*re;i.clearRect(t,n,re,re),Cc[e].draw(i,t,n)}}function Vw(){const i=document.createElement("canvas");i.width=Xt*re,i.height=Xt*re;const e=i.getContext("2d");if(!e)throw new Error("Unable to acquire 2D context for atlas canvas");return e.imageSmoothingEnabled=!1,Hw(e),i}function Qa(i,e){const t=ft(i);if(!t)return 0;const n=t.tiles;let r;if(t.render==="cross"?r=n.all:e===qr?r=n.top??n.all??n.side??n.front:e===po?r=n.bottom??n.all??n.side??n.front:e===mo?r=n.front??n.side??n.all:r=n.side??n.all??n.front,r===void 0)return 0;const s=op[r];return s===void 0?0:s}function lp(){const i=new Hr(Vw());return i.magFilter=gt,i.minFilter=gt,i.generateMipmaps=!1,i.wrapS=Fn,i.wrapT=Fn,i.needsUpdate=!0,i}const vl=`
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
`,bl=`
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
`;function cp(i,e="medium"){const t={uAtlas:{value:i},uDay:{value:1},uMinLight:{value:.12},uFogColor:{value:new Xe(.62,.76,.9)},uFogDensity:{value:ir[e].fogDensity},uFogStartFactor:{value:gb},uFogDistance:{value:Nf*16},uCameraPosition:{value:new B}},n=(r,s)=>({...t,uWaterAlpha:{value:r},uAlphaTest:{value:s}});return{terrain:new pn({vertexShader:vl,fragmentShader:bl,uniforms:n(1,0)}),water:new pn({vertexShader:vl,fragmentShader:bl,uniforms:n(.75,0),transparent:!0,depthWrite:!1}),plants:new pn({vertexShader:vl,fragmentShader:bl,uniforms:n(1,.5),side:An,alphaTest:.5})}}function Ww(i){const e=new wn;return e.setAttribute("position",new Bt(i.positions,3)),e.setAttribute("normal",new Bt(i.normals,3)),e.setAttribute("uv",new Bt(i.uvs,2)),e.setAttribute("sky",new Bt(i.sky,1)),e.setAttribute("block",new Bt(i.block,1)),e.setAttribute("ao",new Bt(i.ao,1)),e.setIndex(new Bt(i.indices,1)),e}class Xw{constructor(e,t,n={}){L(this,"chunks",new Map);L(this,"dirty",new Map);L(this,"materials");L(this,"clock");L(this,"centerX",0);L(this,"centerZ",0);L(this,"sequence",0);this.scene=e,this.world=t;const r=n.atlas??lp();this.materials=n.materials??cp(r),this.clock=n.clock??(()=>performance.now())}update(e,t){this.centerX=e,this.centerZ=t;for(const n of this.world.chunks.values())(n.meshDirty||!this.chunks.has(this.key(n.cx,n.cz)))&&this.markDirty(n.cx,n.cz);this.sortDirty()}markDirty(e,t){const n=this.key(e,t);this.dirty.has(n)||this.dirty.set(n,{cx:e,cz:t,sequence:this.sequence++})}rebuildBudgeted(e){const t=this.clock();let n=0;for(;this.dirty.size>0;){const[r,s]=this.nextDirty();this.dirty.delete(r);const a=this.world.getChunkIfLoaded(s.cx,s.cz);if(a?(this.rebuild(a),n++):this.dispose(s.cx,s.cz),this.clock()-t>e)break}return n}dispose(e,t){const n=this.key(e,t);this.dirty.delete(n);const r=this.chunks.get(n);if(r){for(const s of r.meshes)this.scene.remove(s),s.geometry.dispose();this.chunks.delete(n)}}rebuild(e){const t=this.key(e.cx,e.cz),n=Yb(this.world,e,Qa),r=[{arrays:n.opaque,material:this.materials.terrain},{arrays:n.water,material:this.materials.water},{arrays:n.plants,material:this.materials.plants}],s=[];for(const a of r){if(a.arrays.indices.length===0)continue;const o=new zt(Ww(a.arrays),a.material);o.position.set(e.cx*le,0,e.cz*Ee),o.userData.chunkX=e.cx,o.userData.chunkZ=e.cz,s.push(o)}this.disposeRendered(t);for(const a of s)this.scene.add(a);this.chunks.set(t,{meshes:s}),e.meshDirty=!1}disposeRendered(e){const t=this.chunks.get(e);if(t)for(const n of t.meshes)this.scene.remove(n),n.geometry.dispose()}nextDirty(){this.sortDirty();const e=this.dirty.entries().next();if(e.done)throw new Error("Dirty chunk queue unexpectedly empty");return e.value}sortDirty(){const e=[...this.dirty.entries()].sort(([,t],[,n])=>this.distance(t)-this.distance(n)||t.sequence-n.sequence);this.dirty.clear();for(const[t,n]of e)this.dirty.set(t,n)}distance(e){const t=Math.abs(e.cx-this.centerX),n=Math.abs(e.cz-this.centerZ);return Math.max(t,n)+Math.min(t,n)/2}key(e,t){return`${e},${t}`}}const Kw=.32,qw=.08;class Yw{constructor(e,t){L(this,"sprites",new Map);L(this,"materials",new Map);this.scene=e,this.icons=t}sync(e,t){const n=new Set(e);for(const[r,s]of this.sprites)n.has(r)||(this.scene.remove(s),this.sprites.delete(r));for(const r of e){let s=this.sprites.get(r);s||(s=new Hm(this.material(r.item)),s.scale.setScalar(Kw),this.scene.add(s),this.sprites.set(r,s));const a=Math.sin(t*3+r.x*1.7+r.z)*qw;s.position.set(r.x,r.y+.05+a,r.z)}}dispose(){for(const e of this.sprites.values())this.scene.remove(e);this.sprites.clear();for(const e of this.materials.values())e.map?.dispose(),e.dispose();this.materials.clear()}material(e){const t=this.materials.get(e);if(t)return t;const n=new Hr(this.icons.canvasFor(e));n.magFilter=gt,n.minFilter=gt,n.colorSpace=Zt;const r=new hf({map:n,transparent:!0,alphaTest:.1});return this.materials.set(e,r),r}}const $w=new Xe(1,.25,.2),Lc=new mi(1,1,1);function cn(i,e,t,n,r,s,a,o,l,c){const h=new hi({color:e});l.push(h),c.push(new Xe(e));const d=new zt(Lc,h);return d.scale.set(t,n,r),d.position.set(s,a,o),i.add(d),d}function ps(i,e,t,n,r,s,a,o,l){const c=new Kt;return c.position.set(r,a,s),i.add(c),cn(c,e,t,n,t,0,-n/2,0,o,l),c}function Zw(i){const e=new vs,t=[],n=[],r=[],{w:s,h:a}=i.size,o=i.colors;switch(i.model){case"quadruped":{const l=a*.38;cn(e,o.body,s*.8,a*.42,s*1.25,0,l+a*.21,0,t,n),cn(e,o.head,s*.55,a*.4,s*.5,0,l+a*.42,s*.78,t,n),cn(e,o.accent,s*.3,a*.12,s*.12,0,l+a*.33,s*1.06,t,n);for(const[c,h]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.push(ps(e,o.legs,s*.22,l,c*s*.26,h*s*.42,l,t,n));break}case"bird":{const l=a*.25;cn(e,o.body,s*.7,a*.45,s*.9,0,l+a*.22,0,t,n),cn(e,o.head,s*.45,a*.35,s*.45,0,l+a*.55,s*.35,t,n),cn(e,o.accent,s*.18,a*.1,s*.25,0,l+a*.5,s*.65,t,n);for(const c of[-1,1])r.push(ps(e,o.legs,s*.1,l,c*s*.16,0,l,t,n));break}case"wisp":{cn(e,o.body,s*.8,a*.6,s*.8,0,a*.5,0,t,n),cn(e,o.head,s*.45,a*.3,s*.45,0,a*.95,0,t,n),cn(e,o.accent,s*.3,a*.25,s*.3,0,a*.12,0,t,n);break}case"crawler":{cn(e,o.body,s,a*.5,s*1.2,0,a*.45,0,t,n),cn(e,o.head,s*.6,a*.45,s*.45,0,a*.5,s*.75,t,n);for(const l of[-1,1])for(const c of[-1,0,1])r.push(ps(e,o.legs,s*.12,a*.35,l*s*.55,c*s*.4,a*.35,t,n));break}default:{const l=a*.45;cn(e,o.body,s*.75,a*.35,s*.4,0,l+a*.18,0,t,n),cn(e,o.head,s*.6,a*.22,s*.55,0,l+a*.46,0,t,n);for(const c of[-1,1])r.push(ps(e,o.legs,s*.22,l,c*s*.2,0,l,t,n)),r.push(ps(e,o.accent,s*.16,a*.32,c*s*.48,0,l+a*.34,t,n))}}return{group:e,legs:r,materials:t,colors:n}}class Jw{constructor(e,t){L(this,"cubeMats",new Map);L(this,"materials",[]);L(this,"textures",new Map);L(this,"heldKey","");L(this,"swing",0);L(this,"bob",0);L(this,"walk",0);this.icons=t,this.scene=new lf,this.camera=new bn(e,window.innerWidth/window.innerHeight,.01,10),this.root=new Kt,this.scene.add(this.root);const n=s=>{const a=new hi({color:s});return this.materials.push([a,new Xe(s)]),a},r=(s,a,o,l,c,h,d)=>{const u=new zt(Lc,n(l));return u.scale.set(s,a,o),u.position.set(c,h,d),u};this.arm=new Kt,this.arm.add(r(.09,.5,.09,"#a8262c",0,-.3,0)),this.arm.add(r(.094,.035,.094,"#e6b93c",0,-.06,0)),this.arm.add(r(.085,.09,.085,"#d8a57a",0,-0,0)),this.arm.position.set(.3,-.24,-.5),this.arm.rotation.set(-.95,.35,.1),this.root.add(this.arm),this.itemMat=new hi({transparent:!0,alphaTest:.1,side:An}),this.item=new zt(new or(.2,.2),this.itemMat),this.item.position.set(.26,-.2,-.5),this.item.rotation.set(-.15,-.7,.1),this.item.visible=!1,this.root.add(this.item),this.cube=new zt(Lc,[]),this.cube.scale.setScalar(.13),this.cube.position.set(.25,-.17,-.5),this.cube.rotation.set(.3,-.65,0),this.cube.visible=!1,this.root.add(this.cube)}cubeFor(e){let t=this.cubeMats.get(e);return t||(t=[[Qi,.7],[Qi,.7],[qr,1],[po,.5],[mo,.85],[Qi,.7]].map(([r,s])=>{const a=new Hr(this.icons.tileCanvas(e,r));return a.magFilter=gt,a.minFilter=gt,a.colorSpace=Zt,{mat:new hi({map:a}),shade:s}}),this.cubeMats.set(e,t),t)}setItem(e){const t=e?.item??"";if(t===this.heldKey)return;if(this.heldKey=t,this.cube.visible=!1,!t){this.item.visible=!1,this.arm.visible=!0;return}if(jc(t)&&Rs(t)>0&&ft(Rs(t))?.render!=="cross"){this.curCube=this.cubeFor(t),this.cube.material=this.curCube.map(r=>r.mat),this.cube.visible=!0,this.item.visible=!1,this.arm.visible=!1;return}this.curCube=null;let n=this.textures.get(t);n||(n=new Hr(this.icons.canvasFor(t)),n.magFilter=gt,n.minFilter=gt,n.colorSpace=Zt,this.textures.set(t,n)),this.itemMat.map=n,this.itemMat.needsUpdate=!0,this.item.visible=!0,this.arm.visible=!1}update(e,{swinging:t,speed:n,light:r}){const s=t||this.swing>0?this.swing+e*4:0;this.swing=s<1?s:t?s%1:0,this.bob+=e*Math.min(n,6)*1.6,this.walk+=(Math.min(n/4.3,1)-this.walk)*(1-Math.exp(-e*10));const a=Math.sin(this.swing*Math.PI),o=this.walk,l=Math.sin(this.bob)*.012*o,c=-Math.abs(Math.cos(this.bob))*.016*o,h=document.body.classList.contains("bw-touch")?.07:0;this.root.position.set(l-a*.1,c+a*.05+h,-a*.06),this.root.rotation.x=-a*.18,this.root.rotation.y=a*.25;for(const[d,u]of this.materials)d.color.copy(u).multiplyScalar(r);if(this.itemMat.color.setScalar(r),this.curCube&&this.cube.visible)for(const d of this.curCube)d.mat.color.setScalar(r*d.shade)}render(e,t){this.camera.aspect!==t&&(this.camera.aspect=t,this.camera.updateProjectionMatrix()),e.autoClear=!1,e.clearDepth(),e.render(this.scene,this.camera),e.autoClear=!0}}class Qw{constructor(e,t){L(this,"models",new Map);this.scene=e,this.lights=t}sync(e,t,n,r,s){const a=new Set(e);for(const[o,l]of this.models)if(!a.has(o)){this.scene.remove(l.group);for(const c of l.materials)c.dispose();this.models.delete(o)}for(const o of e){let l=this.models.get(o);l||(l=Zw(o.def),this.models.set(o,l),this.scene.add(l.group));const c=o.x-t.x,h=o.z-t.z;if(l.group.visible=c*c+h*h<=n*n,!l.group.visible)continue;const d=o.def.model==="wisp"?Math.sin(s*2.5+o.id)*.08:0;l.group.position.set(o.x,o.y+d,o.z),l.group.rotation.y=o.yaw;const u=o.deadAge!==void 0;l.group.rotation.z=u?Math.min(1,o.deadAge/.35)*(Math.PI/2):0,l.group.scale.setScalar(u?Math.max(.01,Math.min(1,(.9-o.deadAge)/.3)):1);const p=u?0:Math.sin(o.walkPhase)*.6;l.legs.forEach((E,y)=>{E.rotation.x=y%2===0?p:-p});const g=Math.floor(o.x),_=Math.floor(o.y+o.def.size.h*.5),f=Math.floor(o.z),m=.25+.75*Math.max(this.lights.getSkyLight(g,_,f)/15*r,this.lights.getBlockLight(g,_,f)/15),S=o.hurtTime>0;l.materials.forEach((E,y)=>{E.color.copy(l.colors[y]).multiplyScalar(m),S&&E.color.lerp($w,.55)})}}dispose(){for(const e of this.models.values()){this.scene.remove(e.group);for(const t of e.materials)t.dispose()}this.models.clear()}}const jw=84,Hi=128,fd=6,eM=.6;function tM(i,e){const t=new Uint8Array(i*i),n=(r,s,a)=>{const o=Math.floor(r/a),l=Math.floor(s/a),c=r/a-o,h=s/a-l,d=i/a,u=(m,S)=>ws((m%d+d)%d,(S%d+d)%d,e)/4294967296,p=c*c*(3-2*c),g=h*h*(3-2*h),_=u(o,l)+(u(o+1,l)-u(o,l))*p,f=u(o,l+1)+(u(o+1,l+1)-u(o,l+1))*p;return _+(f-_)*g};for(let r=0;r<i;r++)for(let s=0;s<i;s++){const a=n(s,r,16)*.6+n(s,r,8)*.3+n(s,r,4)*.1;t[r*i+s]=a>.56?1:0}return t}function pd(i,e,t){const r=document.createElement("canvas");r.width=128,r.height=128;const s=r.getContext("2d"),a=s.createRadialGradient(128/2,128/2,128*.2,128/2,128/2,128/2);a.addColorStop(0,e+"aa"),a.addColorStop(1,e+"00");const o=document.createElement("canvas");o.width=128,o.height=128;const l=o.getContext("2d");l.beginPath(),l.arc(128/2,128/2,128*.27,0,Math.PI*2),l.fillStyle=i,l.fill(),t&&(l.globalCompositeOperation="destination-out",l.beginPath(),l.arc(128*.6,128*.42,128*.23,0,Math.PI*2),l.fill()),s.fillStyle=a,s.fillRect(0,0,128,128),s.drawImage(o,0,0);const c=new Hr(r);return c.colorSpace=Zt,c}class nM{constructor(e){this.material=new pn({uniforms:{uTop:{value:new Xe},uHorizon:{value:new Xe},uFog:{value:new Xe},uSunDir:{value:new B(0,1,0)},uGlow:{value:0}},vertexShader:`varying vec3 vDir;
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
}`,side:1,depthWrite:!1,fog:!1}),this.dome=new zt(new mi(1,1,1),this.material),this.dome.renderOrder=-10,this.dome.frustumCulled=!1;const t=n=>{const r=new zt(new or(1,1),new hi({map:n,transparent:!0,depthWrite:!1,fog:!1}));return r.renderOrder=-9,r.frustumCulled=!1,r};this.sun=t(pd("#fff3c9","#ffc95a",!1)),this.moon=t(pd("#eef4f6","#9fc6d6",!0)),e.add(this.dome,this.sun,this.moon)}update(e,t,n){const r=e.far*.85,s=n*Math.PI*2,a=new B(Math.cos(s),Math.sin(s),.25).normalize(),o=this.material.uniforms;this.dome.position.copy(e.position),this.dome.scale.setScalar(r*1.15),o.uTop.value.setRGB(t.top[0],t.top[1],t.top[2]),o.uHorizon.value.setRGB(t.horizon[0],t.horizon[1],t.horizon[2]),o.uFog.value.setRGB(t.fog[0],t.fog[1],t.fog[2]),o.uSunDir.value.copy(a),o.uGlow.value=Math.max(0,1-Math.abs(a.y)*3.2)*.85;for(const[l,c,h]of[[this.sun,a,.3],[this.moon,a.clone().multiplyScalar(-1),.24]])l.position.copy(e.position).addScaledVector(c,r),l.scale.setScalar(r*h),l.lookAt(e.position)}}class iM{constructor(e,t,n){L(this,"mesh");L(this,"texture");L(this,"material");L(this,"span");const r=document.createElement("canvas");r.width=Hi,r.height=Hi;const s=r.getContext("2d"),a=tM(Hi,t);if(s){const l=s.createImageData(Hi,Hi);for(let c=0;c<a.length;c++)l.data[c*4]=255,l.data[c*4+1]=255,l.data[c*4+2]=255,l.data[c*4+3]=a[c]?215:0;s.putImageData(l,0,0)}this.texture=new Hr(r),this.texture.magFilter=gt,this.texture.minFilter=gt,this.texture.wrapS=Ms,this.texture.wrapT=Ms,this.span=Math.max(256,n*3);const o=this.span/(Hi*fd);this.texture.repeat.set(o,o),this.material=new hi({map:this.texture,transparent:!0,depthWrite:!1,side:An,fog:!1}),this.mesh=new zt(new or(this.span,this.span),this.material),this.mesh.rotation.x=-Math.PI/2,this.mesh.renderOrder=2,e.add(this.mesh)}update(e,t,n,r){this.mesh.position.set(e,jw,t);const s=Hi*fd,a=n*eM;this.texture.offset.set((e+a)/s,-t/s),this.material.color.setScalar(Math.max(.25,r))}setVisible(e){this.mesh.visible=e}dispose(e){e.remove(this.mesh),this.mesh.geometry.dispose(),this.material.dispose(),this.texture.dispose()}}const rM=[[3,3],[12,4],[7,8],[4,12],[11,11],[8,2]];class sM{constructor(e){L(this,"cache",new Map);L(this,"ctx");this.ctx=e.getContext("2d",{willReadFrequently:!0})}colorsFor(e){const t=this.cache.get(e);if(t)return t;const n=ft(e),r=(n.particleTile?op[n.particleTile]:void 0)??Qa(e,Qi),s=r%Xt*hn,a=(Xt-1-Math.floor(r/Xt))*hn,o=[];if(this.ctx){const l=this.ctx.getImageData(s,a,hn,hn).data;for(const[c,h]of rM){const d=(h*hn+c)*4;l[d+3]<128||o.push(l[d]<<16|l[d+1]<<8|l[d+2])}}return o.length===0&&o.push(8947848),this.cache.set(e,o),o}}class aM{constructor(e,t){L(this,"mesh");L(this,"matrix",new St);L(this,"color",new Xe);L(this,"quaternion",new sr);L(this,"position",new B);L(this,"scale",new B);this.scene=e,this.capacity=t;const n=new hi({color:16777215});this.mesh=new Xm(new mi(1,1,1),n,Math.max(1,t)),this.mesh.instanceMatrix.setUsage(xm),this.mesh.frustumCulled=!1,this.mesh.count=0,e.add(this.mesh)}sync(e,t){const n=Math.min(e.length,this.capacity);for(let r=0;r<n;r++){const s=e[r],a=Math.min(1,s.life/(s.maxLife*.4));this.position.set(s.x,s.y,s.z),this.scale.setScalar(s.size*a),this.matrix.compose(this.position,this.quaternion,this.scale),this.mesh.setMatrixAt(r,this.matrix),this.mesh.setColorAt(r,this.color.setHex(s.color).multiplyScalar(t))}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const oM=8,lM=12,cM=.45,uM=.9,hM=.9;class dM{constructor(e){L(this,"particles",[]);this.cap=e}burst(e,t,n,r,s,a){if(r.length===0||this.cap<=0)return 0;const o=a??s.intRange(oM,lM);let l=0;for(let c=0;c<o;c++){this.particles.length>=this.cap&&this.particles.shift();const h=s.range(cM,uM);this.particles.push({x:e+s.range(-.35,.35),y:t+s.range(-.35,.35),z:n+s.range(-.35,.35),vx:s.range(-2,2),vy:s.range(1.5,4.5),vz:s.range(-2,2),life:h,maxLife:h,color:r[s.nextInt(r.length)],size:s.range(.07,.13)}),l++}return l}step(e,t=null){const n=Math.pow(hM,e*20);for(let r=this.particles.length-1;r>=0;r--){const s=this.particles[r];if(s.life-=e,s.life<=0){this.particles.splice(r,1);continue}s.vy+=Xr*.6*e,s.vx*=n,s.vz*=n;const a=s.y+s.vy*e;t&&s.vy<0&&sn(t.getBlock(Math.floor(s.x),Math.floor(a-s.size/2),Math.floor(s.z)))?(s.y=Math.floor(a-s.size/2)+1+s.size/2,s.vy=0,s.vx*=.5,s.vz*=.5):s.y=a,s.x+=s.vx*e,s.z+=s.vz*e}}setCap(e){this.cap=Math.max(0,Math.floor(e)),this.particles.length>this.cap&&this.particles.splice(0,this.particles.length-this.cap)}clear(){this.particles.length=0}}const Br=.08,fM={top:[.03,.04,.1],horizon:[.07,.08,.16],fog:[.05,.06,.12],sunIntensity:.05},md={top:[.32,.28,.44],horizon:[.86,.54,.32],fog:[.52,.42,.46],sunIntensity:.35},pM={top:[.36,.58,.88],horizon:[.74,.86,.96],fog:[.62,.76,.92],sunIntensity:1};function Pa(i,e,t){return i+(e-i)*t}function yl(i,e,t){return[Pa(i[0],e[0],t),Pa(i[1],e[1],t),Pa(i[2],e[2],t)]}function gd(i,e,t){return{top:yl(i.top,e.top,t),horizon:yl(i.horizon,e.horizon,t),fog:yl(i.fog,e.fog,t),sunIntensity:Pa(i.sunIntensity,e.sunIntensity,t)}}function mM(i){const e=Math.min(1,Math.max(Br,i));return e<=.5?gd(fM,md,(e-Br)/(.5-Br)):gd(md,pM,(e-.5)/.5)}const _d=[[1,0],[-1,0],[0,1],[0,-1]];function xd(i){const e=[[0,0]];for(let t=1;t<=i;t++){for(let n=-t;n<=t;n++)e.push([n,-t]);for(let n=-t+1;n<=t;n++)e.push([t,n]);for(let n=t-1;n>=-t;n--)e.push([n,t]);for(let n=t-1;n>-t;n--)e.push([-t,n])}return e}function va(i,e){return Math.floor(i/e)}class vd{constructor(e,t,n={}){L(this,"renderDistance");L(this,"unloadMargin");L(this,"loadsPerUpdate");L(this,"offsets");L(this,"counters",{centerCx:0,centerCz:0,loaded:0,pending:0,loadedLastUpdate:0,unloadedLastUpdate:0,loadedTotal:0,unloadedTotal:0});this.world=e,this.renderer=t,this.renderDistance=Math.max(0,Math.floor(n.renderDistance??Nf)),this.unloadMargin=Math.max(0,Math.floor(n.unloadMargin??Sb)),this.loadsPerUpdate=Math.max(1,Math.floor(n.loadsPerUpdate??2)),this.offsets=xd(this.renderDistance)}get stats(){return this.counters}update(e,t){const n=va(e,le),r=va(t,Ee);return this.counters.centerCx=n,this.counters.centerCz=r,this.counters.unloadedLastUpdate=this.unloadFar(n,r),this.counters.loadedLastUpdate=this.loadNear(n,r),this.counters.loaded=this.countLoaded(),this.counters.pending=this.countPending(n,r),this.counters}loadAllNow(e,t,n=this.renderDistance){const r=va(e,le),s=va(t,Ee),a=n===this.renderDistance?this.offsets:xd(Math.min(n,this.renderDistance));let o=0;for(const[l,c]of a)this.load(r+l,s+c)&&o++;return this.counters.loaded=this.countLoaded(),this.counters.pending=this.countPending(r,s),o}loadNear(e,t){let n=0;for(const[r,s]of this.offsets){if(n>=this.loadsPerUpdate)break;this.load(e+r,t+s)&&n++}return n}load(e,t){if(this.world.isChunkLoaded(e,t))return!1;this.world.ensureChunk(e,t),this.renderer.markDirty(e,t);for(const[n,r]of _d)this.world.isChunkLoaded(e+n,t+r)&&this.renderer.markDirty(e+n,t+r);return this.counters.loadedTotal++,!0}unloadFar(e,t){const n=this.renderDistance+this.unloadMargin,r=[];for(const s of this.world.chunks.values())Math.max(Math.abs(s.cx-e),Math.abs(s.cz-t))>n&&r.push([s.cx,s.cz]);for(const[s,a]of r){this.world.unloadChunk(s,a),this.renderer.dispose(s,a);for(const[o,l]of _d)this.world.isChunkLoaded(s+o,a+l)&&this.renderer.markDirty(s+o,a+l)}return this.counters.unloadedTotal+=r.length,r.length}countLoaded(){return this.world.chunks.size}countPending(e,t){let n=0;for(const[r,s]of this.offsets)this.world.isChunkLoaded(e+r,t+s)||n++;return n}}function ms(i){return i*i*i*(i*(i*6-15)+10)}function Xn(i,e,t){return i+(e-i)*t}const Sl=new Int8Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);class ai{constructor(e){L(this,"perm",new Uint8Array(512));const t=new Uint8Array(256);for(let r=0;r<256;r++)t[r]=r;const n=new ji(e);for(let r=255;r>0;r--){const s=n.nextInt(r+1),a=t[r];t[r]=t[s],t[s]=a}for(let r=0;r<512;r++)this.perm[r]=t[r&255]}noise2(e,t){const n=Math.floor(e),r=Math.floor(t),s=n&255,a=r&255,o=e-n,l=t-r,c=ms(o),h=ms(l),d=this.perm,u=d[d[s]+a],p=d[d[s]+a+1],g=d[d[s+1]+a],_=d[d[s+1]+a+1],f=this.grad2(u,o,l),m=this.grad2(g,o-1,l),S=this.grad2(p,o,l-1),E=this.grad2(_,o-1,l-1);return Xn(Xn(f,m,c),Xn(S,E,c),h)}noise3(e,t,n){const r=Math.floor(e),s=Math.floor(t),a=Math.floor(n),o=r&255,l=s&255,c=a&255,h=e-r,d=t-s,u=n-a,p=ms(h),g=ms(d),_=ms(u),f=this.perm,m=f[f[f[o]+l]+c],S=f[f[f[o]+l+1]+c],E=f[f[f[o]+l]+c+1],y=f[f[f[o]+l+1]+c+1],R=f[f[f[o+1]+l]+c],T=f[f[f[o+1]+l+1]+c],P=f[f[f[o+1]+l]+c+1],v=f[f[f[o+1]+l+1]+c+1],M=this.grad3(m,h,d,u),U=this.grad3(R,h-1,d,u),A=this.grad3(S,h,d-1,u),D=this.grad3(T,h-1,d-1,u),J=this.grad3(E,h,d,u-1),te=this.grad3(P,h-1,d,u-1),G=this.grad3(y,h,d-1,u-1),Z=this.grad3(v,h-1,d-1,u-1),H=Xn(M,U,p),ie=Xn(A,D,p),j=Xn(J,te,p),ge=Xn(G,Z,p),xe=Xn(H,ie,g),Me=Xn(j,ge,g);return Xn(xe,Me,_)}fbm2(e,t,n,r=2,s=.5){let a=0,o=1,l=1,c=0;for(let h=0;h<n;h++)a+=this.noise2(e*l,t*l)*o,c+=o,o*=s,l*=r;return a/c}fbm3(e,t,n,r,s=2,a=.5){let o=0,l=1,c=1,h=0;for(let d=0;d<r;d++)o+=this.noise3(e*c,t*c,n*c)*l,h+=l,l*=a,c*=s;return o/h}ridged2(e,t,n){let r=0,s=1,a=1,o=0;for(let l=0;l<n;l++){const c=1-Math.abs(this.noise2(e*a,t*a));r+=c*c*s,o+=s,s*=.5,a*=2}return r/o}grad2(e,t,n){const r=e&7,s=r<4?t:n,a=r<4?n:t;return(r&1?-s:s)+(r&2?-a:a)}grad3(e,t,n,r){const s=e%12*3;return Sl[s]*t+Sl[s+1]*n+Sl[s+2]*r}}function ja(i,e,t){return i<e?e:i>t?t:i}function gM(i,e,t){const n=ja((t-i)/(e-i),0,1);return n*n*(3-2*n)}const su=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function up(i,e,t,n){let r=0;for(;r<t.length;){const s=t[r++],a=t[r++],o=t[r++],l=t[r++];for(const c of su){const h=s+c[0],d=a+c[1],u=o+c[2],p=i(h,d,u);p!==0&&(p<l?(e(h,d,u,0),t.push(h,d,u,p)):n.push(h,d,u,p))}}t.length=0}let ba=null;function eo(i,e,t){if(!ba){ba=new Uint8Array(256);for(let l=0;l<256;l++)ba[l]=Zc(l)}const n=ba;let r=Number.NaN,s=Number.NaN,a,o=0;for(;o<t.length;){const l=t[o++],c=t[o++],h=t[o++],d=t[o++];if(d<=1||c<0||c>=Ye)continue;const u=l>>4,p=h>>4;if((u!==r||p!==s)&&(a=i.chunkAt(u,p),r=u,s=p),!(!a||(e?a.skyLight:a.blockLight)[c<<8|(h&15)<<4|l&15]!==d))for(let _=0;_<6;_++){let f=l,m=c,S=h;if(_===0?f++:_===1?f--:_===2?m++:_===3?m--:_===4?S++:S--,m<0||m>=Ye)continue;const E=f>>4,y=S>>4;if((E!==r||y!==s)&&(a=i.chunkAt(E,y),r=E,s=y),!a)continue;const R=m<<8|(S&15)<<4|f&15,T=n[a.blocks[R]],P=d-(T>1?T:1);if(P<=0)continue;const v=e?a.skyLight:a.blockLight;v[R]<P&&(v[R]=P,t.push(f,m,S,P))}}t.length=0}function _M(i,e,t){let n=Pi;for(let r=Ye-1;r>=0;r--){const s=i.blocks[Lt(e,r,t)],a=Zc(s);a>=15?n=0:n=Math.max(0,n-a),i.skyLight[Lt(e,r,t)]=n}i.recomputeHeight(e,t)}function xM(i,e,t,n,r,s){const a=t+r,o=n+s,l=e.cx+r,c=e.cz+s,h=i.getChunkIfLoaded(l,c);if(!h)return Ye-1;const d=(a%le+le)%le,u=(o%Ee+Ee)%Ee;return h.columnHeight(d,u)}function bd(i,e){const t=[],n=[];for(let r=0;r<Ee;r++)for(let s=0;s<le;s++)_M(e,s,r);for(let r=0;r<Ee;r++)for(let s=0;s<le;s++){const a=e.cx*le+s,o=e.cz*Ee+r;let l=e.columnHeight(s,r);for(const c of[[1,0],[-1,0],[0,1],[0,-1]]){const h=xM(i,e,a,o,c[0],c[1]);h>l&&(l=h)}l>=Ye-1&&(l=Ye-2);for(let c=1;c<=l;c++){const h=Lt(s,c,r);e.skyLight[h]>0&&t.push(a,c,o,e.skyLight[h])}}for(let r=0;r<Ye;r++)for(let s=0;s<Ee;s++)for(let a=0;a<le;a++){const o=e.blocks[Lt(a,r,s)],l=Ff(o);if(l>0){const c=Lt(a,r,s);e.blockLight[c]=l,n.push(e.cx*le+a,r,e.cz*Ee+s,l)}}vM(i,e,t,n),eo(i,!0,t),eo(i,!1,n)}function vM(i,e,t,n){const r=(a,o)=>{const l=e.cx*le+a,c=e.cz*Ee+o;for(let h=0;h<Ye;h++){const d=Lt(a,h,o),u=e.skyLight[d];u>0&&t.push(l,h,c,u);const p=e.blockLight[d];p>0&&n.push(l,h,c,p)}};for(let a=0;a<le;a++)r(a,0),r(a,Ee-1);for(let a=0;a<Ee;a++)r(0,a),r(le-1,a);const s=(a,o,l)=>{const c=i.getChunkIfLoaded(a,o);if(c)for(let h=0;h<le;h++){const{lx:d,lz:u}=l(h),p=a*le+d,g=o*Ee+u;for(let _=0;_<Ye;_++){const f=Lt(d,_,u),m=c.skyLight[f];m>0&&t.push(p,_,g,m);const S=c.blockLight[f];S>0&&n.push(p,_,g,S)}}};s(e.cx-1,e.cz,a=>({lx:le-1,lz:a})),s(e.cx+1,e.cz,a=>({lx:0,lz:a})),s(e.cx,e.cz-1,a=>({lx:a,lz:Ee-1})),s(e.cx,e.cz+1,a=>({lx:a,lz:0}))}function bM(i,e,t){const n=[],r=[],s=new Int16Array(Ye);for(let c=0;c<Ye;c++)s[c]=i.getSkyLight(e,c,t);let a=Pi;for(let c=Ye-1;c>=0;c--){const h=i.getBlock(e,c,t),d=Zc(h);d>=15?a=0:a=Math.max(0,a-d);const u=s[c];u!==a&&(i.setSkyLight(e,c,t,a),a<u&&n.push(e,c,t,u)),u<a&&r.push(e,c,t,a)}for(let c=0;c<Ye;c++)for(const h of su){const d=e+h[0],u=c+h[1],p=t+h[2];if(u<0||u>=Ye)continue;const g=i.getSkyLight(d,u,p);g>0&&r.push(d,u,p,g)}up((c,h,d)=>i.getSkyLight(c,h,d),(c,h,d,u)=>i.setSkyLight(c,h,d,u),n,r),eo(i,!0,r)}function yM(i,e,t,n,r){const s=[],a=[],o=i.getBlockLight(e,t,n);o>0&&(i.setBlockLight(e,t,n,0),s.push(e,t,n,o)),r>0&&(i.setBlockLight(e,t,n,r),a.push(e,t,n,r));for(const h of su){const d=e+h[0],u=t+h[1],p=n+h[2];if(u<0||u>=Ye)continue;const g=i.getBlockLight(d,u,p);g>0&&a.push(d,u,p,g)}up((h,d,u)=>i.getBlockLight(h,d,u),(h,d,u,p)=>i.setBlockLight(h,d,u,p),s,a),eo(i,!1,a)}const wl=15,Ml=77,El=31,SM=601,wM=733,MM=909;class EM{constructor(e){L(this,"seedInt");L(this,"campChests",new Set);L(this,"pHeight");L(this,"pDetail");L(this,"pRidge");L(this,"pMountMask");L(this,"pTemp");L(this,"pHumid");L(this,"pCave");L(this,"pCave2");L(this,"pUnderstone");this.seedInt=e>>>0,this.pHeight=new ai(this.seedInt+1),this.pDetail=new ai(this.seedInt+2),this.pRidge=new ai(this.seedInt+3),this.pMountMask=new ai(this.seedInt+wl),this.pTemp=new ai(this.seedInt+Ml),this.pHumid=new ai(this.seedInt+El),this.pCave=new ai(this.seedInt+SM),this.pCave2=new ai(this.seedInt+wM),this.pUnderstone=new ai(this.seedInt+MM)}mountainMaskAt(e,t){return gM(.12,.52,this.pMountMask.fbm2(e*8e-4+wl,t*8e-4+wl,2))}temperatureAt(e,t,n){return this.pTemp.noise2(e*.0011,t*.0011)*.75+this.pTemp.noise2(e*.004+Ml,t*.004+Ml)*.25-(n-un)*.007}humidityAt(e,t){return this.pHumid.noise2(e*.0013+El,t*.0013+El)}columnHeight(e,t){const n=this.pHeight.fbm2(e*.0016,t*.0016,4),r=this.pRidge.ridged2(e*.0045,t*.0045,3),s=this.mountainMaskAt(e,t),a=this.pDetail.fbm2(e*.02,t*.02,3),o=un+n*12+s*(r*34-4)+a*2.5;return ja(Math.round(o),3,Ye-12)}biomeAtColumn(e,t,n){if(n<un-1)return Ot.OCEAN;if(n<=un+1)return Ot.BEACH;const r=this.mountainMaskAt(e,t);if(n>un+26||r>.3&&n>un+12)return Ot.MOUNTAINS;const s=this.temperatureAt(e,t,n),a=this.humidityAt(e,t);return s>.18&&a<.15?Ot.DESERT:s<-.25?Ot.SNOW_TAIGA:a>.05?Ot.FOREST:Ot.PLAINS}generateChunk(e){const t=new Int16Array(le*Ee),n=new Uint8Array(le*Ee);for(let r=0;r<Ee;r++)for(let s=0;s<le;s++){const a=e.cx*le+s,o=e.cz*Ee+r,l=this.columnHeight(a,o);t[r*le+s]=l;const c=this.biomeAtColumn(a,o,l);n[r*le+s]=c,e.setBiome(s,r,c),this.fillColumn(e,s,r,a,o,l,c)}this.placeOreVeins(e,t),this.decorateCaves(e,n,t),this.decorateSurface(e,n,t),this.placeStructures(e,n,t),e.blocks[Lt(0,0,0)]=C.BEDROCK,e.generated=!0,e.recomputeAllHeights(),e.modified=!1}fillColumn(e,t,n,r,s,a,o){const l=Pr(o),c=a<=un,h=a<un-7;e.setBlockRaw(t,0,n,C.BEDROCK);for(let d=1;d<=a;d++){let u;d===a?u=h&&o===Ot.OCEAN?Iy(r,s,this.seedInt)<.5?C.GRAVEL:C.SAND:l.topBlock:d>=a-l.fillerDepth?u=l.fillerBlock:d>1&&o===Ot.DESERT&&d>a-6?u=C.SANDSTONE:u=this.understoneTop(r,s)>d?C.UNDERSTONE:C.STONE,this.shouldCarve(r,d,s,a,c)&&(u=C.AIR),u!==C.AIR&&e.setBlockRaw(t,d,n,u)}if(a<un)for(let d=a+1;d<=un;d++)e.setBlockRaw(t,d,n,C.WATER);l.snow&&!c&&a+1<Ye&&this.shouldSnowCap(o,a)&&e.getBlock(t,a+1,n)===C.AIR&&!this.shouldCarve(r,a+1,s,a,c)&&e.setBlockRaw(t,a+1,n,C.SNOW_BLOCK)}shouldSnowCap(e,t){return e===Ot.MOUNTAINS&&t>un+16}understoneTop(e,t){return 15+Math.round(this.pUnderstone.fbm2(e*.01,t*.01,2)*7)}shouldCarve(e,t,n,r,s){return t<=1||s&&t>r-5?!1:this.pCave.noise3(e*.05,t*.075,n*.05)>.6||t<40&&this.pCave2.noise3(e*.085,t*.11,n*.085)>.72}placeOreVeins(e,t){const n=new ji(ws(e.cx,e.cz,this.seedInt^24301)),r=[{ore:C.COAL_ORE,count:10,minY:6,maxY:58,size:8},{ore:C.COPPER_ORE,count:6,minY:6,maxY:46,size:7},{ore:C.FERRITE_ORE,count:5,minY:4,maxY:40,size:6},{ore:C.EMBER_ORE,count:3,minY:4,maxY:30,size:5},{ore:C.AURUM_ORE,count:2,minY:2,maxY:24,size:5},{ore:C.AETHERITE_ORE,count:1,minY:2,maxY:15,size:4}];for(const s of r)for(let a=0;a<s.count;a++){const o=n.nextInt(le),l=n.nextInt(Ee),c=t[l*le+o],h=n.intRange(Math.min(s.minY,c-1),Math.min(s.maxY,Math.max(s.minY,c-2)));let d=o,u=h,p=l;const g=n.intRange(Math.max(2,s.size-3),s.size);for(let _=0;_<g;_++){if(u>1&&u<Ye){const m=e.getBlock(d,u,p);(m===C.STONE||m===C.UNDERSTONE)&&e.setBlockRaw(d,u,p,s.ore)}const f=n.nextInt(6);f===0&&d<le-1?d++:f===1&&d>0?d--:f===2?u++:f===3?u--:f===4&&p<Ee-1?p++:f===5&&p>0&&p--}}}decorateCaves(e,t,n){for(let r=0;r<Ee;r++)for(let s=0;s<le;s++){const a=n[r*le+s],o=t[r*le+s],l=Pr(o),c=e.cx*le+s,h=e.cz*Ee+r,d=Math.min(a-2,52);for(let u=2;u<=d;u++){if(e.getBlock(s,u,r)!==C.AIR)continue;const p=e.getBlock(s,u-1,r),g=e.getBlock(s,u+1,r);if(p===C.AIR||g!==C.AIR)continue;const _=Yh(c,u,h,this.seedInt^51729);(p===C.STONE||p===C.UNDERSTONE||p===C.DIRT||p===C.SAND)&&(_<.012?e.setBlockRaw(s,u,r,C.GLOWSHROOM):_<.016&&u<30&&p===C.UNDERSTONE?e.setBlockRaw(s,u,r,C.GLOWCRYSTAL):_<.02&&u<22&&p===C.UNDERSTONE?e.setBlockRaw(s,u,r,C.FUME_VENT):_<.05&&l.snow&&g===C.AIR&&e.setBlockRaw(s,u,r,C.ICICLE))}}}decorateSurface(e,t,n){for(let r=0;r<Ee;r++)for(let s=0;s<le;s++){const a=n[r*le+s],o=Pr(t[r*le+s]),l=e.cx*le+s,c=e.cz*Ee+r,h=e.getBlock(s,a,r);if(e.getBlock(s,a+1,r)!==C.AIR||h===C.WATER||h===C.AIR)continue;const d=Yh(l,9871,c,this.seedInt);if(h===C.GRASS||h===C.SNOW_GRASS)if(d<o.grassDensity)e.setBlockRaw(s,a+1,r,C.TALL_GRASS);else if(d<o.grassDensity+o.flowerDensity){const u=Ec(l,555,c,this.seedInt)%3;e.setBlockRaw(s,a+1,r,u===0?C.FLOWER_RED:u===1?C.FLOWER_YELLOW:C.FLOWER_BLUE)}else d<o.grassDensity+o.flowerDensity+.004&&e.setBlockRaw(s,a+1,r,C.DEWBERRY_FULL);else if(h===C.SAND&&o.id===Ot.DESERT)if(d<o.cactusDensity){const u=1+Ec(l,999,c,this.seedInt)%3;for(let p=1;p<=u&&a+p<Ye;p++)e.setBlockRaw(s,a+p,r,C.CACTUS)}else d<o.cactusDensity+.003&&e.setBlockRaw(s,a+1,r,C.DEAD_BUSH)}this.placeTrees(e,t,n)}placeTrees(e,t,n){const r=new ji(ws(e.cx,e.cz,this.seedInt^32485));let s=Pr(t[Ee/2*le+le/2]).treeAttempts;if(s!==0)for(let a=0;a<s;a++){const o=r.intRange(3,le-4),l=r.intRange(3,Ee-4),c=n[l*le+o],h=Pr(t[l*le+o]);if(h.tree==="none")continue;const d=e.getBlock(o,c,l),u=e.getBlock(o,c+1,l);!(d===h.topBlock||h.tree==="pine"&&(d===C.STONE||d===C.SNOW_GRASS||d===C.PERMAFROST))||u!==C.AIR||h.treeAttempts>4&&!r.chance(.85)||(h.tree==="sable"?this.placeSableTree(e,o,c+1,l,r):h.tree==="pine"?this.placePineTree(e,o,c+1,l,r):h.tree==="dune"&&this.placeDuneTree(e,o,c+1,l,r))}}setIfReplaceable(e,t,n,r,s){if(t<0||t>=le||r<0||r>=Ee||n<0||n>=Ye)return;const a=e.getBlock(t,n,r);(a===C.AIR||a===C.LEAVES||a===C.LEAVES_PINE||a===C.LEAVES_DUNE||a===C.TALL_GRASS)&&e.setBlockRaw(t,n,r,s)}placeSableTree(e,t,n,r,s){const a=s.intRange(4,5);for(let c=0;c<a;c++)this.setIfReplaceable(e,t,n+c,r,C.LOG);const o=n+a,l=[{dy:-1,r:2},{dy:0,r:2},{dy:1,r:1},{dy:2,r:1}];for(const c of l)for(let h=-c.r;h<=c.r;h++)for(let d=-c.r;d<=c.r;d++)h===0&&d===0&&c.dy<=1||Math.abs(h)===c.r&&Math.abs(d)===c.r&&c.r>1||this.setIfReplaceable(e,t+h,o+c.dy,r+d,C.LEAVES);this.setIfReplaceable(e,t,o+2,r,C.LEAVES)}placePineTree(e,t,n,r,s){const a=s.intRange(6,9);for(let c=0;c<a;c++)this.setIfReplaceable(e,t,n+c,r,C.LOG_PINE);const o=n+a-1;let l=0;for(let c=o+1;c>=n+1;c--){for(let h=-l;h<=l;h++)for(let d=-l;d<=l;d++)h===0&&d===0&&c<=o||Math.abs(h)+Math.abs(d)>l+1||this.setIfReplaceable(e,t+h,c,r+d,C.LEAVES_PINE);l=(l+1)%3}this.setIfReplaceable(e,t,o+1,r,C.LEAVES_PINE)}placeDuneTree(e,t,n,r,s){const a=s.intRange(3,4);for(let l=0;l<a;l++)this.setIfReplaceable(e,t,n+l,r,C.LOG_DUNE);const o=n+a;for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++)Math.abs(l)===2&&Math.abs(c)===2||this.setIfReplaceable(e,t+l,o,r+c,C.LEAVES_DUNE);for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)this.setIfReplaceable(e,t+l,o+1,r+c,C.LEAVES_DUNE);this.setIfReplaceable(e,t,o+2,r,C.LEAVES_DUNE)}placeStructures(e,t,n){const r=new ji(ws(e.cx,e.cz,this.seedInt^22300)),s=Pr(t[Ee/2*le+le/2]);if(r.chance(s.boulderChance)){const a=r.intRange(2,le-3),o=r.intRange(2,Ee-3),l=n[o*le+a],c=r.intRange(3,7);for(let h=0;h<c;h++){const d=a+r.intRange(-2,2),u=o+r.intRange(-2,2),p=l+r.intRange(0,1);d<0||d>=le||u<0||u>=Ee||e.getBlock(d,p,u)===C.AIR&&e.setBlockRaw(d,p,u,r.chance(.6)?C.MOSSY_STONE:C.STONE)}}if(r.chance(s.campChance)){const a=r.intRange(4,le-5),o=r.intRange(4,Ee-5),l=n[o*le+a];let c=!0,h=l,d=l;for(let u=-2;u<=2;u++)for(let p=-2;p<=2;p++){const g=n[(o+p)*le+(a+u)];g>h&&(h=g),g<d&&(d=g)}if(h-d>2&&(c=!1),c)for(let u=-2;u<=2&&c;u++)for(let p=-2;p<=2;p++){const g=n[(o+p)*le+(a+u)];if(e.getBlock(a+u,g,o+p)===C.WATER){c=!1;break}const _=Math.min(un+2,Ye-1);for(let f=g+1;f<=_;f++)if(e.getBlock(a+u,f,o+p)===C.WATER){c=!1;break}if(!c)break}if(c){const u=h;for(let p=-2;p<=2;p++)for(let g=-2;g<=2;g++){const _=e.getBlock(a+p,u,o+g);_!==C.WATER&&_!==C.BEDROCK&&e.setBlockRaw(a+p,u,o+g,C.PLANKS);for(let f=1;f<=3;f++){const m=e.getBlock(a+p,u+f,o+g);m!==C.AIR&&m!==C.PLANKS&&m!==C.WATER&&e.setBlockRaw(a+p,u+f,o+g,C.AIR)}}e.setBlockRaw(a,u+1,o,C.CAMPFIRE),e.setBlockRaw(a+1,u+1,o,C.LOG),e.setBlockRaw(a-1,u+1,o,C.LOG),e.setBlockRaw(a+2,u+1,o+2,C.CHEST),this.campChests.add(`${e.cx*le+a+2},${u+1},${e.cz*Ee+o+2}`)}}}}const oi=sb*As;class TM{constructor(e,t){L(this,"seedInt");L(this,"generator");L(this,"chunks",new Map);L(this,"storedChunks",new Map);L(this,"revisions",new Map);L(this,"time",0);L(this,"cacheKeys",new Float64Array(16).fill(Number.NaN));L(this,"cacheChunks",new Array(16).fill(void 0));this.seedInt=e>>>0,this.generator=t??new EM(this.seedInt)}chunkAt(e,t){const n=(e*31+t&15)>>>0,r=e*1e5+t;if(this.cacheKeys[n]===r)return this.cacheChunks[n];const s=this.chunks.get(Gi(e,t));return this.cacheKeys[n]=r,this.cacheChunks[n]=s,s}invalidateChunkCache(){this.cacheKeys.fill(Number.NaN),this.cacheChunks.fill(void 0)}get loadedChunkCount(){return this.chunks.size}isChunkLoaded(e,t){return this.chunks.has(Gi(e,t))}getChunkIfLoaded(e,t){return this.chunkAt(e,t)}ensureChunk(e,t){const n=Gi(e,t),r=this.chunks.get(n);if(r)return r;const s=new Fb(e,t);this.generator.generateChunk(s);const a=this.storedChunks.get(n);return a&&a.length===s.blocks.length&&(s.blocks.set(a),s.modified=!0,s.recomputeAllHeights(),this.storedChunks.delete(n)),this.chunks.set(n,s),this.invalidateChunkCache(),bd(this,s),s}unloadChunk(e,t){const n=Gi(e,t),r=this.chunks.get(n);return r&&(r.modified&&this.storedChunks.set(n,r.blocks.slice()),this.chunks.delete(n),this.invalidateChunkCache()),r}getBlock(e,t,n){if(t<0)return C.BEDROCK;if(t>=Ye)return C.AIR;const r=Math.floor(e/le),s=Math.floor(n/Ee),a=this.chunkAt(r,s);return a?a.blocks[Lt(e-r*le,t,n-s*Ee)]:C.AIR}isCampChest(e,t,n){return this.generator.campChests.has(`${e},${t},${n}`)}isBlockLoaded(e,t){return this.isChunkLoaded(Math.floor(e/le),Math.floor(t/Ee))}setBlock(e,t,n,r){if(t<1||t>=Ye)return!1;const s=Math.floor(e/le),a=Math.floor(n/Ee),o=this.chunkAt(s,a);if(!o)return!1;const l=e-s*le,c=n-a*Ee;return o.blocks[Lt(l,t,c)]===r?!1:(o.setBlockRaw(l,t,c,r),o.recomputeHeight(l,c),this.markMeshArea(e,n),bM(this,e,n),yM(this,e,t,n,Ff(r)),this.bumpRevision(Gi(s,a)),!0)}markMeshArea(e,t){const n=Math.floor(e/le),r=Math.floor(t/Ee);for(let s=-1;s<=1;s++)for(let a=-1;a<=1;a++){const o=s===0?0:s===1?(n+1)*le-e:e-(n*le-1),l=a===0?0:a===1?(r+1)*Ee-t:t-(r*Ee-1);if(o*o+l*l>15*15)continue;const c=this.getChunkIfLoaded(n+s,r+a);c&&(c.meshDirty=!0)}}getSkyLight(e,t,n){if(t>=Ye)return 15;if(t<0)return 0;const r=Math.floor(e/le),s=Math.floor(n/Ee),a=this.chunkAt(r,s);return a?a.skyLight[Lt(e-r*le,t,n-s*Ee)]:0}setSkyLight(e,t,n,r){if(t<0||t>=Ye)return;const s=Math.floor(e/le),a=Math.floor(n/Ee),o=this.chunkAt(s,a);o&&o.setSky(e-s*le,t,n-a*Ee,r)}getBlockLight(e,t,n){if(t<0||t>=Ye)return 0;const r=Math.floor(e/le),s=Math.floor(n/Ee),a=this.chunkAt(r,s);return a?a.blockLight[Lt(e-r*le,t,n-s*Ee)]:0}setBlockLight(e,t,n,r){if(t<0||t>=Ye)return;const s=Math.floor(e/le),a=Math.floor(n/Ee),o=this.chunkAt(s,a);o&&o.setBlockLight(e-s*le,t,n-a*Ee,r)}relightChunk(e){e.skyLight.fill(0),e.blockLight.fill(0),bd(this,e)}applySavedBlocks(e,t,n){const r=this.ensureChunk(e,t);r.blocks.set(n),r.modified=!0,this.bumpRevision(Gi(e,t)),r.recomputeAllHeights(),this.relightChunk(r),r.meshDirty=!0}getBiome(e,t){const n=Math.floor(e/le),r=Math.floor(t/Ee),s=this.getChunkIfLoaded(n,r);if(s)return s.getBiome(e-n*le,t-r*Ee);const a=this.generator.columnHeight(e,t);return this.generator.biomeAtColumn(e,t,a)}columnHeight(e,t){const n=Math.floor(e/le),r=Math.floor(t/Ee),s=this.getChunkIfLoaded(n,r);return s?s.columnHeight(e-n*le,t-r*Ee):this.generator.columnHeight(e,t)}highestSolidY(e,t){const n=Math.floor(e/le),r=Math.floor(t/Ee),s=this.getChunkIfLoaded(n,r);return s?s.topSolidY(e-n*le,t-r*Ee):this.generator.columnHeight(e,t)}findSpawn(){const e=(n,r)=>{const s=this.generator.columnHeight(n,r);return this.generator.biomeAtColumn(n,r,s)===Ot.OCEAN||s<=un+1?null:{x:n+.5,y:s+1.02,z:r+.5}},t=e(0,0);if(t)return t;for(let n=1;n<=48;n++){const r=[[n,0],[-n,0],[0,n],[0,-n],[n,n],[-n,n],[n,-n],[-n,-n]];for(const[s,a]of r){const o=e(s,a);if(o)return o}}return{x:.5,y:un+2,z:.5}}advanceTime(e){this.time+=e}get dayFraction(){const e=this.time%oi;return(e<0?e+oi:e)/oi}get dayFactor(){return ja(.5+.75*Math.sin(this.dayFraction*Math.PI*2),.08,1)}get isNight(){return this.dayFraction>.5}setTimeOfDay(e){const t=ja(e,0,.999);this.time=Math.floor(this.time/oi)*oi+Math.floor(t*oi)}skipToMorning(){this.time=(Math.floor(this.time/oi)+1)*oi}chunkRevision(e){return this.revisions.get(e)??0}bumpRevision(e){this.revisions.set(e,(this.revisions.get(e)??0)+1)}modifiedChunkData(){const e=new Map(this.storedChunks);for(const t of this.getModifiedChunks())e.set(Gi(t.cx,t.cz),t.blocks);return e}getModifiedChunks(){const e=[];for(const t of this.chunks.values())t.modified&&e.push(t);return e}}const AM=70,RM=.1,CM=4,LM=1,PM=.25,IM=6,DM=.45,NM=.6,kM=.05,UM=1,yd=7,FM=1.7,OM=.24,BM=400;function zM(i){return i==="peaceful"?0:i==="easy"?.6:i==="hard"?1.5:1}class GM{constructor(e,t,n={}){L(this,"world");L(this,"renderer");L(this,"scene");L(this,"camera");L(this,"materials");L(this,"chunkRenderer");L(this,"player");L(this,"streamer");L(this,"playerPosition",new B);L(this,"mode");L(this,"difficulty","normal");L(this,"inventory",new Za);L(this,"equipment",new $a);L(this,"mining",new AS);L(this,"drops",new Zy);L(this,"projectiles",new wS);L(this,"score",new PS(oi));L(this,"chunkEncoder",new $S);L(this,"containers",new Ya);L(this,"entities");L(this,"stats",new Ja);L(this,"entityRenderer");L(this,"attackCooldown",0);L(this,"bowCooldown",0);L(this,"trailTimer",0);L(this,"particles",new dM(0));L(this,"particleRenderer",null);L(this,"blockColors",null);L(this,"clouds",null);L(this,"stepDistance",0);L(this,"digSoundTimer",0);L(this,"quality");L(this,"respawnPoint",null);L(this,"events",{});L(this,"target",null);L(this,"dropRenderer",null);L(this,"rng");L(this,"selection");L(this,"atlas");L(this,"background",new Xe);L(this,"clock");L(this,"lastFrame");L(this,"heldView",null);L(this,"showHand",!0);L(this,"handInput",{swinging:!1,used:0});L(this,"lastHandFrame",0);L(this,"mobHurtSeen",new WeakMap);const r=n.quality??"medium";this.quality=r;const s=ir[r],a=n.renderDistance??s.renderDistance,o=t.findSpawn();this.world=t,this.score.reset(t.time),this.clock=n.clock??(()=>performance.now()),this.lastFrame=this.clock(),this.mode=n.mode??"survival",this.difficulty=n.difficulty??"normal",this.rng=new ji(t.seedInt^24301),this.player=new NS(t,o,{canFly:this.mode==="creative"}),this.entities=new Cy(new ji(t.seedInt^12648430)),this.renderer=new ib({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,s.pixelRatioCap)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=Zt,this.scene=new lf,this.scene.background=this.background,this.camera=new bn(AM,window.innerWidth/window.innerHeight,RM,(a+2)*16),this.camera.rotation.order="YXZ",this.selection=new Zm(new Qm(new mi(1.004,1.004,1.004)),new gf({color:1053720,transparent:!0,opacity:.7})),this.selection.visible=!1,this.scene.add(this.selection),this.entityRenderer=new Qw(this.scene,t),this.particles.setCap(s.particles),this.particleRenderer=new aM(this.scene,BM),this.clouds=new iM(this.scene,t.seedInt,a*16),this.clouds.setVisible(s.clouds),this.atlas=lp(),this.materials=cp(this.atlas,r);for(const l of[this.materials.terrain,this.materials.water,this.materials.plants])l.uniforms.uFogDistance.value=a*16;this.chunkRenderer=new Xw(this.scene,t,{atlas:this.atlas,materials:this.materials}),this.streamer=new vd(t,this.chunkRenderer,{renderDistance:a}),this.streamer.loadAllNow(o.x,o.z,LM),this.syncCamera(),this.chunkRenderer.update(this.chunkX,this.chunkZ),this.applySky()}get streamStats(){return this.streamer.stats}get atlasCanvas(){return this.atlas.image}attachIcons(e){this.blockColors=new sM(this.atlasCanvas),this.dropRenderer?.dispose(),this.dropRenderer=new Yw(this.scene,e),this.heldView=new Jw(this.camera.fov,e)}snapshot(){const{position:e,yaw:t,pitch:n}=this.player.state;return{seed:this.world.seedInt,mode:this.mode,time:this.world.time,player:{x:e.x,y:e.y,z:e.z,yaw:t,pitch:n,respawn:this.respawnPoint},stats:this.stats.toJSON(),inventory:this.inventory.toJSON(),armor:this.equipment.toJSON(),containers:this.containers.toJSON(),entities:this.entities.toJSON(),chunks:this.world.modifiedChunkData()}}saveFile(){const e=this.snapshot(),t=ZS(e,(n,r)=>this.chunkEncoder.encode(n,this.world.chunkRevision(n),r));return this.chunkEncoder.retain(e.chunks.keys()),t}restore(e){this.world.time=e.time,this.score.reset(this.world.time),this.inventory=Za.fromJSON(e.inventory),this.equipment=$a.fromJSON(e.armor),this.stats=Ja.fromJSON(e.stats),this.containers=Ya.fromJSON(e.containers),this.entities.load(e.entities),this.respawnPoint=e.player.respawn,this.drops.clear(),this.projectiles.clear(),this.mining.reset(),this.player.spawnAt(e.player),this.player.state.yaw=e.player.yaw,this.player.state.pitch=e.player.pitch,this.streamer.loadAllNow(e.player.x,e.player.z,1),this.syncCamera()}setRenderDistance(e){if(e!==this.streamer.renderDistance){this.streamer=new vd(this.world,this.chunkRenderer,{renderDistance:e}),this.camera.far=(e+2)*16,this.camera.updateProjectionMatrix();for(const t of[this.materials.terrain,this.materials.water,this.materials.plants])t.uniforms.uFogDistance.value=e*16}}setPixelRatioCap(e){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1)}get creative(){return this.mode==="creative"}damageScale(){return zM(this.difficulty)}update(e){const t=this.clock(),n=Math.min(Math.max((t-this.lastFrame)/1e3,0),PM);this.lastFrame=t,this.handInput={swinging:!!(e.active&&(e.attack||e.uses>0))},this.inventory.selectedIndex=e.hotbarSlot,e.active&&this.playerAlive&&(this.player.look(e.dyaw,e.dpitch),this.player.move(e.move,n));const{x:r,y:s,z:a}=this.player.state.position;this.streamer.update(r,a),this.syncCamera(),this.updateTarget(),e.active&&this.playerAlive?(this.tickStats(n,e.move),this.tickEntities(n),this.playerAlive&&this.interact(e,n)):this.mining.reset(),e.active&&(this.drops.tick(this.world,n,{x:r,y:s,z:a},o=>{const l=this.inventory.add(o);return(!l||l.count<o.count)&&this.sound("pickup","plant"),l}),this.tickProjectiles(n)),this.particles.step(n,this.world),e.active&&this.footsteps(n)}playerHit(e,t,n){const r=this.player.state.position;return Math.abs(e-r.x)<.45&&t>r.y-.2&&t<r.y+1.9&&Math.abs(n-r.z)<.45}tickProjectiles(e){if(this.projectiles.count===0)return;if(this.trailTimer+=e,this.trailTimer>=kM){this.trailTimer=0;for(const n of this.projectiles.list)this.trailParticle(n.x,n.y,n.z,n.hostile)}const t=this.projectiles.tick(this.world,e,(n,r,s)=>{if(n.hostile){const o=Math.max(1,Math.ceil(s/.15));for(let l=1;l<=o;l++){const c=s*l/o;if(this.playerHit(n.x+r.x*c,n.y+r.y*c,n.z+r.z*c))return this.playerAlive&&!this.creative&&this.hurtPlayer(n.damage,"mob",null),!0}return!1}const a=this.entities.raycast(n,r,s);return a?(this.entities.damage(a.entity,n.damage,n.x,n.z),this.sound("hurt","wool"),!0):!1});for(const n of t)n.blocked&&this.particles.burst(n.x,n.y,n.z,[15262415],this.rng,3)}trailParticle(e,t,n,r=!1){const s=this.particles;s.cap<=0||s.particles.length>=s.cap||s.particles.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:.16,maxLife:.16,color:r?16739166:15262415,size:r?.09:.06})}sound(e,t,n=1){this.events.onSound?.(e,t,n)}creatureSounds(e){const{x:t,y:n,z:r}=this.player.state.position;for(const s of this.entities.entities){const a=Math.hypot(s.x-t,s.y-n,s.z-r);if(a>18)continue;const o=Math.max(0,1-a/18),l=s.def.model??"biped",c=this.mobHurtSeen.get(s)??0;s.hurtTime>c&&this.sound("mob_hurt",l,o),this.mobHurtSeen.set(s,s.hurtTime),Math.random()<e*.07&&this.sound(`mob_${l}`,l,o*.8)}}materialOf(e){return ft(e).material}footsteps(e){const t=this.player.state;if(!t.onGround||t.flying){this.stepDistance=0;return}if(this.stepDistance+=Math.hypot(t.velocity.x,t.velocity.z)*e,this.stepDistance<FM)return;this.stepDistance=0;const{x:n,y:r,z:s}=t.position,a=this.world.getBlock(Math.floor(n),Math.floor(r)-1,Math.floor(s));a!==C.AIR&&this.sound("step",this.materialOf(a))}setQuality(e){this.quality=e;const t=ir[e];this.particles.setCap(t.particles),this.clouds?.setVisible(t.clouds)}updateTarget(){const e=this.player.eyePosition(),t=this.player.lookDirection(),n=this.creative?Nh:Dh,r=$f(this.world,e.x,e.y,e.z,t.x,t.y,t.z,n*Math.SQRT2+.001);this.target=r&&Zb(e.x,e.y,e.z,r,n)?r:null,this.selection.visible=this.target!==null,this.target&&this.selection.position.set(this.target.x+.5,this.target.y+.5,this.target.z+.5)}tickEntities(e){if(this.difficulty==="peaceful")for(let a=this.entities.entities.length-1;a>=0;a--)this.entities.entities[a].def.category==="hostile"&&this.entities.entities.splice(a,1);const{x:t,y:n,z:r}=this.player.state.position,s=this.difficulty==="peaceful";this.entities.tick(this.world,{x:t,y:n,z:r,alive:this.playerAlive&&!this.creative&&!s,eyeHeight:this.player.eyePosition().y-n},e,{damagePlayer:(a,o,l,c)=>{const h=a*this.damageScale();if(h<=0)return;const d=this.player.state.velocity;d.x+=l*yd,d.z+=c*yd,d.y=Math.max(d.y,4),this.hurtPlayer(h,"mob",o)},dropLoot:(a,o,l,c)=>this.drops.spawn(a,o,l,c),onKill:(a,o)=>{o&&!this.creative&&this.score.kill(),o&&this.events.onKilled?.()},shootProjectile:(a,o,l,c)=>{this.difficulty!=="peaceful"&&(this.projectiles.shoot(a,o,l,c*this.damageScale(),!0),this.sound("place","wood"))}}),this.creatureSounds(e)}get playerAlive(){return!this.stats.dead}hurtPlayer(e,t,n=null){if(this.creative||this.stats.dead)return;this.syncArmor();const r=this.stats.damage(e,t);r.amount<=0||((r.absorbed??0)>0&&this.equipment.wear(),this.events.onPlayerDamaged?.(r.amount,t,n),this.sound("hurt","wool"),r.died&&this.die())}die(){const{x:e,y:t,z:n}=this.player.state.position,r=XS(this.inventory);for(const s of this.equipment.slots)s&&r.push(s);this.equipment.clear();for(const s of r)this.drops.spawn(s,e+this.rng.range(-.6,.6),t+1,n+this.rng.range(-.6,.6),this.rng.range(2,5),1.5);this.mining.reset(),this.score.update(this.world.time),this.events.onDeath?.(this.stats.lastDamage)}respawn(){const e=this.respawnPoint??this.world.findSpawn();this.player.spawnAt(e),this.stats.respawn(),this.score.reset(this.world.time),this.streamer.loadAllNow(e.x,e.z,1),this.syncCamera()}syncArmor(){this.stats.armorPoints=this.equipment.points,this.stats.armorToughness=this.equipment.toughness}tickStats(e,t){if(this.creative||this.stats.dead)return;this.difficulty==="peaceful"&&this.stats.hunger<20&&(this.stats.hunger=20),this.syncArmor();const n=this.player.state,r=this.player.eyePosition(),s=this.stats.tick(e,{y:n.position.y,onGround:n.onGround,inWater:n.inWater,headInWater:Is(this.world.getBlock(Math.floor(r.x),Math.floor(r.y),Math.floor(r.z))),flying:n.flying,moving:t.forward!==0||t.strafe!==0,sprinting:n.sprinting});for(const a of s)(a.absorbed??0)>0&&this.equipment.wear(),this.events.onPlayerDamaged?.(a.amount,a.source,null),this.sound("hurt","wool"),a.died&&this.die()}hitEntity(){const e=this.player.eyePosition(),t=this.player.lookDirection(),n=this.creative?Nh:Dh,r=this.target?this.target.distance:n,s=this.entities.raycast(e,t,Math.min(n,r+.01));if(!s)return!1;if(this.attackCooldown>0)return!0;this.attackCooldown=DM;const a=this.inventory.selected,o=a?gi(a.item):void 0,{x:l,z:c}=this.player.state.position;return this.entities.damage(s.entity,o?o.damage:UM,l,c),o&&!this.creative&&this.inventory.damage(this.inventory.selectedIndex,1),!0}interact(e,t){const n=this.inventory.selected?.item??null;if(this.attackCooldown=Math.max(0,this.attackCooldown-t),this.bowCooldown=Math.max(0,this.bowCooldown-t),e.attack&&this.hitEntity())this.mining.reset();else if(e.attack){const r=this.mining.tick(this.world,this.target,n,t,this.creative);r&&this.onMiningEvent(r),this.digSoundTimer-=t,!r&&this.target&&this.mining.progress>0&&this.digSoundTimer<=0&&(this.digSoundTimer=OM,this.sound("dig",this.materialOf(this.target.id)))}else this.mining.reset();if(e.uses>0&&Ji(n??"")?.useAction==="bow")this.fireArrow();else for(let r=0;r<e.uses&&this.target;r++)this.use(this.target,e.move.sneak)}fireArrow(){if(this.bowCooldown>0)return;const e=Ji("bow")?.projectile;if(!e||!this.creative&&!this.inventory.consume("arrow",1))return;this.bowCooldown=NM;const t=this.player.eyePosition(),n=this.player.lookDirection();this.projectiles.shoot({x:t.x+n.x*.4,y:t.y+n.y*.4,z:t.z+n.z*.4},n,e.speed,e.damage),this.sound("place","wood")}fumeBurst(e){this.particles.burst(e.x+.5,e.y+1.05,e.z+.5,[12174025],this.rng,10),this.sound("dig","stone")}seedCampChest(e){if(!this.world.isCampChest(e.x,e.y,e.z)||this.containers.get(e.x,e.y,e.z))return;const t=this.containers.open("chest",e.x,e.y,e.z);if(t.kind!=="chest")return;let n=0;for(const r of vS(this.rng)){if(n>=t.slots.length)break;t.slots[n++]=r}}onMiningEvent(e){if(this.events.onMining?.(e),e.kind==="broken"){this.creative||this.score.blockBroken(),this.sound("break",this.materialOf(e.id)),this.blockColors&&this.particles.burst(e.x+.5,e.y+.5,e.z+.5,this.blockColors.colorsFor(e.id),this.rng),e.harvest&&this.dropBlock(e.id,e);for(const t of this.containers.remove(e.x,e.y,e.z))this.drops.spawn(t,e.x+.5,e.y+.5,e.z+.5);for(const t of mS(this.world,e.x,e.y,e.z))this.creative||this.dropBlock(t.id,t);e.wear>0&&this.inventory.damage(this.inventory.selectedIndex,e.wear)}}dropBlock(e,t){for(const n of $y(e,this.rng))this.drops.spawn(n,t.x+.5,t.y+.5,t.z+.5)}use(e,t){if(!t){this.seedCampChest(e);const o=pS(this.world,this.containers,e);if(o){o.kind==="bed"&&(this.respawnPoint=o.spawn),o.kind==="fume"&&this.fumeBurst(o.at),this.events.onInteract?.(o);return}}const n=this.inventory.selectedIndex,r=this.inventory.selected;if(!r)return;if(Va(r.item)){!this.creative&&this.stats.eat(r.item)&&(this.inventory.removeAt(n,1),this.sound("eat","plant"));return}if(Ji(r.item)?.useAction==="bone_meal"){sS(this.world,e.x,e.y,e.z,this.rng)&&!this.creative&&this.inventory.removeAt(n,1);return}const s=fS(this.world,e,r.item);if(s.ok){s.wear>0&&!this.creative&&this.inventory.damage(n,s.wear),s.consume&&!this.creative&&this.inventory.removeAt(n,1),s.give&&this.giveOrDrop(s.give);return}const a=dS(this.world,e,r.item,this.player.state.position);if(!a.ok){this.events.onPlaceFailed?.(a.reason);return}this.sound("place",this.materialOf(a.blockId)),this.events.onPlaced?.(),this.creative||(this.inventory.removeAt(n,1),a.give&&this.giveOrDrop(a.give))}giveOrDrop(e){const t=this.inventory.add(e);if(!t)return;const{x:n,y:r,z:s}=this.player.state.position;this.drops.spawn(t,n,r+1,s)}tick(){this.world.advanceTime(1),this.creative||this.score.update(this.world.time);const e=Lf/1e3;for(const[t,n,r,s]of this.containers.furnaces()){const a=Hy(s,e);if(!a.changed)continue;const o=this.world.getBlock(t,n,r);(o===C.FURNACE||o===C.FURNACE_LIT)&&this.world.setBlock(t,n,r,a.lit?C.FURNACE_LIT:C.FURNACE)}for(const t of this.world.chunks.values())for(let n=0;n<IM;n++){const r=t.cx*le+this.rng.nextInt(le),s=t.cz*Ee+this.rng.nextInt(Ee),a=1+this.rng.nextInt(Ye-2);aS(this.world,r,a,s,this.rng)}}render(){this.applySky(),this.chunkRenderer.update(this.chunkX,this.chunkZ),this.chunkRenderer.rebuildBudgeted(CM),this.dropRenderer?.sync(this.drops.drops,this.clock()/1e3),this.entityRenderer.sync(this.entities.entities.concat(this.entities.corpses),this.camera.position,this.camera.far,Math.max(this.world.dayFactor,Br),this.clock()/1e3);const e=Math.max(this.world.dayFactor,Br);this.particleRenderer?.sync(this.particles.particles,.35+.65*e),this.clouds?.update(this.camera.position.x,this.camera.position.z,this.clock()/1e3,e),this.renderer.render(this.scene,this.camera);const t=this.heldView;if(t&&this.showHand&&this.playerAlive){const n=this.clock(),r=Math.min(Math.max((n-this.lastHandFrame)/1e3,0),.1),s=this.player.state.velocity,{x:a,y:o,z:l}=this.player.eyePosition(),c=.3+.7*Math.max(this.world.getSkyLight(Math.floor(a),Math.floor(o),Math.floor(l))/15*e,this.world.getBlockLight(Math.floor(a),Math.floor(o),Math.floor(l))/15);this.lastHandFrame=n,t.setItem(this.inventory.slots[this.inventory.selectedIndex]??null),t.update(r,{swinging:this.handInput.swinging,speed:this.player.state.onGround?Math.hypot(s.x,s.z):0,light:Math.min(1,c)}),t.render(this.renderer,this.camera.aspect)}}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}dispose(){this.dropRenderer?.dispose(),this.particleRenderer?.dispose(),this.clouds?.dispose(this.scene),this.entityRenderer.dispose();for(const e of this.world.chunks.values())this.chunkRenderer.dispose(e.cx,e.cz);this.materials.terrain.dispose(),this.materials.water.dispose(),this.materials.plants.dispose(),this.atlas.dispose(),this.renderer.dispose()}get chunkX(){return Math.floor(this.player.state.position.x/le)}get chunkZ(){return Math.floor(this.player.state.position.z/Ee)}syncCamera(){const{position:e,yaw:t,pitch:n}=this.player.state,r=this.player.eyePosition();this.playerPosition.set(e.x,e.y,e.z),this.camera.position.set(r.x,r.y,r.z),this.camera.rotation.set(n,t,0)}applySky(){const e=Math.max(this.world.dayFactor,Br),t=mM(e);this.background.setRGB(t.horizon[0],t.horizon[1],t.horizon[2]),(this.sky??(this.sky=new nM(this.scene))).update(this.camera,t,this.world.dayFraction);for(const n of[this.materials.terrain,this.materials.water,this.materials.plants])n.uniforms.uDay.value=e,n.uniforms.uFogColor.value.setRGB(t.fog[0],t.fog[1],t.fog[2]),n.uniforms.uCameraPosition.value.copy(this.camera.position)}}const HM=300,hp=.0025,VM=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight"]),Un={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",sneak:"ShiftLeft",inventory:"KeyE",fly:"KeyF"};let to=new Map,Pc=new Set;function Sd(i){to=new Map,Pc=new Set;const e=new Set(Object.values(i));for(const t of Object.keys(Un))i[t]!==Un[t]&&(to.set(i[t],Un[t]),e.has(Un[t])||Pc.add(Un[t]))}function WM(i){return to.has(i)?to.get(i):Pc.has(i)?"Unbound":i}function XM(i){return i.replace(/^Key/,"").replace(/^Digit/,"").replace("Arrow","").replace("Left","L ").replace("Right","R ").replace("Space","Space").trim()}const li={prev:[],moving:!1,t:0};function KM(i,e,t,n,r,s){const a=Math.min(.05,(t-(li.t||t))/1e3);li.t=t;const o=n&&navigator.getGamepads?[...navigator.getGamepads()].find(f=>f&&f.connected):null;if(!o){li.moving&&(i.analogForward=0,i.analogStrafe=0,li.moving=!1);return}const l=f=>Math.abs(f)<.2?0:f,c=f=>!!o.buttons[f]?.pressed,h=li.prev,d=f=>c(f)&&!h[f],u=l(o.axes[0]??0),p=l(o.axes[1]??0),g=l(o.axes[2]??0),_=l(o.axes[3]??0);d(9)&&i.locked&&s(),i.locked&&((u||p||li.moving)&&(i.analogStrafe=u,i.analogForward=-p,li.moving=!!(u||p)),(g||_)&&au(i,g*a*650,_*a*650,hp),c(0)!==!!h[0]&&(c(0)?i.held.add("Space"):i.held.delete("Space")),c(1)!==!!h[1]&&(c(1)?i.held.add("ShiftLeft"):i.held.delete("ShiftLeft")),c(7)!==!!h[7]&&(i.attack=c(7)),d(6)&&i.usePresses++,d(4)&&no(i,i.hotbarSlot-1,e),d(5)&&no(i,i.hotbarSlot+1,e),d(3)&&e.onToggleInventory?.(),d(2)&&ou(i,"KeyF",!0,!1,t,e,{canFly:r}),d(10)&&(i.sprintLatched=!i.sprintLatched));for(let f=0;f<17;f++)h[f]=c(f)}function qM(){return{held:new Set,jumpAt:null,locked:!1,flying:!1,sprintLatched:!1,lastForwardTapMs:Number.NEGATIVE_INFINITY,lookYaw:0,lookPitch:0,hotbarSlot:0,attack:!1,usePresses:0,analogForward:0,analogStrafe:0,lookScale:1,invertY:!1}}function wd(i,e,t){const n=e.some(s=>i.held.has(s))?1:0,r=t.some(s=>i.held.has(s))?1:0;return n-r}function Md(i){return Math.max(-1,Math.min(1,i))}function dp(i){i.jumpAt=performance.now(),i.jumpSeen=!1}function YM(i){const e=i.jumpAt!==null&&(!i.jumpSeen||performance.now()-i.jumpAt<150);return i.jumpSeen=!0,e||(i.jumpAt=null),e||i.held.has("Space")}function $M(i){const e=Md(wd(i,["KeyW","ArrowUp"],["KeyS","ArrowDown"])+i.analogForward),t=Md(wd(i,["KeyD","ArrowRight"],["KeyA","ArrowLeft"])+i.analogStrafe);return{forward:e,strafe:t,jump:YM(i),sneak:i.held.has("ShiftLeft")||i.held.has("ShiftRight"),sprint:e>0&&i.sprintLatched,fly:i.flying}}function au(i,e,t,n){i.locked&&(i.lookYaw-=e*n*i.lookScale,i.lookPitch-=t*n*i.lookScale*(i.invertY?-1:1))}function ZM(i){const e={dyaw:i.lookYaw,dpitch:i.lookPitch};return i.lookYaw=0,i.lookPitch=0,e}function Ic(i){i.held.clear(),i.jumpAt=null,i.sprintLatched=!1,i.attack=!1,i.usePresses=0,i.analogForward=0,i.analogStrafe=0}function JM(i,e,t){return e===0?(i.attack=t&&i.locked,i.locked):e===2?(t&&i.locked&&i.usePresses++,i.locked):!1}function QM(i){const e=i.usePresses;return i.usePresses=0,e}function no(i,e,t){const n=(Math.floor(e)%Jt+Jt)%Jt;n!==i.hotbarSlot&&(i.hotbarSlot=n,t.onHotbarSelect?.(n))}function Dc(i,e,t){i.locked!==e&&(i.locked=e,e||Ic(i),t.onPauseChange?.(!e))}function ou(i,e,t,n,r,s,a){if(e==="F3")return t&&!n&&s.onToggleDebug?.(),!0;if(e==="KeyE")return t&&!n&&s.onToggleInventory?.(),!0;if(e.startsWith("Digit")){const o=Number(e.slice(5))-1;return Number.isInteger(o)&&o>=0&&o<Jt?(t&&!n&&(i.hotbarSlot=o,s.onHotbarSelect?.(o)),!0):!1}return i.locked?e==="KeyF"?(t&&!n&&a.canFly&&(i.flying=!i.flying,s.onFlyChange?.(i.flying)),!0):VM.has(e)?(t?(e==="KeyW"&&!n&&(r-i.lastForwardTapMs<=HM&&(i.sprintLatched=!0),i.lastForwardTapMs=r),e==="Space"&&!n&&dp(i),i.held.add(e)):(i.held.delete(e),e==="KeyW"&&(i.sprintLatched=!1)),!0):!1:(t||i.held.delete(e),!1)}function jM(i,e,t={},n={}){const r=n.sensitivity??hp,s=n.now??(()=>performance.now()),a={canFly:n.canFly??!1},o=()=>{if(document.pointerLockElement!==i){const f=i.requestPointerLock();f instanceof Promise&&f.catch(()=>{})}},l=()=>{Dc(e,document.pointerLockElement===i,t)},c=f=>{const m=f.target;m instanceof HTMLElement&&(m.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(m.tagName))||ou(e,WM(f.code),f.type==="keydown",f.repeat,s(),t,a)&&f.preventDefault()},h=()=>document.pointerLockElement===i,d=f=>{h()&&au(e,f.movementX,f.movementY,r)},u=f=>{h()&&JM(e,f.button,f.type==="mousedown")&&f.preventDefault()},p=f=>{!h()||!e.locked||f.deltaY===0||(f.preventDefault(),no(e,e.hotbarSlot+Math.sign(f.deltaY),t))},g=()=>{Ic(e)},_=f=>{f.preventDefault()};return i.addEventListener("click",o),i.addEventListener("contextmenu",_),document.addEventListener("pointerlockchange",l),document.addEventListener("mousemove",d),document.addEventListener("mousedown",u),document.addEventListener("mouseup",u),window.addEventListener("wheel",p,{passive:!1}),window.addEventListener("keydown",c),window.addEventListener("keyup",c),window.addEventListener("blur",g),()=>{i.removeEventListener("click",o),i.removeEventListener("contextmenu",_),document.removeEventListener("pointerlockchange",l),document.removeEventListener("mousemove",d),document.removeEventListener("mousedown",u),document.removeEventListener("mouseup",u),window.removeEventListener("wheel",p),window.removeEventListener("keydown",c),window.removeEventListener("keyup",c),window.removeEventListener("blur",g),document.pointerLockElement===i&&document.exitPointerLock(),Ic(e)}}const fp=["en","ar"],e1=new Set(["ar"]),qt=new Map,Yt=new Map;function mn(i){return i.split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}const io={wool:"White Wool",wool_red:"Red Wool",wool_blue:"Blue Wool",wool_yellow:"Yellow Wool",flower_red:"Red Flower",flower_yellow:"Yellow Flower",flower_blue:"Blue Flower",mushroom_red:"Red Mushroom",mushroom_brown:"Brown Mushroom",ferro_lantern:"Ferro Lantern",furnace_lit:"Furnace (Lit)",door_closed:"Oak Door",door_open:"Oak Door (Open)",farmland_wet:"Wet Farmland",dewberry_full:"Dewberry Bush",dewberry_empty:"Dewberry Bush (Empty)",rosestone:"Rosestone",palestone:"Palestone",straw_bale:"Straw Bale",wool_green:"Green Wool",wool_black:"Black Wool",emberlight:"Emberlight",glowshroom:"Glowshroom",understone:"Understone",understone_bricks:"Understone Bricks",permafrost:"Permafrost",frostglass:"Frostglass",ice:"Ice",cactus:"Cactus",wheat_0:"Wheat Sprout",wheat_1:"Young Wheat",wheat_2:"Growing Wheat",wheat_3:"Ripe Wheat",sapling_sable:"Sable Sapling",sapling_pine:"Pine Sapling",sapling_dune:"Dune Willow Sapling",log:"Sable Log",leaves:"Sable Leaves",log_pine:"Pine Log",leaves_pine:"Pine Leaves",log_dune:"Dune Willow Log",leaves_dune:"Dune Willow Leaves",stone_shard:"Stone Shard",cobbled_understone:"Cobbled Understone"},pp={air:"الهواء",stone:"حجر",grass:"عشب",dirt:"تراب",cobblestone:"حجر مكسر",sand:"رمل",sandstone:"حجر رملي",gravel:"حصى",water:"ماء",log:"جذع سابل",leaves:"أوراق سابل",planks:"ألواح خشبية",glass:"زجاج",coal_ore:"خام الفحم",copper_ore:"خام النحاس",ferrite_ore:"خام الفيريت",aurum_ore:"خام الأوروم",aetherite_ore:"خام الإيثريت",ember_ore:"خام الجمر",bedrock:"صخر الأساس",snow_block:"كتلة ثلج",snow_grass:"عشب ثلجي",ice:"جليد",permafrost:"أرض متجمدة",frostglass:"زجاج صقيعي",glowcrystal:"بلورة مضيئة",icicle:"دلاية جليدية",cactus:"صبار",tall_grass:"عشب طويل",flower_red:"زهرة حمراء",flower_yellow:"زهرة صفراء",flower_blue:"زهرة زرقاء",mushroom_red:"فطر أحمر",mushroom_brown:"فطر بني",dead_bush:"شجيرة يابسة",torch:"مشعل",crafting_table:"طاولة صناعة",furnace:"فرن",furnace_lit:"فرن موقَد",chest:"صندوق",bed:"سرير",door_closed:"باب خشبي",door_open:"باب خشبي (مفتوح)",bricks:"طوب",stone_bricks:"طوب حجري",mossy_stone:"حجر مطحلب",sandstone_bricks:"طوب رملي",emberstone:"حجر الجمر",emberstone_bricks:"طوب الجمر",rustrock:"صخر الصدأ",rustrock_bricks:"طوب الصدأ",emberlight:"ضوء الجمر",understone:"حجر الأعماق",understone_bricks:"طوب الأعماق",fume_vent:"فتحة أبخرة",farmland:"أرض زراعية",farmland_wet:"أرض زراعية مبللة",wheat_0:"شتلة قمح",wheat_1:"قمح صغير",wheat_2:"قمح متوسط",wheat_3:"قمح ناضج",log_pine:"جذع صنوبر",leaves_pine:"أوراق صنوبر",log_dune:"جذع صفصاف الدون",leaves_dune:"أوراق صفصاف الدون",clay:"طين",voidrock:"صخر العدم",wool:"صوف أبيض",wool_red:"صوف أحمر",wool_blue:"صوف أزرق",wool_yellow:"صوف أصفر",ferro_lantern:"فانوس فيريتي",campfire:"نار مخيم",glowshroom:"فطر مضيء",crystal_block:"كتلة بلورية",aurum_block:"كتلة أوروم",ferrite_block:"كتلة فيريت",copper_block:"كتلة نحاس",coal_block:"كتلة فحم",sapling_sable:"شتلة سابل",sapling_pine:"شتلة صنوبر",sapling_dune:"شتلة صفصاف الدون",dewberry_full:"نبتة توت الندى",dewberry_empty:"نبتة توت الندى (فارغة)",rosestone:"حجر وردي",palestone:"حجر شاحب",straw_bale:"بالة قش",wool_green:"صوف أخضر",wool_black:"صوف أسود"},t1={stick:"عصا",coal:"فحم",charcoal:"فحم نباتي",raw_ferrite:"فيريت خام",ferrite_ingot:"سبيكة فيريت",raw_copper:"نحاس خام",copper_ingot:"سبيكة نحاس",raw_aurum:"أوروم خام",aurum_ingot:"سبيكة أوروم",aetherite_gem:"جوهرة إيثريت",ember_dust:"غبار الجمر",clay_ball:"كرة طين",brick:"طوبة",stone_shard:"شظية حجر",string:"خيط",leather:"جلد",feather:"ريشة",bone:"عظم",ground_bone:"عظم مطحون",wheat:"قمح",seeds:"بذور",cobbled_understone:"حجر أعماق مكسر"},n1={apple:"تفاحة",bread:"خبز",dewberry:"توت الندى",raw_meat:"لحم نيء",cooked_meat:"لحم مشوي"},i1={pickaxe:"معول",axe:"فأس",shovel:"مجرفة",hoe:"معزقة",sword:"سيف"},r1={head:"خوذة",chest:"درع صدر",legs:"بنطال",feet:"حذاء"},s1={wood:"Wooden",stone:"Stone",ferrite:"Ferrite",aurum:"Aurum",aetherite:"Aetherite"},mp={wood:"خشبي",stone:"حجري",ferrite:"فيريتي",aurum:"أورومي",aetherite:"إيثريتي"},a1={head:"Helmet",chest:"Chestplate",legs:"Leggings",feet:"Boots"};for(const i of uo)i&&(qt.set(`block.${i.name}`,io[i.name]??mn(i.name)),Yt.set(`block.${i.name}`,pp[i.name]??io[i.name]??mn(i.name)));for(const i of uo)i&&(Jc.has(i.name)||(qt.set(`item.${i.name}`,io[i.name]??mn(i.name)),Yt.set(`item.${i.name}`,pp[i.name]??mn(i.name))));for(const i of Of)qt.set(`item.${i}`,io[i]??mn(i)),Yt.set(`item.${i}`,t1[i]??mn(i));for(const i of Bf)qt.set(`item.${i.id}`,mn(i.id)),Yt.set(`item.${i.id}`,n1[i.id]??mn(i.id));qt.set("item.bow","Shortbow");Yt.set("item.bow","قوس قصير");qt.set("item.arrow","Arrow");Yt.set("item.arrow","سهم");qt.set("item.ground_bone","Ground Bone");Yt.set("item.ground_bone","عظم مطحون");qt.set("item.name_tag","Name Tag");Yt.set("item.name_tag","بطاقة تسمية");qt.set("item.bucket","Bucket");Yt.set("item.bucket","دلو");qt.set("item.water_bucket","Water Bucket");Yt.set("item.water_bucket","دلو ماء");for(const i of zf)for(const e of Gf)qt.set(`item.${i.name}_${e}`,`${s1[i.name]} ${mn(e)}`),Yt.set(`item.${i.name}_${e}`,`${i1[e]??mn(e)} ${mp[i.name]}`);qt.set("item.ferrite_shears","Ferrite Shears");Yt.set("item.ferrite_shears","مقص فيريتي");for(const i of Hf)for(const e of Vf)qt.set(`item.${i.name}_${e}`,`${mn(i.name)} ${a1[e]}`),Yt.set(`item.${i.name}_${e}`,`${r1[e]} ${mp[i.name]??mn(i.name)}`);const o1={bramblehog:"Bramblehog",woolback:"Woolback",cluckhen:"Cluckhen",hornbleat:"Hornbleat",mossback:"Mossback",frostfawn:"Frostfawn",dunepip:"Dunepip",cave_crawler:"Cave Crawler",shadewisp:"Shadewisp",rattler:"Rattler",rime_wisp:"Rime Wisp"},l1={bramblehog:"شوكي",woolback:"صوفان",cluckhen:"دجاجة",hornbleat:"قرنان",mossback:"طحلبي",frostfawn:"ظبي الصقيع",dunepip:"عصفور الكثبان",cave_crawler:"زاحف الكهوف",shadewisp:"وهج الظل",rattler:"قعقع",rime_wisp:"وهج الصقيع"};for(const i of Ns)qt.set(`creature.${i.id}`,o1[i.id]??mn(i.id)),Yt.set(`creature.${i.id}`,l1[i.id]??mn(i.id));const c1={ocean:"Ocean",beach:"Beach",plains:"Plains",forest:"Forest",desert:"Desert",mountains:"Mountains",snow_taiga:"Snowy Taiga"},u1={ocean:"محيط",beach:"شاطئ",plains:"سهول",forest:"غابة",desert:"صحراء",mountains:"جبال",snow_taiga:"تايغا ثلجية"};for(const[i,e]of Object.entries(c1))qt.set(`biome.${i}`,e),Yt.set(`biome.${i}`,u1[i]??e);const h1={"ui.play":"Play","ui.new_world":"New World","ui.continue":"Continue","ui.world_name":"World Name","ui.seed":"Seed","ui.seed_placeholder":"leave empty for random","ui.game_mode":"Game Mode","ui.survival":"Survival","ui.creative":"Creative","ui.create":"Create","ui.load":"Load","ui.delete":"Delete","ui.back":"Back","ui.resume":"Resume","ui.settings":"Settings","ui.save_and_quit":"Save and Quit","ui.paused":"Paused","ui.inventory":"Inventory","ui.crafting":"Crafting","ui.creative_inventory":"Creative Inventory","ui.encyclopedia":"Encyclopedia","ui.health":"Health","ui.hunger":"Hunger","ui.breath":"Breath","ui.xp":"Experience","ui.level":"Level","ui.day":"Day","ui.time":"Time","ui.death_title":"You Died!","ui.respawn":"Respawn","ui.time_survived":"Time survived","ui.drops_lost":"Your items dropped where you died","ui.language":"Language","ui.render_distance":"Render Distance","ui.fov":"Field of View","ui.mouse_sensitivity":"Mouse Sensitivity","ui.volume_master":"Master Volume","ui.volume_music":"Music Volume","ui.volume_sfx":"Effects Volume","ui.invert_y":"Invert Y Axis","ui.quality":"Graphics Quality","ui.quality_low":"Low","ui.quality_medium":"Medium","ui.quality_high":"High","ui.fullscreen":"Fullscreen","ui.vsync":"VSync","ui.on":"On","ui.off":"Off","ui.keybinds":"Controls","ui.move_forward":"Move Forward","ui.move_back":"Move Back","ui.move_left":"Move Left","ui.move_right":"Move Right","ui.jump":"Jump","ui.sneak":"Sneak","ui.sprint":"Sprint","ui.inventory_key":"Inventory","ui.drop":"Drop Item","ui.attack":"Attack / Mine","ui.use":"Use / Place","ui.pick_block":"Pick Block","ui.toggle_fly":"Toggle Flight (Creative)","ui.encyclopedia_key":"Encyclopedia","ui.recipe_hint":"Recipes you can make are highlighted","ui.smelt":"Smelting","ui.fuel":"Fuel","ui.input":"Input","ui.output":"Output","ui.empty":"Empty","ui.search":"Search","ui.all":"All","ui.blocks":"Blocks","ui.items":"Items","ui.tools":"Tools","ui.armor":"Armor","ui.food":"Food","ui.creatures":"Creatures","ui.biomes":"Biomes","ui.obtained":"Obtained","ui.not_obtained":"Not obtained","ui.how_to_craft":"How to craft","ui.drops":"Drops","ui.hp":"Health","ui.found_in":"Found in","ui.at_y":"Below y =","ui.light":"Light","ui.day_light":"Daylight","ui.night_light":"Nightlight","ui.tool_required":"Tool","ui.any_tool":"Any tool","ui.hand":"Hand","ui.respawn_set":"Respawn point set","ui.sleeping":"Sleeping...","ui.morning":"Good morning!","ui.must_be_night":"You can only sleep at night","ui.monsters_nearby":"There are monsters nearby","ui.renamed":"Renamed to","ui.tamed":"Tamed!","ui.breed_ready":"Love mode","ui.baby_born":"A baby was born!","ui.food_level":"Food","ui.saturation":"Saturation","ui.eat_hint":"Right-click to eat","ui.place_hint":"Right-click to place","ui.no_room":"Not enough room","ui.night_speed":"Sleep to skip the night","ui.saved":"World saved","ui.autosaving":"Autosaving...","ui.loading":"Generating world...","ui.loading_chunks":"Loading chunks...","ui.controls_hint":"WASD move · Space jump · Shift sneak · E inventory · Q drop · F flight (creative) · Esc pause","ui.click_to_play":"Click to Play","ui.release_mouse":"Press Esc to release the mouse","ui.hide_ui":"F1 to hide interface","ui.help":"Help","ui.enable_audio":"Sound","ui.break_blocks":"To break blocks you need","ui.creative_only":"Creative mode only","ui.copied":"Copied to clipboard","ui.unknown_recipe":"No matching recipe","ui.learned":"Learned","ui.muted":"Muted"},d1={"ui.play":"العب","ui.new_world":"عالم جديد","ui.continue":"متابعة","ui.world_name":"اسم العالم","ui.seed":"البذرة","ui.seed_placeholder":"اتركه فارغًا لعشوائية","ui.game_mode":"نمط اللعب","ui.survival":"البقاء","ui.creative":"الإبداع","ui.create":"إنشاء","ui.load":"تحميل","ui.delete":"حذف","ui.back":"رجوع","ui.resume":"استئناف","ui.settings":"الإعدادات","ui.save_and_quit":"حفظ وخروج","ui.paused":"متوقف مؤقتًا","ui.inventory":"حقيبة","ui.crafting":"صناعة","ui.creative_inventory":"حقيبة الإبداع","ui.encyclopedia":"الموسوعة","ui.health":"الصحة","ui.hunger":"الجوع","ui.breath":"النفس","ui.xp":"الخبرة","ui.level":"المستوى","ui.day":"اليوم","ui.time":"الوقت","ui.death_title":"لقد متّ!","ui.respawn":"إعادة الظهور","ui.time_survived":"مدة البقاء","ui.drops_lost":"سقطت أدواتك حيث مت","ui.language":"اللغة","ui.render_distance":"مسافة العرض","ui.fov":"مجال الرؤية","ui.mouse_sensitivity":"حساسية الفأرة","ui.volume_master":"الصوت العام","ui.volume_music":"الموسيقى","ui.volume_sfx":"المؤثرات الصوتية","ui.invert_y":"اعكس المحور Y","ui.quality":"جودة الرسوميات","ui.quality_low":"منخفضة","ui.quality_medium":"متوسطة","ui.quality_high":"عالية","ui.fullscreen":"ملء الشاشة","ui.vsync":"مزامنة عمودية","ui.on":"تشغيل","ui.off":"إيقاف","ui.keybinds":"التحكم","ui.move_forward":"تقدّم","ui.move_back":"تراجع","ui.move_left":"يسار","ui.move_right":"يمين","ui.jump":"قفز","ui.sneak":"انخفاض","ui.sprint":"عدو","ui.inventory_key":"الحقيبة","ui.drop":"إسقاط العنصر","ui.attack":"هجوم / تعدين","ui.use":"استخدام / وضع","ui.pick_block":"التقاط الكتلة","ui.toggle_fly":"تفعيل الطيران (الإبداع)","ui.encyclopedia_key":"الموسوعة","ui.recipe_hint":"الوصفات المتاحة مميزة","ui.smelt":"صهر","ui.fuel":"وقود","ui.input":"المدخل","ui.output":"المخرج","ui.empty":"فارغ","ui.search":"بحث","ui.all":"الكل","ui.blocks":"كتل","ui.items":"عناصر","ui.tools":"أدوات","ui.armor":"دروع","ui.food":"طعام","ui.creatures":"مخلوقات","ui.biomes":"بيئات","ui.obtained":"تم الحصول عليه","ui.not_obtained":"لم يتم الحصول عليه","ui.how_to_craft":"طريقة الصناعة","ui.drops":"الإسقاطات","ui.hp":"الصحة","ui.found_in":"يتواجد في","ui.at_y":"تحت مستوى","ui.light":"الضوء","ui.day_light":"ضوء النهار","ui.night_light":"ضوء الليل","ui.tool_required":"الأداة","ui.any_tool":"أي أداة","ui.hand":"اليد","ui.respawn_set":"تم تحديد نقطة الظهور","ui.sleeping":"أنت نائم...","ui.morning":"صباح الخير!","ui.must_be_night":"يمكنك النوم في الليل فقط","ui.monsters_nearby":"هناك وحوش قريبة","ui.renamed":"تم التسمية","ui.tamed":"تم الترويض!","ui.breed_ready":"جاهز للتزاوج","ui.baby_born":"وُلد صغير!","ui.food_level":"الشبع","ui.saturation":"الإشباع","ui.eat_hint":"انقر بالزر الأيمن للأكل","ui.place_hint":"انقر بالزر الأيمن للوضع","ui.no_room":"لا توجد مساحة كافية","ui.night_speed":"نم لتخطي الليل","ui.saved":"تم حفظ العالم","ui.autosaving":"جارٍ الحفظ التلقائي...","ui.loading":"جارٍ توليد العالم...","ui.loading_chunks":"جارٍ تحميل المقاطع...","ui.controls_hint":"WASD للحركة · مسافة للقفز · Shift للانخفاض · E للحقيبة · Q للإسقاط · F للطيران (الإبداع) · Esc للإيقاف","ui.click_to_play":"انقر للعب","ui.release_mouse":"اضغط Esc لتحرير الفأرة","ui.hide_ui":"F1 لإخفاء الواجهة","ui.help":"مساعدة","ui.enable_audio":"الصوت","ui.break_blocks":"لكسر هذه الكتلة تحتاج","ui.creative_only":"في نمط الإبداع فقط","ui.copied":"تم النسخ","ui.unknown_recipe":"لا توجد وصفة مطابقة","ui.learned":"مكتشفة","ui.muted":"صامت"};for(const[i,e]of Object.entries(h1))qt.set(i,e);for(const[i,e]of Object.entries(d1))Yt.set(i,e);const f1={"game.title":"King Craft","ui.game_menu":"Game Menu","ui.save_quit":"Save and Quit to Title","game.save_now":"Save now","game.new_world_confirm":"Delete this saved world and start again?","game.info_save_loaded":"save loaded","game.info_new_world":"new world","game.info_no_saving":"saving unavailable in this browser","game.controls_desktop":`Left mouse break · Right mouse place or use · Wheel or 1-9 hotbar
WASD move · Space jump · Shift sneak · double-tap W sprint
E inventory · J encyclopedia · F fly (creative) · F3 debug · Esc pause`,"game.food":"Food","game.air":"Air","game.close":"Close","game.crafting_table":"Crafting table","game.chest":"Chest","game.furnace":"Furnace","game.furnace_slots":"Input · Fuel · Output","game.all_items":"All items","game.furnace_burning":"Fuel {fuel}% · Smelting {smelt}%","game.furnace_idle":"Not burning","game.toast_stronger_tool":"This needs a stronger tool","game.toast_no_support":"Needs a solid block below","game.toast_wrong_soil":"Cannot be planted here","game.toast_hit_by":"Hit by {name} (-{amount})","game.toast_drowning":"You are drowning","game.toast_starving":"You are starving","game.toast_saved":"World saved","game.toast_saved_session":"Saved for this session only","game.toast_save_failed":"Saving failed","game.toast_load_failed":"The saved world could not be loaded. Starting fresh.","game.toast_slept":"You slept through the night. Spawn point set.","game.toast_bed_day":"Spawn point set. You can only sleep at night.","game.death_mob":"You were defeated by a creature.","game.death_fall":"You fell from a high place.","game.death_drown":"You ran out of air.","game.death_starve":"You starved.","game.death_void":"You fell out of the world.","game.death_items":"Your items were dropped where you fell.","game.view_distance":"View distance","game.look_speed":"Look speed","game.hud_size":"HUD size","game.touch_controls":"Touch controls","game.auto":"Auto","game.sound":"Sound","game.difficulty":"Difficulty","game.mode":"Game mode","ui.tab_general":"General","ui.tab_video":"Video","ui.tab_audio":"Audio","ui.tab_controls":"Controls","game.invert_y":"Invert Y axis","game.gamepad":"Gamepad","game.keybinds":"Key bindings","game.press_key":"Press a key…","game.reset_keys":"Reset keys","game.gamepad_note":"Click inside the game once, then use the controller.","act.forward":"Forward","act.back":"Back","act.left":"Left","act.right":"Right","act.jump":"Jump","act.sneak":"Sneak","act.inventory":"Inventory","act.fly":"Fly (creative)","ui.worlds":"Worlds","ui.world_word":"World","ui.world_play":"Play","ui.world_delete":"Delete","ui.world_current":"Current","ui.world_name":"World name (optional)","ui.world_none":"No saved worlds yet.","game.world_delete_confirm":"Delete this world forever?","game.world_switch_confirm":"Save this world and switch to the other one?","ui.achievements":"Achievements","ui.achievement":"Achievement","ach.mine":"First block broken","ach.place":"First block placed","ach.wood":"Gathered wood","ach.craft":"Crafted something","ach.pickaxe":"Got a pickaxe","ach.kill":"Defeated a creature","ach.deep":"Went deep underground","tut.move":"Move with W A S D and look with the mouse.","tut.move_touch":"Move with the stick on the left and drag the screen to look.","tut.break":"Hold the mouse button on a block to break it.","tut.break_touch":"Press and hold on a block to break it, tap to place.","tut.bag":"Open the bag (E) and craft planks from wood.","tut.bag_touch":"Open the bag and craft planks from wood.","ui.create_world":"Create New World","ui.create":"Create World","ui.cancel":"Cancel","game.mode_change_confirm":"Switch game mode? The other mode has its own saved world.","game.rotate_button":"Play in landscape","game.rotate_failed":"Turn on auto-rotate on your phone, then turn it sideways.","game.diff_peaceful":"Peaceful","game.diff_easy":"Easy","game.diff_normal":"Normal","game.diff_hard":"Hard","game.settings_note":"Quality sets the default view distance and pixel density. Settings are saved in this browser.","game.language_note":"The new language applies instantly, without saving and reloading.","game.touch_bag":"Bag","game.touch_pause":"Pause","game.touch_sneak":"Sneak","game.touch_break":"Break","game.touch_place":"Place","game.touch_fly":"Fly","game.touch_sprint":"Sprint","game.touch_down":"Down","game.rotate_title":"Turn your phone sideways","game.rotate_hint":"King Craft is played in landscape.","game.touch_jump":"Jump","game.recipes":"Recipes","game.search_placeholder":"Search by name","game.no_results":"Nothing found","game.entries":"{count} entries","game.fact_hardness":"Hardness {value}","game.fact_unbreakable":"Cannot be broken","game.fact_tool":"Best tool: {tool}","game.fact_tier":"Needs a tool of tier {tier} or better to drop anything","game.fact_drops":"Drops: {items}","game.fact_drops_nothing":"Drops nothing","game.fact_light":"Gives off light level {value}","game.fact_made_by_hand":"Crafted by hand","game.fact_made_at_table":"Crafted at a crafting table","game.fact_ingredients":"Ingredients: {items}","game.fact_makes":"Makes {count} × {item}","game.fact_smelts_into":"Smelts into {item} in {seconds} s","game.fact_smelted_from":"Smelted from {item}","game.fact_used_in":"Used to make: {items}","game.fact_material":"A crafting material","game.fact_fuel":"Burns as fuel for {seconds} s","game.fact_food":"Restores {hunger} food","game.fact_tool_stats":"{kind}, tier {tier}, durability {durability}, damage {damage}","game.fact_health":"Health {value}","game.fact_behaviour_passive":"Peaceful, runs away when hurt","game.fact_behaviour_neutral":"Peaceful until attacked","game.fact_behaviour_hostile":"Hostile at night and in the dark","game.fact_damage":"Attack damage {value}","game.fact_ranged":"Attacks from up to {range} blocks away","game.fact_burns":"Burns in direct sunlight","game.fact_found_in":"Found in: {places}","game.fact_underground":"underground","game.anywhere":"anywhere","game.tool_pickaxe":"Pickaxe","game.tool_axe":"Axe","game.tool_shovel":"Shovel","game.tool_hoe":"Hoe","game.tool_sword":"Sword","game.tool_shears":"Shears"},p1={"game.title":"كينغ كرافت","ui.game_menu":"قائمة اللعبة","ui.save_quit":"احفظ واخرج إلى البداية","game.save_now":"احفظ الآن","game.new_world_confirm":"هل تريد حذف هذا العالم المحفوظ والبدء من جديد؟","game.info_save_loaded":"تم تحميل الحفظ","game.info_new_world":"عالم جديد","game.info_no_saving":"الحفظ غير متاح في هذا المتصفح","game.controls_desktop":`زر الفأرة الأيسر للكسر · الأيمن للوضع أو الاستخدام · العجلة أو 1-9 للشريط
WASD للحركة · المسافة للقفز · Shift للتسلل · W مرتين للركض
E للحقيبة · J للموسوعة · F للطيران (الإبداع) · F3 للتشخيص · Esc للإيقاف`,"game.food":"الطعام","game.air":"الهواء","game.close":"إغلاق","game.crafting_table":"طاولة الصناعة","game.chest":"الصندوق","game.furnace":"الفرن","game.furnace_slots":"المادة · الوقود · الناتج","game.all_items":"كل العناصر","game.furnace_burning":"الوقود {fuel}% · الصهر {smelt}%","game.furnace_idle":"الفرن مطفأ","game.toast_stronger_tool":"تحتاج أداة أقوى","game.toast_no_support":"تحتاج كتلة صلبة تحتها","game.toast_wrong_soil":"لا يمكن زراعتها هنا","game.toast_hit_by":"أصابك {name} (-{amount})","game.toast_drowning":"أنت تغرق","game.toast_starving":"أنت تتضوّر جوعاً","game.toast_saved":"تم حفظ العالم","game.toast_saved_session":"حُفظ لهذه الجلسة فقط","game.toast_save_failed":"فشل الحفظ","game.toast_load_failed":"تعذّر تحميل العالم المحفوظ، فبدأ عالم جديد.","game.toast_slept":"نمت حتى الصباح، وحُدّدت نقطة العودة.","game.toast_bed_day":"حُدّدت نقطة العودة. لا يمكنك النوم إلا ليلاً.","game.death_mob":"هزمك أحد المخلوقات.","game.death_fall":"سقطت من مكان مرتفع.","game.death_drown":"نفد منك الهواء.","game.death_starve":"مت من الجوع.","game.death_void":"سقطت خارج العالم.","game.death_items":"سقطت أغراضك في المكان الذي مت فيه.","game.view_distance":"مدى الرؤية","game.look_speed":"سرعة الالتفات","game.hud_size":"حجم الواجهة","game.touch_controls":"أزرار اللمس","game.auto":"تلقائي","game.sound":"الصوت","game.difficulty":"الصعوبة","game.mode":"نمط اللعب","ui.tab_general":"عام","ui.tab_video":"الصورة","ui.tab_audio":"الصوت","ui.tab_controls":"التحكم","game.invert_y":"عكس المحور الرأسي","game.gamepad":"يد الألعاب","game.keybinds":"مفاتيح التحكم","game.press_key":"اضغط مفتاحاً…","game.reset_keys":"إعادة المفاتيح الافتراضية","game.gamepad_note":"اضغط داخل اللعبة مرة واحدة، ثم استخدم اليد.","act.forward":"للأمام","act.back":"للخلف","act.left":"يسار","act.right":"يمين","act.jump":"قفز","act.sneak":"تسلل","act.inventory":"الحقيبة","act.fly":"طيران (إبداعي)","ui.worlds":"العوالم","ui.world_word":"عالم","ui.world_play":"العب","ui.world_delete":"احذف","ui.world_current":"الحالي","ui.world_name":"اسم العالم (اختياري)","ui.world_none":"لا توجد عوالم محفوظة بعد.","game.world_delete_confirm":"حذف هذا العالم نهائياً؟","game.world_switch_confirm":"حفظ هذا العالم والانتقال إلى الآخر؟","ui.achievements":"الإنجازات","ui.achievement":"إنجاز","ach.mine":"أول كتلة تكسرها","ach.place":"أول كتلة تضعها","ach.wood":"جمعت خشباً","ach.craft":"صنعت شيئاً","ach.pickaxe":"حصلت على معول","ach.kill":"هزمت مخلوقاً","ach.deep":"نزلت عميقاً تحت الأرض","tut.move":"تحرّك بالأزرار W A S D وانظر بالفأرة.","tut.move_touch":"تحرّك بالعصا على اليسار واسحب الشاشة للنظر.","tut.break":"اضغط مطولاً بزر الفأرة على كتلة لكسرها.","tut.break_touch":"اضغط مطولاً على كتلة لكسرها، واضغط مرة لوضع كتلة.","tut.bag":"افتح الحقيبة (E) واصنع ألواحاً من الخشب.","tut.bag_touch":"افتح الحقيبة واصنع ألواحاً من الخشب.","ui.create_world":"إنشاء عالم جديد","ui.create":"إنشاء العالم","ui.cancel":"إلغاء","game.mode_change_confirm":"تغيير نمط اللعب؟ لكل نمط عالمه المحفوظ الخاص.","game.rotate_button":"العب بالوضع الأفقي","game.rotate_failed":"شغّل التدوير التلقائي في جوالك، ثم اقلبه على جنب.","game.diff_peaceful":"مسالم","game.diff_easy":"سهل","game.diff_normal":"عادي","game.diff_hard":"صعب","game.settings_note":"تحدد الجودة مدى الرؤية الافتراضي ودقة العرض. تُحفظ الإعدادات في هذا المتصفح.","game.language_note":"اللغة الجديدة تُطبَّق فورًا، دون حفظ الصفحة ولا إعادة تحميلها.","game.touch_bag":"الحقيبة","game.touch_pause":"إيقاف","game.touch_sneak":"تسلل","game.touch_break":"كسر","game.touch_place":"وضع","game.touch_fly":"طيران","game.touch_sprint":"ركض","game.touch_down":"نزول","game.rotate_title":"اقلب جوالك على جنب","game.rotate_hint":"كينغ كرافت تُلعب بالوضع الأفقي.","game.touch_jump":"قفز","game.recipes":"الوصفات","game.search_placeholder":"ابحث بالاسم","game.no_results":"لا توجد نتائج","game.entries":"{count} مدخلاً","game.fact_hardness":"الصلابة {value}","game.fact_unbreakable":"لا يمكن كسرها","game.fact_tool":"الأداة المناسبة: {tool}","game.fact_tier":"تحتاج أداة من المستوى {tier} أو أعلى لتسقط شيئاً","game.fact_drops":"تُسقط: {items}","game.fact_drops_nothing":"لا تُسقط شيئاً","game.fact_light":"تُصدر ضوءاً بمستوى {value}","game.fact_made_by_hand":"تُصنع باليد","game.fact_made_at_table":"تُصنع على طاولة الصناعة","game.fact_ingredients":"المكونات: {items}","game.fact_makes":"تنتج {count} × {item}","game.fact_smelts_into":"تُصهر إلى {item} في {seconds} ث","game.fact_smelted_from":"تُصهر من {item}","game.fact_used_in":"تُستخدم لصنع: {items}","game.fact_material":"مادة للصناعة","game.fact_fuel":"تشتعل وقوداً لمدة {seconds} ث","game.fact_food":"تعيد {hunger} من الطعام","game.fact_tool_stats":"{kind}، المستوى {tier}، المتانة {durability}، الضرر {damage}","game.fact_health":"الصحة {value}","game.fact_behaviour_passive":"مسالم، يهرب إذا أُصيب","game.fact_behaviour_neutral":"مسالم ما لم تهاجمه","game.fact_behaviour_hostile":"عدائي ليلاً وفي الظلام","game.fact_damage":"ضرر الهجوم {value}","game.fact_ranged":"يهاجم من مسافة تصل إلى {range} كتلة","game.fact_burns":"يحترق تحت أشعة الشمس المباشرة","game.fact_found_in":"يوجد في: {places}","game.fact_underground":"تحت الأرض","game.anywhere":"في كل مكان","game.tool_pickaxe":"معول","game.tool_axe":"فأس","game.tool_shovel":"مجرفة","game.tool_hoe":"معزقة","game.tool_sword":"سيف","game.tool_shears":"مقص"};for(const[i,e]of Object.entries(f1))qt.set(i,e);for(const[i,e]of Object.entries(p1))Yt.set(i,e);const ro={en:qt,ar:Yt},m1=[{id:"en",label:"English"},{id:"ar",label:"العربية"}];function nt(i,e,t){let n=ro[e]?.get(i);if(n===void 0&&(n=ro.en.get(i)),n===void 0)return i;if(t)for(const[r,s]of Object.entries(t))n=n.split(`{${r}}`).join(String(s));return n}function g1(i,e){return nt(`block.${i}`,e)}function Sn(i,e){const t=ro[e]?.get(`item.${i}`);if(t!==void 0)return t;const n=ro.en.get(`item.${i}`);return n!==void 0?n:nt(`block.${i}`,e)}function gp(i,e){return nt(`creature.${i}`,e)}function _1(i,e){return nt(`biome.${i}`,e)}function x1(i){return e1.has(i)?"rtl":"ltr"}let xo="en";function v1(i){for(const e of i){const t=e.toLowerCase().split("-")[0];if(fp.includes(t))return t}return"en"}function b1(i){return typeof i=="string"&&fp.includes(i)}function Ed(i,e=typeof document>"u"?null:document.documentElement){xo=i,e&&(e.lang=i,e.dir=x1(i))}function K(i,e){return nt(i,xo,e)}function _p(i){return Sn(i,xo)}function y1(i){return gp(i,xo)}const S1=.006,kr=56,w1=220,Td=10,M1=350,Ad="bw-touch-styles",E1=`
.bw-touch-root{position:absolute;inset:0;z-index:1;pointer-events:none;touch-action:none;-webkit-user-select:none;user-select:none}
.bw-look{position:absolute;inset:0;pointer-events:auto}
.bw-stick{position:absolute;left:calc(18px + env(safe-area-inset-left));bottom:calc(18px + env(safe-area-inset-bottom));width:${kr*2}px;height:${kr*2}px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);pointer-events:auto}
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
`;function lu(){if(document.getElementById(Ad))return;const i=document.createElement("style");i.id=Ad,i.textContent=E1+X1(),document.head.append(i)}let Kn=null;function T1(i){if(lu(),document.body.classList.add("bw-mobile"),!Kn){Kn=Tn("div","bw-rotate",i),Tn("i","phone",Kn),Tn("div","t",Kn),Tn("p","",Kn);const e=Tn("button","bw-btn primary",Kn);e.type="button",e.addEventListener("click",()=>{xp().then(t=>{window.setTimeout(()=>{(!t||window.matchMedia("(orientation: portrait)").matches)&&(Kn.querySelector("p").textContent=K("game.rotate_failed"))},800)})})}Kn.querySelector(".t").textContent=K("game.rotate_title"),Kn.querySelector("p").textContent=K("game.rotate_hint"),Kn.querySelector("button").textContent=K("game.rotate_button")}function A1(){document.body.classList.remove("bw-mobile")}function xp(){const i=()=>screen.orientation?.lock?screen.orientation.lock("landscape").then(()=>!0,()=>!1):Promise.resolve(!1);try{const e=document.documentElement;return!document.fullscreenElement&&e.requestFullscreen?e.requestFullscreen({navigationUI:"hide"}).then(i,i):i()}catch{return Promise.resolve(!1)}}function Tn(i,e,t,n=""){const r=document.createElement(i);return r.className=e,n&&(r.textContent=n),t.append(r),r}function Rd(i,e,t,n){lu();const r=Tn("div","bw-touch-root hidden",i),s=Tn("div","bw-look",r),a=Tn("div","bw-stick",r),o=Tn("div","bw-knob",a),l=Tn("div","bw-top",r),c=Tn("div","bw-pad",r),h=[],d=(A,D,J)=>{A.addEventListener(D,J),h.push(()=>A.removeEventListener(D,J))};let u=null;const p=(A,D)=>{const J=Math.hypot(A,D),te=J>kr?kr/J:1,G=A*te,Z=D*te;o.style.transform=`translate(${G}px,${Z}px)`,e.analogStrafe=G/kr,e.analogForward=-Z/kr},g=()=>{const A=a.getBoundingClientRect();return{x:A.left+A.width/2,y:A.top+A.height/2}};d(a,"pointerdown",A=>{A.preventDefault(),u=A.pointerId,a.setPointerCapture(A.pointerId);const D=g();p(A.clientX-D.x,A.clientY-D.y)}),d(a,"pointermove",A=>{if(A.pointerId!==u)return;const D=g();p(A.clientX-D.x,A.clientY-D.y)});const _=A=>{A.pointerId===u&&(u=null,p(0,0))};d(a,"pointerup",_),d(a,"pointercancel",_);const f=new Map;d(s,"pointerdown",A=>{A.preventDefault(),s.setPointerCapture(A.pointerId);const D={x:A.clientX,y:A.clientY,startX:A.clientX,startY:A.clientY,start:performance.now(),timer:0,holding:!1};D.timer=window.setTimeout(()=>{Math.hypot(D.x-D.startX,D.y-D.startY)<=Td&&(D.holding=!0,e.attack=e.locked)},M1),f.set(A.pointerId,D)}),d(s,"pointermove",A=>{const D=f.get(A.pointerId);D&&(au(e,A.clientX-D.x,A.clientY-D.y,S1),D.x=A.clientX,D.y=A.clientY)});const m=A=>{const D=f.get(A.pointerId);if(!D)return;f.delete(A.pointerId),window.clearTimeout(D.timer),D.holding&&(e.attack=!1);const J=Math.hypot(A.clientX-D.startX,A.clientY-D.startY);!D.holding&&J<=Td&&performance.now()-D.start<=w1&&e.locked&&e.usePresses++};d(s,"pointerup",m),d(s,"pointercancel",m);const S=(A,D,J,te,G)=>{const Z=Tn("button",`bw-tbtn ${G?`ico ${G}`:""}`,A);return Z.type="button",Z.setAttribute("aria-label",D),Z.title=D,d(Z,"pointerdown",H=>{H.preventDefault(),H.stopPropagation(),Z.setPointerCapture(H.pointerId),J()}),te&&(d(Z,"pointerup",()=>te()),d(Z,"pointercancel",()=>te())),Z},E=A=>[()=>e.held.add(A),()=>e.held.delete(A)];S(l,K("game.touch_pause"),()=>n.onPause(),void 0,"pause"),S(l,K("game.touch_bag"),()=>t.onToggleInventory?.(),void 0,"bag");const[y,R]=E("Space");let T=null,P=null,v=null,M=null;const U=()=>{T?.classList.toggle("on",e.held.has("ShiftLeft")),v?.classList.toggle("on",e.sprintLatched),P?.classList.toggle("on",e.flying),M?.classList.toggle("off",!e.flying)};return n.canFly?P=S(c,K("game.touch_fly"),()=>{ou(e,"KeyF",!0,!1,performance.now(),t,{canFly:!0}),U()},void 0,"fly"):v=S(c,K("game.touch_sprint"),()=>{e.sprintLatched=!e.sprintLatched,U()},void 0,"sprint"),n.canFly&&(M=S(c,K("game.touch_down"),...E("ShiftRight"),"down")),T=S(c,K("game.touch_sneak"),()=>{e.held.has("ShiftLeft")?e.held.delete("ShiftLeft"):e.held.add("ShiftLeft"),U()},void 0,"sneak"),S(c,K("game.touch_jump"),()=>(dp(e),y()),R,"jump"),{root:r,setVisible(A){r.classList.toggle("hidden",!A),document.body.classList.toggle("bw-touch",A),A&&U()},detach(){for(const A of h)A();r.remove(),document.body.classList.remove("bw-touch")}}}const vn=(i,e)=>i+Math.random()*(e-i);function nn(i,e,t,n,r,s=0){return{type:"noise",filter:e,frequency:i,q:t,duration:n,gain:r,delay:s}}function Ut(i,e,t,n,r,s=0){return{type:"tone",wave:i,from:e,to:t,duration:n,gain:r,delay:s}}const Cd={grass:[3400,.9],plant:[4600,.8],sand:[5200,.6],snow:[3800,.5],dirt:[1500,.7]};function gs(i,e,t){const n=[],r=e;if(Cd[i]){const[s,a]=Cd[i],o=Math.round(3+e*6);for(let l=0;l<o;l++)n.push(nn(s*t*vn(.8,1.25),"bandpass",a,vn(.015,.035),r*vn(.22,.45),vn(0,.025+e*.05)));return i==="dirt"&&n.push(nn(380*t,"lowpass",.8,.07,r*.45)),n}switch(i){case"wood":return[nn(2200*t,"bandpass",1.5,.012,r*.35),Ut("sine",230*t,190*t,.09+e*.06,r*.32),Ut("triangle",510*t,470*t,.06,r*.14)];case"glass":return[nn(5200*t,"highpass",.7,.02,r*.25),Ut("sine",2600*t,2550*t,.12+e*.2,r*.12),Ut("sine",3900*t,3850*t,.09+e*.15,r*.08)];case"metal":case"gem":return[nn(3e3*t,"bandpass",4,.015,r*.3),Ut("sine",1180*t,1170*t,.14+e*.2,r*.12),Ut("sine",1870*t,1860*t,.1+e*.15,r*.08)];case"wool":return[nn(420*t,"lowpass",.5,.05+e*.05,r*.35)];case"liquid":return[Ut("sine",320*t,640*t,.07,r*.2),Ut("sine",420*t,880*t,.05,r*.14,vn(.03,.08))];default:return[nn(2600*t,"bandpass",1.6,.012,r*.45),nn(900*t,"bandpass",1.1,.05+e*.05,r*.35),nn(240*t,"lowpass",.7,.06,r*.3)]}}function R1(i,e="stone"){const t=vn(.9,1.1);switch(i){case"dig":return gs(e,.55,t);case"break":return[...gs(e,1,t),...gs(e,.5,t*.8).map(n=>({...n,delay:n.delay+.06}))];case"place":return[...gs(e,.7,t*.85),Ut("sine",150*t,95*t,.08,.22)];case"step":return gs(e,.35,t).map(n=>({...n,gain:n.gain*.9}));case"hurt":return[Ut("triangle",300*t,150*t,.17,.24),Ut("sine",150*t,90*t,.14,.2,.02),nn(700,"lowpass",.7,.1,.22)];case"craft":return[nn(1800,"bandpass",1.4,.03,.2),Ut("triangle",660,660,.08,.16,.02),Ut("triangle",990,990,.12,.14,.09)];case"eat":return[0,.14,.28].map(n=>nn(vn(1100,1700),"bandpass",1.4,vn(.05,.08),vn(.22,.32),n+vn(0,.02)));case"pickup":return[Ut("sine",780*t,1500*t,.07,.16),Ut("sine",1170*t,1900*t,.05,.08,.03)];case"mob_bird":return[0,vn(.09,.14),vn(.2,.28)].slice(0,Math.random()<.5?2:3).map(n=>Ut("sine",2300*t,3300*t,.06,.1,n));case"mob_quadruped":return[Ut("sawtooth",150*t,112*t,.38,.06),Ut("triangle",300*t,230*t,.38,.08)];case"mob_crawler":return[nn(3400*t,"highpass",.6,.5,.14),nn(1200*t,"bandpass",3,.3,.06,.1)];case"mob_biped":return[0,.06,.11,.19].map(n=>nn(2600*t,"bandpass",6,.03,.42,n+vn(0,.015)));case"mob_wisp":return[Ut("sine",600*t,900*t,.5,.07),Ut("sine",900*t,1350*t,.45,.05,.05)];case"mob_hurt":return[Ut("triangle",520*t,260*t,.14,.2),nn(1500,"bandpass",1,.08,.18)];default:return[]}}const C1=.035;class L1{constructor(){L(this,"ctx",null);L(this,"master",null);L(this,"noiseBuffer",null);L(this,"volume",.7);L(this,"lastPlayed",new Map)}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.master&&(this.master.gain.value=this.volume)}get muted(){return this.volume<=0}unlock(){if(this.volume<=0)return;const e=window.AudioContext??window.webkitAudioContext;if(e){if(!this.ctx){this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const t=Math.floor(this.ctx.sampleRate*.5);this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);let r=38177486;for(let s=0;s<t;s++)r=r*1664525+1013904223>>>0,n[s]=r/2147483648-1}this.ctx.state==="suspended"&&this.ctx.resume()}}play(e,t="stone",n=1){const r=this.ctx,s=this.master;if(!r||!s||this.volume<=0||r.state!=="running"||n<=.01)return;const a=`${e}:${t}`,o=r.currentTime;if(!(o-(this.lastPlayed.get(a)??-1)<C1)){this.lastPlayed.set(a,o);for(const l of R1(e,t)){const c=o+l.delay,h=r.createGain();if(h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,l.gain*n),c+.005),h.gain.exponentialRampToValueAtTime(1e-4,c+l.duration),h.connect(s),l.type==="noise"&&this.noiseBuffer){const d=r.createBufferSource();d.buffer=this.noiseBuffer;const u=r.createBiquadFilter();u.type=l.filter,u.frequency.value=l.frequency,u.Q.value=l.q,d.connect(u),u.connect(h),d.start(c,Math.random()*.3,l.duration+.02)}else if(l.type==="tone"){const d=r.createOscillator();d.type=l.wave,d.frequency.setValueAtTime(l.from,c),d.frequency.exponentialRampToValueAtTime(Math.max(1,l.to),c+l.duration),d.connect(h),d.start(c),d.stop(c+l.duration+.02)}}}}}const P1=250,I1=500;class D1{constructor(e,t){L(this,"raf",0);L(this,"last",0);L(this,"accumulator",0);L(this,"running",!1);L(this,"frames",0);L(this,"windowStarted",0);L(this,"fpsValue",0);L(this,"tickMs");L(this,"handlers");L(this,"step",e=>{if(!this.running)return;const t=Math.min(e-this.last,P1);for(this.last=e,this.accumulator+=t;this.accumulator>=this.tickMs;)this.handlers.tick(),this.accumulator-=this.tickMs;this.handlers.render(),this.frames+=1,e-this.windowStarted>=I1&&(this.fpsValue=this.frames*1e3/(e-this.windowStarted),this.frames=0,this.windowStarted=e),this.raf=requestAnimationFrame(this.step)});this.tickMs=e,this.handlers=t}get fps(){return this.fpsValue}get isRunning(){return this.running}start(){this.running||(this.running=!0,this.last=performance.now(),this.windowStarted=this.last,this.frames=0,this.accumulator=0,this.raf=requestAnimationFrame(this.step))}stop(){this.running&&(this.running=!1,cancelAnimationFrame(this.raf))}}class N1{constructor(e=60){L(this,"samples",[]);this.window=e}add(e){!Number.isFinite(e)||e<0||(this.samples.push(e),this.samples.length>this.window&&this.samples.shift())}get average(){return this.samples.length===0?0:this.samples.reduce((e,t)=>e+t,0)/this.samples.length}get worst(){return this.samples.length===0?0:Math.max(...this.samples)}}function k1(i,e,t,n,r){return[`Frame ${i.average.toFixed(1)} ms avg  ${i.worst.toFixed(1)} ms worst`,`Draw calls ${e.calls}  triangles ${e.triangles}`,`Geometries ${e.geometries}  textures ${e.textures}`,`Chunks +${t.loadedTotal} -${t.unloadedTotal}  entities ${n}  particles ${r}`]}class Ld{constructor(){L(this,"persistent",!1);L(this,"data",new Map)}async get(e){return this.data.get(e)??null}async put(e,t){this.data.set(e,t)}async delete(e){this.data.delete(e)}async keys(){return[...this.data.keys()]}}const U1="blockworld",qn="saves";function ya(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error??new Error("IndexedDB request failed"))})}class cu{constructor(e){L(this,"persistent",!0);this.db=e}static open(e){return new Promise((t,n)=>{const r=e.open(U1,1);r.onupgradeneeded=()=>{r.result.objectStoreNames.contains(qn)||r.result.createObjectStore(qn)},r.onsuccess=()=>t(new cu(r.result)),r.onerror=()=>n(r.error??new Error("IndexedDB open failed")),r.onblocked=()=>n(new Error("IndexedDB open blocked"))})}async get(e){const t=await ya(this.db.transaction(qn,"readonly").objectStore(qn).get(e));return typeof t=="string"?t:null}async put(e,t){await ya(this.db.transaction(qn,"readwrite").objectStore(qn).put(t,e))}async delete(e){await ya(this.db.transaction(qn,"readwrite").objectStore(qn).delete(e))}async keys(){return(await ya(this.db.transaction(qn,"readonly").objectStore(qn).getAllKeys())).map(String)}}async function F1(i){if(!i)return new Ld;try{return await cu.open(i)}catch{return new Ld}}function O1(){return Wf().filter(i=>i.kind!=="block"||!ft(i.blockId).creativeHidden).map(i=>i.id)}function B1(){const i=O1(),e=()=>i.map(n=>({item:n,count:Ds(n)})),t={title:K("game.all_items"),slots:e(),accepts:()=>!1,onChange:()=>{const n=e();for(let r=0;r<n.length;r++)t.slots[r]=n[r]}};return t}const Pd="bw-ui-styles",z1=1800,G1=`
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
`;function _i(){if(document.getElementById(Pd))return;const i=document.createElement("style");i.id=Pd,i.textContent=G1,document.head.append(i)}function $(i,e="",t){const n=document.createElement(i);return e&&(n.className=e),t?.append(n),n}function Nc(i,e,t){if(i.replaceChildren(),delete i.dataset.name,!e)return;const n=$("img","",i);n.src=t.urlFor(e.item),n.alt=e.item,n.draggable=!1,i.dataset.name=_p(e.item),e.count>1&&($("span","n",i).textContent=String(e.count));const r=Kr(e.item);if(r>0&&e.durability!==void 0&&e.durability<r){const s=e.durability/r,a=$("i","",$("span","d",i));a.style.width=`${Math.round(s*100)}%`,a.style.background=`hsl(${Math.round(s*120)},80%,50%)`}}function kc(i){return i?`${i.item}:${i.count}:${i.durability??""}`:"-"}const H1={K:"#1b1414",R:"#e0262b",D:"#8f1015",W:"#ffffff",E:"#3a3232",M:"#c4622d",N:"#7d3a17",H:"#f2a46a",O:"#e8e2cf",A:"#c9cdd2",G:"#868c94",B:"#3f8fe0",L:"#b9dcff",S:"#8b8b8b"};function V1(i){const e=document.createElement("canvas");e.width=9,e.height=9;const t=e.getContext("2d");return i.forEach((n,r)=>[...n].forEach((s,a)=>{s!=="."&&(t.fillStyle=H1[s],t.fillRect(a,r,1,1))})),`url(${e.toDataURL()})`}const W1={jump:["....K....","...KWK...","..KWWWK..",".KWWWWWK.","KKKWWWKKK","..KWWWK..","..KWWWK..","..KWWWK..","..KKKKK.."],sneak:[".........","KK.....KK","KWK...KWK",".KWK.KWK.","..KWKWK..","KK.KWK.KK","KWK.K.KWK",".KWK.KWK.","..KWKWK.."],down:["..KKKKK..","..KWWWK..","KKKWWWKKK",".KWWWWWK.","..KWWWK..","...KWK...","....K....","KKKKKKKKK","KWWWWWWWK"],sprint:[".KK..KK..",".KWK.KWK.","..KWK.KWK","...KWK.KW","...KWK.KW","..KWK.KWK",".KWK.KWK.",".KK..KK..","........."],fly:["KKKK.....","KWWWKK...",".KWWWWKK.","..KWWWWWK","KKKWWWWWK","KWWWWWWK.",".KWWWWK..","..KKKK...","........."],pause:["KKKK.KKKK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KKKK.KKKK"],bag:["...KKK...","..K...K..","KKKKKKKKK","KMMMMMMMK","KMMMKMMMK","KNNKWKNNK","KMMMKMMMK","KMMMMMMMK","KKKKKKKKK"],arrow:[".........","....S....","....SS...","SSSSSSS..","SSSSSSSS.","SSSSSSS..","....SS...","....S....","........."],phone:[".KKKKKKK.",".KWWWWWK.",".KWBBBWK.",".KWBBBWK.",".KWBBBWK.",".KWBBBWK.",".KWWWWWK.",".KWWKWWK.",".KKKKKKK."]};let Tl=null;function X1(){return Tl||(Tl=Object.entries(W1).map(([i,e])=>`.bw-tbtn.${i},.bw-rotate i.${i},.bw-inv-arrow.${i}{background-image:${V1(e)}}`).join(`
`))}let Al=null;function K1(){if(Al)return Al;const i=document.createElement("canvas");i.width=16,i.height=32;const e=i.getContext("2d"),t=(n,r,s,a,o)=>(e.fillStyle=o,e.fillRect(n,r,s,a));return t(4,0,8,8,"#d8a57a"),t(4,0,8,2,"#1d1a1a"),t(4,2,1,3,"#1d1a1a"),t(11,2,1,3,"#1d1a1a"),t(4,6,8,2,"#1d1a1a"),t(6,6,4,1,"#d8a57a"),t(6,3,1,1,"#fff"),t(7,3,1,1,"#3b2a1a"),t(9,3,1,1,"#3b2a1a"),t(10,3,1,1,"#fff"),t(4,0,8,1,"#e6b93c"),t(4,0,1,2,"#e6b93c"),t(7,0,2,2,"#e6b93c"),t(11,0,1,2,"#e6b93c"),t(7,1,1,1,"#d23b32"),t(4,8,8,12,"#a8262c"),t(7,8,2,12,"#f1e7d0"),t(0,8,4,12,"#a8262c"),t(12,8,4,12,"#a8262c"),t(0,8,4,2,"#f1e7d0"),t(12,8,4,2,"#f1e7d0"),t(0,17,4,3,"#d8a57a"),t(12,17,4,3,"#d8a57a"),t(4,18,8,2,"#e6b93c"),t(4,20,8,9,"#4a3426"),t(7,22,2,7,"#3a281c"),t(4,29,8,3,"#1f1f1f"),Al=i.toDataURL()}let Rl=null;const q1={heart:"#e0426a",food:"#f5b32b",armor:"#9db4bb",air:"#4fe3f5"};function Y1(){if(Rl)return Rl;const i="rgba(4,20,26,.72)",e=[];for(const[t,n]of Object.entries(q1))e.push(`.bw-icon.${t}.full{background:${n}}`,`.bw-icon.${t}.half{background:linear-gradient(90deg,${n} 50%,${i} 50%)}`,`.bw-vcol.right .bw-icon.${t}.half{background:linear-gradient(270deg,${n} 50%,${i} 50%)}`,`.bw-icon.${t}.empty{background:${i}}`,`.bw-icons.${t}::before{background:${n}}`);return Rl=e.join(`
`)}class $1{constructor(e,t){L(this,"root");L(this,"crosshair");L(this,"progress");L(this,"progressFill");L(this,"vitals");L(this,"rows");L(this,"itemName");L(this,"itemNameTimer",0);L(this,"lastSelected",-1);L(this,"lastHealth");L(this,"hurtTimer");L(this,"slots",[]);L(this,"debug");L(this,"toastEl");L(this,"hotbarKey","");L(this,"toastTimer",0);if(this.icons=t,_i(),this.root=$("div","bw-hud",e),this.crosshair=$("div","bw-crosshair hidden",this.root),this.progress=$("div","bw-progress hidden",this.root),this.progressFill=$("i","",this.progress),!document.getElementById("bw-hud-icons")){const l=document.createElement("style");l.id="bw-hud-icons",l.textContent=Y1(),document.head.append(l)}const n=$("div","bw-bottom",this.root);this.itemName=$("div","bw-itemname",n),this.vitals=$("div","bw-vitals",n);const r=$("div","bw-vcol",this.vitals),s=$("div","bw-vcol right",this.vitals),a=(l,c)=>{const h=$("div",`bw-icons ${c}`,l),d=[];for(let u=0;u<10;u++)d.push($("i",`bw-icon ${c} empty`,h));return{el:h,icons:d}};this.rows={armor:a(r,"armor"),health:a(r,"heart"),air:a(s,"air"),hunger:a(s,"food")},this.lastHealth=-1,this.hurtTimer=0,this.relabel();const o=$("div","bw-hotbar",n);for(let l=0;l<Jt;l++){const c=$("div","bw-slot",o);this.slots.push(c)}this.debug=$("div","bw-panel bw-debug hidden",this.root),this.toastEl=$("div","bw-toast",this.root)}enableHotbarTaps(e){this.slots.forEach((t,n)=>{t.addEventListener("pointerdown",r=>{r.preventDefault(),e(n)})})}setPlaying(e){this.crosshair.classList.toggle("hidden",!e),e||this.setMiningProgress(0)}setHotbar(e,t){const n=`${t}|${e.slice(0,Jt).map(kc).join(",")}`;if(n!==this.hotbarKey){this.hotbarKey=n;for(let s=0;s<Jt;s++){const a=this.slots[s];Nc(a,e[s]??null,this.icons),$("span","k",a).textContent=String(s+1),a.classList.toggle("sel",s===t)}const r=e[t]??null;t!==this.lastSelected&&this.lastSelected!==-1&&r&&(this.itemName.textContent=_p(r.item),this.itemName.classList.add("show"),window.clearTimeout(this.itemNameTimer),this.itemNameTimer=window.setTimeout(()=>this.itemName.classList.remove("show"),1600)),this.lastSelected=t}}setVitals(e){if(this.vitals.classList.toggle("hidden",e===null),!e)return;const t=(n,r,s)=>{const a=Math.max(0,Math.min(20,Math.round(r/s*20)));n.icons.forEach((o,l)=>{const c=a>=l*2+2?"full":a===l*2+1?"half":"empty";o.dataset.mode!==c&&(o.dataset.mode=c,o.classList.remove("full","half","empty"),o.classList.add(c))})};t(this.rows.health,e.health,e.maxHealth),t(this.rows.hunger,e.hunger,e.maxHunger),t(this.rows.air,e.air,e.maxAir),t(this.rows.armor,e.armor??0,20),this.rows.air.el.classList.toggle("off",!e.showAir),this.rows.armor.el.classList.toggle("off",!(e.armor>0)),this.rows.health.el.classList.toggle("low",e.health<=4),this.rows.hunger.el.classList.toggle("low",e.hunger<=6),this.lastHealth>=0&&e.health<this.lastHealth&&(this.rows.health.el.classList.add("hurt"),window.clearTimeout(this.hurtTimer),this.hurtTimer=window.setTimeout(()=>this.rows.health.el.classList.remove("hurt"),350)),this.lastHealth=e.health}relabel(){this.rows.health.el.title=K("ui.health"),this.rows.hunger.el.title=K("game.food"),this.rows.air.el.title=K("game.air")}setMiningProgress(e){const t=e>0&&e<1;this.progress.classList.toggle("hidden",!t),t&&(this.progressFill.style.width=`${Math.round(e*100)}%`)}toggleDebug(){this.debug.classList.toggle("hidden")}get debugVisible(){return!this.debug.classList.contains("hidden")}setDebug(e){this.debug.textContent=e.join(`
`)}toast(e){this.toastEl.textContent=e,this.toastEl.classList.add("show"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.remove("show"),z1)}}const Z1={mob:"game.death_mob",fall:"game.death_fall",drown:"game.death_drown",starve:"game.death_starve",void:"game.death_void"};class J1{constructor(e,t){L(this,"root");L(this,"cause");L(this,"titleEl");L(this,"itemsEl");L(this,"respawnBtn");_i(),this.root=$("div","bw-screen bw-death hidden",e),this.root.style.background="linear-gradient(rgba(120,10,10,.35),rgba(80,0,0,.75))";const n=$("div","bw-panel bw-menu",this.root);this.titleEl=$("h1","",n),this.titleEl.textContent=K("ui.death_title"),this.cause=$("p","",n),this.itemsEl=$("p","",n),this.itemsEl.textContent=K("game.death_items");const r=$("button","bw-btn primary",n);r.type="button",r.textContent=K("ui.respawn"),r.addEventListener("click",t),this.respawnBtn=r}relabel(){this.titleEl.textContent=K("ui.death_title"),this.itemsEl.textContent=K("game.death_items"),this.respawnBtn.textContent=K("ui.respawn")}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.cause.textContent=e?K(Z1[e]):"",this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}}const Ri=32,Q1={1:"#a8793f",2:"#8d8f93",3:"#cfc8bd",4:"#e6b93c",5:"#4fd2c4"},j1=[["ferrite","#cfc8bd"],["copper","#d0814a"],["aurum","#e6b93c"],["aetherite","#4fd2c4"],["ember","#e2553a"],["coal","#2c2c30"],["charcoal","#3a3330"],["clay","#a9b0bd"],["brick","#a5533a"],["bone","#e8e2cf"],["leather","#8a5a34"],["string","#eeeeee"],["feather","#f4f4f0"],["wheat","#d9bf55"],["seeds","#7aa83f"],["apple","#d23b32"],["bread","#c48a43"],["dewberry","#6a4fc2"],["meat","#c25a4f"],["stone","#8d8f93"],["stick","#8a6236"],["bucket","#b9bec6"]];function at(i,e,t,n,r,s){i.fillStyle=s,i.fillRect(e*2,t*2,n*2,r*2)}function dn(i,e){const t=Number.parseInt(i.slice(1),16),n=Math.min(255,Math.round((t>>16&255)*e)),r=Math.min(255,Math.round((t>>8&255)*e)),s=Math.min(255,Math.round((t&255)*e));return`rgb(${n},${r},${s})`}function ys(i,e){for(let t=e;t<14;t++)at(i,14-t,t+1,2,1,"#7a5430")}const eE={pickaxe:(i,e)=>{ys(i,3);for(let t=0;t<9;t++)at(i,4+t,2+Math.abs(4-t)*.5,1,2,e);at(i,9,3,3,2,dn(e,.8))},axe:(i,e)=>{ys(i,3),at(i,6,1,5,5,e),at(i,5,2,2,3,dn(e,1.15))},shovel:(i,e)=>{ys(i,5),at(i,9,1,5,5,e),at(i,10,2,3,3,dn(e,1.15))},hoe:(i,e)=>{ys(i,3),at(i,6,2,6,2,e),at(i,6,4,2,2,dn(e,.8))},sword:(i,e)=>{for(let t=0;t<10;t++)at(i,4+t,11-t,2,2,t<2?"#7a5430":e);at(i,3,9,5,2,dn(e,.7))},shears:(i,e)=>{at(i,3,3,4,8,e),at(i,9,3,4,8,dn(e,.85)),at(i,3,11,4,3,"#a03a32"),at(i,9,11,4,3,"#a03a32")}};function tE(i){for(const[e,t]of j1)if(i.includes(e))return t;return`hsl(${Py(i.length*131+i.charCodeAt(0)*7+i.charCodeAt(i.length-1))%360},45%,55%)`}function nE(i,e){const t=tE(e),n=Ji(e);if(e==="stick"){ys(i,1);return}if(e.endsWith("bucket")){at(i,3,4,10,9,t),at(i,4,12,8,2,dn(t,.8)),e==="water_bucket"&&at(i,4,5,8,3,"#3a74d0");return}if(e.endsWith("_ingot")||e==="brick"){at(i,2,6,12,5,t),at(i,3,5,10,1,dn(t,1.2)),at(i,2,10,12,1,dn(t,.7));return}if(e.endsWith("_gem")||e.endsWith("_dust")){for(let r=0;r<6;r++)at(i,8-r,3+r,r*2,1,t);for(let r=0;r<6;r++)at(i,3+r,9+r,10-r*2,1,dn(t,.75));return}if(e==="seeds"){for(const[r,s]of[[4,5],[9,4],[6,9],[11,9],[8,12]])at(i,r,s,2,2,t);return}if(e==="wheat"){for(let r=0;r<3;r++)at(i,4+r*3,2,2,12,r===1?t:dn(t,.85));return}if(n?.kind==="food"){at(i,4,4,8,9,t),at(i,3,6,10,5,t),at(i,5,5,3,2,dn(t,1.3));return}at(i,3,4,10,9,t),at(i,4,3,8,11,t),at(i,5,5,3,2,dn(t,1.25)),at(i,4,11,8,2,dn(t,.7))}class iE{constructor(e){L(this,"canvases",new Map);L(this,"urls",new Map);this.atlas=e}canvasFor(e){const t=this.canvases.get(e);if(t)return t;const n=document.createElement("canvas");n.width=Ri,n.height=Ri;const r=n.getContext("2d");return r&&(r.imageSmoothingEnabled=!1,this.paint(r,e)),this.canvases.set(e,n),n}tileCanvas(e,t){const n=`${e}#${t}`,r=this.canvases.get(n);if(r)return r;const s=document.createElement("canvas");s.width=Ri,s.height=Ri;const a=s.getContext("2d"),o=Rs(e);if(a&&o>0){a.imageSmoothingEnabled=!1;const l=Qa(o,t);a.drawImage(this.atlas,l%Xt*hn,(Xt-1-Math.floor(l/Xt))*hn,hn,hn,0,0,Ri,Ri)}return this.canvases.set(n,s),s}urlFor(e){const t=this.urls.get(e);if(t)return t;const n=this.canvasFor(e).toDataURL();return this.urls.set(e,n),n}paint(e,t){const n=jc(t)?Rs(t):-1;if(n>0){const s=Qa(n,Qi),a=s%Xt*hn,o=(Xt-1-Math.floor(s/Xt))*hn;e.drawImage(this.atlas,a,o,hn,hn,0,0,Ri,Ri);return}const r=gi(t);if(r){const s=eE[r.kind];if(s){s(e,Q1[r.tier]??"#cccccc");return}}nE(e,t)}}function Ls(i){return!!i&&i.count>0}function rE(i,e){let t=e,n=e,r=-1,s=-1;for(let c=0;c<e;c++)for(let h=0;h<e;h++)Ls(i[c*e+h])&&(h<t&&(t=h),c<n&&(n=c),h>r&&(r=h),c>s&&(s=c));if(r<0||s<0)return null;const a=r-t+1,o=s-n+1,l=[];for(let c=0;c<o;c++)for(let h=0;h<a;h++){const d=i[(c+n)*e+(h+t)];l.push(Ls(d)?d:null)}return{width:a,height:o,cells:l}}function sE(i){let e=0;for(const o of i)o.length>e&&(e=o.length);if(e===0)return null;let t=e,n=i.length,r=-1,s=-1;for(let o=0;o<i.length;o++){const l=i[o];for(let c=0;c<l.length;c++)l[c]!==" "&&(c<t&&(t=c),o<n&&(n=o),c>r&&(r=c),o>s&&(s=o))}if(r<0||s<0)return null;const a=[];for(let o=n;o<=s;o++){const l=i[o];let c="";for(let h=t;h<=r;h++)c+=h<l.length?l[h]:" ";a.push(c)}return{width:r-t+1,height:s-n+1,rows:a}}function aE(i,e){const t=sE(i.pattern);if(!t||t.width!==e.width||t.height!==e.height)return!1;for(let n=0;n<t.height;n++)for(let r=0;r<t.width;r++){const s=e.cells[n*e.width+r],a=t.rows[n][r];if(a===" "){if(Ls(s))return!1}else{const o=i.key[a];if(!o||!s||s.item!==o)return!1}}return!0}function oE(i,e){const t=new Map;let n=0;for(const r of e.cells)Ls(r)&&(n++,t.set(r.item,(t.get(r.item)??0)+1));if(n!==i.ingredients.length)return!1;for(const r of i.ingredients){const s=t.get(r)??0;if(s<=0)return!1;t.set(r,s-1)}return!0}function vp(i,e){const t=rE(i,e);if(!t)return null;for(const n of Cs)if(n.type==="shaped"&&aE(n,t))return n;for(const n of Cs)if(n.type==="shapeless"&&oE(n,t))return n;return null}function lE(i,e,t){const n=Math.max(1,Ds(e));let r=t;for(;r>0;){const s=i.length>0?i[i.length-1]:void 0;if(s&&s.item===e&&s.count<n){const a=Math.min(n-s.count,r);s.count+=a,r-=a}else{const a=Math.min(n,r);i.push({item:e,count:a}),r-=a}}}function bp(i,e,t){const n=e*e,r=[];for(let a=0;a<n;a++){const o=i[a];r.push(Ls(o)?{item:o.item,count:o.count}:null)}const s=[];for(;;){const a=vp(r,e);if(!a)break;for(let o=0;o<n;o++){const l=r[o];l&&(l.count-=1,l.count<=0&&(r[o]=null))}lE(s,a.result.item,a.result.count);break}return{output:s,remaining:r}}function Yr(i){return gi(i)?1:Math.max(1,Ds(i))}function At(i,e){if(!i)return null;const t=e??i.count;if(t<=0)return null;const n={item:i.item,count:t};return i.durability!==void 0&&(n.durability=i.durability),n}function so(i,e){return i.item===e.item&&i.durability===e.durability&&Yr(i.item)>1}function cE(i,e,t){if(t==="left"){if(!e)return{slot:null,cursor:At(i)};if(!i)return{slot:At(e),cursor:null};if(so(i,e)){const n=Yr(i.item)-i.count,r=Math.min(n,e.count);return{slot:At(i,i.count+r),cursor:At(e,e.count-r)}}return{slot:At(e),cursor:At(i)}}if(!e){if(!i)return{slot:null,cursor:null};const n=Math.ceil(i.count/2);return{slot:At(i,i.count-n),cursor:At(i,n)}}return i?so(i,e)&&i.count<Yr(i.item)?{slot:At(i,i.count+1),cursor:At(e,e.count-1)}:{slot:At(i),cursor:At(e)}:{slot:At(e,1),cursor:At(e,e.count-1)}}function $r(i,e,t,n){let r=At(e);for(let s=t;s<n&&r;s++){const a=i[s];if(a&&so(a,r)){const o=Math.min(Yr(a.item)-a.count,r.count);if(o<=0)continue;i[s]=At(a,a.count+o),r=At(r,r.count-o)}}for(let s=t;s<n&&r;s++){if(i[s])continue;const a=Math.min(Yr(r.item),r.count);i[s]=At(r,a),r=At(r,r.count-a)}return r}function Id(i,e){const t=i[e];if(!t)return!1;const n=e<Jt?$r(i,t,Jt,i.length):$r(i,t,0,Jt);return n&&n.count===t.count?!1:(i[e]=n,!0)}function uu(i,e){const t=vp(i,e);return!t||t.station==="table"&&e===2?null:{item:t.result.item,count:t.result.count}}function uE(i,e,t){const n=uu(i,e);if(!n||t&&(!so(t,n)||t.count+n.count>Yr(t.item)))return null;const r=bp(i,e),s=r.output[0];if(!s)return null;const a=t?At(t,t.count+s.count):At(s);return{grid:r.remaining,cursor:a}}function hE(i,e,t){let n=i.map(s=>At(s)),r=0;for(let s=0;s<64;s++){const a=uu(n,e);if(!a)break;const o=t.map(c=>At(c));if($r(o,a,0,o.length))break;const l=bp(n,e);if(l.output.length===0)break;for(const c of l.output)$r(t,c,0,t.length);n=l.remaining,r+=a.count}return{grid:n,crafted:r}}const dE=4;class fE{constructor(e,t){L(this,"root");L(this,"cursorEl");L(this,"inventory",null);L(this,"grid",[]);L(this,"craftSize",2);L(this,"extra");L(this,"cursor",null);L(this,"onLeftover",()=>{});L(this,"dragFrom",null);L(this,"dragStart",{x:0,y:0});L(this,"elements",new Map);L(this,"statusEl",null);L(this,"closeHandler",()=>{});L(this,"craftHandler",()=>{});L(this,"tipEl",null);L(this,"onPointerDown",e=>{const t=this.refAt(e.target);t&&(e.preventDefault(),this.dragFrom=this.cursor?null:t,this.dragStart={x:e.clientX,y:e.clientY},this.apply(t,e.button===2?"right":"left",e.shiftKey),this.refresh(),this.moveCursor(e))});L(this,"onPointerUp",e=>{const t=this.dragFrom;if(this.dragFrom=null,!t||!this.cursor||!(Math.hypot(e.clientX-this.dragStart.x,e.clientY-this.dragStart.y)>dE))return;const n=this.refAt(document.elementFromPoint(e.clientX,e.clientY));!n||this.key(n)===this.key(t)||n.kind==="output"||(this.apply(n,"left",!1),this.refresh())});L(this,"onPointerMove",e=>{this.moveCursor(e),this.showTip(e)});this.icons=t,_i(),this.root=$("div","bw-screen hidden",e),this.cursorEl=$("div","bw-cursor hidden",e),this.root.addEventListener("pointerdown",this.onPointerDown),this.root.addEventListener("pointerup",this.onPointerUp),this.root.addEventListener("pointermove",this.onPointerMove),this.root.addEventListener("contextmenu",n=>n.preventDefault())}setCraftHandler(e){this.craftHandler=e}setCloseHandler(e){this.closeHandler=e}get isOpen(){return this.inventory!==null}open(e,t,n){this.inventory=e,this.craftSize=t.craftSize,this.grid=new Array(t.craftSize*t.craftSize).fill(null),this.extra=t.extra,this.cursor=null,this.onLeftover=n,this.build(t.title),this.root.classList.remove("hidden"),this.refresh()}close(){const e=this.inventory;if(e){for(const t of[...this.grid,this.cursor]){if(!t)continue;const n=e.add(t);n&&this.onLeftover(n)}this.grid=[],this.cursor=null,this.inventory=null,this.extra=void 0,this.root.classList.add("hidden"),this.cursorEl.classList.add("hidden"),this.cursorEl.dataset.stack="-"}}refresh(){if(!this.inventory)return;for(const[t,n]of this.elements){const r=this.stackAt(this.parseKey(t)),s=kc(r);n.dataset.stack!==s&&(n.dataset.stack=s,Nc(n,r,this.icons))}this.statusEl&&this.extra?.render&&(this.statusEl.textContent=this.extra.render());const e=kc(this.cursor);this.cursorEl.dataset.stack!==e&&(this.cursorEl.dataset.stack=e,this.cursorEl.classList.toggle("hidden",!this.cursor),Nc(this.cursorEl,this.cursor,this.icons))}build(e){lu(),this.root.replaceChildren(),this.elements.clear();const t=$("div","bw-panel bw-window bw-inv",this.root),n=$("div","bw-inv-head",t);$("h2","",n).textContent=e;const r=$("button","bw-inv-close",n);r.type="button",r.textContent="×",r.setAttribute("aria-label",K("game.close")),r.title=K("game.close"),r.addEventListener("click",()=>this.closeHandler());const s=$("div","bw-inv-top",t),a=this.extra,o=a&&this.craftSize===2&&a.slots.length===4,l=a&&a.slots.length>18;if(a&&!l){const _=$("div",`bw-inv-extra${o?" armor":""}`,s);o||($("div","bw-inv-label",_).textContent=a.title);const f=$("div","bw-grid",_);if(f.style.setProperty("--cols",String(o?1:Math.min(9,a.slots.length))),a.slots.forEach((m,S)=>this.slotEl(f,{kind:"extra",index:S})),this.statusEl=$("span","bw-inv-status",_),o){const m=$("div","bw-inv-figure",s);$("img","",m).src=K1()}}else this.statusEl=null;const c=$("div","bw-inv-craft",s);$("div","bw-inv-label",c).textContent=K("ui.crafting");const h=$("div","bw-inv-craftrow",c),d=$("div","bw-grid",h);if(d.style.setProperty("--cols",String(this.craftSize)),this.grid.forEach((_,f)=>this.slotEl(d,{kind:"grid",index:f})),$("i","bw-inv-arrow arrow",h),this.slotEl(h,{kind:"output"}).classList.add("out"),l){const _=$("div","bw-inv-list",t);$("div","bw-inv-label",_).textContent=a.title;const f=$("div","bw-grid",_);f.style.setProperty("--cols",String(Jt)),a.slots.forEach((m,S)=>this.slotEl(f,{kind:"extra",index:S}))}$("div","bw-inv-label",t).textContent=K("ui.inventory");const u=$("div","bw-grid",t);u.style.setProperty("--cols",String(Jt));const p=this.inventory?.slots.length??0;for(let _=Jt;_<p;_++)this.slotEl(u,{kind:"inv",index:_});$("div","bw-sep",t);const g=$("div","bw-grid",t);g.style.setProperty("--cols",String(Jt));for(let _=0;_<Jt;_++)this.slotEl(g,{kind:"inv",index:_});this.tipEl=$("div","bw-tip hidden",this.root)}showTip(e){if(!this.tipEl)return;const t=e.pointerType==="mouse"&&!this.cursor&&e.target instanceof HTMLElement?e.target.closest("[data-slot]"):null,n=t?.dataset.name;this.tipEl.classList.toggle("hidden",!n),n&&(this.tipEl.textContent=n,this.tipEl.style.left=`${e.clientX+14}px`,this.tipEl.style.top=`${e.clientY-30}px`)}slotEl(e,t){const n=$("div","bw-slot",e),r=this.key(t);return n.dataset.slot=r,this.elements.set(r,n),n}key(e){return e.kind==="output"?"output":`${e.kind}:${e.index}`}parseKey(e){if(e==="output")return{kind:"output"};const[t,n]=e.split(":"),r=Number(n);return t==="grid"?{kind:"grid",index:r}:t==="extra"?{kind:"extra",index:r}:{kind:"inv",index:r}}stackAt(e){return e.kind==="inv"?this.inventory?.slots[e.index]??null:e.kind==="grid"?this.grid[e.index]??null:e.kind==="extra"?this.extra?.slots[e.index]??null:uu(this.grid,this.craftSize)}setStack(e,t){e.kind==="inv"&&this.inventory?this.inventory.slots[e.index]=t:e.kind==="grid"?this.grid[e.index]=t:e.kind==="extra"&&this.extra&&(this.extra.slots[e.index]=t,this.extra.onChange?.())}refAt(e){const t=e instanceof HTMLElement?e.closest("[data-slot]"):null;return t?.dataset.slot?this.parseKey(t.dataset.slot):null}apply(e,t,n){const r=this.inventory;if(!r)return;if(e.kind==="output"){if(n){const a=hE(this.grid,this.craftSize,r.slots);this.grid=a.grid,a.crafted>0&&this.craftHandler()}else{const a=uE(this.grid,this.craftSize,this.cursor);a&&(this.grid=a.grid,this.cursor=a.cursor,this.craftHandler())}return}if(e.kind==="extra"&&this.extra?.readOnly?.includes(e.index)&&this.cursor)return;if(n){this.shiftMove(e);return}if(e.kind==="extra"&&this.cursor&&this.extra?.accepts&&!this.extra.accepts(e.index,this.cursor))return;const s=cE(this.stackAt(e),this.cursor,t);this.setStack(e,s.slot),this.cursor=s.cursor}shiftMove(e){const t=this.inventory;if(!t)return;if(e.kind==="inv"){if(this.extra){const r=t.slots[e.index];if(!r)return;const s=this.extra.slots.findIndex((o,l)=>!this.extra?.readOnly?.includes(l)&&(this.extra?.accepts?.(l,r)??!0));if(s<0){Id(t.slots,e.index);return}const a=$r(this.extra.slots,r,s,this.extra.accepts?s+1:this.extra.slots.length);t.slots[e.index]=a,this.extra.onChange?.();return}Id(t.slots,e.index);return}const n=this.stackAt(e);n&&this.setStack(e,$r(t.slots,n,0,t.slots.length))}moveCursor(e){this.cursorEl.style.left=`${e.clientX}px`,this.cursorEl.style.top=`${e.clientY}px`}}let Cl=null;function pE(){if(Cl)return Cl;const i=1e3,e=300,t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d"),r=n.createLinearGradient(0,120,0,270);r.addColorStop(0,"#fff0bd"),r.addColorStop(.5,"#f5b32b"),r.addColorStop(1,"#b9741a");const s=i/2;n.beginPath(),n.moveTo(s-74,104),n.lineTo(s-92,40),n.quadraticCurveTo(s-52,84,s-42,66),n.quadraticCurveTo(s-14,58,s,20),n.quadraticCurveTo(s+14,58,s+42,66),n.quadraticCurveTo(s+52,84,s+92,40),n.lineTo(s+74,104),n.closePath(),n.fillStyle="#f5b32b",n.fill();for(const[a,o,l]of[[-92,36,"#4fe3f5"],[0,16,"#e0426a"],[92,36,"#4fe3f5"]])n.beginPath(),n.arc(s+a,o,11,0,Math.PI*2),n.fillStyle=l,n.fill();return n.font="800 150px Cinzel, 'Palatino Linotype', Palatino, Georgia, 'Times New Roman', serif",n.textAlign="center",n.textBaseline="alphabetic",n.lineJoin="round",n.lineWidth=16,n.strokeStyle="#07222b",n.strokeText("King Craft",s,250,i-40),n.fillStyle=r,n.fillText("King Craft",s,250,i-40),Cl=t.toDataURL()}class mE{constructor(e,t){L(this,"root");L(this,"menu");L(this,"heading");L(this,"infoEl");L(this,"resume");L(this,"extras");L(this,"logo");L(this,"titleMode",!0);_i(),this.root=$("div","bw-screen",e),this.menu=$("div","bw-panel bw-menu",this.root),this.logo=$("img","bw-logo",this.menu),this.logo.src=pE(),this.logo.alt=t.title,this.logo.draggable=!1,this.heading=$("h1","",this.menu),this.heading.textContent=t.title,this.resume=$("button","bw-btn primary",this.menu),this.resume.type="button",this.resume.textContent=K("ui.play"),this.resume.addEventListener("click",()=>t.onResume()),this.extras=$("div","bw-menu",this.menu),this.extras.style.padding="0",this.extras.style.minWidth="0",this.infoEl=$("p","",this.menu),this.infoEl.textContent=t.info}setTitleMode(e){this.titleMode=e,this.root.classList.toggle("bw-title",e),this.relabel()}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.resume.textContent=e??K(this.titleMode?"ui.play":"ui.resume"),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}setInfo(e){this.infoEl.textContent=e}setTitle(e){this.heading.textContent=e}relabel(){this.resume.textContent=K(this.titleMode?"ui.play":"ui.resume"),this.logo.alt=K("game.title"),this.setTitle(K(this.titleMode?"game.title":"ui.game_menu"))}setButtons(e){this.extras.replaceChildren();for(const t of e){const n=$("button","bw-btn",this.extras);n.type="button",n.textContent=t.label,n.addEventListener("click",()=>t.onClick())}}}const yp="blockworld.settings.v1",Sp=.2,wp=3,Mp=.6,hu=1.5,gE=["low","medium","high"],_E=["auto","on","off"],xE=["peaceful","easy","normal","hard"];function Ss(i,e,t){return Math.min(t,Math.max(e,i))}function Sa(i,e){return typeof i=="number"&&Number.isFinite(i)?i:e}function vE(i){const e=i.cores??4,t=i.memoryGb??4;return e<=2||t<=2?"low":i.coarsePointer?e>=8&&t>=6?"medium":"low":e>=8&&t>=8?"high":"medium"}function Uc(i){const e=vE(i);return{quality:e,renderDistance:ir[e].renderDistance,sensitivity:1,hudScale:1,touch:"auto",volume:.7,language:v1(i.languages??[]),difficulty:"normal",invertY:!1,gamepad:!0,keys:{...Un}}}function bE(i){const e={...Un};if(!i||typeof i!="object")return e;for(const t of Object.keys(Un))typeof i[t]=="string"&&/^[A-Za-z0-9]{1,16}$/.test(i[t])&&(e[t]=i[t]);return new Set(Object.values(e)).size===Object.keys(e).length?e:{...Un}}function yE(i,e){const t=Uc(e);if(!i||typeof i!="object")return t;const n=i,r=gE.includes(n.quality)?n.quality:t.quality;return{quality:r,renderDistance:Math.round(Ss(Sa(n.renderDistance,ir[r].renderDistance),kf,Uf)),sensitivity:Ss(Sa(n.sensitivity,t.sensitivity),Sp,wp),hudScale:Ss(Sa(n.hudScale,t.hudScale),Mp,hu),touch:_E.includes(n.touch)?n.touch:t.touch,difficulty:xE.includes(n.difficulty)?n.difficulty:t.difficulty,volume:Ss(Sa(n.volume,t.volume),0,1),language:b1(n.language)?n.language:t.language,invertY:n.invertY===!0,gamepad:n.gamepad!==!1,keys:bE(n.keys)}}function SE(i,e){if(!i)return Uc(e);try{const t=i.getItem(yp);return yE(t?JSON.parse(t):null,e)}catch{return Uc(e)}}function Dd(i,e){if(!i)return!1;try{return i.setItem(yp,JSON.stringify(e)),!0}catch{return!1}}function wE(i,e){return{...i,quality:e,renderDistance:ir[e].renderDistance}}function Nd(i,e){return i.touch==="on"?!0:i.touch==="off"?!1:e.coarsePointer}function ME(i,e,t){const n=Math.min(1,(i-24)/476,(e-24)/360);return Ss(Math.max(.55,n)*t,.45,hu)}function EE(){const i=navigator,e=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(hover: none)").matches:"ontouchstart"in window;return{cores:typeof i.hardwareConcurrency=="number"?i.hardwareConcurrency:void 0,memoryGb:typeof i.deviceMemory=="number"?i.deviceMemory:void 0,coarsePointer:e,languages:navigator.languages?.length?navigator.languages:[navigator.language]}}function TE(){try{return window.localStorage??null}catch{return null}}function Ll(i,e){i.style.setProperty("--hud-scale",String(ME(window.innerWidth,window.innerHeight,e)))}const AE=`
.bw-settings label{display:grid;grid-template-columns:minmax(84px,120px) minmax(90px,1fr) 44px;gap:10px;align-items:center;text-align:left;font-size:14px;min-height:44px}
.bw-settings input[type=range]{width:100%;min-height:32px;accent-color:#f5b32b}
.bw-settings select{font:inherit;font-size:16px;padding:6px 8px;background:#07222b;color:#eef6f8;border:1px solid #2a6170;border-radius:10px}
.bw-settings small{grid-column:1/-1;opacity:.65;font-size:12px}
.bw-settings .bw-tabs{display:flex;gap:4px;margin-bottom:8px}
.bw-settings .bw-tabs .bw-btn{flex:1 1 0;min-width:0;padding:8px 4px;font-size:14px}
.bw-settings .bw-key{padding:6px 8px;font-size:14px;min-width:0}
.bw-settings-body{max-height:calc(100vh - 190px);overflow-y:auto;padding-inline-end:4px}
`,Ep="kingcraft:achievements",kd="kingcraft:tutorial",Ud=["mine","place","wood","craft","pickaxe","kill","deep"];function RE(){try{return new Set(JSON.parse(window.localStorage.getItem(Ep)||"[]"))}catch{return new Set}}function CE(i){try{window.localStorage.setItem(Ep,JSON.stringify([...i]))}catch{}}class LE{constructor(e,t,n){_i(),this.root=$("div","bw-screen hidden",e),this.panel=$("div","bw-panel bw-menu bw-create",this.root),this.done=t,this.onBack=n}get isVisible(){return!this.root.classList.contains("hidden")}show(){this.render(),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}render(){const e=this.panel;e.replaceChildren(),$("h1","",e).textContent=`${K("ui.achievements")} ${this.done.size}/${Ud.length}`;const t=$("div","bw-worlds",e);for(const r of Ud){const s=$("div","bw-world-row",t),a=this.done.has(r);$("b","bw-ach-mark",s).textContent=a?"★":"☆",$("div","bw-world-info",s).textContent=K(`ach.${r}`),s.style.opacity=a?"1":"0.55"}const n=$("button","bw-btn",e);n.type="button",n.textContent=K("ui.back"),n.addEventListener("click",()=>this.onBack())}}const du="kingcraft:worlds";function fu(){try{return JSON.parse(window.localStorage.getItem(du)||"{}")||{}}catch{return{}}}function Fd(i,e){try{const t=fu();t[i]={...t[i]||{},...e?{name:e}:{},played:Date.now()},window.localStorage.setItem(du,JSON.stringify(t))}catch{}}function PE(i){try{const e=fu();delete e[i],window.localStorage.setItem(du,JSON.stringify(e))}catch{}}class IE{constructor(e,t){_i(),this.root=$("div","bw-screen hidden",e),this.panel=$("div","bw-panel bw-menu bw-create",this.root),this.h=t}get isVisible(){return!this.root.classList.contains("hidden")}async show(e){this.currentKey=e,this.root.classList.remove("hidden"),await this.render()}hide(){this.root.classList.add("hidden")}async render(){const e=this.panel,t=fu();e.replaceChildren(),$("h1","",e).textContent=K("ui.worlds");let n=[];try{n=(await this.h.listKeys()).filter(a=>/^world:\d+:(survival|creative)$/.test(a))}catch{}n.includes(this.currentKey)||n.push(this.currentKey),n.sort((a,o)=>(t[o]?.played??0)-(t[a]?.played??0));const r=$("div","bw-worlds",e);n.length||($("small","",r).textContent=K("ui.world_none"));for(const a of n){const[,o,l]=a.split(":"),c=$("div","bw-world-row",r),h=$("div","bw-world-info",c),d=t[a]?.name||`${K("ui.world_word")} ${o}`;$("b","",h).textContent=d;const u=t[a]?.played?` · ${new Date(t[a].played).toLocaleDateString()}`:"";$("span","",h).textContent=`${K(l==="creative"?"ui.creative":"ui.survival")} · ${K("ui.seed")} ${o}${u}`;const p=a===this.currentKey;p&&($("em","",h).textContent=K("ui.world_current"));const g=$("button","bw-btn primary",c);g.type="button",g.textContent=K("ui.world_play"),g.disabled=p,g.addEventListener("click",()=>this.h.onPlay(Number(o),l));const _=$("button","bw-btn danger",c);_.type="button",_.textContent=K("ui.world_delete"),_.disabled=p,_.addEventListener("click",async()=>{window.confirm(K("game.world_delete_confirm"))&&(await this.h.onDelete(a),PE(a),this.render())})}const s=$("button","bw-btn",e);s.type="button",s.textContent=K("ui.back"),s.addEventListener("click",()=>this.h.onBack())}}class DE{constructor(e,t,n){L(this,"mode","survival");L(this,"difficulty","normal");_i(),this.root=$("div","bw-screen hidden",e),this.panel=$("div","bw-panel bw-menu bw-create",this.root),this.onCreate=t,this.onCancel=n}get isVisible(){return!this.root.classList.contains("hidden")}show(e,t){this.mode=e,this.difficulty=t,this.render(),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}render(){const e=this.panel;e.replaceChildren(),$("h1","",e).textContent=K("ui.create_world");const t=(o,l,c,h)=>{$("div","bw-create-label",e).textContent=o;const d=$("div","bw-create-row",e);for(const[u,p]of c){const g=$("button",`bw-btn${u===l?" primary":""}`,d);g.type="button",g.textContent=p,g.setAttribute("aria-pressed",String(u===l)),g.addEventListener("click",()=>(h(u),this.render()))}};t(K("game.mode"),this.mode,[["survival",K("ui.survival")],["creative",K("ui.creative")]],o=>this.mode=o),this.mode==="survival"&&t(K("game.difficulty"),this.difficulty,[["peaceful",K("game.diff_peaceful")],["easy",K("game.diff_easy")],["normal",K("game.diff_normal")],["hard",K("game.diff_hard")]],o=>this.difficulty=o),$("div","bw-create-label",e).textContent=K("ui.seed");const n=$("input","bw-create-seed",e);n.type="text",n.inputMode="numeric",n.placeholder=K("ui.seed_placeholder"),$("div","bw-create-label",e).textContent=K("ui.world_name");const r=$("input","bw-create-seed",e);r.type="text",r.maxLength=32,r.style.direction="auto";const s=$("button","bw-btn primary",e);s.type="button",s.textContent=K("ui.create"),s.addEventListener("click",()=>{const o=Number(n.value.trim());this.onCreate({mode:this.mode,difficulty:this.difficulty,seed:n.value.trim()&&Number.isSafeInteger(o)&&o>0?o>>>0:null,name:r.value.trim().slice(0,32)})});const a=$("button","bw-btn",e);a.type="button",a.textContent=K("ui.cancel"),a.addEventListener("click",()=>this.onCancel())}}class NE{constructor(e,t,n,r){L(this,"root");L(this,"body");L(this,"heading");L(this,"backBtn");L(this,"settings");L(this,"gameMode","survival");L(this,"onModeChange",null);L(this,"tab","general");if(this.onChange=n,_i(),!document.getElementById("bw-settings-styles")){const o=document.createElement("style");o.id="bw-settings-styles",o.textContent=AE,document.head.append(o)}this.settings=t,this.root=$("div","bw-screen hidden",e);const s=$("div","bw-panel bw-menu bw-settings",this.root);this.heading=$("h1","",s),this.heading.textContent=K("ui.settings"),this.body=$("div","bw-settings-body",s);const a=$("button","bw-btn primary",s);a.type="button",a.textContent=K("ui.back"),a.addEventListener("click",r),this.backBtn=a}relabel(){this.heading.textContent=K("ui.settings"),this.backBtn.textContent=K("ui.back"),this.isVisible&&this.render()}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.settings=e,this.render(),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}commit(e){this.settings=e,this.onChange(e),this.render()}render(){this.body.replaceChildren();const e=this.settings,t=$("div","bw-tabs",this.body);for(const o of["general","video","audio","controls"]){const l=$("button",`bw-btn${o===this.tab?" primary":""}`,t);l.type="button",l.textContent=K(`ui.tab_${o}`),l.setAttribute("aria-pressed",String(o===this.tab)),l.addEventListener("click",()=>(this.tab=o,this.render()))}const n=(o,l,c,h)=>{const d=$("label","",this.body);$("span","",d).textContent=o;const u=$("select","",d);for(const[p,g]of c){const _=$("option","",u);_.value=p,_.textContent=g,_.selected=p===l}$("span","",d),u.addEventListener("change",()=>this.commit(h(u.value)))},r=(o,l,c,h,d,u,p)=>{const g=$("label","",this.body);$("span","",g).textContent=o;const _=$("input","",g);_.type="range",_.min=String(c),_.max=String(h),_.step=String(d),_.value=String(l);const f=$("span","",g);f.textContent=u(l),_.addEventListener("input",()=>f.textContent=u(Number(_.value))),_.addEventListener("change",()=>this.commit(p(Number(_.value))))},s=(o,l,c)=>n(o,l?"on":"off",[["on",K("ui.on")],["off",K("ui.off")]],h=>c(h==="on"));if(this.tab==="general")n(K("ui.language"),e.language,m1.map(o=>[o.id,o.label]),o=>({...e,language:o})),n(K("game.mode"),this.gameMode,[["survival",K("ui.survival")],["creative",K("ui.creative")]],o=>(this.onModeChange?.(o),e)),n(K("game.difficulty"),e.difficulty,[["peaceful",K("game.diff_peaceful")],["easy",K("game.diff_easy")],["normal",K("game.diff_normal")],["hard",K("game.diff_hard")]],o=>({...e,difficulty:o}));else if(this.tab==="video")n(K("ui.quality"),e.quality,[["low",K("ui.quality_low")],["medium",K("ui.quality_medium")],["high",K("ui.quality_high")]],o=>wE(e,o)),r(K("game.view_distance"),e.renderDistance,kf,Uf,1,o=>`${o}`,o=>({...e,renderDistance:o})),r(K("game.hud_size"),e.hudScale,Mp,hu,.05,o=>`${Math.round(o*100)}%`,o=>({...e,hudScale:o}));else if(this.tab==="audio")r(K("game.sound"),e.volume,0,1,.05,o=>o<=0?K("ui.off"):`${Math.round(o*100)}%`,o=>({...e,volume:o}));else{r(K("game.look_speed"),e.sensitivity,Sp,wp,.1,l=>`${l.toFixed(1)}x`,l=>({...e,sensitivity:l})),s(K("game.invert_y"),e.invertY,l=>({...e,invertY:l})),n(K("game.touch_controls"),e.touch,[["auto",K("game.auto")],["on",K("ui.on")],["off",K("ui.off")]],l=>({...e,touch:l})),s(K("game.gamepad"),e.gamepad,l=>({...e,gamepad:l})),$("div","bw-create-label",this.body).textContent=K("game.keybinds");for(const l of Object.keys(Un)){const c=$("label","",this.body);$("span","",c).textContent=K(`act.${l}`);const h=$("button","bw-btn bw-key",c);h.type="button",h.textContent=XM(e.keys[l]),$("span","",c),h.addEventListener("click",()=>{h.textContent=K("game.press_key");const d=u=>{u.preventDefault(),u.stopImmediatePropagation(),window.removeEventListener("keydown",d,!0);const p=u.code;if(p==="Escape"||p==="F3"||/^Digit\d$/.test(p)||p==="Unidentified")return this.render();const g={...e.keys},_=Object.keys(g).find(f=>f!==l&&g[f]===p);_&&(g[_]=g[l]),g[l]=p,this.commit({...e,keys:g})};window.addEventListener("keydown",d,!0)})}const o=$("button","bw-btn",this.body);o.type="button",o.textContent=K("game.reset_keys"),o.addEventListener("click",()=>this.commit({...e,keys:{...Un}})),$("small","",this.body).textContent=K("game.gamepad_note")}const a=$("small","",this.body);a.textContent=`${K("game.settings_note")} ${K("game.language_note")}`}}function Ps(i,e){return i.join(e==="ar"?"، ":", ")}function Tp(i){const e=new Map,t=n=>{e.set(n,(e.get(n)??0)+1)};if(i.type==="shaped")for(const n of i.pattern)for(const r of n){const s=i.key[r];r!==" "&&s&&t(s)}else for(const n of i.ingredients)t(n);return e}function Ap(i,e){const t=[...Tp(i)].map(([n,r])=>`${r} × ${Sn(n,e)}`);return[nt(i.station==="table"?"game.fact_made_at_table":"game.fact_made_by_hand",e),nt("game.fact_ingredients",e,{items:Ps(t,e)}),nt("game.fact_makes",e,{count:i.result.count,item:Sn(i.result.item,e)})]}function Rp(i,e){const t=[],n=gi(i);n&&t.push(nt("game.fact_tool_stats",e,{kind:nt(`game.tool_${n.kind}`,e),tier:n.tier,durability:n.durability,damage:n.damage}));const r=Va(i);r&&t.push(nt("game.fact_food",e,{hunger:r.hunger}));const s=Qc(i);s>0&&t.push(nt("game.fact_fuel",e,{seconds:s}));for(const o of nu)o.input===i&&t.push(nt("game.fact_smelts_into",e,{item:Sn(o.output,e),seconds:o.seconds})),o.output===i&&t.push(nt("game.fact_smelted_from",e,{item:Sn(o.input,e)}));for(const o of Cs)if(o.result.item===i){t.push(...Ap(o,e));break}const a=[...new Set(Cs.filter(o=>Tp(o).has(i)).map(o=>Sn(o.result.item,e)))];return a.length>0&&t.push(nt("game.fact_used_in",e,{items:Ps(a.slice(0,8),e)})),t.length===0&&t.push(nt("game.fact_material",e)),t}function kE(i,e){const t=[];i.hardness<0?t.push(nt("game.fact_unbreakable",e)):t.push(nt("game.fact_hardness",e,{value:i.hardness})),i.tool&&t.push(nt("game.fact_tool",e,{tool:nt(`game.tool_${i.tool}`,e)})),i.tier>0&&t.push(nt("game.fact_tier",e,{tier:i.tier})),i.drops==="none"?t.push(nt("game.fact_drops_nothing",e)):Array.isArray(i.drops)&&i.drops.length>0&&t.push(nt("game.fact_drops",e,{items:Ps(i.drops.map(r=>Sn(r.item,e)),e)})),i.lightEmit>0&&t.push(nt("game.fact_light",e,{value:i.lightEmit}));const n=eu(i.id);return n&&t.push(...Rp(n,e).filter(r=>!t.includes(r))),t}function UE(i,e){const t=[nt("game.fact_health",e,{value:i.health}),nt(`game.fact_behaviour_${i.category}`,e)];i.damage>0&&t.push(nt("game.fact_damage",e,{value:i.damage})),i.ranged&&t.push(nt("game.fact_ranged",e,{range:i.ranged.range})),i.burnsInDaylight&&t.push(nt("game.fact_burns",e));const n=i.spawnBiome.includes("*")?[nt("game.anywhere",e)]:i.spawnBiome.map(r=>_1(r,e));return i.spawnUnderground&&n.push(nt("game.fact_underground",e)),t.push(nt("game.fact_found_in",e,{places:Ps(n,e)})),i.drops.length>0&&t.push(nt("game.fact_drops",e,{items:Ps(i.drops.map(r=>Sn(r.item,e)),e)})),t}function _s(i,e,t,n,r){return{id:i,category:e,name:t,icon:n,facts:r,search:`${t} ${i}`.toLowerCase()}}function Od(i){const e=[];for(const t of uo)!t||t.id===0||t.creativeHidden||e.push(_s(`block:${t.name}`,"blocks",g1(t.name,i),eu(t.id)??null,kE(t,i)));for(const t of Wf())t.kind!=="block"&&e.push(_s(`item:${t.id}`,"items",Sn(t.id,i),t.id,Rp(t.id,i)));for(const t of Ns)e.push(_s(`creature:${t.id}`,"creatures",gp(t.id,i),null,UE(t,i)));for(const t of Cs){const n=Ji(t.result.item)?t.result.item:null;e.push(_s(`recipe:${t.id}`,"recipes",Sn(t.result.item,i),n,Ap(t,i)))}for(const t of nu)e.push(_s(`smelt:${t.input}`,"recipes",Sn(t.output,i),t.output,[nt("game.fact_smelts_into",i,{item:Sn(t.output,i),seconds:t.seconds}),nt("game.fact_smelted_from",i,{item:Sn(t.input,i)})]));return e}function FE(i,e,t){const n=e.trim().toLowerCase();return i.filter(r=>(t==="all"||r.category===t)&&(n===""||r.search.includes(n))).sort((r,s)=>r.name.localeCompare(s.name))}const OE=`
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
`;class BE{constructor(e,t,n,r){L(this,"root");L(this,"listEl");L(this,"detailEl");L(this,"searchEl");L(this,"headingEl");L(this,"closeBtn");L(this,"tabs",new Map);L(this,"entries",[]);L(this,"category","all");L(this,"selected",null);L(this,"onListKey",e=>{if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();const t=[...this.listEl.querySelectorAll("button[data-entry]")],n=t.findIndex(s=>s.dataset.entry===this.selected),r=t[Math.max(0,Math.min(t.length-1,n+(e.key==="ArrowDown"?1:-1)))];r?.dataset.entry&&(this.select(r.dataset.entry),r.focus())});if(this.icons=t,this.locale=n,_i(),!document.getElementById("bw-ency-styles")){const d=document.createElement("style");d.id="bw-ency-styles",d.textContent=OE,document.head.append(d)}this.root=$("div","bw-screen hidden",e);const s=$("div","bw-panel bw-ency",this.root),a=$("div","bw-ency-head",s);this.headingEl=$("h2","",a),this.headingEl.textContent=K("ui.encyclopedia"),this.searchEl=$("input","",a),this.searchEl.type="search",this.searchEl.placeholder=K("game.search_placeholder"),this.searchEl.setAttribute("aria-label",K("ui.search")),this.searchEl.addEventListener("input",()=>this.renderList());const o=$("button","bw-btn",a);o.type="button",o.textContent=K("game.close"),o.addEventListener("click",r),this.closeBtn=o;const l=$("div","bw-ency-tabs",s),c=[["all",K("ui.all")],["blocks",K("ui.blocks")],["items",K("ui.items")],["creatures",K("ui.creatures")],["recipes",K("game.recipes")]];for(const[d,u]of c){const p=$("button","bw-btn",l);p.type="button",p.textContent=u,p.addEventListener("click",()=>{this.category=d,this.renderList()}),this.tabs.set(d,p)}const h=$("div","bw-ency-body",s);this.listEl=$("div","bw-ency-list",h),this.listEl.setAttribute("role","listbox"),this.listEl.addEventListener("keydown",this.onListKey),this.detailEl=$("div","bw-ency-detail",h)}get isOpen(){return!this.root.classList.contains("hidden")}setLocale(e){if(e===this.locale)return;this.locale=e,this.entries=[],this.headingEl.textContent=K("ui.encyclopedia"),this.searchEl.placeholder=K("game.search_placeholder"),this.searchEl.setAttribute("aria-label",K("ui.search")),this.closeBtn.textContent=K("game.close");const t=[["all",K("ui.all")],["blocks",K("ui.blocks")],["items",K("ui.items")],["creatures",K("ui.creatures")],["recipes",K("game.recipes")]];for(const[n,r]of t){const s=this.tabs.get(n);s&&(s.textContent=r)}this.isOpen&&(this.entries=Od(e),this.renderList())}open(){this.entries.length===0&&(this.entries=Od(this.locale)),this.root.classList.remove("hidden"),this.renderList(),this.searchEl.focus()}close(){this.root.classList.add("hidden")}renderList(){for(const[t,n]of this.tabs)n.classList.toggle("on",t===this.category);const e=FE(this.entries,this.searchEl.value,this.category);if(this.listEl.replaceChildren(),e.length===0){$("p","",this.listEl).textContent=K("game.no_results"),this.detailEl.replaceChildren();return}(!this.selected||!e.some(t=>t.id===this.selected))&&(this.selected=e[0].id);for(const t of e.slice(0,400)){const n=$("button",t.id===this.selected?"on":"",this.listEl);if(n.type="button",n.dataset.entry=t.id,n.setAttribute("role","option"),t.icon){const r=$("img","",n);r.src=this.icons.urlFor(t.icon),r.alt=""}$("span","",n).textContent=t.name,$("small","bw-ency-cat",n).textContent=this.categoryLabel(t.category),n.addEventListener("click",()=>this.select(t.id))}this.renderDetail()}categoryLabel(e){return K(e==="recipes"?"game.recipes":`ui.${e}`)}select(e){this.selected=e;for(const t of this.listEl.querySelectorAll("button[data-entry]"))t.classList.toggle("on",t.dataset.entry===e);this.renderDetail()}renderDetail(){const e=this.entries.find(r=>r.id===this.selected);if(this.detailEl.replaceChildren(),!e)return;const t=$("h3","",this.detailEl);if(e.icon){const r=$("img","",t);r.src=this.icons.urlFor(e.icon),r.alt=""}$("span","",t).textContent=e.name;const n=$("ul","",this.detailEl);for(const r of e.facts)$("li","",n).textContent=r}}const Bd=271828,zE=250,Cp="kingcraft:seed";function GE(){try{const i=Number(window.localStorage.getItem(Cp));return Number.isSafeInteger(i)&&i>0?i>>>0:null}catch{return null}}function zd(i){try{window.localStorage.setItem(Cp,String(i>>>0))}catch{}}const Lp="kingcraft:mode";function HE(){try{return window.localStorage.getItem(Lp)}catch{return null}}function Pl(i){try{window.localStorage.setItem(Lp,i)}catch{}}function Il(){const i=new URL(window.location.href);i.searchParams.delete("seed"),i.searchParams.delete("mode"),i.searchParams.delete("difficulty"),window.location.replace(i.toString())}function VE(){const i=new Uint32Array(1);return crypto.getRandomValues(i),i[0]||1}function WE(i){const e=new URLSearchParams(i).get("seed");if(e===null)return GE()??Bd;const t=Number(e);return Number.isSafeInteger(t)?t>>>0:Bd}function XE(i){const e=Math.floor((i+.25)%1*24*60);return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}async function KE(){const i=document.querySelector("#game-canvas"),e=document.querySelector("#ui-root");if(!i||!e)throw new Error("Block World requires #game-canvas and #ui-root in index.html");const t=new URLSearchParams(window.location.search),n=new TM(WE(window.location.search)),r=(t.get("mode")??HE())==="creative"?"creative":"survival",s=t.get("difficulty"),a=s==="peaceful"||s==="easy"||s==="hard"?s:"normal",o=t.has("difficulty"),l=await F1(typeof indexedDB>"u"?void 0:indexedDB),c=sd(n.seedInt,r);Fd(c);let h=null,d="";try{if(h=await tw(l,c),h)for(const[I,q]of jS(h))n.storedChunks.set(I,q)}catch(I){h=null,n.storedChunks.clear(),d=I instanceof Error?I.message:String(I),console.warn("Save could not be loaded, starting a new world:",d)}const u=EE(),p=TE();let g=SE(p,u);Ed(g.language);let _=Nd(g,u);const f=new GM(i,n,{mode:r,quality:g.quality,renderDistance:g.renderDistance,difficulty:o?a:g.difficulty});h&&f.restore(h);const m=Number(t.get("time"));t.has("time")&&Number.isFinite(m)&&m>=0&&m<1&&n.setTimeOfDay(m);const S=new iE(f.atlasCanvas);f.attachIcons(S);const E=new $1(e,S),y=new fE(e,S),R=qM();R.lookScale=g.sensitivity,R.invertY=g.invertY,Sd(g.keys);const T=new L1;T.setVolume(g.volume),f.events.onSound=(I,q,oe)=>T.play(I,q,oe);const P=new N1;Ll(E.root,g.hudScale);let v="paused",M=!0,U=0,A=0;const D={};let J=0,te=performance.now();const G=()=>{document.pointerLockElement!==i&&(y.isOpen||Et.isOpen||ut.isVisible||ue.isVisible||(j.isVisible||j.show(),E.setPlaying(!1),v="paused"))},Z=()=>{if(T.unlock(),w(),_){xp(),Dc(R,!0,D);return}const I=i.requestPointerLock();I instanceof Promise&&I.catch(()=>G())},H=()=>{_?Dc(R,!1,D):document.pointerLockElement===i&&document.exitPointerLock()},ie=()=>`${K(f.mode==="creative"?"ui.creative":"ui.survival")} · ${K("ui.seed")} ${n.seedInt} · ${K(l.persistent?h?"game.info_save_loaded":"game.info_new_world":"game.info_no_saving")}${_||M?"":`

${K("game.controls_desktop")}`}`,j=new mE(e,{title:K("game.title"),info:ie(),onResume:Z});j.show(K("ui.play"));const ge=I=>{const{x:q,y:oe,z:we}=f.player.state.position;f.drops.spawn(I,q,oe+1.2,we)},xe=()=>({title:K("ui.armor"),slots:f.equipment.slots,accepts:(I,q)=>f.equipment.accepts(I,q)}),Me=(I,q,oe)=>{v="inventory",y.open(f.inventory,{craftSize:I,title:q,extra:oe},ge),E.setPlaying(!1),H()},je=()=>{y.close(),v="paused",Z()};f.events.onMining=I=>{I.kind==="broken"&&Ge("mine"),I.kind==="blocked"&&E.toast(K("game.toast_stronger_tool"))},f.events.onPlaced=()=>Ge("place"),f.events.onKilled=()=>Ge("kill"),f.events.onInteract=I=>{if(I.kind==="crafting")Me(3,K("game.crafting_table"));else if(I.kind==="bed")E.toast(K(I.slept?"game.toast_slept":"game.toast_bed_day"));else if(I.kind==="container"&&I.state.kind==="chest")Me(2,K("game.chest"),{title:K("game.chest"),slots:I.state.slots});else if(I.kind==="container"&&I.state.kind==="furnace"){const q=I.state;Me(2,K("game.furnace"),{title:K("game.furnace_slots"),slots:q.slots,accepts:Vy,render:()=>{const oe=Wy(q);return oe.lit?K("game.furnace_burning",{fuel:oe.fuel,smelt:oe.smelt}):K("game.furnace_idle")}})}};const ut=new J1(e,()=>{ut.hide(),f.respawn(),Z()});f.events.onPlayerDamaged=(I,q,oe)=>{oe?E.toast(K("game.toast_hit_by",{name:y1(oe.def.id),amount:I})):q==="drown"?E.toast(K("game.toast_drowning")):q==="starve"&&E.toast(K("game.toast_starving"))},f.events.onDeath=I=>{y.isOpen&&y.close(),v="paused",ut.show(I);const q=f.score.value;q>0&&window.parent!==window&&window.parent.postMessage({source:"kingcraft",channel:"king",type:"gameover",score:q},"*"),j.hide(),H()},f.events.onPlaceFailed=I=>{I==="no-support"?E.toast(K("game.toast_no_support")):I==="wrong-soil"&&E.toast(K("game.toast_wrong_soil"))};let Ze=Rd(e,R,D,{canFly:f.player.canFly,onPause:H});const ee=()=>(j.setInfo(ie()),_?T1(e):A1());ee(),window.matchMedia("(orientation: portrait)").addEventListener("change",I=>{I.matches&&_&&v==="playing"&&H()});const ue=new NE(e,g,I=>{const q=I.language!==g.language;if(g=I,Dd(p,g),q){Ed(g.language),j.relabel(),j.setInfo(ie()),j.setButtons(k()),E.relabel(),ut.relabel(),ue.relabel(),Et.setLocale(g.language),Ze.detach(),Ze=Rd(e,R,D,{canFly:f.player.canFly,onPause:H}),Ze.setVisible(_&&v==="playing"),ee();return}f.difficulty=g.difficulty,f.setRenderDistance(g.renderDistance),f.setPixelRatioCap(ir[g.quality].pixelRatioCap),f.setQuality(g.quality),T.setVolume(g.volume),R.lookScale=g.sensitivity,R.invertY=g.invertY,Sd(g.keys),Ll(E.root,g.hudScale),_=Nd(g,u),ee()},()=>{ue.hide(),j.show()}),ae=new nw(yb,()=>ew(l,c,f.saveFile())),Fe=new DE(e,I=>{V.stop(),g={...g,difficulty:I.difficulty},Dd(p,g),Pl(I.mode);const q=I.seed??VE();zd(q),Fd(sd(q,I.mode),I.name),ae.now().catch(()=>{}).finally(Il)},()=>(Fe.hide(),j.show())),ze=new IE(e,{listKeys:()=>l.keys(),onPlay:(I,q)=>window.confirm(K("game.world_switch_confirm"))&&(V.stop(),Pl(q),zd(I),ae.now().catch(()=>{}).finally(Il)),onDelete:I=>l.delete(I),onBack:()=>(ze.hide(),j.show())}),Ie=RE(),wt=new LE(e,Ie,()=>(wt.hide(),j.show())),Ge=I=>{Ie.has(I)||(Ie.add(I),CE(Ie),E.toast(`★ ${K("ui.achievement")}: ${K(`ach.${I}`)}`))};let Je=0,it=0,Qe=0,Mt=0;try{window.localStorage.getItem(kd)==="done"&&(Je=9)}catch{}const It=(I,q)=>{if(v!=="playing"||M)return;if(Mt+=q*1e3,I-Qe>500){Qe=I;const we=f.inventory.slots;for(const ce of we)ce&&((ce.item==="log"||ce.item==="log_pine"||ce.item==="log_dune")&&Ge("wood"),gi(ce.item)?.kind==="pickaxe"&&Ge("pickaxe"));f.player.state.position.y<24&&Ge("deep")}const oe=we=>E.toast(K(_?`${we}_touch`:we));if(Je===0&&Mt>1500)oe("tut.move"),Je=1,it=Mt;else if(Je===1&&Mt-it>5e3)oe("tut.break"),Je=2;else if(Je===2&&Ie.has("mine"))oe("tut.bag"),Je=3;else if(Je===3&&Ie.has("craft")){Je=9;try{window.localStorage.setItem(kd,"done")}catch{}}};ue.gameMode=r,ue.onModeChange=I=>{I===r||(window.confirm(K("game.mode_change_confirm"))?(V.stop(),Pl(I),ae.now().catch(()=>{}).finally(Il)):ue.render())};let Dt=!1;const Et=new BE(e,S,g.language,()=>Tt()),xt=I=>{Dt=I,v="book",j.hide(),E.setPlaying(!1),Et.open(),H()},Tt=()=>{Et.close(),v="paused",Dt?j.show():Z()},k=()=>M?[{label:K("ui.encyclopedia"),onClick:()=>xt(!0)},{label:K("ui.settings"),onClick:()=>{j.hide(),ue.show(g)}},{label:K("ui.new_world"),onClick:()=>(j.hide(),Fe.show(r,g.difficulty))},{label:K("ui.worlds"),onClick:()=>(j.hide(),ze.show(c))},{label:K("ui.achievements"),onClick:()=>(j.hide(),wt.show())}]:[{label:K("ui.encyclopedia"),onClick:()=>xt(!0)},{label:K("ui.settings"),onClick:()=>{j.hide(),ue.show(g)}},{label:K("ui.achievements"),onClick:()=>(j.hide(),wt.show())},{label:K("ui.save_quit"),onClick:()=>{ae.now().catch(()=>E.toast(K("game.toast_save_failed"))),ot()}}],Vt=()=>(j.setTitleMode(M),j.setButtons(k()),j.setInfo(ie()),E.root.classList.toggle("hidden",M),f.showHand=!M),ot=()=>{M=!0,U=f.player.state.yaw,Vt(),j.show()},w=()=>{M&&(M=!1,f.player.state.yaw=U,Vt())};U=f.player.state.yaw,Vt(),j.setButtons(k()),d&&E.toast(K("game.toast_load_failed")),y.setCloseHandler(()=>je()),y.setCraftHandler(()=>(T.play("craft","wood"),Ge("craft"))),E.enableHotbarTaps(I=>no(R,I,D)),D.onToggleDebug=()=>E.toggleDebug(),D.onToggleInventory=()=>{y.isOpen?je():v==="playing"&&Me(2,K("ui.inventory"),f.creative?B1():xe())},D.onPauseChange=I=>{if(Ze.setVisible(_&&!I),!I){y.isOpen&&y.close(),Et.isOpen&&Et.close(),v="playing",j.hide(),E.setPlaying(!0);return}E.setPlaying(!1),!(v==="inventory"||v==="book"||ut.isVisible)&&(v="paused",j.show())};const x=jM(i,R,D,{canFly:f.player.canFly}),z=I=>{I.code!=="Escape"&&I.target instanceof HTMLInputElement||(I.code==="Escape"&&y.isOpen?(I.preventDefault(),je()):I.code==="Escape"&&Et.isOpen?(I.preventDefault(),Tt()):I.code==="KeyJ"&&v==="playing"&&!I.repeat&&(I.preventDefault(),xt(!1)))},V=new D1(Lf,{tick:()=>{v==="playing"&&f.tick()},render:()=>{const I=performance.now();P.add(I-te),R.locked&&ae.tick((I-te)/1e3),te=I,M&&j.isVisible&&f.player.look(Math.min(.05,(I-A)/1e3)*.08,0),A=I,KM(R,D,I,g.gamepad,f.player.canFly,H),It(I,Math.min(.1,(I-(li.ach??I))/1e3)),li.ach=I;const q=ZM(R);f.update({move:$M(R),dyaw:q.dyaw,dpitch:q.dpitch,attack:R.attack,uses:QM(R),hotbarSlot:R.hotbarSlot,active:R.locked&&v==="playing"}),f.render(),E.setHotbar(f.inventory.slots,f.inventory.selectedIndex),E.setMiningProgress(f.mining.progress),E.setVitals(f.creative?null:{health:f.stats.health,maxHealth:Wi,hunger:f.stats.hunger,maxHunger:Xi,air:f.stats.air,maxAir:Yi,showAir:f.stats.air<Yi,armor:f.stats.armorPoints}),y.isOpen&&y.refresh();const oe=performance.now();if(E.debugVisible&&oe-J>=zE){J=oe;const we=f.player.state,ce=we.position,fe=Math.floor(ce.x),De=Math.floor(ce.y),Ue=Math.floor(ce.z),Be=f.streamStats,N=we.flying?"fly":we.inWater?"swim":we.onGround?"ground":"air",pe=f.target?`${f.target.x} ${f.target.y} ${f.target.z} ${ft(n.getBlock(f.target.x,f.target.y,f.target.z)).name}`:"none";E.setDebug([`FPS ${V.fps.toFixed(0)}  ${f.mode}`,`XYZ ${ce.x.toFixed(2)} ${ce.y.toFixed(2)} ${ce.z.toFixed(2)}  ${N}`,`Biome ${Xa[n.getBiome(fe,Ue)]?.name??"unknown"}`,`Light sky ${n.getSkyLight(fe,De,Ue)} block ${n.getBlockLight(fe,De,Ue)}`,`Time ${XE(n.dayFraction)}  day ${(n.dayFactor*100).toFixed(0)}%`,`Chunks ${Be.loaded} loaded  ${Be.pending} pending`,`Creatures ${f.entities.entities.length}  night ${n.isNight?"yes":"no"}`,`Facing yaw ${(we.yaw*180/Math.PI).toFixed(0)} pitch ${(we.pitch*180/Math.PI).toFixed(0)}  target ${pe}`,...k1(P,{calls:f.renderer.info.render.calls,triangles:f.renderer.info.render.triangles,geometries:f.renderer.info.memory.geometries,textures:f.renderer.info.memory.textures},Be,f.entities.entities.length,f.particles.particles.length),`Sound ${T.muted?"off":"on"}  quality ${f.quality}`])}}}),Q=()=>{f.resize(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight)),Ll(E.root,g.hudScale)},he=()=>{document.visibilityState==="hidden"&&ae.now()},me=()=>{ae.now(),V.stop(),x(),Ze.detach(),f.dispose()};window.addEventListener("resize",Q),window.addEventListener("keydown",z),document.addEventListener("pointerlockerror",G),window.addEventListener("pagehide",me,{once:!0}),document.addEventListener("visibilitychange",he),Q(),V.start(),window.parent!==window&&window.parent.postMessage({source:"kingcraft",type:"ready"},"*")}function Gd(){KE().catch(i=>{console.error("Block World failed to start:",i),window.parent!==window&&window.parent.postMessage({source:"kingcraft",type:"error"},"*")})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Gd,{once:!0}):Gd();
