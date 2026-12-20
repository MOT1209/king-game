var gp=Object.defineProperty;var _p=(i,e,t)=>e in i?gp(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var P=(i,e,t)=>_p(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sc="185",xp=0,hu=1,vp=2,fa=1,bp=2,ls=3,Mi=0,cn=1,yn=2,ni=0,Er=1,du=2,fu=3,pu=4,yp=5,Oi=100,Mp=101,Sp=102,wp=103,Ep=104,Tp=200,Ap=201,Rp=202,Cp=203,yl=204,Ml=205,Lp=206,Pp=207,Ip=208,Dp=209,Np=210,Up=211,Fp=212,kp=213,Op=214,Sl=0,wl=1,El=2,Cr=3,Tl=4,Al=5,Rl=6,Cl=7,xd=0,Bp=1,zp=2,Xn=0,vd=1,bd=2,yd=3,Md=4,Sd=5,wd=6,Ed=7,Td=300,Xi=301,Lr=302,lo=303,co=304,Ya=306,ps=1e3,In=1001,Ll=1002,Mt=1003,Gp=1004,As=1005,Zt=1006,uo=1007,Gi=1008,Mn=1009,Ad=1010,Rd=1011,ms=1012,wc=1013,Yn=1014,Dn=1015,ri=1016,Ec=1017,Tc=1018,gs=1020,Cd=35902,Ld=35899,Pd=1021,Id=1022,Nn=1023,si=1026,Hi=1027,Ac=1028,Rc=1029,Ki=1030,Cc=1031,Lc=1033,pa=33776,ma=33777,ga=33778,_a=33779,Pl=35840,Il=35841,Dl=35842,Nl=35843,Ul=36196,Fl=37492,kl=37496,Ol=37488,Bl=37489,Ma=37490,zl=37491,Gl=37808,Hl=37809,Vl=37810,Wl=37811,Xl=37812,Kl=37813,ql=37814,Yl=37815,$l=37816,Zl=37817,Jl=37818,Ql=37819,jl=37820,ec=37821,tc=36492,nc=36494,ic=36495,rc=36283,sc=36284,Sa=36285,ac=36286,Hp=3200,mu=0,Vp=1,xi="",rn="srgb",wa="srgb-linear",Ea="linear",ct="srgb",tr=7680,gu=519,Wp=512,Xp=513,Kp=514,Pc=515,qp=516,Yp=517,Ic=518,$p=519,oc=35044,Zp=35048,_u="300 es",Wn=2e3,Ta=2001;function Jp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qp(){const i=Aa("canvas");return i.style.display="block",i}const xu={};function Ra(...i){const e="THREE."+i.shift();console.log(e,...i)}function Dd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Dd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Dd(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Tr(...i){const e=i.join(" ");e in xu||(xu[e]=!0,Be(...i))}function jp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const em={[Sl]:wl,[El]:Rl,[Tl]:Cl,[Cr]:Al,[wl]:Sl,[Rl]:El,[Cl]:Tl,[Al]:Cr};class Zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xa=Math.PI/180,lc=180/Math.PI;function yi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function tm(i,e){return(i%e+e)%e}function ho(i,e,t){return(1-t)*i+t*e}function Hn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Jc=class Jc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jc.prototype.isVector2=!0;let Je=Jc;class Ji{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],d=n[r+3],h=s[a+0],p=s[a+1],g=s[a+2],x=s[a+3];if(d!==x||c!==h||l!==p||u!==g){let f=c*h+l*p+u*g+d*x;f<0&&(h=-h,p=-p,g=-g,x=-x,f=-f);let m=1-o;if(f<.9995){const M=Math.acos(f),A=Math.sin(M);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A,c=c*m+h*o,l=l*m+p*o,u=u*m+g*o,d=d*m+x*o}else{c=c*m+h*o,l=l*m+p*o,u=u*m+g*o,d=d*m+x*o;const M=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=M,l*=M,u*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],d=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+u*d+c*p-l*h,e[t+1]=c*g+u*h+l*d-o*p,e[t+2]=l*g+u*p+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),d=o(s/2),h=c(n/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d+h*p*g;break;case"YZX":this._x=h*u*d+l*p*g,this._y=l*p*d+h*u*g,this._z=l*u*g-h*p*d,this._w=l*u*d-h*p*g;break;case"XZY":this._x=h*u*d-l*p*g,this._y=l*p*d-h*u*g,this._z=l*u*g+h*p*d,this._w=l*u*d+h*p*g;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-l)*p,this._z=(a-r)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+l)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(s-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-r)/p,this._x=(s+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Qc=class Qc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),d=2*(s*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-s*d,this.z=r+c*d+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fo.copy(this).projectOnVector(e),this.sub(fo)}reflect(e){return this.sub(fo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qc.prototype.isVector3=!0;let B=Qc;const fo=new B,vu=new Ji,jc=class jc{constructor(e,t,n,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],x=r[0],f=r[3],m=r[6],M=r[1],A=r[4],y=r[7],R=r[2],E=r[5],I=r[8];return s[0]=a*x+o*M+c*R,s[3]=a*f+o*A+c*E,s[6]=a*m+o*y+c*I,s[1]=l*x+u*M+d*R,s[4]=l*f+u*A+d*E,s[7]=l*m+u*y+d*I,s[2]=h*x+p*M+g*R,s[5]=h*f+p*A+g*E,s[8]=h*m+p*y+g*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*s,p=l*s-a*c,g=t*d+n*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=d*x,e[1]=(r*l-u*n)*x,e[2]=(o*n-r*a)*x,e[3]=h*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*s)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(po.makeScale(e,t)),this}rotate(e){return Tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(po.makeRotation(-e)),this}translate(e,t){return Tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(po.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};jc.prototype.isMatrix3=!0;let ze=jc;const po=new ze,bu=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){const i={enabled:!0,workingColorSpace:wa,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ct&&(r.r=ii(r.r),r.g=ii(r.g),r.b=ii(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===xi?Ea:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Tr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Tr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[wa]:{primaries:e,whitePoint:n,transfer:Ea,toXYZ:bu,fromXYZ:yu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:bu,fromXYZ:yu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}const tt=nm();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let nr;class im{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=Aa("canvas")),nr.width=e.width,nr.height=e.height;const r=nr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Aa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ii(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let rm=0;class Dc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(mo(r[a].image)):s.push(mo(r[a]))}else s=mo(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?im.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}let sm=0;const go=new B;class Qt extends Zi{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=In,r=In,s=Zt,a=Gi,o=Nn,c=Mn,l=Qt.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=yi(),this.name="",this.source=new Dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(go).x}get height(){return this.source.getSize(go).y}get depth(){return this.source.getSize(go).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Be(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Td)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ps:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case Ll:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ps:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case Ll:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Td;Qt.DEFAULT_ANISOTROPY=1;const eu=class eu{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],g=c[9],x=c[2],f=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(l+1)/2,y=(p+1)/2,R=(m+1)/2,E=(u+h)/4,I=(d+x)/4,v=(g+f)/4;return A>y&&A>R?A<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(A),r=E/n,s=I/n):y>R?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=E/r,s=v/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=I/s,r=v/s),this.set(n,r,s,t),this}let M=Math.sqrt((f-g)*(f-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(d-x)/M,this.z=(h-u)/M,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eu.prototype.isVector4=!0;let It=eu;class am extends Zi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:n.depth},s=new Qt(r),a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Dc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kn extends am{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Nd extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class om extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Mt,this.minFilter=Mt,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const qa=class qa{constructor(e,t,n,r,s,a,o,c,l,u,d,h,p,g,x,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,d,h,p,g,x,f)}set(e,t,n,r,s,a,o,c,l,u,d,h,p,g,x,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=p,m[7]=g,m[11]=x,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,r=1/ir.setFromMatrixColumn(e,0).length(),s=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,p=a*d,g=o*u,x=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,p=c*d,g=l*u,x=l*d;t[0]=h+x*o,t[4]=g*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,p=c*d,g=l*u,x=l*d;t[0]=h-x*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,p=a*d,g=o*u,x=o*d;t[0]=c*u,t[4]=g*l-p,t[8]=h*l+x,t[1]=c*d,t[5]=x*l+h,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=x-h*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*d+g,t[10]=h-x*d}else if(e.order==="XZY"){const h=a*c,p=a*l,g=o*c,x=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+x,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(lm,e,cm)}lookAt(e,t,n){const r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ui.crossVectors(n,dn),ui.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ui.crossVectors(n,dn)),ui.normalize(),Rs.crossVectors(dn,ui),r[0]=ui.x,r[4]=Rs.x,r[8]=dn.x,r[1]=ui.y,r[5]=Rs.y,r[9]=dn.y,r[2]=ui.z,r[6]=Rs.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],x=n[6],f=n[10],m=n[14],M=n[3],A=n[7],y=n[11],R=n[15],E=r[0],I=r[4],v=r[8],w=r[12],U=r[1],T=r[5],D=r[9],q=r[13],J=r[2],z=r[6],K=r[10],G=r[14],ee=r[3],te=r[7],fe=r[11],_e=r[15];return s[0]=a*E+o*U+c*J+l*ee,s[4]=a*I+o*T+c*z+l*te,s[8]=a*v+o*D+c*K+l*fe,s[12]=a*w+o*q+c*G+l*_e,s[1]=u*E+d*U+h*J+p*ee,s[5]=u*I+d*T+h*z+p*te,s[9]=u*v+d*D+h*K+p*fe,s[13]=u*w+d*q+h*G+p*_e,s[2]=g*E+x*U+f*J+m*ee,s[6]=g*I+x*T+f*z+m*te,s[10]=g*v+x*D+f*K+m*fe,s[14]=g*w+x*q+f*G+m*_e,s[3]=M*E+A*U+y*J+R*ee,s[7]=M*I+A*T+y*z+R*te,s[11]=M*v+A*D+y*K+R*fe,s[15]=M*w+A*q+y*G+R*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],x=e[7],f=e[11],m=e[15],M=c*p-l*h,A=o*p-l*d,y=o*h-c*d,R=a*p-l*u,E=a*h-c*u,I=a*d-o*u;return t*(x*M-f*A+m*y)-n*(g*M-f*R+m*E)+r*(g*A-x*R+m*I)-s*(g*y-x*E+f*I)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(s*u-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],x=e[13],f=e[14],m=e[15],M=t*o-n*a,A=t*c-r*a,y=t*l-s*a,R=n*c-r*o,E=n*l-s*o,I=r*l-s*c,v=u*x-d*g,w=u*f-h*g,U=u*m-p*g,T=d*f-h*x,D=d*m-p*x,q=h*m-p*f,J=M*q-A*D+y*T+R*U-E*w+I*v;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/J;return e[0]=(o*q-c*D+l*T)*z,e[1]=(r*D-n*q-s*T)*z,e[2]=(x*I-f*E+m*R)*z,e[3]=(h*E-d*I-p*R)*z,e[4]=(c*U-a*q-l*w)*z,e[5]=(t*q-r*U+s*w)*z,e[6]=(f*y-g*I-m*A)*z,e[7]=(u*I-h*y+p*A)*z,e[8]=(a*D-o*U+l*v)*z,e[9]=(n*U-t*D-s*v)*z,e[10]=(g*E-x*y+m*M)*z,e[11]=(d*y-u*E-p*M)*z,e[12]=(o*w-a*T-c*v)*z,e[13]=(t*T-n*w+r*v)*z,e[14]=(x*A-g*R-f*M)*z,e[15]=(u*R-d*A+h*M)*z,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,d=o+o,h=s*l,p=s*u,g=s*d,x=a*u,f=a*d,m=o*d,M=c*l,A=c*u,y=c*d,R=n.x,E=n.y,I=n.z;return r[0]=(1-(x+m))*R,r[1]=(p+y)*R,r[2]=(g-A)*R,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(h+m))*E,r[6]=(f+M)*E,r[7]=0,r[8]=(g+A)*I,r[9]=(f-M)*I,r[10]=(1-(h+x))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let a=ir.set(r[0],r[1],r[2]).length();const o=ir.set(r[4],r[5],r[6]).length(),c=ir.set(r[8],r[9],r[10]).length();s<0&&(a=-a),An.copy(this);const l=1/a,u=1/o,d=1/c;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,t.setFromRotationMatrix(An),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,r,s,a,o=Wn,c=!1){const l=this.elements,u=2*s/(t-e),d=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r);let g,x;if(c)g=s/(a-s),x=a*s/(a-s);else if(o===Wn)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Ta)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Wn,c=!1){const l=this.elements,u=2/(t-e),d=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r);let g,x;if(c)g=1/(a-s),x=a/(a-s);else if(o===Wn)g=-2/(a-s),x=-(a+s)/(a-s);else if(o===Ta)g=-1/(a-s),x=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};qa.prototype.isMatrix4=!0;let bt=qa;const ir=new B,An=new bt,lm=new B(0,0,0),cm=new B(1,1,1),ui=new B,Rs=new B,dn=new B,Mu=new bt,Su=new Ji;class qi{constructor(e=0,t=0,n=0,r=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-nt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(nt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class Ud{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let um=0;const wu=new B,rr=new Ji,$n=new bt,Cs=new B,Vr=new B,hm=new B,dm=new Ji,Eu=new B(1,0,0),Tu=new B(0,1,0),Au=new B(0,0,1),Ru={type:"added"},fm={type:"removed"},sr={type:"childadded",child:null},_o={type:"childremoved",child:null};class Vt extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new B,t=new qi,n=new Ji,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new ze}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ud,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.multiply(rr),this}rotateOnWorldAxis(e,t){return rr.setFromAxisAngle(e,t),this.quaternion.premultiply(rr),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Tu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Tu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cs.copy(e):Cs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(Vr,Cs,this.up):$n.lookAt(Cs,Vr,this.up),this.quaternion.setFromRotationMatrix($n),r&&($n.extractRotation(r.matrixWorld),rr.setFromRotationMatrix($n),this.quaternion.premultiply(rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ru),sr.child=e,this.dispatchEvent(sr),sr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm),_o.child=e,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ru),sr.child=e,this.dispatchEvent(sr),sr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,e,hm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,dm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Vt.DEFAULT_UP=new B(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class cs extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pm={type:"move"};class xo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const f=t.getJointPose(x,n),m=this._getHandJoint(l,x);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new cs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function vo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class $e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=tt.workingColorSpace){if(e=tm(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=vo(a,s,e+1/3),this.g=vo(a,s,e),this.b=vo(a,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function n(s){s!==void 0&&parseFloat(s)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){const n=Fd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return tt.workingToColorSpace($t.copy(this),e),Math.round(nt($t.r*255,0,255))*65536+Math.round(nt($t.g*255,0,255))*256+Math.round(nt($t.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace($t.copy(this),t);const n=$t.r,r=$t.g,s=$t.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=rn){tt.workingToColorSpace($t.copy(this),e);const t=$t.r,n=$t.g,r=$t.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Ls);const n=ho(hi.h,Ls.h,t),r=ho(hi.s,Ls.s,t),s=ho(hi.l,Ls.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new $e;$e.NAMES=Fd;class kd extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Rn=new B,Zn=new B,bo=new B,Jn=new B,ar=new B,or=new B,Cu=new B,yo=new B,Mo=new B,So=new B,wo=new It,Eo=new It,To=new It;class mn{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Rn.subVectors(r,t),Zn.subVectors(n,t),bo.subVectors(e,t);const a=Rn.dot(Rn),o=Rn.dot(Zn),c=Rn.dot(bo),l=Zn.dot(Zn),u=Zn.dot(bo),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(l*c-o*u)*h,g=(a*u-o*c)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Jn.x),c.addScaledVector(a,Jn.y),c.addScaledVector(o,Jn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return wo.setScalar(0),Eo.setScalar(0),To.setScalar(0),wo.fromBufferAttribute(e,t),Eo.fromBufferAttribute(e,n),To.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(wo,s.x),a.addScaledVector(Eo,s.y),a.addScaledVector(To,s.z),a}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),Zn.subVectors(e,t),Rn.cross(Zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Rn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return mn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let a,o;ar.subVectors(r,n),or.subVectors(s,n),yo.subVectors(e,n);const c=ar.dot(yo),l=or.dot(yo);if(c<=0&&l<=0)return t.copy(n);Mo.subVectors(e,r);const u=ar.dot(Mo),d=or.dot(Mo);if(u>=0&&d<=u)return t.copy(r);const h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(ar,a);So.subVectors(e,s);const p=ar.dot(So),g=or.dot(So);if(g>=0&&p<=g)return t.copy(s);const x=p*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(or,o);const f=u*g-p*d;if(f<=0&&d-u>=0&&p-g>=0)return Cu.subVectors(s,r),o=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(Cu,o);const m=1/(f+x+h);return a=x*m,o=h*m,t.copy(n).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Qi{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(s,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ps.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(e.matrixWorld),this.union(Ps)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wr),Is.subVectors(this.max,Wr),lr.subVectors(e.a,Wr),cr.subVectors(e.b,Wr),ur.subVectors(e.c,Wr),di.subVectors(cr,lr),fi.subVectors(ur,cr),Ri.subVectors(lr,ur);let t=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Ri.z,Ri.y,di.z,0,-di.x,fi.z,0,-fi.x,Ri.z,0,-Ri.x,-di.y,di.x,0,-fi.y,fi.x,0,-Ri.y,Ri.x,0];return!Ao(t,lr,cr,ur,Is)||(t=[1,0,0,0,1,0,0,0,1],!Ao(t,lr,cr,ur,Is))?!1:(Ds.crossVectors(di,fi),t=[Ds.x,Ds.y,Ds.z],Ao(t,lr,cr,ur,Is))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qn=[new B,new B,new B,new B,new B,new B,new B,new B],Cn=new B,Ps=new Qi,lr=new B,cr=new B,ur=new B,di=new B,fi=new B,Ri=new B,Wr=new B,Is=new B,Ds=new B,Ci=new B;function Ao(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Ci.fromArray(i,s);const o=r.x*Math.abs(Ci.x)+r.y*Math.abs(Ci.y)+r.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),u=n.dot(Ci);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const kt=new B,Ns=new Je;let mm=0;class Bt extends Zi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=oc,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ns.fromBufferAttribute(this,t),Ns.applyMatrix3(e),this.setXY(t,Ns.x,Ns.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==oc&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Od extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bd extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Sn extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const gm=new Qi,Xr=new B,Ro=new B;class kr{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):gm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xr.subVectors(e,this.center);const t=Xr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Xr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xr.copy(e.center).add(Ro)),this.expandByPoint(Xr.copy(e.center).sub(Ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _m=0;const bn=new bt,Co=new Vt,hr=new B,fn=new Qi,Kr=new Qi,Ht=new B;class xn extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jp(e)?Bd:Od)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return Co.lookAt(e),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Sn(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(fn.min,Kr.min),fn.expandByPoint(Ht),Ht.addVectors(fn.max,Kr.max),fn.expandByPoint(Ht)):(fn.expandByPoint(Kr.min),fn.expandByPoint(Kr.max))}fn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ht));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ht.fromBufferAttribute(o,l),c&&(hr.fromBufferAttribute(e,l),Ht.add(hr)),r=Math.max(r,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[];for(let v=0;v<n.count;v++)o[v]=new B,c[v]=new B;const l=new B,u=new B,d=new B,h=new Je,p=new Je,g=new Je,x=new B,f=new B;function m(v,w,U){l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,U),h.fromBufferAttribute(s,v),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,U),u.sub(l),d.sub(l),p.sub(h),g.sub(h);const T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(T),f.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(T),o[v].add(x),o[w].add(x),o[U].add(x),c[v].add(f),c[w].add(f),c[U].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let v=0,w=M.length;v<w;++v){const U=M[v],T=U.start,D=U.count;for(let q=T,J=T+D;q<J;q+=3)m(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const A=new B,y=new B,R=new B,E=new B;function I(v){R.fromBufferAttribute(r,v),E.copy(R);const w=o[v];A.copy(w),A.sub(R.multiplyScalar(R.dot(w))).normalize(),y.crossVectors(E,w);const T=y.dot(c[v])<0?-1:1;a.setXYZW(v,A.x,A.y,A.z,T)}for(let v=0,w=M.length;v<w;++v){const U=M[v],T=U.start,D=U.count;for(let q=T,J=T+D;q<J;q+=3)I(e.getX(q+0)),I(e.getX(q+1)),I(e.getX(q+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const r=new B,s=new B,a=new B,o=new B,c=new B,l=new B,u=new B,d=new B;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),x=e.getX(h+1),f=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,f),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,f),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,c){const l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u);let p=0,g=0;for(let x=0,f=c.length;x<f;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*u;for(let m=0;m<u;m++)h[g++]=l[p++]}return new Bt(h,u,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xn,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,n);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,d=l.length;u<d;u++){const h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){const p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(t))}const s=e.morphAttributes;for(const l in s){const u=[],d=s[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=oc,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new B;class Ca{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),r=ft(r,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ca(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let vm=0;class Or extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Er,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=Ml,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Be(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==yl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ml&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zd extends Or{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let dr;const qr=new B,fr=new B,pr=new B,mr=new Je,Yr=new Je,Gd=new bt,Us=new B,$r=new B,Fs=new B,Lu=new Je,Lo=new Je,Pu=new Je;class bm extends Vt{constructor(e=new zd){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new xn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xm(t,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Ca(n,3,0,!1)),dr.setAttribute("uv",new Ca(n,2,3,!1))}this.geometry=dr,this.material=e,this.center=new Je(.5,.5),this.count=1}raycast(e,t){e.camera===null&&rt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),Gd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-pr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const a=this.center;ks(Us.set(-.5,-.5,0),pr,a,fr,r,s),ks($r.set(.5,-.5,0),pr,a,fr,r,s),ks(Fs.set(.5,.5,0),pr,a,fr,r,s),Lu.set(0,0),Lo.set(1,0),Pu.set(1,1);let o=e.ray.intersectTriangle(Us,$r,Fs,!1,qr);if(o===null&&(ks($r.set(-.5,.5,0),pr,a,fr,r,s),Lo.set(0,1),o=e.ray.intersectTriangle(Us,Fs,$r,!1,qr),o===null))return;const c=e.ray.origin.distanceTo(qr);c<e.near||c>e.far||t.push({distance:c,point:qr.clone(),uv:mn.getInterpolation(qr,Us,$r,Fs,Lu,Lo,Pu,new Je),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ks(i,e,t,n,r,s){mr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Yr.x=s*mr.x-r*mr.y,Yr.y=r*mr.x+s*mr.y):Yr.copy(mr),i.copy(e),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4(Gd)}const jn=new B,Po=new B,Os=new B,pi=new B,Io=new B,Bs=new B,Do=new B;class Hd{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Po.copy(e).add(t).multiplyScalar(.5),Os.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(Po);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Os),o=pi.dot(this.direction),c=-pi.dot(Os),l=pi.lengthSq(),u=Math.abs(1-a*a);let d,h,p,g;if(u>0)if(d=a*c-o,h=a*o-c,g=s*u,d>=0)if(h>=-g)if(h<=g){const x=1/u;d*=x,h*=x,p=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-s,-c),s),p=h*(h+2*c)+l):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+h*(h+2*c)+l);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Po).addScaledVector(Os,h),p}intersectSphere(e,t){jn.subVectors(e.center,this.origin);const n=jn.dot(this.direction),r=jn.dot(jn)-n*n,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,r,s){Io.subVectors(t,e),Bs.subVectors(n,e),Do.crossVectors(Io,Bs);let a=this.direction.dot(Do),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;pi.subVectors(this.origin,e);const c=o*this.direction.dot(Bs.crossVectors(pi,Bs));if(c<0)return null;const l=o*this.direction.dot(Io.cross(pi));if(l<0||c+l>a)return null;const u=-o*pi.dot(Do);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yi extends Or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=xd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Iu=new bt,Li=new Hd,zs=new kr,Du=new B,Gs=new B,Hs=new B,Vs=new B,No=new B,Ws=new B,Nu=new B,Xs=new B;class jt extends Vt{constructor(e=new xn,t=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Ws.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],d=s[c];u!==0&&(No.fromBufferAttribute(d,e),a?Ws.addScaledVector(No,u):Ws.addScaledVector(No.sub(t),u))}t.add(Ws)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zs.copy(n.boundingSphere),zs.applyMatrix4(s),Li.copy(e.ray).recast(e.near),!(zs.containsPoint(Li.origin)===!1&&(Li.intersectSphere(zs,Du)===null||Li.origin.distanceToSquared(Du)>(e.far-e.near)**2))&&(Iu.copy(s).invert(),Li.copy(e.ray).applyMatrix4(Iu),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const f=h[g],m=a[f.materialIndex],M=Math.max(f.start,p.start),A=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let y=M,R=A;y<R;y+=3){const E=o.getX(y),I=o.getX(y+1),v=o.getX(y+2);r=Ks(this,m,e,n,l,u,d,E,I,v),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){const M=o.getX(f),A=o.getX(f+1),y=o.getX(f+2);r=Ks(this,a,e,n,l,u,d,M,A,y),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=h.length;g<x;g++){const f=h[g],m=a[f.materialIndex],M=Math.max(f.start,p.start),A=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let y=M,R=A;y<R;y+=3){const E=y,I=y+1,v=y+2;r=Ks(this,m,e,n,l,u,d,E,I,v),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let f=g,m=x;f<m;f+=3){const M=f,A=f+1,y=f+2;r=Ks(this,a,e,n,l,u,d,M,A,y),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}}function ym(i,e,t,n,r,s,a,o){let c;if(e.side===cn?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===Mi,o),c===null)return null;Xs.copy(o),Xs.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Xs);return l<t.near||l>t.far?null:{distance:l,point:Xs.clone(),object:i}}function Ks(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Gs),i.getVertexPosition(c,Hs),i.getVertexPosition(l,Vs);const u=ym(i,e,t,n,Gs,Hs,Vs,Nu);if(u){const d=new B;mn.getBarycoord(Nu,Gs,Hs,Vs,d),r&&(u.uv=mn.getInterpolatedAttribute(r,o,c,l,d,new Je)),s&&(u.uv1=mn.getInterpolatedAttribute(s,o,c,l,d,new Je)),a&&(u.normal=mn.getInterpolatedAttribute(a,o,c,l,d,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new B,materialIndex:0};mn.getNormal(Gs,Hs,Vs,h.normal),u.face=h,u.barycoord=d}return u}class Vd extends Qt{constructor(e=null,t=1,n=1,r,s,a,o,c,l=Mt,u=Mt,d,h){super(null,a,o,c,l,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uu extends Bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const gr=new bt,Fu=new bt,qs=[],ku=new Qi,Mm=new bt,Zr=new jt,Jr=new kr;class Sm extends jt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Uu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Mm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),ku.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(ku)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gr),Jr.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,gr),Fu.multiplyMatrices(n,gr),Zr.matrixWorld=Fu,Zr.raycast(e,qs);for(let a=0,o=qs.length;a<o;a++){const c=qs[a];c.instanceId=s,c.object=this,t.push(c)}qs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Uu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vd(new Float32Array(r*this.count),r,this.count,Ac,Dn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;return s[c]=o,s.set(n,c+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Uo=new B,wm=new B,Em=new ze;class Ui{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Uo.subVectors(n,t).cross(wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const r=e.delta(Uo),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Em.getNormalMatrix(e),r=this.coplanarPoint(Uo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new kr,Tm=new Je(.5,.5),Ys=new B;class Wd{constructor(e=new Ui,t=new Ui,n=new Ui,r=new Ui,s=new Ui,a=new Ui){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],d=s[5],h=s[6],p=s[7],g=s[8],x=s[9],f=s[10],m=s[11],M=s[12],A=s[13],y=s[14],R=s[15];if(r[0].setComponents(l-a,p-u,m-g,R-M).normalize(),r[1].setComponents(l+a,p+u,m+g,R+M).normalize(),r[2].setComponents(l+o,p+d,m+x,R+A).normalize(),r[3].setComponents(l-o,p-d,m-x,R-A).normalize(),n)r[4].setComponents(c,h,f,y).normalize(),r[5].setComponents(l-c,p-h,m-f,R-y).normalize();else if(r[4].setComponents(l-c,p-h,m-f,R-y).normalize(),t===Wn)r[5].setComponents(l+c,p+h,m+f,R+y).normalize();else if(t===Ta)r[5].setComponents(c,h,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);const t=Tm.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Ys.x=r.normal.x>0?e.max.x:e.min.x,Ys.y=r.normal.y>0?e.max.y:e.min.y,Ys.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ys)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xd extends Or{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const La=new B,Pa=new B,Ou=new bt,Qr=new Hd,$s=new kr,Fo=new B,Bu=new B;class Am extends Vt{constructor(e=new xn,t=new Xd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)La.fromBufferAttribute(t,r-1),Pa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=La.distanceTo(Pa);e.setAttribute("lineDistance",new Sn(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$s.copy(n.boundingSphere),$s.applyMatrix4(r),$s.radius+=s,e.ray.intersectsSphere($s)===!1)return;Ou.copy(r).invert(),Qr.copy(e.ray).applyMatrix4(Ou);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=p,f=g-1;x<f;x+=l){const m=u.getX(x),M=u.getX(x+1),A=Zs(this,e,Qr,c,m,M,x);A&&t.push(A)}if(this.isLineLoop){const x=u.getX(g-1),f=u.getX(p),m=Zs(this,e,Qr,c,x,f,g-1);m&&t.push(m)}}else{const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,f=g-1;x<f;x+=l){const m=Zs(this,e,Qr,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){const x=Zs(this,e,Qr,c,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Zs(i,e,t,n,r,s,a){const o=i.geometry.attributes.position;if(La.fromBufferAttribute(o,r),Pa.fromBufferAttribute(o,s),t.distanceSqToSegment(La,Pa,Fo,Bu)>n)return;Fo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Fo);if(!(l<e.near||l>e.far))return{distance:l,point:Bu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const zu=new B,Gu=new B;class Rm extends Am{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)zu.fromBufferAttribute(t,r),Gu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+zu.distanceTo(Gu);e.setAttribute("lineDistance",new Sn(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kd extends Qt{constructor(e=[],t=Xi,n,r,s,a,o,c,l,u){super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $a extends Qt{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pr extends Qt{constructor(e,t,n=Yn,r,s,a,o=Mt,c=Mt,l,u=si,d=1){if(u!==si&&u!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Cm extends Pr{constructor(e,t=Yn,n=Xi,r,s,a=Mt,o=Mt,c,l=si){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,s,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class qd extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wi extends xn{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Sn(l,3)),this.setAttribute("normal",new Sn(u,3)),this.setAttribute("uv",new Sn(d,2));function g(x,f,m,M,A,y,R,E,I,v,w){const U=y/I,T=R/v,D=y/2,q=R/2,J=E/2,z=I+1,K=v+1;let G=0,ee=0;const te=new B;for(let fe=0;fe<K;fe++){const _e=fe*T-q;for(let Se=0;Se<z;Se++){const je=Se*U-D;te[x]=je*M,te[f]=_e*A,te[m]=J,l.push(te.x,te.y,te.z),te[x]=0,te[f]=0,te[m]=E>0?1:-1,u.push(te.x,te.y,te.z),d.push(Se/I),d.push(1-fe/v),G+=1}}for(let fe=0;fe<v;fe++)for(let _e=0;_e<I;_e++){const Se=h+_e+z*fe,je=h+_e+z*(fe+1),ht=h+(_e+1)+z*(fe+1),Qe=h+(_e+1)+z*fe;c.push(Se,je,Qe),c.push(je,ht,Qe),ee+=6}o.addGroup(p,ee,w),p+=ee,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}const Js=new B,Qs=new B,ko=new B,js=new mn;class Lm extends xn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(xa*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],u=["a","b","c"],d=new Array(3),h={},p=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:x,b:f,c:m}=js;if(x.fromBufferAttribute(o,l[0]),f.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),js.getNormal(ko),d[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,d[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){const A=(M+1)%3,y=d[M],R=d[A],E=js[u[M]],I=js[u[A]],v=`${y}_${R}`,w=`${R}_${y}`;w in h&&h[w]?(ko.dot(h[w].normal)<=s&&(p.push(E.x,E.y,E.z),p.push(I.x,I.y,I.z)),h[w]=null):v in h||(h[v]={index0:l[M],index1:l[A],normal:ko.clone()})}}for(const g in h)if(h[g]){const{index0:x,index1:f}=h[g];Js.fromBufferAttribute(o,x),Qs.fromBufferAttribute(o,f),p.push(Js.x,Js.y,Js.z),p.push(Qs.x,Qs.y,Qs.z)}this.setAttribute("position",new Sn(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Br extends xn{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,d=e/o,h=t/c,p=[],g=[],x=[],f=[];for(let m=0;m<u;m++){const M=m*h-a;for(let A=0;A<l;A++){const y=A*d-s;g.push(y,-M,0),x.push(0,0,1),f.push(A/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){const A=M+l*m,y=M+l*(m+1),R=M+1+l*(m+1),E=M+1+l*m;p.push(A,y,E),p.push(y,R,E)}this.setIndex(p),this.setAttribute("position",new Sn(g,3)),this.setAttribute("normal",new Sn(x,3)),this.setAttribute("uv",new Sn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ir(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];if(Hu(r))r.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Hu(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function nn(i){const e={};for(let t=0;t<i.length;t++){const n=Ir(i[t]);for(const r in n)e[r]=n[r]}return e}function Hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pm(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Im={clone:Ir,merge:nn};var Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends Or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new $e().setHex(r.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(r.value);break;case"v3":this.uniforms[n].value=new B().fromArray(r.value);break;case"v4":this.uniforms[n].value=new It().fromArray(r.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(r.value);break;case"m4":this.uniforms[n].value=new bt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Um extends _n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fm extends Or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class km extends Or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ea=new B,ta=new Ji,On=new B;class $d extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,On.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ea,ta,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,On.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const mi=new B,Vu=new Je,Wu=new Je;class pn extends $d{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=lc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Vu,Wu),t.subVectors(Wu,Vu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Zd extends $d{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const _r=-90,xr=1;class Om extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new pn(_r,xr,e,t);r.layers=this.layers,this.add(r);const s=new pn(_r,xr,e,t);s.layers=this.layers,this.add(s);const a=new pn(_r,xr,e,t);a.layers=this.layers,this.add(a);const o=new pn(_r,xr,e,t);o.layers=this.layers,this.add(o);const c=new pn(_r,xr,e,t);c.layers=this.layers,this.add(c);const l=new pn(_r,xr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Bm extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const tu=class tu{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};tu.prototype.isMatrix2=!0;let Xu=tu;function Ku(i,e,t,n){const r=zm(n);switch(t){case Pd:return i*e;case Ac:return i*e/r.components*r.byteLength;case Rc:return i*e/r.components*r.byteLength;case Ki:return i*e*2/r.components*r.byteLength;case Cc:return i*e*2/r.components*r.byteLength;case Id:return i*e*3/r.components*r.byteLength;case Nn:return i*e*4/r.components*r.byteLength;case Lc:return i*e*4/r.components*r.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:case Nl:return Math.max(i,16)*Math.max(e,8)/4;case Pl:case Dl:return Math.max(i,8)*Math.max(e,8)/2;case Ul:case Fl:case Ol:case Bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kl:case Ma:case zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tc:case nc:case ic:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rc:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sa:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zm(i){switch(i){case Mn:case Ad:return{byteLength:1,components:1};case ms:case Rd:case ri:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case Yn:case wc:case Dn:return{byteLength:4,components:1};case Cd:case Ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jd(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Gm(i){const e=new WeakMap;function t(o,c){const l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){const g=d[h],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){const x=d[p];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var Hm=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ym=`#ifdef USE_AOMAP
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
#endif`,$m=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tg=`#ifdef USE_IRIDESCENCE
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
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ag=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hg=`#define PI 3.141592653589793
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
} // validated`,dg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fg=`vec3 transformedNormal = objectNormal;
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
#endif`,pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cg=`#ifdef USE_GRADIENTMAP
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
}`,Lg=`#ifdef USE_LIGHTMAP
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kg=`BlinnPhongMaterial material;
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
#endif`,zg=`uniform sampler2D dfgLUT;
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
}`,Gg=`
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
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
#endif`,Qg=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`#ifdef USE_MORPHTARGETS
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
#endif`,s0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,o0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,S0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C0=`#ifdef USE_SKINNING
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
#endif`,L0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`uniform float scale;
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
}`,n_=`#include <common>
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
}`,i_=`uniform vec3 diffuse;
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
}`,r_=`#define LAMBERT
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
}`,a_=`#define MATCAP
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
}`,l_=`#define NORMAL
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
}`,c_=`#define NORMAL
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
}`,u_=`#define PHONG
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
}`,d_=`#define STANDARD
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
}`,f_=`#define STANDARD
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
}`,p_=`#define TOON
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
}`,m_=`#define TOON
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
}`,g_=`uniform float size;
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
}`,__=`uniform vec3 diffuse;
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
}`,v_=`uniform vec3 color;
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
}`,b_=`uniform float rotation;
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
}`,y_=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Hm,alphahash_pars_fragment:Vm,alphamap_fragment:Wm,alphamap_pars_fragment:Xm,alphatest_fragment:Km,alphatest_pars_fragment:qm,aomap_fragment:Ym,aomap_pars_fragment:$m,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:Qm,beginnormal_vertex:jm,bsdfs:eg,iridescence_fragment:tg,bumpmap_pars_fragment:ng,clipping_planes_fragment:ig,clipping_planes_pars_fragment:rg,clipping_planes_pars_vertex:sg,clipping_planes_vertex:ag,color_fragment:og,color_pars_fragment:lg,color_pars_vertex:cg,color_vertex:ug,common:hg,cube_uv_reflection_fragment:dg,defaultnormal_vertex:fg,displacementmap_pars_vertex:pg,displacementmap_vertex:mg,emissivemap_fragment:gg,emissivemap_pars_fragment:_g,colorspace_fragment:xg,colorspace_pars_fragment:vg,envmap_fragment:bg,envmap_common_pars_fragment:yg,envmap_pars_fragment:Mg,envmap_pars_vertex:Sg,envmap_physical_pars_fragment:Ng,envmap_vertex:wg,fog_vertex:Eg,fog_pars_vertex:Tg,fog_fragment:Ag,fog_pars_fragment:Rg,gradientmap_pars_fragment:Cg,lightmap_pars_fragment:Lg,lights_lambert_fragment:Pg,lights_lambert_pars_fragment:Ig,lights_pars_begin:Dg,lights_toon_fragment:Ug,lights_toon_pars_fragment:Fg,lights_phong_fragment:kg,lights_phong_pars_fragment:Og,lights_physical_fragment:Bg,lights_physical_pars_fragment:zg,lights_fragment_begin:Gg,lights_fragment_maps:Hg,lights_fragment_end:Vg,lightprobes_pars_fragment:Wg,logdepthbuf_fragment:Xg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:qg,logdepthbuf_vertex:Yg,map_fragment:$g,map_pars_fragment:Zg,map_particle_fragment:Jg,map_particle_pars_fragment:Qg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:e0,morphinstance_vertex:t0,morphcolor_vertex:n0,morphnormal_vertex:i0,morphtarget_pars_vertex:r0,morphtarget_vertex:s0,normal_fragment_begin:a0,normal_fragment_maps:o0,normal_pars_fragment:l0,normal_pars_vertex:c0,normal_vertex:u0,normalmap_pars_fragment:h0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:f0,clearcoat_pars_fragment:p0,iridescence_pars_fragment:m0,opaque_fragment:g0,packing:_0,premultiplied_alpha_fragment:x0,project_vertex:v0,dithering_fragment:b0,dithering_pars_fragment:y0,roughnessmap_fragment:M0,roughnessmap_pars_fragment:S0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:E0,shadowmap_vertex:T0,shadowmask_pars_fragment:A0,skinbase_vertex:R0,skinning_pars_vertex:C0,skinning_vertex:L0,skinnormal_vertex:P0,specularmap_fragment:I0,specularmap_pars_fragment:D0,tonemapping_fragment:N0,tonemapping_pars_fragment:U0,transmission_fragment:F0,transmission_pars_fragment:k0,uv_pars_fragment:O0,uv_pars_vertex:B0,uv_vertex:z0,worldpos_vertex:G0,background_vert:H0,background_frag:V0,backgroundCube_vert:W0,backgroundCube_frag:X0,cube_vert:K0,cube_frag:q0,depth_vert:Y0,depth_frag:$0,distance_vert:Z0,distance_frag:J0,equirect_vert:Q0,equirect_frag:j0,linedashed_vert:e_,linedashed_frag:t_,meshbasic_vert:n_,meshbasic_frag:i_,meshlambert_vert:r_,meshlambert_frag:s_,meshmatcap_vert:a_,meshmatcap_frag:o_,meshnormal_vert:l_,meshnormal_frag:c_,meshphong_vert:u_,meshphong_frag:h_,meshphysical_vert:d_,meshphysical_frag:f_,meshtoon_vert:p_,meshtoon_frag:m_,points_vert:g_,points_frag:__,shadow_vert:x_,shadow_frag:v_,sprite_vert:b_,sprite_frag:y_},ve={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Gn={basic:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:nn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:nn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:nn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new $e(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:nn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:nn([ve.points,ve.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:nn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:nn([ve.common,ve.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:nn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:nn([ve.sprite,ve.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:nn([ve.common,ve.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:nn([ve.lights,ve.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Gn.physical={uniforms:nn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const na={r:0,b:0,g:0},M_=new bt,Qd=new ze;Qd.set(-1,0,0,0,1,0,0,0,1);function S_(i,e,t,n,r,s){const a=new $e(0);let o=r===!0?0:1,c,l,u=null,d=0,h=null;function p(M){let A=M.isScene===!0?M.background:null;if(A&&A.isTexture){const y=M.backgroundBlurriness>0;A=e.get(A,y)}return A}function g(M){let A=!1;const y=p(M);y===null?f(a,o):y&&y.isColor&&(f(y,1),A=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||A)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,A){const y=p(A);y&&(y.isCubeTexture||y.mapping===Ya)?(l===void 0&&(l=new jt(new wi(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ir(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qd),l.material.toneMapped=tt.getTransfer(y.colorSpace)!==ct,(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new jt(new Br(2,2),new _n({name:"BackgroundMaterial",uniforms:Ir(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=tt.getTransfer(y.colorSpace)!==ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,A){M.getRGB(na,Yd(i)),t.buffers.color.setClear(na.r,na.g,na.b,A,s)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,A=1){a.set(M),o=A,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(a,o)},render:g,addToRenderList:x,dispose:m}}function w_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,a=!1;function o(T,D,q,J,z){let K=!1;const G=d(T,J,q,D);s!==G&&(s=G,l(s.object)),K=p(T,J,q,z),K&&g(T,J,q,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,y(T,D,q,J),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(T){return i.bindVertexArray(T)}function u(T){return i.deleteVertexArray(T)}function d(T,D,q,J){const z=J.wireframe===!0;let K=n[D.id];K===void 0&&(K={},n[D.id]=K);const G=T.isInstancedMesh===!0?T.id:0;let ee=K[G];ee===void 0&&(ee={},K[G]=ee);let te=ee[q.id];te===void 0&&(te={},ee[q.id]=te);let fe=te[z];return fe===void 0&&(fe=h(c()),te[z]=fe),fe}function h(T){const D=[],q=[],J=[];for(let z=0;z<t;z++)D[z]=0,q[z]=0,J[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:q,attributeDivisors:J,object:T,attributes:{},index:null}}function p(T,D,q,J){const z=s.attributes,K=D.attributes;let G=0;const ee=q.getAttributes();for(const te in ee)if(ee[te].location>=0){const _e=z[te];let Se=K[te];if(Se===void 0&&(te==="instanceMatrix"&&T.instanceMatrix&&(Se=T.instanceMatrix),te==="instanceColor"&&T.instanceColor&&(Se=T.instanceColor)),_e===void 0||_e.attribute!==Se||Se&&_e.data!==Se.data)return!0;G++}return s.attributesNum!==G||s.index!==J}function g(T,D,q,J){const z={},K=D.attributes;let G=0;const ee=q.getAttributes();for(const te in ee)if(ee[te].location>=0){let _e=K[te];_e===void 0&&(te==="instanceMatrix"&&T.instanceMatrix&&(_e=T.instanceMatrix),te==="instanceColor"&&T.instanceColor&&(_e=T.instanceColor));const Se={};Se.attribute=_e,_e&&_e.data&&(Se.data=_e.data),z[te]=Se,G++}s.attributes=z,s.attributesNum=G,s.index=J}function x(){const T=s.newAttributes;for(let D=0,q=T.length;D<q;D++)T[D]=0}function f(T){m(T,0)}function m(T,D){const q=s.newAttributes,J=s.enabledAttributes,z=s.attributeDivisors;q[T]=1,J[T]===0&&(i.enableVertexAttribArray(T),J[T]=1),z[T]!==D&&(i.vertexAttribDivisor(T,D),z[T]=D)}function M(){const T=s.newAttributes,D=s.enabledAttributes;for(let q=0,J=D.length;q<J;q++)D[q]!==T[q]&&(i.disableVertexAttribArray(q),D[q]=0)}function A(T,D,q,J,z,K,G){G===!0?i.vertexAttribIPointer(T,D,q,z,K):i.vertexAttribPointer(T,D,q,J,z,K)}function y(T,D,q,J){x();const z=J.attributes,K=q.getAttributes(),G=D.defaultAttributeValues;for(const ee in K){const te=K[ee];if(te.location>=0){let fe=z[ee];if(fe===void 0&&(ee==="instanceMatrix"&&T.instanceMatrix&&(fe=T.instanceMatrix),ee==="instanceColor"&&T.instanceColor&&(fe=T.instanceColor)),fe!==void 0){const _e=fe.normalized,Se=fe.itemSize,je=e.get(fe);if(je===void 0)continue;const ht=je.buffer,Qe=je.type,Z=je.bytesPerElement,ce=Qe===i.INT||Qe===i.UNSIGNED_INT||fe.gpuType===wc;if(fe.isInterleavedBufferAttribute){const ae=fe.data,Oe=ae.stride,Fe=fe.offset;if(ae.isInstancedInterleavedBuffer){for(let Ne=0;Ne<te.locationSize;Ne++)m(te.location+Ne,ae.meshPerAttribute);T.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ne=0;Ne<te.locationSize;Ne++)f(te.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Ne=0;Ne<te.locationSize;Ne++)A(te.location+Ne,Se/te.locationSize,Qe,_e,Oe*Z,(Fe+Se/te.locationSize*Ne)*Z,ce)}else{if(fe.isInstancedBufferAttribute){for(let ae=0;ae<te.locationSize;ae++)m(te.location+ae,fe.meshPerAttribute);T.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let ae=0;ae<te.locationSize;ae++)f(te.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let ae=0;ae<te.locationSize;ae++)A(te.location+ae,Se/te.locationSize,Qe,_e,Se*Z,Se/te.locationSize*ae*Z,ce)}}else if(G!==void 0){const _e=G[ee];if(_e!==void 0)switch(_e.length){case 2:i.vertexAttrib2fv(te.location,_e);break;case 3:i.vertexAttrib3fv(te.location,_e);break;case 4:i.vertexAttrib4fv(te.location,_e);break;default:i.vertexAttrib1fv(te.location,_e)}}}}M()}function R(){w();for(const T in n){const D=n[T];for(const q in D){const J=D[q];for(const z in J){const K=J[z];for(const G in K)u(K[G].object),delete K[G];delete J[z]}}delete n[T]}}function E(T){if(n[T.id]===void 0)return;const D=n[T.id];for(const q in D){const J=D[q];for(const z in J){const K=J[z];for(const G in K)u(K[G].object),delete K[G];delete J[z]}}delete n[T.id]}function I(T){for(const D in n){const q=n[D];for(const J in q){const z=q[J];if(z[T.id]===void 0)continue;const K=z[T.id];for(const G in K)u(K[G].object),delete K[G];delete z[T.id]}}}function v(T){for(const D in n){const q=n[D],J=T.isInstancedMesh===!0?T.id:0,z=q[J];if(z!==void 0){for(const K in z){const G=z[K];for(const ee in G)u(G[ee].object),delete G[ee];delete z[K]}delete q[J],Object.keys(q).length===0&&delete n[D]}}}function w(){U(),a=!0,s!==r&&(s=r,l(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:w,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:f,disableUnusedAttributes:M}}function E_(i,e,t){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function T_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(I){return!(I!==Nn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){const v=I===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Mn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Dn&&!v)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(Be("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:y,maxSamples:R,samples:E}}function A_(i){const e=this;let t=null,n=0,r=!1,s=!1;const a=new Ui,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||n!==0||r;return r=h,n=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,x=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!r||g===null||g.length===0||s&&!f)s?u(null):l();else{const M=s?0:n,A=M*4;let y=m.clippingState||null;c.value=y,y=u(g,h,A,p);for(let R=0;R!==A;++R)y[R]=t[R];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,g){const x=d!==null?d.length:0;let f=null;if(x!==0){if(f=c.value,g!==!0||f===null){const m=p+x*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let A=0,y=p;A!==x;++A,y+=4)a.copy(d[A]).applyMatrix4(M,o),a.normal.toArray(f,y),f[y+3]=a.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,f}}const vi=4,qu=[.125,.215,.35,.446,.526,.582],Bi=20,R_=256,jr=new Zd,Yu=new $e;let Oo=null,Bo=0,zo=0,Go=!1;const C_=new B;class $u{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){const{size:a=256,position:o=C_}=s;Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Oo,Bo,zo),this._renderer.xr.enabled=Go,e.scissorTest=!1,vr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===Lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oo=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:ri,format:Nn,colorSpace:wa,depthBuffer:!1},r=Zu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zu(e,t,n);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=L_(s)),this._blurMaterial=I_(s,e,t),this._ggxMaterial=P_(s,e,t)}return r}_compileMaterial(e){const t=new jt(new xn,e);this._renderer.compile(t,jr)}_sceneToCubeUV(e,t,n,r,s){const c=new pn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Yu),d.toneMapping=Xn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new jt(new wi,new Yi({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1})));const x=this._backgroundBox,f=x.material;let m=!1;const M=e.background;M?M.isColor&&(f.color.copy(M),e.background=null,m=!0):(f.color.copy(Yu),m=!0);for(let A=0;A<6;A++){const y=A%3;y===0?(c.up.set(0,l[A],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[A],s.y,s.z)):y===1?(c.up.set(0,0,l[A]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[A],s.z)):(c.up.set(0,l[A],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[A]));const R=this._cubeSize;vr(r,y*R,A>2?R:0,R,R),d.setRenderTarget(r),m&&d.render(x,c),d.render(e,c)}d.toneMapping=p,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Xi||e.mapping===Lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ju());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;vr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,jr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=n}_applyGGXFilter(e,t,n){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const c=a.uniforms,l=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-u*u),h=0+l*1.25,p=d*h,{_lodMax:g}=this,x=this._sizeLods[n],f=3*x*(n>g-vi?n-g+vi:0),m=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=g-t,vr(s,f,m,3*x,2*x),r.setRenderTarget(s),r.render(o,jr),c.envMap.value=s.texture,c.roughness.value=0,c.mipInt.value=g-n,vr(e,f,m,3*x,2*x),r.setRenderTarget(e),r.render(o,jr)}_blur(e,t,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&rt("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[r];d.material=l;const h=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Bi-1),x=s/g,f=isFinite(s)?1+Math.floor(u*x):Bi;f>Bi&&Be(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${Bi}`);const m=[];let M=0;for(let I=0;I<Bi;++I){const v=I/x,w=Math.exp(-v*v/2);m.push(w),I===0?M+=w:I<f&&(M+=2*w)}for(let I=0;I<m.length;I++)m[I]=m[I]/M;h.envMap.value=e.texture,h.samples.value=f,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:A}=this;h.dTheta.value=g,h.mipInt.value=A-n;const y=this._sizeLods[r],R=3*y*(r>A-vi?r-A+vi:0),E=4*(this._cubeSize-y);vr(t,R,E,3*y,2*y),c.setRenderTarget(t),c.render(d,jr)}}function L_(i){const e=[],t=[],n=[];let r=i;const s=i-vi+1+qu.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>i-vi?c=qu[a-i+vi-1]:a===0&&(c=0),t.push(c);const l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,x=3,f=2,m=1,M=new Float32Array(x*g*p),A=new Float32Array(f*g*p),y=new Float32Array(m*g*p);for(let E=0;E<p;E++){const I=E%3*2/3-1,v=E>2?0:-1,w=[I,v,0,I+2/3,v,0,I+2/3,v+1,0,I,v,0,I+2/3,v+1,0,I,v+1,0];M.set(w,x*g*E),A.set(h,f*g*E);const U=[E,E,E,E,E,E];y.set(U,m*g*E)}const R=new xn;R.setAttribute("position",new Bt(M,x)),R.setAttribute("uv",new Bt(A,f)),R.setAttribute("faceIndex",new Bt(y,m)),n.push(new jt(R,null)),r>vi&&r--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function Zu(i,e,t){const n=new Kn(i,e,t);return n.texture.mapping=Ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function P_(i,e,t){return new _n({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:R_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Za(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function I_(i,e,t){const n=new Float32Array(Bi),r=new B(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Za(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Ju(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Za(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Qu(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Za(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Za(){return`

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
	`}class jd extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Kd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wi(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ni});s.uniforms.tEquirect.value=t;const a=new jt(r,s),o=t.minFilter;return t.minFilter===Gi&&(t.minFilter=Zt),new Om(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}}function D_(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,p=!1){return h==null?null:p?a(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===lo||p===co)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const x=new jd(g.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const p=h.mapping,g=p===lo||p===co,x=p===Xi||p===Lr;if(g||x){let f=t.get(h);const m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new $u(i)),f=g?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{const M=h.image;return g&&M&&M.height>0||x&&M&&c(M)?(n===null&&(n=new $u(i)),f=g?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,p){return p===lo?h.mapping=Xi:p===co&&(h.mapping=Lr),h}function c(h){let p=0;const g=6;for(let x=0;x<g;x++)h[x]!==void 0&&p++;return p===g}function l(h){const p=h.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function N_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Tr("WebGLRenderer: "+n+" extension not supported."),r}}}function U_(i,e,t,n){const r={},s=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete r[h.id];const p=s.get(h);p&&(e.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(d){const h=d.attributes;for(const p in h)e.update(h[p],i.ARRAY_BUFFER)}function l(d){const h=[],p=d.index,g=d.attributes.position;let x=0;if(g===void 0)return;if(p!==null){const M=p.array;x=p.version;for(let A=0,y=M.length;A<y;A+=3){const R=M[A+0],E=M[A+1],I=M[A+2];h.push(R,E,E,I,I,R)}}else{const M=g.array;x=g.version;for(let A=0,y=M.length/3-1;A<y;A+=3){const R=A+0,E=A+1,I=A+2;h.push(R,E,E,I,I,R)}}const f=new(g.count>=65535?Bd:Od)(h,1);f.version=x;const m=s.get(d);m&&e.remove(m),s.set(d,f)}function u(d){const h=s.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function F_(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,s,d*a),t.update(h,n,1)}function l(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,s,d*a,p),t.update(h,n,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,p);let x=0;for(let f=0;f<p;f++)x+=h[f];t.update(x,n,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function k_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:rt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function O_(i,e,t){const n=new WeakMap,r=new It;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let U=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",U)};var p=U;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),f===!0&&(y=3);let R=o.attributes.position.count*y,E=1;R>e.maxTextureSize&&(E=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const I=new Float32Array(R*E*4*d),v=new Nd(I,R,E,d);v.type=Dn,v.needsUpdate=!0;const w=y*4;for(let T=0;T<d;T++){const D=m[T],q=M[T],J=A[T],z=R*E*4*T;for(let K=0;K<D.count;K++){const G=K*w;g===!0&&(r.fromBufferAttribute(D,K),I[z+G+0]=r.x,I[z+G+1]=r.y,I[z+G+2]=r.z,I[z+G+3]=0),x===!0&&(r.fromBufferAttribute(q,K),I[z+G+4]=r.x,I[z+G+5]=r.y,I[z+G+6]=r.z,I[z+G+7]=0),f===!0&&(r.fromBufferAttribute(J,K),I[z+G+8]=r.x,I[z+G+9]=r.y,I[z+G+10]=r.z,I[z+G+11]=J.itemSize===4?r.w:1)}}h={count:d,texture:v,size:new Je(R,E)},n.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let f=0;f<l.length;f++)g+=l[f];const x=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function B_(i,e,t,n,r){let s=new WeakMap;function a(l){const u=r.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function o(){s=new WeakMap}function c(l){const u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const z_={[vd]:"LINEAR_TONE_MAPPING",[bd]:"REINHARD_TONE_MAPPING",[yd]:"CINEON_TONE_MAPPING",[Md]:"ACES_FILMIC_TONE_MAPPING",[wd]:"AGX_TONE_MAPPING",[Ed]:"NEUTRAL_TONE_MAPPING",[Sd]:"CUSTOM_TONE_MAPPING"};function G_(i,e,t,n,r,s){const a=new Kn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,depthTexture:r?new Pr(e,t):void 0}),o=new Kn(e,t,{type:ri,depthBuffer:!1,stencilBuffer:!1}),c=new xn;c.setAttribute("position",new Sn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Sn([0,2,0,0,2,0],2));const l=new Um({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new jt(c,l),d=new Zd(-1,1,1,-1,0,1);let h=null,p=null,g=!1,x,f=null,m=[],M=!1;this.setSize=function(A,y){a.setSize(A,y),o.setSize(A,y);for(let R=0;R<m.length;R++){const E=m[R];E.setSize&&E.setSize(A,y)}},this.setEffects=function(A){m=A,M=m.length>0&&m[0].isRenderPass===!0;const y=a.width,R=a.height;for(let E=0;E<m.length;E++){const I=m[E];I.setSize&&I.setSize(y,R)}},this.begin=function(A,y){if(g||A.toneMapping===Xn&&m.length===0)return!1;if(f=y,y!==null){const R=y.width,E=y.height;(a.width!==R||a.height!==E)&&this.setSize(R,E)}return M===!1&&A.setRenderTarget(a),x=A.toneMapping,A.toneMapping=Xn,!0},this.hasRenderPass=function(){return M},this.end=function(A,y){A.toneMapping=x,g=!0;let R=a,E=o;for(let I=0;I<m.length;I++){const v=m[I];if(v.enabled!==!1&&(v.render(A,E,R,y),v.needsSwap!==!1)){const w=R;R=E,E=w}}if(h!==A.outputColorSpace||p!==A.toneMapping){h=A.outputColorSpace,p=A.toneMapping,l.defines={},tt.getTransfer(h)===ct&&(l.defines.SRGB_TRANSFER="");const I=z_[p];I&&(l.defines[I]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=R.texture,A.setRenderTarget(f),A.render(u,d),f=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),c.dispose(),l.dispose()}}const ef=new Qt,cc=new Pr(1,1),tf=new Nd,nf=new om,rf=new Kd,ju=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function zr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=ju[r];if(s===void 0&&(s=new Float32Array(r),ju[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ja(i,e){let t=eh[e];t===void 0&&(t=new Int32Array(e),eh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function H_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function V_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function W_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function X_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function K_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;ih.set(n),i.uniformMatrix2fv(this.addr,!1,ih),Gt(t,n)}}function q_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;nh.set(n),i.uniformMatrix3fv(this.addr,!1,nh),Gt(t,n)}}function Y_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(zt(t,n))return;th.set(n),i.uniformMatrix4fv(this.addr,!1,th),Gt(t,n)}}function $_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Z_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function J_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Q_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function j_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function nx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function ix(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(cc.compareFunction=t.isReversedDepthBuffer()?Ic:Pc,s=cc):s=ef,t.setTexture2D(e||s,r)}function rx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||nf,r)}function sx(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||rf,r)}function ax(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||tf,r)}function ox(i){switch(i){case 5126:return H_;case 35664:return V_;case 35665:return W_;case 35666:return X_;case 35674:return K_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return $_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return Q_;case 5125:return j_;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return ax}}function lx(i,e){i.uniform1fv(this.addr,e)}function cx(i,e){const t=zr(e,this.size,2);i.uniform2fv(this.addr,t)}function ux(i,e){const t=zr(e,this.size,3);i.uniform3fv(this.addr,t)}function hx(i,e){const t=zr(e,this.size,4);i.uniform4fv(this.addr,t)}function dx(i,e){const t=zr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fx(i,e){const t=zr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function px(i,e){const t=zr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function mx(i,e){i.uniform1iv(this.addr,e)}function gx(i,e){i.uniform2iv(this.addr,e)}function _x(i,e){i.uniform3iv(this.addr,e)}function xx(i,e){i.uniform4iv(this.addr,e)}function vx(i,e){i.uniform1uiv(this.addr,e)}function bx(i,e){i.uniform2uiv(this.addr,e)}function yx(i,e){i.uniform3uiv(this.addr,e)}function Mx(i,e){i.uniform4uiv(this.addr,e)}function Sx(i,e,t){const n=this.cache,r=e.length,s=Ja(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));let a;this.type===i.SAMPLER_2D_SHADOW?a=cc:a=ef;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function wx(i,e,t){const n=this.cache,r=e.length,s=Ja(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||nf,s[a])}function Ex(i,e,t){const n=this.cache,r=e.length,s=Ja(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||rf,s[a])}function Tx(i,e,t){const n=this.cache,r=e.length,s=Ja(t,r);zt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||tf,s[a])}function Ax(i){switch(i){case 5126:return lx;case 35664:return cx;case 35665:return ux;case 35666:return hx;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return _x;case 35669:case 35673:return xx;case 5125:return vx;case 36294:return bx;case 36295:return yx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Tx}}class Rx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}}class Cx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ax(t.type)}}class Lx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],n)}}}const Ho=/(\w+)(\])?(\[|\.)?/g;function rh(i,e){i.seq.push(e),i.map[e.id]=e}function Px(i,e,t){const n=i.name,r=n.length;for(Ho.lastIndex=0;;){const s=Ho.exec(n),a=Ho.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){rh(t,l===void 0?new Rx(o,i,e):new Cx(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Lx(o),rh(t,d)),t=d}}}class va{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Px(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&n.push(a)}return n}}function sh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Ix=37297;let Dx=0;function Nx(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ah=new ze;function Ux(i){tt._getMatrix(ah,tt.workingColorSpace,i);const e=`mat3( ${ah.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function oh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Nx(i.getShaderSource(e),o)}else return s}function Fx(i,e){const t=Ux(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const kx={[vd]:"Linear",[bd]:"Reinhard",[yd]:"Cineon",[Md]:"ACESFilmic",[wd]:"AgX",[Ed]:"Neutral",[Sd]:"Custom"};function Ox(i,e){const t=kx[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ia=new B;function Bx(){tt.getLuminanceCoefficients(ia);const i=ia.x.toFixed(4),e=ia.y.toFixed(4),t=ia.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function Gx(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hx(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function us(i){return i!==""}function lh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ch(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(i){return i.replace(Vx,Xx)}const Wx=new Map;function Xx(i,e){let t=Xe[e];if(t===void 0){const n=Wx.get(e);if(n!==void 0)t=Xe[n],Be('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return uc(t)}const Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(i){return i.replace(Kx,qx)}function qx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const Yx={[fa]:"SHADOWMAP_TYPE_PCF",[ls]:"SHADOWMAP_TYPE_VSM"};function $x(i){return Yx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Zx={[Xi]:"ENVMAP_TYPE_CUBE",[Lr]:"ENVMAP_TYPE_CUBE",[Ya]:"ENVMAP_TYPE_CUBE_UV"};function Jx(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":Zx[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Qx={[Lr]:"ENVMAP_MODE_REFRACTION"};function jx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ev={[xd]:"ENVMAP_BLENDING_MULTIPLY",[Bp]:"ENVMAP_BLENDING_MIX",[zp]:"ENVMAP_BLENDING_ADD"};function tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function nv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function iv(i,e,t,n){const r=i.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=$x(t),l=Jx(t),u=jx(t),d=tv(t),h=nv(t),p=zx(t),g=Gx(s),x=r.createProgram();let f,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(us).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(us).join(`
`),m.length>0&&(m+=`
`)):(f=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),m=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Xn?Ox("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Fx("linearToOutputTexel",t.outputColorSpace),Bx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(us).join(`
`)),a=uc(a),a=lh(a,t),a=ch(a,t),o=uc(o),o=lh(o,t),o=ch(o,t),a=uh(a),o=uh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const A=M+f+a,y=M+m+o,R=sh(r,r.VERTEX_SHADER,A),E=sh(r,r.FRAGMENT_SHADER,y);r.attachShader(x,R),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(T){if(i.debug.checkShaderErrors){const D=r.getProgramInfoLog(x)||"",q=r.getShaderInfoLog(R)||"",J=r.getShaderInfoLog(E)||"",z=D.trim(),K=q.trim(),G=J.trim();let ee=!0,te=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(ee=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,R,E);else{const fe=oh(r,R,"vertex"),_e=oh(r,E,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+fe+`
`+_e)}else z!==""?Be("WebGLProgram: Program Info Log:",z):(K===""||G==="")&&(te=!1);te&&(T.diagnostics={runnable:ee,programLog:z,vertexShader:{log:K,prefix:f},fragmentShader:{log:G,prefix:m}})}r.deleteShader(R),r.deleteShader(E),v=new va(r,x),w=Hx(r,x)}let v;this.getUniforms=function(){return v===void 0&&I(this),v};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(x,Ix)),U},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}let rv=0;class sv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new av(e),t.set(e,n)),n}}class av{constructor(e){this.id=rv++,this.code=e,this.usedTimes=0}}function ov(i){return i===Ki||i===Ma||i===Sa}function lv(i,e,t,n,r,s){const a=new Ud,o=new sv,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return c.add(v),v===0?"uv":`uv${v}`}function x(v,w,U,T,D,q){const J=T.fog,z=D.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?T.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ee=e.get(v.envMap||K,G),te=ee&&ee.mapping===Ya?ee.image.height:null,fe=p[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&Be("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const _e=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Se=_e!==void 0?_e.length:0;let je=0;z.morphAttributes.position!==void 0&&(je=1),z.morphAttributes.normal!==void 0&&(je=2),z.morphAttributes.color!==void 0&&(je=3);let ht,Qe,Z,ce;if(fe){const Re=Gn[fe];ht=Re.vertexShader,Qe=Re.fragmentShader}else{ht=v.vertexShader,Qe=v.fragmentShader;const Re=o.getVertexShaderStage(v),Ct=o.getFragmentShaderStage(v);o.update(v,Re,Ct),Z=Re.id,ce=Ct.id}const ae=i.getRenderTarget(),Oe=i.state.buffers.depth.getReversed(),Fe=D.isInstancedMesh===!0,Ne=D.isBatchedMesh===!0,St=!!v.map,We=!!v.matcap,lt=!!ee,st=!!v.aoMap,et=!!v.lightMap,At=!!v.bumpMap&&v.wireframe===!1,Dt=!!v.normalMap,Et=!!v.displacementMap,Ft=!!v.emissiveMap,wt=!!v.metalnessMap,Rt=!!v.roughnessMap,C=v.anisotropy>0,Ye=v.clearcoat>0,Ge=v.dispersion>0,S=v.iridescence>0,_=v.sheen>0,O=v.transmission>0,W=C&&!!v.anisotropyMap,Y=Ye&&!!v.clearcoatMap,oe=Ye&&!!v.clearcoatNormalMap,he=Ye&&!!v.clearcoatRoughnessMap,$=S&&!!v.iridescenceMap,j=S&&!!v.iridescenceThicknessMap,pe=_&&!!v.sheenColorMap,Pe=_&&!!v.sheenRoughnessMap,xe=!!v.specularMap,me=!!v.specularColorMap,Ue=!!v.specularIntensityMap,ke=O&&!!v.transmissionMap,He=O&&!!v.thicknessMap,N=!!v.gradientMap,de=!!v.alphaMap,Q=v.alphaTest>0,ge=!!v.alphaHash,Me=!!v.extensions;let ie=Xn;v.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ie=i.toneMapping);const Le={shaderID:fe,shaderType:v.type,shaderName:v.name,vertexShader:ht,fragmentShader:Qe,defines:v.defines,customVertexShaderID:Z,customFragmentShaderID:ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:Ne,batchingColor:Ne&&D._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&D.instanceColor!==null,instancingMorph:Fe&&D.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:St,matcap:We,envMap:lt,envMapMode:lt&&ee.mapping,envMapCubeUVHeight:te,aoMap:st,lightMap:et,bumpMap:At,normalMap:Dt,displacementMap:Et,emissiveMap:Ft,normalMapObjectSpace:Dt&&v.normalMapType===Vp,normalMapTangentSpace:Dt&&v.normalMapType===mu,packedNormalMap:Dt&&v.normalMapType===mu&&ov(v.normalMap.format),metalnessMap:wt,roughnessMap:Rt,anisotropy:C,anisotropyMap:W,clearcoat:Ye,clearcoatMap:Y,clearcoatNormalMap:oe,clearcoatRoughnessMap:he,dispersion:Ge,iridescence:S,iridescenceMap:$,iridescenceThicknessMap:j,sheen:_,sheenColorMap:pe,sheenRoughnessMap:Pe,specularMap:xe,specularColorMap:me,specularIntensityMap:Ue,transmission:O,transmissionMap:ke,thicknessMap:He,gradientMap:N,opaque:v.transparent===!1&&v.blending===Er&&v.alphaToCoverage===!1,alphaMap:de,alphaTest:Q,alphaHash:ge,combine:v.combine,mapUv:St&&g(v.map.channel),aoMapUv:st&&g(v.aoMap.channel),lightMapUv:et&&g(v.lightMap.channel),bumpMapUv:At&&g(v.bumpMap.channel),normalMapUv:Dt&&g(v.normalMap.channel),displacementMapUv:Et&&g(v.displacementMap.channel),emissiveMapUv:Ft&&g(v.emissiveMap.channel),metalnessMapUv:wt&&g(v.metalnessMap.channel),roughnessMapUv:Rt&&g(v.roughnessMap.channel),anisotropyMapUv:W&&g(v.anisotropyMap.channel),clearcoatMapUv:Y&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:oe&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:j&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&g(v.sheenRoughnessMap.channel),specularMapUv:xe&&g(v.specularMap.channel),specularColorMapUv:me&&g(v.specularColorMap.channel),specularIntensityMapUv:Ue&&g(v.specularIntensityMap.channel),transmissionMapUv:ke&&g(v.transmissionMap.channel),thicknessMapUv:He&&g(v.thicknessMap.channel),alphaMapUv:de&&g(v.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Dt||C),vertexNormals:!!z.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(St||de),fog:!!J,useFog:v.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||z.attributes.normal===void 0&&Dt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Oe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:je,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:St&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:Ft&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yn,flipSided:v.side===cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Me&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&v.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function f(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const U in v.defines)w.push(U),w.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(m(w,v),M(w,v),w.push(i.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapCubeUVHeight),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.morphAttributeCount),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function M(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function A(v){const w=p[v.type];let U;if(w){const T=Gn[w];U=Im.clone(T.uniforms)}else U=v.uniforms;return U}function y(v,w){let U=u.get(w);return U!==void 0?++U.usedTimes:(U=new iv(i,w,v,r),l.push(U),u.set(w,U)),U}function R(v){if(--v.usedTimes===0){const w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function I(){o.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:A,acquireProgram:y,releaseProgram:R,releaseShaderCache:E,programs:l,dispose:I}}function cv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function uv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fh(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,x,f,m){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:f,group:m},i[e]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=g,M.materialVariant=a(h),M.groupOrder=x,M.renderOrder=h.renderOrder,M.z=f,M.group=m),e++,M}function c(h,p,g,x,f,m){const M=o(h,p,g,x,f,m);g.transmission>0?n.push(M):g.transparent===!0?r.push(M):t.push(M)}function l(h,p,g,x,f,m){const M=o(h,p,g,x,f,m);g.transmission>0?n.unshift(M):g.transparent===!0?r.unshift(M):t.unshift(M)}function u(h,p,g){t.length>1&&t.sort(h||uv),n.length>1&&n.sort(p||dh),r.length>1&&r.sort(p||dh),g&&(t.reverse(),n.reverse(),r.reverse())}function d(){for(let h=e,p=i.length;h<p;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:d,sort:u}}function hv(){let i=new WeakMap;function e(n,r){const s=i.get(n);let a;return s===void 0?(a=new fh,i.set(n,[a])):r>=s.length?(a=new fh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function dv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new $e};break;case"SpotLight":t={position:new B,direction:new B,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function fv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let pv=0;function mv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function gv(i){const e=new dv,t=fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const r=new B,s=new bt,a=new bt;function o(l){let u=0,d=0,h=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,x=0,f=0,m=0,M=0,A=0,y=0,R=0,E=0,I=0;l.sort(mv);for(let w=0,U=l.length;w<U;w++){const T=l[w],D=T.color,q=T.intensity,J=T.distance;let z=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Ki?z=T.shadow.map.texture:z=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)u+=D.r*q,d+=D.g*q,h+=D.b*q;else if(T.isLightProbe){for(let K=0;K<9;K++)n.probe[K].addScaledVector(T.sh.coefficients[K],q);I++}else if(T.isDirectionalLight){const K=e.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const G=T.shadow,ee=t.get(T);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=T.shadow.matrix,M++}n.directional[p]=K,p++}else if(T.isSpotLight){const K=e.get(T);K.position.setFromMatrixPosition(T.matrixWorld),K.color.copy(D).multiplyScalar(q),K.distance=J,K.coneCos=Math.cos(T.angle),K.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),K.decay=T.decay,n.spot[x]=K;const G=T.shadow;if(T.map&&(n.spotLightMap[R]=T.map,R++,G.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[x]=G.matrix,T.castShadow){const ee=t.get(T);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,n.spotShadow[x]=ee,n.spotShadowMap[x]=z,y++}x++}else if(T.isRectAreaLight){const K=e.get(T);K.color.copy(D).multiplyScalar(q),K.halfWidth.set(T.width*.5,0,0),K.halfHeight.set(0,T.height*.5,0),n.rectArea[f]=K,f++}else if(T.isPointLight){const K=e.get(T);if(K.color.copy(T.color).multiplyScalar(T.intensity),K.distance=T.distance,K.decay=T.decay,T.castShadow){const G=T.shadow,ee=t.get(T);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,ee.shadowCameraNear=G.camera.near,ee.shadowCameraFar=G.camera.far,n.pointShadow[g]=ee,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=T.shadow.matrix,A++}n.point[g]=K,g++}else if(T.isHemisphereLight){const K=e.get(T);K.skyColor.copy(T.color).multiplyScalar(q),K.groundColor.copy(T.groundColor).multiplyScalar(q),n.hemi[m]=K,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const v=n.hash;(v.directionalLength!==p||v.pointLength!==g||v.spotLength!==x||v.rectAreaLength!==f||v.hemiLength!==m||v.numDirectionalShadows!==M||v.numPointShadows!==A||v.numSpotShadows!==y||v.numSpotMaps!==R||v.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=y+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,v.directionalLength=p,v.pointLength=g,v.spotLength=x,v.rectAreaLength=f,v.hemiLength=m,v.numDirectionalShadows=M,v.numPointShadows=A,v.numSpotShadows=y,v.numSpotMaps=R,v.numLightProbes=I,n.version=pv++)}function c(l,u){let d=0,h=0,p=0,g=0,x=0;const f=u.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const A=l[m];if(A.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),d++}else if(A.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(f),p++}else if(A.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(f),a.identity(),s.copy(A.matrixWorld),s.premultiply(f),a.extractRotation(s),y.halfWidth.set(A.width*.5,0,0),y.halfHeight.set(0,A.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(A.isPointLight){const y=n.point[h];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(f),h++}else if(A.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(A.matrixWorld),y.direction.transformDirection(f),x++}}}return{setup:o,setupView:c,state:n}}function ph(i){const e=new gv(i),t=[],n=[],r=[];function s(h){d.camera=h,t.length=0,n.length=0,r.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function c(h){r.push(h)}function l(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:c}}function _v(i){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new ph(i),e.set(r,[o])):s>=a.length?(o=new ph(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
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
}`,bv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],yv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],mh=new bt,es=new B,Vo=new B;function Mv(i,e,t){let n=new Wd;const r=new Je,s=new Je,a=new It,o=new Fm,c=new km,l={},u=t.maxTextureSize,d={[Mi]:cn,[cn]:Mi,[yn]:yn},h=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:xv,fragmentShader:vv}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new xn;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new jt(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let m=this.type;this.render=function(E,I,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===bp&&(Be("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=fa);const w=i.getRenderTarget(),U=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ni),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const q=m!==this.type;q&&I.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(z=>z.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,z=E.length;J<z;J++){const K=E[J],G=K.shadow;if(G===void 0){Be("WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ee=G.getFrameExtents();r.multiply(ee),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,G.mapSize.y=s.y));const te=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=te,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ls){if(K.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Kn(r.x,r.y,{format:Ki,type:ri,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),G.map.texture.name=K.name+".shadowMap",G.map.depthTexture=new Pr(r.x,r.y,Dn),G.map.depthTexture.name=K.name+".shadowMapDepth",G.map.depthTexture.format=si,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mt,G.map.depthTexture.magFilter=Mt}else K.isPointLight?(G.map=new jd(r.x),G.map.depthTexture=new Cm(r.x,Yn)):(G.map=new Kn(r.x,r.y),G.map.depthTexture=new Pr(r.x,r.y,Yn)),G.map.depthTexture.name=K.name+".shadowMap",G.map.depthTexture.format=si,this.type===fa?(G.map.depthTexture.compareFunction=te?Ic:Pc,G.map.depthTexture.minFilter=Zt,G.map.depthTexture.magFilter=Zt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Mt,G.map.depthTexture.magFilter=Mt);G.camera.updateProjectionMatrix()}const fe=G.map.isWebGLCubeRenderTarget?6:1;for(let _e=0;_e<fe;_e++){if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(G.map),i.clear());const Se=G.getViewport(_e);a.set(s.x*Se.x,s.y*Se.y,s.x*Se.z,s.y*Se.w),D.viewport(a)}if(K.isPointLight){const Se=G.camera,je=G.matrix,ht=K.distance||Se.far;ht!==Se.far&&(Se.far=ht,Se.updateProjectionMatrix()),es.setFromMatrixPosition(K.matrixWorld),Se.position.copy(es),Vo.copy(Se.position),Vo.add(bv[_e]),Se.up.copy(yv[_e]),Se.lookAt(Vo),Se.updateMatrixWorld(),je.makeTranslation(-es.x,-es.y,-es.z),mh.multiplyMatrices(Se.projectionMatrix,Se.matrixWorldInverse),G._frustum.setFromProjectionMatrix(mh,Se.coordinateSystem,Se.reversedDepth)}else G.updateMatrices(K);n=G.getFrustum(),y(I,v,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===ls&&M(G,v),G.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(w,U,T)};function M(E,I){const v=e.update(x);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Kn(r.x,r.y,{format:Ki,type:ri})),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,v,h,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,v,p,x,null)}function A(E,I,v,w){let U=null;const T=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)U=T;else if(U=v.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const D=U.uuid,q=I.uuid;let J=l[D];J===void 0&&(J={},l[D]=J);let z=J[q];z===void 0&&(z=U.clone(),J[q]=z,I.addEventListener("dispose",R)),U=z}if(U.visible=I.visible,U.wireframe=I.wireframe,w===ls?U.side=I.shadowSide!==null?I.shadowSide:I.side:U.side=I.shadowSide!==null?I.shadowSide:d[I.side],U.alphaMap=I.alphaMap,U.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,U.map=I.map,U.clipShadows=I.clipShadows,U.clippingPlanes=I.clippingPlanes,U.clipIntersection=I.clipIntersection,U.displacementMap=I.displacementMap,U.displacementScale=I.displacementScale,U.displacementBias=I.displacementBias,U.wireframeLinewidth=I.wireframeLinewidth,U.linewidth=I.linewidth,v.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const D=i.properties.get(U);D.light=v}return U}function y(E,I,v,w,U){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===ls)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);const q=e.update(E),J=E.material;if(Array.isArray(J)){const z=q.groups;for(let K=0,G=z.length;K<G;K++){const ee=z[K],te=J[ee.materialIndex];if(te&&te.visible){const fe=A(E,te,w,U);E.onBeforeShadow(i,E,I,v,q,fe,ee),i.renderBufferDirect(v,null,q,fe,E,ee),E.onAfterShadow(i,E,I,v,q,fe,ee)}}}else if(J.visible){const z=A(E,J,w,U);E.onBeforeShadow(i,E,I,v,q,z,null),i.renderBufferDirect(v,null,q,z,E,null),E.onAfterShadow(i,E,I,v,q,z,null)}}const D=E.children;for(let q=0,J=D.length;q<J;q++)y(D[q],I,v,w,U)}function R(E){E.target.removeEventListener("dispose",R);for(const v in l){const w=l[v],U=E.target.uuid;U in w&&(w[U].dispose(),delete w[U])}}}function Sv(i,e){function t(){let N=!1;const de=new It;let Q=null;const ge=new It(0,0,0,0);return{setMask:function(Me){Q!==Me&&!N&&(i.colorMask(Me,Me,Me,Me),Q=Me)},setLocked:function(Me){N=Me},setClear:function(Me,ie,Le,Re,Ct){Ct===!0&&(Me*=Re,ie*=Re,Le*=Re),de.set(Me,ie,Le,Re),ge.equals(de)===!1&&(i.clearColor(Me,ie,Le,Re),ge.copy(de))},reset:function(){N=!1,Q=null,ge.set(-1,0,0,0)}}}function n(){let N=!1,de=!1,Q=null,ge=null,Me=null;return{setReversed:function(ie){if(de!==ie){const Le=e.get("EXT_clip_control");ie?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),de=ie;const Re=Me;Me=null,this.setClear(Re)}},getReversed:function(){return de},setTest:function(ie){ie?ae(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(ie){Q!==ie&&!N&&(i.depthMask(ie),Q=ie)},setFunc:function(ie){if(de&&(ie=em[ie]),ge!==ie){switch(ie){case Sl:i.depthFunc(i.NEVER);break;case wl:i.depthFunc(i.ALWAYS);break;case El:i.depthFunc(i.LESS);break;case Cr:i.depthFunc(i.LEQUAL);break;case Tl:i.depthFunc(i.EQUAL);break;case Al:i.depthFunc(i.GEQUAL);break;case Rl:i.depthFunc(i.GREATER);break;case Cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=ie}},setLocked:function(ie){N=ie},setClear:function(ie){Me!==ie&&(Me=ie,de&&(ie=1-ie),i.clearDepth(ie))},reset:function(){N=!1,Q=null,ge=null,Me=null,de=!1}}}function r(){let N=!1,de=null,Q=null,ge=null,Me=null,ie=null,Le=null,Re=null,Ct=null;return{setTest:function(_t){N||(_t?ae(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(_t){de!==_t&&!N&&(i.stencilMask(_t),de=_t)},setFunc:function(_t,Un,Fn){(Q!==_t||ge!==Un||Me!==Fn)&&(i.stencilFunc(_t,Un,Fn),Q=_t,ge=Un,Me=Fn)},setOp:function(_t,Un,Fn){(ie!==_t||Le!==Un||Re!==Fn)&&(i.stencilOp(_t,Un,Fn),ie=_t,Le=Un,Re=Fn)},setLocked:function(_t){N=_t},setClear:function(_t){Ct!==_t&&(i.clearStencil(_t),Ct=_t)},reset:function(){N=!1,de=null,Q=null,ge=null,Me=null,ie=null,Le=null,Re=null,Ct=null}}}const s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap;let u={},d={},h={},p=new WeakMap,g=[],x=null,f=!1,m=null,M=null,A=null,y=null,R=null,E=null,I=null,v=new $e(0,0,0),w=0,U=!1,T=null,D=null,q=null,J=null,z=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ee=0;const te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),G=ee>=1):te.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),G=ee>=2);let fe=null,_e={};const Se=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),ht=new It().fromArray(Se),Qe=new It().fromArray(je);function Z(N,de,Q,ge){const Me=new Uint8Array(4),ie=i.createTexture();i.bindTexture(N,ie),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<Q;Le++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(de+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return ie}const ce={};ce[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(Cr),At(!1),Dt(hu),ae(i.CULL_FACE),st(ni);function ae(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Oe(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Fe(N,de){return h[N]!==de?(i.bindFramebuffer(N,de),h[N]=de,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=de),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=de),!0):!1}function Ne(N,de){let Q=g,ge=!1;if(N){Q=p.get(de),Q===void 0&&(Q=[],p.set(de,Q));const Me=N.textures;if(Q.length!==Me.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let ie=0,Le=Me.length;ie<Le;ie++)Q[ie]=i.COLOR_ATTACHMENT0+ie;Q.length=Me.length,ge=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ge=!0);ge&&i.drawBuffers(Q)}function St(N){return x!==N?(i.useProgram(N),x=N,!0):!1}const We={[Oi]:i.FUNC_ADD,[Mp]:i.FUNC_SUBTRACT,[Sp]:i.FUNC_REVERSE_SUBTRACT};We[wp]=i.MIN,We[Ep]=i.MAX;const lt={[Tp]:i.ZERO,[Ap]:i.ONE,[Rp]:i.SRC_COLOR,[yl]:i.SRC_ALPHA,[Np]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[Lp]:i.DST_ALPHA,[Cp]:i.ONE_MINUS_SRC_COLOR,[Ml]:i.ONE_MINUS_SRC_ALPHA,[Dp]:i.ONE_MINUS_DST_COLOR,[Pp]:i.ONE_MINUS_DST_ALPHA,[Up]:i.CONSTANT_COLOR,[Fp]:i.ONE_MINUS_CONSTANT_COLOR,[kp]:i.CONSTANT_ALPHA,[Op]:i.ONE_MINUS_CONSTANT_ALPHA};function st(N,de,Q,ge,Me,ie,Le,Re,Ct,_t){if(N===ni){f===!0&&(Oe(i.BLEND),f=!1);return}if(f===!1&&(ae(i.BLEND),f=!0),N!==yp){if(N!==m||_t!==U){if((M!==Oi||R!==Oi)&&(i.blendEquation(i.FUNC_ADD),M=Oi,R=Oi),_t)switch(N){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",N);break}else switch(N){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case du:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fu:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pu:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",N);break}A=null,y=null,E=null,I=null,v.set(0,0,0),w=0,m=N,U=_t}return}Me=Me||de,ie=ie||Q,Le=Le||ge,(de!==M||Me!==R)&&(i.blendEquationSeparate(We[de],We[Me]),M=de,R=Me),(Q!==A||ge!==y||ie!==E||Le!==I)&&(i.blendFuncSeparate(lt[Q],lt[ge],lt[ie],lt[Le]),A=Q,y=ge,E=ie,I=Le),(Re.equals(v)===!1||Ct!==w)&&(i.blendColor(Re.r,Re.g,Re.b,Ct),v.copy(Re),w=Ct),m=N,U=!1}function et(N,de){N.side===yn?Oe(i.CULL_FACE):ae(i.CULL_FACE);let Q=N.side===cn;de&&(Q=!Q),At(Q),N.blending===Er&&N.transparent===!1?st(ni):st(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const ge=N.stencilWrite;o.setTest(ge),ge&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ft(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(N){T!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),T=N)}function Dt(N){N!==xp?(ae(i.CULL_FACE),N!==D&&(N===hu?i.cullFace(i.BACK):N===vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),D=N}function Et(N){N!==q&&(G&&i.lineWidth(N),q=N)}function Ft(N,de,Q){N?(ae(i.POLYGON_OFFSET_FILL),(J!==de||z!==Q)&&(J=de,z=Q,a.getReversed()&&(de=-de),i.polygonOffset(de,Q))):Oe(i.POLYGON_OFFSET_FILL)}function wt(N){N?ae(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function Rt(N){N===void 0&&(N=i.TEXTURE0+K-1),fe!==N&&(i.activeTexture(N),fe=N)}function C(N,de,Q){Q===void 0&&(fe===null?Q=i.TEXTURE0+K-1:Q=fe);let ge=_e[Q];ge===void 0&&(ge={type:void 0,texture:void 0},_e[Q]=ge),(ge.type!==N||ge.texture!==de)&&(fe!==Q&&(i.activeTexture(Q),fe=Q),i.bindTexture(N,de||ce[N]),ge.type=N,ge.texture=de)}function Ye(){const N=_e[fe];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ge(){try{i.compressedTexImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function S(){try{i.compressedTexImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function _(){try{i.texSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function O(){try{i.texSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function oe(){try{i.texStorage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function he(){try{i.texStorage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function $(){try{i.texImage2D(...arguments)}catch(N){rt("WebGLState:",N)}}function j(){try{i.texImage3D(...arguments)}catch(N){rt("WebGLState:",N)}}function pe(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function Pe(N,de){d[N]!==de&&(i.pixelStorei(N,de),d[N]=de)}function xe(N){ht.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ht.copy(N))}function me(N){Qe.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Qe.copy(N))}function Ue(N,de){let Q=l.get(de);Q===void 0&&(Q=new WeakMap,l.set(de,Q));let ge=Q.get(N);ge===void 0&&(ge=i.getUniformBlockIndex(de,N.name),Q.set(N,ge))}function ke(N,de){const ge=l.get(de).get(N);c.get(de)!==ge&&(i.uniformBlockBinding(de,ge,N.__bindingPointIndex),c.set(de,ge))}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},fe=null,_e={},h={},p=new WeakMap,g=[],x=null,f=!1,m=null,M=null,A=null,y=null,R=null,E=null,I=null,v=new $e(0,0,0),w=0,U=!1,T=null,D=null,q=null,J=null,z=null,ht.set(0,0,i.canvas.width,i.canvas.height),Qe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:Oe,bindFramebuffer:Fe,drawBuffers:Ne,useProgram:St,setBlending:st,setMaterial:et,setFlipSided:At,setCullFace:Dt,setLineWidth:Et,setPolygonOffset:Ft,setScissorTest:wt,activeTexture:Rt,bindTexture:C,unbindTexture:Ye,compressedTexImage2D:Ge,compressedTexImage3D:S,texImage2D:$,texImage3D:j,pixelStorei:Pe,getParameter:pe,updateUBOMapping:Ue,uniformBlockBinding:ke,texStorage2D:oe,texStorage3D:he,texSubImage2D:_,texSubImage3D:O,compressedTexSubImage2D:W,compressedTexSubImage3D:Y,scissor:xe,viewport:me,reset:He}}function wv(i,e,t,n,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap,d=new Set;let h;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(S,_){return g?new OffscreenCanvas(S,_):Aa("canvas")}function f(S,_,O){let W=1;const Y=Ge(S);if((Y.width>O||Y.height>O)&&(W=O/Math.max(Y.width,Y.height)),W<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const oe=Math.floor(W*Y.width),he=Math.floor(W*Y.height);h===void 0&&(h=x(oe,he));const $=_?x(oe,he):h;return $.width=oe,$.height=he,$.getContext("2d").drawImage(S,0,0,oe,he),Be("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+oe+"x"+he+")."),$}else return"data"in S&&Be("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),S;return S}function m(S){return S.generateMipmaps}function M(S){i.generateMipmap(S)}function A(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(S,_,O,W,Y,oe=!1){if(S!==null){if(i[S]!==void 0)return i[S];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let he;W&&(he=e.get("EXT_texture_norm16"),he||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8),O===i.UNSIGNED_SHORT&&he&&($=he.R16_EXT),O===i.SHORT&&he&&($=he.R16_SNORM_EXT)),_===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),_===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8),O===i.UNSIGNED_SHORT&&he&&($=he.RG16_EXT),O===i.SHORT&&he&&($=he.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),_===i.RGB&&(O===i.UNSIGNED_SHORT&&he&&($=he.RGB16_EXT),O===i.SHORT&&he&&($=he.RGB16_SNORM_EXT),O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),_===i.RGBA){const j=oe?Ea:tt.getTransfer(Y);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=j===ct?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT&&he&&($=he.RGBA16_EXT),O===i.SHORT&&he&&($=he.RGBA16_SNORM_EXT),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function R(S,_){let O;return S?_===null||_===Yn||_===gs?O=i.DEPTH24_STENCIL8:_===Dn?O=i.DEPTH32F_STENCIL8:_===ms&&(O=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Yn||_===gs?O=i.DEPTH_COMPONENT24:_===Dn?O=i.DEPTH_COMPONENT32F:_===ms&&(O=i.DEPTH_COMPONENT16),O}function E(S,_){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Mt&&S.minFilter!==Zt?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function I(S){const _=S.target;_.removeEventListener("dispose",I),w(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&d.delete(_)}function v(S){const _=S.target;_.removeEventListener("dispose",v),T(_)}function w(S){const _=n.get(S);if(_.__webglInit===void 0)return;const O=S.source,W=p.get(O);if(W){const Y=W[_.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&U(S),Object.keys(W).length===0&&p.delete(O)}n.remove(S)}function U(S){const _=n.get(S);i.deleteTexture(_.__webglTexture);const O=S.source,W=p.get(O);delete W[_.__cacheKey],a.memory.textures--}function T(S){const _=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let Y=0;Y<_.__webglFramebuffer[W].length;Y++)i.deleteFramebuffer(_.__webglFramebuffer[W][Y]);else i.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)i.deleteFramebuffer(_.__webglFramebuffer[W]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const O=S.textures;for(let W=0,Y=O.length;W<Y;W++){const oe=n.get(O[W]);oe.__webglTexture&&(i.deleteTexture(oe.__webglTexture),a.memory.textures--),n.remove(O[W])}n.remove(S)}let D=0;function q(){D=0}function J(){return D}function z(S){D=S}function K(){const S=D;return S>=r.maxTextures&&Be("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),D+=1,S}function G(S){const _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function ee(S,_){const O=n.get(S);if(S.isVideoTexture&&C(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&O.__version!==S.version){const W=S.image;if(W===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Oe(O,S,_);return}}else S.isExternalTexture&&(O.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+_)}function te(S,_){const O=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version){Oe(O,S,_);return}else S.isExternalTexture&&(O.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+_)}function fe(S,_){const O=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version){Oe(O,S,_);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+_)}function _e(S,_){const O=n.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&O.__version!==S.version){Fe(O,S,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+_)}const Se={[ps]:i.REPEAT,[In]:i.CLAMP_TO_EDGE,[Ll]:i.MIRRORED_REPEAT},je={[Mt]:i.NEAREST,[Gp]:i.NEAREST_MIPMAP_NEAREST,[As]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[uo]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},ht={[Wp]:i.NEVER,[$p]:i.ALWAYS,[Xp]:i.LESS,[Pc]:i.LEQUAL,[Kp]:i.EQUAL,[Ic]:i.GEQUAL,[qp]:i.GREATER,[Yp]:i.NOTEQUAL};function Qe(S,_){if(_.type===Dn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Zt||_.magFilter===uo||_.magFilter===As||_.magFilter===Gi||_.minFilter===Zt||_.minFilter===uo||_.minFilter===As||_.minFilter===Gi)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,Se[_.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Se[_.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Se[_.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,je[_.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,je[_.minFilter]),_.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,ht[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Mt||_.minFilter!==As&&_.minFilter!==Gi||_.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Z(S,_){let O=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",I));const W=_.source;let Y=p.get(W);Y===void 0&&(Y={},p.set(W,Y));const oe=G(_);if(oe!==S.__cacheKey){Y[oe]===void 0&&(Y[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Y[oe].usedTimes++;const he=Y[S.__cacheKey];he!==void 0&&(Y[S.__cacheKey].usedTimes--,he.usedTimes===0&&U(_)),S.__cacheKey=oe,S.__webglTexture=Y[oe].texture}return O}function ce(S,_,O){return Math.floor(Math.floor(S/O)/_)}function ae(S,_,O,W){const oe=S.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,O,W,_.data);else{oe.sort((Pe,xe)=>Pe.start-xe.start);let he=0;for(let Pe=1;Pe<oe.length;Pe++){const xe=oe[he],me=oe[Pe],Ue=xe.start+xe.count,ke=ce(me.start,_.width,4),He=ce(xe.start,_.width,4);me.start<=Ue+1&&ke===He&&ce(me.start+me.count-1,_.width,4)===ke?xe.count=Math.max(xe.count,me.start+me.count-xe.start):(++he,oe[he]=me)}oe.length=he+1;const $=t.getParameter(i.UNPACK_ROW_LENGTH),j=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Pe=0,xe=oe.length;Pe<xe;Pe++){const me=oe[Pe],Ue=Math.floor(me.start/4),ke=Math.ceil(me.count/4),He=Ue%_.width,N=Math.floor(Ue/_.width),de=ke,Q=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,He),t.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,He,N,de,Q,O,W,_.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,j),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function Oe(S,_,O){let W=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=i.TEXTURE_3D);const Y=Z(S,_),oe=_.source;t.bindTexture(W,S.__webglTexture,i.TEXTURE0+O);const he=n.get(oe);if(oe.version!==he.__version||Y===!0){if(t.activeTexture(i.TEXTURE0+O),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const Q=tt.getPrimaries(tt.workingColorSpace),ge=_.colorSpace===xi?null:tt.getPrimaries(_.colorSpace),Me=_.colorSpace===xi||Q===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let j=f(_.image,!1,r.maxTextureSize);j=Ye(_,j);const pe=s.convert(_.format,_.colorSpace),Pe=s.convert(_.type);let xe=y(_.internalFormat,pe,Pe,_.normalized,_.colorSpace,_.isVideoTexture);Qe(W,_);let me;const Ue=_.mipmaps,ke=_.isVideoTexture!==!0,He=he.__version===void 0||Y===!0,N=oe.dataReady,de=E(_,j);if(_.isDepthTexture)xe=R(_.format===Hi,_.type),He&&(ke?t.texStorage2D(i.TEXTURE_2D,1,xe,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,xe,j.width,j.height,0,pe,Pe,null));else if(_.isDataTexture)if(Ue.length>0){ke&&He&&t.texStorage2D(i.TEXTURE_2D,de,xe,Ue[0].width,Ue[0].height);for(let Q=0,ge=Ue.length;Q<ge;Q++)me=Ue[Q],ke?N&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,me.width,me.height,pe,Pe,me.data):t.texImage2D(i.TEXTURE_2D,Q,xe,me.width,me.height,0,pe,Pe,me.data);_.generateMipmaps=!1}else ke?(He&&t.texStorage2D(i.TEXTURE_2D,de,xe,j.width,j.height),N&&ae(_,j,pe,Pe)):t.texImage2D(i.TEXTURE_2D,0,xe,j.width,j.height,0,pe,Pe,j.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ke&&He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,xe,Ue[0].width,Ue[0].height,j.depth);for(let Q=0,ge=Ue.length;Q<ge;Q++)if(me=Ue[Q],_.format!==Nn)if(pe!==null)if(ke){if(N)if(_.layerUpdates.size>0){const Me=Ku(me.width,me.height,_.format,_.type);for(const ie of _.layerUpdates){const Le=me.data.subarray(ie*Me/me.data.BYTES_PER_ELEMENT,(ie+1)*Me/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,ie,me.width,me.height,1,pe,Le)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,me.width,me.height,j.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,xe,me.width,me.height,j.depth,0,me.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,me.width,me.height,j.depth,pe,Pe,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Q,xe,me.width,me.height,j.depth,0,pe,Pe,me.data)}else{ke&&He&&t.texStorage2D(i.TEXTURE_2D,de,xe,Ue[0].width,Ue[0].height);for(let Q=0,ge=Ue.length;Q<ge;Q++)me=Ue[Q],_.format!==Nn?pe!==null?ke?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,Q,xe,me.width,me.height,0,me.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?N&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,me.width,me.height,pe,Pe,me.data):t.texImage2D(i.TEXTURE_2D,Q,xe,me.width,me.height,0,pe,Pe,me.data)}else if(_.isDataArrayTexture)if(ke){if(He&&t.texStorage3D(i.TEXTURE_2D_ARRAY,de,xe,j.width,j.height,j.depth),N)if(_.layerUpdates.size>0){const Q=Ku(j.width,j.height,_.format,_.type);for(const ge of _.layerUpdates){const Me=j.data.subarray(ge*Q/j.data.BYTES_PER_ELEMENT,(ge+1)*Q/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,j.width,j.height,1,pe,Pe,Me)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pe,Pe,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,xe,j.width,j.height,j.depth,0,pe,Pe,j.data);else if(_.isData3DTexture)ke?(He&&t.texStorage3D(i.TEXTURE_3D,de,xe,j.width,j.height,j.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pe,Pe,j.data)):t.texImage3D(i.TEXTURE_3D,0,xe,j.width,j.height,j.depth,0,pe,Pe,j.data);else if(_.isFramebufferTexture){if(He)if(ke)t.texStorage2D(i.TEXTURE_2D,de,xe,j.width,j.height);else{let Q=j.width,ge=j.height;for(let Me=0;Me<de;Me++)t.texImage2D(i.TEXTURE_2D,Me,xe,Q,ge,0,pe,Pe,null),Q>>=1,ge>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const Q=i.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),j.parentNode!==Q){Q.appendChild(j),d.add(_),Q.onpaint=ge=>{const Me=ge.changedElements;for(const ie of d)Me.includes(ie.image)&&(ie.needsUpdate=!0)},Q.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,j);else{const Me=i.RGBA,ie=i.RGBA,Le=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,ie,Le,j)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(ke&&He){const Q=Ge(Ue[0]);t.texStorage2D(i.TEXTURE_2D,de,xe,Q.width,Q.height)}for(let Q=0,ge=Ue.length;Q<ge;Q++)me=Ue[Q],ke?N&&t.texSubImage2D(i.TEXTURE_2D,Q,0,0,pe,Pe,me):t.texImage2D(i.TEXTURE_2D,Q,xe,pe,Pe,me);_.generateMipmaps=!1}else if(ke){if(He){const Q=Ge(j);t.texStorage2D(i.TEXTURE_2D,de,xe,Q.width,Q.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Pe,j)}else t.texImage2D(i.TEXTURE_2D,0,xe,pe,Pe,j);m(_)&&M(W),he.__version=oe.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function Fe(S,_,O){if(_.image.length!==6)return;const W=Z(S,_),Y=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+O);const oe=n.get(Y);if(Y.version!==oe.__version||W===!0){t.activeTexture(i.TEXTURE0+O);const he=tt.getPrimaries(tt.workingColorSpace),$=_.colorSpace===xi?null:tt.getPrimaries(_.colorSpace),j=_.colorSpace===xi||he===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const pe=_.isCompressedTexture||_.image[0].isCompressedTexture,Pe=_.image[0]&&_.image[0].isDataTexture,xe=[];for(let ie=0;ie<6;ie++)!pe&&!Pe?xe[ie]=f(_.image[ie],!0,r.maxCubemapSize):xe[ie]=Pe?_.image[ie].image:_.image[ie],xe[ie]=Ye(_,xe[ie]);const me=xe[0],Ue=s.convert(_.format,_.colorSpace),ke=s.convert(_.type),He=y(_.internalFormat,Ue,ke,_.normalized,_.colorSpace),N=_.isVideoTexture!==!0,de=oe.__version===void 0||W===!0,Q=Y.dataReady;let ge=E(_,me);Qe(i.TEXTURE_CUBE_MAP,_);let Me;if(pe){N&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,He,me.width,me.height);for(let ie=0;ie<6;ie++){Me=xe[ie].mipmaps;for(let Le=0;Le<Me.length;Le++){const Re=Me[Le];_.format!==Nn?Ue!==null?N?Q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,0,0,Re.width,Re.height,Ue,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,He,Re.width,Re.height,0,Re.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,0,0,Re.width,Re.height,Ue,ke,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le,He,Re.width,Re.height,0,Ue,ke,Re.data)}}}else{if(Me=_.mipmaps,N&&de){Me.length>0&&ge++;const ie=Ge(xe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,He,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Pe){N?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,xe[ie].width,xe[ie].height,Ue,ke,xe[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,He,xe[ie].width,xe[ie].height,0,Ue,ke,xe[ie].data);for(let Le=0;Le<Me.length;Le++){const Ct=Me[Le].image[ie].image;N?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,0,0,Ct.width,Ct.height,Ue,ke,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,He,Ct.width,Ct.height,0,Ue,ke,Ct.data)}}else{N?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ue,ke,xe[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,He,Ue,ke,xe[ie]);for(let Le=0;Le<Me.length;Le++){const Re=Me[Le];N?Q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,0,0,Ue,ke,Re.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Le+1,He,Ue,ke,Re.image[ie])}}}m(_)&&M(i.TEXTURE_CUBE_MAP),oe.__version=Y.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function Ne(S,_,O,W,Y,oe){const he=s.convert(O.format,O.colorSpace),$=s.convert(O.type),j=y(O.internalFormat,he,$,O.normalized,O.colorSpace),pe=n.get(_),Pe=n.get(O);if(Pe.__renderTarget=_,!pe.__hasExternalTextures){const xe=Math.max(1,_.width>>oe),me=Math.max(1,_.height>>oe);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,oe,j,xe,me,_.depth,0,he,$,null):t.texImage2D(Y,oe,j,xe,me,0,he,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),Rt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,Y,Pe.__webglTexture,0,wt(_)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,Y,Pe.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(S,_,O){if(i.bindRenderbuffer(i.RENDERBUFFER,S),_.depthBuffer){const W=_.depthTexture,Y=W&&W.isDepthTexture?W.type:null,oe=R(_.stencilBuffer,Y),he=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(_),oe,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(_),oe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,oe,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,S)}else{const W=_.textures;for(let Y=0;Y<W.length;Y++){const oe=W[Y],he=s.convert(oe.format,oe.colorSpace),$=s.convert(oe.type),j=y(oe.internalFormat,he,$,oe.normalized,oe.colorSpace);Rt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt(_),j,_.width,_.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt(_),j,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,j,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function We(S,_,O){const W=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Y=n.get(_.depthTexture);if(Y.__renderTarget=_,(!Y.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),W){if(Y.__webglInit===void 0&&(Y.__webglInit=!0,_.depthTexture.addEventListener("dispose",I)),Y.__webglTexture===void 0){Y.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,_.depthTexture);const pe=s.convert(_.depthTexture.format),Pe=s.convert(_.depthTexture.type);let xe;_.depthTexture.format===si?xe=i.DEPTH_COMPONENT24:_.depthTexture.format===Hi&&(xe=i.DEPTH24_STENCIL8);for(let me=0;me<6;me++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,xe,_.width,_.height,0,pe,Pe,null)}}else ee(_.depthTexture,0);const oe=Y.__webglTexture,he=wt(_),$=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+O:i.TEXTURE_2D,j=_.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===si)Rt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,$,oe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,j,$,oe,0);else if(_.depthTexture.format===Hi)Rt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,$,oe,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,j,$,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(S){const _=n.get(S),O=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){const W=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){const Y=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",Y)};W.addEventListener("dispose",Y),_.__depthDisposeCallback=Y}_.__boundDepthTexture=W}if(S.depthTexture&&!_.__autoAllocateDepthBuffer)if(O)for(let W=0;W<6;W++)We(_.__webglFramebuffer[W],S,W);else{const W=S.texture.mipmaps;W&&W.length>0?We(_.__webglFramebuffer[0],S,0):We(_.__webglFramebuffer,S,0)}else if(O){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=i.createRenderbuffer(),St(_.__webglDepthbuffer[W],S,!1);else{const Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=_.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,oe)}}else{const W=S.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),St(_.__webglDepthbuffer,S,!1);else{const Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,oe)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(S,_,O){const W=n.get(S);_!==void 0&&Ne(W.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&lt(S)}function et(S){const _=S.texture,O=n.get(S),W=n.get(_);S.addEventListener("dispose",v);const Y=S.textures,oe=S.isWebGLCubeRenderTarget===!0,he=Y.length>1;if(he||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=_.version,a.memory.textures++),oe){O.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[$]=[];for(let j=0;j<_.mipmaps.length;j++)O.__webglFramebuffer[$][j]=i.createFramebuffer()}else O.__webglFramebuffer[$]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)O.__webglFramebuffer[$]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(he)for(let $=0,j=Y.length;$<j;$++){const pe=n.get(Y[$]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&Rt(S)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let $=0;$<Y.length;$++){const j=Y[$];O.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[$]);const pe=s.convert(j.format,j.colorSpace),Pe=s.convert(j.type),xe=y(j.internalFormat,pe,Pe,j.normalized,j.colorSpace,S.isXRRenderTarget===!0),me=wt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,xe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,O.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),St(O.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps&&_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)Ne(O.__webglFramebuffer[$][j],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,j);else Ne(O.__webglFramebuffer[$],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);m(_)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let $=0,j=Y.length;$<j;$++){const pe=Y[$],Pe=n.get(pe);let xe=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(xe=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Pe.__webglTexture),Qe(xe,pe),Ne(O.__webglFramebuffer,S,pe,i.COLOR_ATTACHMENT0+$,xe,0),m(pe)&&M(xe)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&($=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,W.__webglTexture),Qe($,_),_.mipmaps&&_.mipmaps.length>0)for(let j=0;j<_.mipmaps.length;j++)Ne(O.__webglFramebuffer[j],S,_,i.COLOR_ATTACHMENT0,$,j);else Ne(O.__webglFramebuffer,S,_,i.COLOR_ATTACHMENT0,$,0);m(_)&&M($),t.unbindTexture()}S.depthBuffer&&lt(S)}function At(S){const _=S.textures;for(let O=0,W=_.length;O<W;O++){const Y=_[O];if(m(Y)){const oe=A(S),he=n.get(Y).__webglTexture;t.bindTexture(oe,he),M(oe),t.unbindTexture()}}}const Dt=[],Et=[];function Ft(S){if(S.samples>0){if(Rt(S)===!1){const _=S.textures,O=S.width,W=S.height;let Y=i.COLOR_BUFFER_BIT;const oe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(S),$=_.length>1;if($)for(let pe=0;pe<_.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);const j=S.texture.mipmaps;j&&j.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let pe=0;pe<_.length;pe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[pe]);const Pe=n.get(_[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,O,W,0,0,O,W,Y,i.NEAREST),c===!0&&(Dt.length=0,Et.length=0,Dt.push(i.COLOR_ATTACHMENT0+pe),S.depthBuffer&&S.resolveDepthBuffer===!1&&(Dt.push(oe),Et.push(oe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let pe=0;pe<_.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,he.__webglColorRenderbuffer[pe]);const Pe=n.get(_[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){const _=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function wt(S){return Math.min(r.maxSamples,S.samples)}function Rt(S){const _=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function C(S){const _=a.render.frame;u.get(S)!==_&&(u.set(S,_),S.update())}function Ye(S,_){const O=S.colorSpace,W=S.format,Y=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||O!==wa&&O!==xi&&(tt.getTransfer(O)===ct?(W!==Nn||Y!==Mn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",O)),_}function Ge(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=K,this.resetTextureUnits=q,this.getTextureUnits=J,this.setTextureUnits=z,this.setTexture2D=ee,this.setTexture2DArray=te,this.setTexture3D=fe,this.setTextureCube=_e,this.rebindTextures=st,this.setupRenderTarget=et,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Rt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Ev(i,e){function t(n,r=xi){let s;const a=tt.getTransfer(r);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ad)return i.BYTE;if(n===Rd)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Pd)return i.ALPHA;if(n===Id)return i.RGB;if(n===Nn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Lc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===_a)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pl||n===Il||n===Dl||n===Nl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Pl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===kl||n===Ol||n===Bl||n===Ma||n===zl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ul||n===Fl)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===kl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return s.COMPRESSED_R11_EAC;if(n===Bl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Ma)return s.COMPRESSED_RG11_EAC;if(n===zl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===Kl||n===ql||n===Yl||n===$l||n===Zl||n===Jl||n===Ql||n===jl||n===ec)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Gl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ql)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===nc||n===ic)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===tc)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ic)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===sc||n===Sa||n===ac)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===rc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Tv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Av=`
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

}`;class Rv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new qd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:Tv,fragmentShader:Av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new Br(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cv extends Zi{constructor(e,t){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",f=new Rv,m={},M=t.getContextAttributes();let A=null,y=null;const R=[],E=[],I=new Je;let v=null;const w=new pn;w.viewport=new It;const U=new pn;U.viewport=new It;const T=[w,U],D=new Bm;let q=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ce=R[Z];return ce===void 0&&(ce=new xo,R[Z]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Z){let ce=R[Z];return ce===void 0&&(ce=new xo,R[Z]=ce),ce.getGripSpace()},this.getHand=function(Z){let ce=R[Z];return ce===void 0&&(ce=new xo,R[Z]=ce),ce.getHandSpace()};function z(Z){const ce=E.indexOf(Z.inputSource);if(ce===-1)return;const ae=R[ce];ae!==void 0&&(ae.update(Z.inputSource,Z.frame,l||a),ae.dispatchEvent({type:Z.type,data:Z.inputSource}))}function K(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",G);for(let Z=0;Z<R.length;Z++){const ce=E[Z];ce!==null&&(E[Z]=null,R[Z].disconnect(ce))}q=null,J=null,f.reset();for(const Z in m)delete m[Z];e.setRenderTarget(A),p=null,h=null,d=null,r=null,y=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(A=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",K),r.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Oe=null,Fe=null;M.depth&&(Fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=M.stencil?Hi:si,Oe=M.stencil?gs:Yn);const Ne={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Ne),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Kn(h.textureWidth,h.textureHeight,{format:Nn,type:Mn,depthTexture:new Pr(h.textureWidth,h.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ae={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Kn(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Qe.setContext(r),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function G(Z){for(let ce=0;ce<Z.removed.length;ce++){const ae=Z.removed[ce],Oe=E.indexOf(ae);Oe>=0&&(E[Oe]=null,R[Oe].disconnect(ae))}for(let ce=0;ce<Z.added.length;ce++){const ae=Z.added[ce];let Oe=E.indexOf(ae);if(Oe===-1){for(let Ne=0;Ne<R.length;Ne++)if(Ne>=E.length){E.push(ae),Oe=Ne;break}else if(E[Ne]===null){E[Ne]=ae,Oe=Ne;break}if(Oe===-1)break}const Fe=R[Oe];Fe&&Fe.connect(ae)}}const ee=new B,te=new B;function fe(Z,ce,ae){ee.setFromMatrixPosition(ce.matrixWorld),te.setFromMatrixPosition(ae.matrixWorld);const Oe=ee.distanceTo(te),Fe=ce.projectionMatrix.elements,Ne=ae.projectionMatrix.elements,St=Fe[14]/(Fe[10]-1),We=Fe[14]/(Fe[10]+1),lt=(Fe[9]+1)/Fe[5],st=(Fe[9]-1)/Fe[5],et=(Fe[8]-1)/Fe[0],At=(Ne[8]+1)/Ne[0],Dt=St*et,Et=St*At,Ft=Oe/(-et+At),wt=Ft*-et;if(ce.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(wt),Z.translateZ(Ft),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Fe[10]===-1)Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const Rt=St+Ft,C=We+Ft,Ye=Dt-wt,Ge=Et+(Oe-wt),S=lt*We/C*Rt,_=st*We/C*Rt;Z.projectionMatrix.makePerspective(Ye,Ge,S,_,Rt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function _e(Z,ce){ce===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ce.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ce=Z.near,ae=Z.far;f.texture!==null&&(f.depthNear>0&&(ce=f.depthNear),f.depthFar>0&&(ae=f.depthFar)),D.near=U.near=w.near=ce,D.far=U.far=w.far=ae,(q!==D.near||J!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),q=D.near,J=D.far),D.layers.mask=Z.layers.mask|6,w.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;const Oe=Z.parent,Fe=D.cameras;_e(D,Oe);for(let Ne=0;Ne<Fe.length;Ne++)_e(Fe[Ne],Oe);Fe.length===2?fe(D,w,U):D.projectionMatrix.copy(w.projectionMatrix),Se(Z,D,Oe)};function Se(Z,ce,ae){ae===null?Z.matrix.copy(ce.matrixWorld):(Z.matrix.copy(ae.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ce.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ce.projectionMatrix),Z.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=lc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(Z){c=Z,h!==null&&(h.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(Z){return m[Z]};let je=null;function ht(Z,ce){if(u=ce.getViewerPose(l||a),g=ce,u!==null){const ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Oe=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,Oe=!0);for(let We=0;We<ae.length;We++){const lt=ae[We];let st=null;if(p!==null)st=p.getViewport(lt);else{const At=d.getViewSubImage(h,lt);st=At.viewport,We===0&&(e.setRenderTargetTextures(y,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(y))}let et=T[We];et===void 0&&(et=new pn,et.layers.enable(We),et.viewport=new It,T[We]=et),et.matrix.fromArray(lt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(lt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(st.x,st.y,st.width,st.height),We===0&&(D.matrix.copy(et.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Oe===!0&&D.cameras.push(et)}const Fe=r.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=n.getBinding();const We=d.getDepthInformation(ae[0]);We&&We.isValid&&We.texture&&f.init(We,r.renderState)}if(Fe&&Fe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let We=0;We<ae.length;We++){const lt=ae[We].camera;if(lt){let st=m[lt];st||(st=new qd,m[lt]=st);const et=d.getCameraImage(lt);st.sourceTexture=et}}}}for(let ae=0;ae<R.length;ae++){const Oe=E[ae],Fe=R[ae];Oe!==null&&Fe!==void 0&&Fe.update(Oe,ce,l||a)}je&&je(Z,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}const Qe=new Jd;Qe.setAnimationLoop(ht),this.setAnimationLoop=function(Z){je=Z},this.dispose=function(){}}}const Lv=new bt,sf=new ze;sf.set(-1,0,0,0,1,0,0,0,1);function Pv(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Yd(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function r(f,m,M,A,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(f,m):m.isMeshLambertMaterial?(s(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(f,m),d(f,m)):m.isMeshPhongMaterial?(s(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(f,m),h(f,m),m.isMeshPhysicalMaterial&&p(f,m,y)):m.isMeshMatcapMaterial?(s(f,m),g(f,m)):m.isMeshDepthMaterial?s(f,m):m.isMeshDistanceMaterial?(s(f,m),x(f,m)):m.isMeshNormalMaterial?s(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,M,A):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===cn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===cn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const M=e.get(m),A=M.envMap,y=M.envMapRotation;A&&(f.envMap.value=A,f.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(sf),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,M,A){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=A*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,M){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===cn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function x(f,m){const M=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Iv(i,e,t,n){let r={},s={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,R){const E=R.program;n.uniformBlockBinding(y,E)}function l(y,R){let E=r[y.id];E===void 0&&(f(y),E=u(y),r[y.id]=E,y.addEventListener("dispose",M));const I=R.program;n.updateUBOMapping(y,I);const v=e.render.frame;s[y.id]!==v&&(h(y),s[y.id]=v)}function u(y){const R=d();y.__bindingPointIndex=R;const E=i.createBuffer(),I=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,I,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,E),E}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const R=r[y.id],E=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let v=0,w=E.length;v<w;v++){const U=E[v];if(Array.isArray(U))for(let T=0,D=U.length;T<D;T++)p(U[T],v,T,I);else p(U,v,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,R,E,I){if(x(y,R,E,I)===!0){const v=y.__offset,w=y.value;if(Array.isArray(w)){let U=0;for(let T=0;T<w.length;T++){const D=w[T],q=m(D);g(D,y.__data,U),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(w,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function g(y,R,E){typeof y=="number"||typeof y=="boolean"?R[0]=y:y.isMatrix3?(R[0]=y.elements[0],R[1]=y.elements[1],R[2]=y.elements[2],R[3]=0,R[4]=y.elements[3],R[5]=y.elements[4],R[6]=y.elements[5],R[7]=0,R[8]=y.elements[6],R[9]=y.elements[7],R[10]=y.elements[8],R[11]=0):ArrayBuffer.isView(y)?R.set(new y.constructor(y.buffer,y.byteOffset,R.length)):y.toArray(R,E)}function x(y,R,E,I){const v=y.value,w=R+"_"+E;if(I[w]===void 0)return typeof v=="number"||typeof v=="boolean"?I[w]=v:ArrayBuffer.isView(v)?I[w]=v.slice():I[w]=v.clone(),!0;{const U=I[w];if(typeof v=="number"||typeof v=="boolean"){if(U!==v)return I[w]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(U.equals(v)===!1)return U.copy(v),!0}}return!1}function f(y){const R=y.uniforms;let E=0;const I=16;for(let w=0,U=R.length;w<U;w++){const T=Array.isArray(R[w])?R[w]:[R[w]];for(let D=0,q=T.length;D<q;D++){const J=T[D],z=Array.isArray(J.value)?J.value:[J.value];for(let K=0,G=z.length;K<G;K++){const ee=z[K],te=m(ee),fe=E%I,_e=fe%te.boundary,Se=fe+_e;E+=_e,Se!==0&&I-Se<te.storage&&(E+=I-Se),J.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=E,E+=te.storage}}}const v=E%I;return v>0&&(E+=I-v),y.__size=E,y.__cache={},this}function m(y){const R={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(R.boundary=4,R.storage=4):y.isVector2?(R.boundary=8,R.storage=8):y.isVector3||y.isColor?(R.boundary=16,R.storage=12):y.isVector4?(R.boundary=16,R.storage=16):y.isMatrix3?(R.boundary=48,R.storage=48):y.isMatrix4?(R.boundary=64,R.storage=64):y.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(R.boundary=16,R.storage=y.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",y),R}function M(y){const R=y.target;R.removeEventListener("dispose",M);const E=a.indexOf(R.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function A(){for(const y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:c,update:l,dispose:A}}const Dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bn=null;function Nv(){return Bn===null&&(Bn=new Vd(Dv,16,16,Ki,ri),Bn.name="DFG_LUT",Bn.minFilter=Zt,Bn.magFilter=Zt,Bn.wrapS=In,Bn.wrapT=In,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}class Uv{constructor(e={}){const{canvas:t=Qp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Mn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const x=p,f=new Set([Lc,Cc,Rc]),m=new Set([Mn,Yn,ms,gs,Ec,Tc]),M=new Uint32Array(4),A=new Int32Array(4),y=new B;let R=null,E=null;const I=[],v=[];let w=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let T=!1,D=null,q=null,J=null,z=null;this._outputColorSpace=rn;let K=0,G=0,ee=null,te=-1,fe=null;const _e=new It,Se=new It;let je=null;const ht=new $e(0);let Qe=0,Z=t.width,ce=t.height,ae=1,Oe=null,Fe=null;const Ne=new It(0,0,Z,ce),St=new It(0,0,Z,ce);let We=!1;const lt=new Wd;let st=!1,et=!1;const At=new bt,Dt=new B,Et=new It,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function Rt(){return ee===null?ae:1}let C=n;function Ye(b,F){return t.getContext(b,F)}try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sc}`),t.addEventListener("webglcontextlost",Ct,!1),t.addEventListener("webglcontextrestored",_t,!1),t.addEventListener("webglcontextcreationerror",Un,!1),C===null){const F="webgl2";if(C=Ye(F,b),C===null)throw Ye(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(b){throw rt("WebGLRenderer: "+b.message),b}let Ge,S,_,O,W,Y,oe,he,$,j,pe,Pe,xe,me,Ue,ke,He,N,de,Q,ge,Me,ie;function Le(){Ge=new N_(C),Ge.init(),ge=new Ev(C,Ge),S=new T_(C,Ge,e,ge),_=new Sv(C,Ge),S.reversedDepthBuffer&&h&&_.buffers.depth.setReversed(!0),q=C.createFramebuffer(),J=C.createFramebuffer(),z=C.createFramebuffer(),O=new k_(C),W=new cv,Y=new wv(C,Ge,_,W,S,ge,O),oe=new D_(U),he=new Gm(C),Me=new w_(C,he),$=new U_(C,he,O,Me),j=new B_(C,$,he,Me,O),N=new O_(C,S,Y),Ue=new A_(W),pe=new lv(U,oe,Ge,S,Me,Ue),Pe=new Pv(U,W),xe=new hv,me=new _v(Ge),He=new S_(U,oe,_,j,g,c),ke=new Mv(U,j,S),ie=new Iv(C,O,S,_),de=new E_(C,Ge,O),Q=new F_(C,Ge,O),O.programs=pe.programs,U.capabilities=S,U.extensions=Ge,U.properties=W,U.renderLists=xe,U.shadowMap=ke,U.state=_,U.info=O}Le(),x!==Mn&&(w=new G_(x,t.width,t.height,o,r,s));const Re=new Cv(U,C);this.xr=Re,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const b=Ge.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ge.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(b){b!==void 0&&(ae=b,this.setSize(Z,ce,!1))},this.getSize=function(b){return b.set(Z,ce)},this.setSize=function(b,F,X=!0){if(Re.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=b,ce=F,t.width=Math.floor(b*ae),t.height=Math.floor(F*ae),X===!0&&(t.style.width=b+"px",t.style.height=F+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(Z*ae,ce*ae).floor()},this.setDrawingBufferSize=function(b,F,X){Z=b,ce=F,ae=X,t.width=Math.floor(b*X),t.height=Math.floor(F*X),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(x===Mn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(_e)},this.getViewport=function(b){return b.copy(Ne)},this.setViewport=function(b,F,X,H){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,F,X,H),_.viewport(_e.copy(Ne).multiplyScalar(ae).round())},this.getScissor=function(b){return b.copy(St)},this.setScissor=function(b,F,X,H){b.isVector4?St.set(b.x,b.y,b.z,b.w):St.set(b,F,X,H),_.scissor(Se.copy(St).multiplyScalar(ae).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(b){_.setScissorTest(We=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){Fe=b},this.getClearColor=function(b){return b.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,X=!0){let H=0;if(b){let V=!1;if(ee!==null){const ye=ee.texture.format;V=f.has(ye)}if(V){const ye=ee.texture.type,Te=m.has(ye),be=He.getClearColor(),Ce=He.getClearAlpha(),Ie=be.r,Ve=be.g,qe=be.b;Te?(M[0]=Ie,M[1]=Ve,M[2]=qe,M[3]=Ce,C.clearBufferuiv(C.COLOR,0,M)):(A[0]=Ie,A[1]=Ve,A[2]=qe,A[3]=Ce,C.clearBufferiv(C.COLOR,0,A))}else H|=C.COLOR_BUFFER_BIT}F&&(H|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&C.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ct,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Un,!1),He.dispose(),xe.dispose(),me.dispose(),W.dispose(),oe.dispose(),j.dispose(),Me.dispose(),ie.dispose(),pe.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",iu),Re.removeEventListener("sessionend",ru),Ai.stop()};function Ct(b){b.preventDefault(),Ra("WebGLRenderer: Context Lost."),T=!0}function _t(){Ra("WebGLRenderer: Context Restored."),T=!1;const b=O.autoReset,F=ke.enabled,X=ke.autoUpdate,H=ke.needsUpdate,V=ke.type;Le(),O.autoReset=b,ke.enabled=F,ke.autoUpdate=X,ke.needsUpdate=H,ke.type=V}function Un(b){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Fn(b){const F=b.target;F.removeEventListener("dispose",Fn),cp(F)}function cp(b){up(b),W.remove(b)}function up(b){const F=W.get(b).programs;F!==void 0&&(F.forEach(function(X){pe.releaseProgram(X)}),b.isShaderMaterial&&pe.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,X,H,V,ye){F===null&&(F=Ft);const Te=V.isMesh&&V.matrixWorld.determinantAffine()<0,be=fp(b,F,X,H,V);_.setMaterial(H,Te);let Ce=X.index,Ie=1;if(H.wireframe===!0){if(Ce=$.getWireframeAttribute(X),Ce===void 0)return;Ie=2}const Ve=X.drawRange,qe=X.attributes.position;let De=Ve.start*Ie,dt=(Ve.start+Ve.count)*Ie;ye!==null&&(De=Math.max(De,ye.start*Ie),dt=Math.min(dt,(ye.start+ye.count)*Ie)),Ce!==null?(De=Math.max(De,0),dt=Math.min(dt,Ce.count)):qe!=null&&(De=Math.max(De,0),dt=Math.min(dt,qe.count));const Nt=dt-De;if(Nt<0||Nt===1/0)return;Me.setup(V,H,be,X,Ce);let Lt,pt=de;if(Ce!==null&&(Lt=he.get(Ce),pt=Q,pt.setIndex(Lt)),V.isMesh)H.wireframe===!0?(_.setLineWidth(H.wireframeLinewidth*Rt()),pt.setMode(C.LINES)):pt.setMode(C.TRIANGLES);else if(V.isLine){let qt=H.linewidth;qt===void 0&&(qt=1),_.setLineWidth(qt*Rt()),V.isLineSegments?pt.setMode(C.LINES):V.isLineLoop?pt.setMode(C.LINE_LOOP):pt.setMode(C.LINE_STRIP)}else V.isPoints?pt.setMode(C.POINTS):V.isSprite&&pt.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))pt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const qt=V._multiDrawStarts,Ee=V._multiDrawCounts,hn=V._multiDrawCount,at=Ce?he.get(Ce).bytesPerElement:1,vn=W.get(H).currentProgram.getUniforms();for(let kn=0;kn<hn;kn++)vn.setValue(C,"_gl_DrawID",kn),pt.render(qt[kn]/at,Ee[kn])}else if(V.isInstancedMesh)pt.renderInstances(De,Nt,V.count);else if(X.isInstancedBufferGeometry){const qt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ee=Math.min(X.instanceCount,qt);pt.renderInstances(De,Nt,Ee)}else pt.render(De,Nt)};function nu(b,F,X){b.transparent===!0&&b.side===yn&&b.forceSinglePass===!1?(b.side=cn,b.needsUpdate=!0,Ts(b,F,X),b.side=Mi,b.needsUpdate=!0,Ts(b,F,X),b.side=yn):Ts(b,F,X)}this.compile=function(b,F,X=null){X===null&&(X=b),E=me.get(X),E.init(F),v.push(E),X.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),b!==X&&b.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights();const H=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ye=V.material;if(ye)if(Array.isArray(ye))for(let Te=0;Te<ye.length;Te++){const be=ye[Te];nu(be,X,V),H.add(be)}else nu(ye,X,V),H.add(ye)}),E=v.pop(),H},this.compileAsync=function(b,F,X=null){const H=this.compile(b,F,X);return new Promise(V=>{function ye(){if(H.forEach(function(Te){W.get(Te).currentProgram.isReady()&&H.delete(Te)}),H.size===0){V(b);return}setTimeout(ye,10)}Ge.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ao=null;function hp(b){ao&&ao(b)}function iu(){Ai.stop()}function ru(){Ai.start()}const Ai=new Jd;Ai.setAnimationLoop(hp),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(b){ao=b,Re.setAnimationLoop(b),b===null?Ai.stop():Ai.start()},Re.addEventListener("sessionstart",iu),Re.addEventListener("sessionend",ru),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;D!==null&&D.renderStart(b,F);const X=Re.enabled===!0&&Re.isPresenting===!0,H=w!==null&&(ee===null||X)&&w.begin(U,ee);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(F),F=Re.getCamera()),b.isScene===!0&&b.onBeforeRender(U,b,F,ee),E=me.get(b,v.length),E.init(F),E.state.textureUnits=Y.getTextureUnits(),v.push(E),At.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),lt.setFromProjectionMatrix(At,Wn,F.reversedDepth),et=this.localClippingEnabled,st=Ue.init(this.clippingPlanes,et),R=xe.get(b,I.length),R.init(),I.push(R),Re.enabled===!0&&Re.isPresenting===!0){const Te=U.xr.getDepthSensingMesh();Te!==null&&oo(Te,F,-1/0,U.sortObjects)}oo(b,F,0,U.sortObjects),R.finish(),U.sortObjects===!0&&R.sort(Oe,Fe,F.reversedDepth),wt=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,wt&&He.addToRenderList(R,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),st===!0&&Ue.beginShadows();const V=E.state.shadowsArray;if(ke.render(V,b,F),st===!0&&Ue.endShadows(),(H&&w.hasRenderPass())===!1){const Te=R.opaque,be=R.transmissive;if(E.setupLights(),F.isArrayCamera){const Ce=F.cameras;if(be.length>0)for(let Ie=0,Ve=Ce.length;Ie<Ve;Ie++){const qe=Ce[Ie];au(Te,be,b,qe)}wt&&He.render(b);for(let Ie=0,Ve=Ce.length;Ie<Ve;Ie++){const qe=Ce[Ie];su(R,b,qe,qe.viewport)}}else be.length>0&&au(Te,be,b,F),wt&&He.render(b),su(R,b,F)}ee!==null&&G===0&&(Y.updateMultisampleRenderTarget(ee),Y.updateRenderTargetMipmap(ee)),H&&w.end(U),b.isScene===!0&&b.onAfterRender(U,b,F),Me.resetDefaultState(),te=-1,fe=null,v.pop(),v.length>0?(E=v[v.length-1],Y.setTextureUnits(E.state.textureUnits),st===!0&&Ue.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,I.pop(),I.length>0?R=I[I.length-1]:R=null,D!==null&&D.renderEnd()};function oo(b,F,X,H){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLightProbeGrid)E.pushLightProbeGrid(b);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||lt.intersectsSprite(b)){H&&Et.setFromMatrixPosition(b.matrixWorld).applyMatrix4(At);const Te=j.update(b),be=b.material;be.visible&&R.push(b,Te,be,X,Et.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||lt.intersectsObject(b))){const Te=j.update(b),be=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Et.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Et.copy(Te.boundingSphere.center)),Et.applyMatrix4(b.matrixWorld).applyMatrix4(At)),Array.isArray(be)){const Ce=Te.groups;for(let Ie=0,Ve=Ce.length;Ie<Ve;Ie++){const qe=Ce[Ie],De=be[qe.materialIndex];De&&De.visible&&R.push(b,Te,De,X,Et.z,qe)}}else be.visible&&R.push(b,Te,be,X,Et.z,null)}}const ye=b.children;for(let Te=0,be=ye.length;Te<be;Te++)oo(ye[Te],F,X,H)}function su(b,F,X,H){const{opaque:V,transmissive:ye,transparent:Te}=b;E.setupLightsView(X),st===!0&&Ue.setGlobalState(U.clippingPlanes,X),H&&_.viewport(_e.copy(H)),V.length>0&&Es(V,F,X),ye.length>0&&Es(ye,F,X),Te.length>0&&Es(Te,F,X),_.buffers.depth.setTest(!0),_.buffers.depth.setMask(!0),_.buffers.color.setMask(!0),_.setPolygonOffset(!1)}function au(b,F,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){const De=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new Kn(1,1,{generateMipmaps:!0,type:De?ri:Mn,minFilter:Gi,samples:Math.max(4,S.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const ye=E.state.transmissionRenderTarget[H.id],Te=H.viewport||_e;ye.setSize(Te.z*U.transmissionResolutionScale,Te.w*U.transmissionResolutionScale);const be=U.getRenderTarget(),Ce=U.getActiveCubeFace(),Ie=U.getActiveMipmapLevel();U.setRenderTarget(ye),U.getClearColor(ht),Qe=U.getClearAlpha(),Qe<1&&U.setClearColor(16777215,.5),U.clear(),wt&&He.render(X);const Ve=U.toneMapping;U.toneMapping=Xn;const qe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),st===!0&&Ue.setGlobalState(U.clippingPlanes,H),Es(b,X,H),Y.updateMultisampleRenderTarget(ye),Y.updateRenderTargetMipmap(ye),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let dt=0,Nt=F.length;dt<Nt;dt++){const Lt=F[dt],{object:pt,geometry:qt,material:Ee,group:hn}=Lt;if(Ee.side===yn&&pt.layers.test(H.layers)){const at=Ee.side;Ee.side=cn,Ee.needsUpdate=!0,ou(pt,X,H,qt,Ee,hn),Ee.side=at,Ee.needsUpdate=!0,De=!0}}De===!0&&(Y.updateMultisampleRenderTarget(ye),Y.updateRenderTargetMipmap(ye))}U.setRenderTarget(be,Ce,Ie),U.setClearColor(ht,Qe),qe!==void 0&&(H.viewport=qe),U.toneMapping=Ve}function Es(b,F,X){const H=F.isScene===!0?F.overrideMaterial:null;for(let V=0,ye=b.length;V<ye;V++){const Te=b[V],{object:be,geometry:Ce,group:Ie}=Te;let Ve=Te.material;Ve.allowOverride===!0&&H!==null&&(Ve=H),be.layers.test(X.layers)&&ou(be,F,X,Ce,Ve,Ie)}}function ou(b,F,X,H,V,ye){b.onBeforeRender(U,F,X,H,V,ye),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(U,F,X,H,b,ye),V.transparent===!0&&V.side===yn&&V.forceSinglePass===!1?(V.side=cn,V.needsUpdate=!0,U.renderBufferDirect(X,F,H,V,b,ye),V.side=Mi,V.needsUpdate=!0,U.renderBufferDirect(X,F,H,V,b,ye),V.side=yn):U.renderBufferDirect(X,F,H,V,b,ye),b.onAfterRender(U,F,X,H,V,ye)}function Ts(b,F,X){F.isScene!==!0&&(F=Ft);const H=W.get(b),V=E.state.lights,ye=E.state.shadowsArray,Te=V.state.version,be=pe.getParameters(b,V.state,ye,F,X,E.state.lightProbeGridArray),Ce=pe.getProgramCacheKey(be);let Ie=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;const Ve=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=oe.get(b.envMap||H.environment,Ve),H.envMapRotation=H.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ie===void 0&&(b.addEventListener("dispose",Fn),Ie=new Map,H.programs=Ie);let qe=Ie.get(Ce);if(qe!==void 0){if(H.currentProgram===qe&&H.lightsStateVersion===Te)return cu(b,be),qe}else be.uniforms=pe.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,X,be),b.onBeforeCompile(be,U),qe=pe.acquireProgram(be,Ce),Ie.set(Ce,qe),H.uniforms=be.uniforms;const De=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(De.clippingPlanes=Ue.uniform),cu(b,be),H.needsLights=mp(b),H.lightsStateVersion=Te,H.needsLights&&(De.ambientLightColor.value=V.state.ambient,De.lightProbe.value=V.state.probe,De.directionalLights.value=V.state.directional,De.directionalLightShadows.value=V.state.directionalShadow,De.spotLights.value=V.state.spot,De.spotLightShadows.value=V.state.spotShadow,De.rectAreaLights.value=V.state.rectArea,De.ltc_1.value=V.state.rectAreaLTC1,De.ltc_2.value=V.state.rectAreaLTC2,De.pointLights.value=V.state.point,De.pointLightShadows.value=V.state.pointShadow,De.hemisphereLights.value=V.state.hemi,De.directionalShadowMatrix.value=V.state.directionalShadowMatrix,De.spotLightMatrix.value=V.state.spotLightMatrix,De.spotLightMap.value=V.state.spotLightMap,De.pointShadowMatrix.value=V.state.pointShadowMatrix),H.lightProbeGrid=E.state.lightProbeGridArray.length>0,H.currentProgram=qe,H.uniformsList=null,qe}function lu(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=va.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function cu(b,F){const X=W.get(b);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function dp(b,F){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;y.setFromMatrixPosition(F.matrixWorld);for(let X=0,H=b.length;X<H;X++){const V=b[X];if(V.texture!==null&&V.boundingBox.containsPoint(y))return V}return null}function fp(b,F,X,H,V){F.isScene!==!0&&(F=Ft),Y.resetTextureUnits();const ye=F.fog,Te=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,be=ee===null?U.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:tt.workingColorSpace,Ce=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ie=oe.get(H.envMap||Te,Ce),Ve=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qe=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),De=!!X.morphAttributes.position,dt=!!X.morphAttributes.normal,Nt=!!X.morphAttributes.color;let Lt=Xn;H.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Lt=U.toneMapping);const pt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,qt=pt!==void 0?pt.length:0,Ee=W.get(H),hn=E.state.lights;if(st===!0&&(et===!0||b!==fe)){const xt=b===fe&&H.id===te;Ue.setState(H,b,xt)}let at=!1;H.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==hn.state.version||Ee.outputColorSpace!==be||V.isBatchedMesh&&Ee.batching===!1||!V.isBatchedMesh&&Ee.batching===!0||V.isBatchedMesh&&Ee.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ee.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ee.instancing===!1||!V.isInstancedMesh&&Ee.instancing===!0||V.isSkinnedMesh&&Ee.skinning===!1||!V.isSkinnedMesh&&Ee.skinning===!0||V.isInstancedMesh&&Ee.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ee.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ee.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ee.instancingMorph===!1&&V.morphTexture!==null||Ee.envMap!==Ie||H.fog===!0&&Ee.fog!==ye||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Ue.numPlanes||Ee.numIntersection!==Ue.numIntersection)||Ee.vertexAlphas!==Ve||Ee.vertexTangents!==qe||Ee.morphTargets!==De||Ee.morphNormals!==dt||Ee.morphColors!==Nt||Ee.toneMapping!==Lt||Ee.morphTargetsCount!==qt||!!Ee.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(at=!0):(at=!0,Ee.__version=H.version);let vn=Ee.currentProgram;at===!0&&(vn=Ts(H,F,V),D&&H.isNodeMaterial&&D.onUpdateProgram(H,vn,Ee));let kn=!1,oi=!1,ji=!1;const mt=vn.getUniforms(),Ut=Ee.uniforms;if(_.useProgram(vn.program)&&(kn=!0,oi=!0,ji=!0),H.id!==te&&(te=H.id,oi=!0),Ee.needsLights){const xt=dp(E.state.lightProbeGridArray,V);Ee.lightProbeGrid!==xt&&(Ee.lightProbeGrid=xt,oi=!0)}if(kn||fe!==b){_.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),mt.setValue(C,"projectionMatrix",b.projectionMatrix),mt.setValue(C,"viewMatrix",b.matrixWorldInverse);const ci=mt.map.cameraPosition;ci!==void 0&&ci.setValue(C,Dt.setFromMatrixPosition(b.matrixWorld)),S.logarithmicDepthBuffer&&mt.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&mt.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),fe!==b&&(fe=b,oi=!0,ji=!0)}if(Ee.needsLights&&(hn.state.directionalShadowMap.length>0&&mt.setValue(C,"directionalShadowMap",hn.state.directionalShadowMap,Y),hn.state.spotShadowMap.length>0&&mt.setValue(C,"spotShadowMap",hn.state.spotShadowMap,Y),hn.state.pointShadowMap.length>0&&mt.setValue(C,"pointShadowMap",hn.state.pointShadowMap,Y)),V.isSkinnedMesh){mt.setOptional(C,V,"bindMatrix"),mt.setOptional(C,V,"bindMatrixInverse");const xt=V.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),mt.setValue(C,"boneTexture",xt.boneTexture,Y))}V.isBatchedMesh&&(mt.setOptional(C,V,"batchingTexture"),mt.setValue(C,"batchingTexture",V._matricesTexture,Y),mt.setOptional(C,V,"batchingIdTexture"),mt.setValue(C,"batchingIdTexture",V._indirectTexture,Y),mt.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&mt.setValue(C,"batchingColorTexture",V._colorsTexture,Y));const li=X.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&N.update(V,X,vn),(oi||Ee.receiveShadow!==V.receiveShadow)&&(Ee.receiveShadow=V.receiveShadow,mt.setValue(C,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Ut.envMapIntensity.value=F.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=Nv()),oi){if(mt.setValue(C,"toneMappingExposure",U.toneMappingExposure),Ee.needsLights&&pp(Ut,ji),ye&&H.fog===!0&&Pe.refreshFogUniforms(Ut,ye),Pe.refreshMaterialUniforms(Ut,H,ae,ce,E.state.transmissionRenderTarget[b.id]),Ee.needsLights&&Ee.lightProbeGrid){const xt=Ee.lightProbeGrid;Ut.probesSH.value=xt.texture,Ut.probesMin.value.copy(xt.boundingBox.min),Ut.probesMax.value.copy(xt.boundingBox.max),Ut.probesResolution.value.copy(xt.resolution)}va.upload(C,lu(Ee),Ut,Y)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(va.upload(C,lu(Ee),Ut,Y),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&mt.setValue(C,"center",V.center),mt.setValue(C,"modelViewMatrix",V.modelViewMatrix),mt.setValue(C,"normalMatrix",V.normalMatrix),mt.setValue(C,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const xt=H.uniformsGroups;for(let ci=0,er=xt.length;ci<er;ci++){const uu=xt[ci];ie.update(uu,vn),ie.bind(uu,vn)}}return vn}function pp(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function mp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(b,F,X){const H=W.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),W.get(b.texture).__webglTexture=F,W.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const X=W.get(b);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,X=0){ee=b,K=F,G=X;let H=null,V=!1,ye=!1;if(b){const be=W.get(b);if(be.__useDefaultFramebuffer!==void 0){_.bindFramebuffer(C.FRAMEBUFFER,be.__webglFramebuffer),_e.copy(b.viewport),Se.copy(b.scissor),je=b.scissorTest,_.viewport(_e),_.scissor(Se),_.setScissorTest(je),te=-1;return}else if(be.__webglFramebuffer===void 0)Y.setupRenderTarget(b);else if(be.__hasExternalTextures)Y.rebindTextures(b,W.get(b.texture).__webglTexture,W.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ve=b.depthTexture;if(be.__boundDepthTexture!==Ve){if(Ve!==null&&W.has(Ve)&&(b.width!==Ve.image.width||b.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(b)}}const Ce=b.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ye=!0);const Ie=W.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ie[F])?H=Ie[F][X]:H=Ie[F],V=!0):b.samples>0&&Y.useMultisampledRTT(b)===!1?H=W.get(b).__webglMultisampledFramebuffer:Array.isArray(Ie)?H=Ie[X]:H=Ie,_e.copy(b.viewport),Se.copy(b.scissor),je=b.scissorTest}else _e.copy(Ne).multiplyScalar(ae).floor(),Se.copy(St).multiplyScalar(ae).floor(),je=We;if(X!==0&&(H=q),_.bindFramebuffer(C.FRAMEBUFFER,H)&&_.drawBuffers(b,H),_.viewport(_e),_.scissor(Se),_.setScissorTest(je),V){const be=W.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,X)}else if(ye){const be=F;for(let Ce=0;Ce<b.textures.length;Ce++){const Ie=W.get(b.textures[Ce]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ce,Ie.__webglTexture,X,be)}}else if(b!==null&&X!==0){const be=W.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,be.__webglTexture,X)}te=-1},this.readRenderTargetPixels=function(b,F,X,H,V,ye,Te,be=0){if(!(b&&b.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=W.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce){_.bindFramebuffer(C.FRAMEBUFFER,Ce);try{const Ie=b.textures[be],Ve=Ie.format,qe=Ie.type;if(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+be),!S.textureFormatReadable(Ve)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!S.textureTypeReadable(qe)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-H&&X>=0&&X<=b.height-V&&C.readPixels(F,X,H,V,ge.convert(Ve),ge.convert(qe),ye)}finally{const Ie=ee!==null?W.get(ee).__webglFramebuffer:null;_.bindFramebuffer(C.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(b,F,X,H,V,ye,Te,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=W.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce)if(F>=0&&F<=b.width-H&&X>=0&&X<=b.height-V){_.bindFramebuffer(C.FRAMEBUFFER,Ce);const Ie=b.textures[be],Ve=Ie.format,qe=Ie.type;if(b.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+be),!S.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!S.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const De=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,De),C.bufferData(C.PIXEL_PACK_BUFFER,ye.byteLength,C.STREAM_READ),C.readPixels(F,X,H,V,ge.convert(Ve),ge.convert(qe),0);const dt=ee!==null?W.get(ee).__webglFramebuffer:null;_.bindFramebuffer(C.FRAMEBUFFER,dt);const Nt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await jp(C,Nt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,De),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ye),C.deleteBuffer(De),C.deleteSync(Nt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,X=0){const H=Math.pow(2,-X),V=Math.floor(b.image.width*H),ye=Math.floor(b.image.height*H),Te=F!==null?F.x:0,be=F!==null?F.y:0;Y.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,X,0,0,Te,be,V,ye),_.unbindTexture()},this.copyTextureToTexture=function(b,F,X=null,H=null,V=0,ye=0){let Te,be,Ce,Ie,Ve,qe,De,dt,Nt;const Lt=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(X!==null)Te=X.max.x-X.min.x,be=X.max.y-X.min.y,Ce=X.isBox3?X.max.z-X.min.z:1,Ie=X.min.x,Ve=X.min.y,qe=X.isBox3?X.min.z:0;else{const Ut=Math.pow(2,-V);Te=Math.floor(Lt.width*Ut),be=Math.floor(Lt.height*Ut),b.isDataArrayTexture?Ce=Lt.depth:b.isData3DTexture?Ce=Math.floor(Lt.depth*Ut):Ce=1,Ie=0,Ve=0,qe=0}H!==null?(De=H.x,dt=H.y,Nt=H.z):(De=0,dt=0,Nt=0);const pt=ge.convert(F.format),qt=ge.convert(F.type);let Ee;F.isData3DTexture?(Y.setTexture3D(F,0),Ee=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Y.setTexture2DArray(F,0),Ee=C.TEXTURE_2D_ARRAY):(Y.setTexture2D(F,0),Ee=C.TEXTURE_2D),_.activeTexture(C.TEXTURE0),_.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),_.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),_.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const hn=_.getParameter(C.UNPACK_ROW_LENGTH),at=_.getParameter(C.UNPACK_IMAGE_HEIGHT),vn=_.getParameter(C.UNPACK_SKIP_PIXELS),kn=_.getParameter(C.UNPACK_SKIP_ROWS),oi=_.getParameter(C.UNPACK_SKIP_IMAGES);_.pixelStorei(C.UNPACK_ROW_LENGTH,Lt.width),_.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Lt.height),_.pixelStorei(C.UNPACK_SKIP_PIXELS,Ie),_.pixelStorei(C.UNPACK_SKIP_ROWS,Ve),_.pixelStorei(C.UNPACK_SKIP_IMAGES,qe);const ji=b.isDataArrayTexture||b.isData3DTexture,mt=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const Ut=W.get(b),li=W.get(F),xt=W.get(Ut.__renderTarget),ci=W.get(li.__renderTarget);_.bindFramebuffer(C.READ_FRAMEBUFFER,xt.__webglFramebuffer),_.bindFramebuffer(C.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let er=0;er<Ce;er++)ji&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,W.get(b).__webglTexture,V,qe+er),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,W.get(F).__webglTexture,ye,Nt+er)),C.blitFramebuffer(Ie,Ve,Te,be,De,dt,Te,be,C.DEPTH_BUFFER_BIT,C.NEAREST);_.bindFramebuffer(C.READ_FRAMEBUFFER,null),_.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||W.has(b)){const Ut=W.get(b),li=W.get(F);_.bindFramebuffer(C.READ_FRAMEBUFFER,J),_.bindFramebuffer(C.DRAW_FRAMEBUFFER,z);for(let xt=0;xt<Ce;xt++)ji?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ut.__webglTexture,V,qe+xt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ut.__webglTexture,V),mt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,li.__webglTexture,ye,Nt+xt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,li.__webglTexture,ye),V!==0?C.blitFramebuffer(Ie,Ve,Te,be,De,dt,Te,be,C.COLOR_BUFFER_BIT,C.NEAREST):mt?C.copyTexSubImage3D(Ee,ye,De,dt,Nt+xt,Ie,Ve,Te,be):C.copyTexSubImage2D(Ee,ye,De,dt,Ie,Ve,Te,be);_.bindFramebuffer(C.READ_FRAMEBUFFER,null),_.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else mt?b.isDataTexture||b.isData3DTexture?C.texSubImage3D(Ee,ye,De,dt,Nt,Te,be,Ce,pt,qt,Lt.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Ee,ye,De,dt,Nt,Te,be,Ce,pt,Lt.data):C.texSubImage3D(Ee,ye,De,dt,Nt,Te,be,Ce,pt,qt,Lt):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ye,De,dt,Te,be,pt,qt,Lt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ye,De,dt,Lt.width,Lt.height,pt,Lt.data):C.texSubImage2D(C.TEXTURE_2D,ye,De,dt,Te,be,pt,qt,Lt);_.pixelStorei(C.UNPACK_ROW_LENGTH,hn),_.pixelStorei(C.UNPACK_IMAGE_HEIGHT,at),_.pixelStorei(C.UNPACK_SKIP_PIXELS,vn),_.pixelStorei(C.UNPACK_SKIP_ROWS,kn),_.pixelStorei(C.UNPACK_SKIP_IMAGES,oi),ye===0&&F.generateMipmaps&&C.generateMipmap(Ee),_.unbindTexture()},this.initRenderTarget=function(b){W.get(b).__webglFramebuffer===void 0&&Y.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Y.setTextureCube(b,0):b.isData3DTexture?Y.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Y.setTexture2DArray(b,0):Y.setTexture2D(b,0),_.unbindTexture()},this.resetState=function(){K=0,G=0,ee=null,_.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}const le=16,Ze=96,we=16,ba=le*Ze*we,on=34,Fv=1,kv=600,_s=20,af=1e3/_s,Ia=1.8,Ov=1.62,of=.6,gh=5.5,_h=6.5,Dr=-28,Nc=-60,Bv=4.3,zv=5.9,xh=11,Gv=8.6,ra=3.2,Wo=.82,Hv=.995,vh=.72,lf=.55,bh=3.5,Vv=1,yh=20,Fi=20,ki=20,zi=10,cf=9,Wv=1,Xv=4,Kv=cf*(Xv+Wv),Kt=cf,Uc=64,qv=1,uf=6,hf=2,df=12,Yv=.55,$v=160,Zv=24,Jv=20,Qv=300,Mh=1.6,bi=15,sn=16,Vn=16,jv=60,eb=2,$i={low:{renderDistance:4,pixelRatioCap:1,particles:60,entityShadows:!1,clouds:!1,fogDensity:1.35},medium:{renderDistance:6,pixelRatioCap:1.5,particles:160,entityShadows:!1,clouds:!0,fogDensity:1},high:{renderDistance:9,pixelRatioCap:2,particles:320,entityShadows:!0,clouds:!0,fogDensity:.85}},tb=.3,nb=.9,ib=.2,rb=.1,sb=3.2,ab=7,L={AIR:0,STONE:1,GRASS:2,DIRT:3,COBBLESTONE:4,SAND:5,SANDSTONE:6,GRAVEL:7,WATER:8,LOG:9,LEAVES:10,PLANKS:11,GLASS:12,COAL_ORE:13,COPPER_ORE:14,FERRITE_ORE:15,AURUM_ORE:16,AETHERITE_ORE:17,EMBER_ORE:18,BEDROCK:19,SNOW_BLOCK:20,SNOW_GRASS:21,ICE:22,PERMAFROST:23,FROSTGLASS:24,GLOWCRYSTAL:25,ICICLE:26,CACTUS:27,TALL_GRASS:28,FLOWER_RED:29,FLOWER_YELLOW:30,FLOWER_BLUE:31,MUSHROOM_RED:32,MUSHROOM_BROWN:33,DEAD_BUSH:34,TORCH:35,CRAFTING_TABLE:36,FURNACE:37,FURNACE_LIT:38,CHEST:39,BED:40,DOOR_CLOSED:41,DOOR_OPEN:42,BRICKS:43,STONE_BRICKS:44,MOSSY_STONE:45,SANDSTONE_BRICKS:46,EMBERSTONE:47,EMBERSTONE_BRICKS:48,RUSTROCK:49,RUSTROCK_BRICKS:50,EMBERLIGHT:51,UNDERSTONE:52,UNDERSTONE_BRICKS:53,FUME_VENT:54,FARMLAND:55,FARMLAND_WET:56,WHEAT_0:57,WHEAT_1:58,WHEAT_2:59,WHEAT_3:60,LOG_PINE:61,LEAVES_PINE:62,LOG_DUNE:63,LEAVES_DUNE:64,CLAY:65,VOIDROCK:66,WOOL:67,WOOL_RED:68,WOOL_BLUE:69,WOOL_YELLOW:70,FERRO_LANTERN:71,CAMPFIRE:72,GLOWSHROOM:73,CRYSTAL_BLOCK:74,AURUM_BLOCK:75,FERRITE_BLOCK:76,COPPER_BLOCK:77,COAL_BLOCK:78,SAPLING_SABLE:79,SAPLING_PINE:80,SAPLING_DUNE:81,DEWBERRY_FULL:82,DEWBERRY_EMPTY:83},ai=[];function ue(i,e,t,n={}){const r={id:i,name:e,tiles:t,render:n.render??"cube",solid:n.solid??!0,opaque:n.opaque??!0,lightFilter:n.lightFilter??(n.opaque===!1?0:15),lightEmit:n.lightEmit??0,hardness:n.hardness??1,tool:n.tool===void 0?"pickaxe":n.tool,tier:n.tier??0,drops:n.drops??"self",material:n.material??"stone",stackSize:n.stackSize??Uc,liquid:n.liquid,replaceable:n.replaceable,flammable:n.flammable,interactive:n.interactive,growth:n.growth,needsSupport:n.needsSupport,climbable:n.climbable,creativeHidden:n.creativeHidden,fallHazard:n.fallHazard,saplingOf:n.saplingOf,plantedOn:n.plantedOn,particleTile:n.particleTile,emissiveTint:n.emissiveTint};return ai[i]=r,r}ue(L.AIR,"air",{all:"air"},{render:"cube",solid:!1,opaque:!1,lightFilter:0,hardness:0,tool:null,drops:"none",creativeHidden:!0});ue(L.STONE,"stone",{all:"stone"},{hardness:1.6,tool:"pickaxe",tier:1,drops:[{item:"cobblestone",min:1,max:1}],material:"stone"});ue(L.GRASS,"grass",{top:"grass_top",bottom:"dirt",side:"grass_side"},{hardness:.7,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"grass"});ue(L.DIRT,"dirt",{all:"dirt"},{hardness:.6,tool:"shovel",material:"dirt"});ue(L.COBBLESTONE,"cobblestone",{all:"cobblestone"},{hardness:1.8,tool:"pickaxe",tier:1,material:"stone"});ue(L.SAND,"sand",{all:"sand"},{hardness:.5,tool:"shovel",material:"sand"});ue(L.SANDSTONE,"sandstone",{top:"sandstone_top",bottom:"sandstone_top",side:"sandstone_side"},{hardness:1.4,tool:"pickaxe",tier:1,material:"stone"});ue(L.GRAVEL,"gravel",{all:"gravel"},{hardness:.65,tool:"shovel",material:"sand",drops:[{item:"gravel",min:1,max:1,chance:.85},{item:"stone_shard",min:1,max:1,chance:.15}]});ue(L.WATER,"water",{all:"water"},{render:"liquid",solid:!1,opaque:!1,lightFilter:1,hardness:-1,tool:null,drops:"none",liquid:!0,replaceable:!0,material:"liquid",stackSize:1,creativeHidden:!0,particleTile:"water"});ue(L.LOG,"log",{top:"log_top",bottom:"log_top",side:"log_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});ue(L.LEAVES,"leaves",{all:"leaves"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_sable",min:1,max:1,chance:.12},{item:"apple",min:1,max:1,chance:.05},{item:"stick",min:1,max:2,chance:.1}]});ue(L.PLANKS,"planks",{all:"planks"},{hardness:1.1,tool:"axe",material:"wood",flammable:!0});ue(L.GLASS,"glass",{all:"glass"},{hardness:.4,tool:"pickaxe",opaque:!1,lightFilter:0,drops:"none",material:"glass"});ue(L.COAL_ORE,"coal_ore",{all:"coal_ore"},{hardness:2.2,tool:"pickaxe",tier:1,drops:[{item:"coal",min:1,max:1}],material:"stone"});ue(L.COPPER_ORE,"copper_ore",{all:"copper_ore"},{hardness:2.4,tool:"pickaxe",tier:1,drops:[{item:"raw_copper",min:2,max:3}],material:"stone"});ue(L.FERRITE_ORE,"ferrite_ore",{all:"ferrite_ore"},{hardness:2.8,tool:"pickaxe",tier:2,drops:[{item:"raw_ferrite",min:1,max:1}],material:"stone"});ue(L.AURUM_ORE,"aurum_ore",{all:"aurum_ore"},{hardness:3,tool:"pickaxe",tier:3,drops:[{item:"raw_aurum",min:1,max:1}],material:"stone"});ue(L.AETHERITE_ORE,"aetherite_ore",{all:"aetherite_ore"},{hardness:3.4,tool:"pickaxe",tier:3,drops:[{item:"aetherite_gem",min:1,max:1}],material:"gem"});ue(L.EMBER_ORE,"ember_ore",{all:"ember_ore"},{hardness:2.9,tool:"pickaxe",tier:2,drops:[{item:"ember_dust",min:3,max:5}],material:"stone",lightEmit:4});ue(L.BEDROCK,"bedrock",{all:"bedrock"},{hardness:-1,tool:"pickaxe",tier:99,drops:"none",material:"stone",creativeHidden:!0});ue(L.SNOW_BLOCK,"snow_block",{all:"snow"},{hardness:.4,tool:"shovel",material:"snow"});ue(L.SNOW_GRASS,"snow_grass",{top:"snow",bottom:"dirt",side:"snow_grass_side"},{hardness:.7,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"snow"});ue(L.ICE,"ice",{all:"ice"},{hardness:.6,tool:"pickaxe",tier:1,opaque:!1,lightFilter:3,drops:"none",material:"glass"});ue(L.PERMAFROST,"permafrost",{all:"permafrost"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone"});ue(L.FROSTGLASS,"frostglass",{all:"frostglass"},{hardness:.7,tool:"pickaxe",tier:1,opaque:!1,lightFilter:2,drops:"self",material:"glass"});ue(L.GLOWCRYSTAL,"glowcrystal",{all:"glowcrystal"},{hardness:.8,tool:"pickaxe",tier:1,opaque:!1,lightFilter:4,lightEmit:13,material:"gem",needsSupport:!0});ue(L.ICICLE,"icicle",{all:"icicle"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.3,tool:"pickaxe",drops:"none",material:"glass",needsSupport:!0,fallHazard:!0});ue(L.CACTUS,"cactus",{top:"cactus_top",bottom:"cactus_top",side:"cactus_side"},{hardness:.6,tool:null,material:"plant",needsSupport:!0});ue(L.TALL_GRASS,"tall_grass",{all:"tall_grass"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:"shears",material:"plant",flammable:!0,needsSupport:!0,drops:[{item:"seeds",min:1,max:2,chance:.3},{item:"tall_grass",min:1,max:1,chance:.6}]});ue(L.FLOWER_RED,"flower_red",{all:"flower_red"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});ue(L.FLOWER_YELLOW,"flower_yellow",{all:"flower_yellow"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});ue(L.FLOWER_BLUE,"flower_blue",{all:"flower_blue"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});ue(L.MUSHROOM_RED,"mushroom_red",{all:"mushroom_red"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});ue(L.MUSHROOM_BROWN,"mushroom_brown",{all:"mushroom_brown"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});ue(L.DEAD_BUSH,"dead_bush",{all:"dead_bush"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",flammable:!0,needsSupport:!0,drops:[{item:"stick",min:1,max:2,chance:.7}]});ue(L.TORCH,"torch",{all:"torch"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,lightEmit:14,hardness:.05,tool:null,material:"wood",needsSupport:!0,emissiveTint:[1,.85,.5],particleTile:"torch"});ue(L.CRAFTING_TABLE,"crafting_table",{top:"crafting_table_top",bottom:"planks",side:"crafting_table_side",front:"crafting_table_front"},{hardness:1.6,tool:"axe",material:"wood",interactive:"crafting",flammable:!0});ue(L.FURNACE,"furnace",{top:"furnace_top",bottom:"furnace_top",side:"furnace_side",front:"furnace_front"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",interactive:"furnace"});ue(L.FURNACE_LIT,"furnace_lit",{top:"furnace_top",bottom:"furnace_top",side:"furnace_side",front:"furnace_front_lit"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",interactive:"furnace",lightEmit:12,drops:[{item:"furnace",min:1,max:1}],creativeHidden:!0,emissiveTint:[1,.7,.35]});ue(L.CHEST,"chest",{top:"chest_top",bottom:"chest_top",side:"chest_side",front:"chest_front"},{hardness:1.6,tool:"axe",material:"wood",interactive:"chest",flammable:!0});ue(L.BED,"bed",{top:"bed_top",bottom:"planks",side:"bed_side"},{render:"cube",solid:!0,hardness:.9,tool:null,material:"wool",interactive:"bed",opaque:!1,lightFilter:0,stackSize:1});ue(L.DOOR_CLOSED,"door_closed",{all:"door"},{hardness:1.4,tool:"axe",material:"wood",interactive:"door",opaque:!1,lightFilter:0,drops:[{item:"door_closed",min:1,max:1}],stackSize:1});ue(L.DOOR_OPEN,"door_open",{all:"door"},{hardness:1.4,tool:"axe",material:"wood",interactive:"door",solid:!1,opaque:!1,lightFilter:0,drops:[{item:"door_closed",min:1,max:1}],creativeHidden:!0,stackSize:1});ue(L.BRICKS,"bricks",{all:"bricks"},{hardness:2.1,tool:"pickaxe",tier:1,material:"stone"});ue(L.STONE_BRICKS,"stone_bricks",{all:"stone_bricks"},{hardness:2,tool:"pickaxe",tier:1,material:"stone"});ue(L.MOSSY_STONE,"mossy_stone",{all:"mossy_stone"},{hardness:2,tool:"pickaxe",tier:1,material:"stone"});ue(L.SANDSTONE_BRICKS,"sandstone_bricks",{all:"sandstone_bricks"},{hardness:1.8,tool:"pickaxe",tier:1,material:"stone"});ue(L.EMBERSTONE,"emberstone",{all:"emberstone"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});ue(L.EMBERSTONE_BRICKS,"emberstone_bricks",{all:"emberstone_bricks"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});ue(L.RUSTROCK,"rustrock",{all:"rustrock"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});ue(L.RUSTROCK_BRICKS,"rustrock_bricks",{all:"rustrock_bricks"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});ue(L.EMBERLIGHT,"emberlight",{all:"emberlight"},{hardness:1.2,tool:"pickaxe",tier:1,material:"gem",lightEmit:15,emissiveTint:[1,.75,.4]});ue(L.UNDERSTONE,"understone",{all:"understone"},{hardness:2.2,tool:"pickaxe",tier:1,drops:[{item:"cobbled_understone",min:1,max:1}],material:"stone"});ue(L.UNDERSTONE_BRICKS,"understone_bricks",{all:"understone_bricks"},{hardness:2.2,tool:"pickaxe",tier:1,material:"stone"});ue(L.FUME_VENT,"fume_vent",{all:"fume_vent"},{hardness:2,tool:"pickaxe",tier:1,material:"stone",interactive:"fume"});ue(L.FARMLAND,"farmland",{top:"farmland",bottom:"dirt",side:"dirt"},{hardness:.6,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"dirt"});ue(L.FARMLAND_WET,"farmland_wet",{top:"farmland_wet",bottom:"dirt",side:"dirt"},{hardness:.6,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"dirt",creativeHidden:!0});const ob=["wheat_0","wheat_1","wheat_2","wheat_3"];for(let i=0;i<4;i++)ue(L.WHEAT_0+i,`wheat_${i}`,{all:ob[i]},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,growth:{stage:i,next:i<3?L.WHEAT_0+i+1:null,crop:"wheat"},drops:i===3?[{item:"wheat",min:1,max:1},{item:"seeds",min:1,max:3}]:[{item:"seeds",min:1,max:1}],creativeHidden:i!==3,stackSize:Uc});ue(L.LOG_PINE,"log_pine",{top:"log_pine_top",bottom:"log_pine_top",side:"log_pine_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});ue(L.LEAVES_PINE,"leaves_pine",{all:"leaves_pine"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_pine",min:1,max:1,chance:.12},{item:"stick",min:1,max:2,chance:.08}]});ue(L.LOG_DUNE,"log_dune",{top:"log_dune_top",bottom:"log_dune_top",side:"log_dune_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});ue(L.LEAVES_DUNE,"leaves_dune",{all:"leaves_dune"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_dune",min:1,max:1,chance:.12}]});ue(L.CLAY,"clay",{all:"clay"},{hardness:.6,tool:"shovel",drops:[{item:"clay_ball",min:4,max:4}],material:"dirt"});ue(L.VOIDROCK,"voidrock",{all:"voidrock"},{hardness:8,tool:"pickaxe",tier:3,material:"stone"});ue(L.WOOL,"wool",{all:"wool_white"},{hardness:.8,tool:null,material:"wool",flammable:!0});ue(L.WOOL_RED,"wool_red",{all:"wool_red"},{hardness:.8,tool:null,material:"wool",flammable:!0});ue(L.WOOL_BLUE,"wool_blue",{all:"wool_blue"},{hardness:.8,tool:null,material:"wool",flammable:!0});ue(L.WOOL_YELLOW,"wool_yellow",{all:"wool_yellow"},{hardness:.8,tool:null,material:"wool",flammable:!0});ue(L.FERRO_LANTERN,"ferro_lantern",{all:"ferro_lantern"},{hardness:1.4,tool:"pickaxe",tier:1,material:"metal",lightEmit:15,emissiveTint:[1,.9,.7]});ue(L.CAMPFIRE,"campfire",{top:"campfire_top",bottom:"log_top",side:"campfire_side"},{hardness:1.2,tool:"axe",material:"wood",lightEmit:13,opaque:!1,lightFilter:0,solid:!1,emissiveTint:[1,.6,.3]});ue(L.GLOWSHROOM,"glowshroom",{all:"glowshroom"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,lightEmit:7,hardness:.1,tool:null,material:"plant",needsSupport:!0,emissiveTint:[.5,.9,1]});ue(L.CRYSTAL_BLOCK,"crystal_block",{all:"crystal_block"},{hardness:2.4,tool:"pickaxe",tier:3,material:"gem",opaque:!1,lightFilter:3});ue(L.AURUM_BLOCK,"aurum_block",{all:"aurum_block"},{hardness:2.6,tool:"pickaxe",tier:3,material:"metal"});ue(L.FERRITE_BLOCK,"ferrite_block",{all:"ferrite_block"},{hardness:3.2,tool:"pickaxe",tier:2,material:"metal"});ue(L.COPPER_BLOCK,"copper_block",{all:"copper_block"},{hardness:2.8,tool:"pickaxe",tier:2,material:"metal"});ue(L.COAL_BLOCK,"coal_block",{all:"coal_block"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",flammable:!0});ue(L.SAPLING_SABLE,"sapling_sable",{all:"sapling_sable"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["grass","dirt","farmland"],saplingOf:"tree_sable"});ue(L.SAPLING_PINE,"sapling_pine",{all:"sapling_pine"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["grass","dirt","snow_grass","snow_block","farmland"],saplingOf:"tree_pine"});ue(L.SAPLING_DUNE,"sapling_dune",{all:"sapling_dune"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["sand","dirt","farmland"],saplingOf:"tree_dune"});ue(L.DEWBERRY_FULL,"dewberry_full",{all:"dewberry_full"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.1,tool:null,material:"plant",needsSupport:!0,growth:{stage:1,next:null,crop:"dewberry"},drops:[{item:"dewberry",min:1,max:2},{item:"dewberry_full",min:1,max:1,chance:.5}]});ue(L.DEWBERRY_EMPTY,"dewberry_empty",{all:"dewberry_empty"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.1,tool:null,material:"plant",needsSupport:!0,growth:{stage:0,next:L.DEWBERRY_FULL,crop:"dewberry"},drops:[{item:"dewberry_empty",min:1,max:1,chance:.5}],creativeHidden:!0});const Qa=ai;function gt(i){return ai[i]||ai[0]}const lb=new Map;for(const i of ai)i&&lb.set(i.name,i);function Jt(i){const e=ai[i];return e?e.solid:!1}function Ms(i){return ai[i]?.liquid===!0}function Fc(i){const e=ai[i];return e?e.lightFilter:15}function ff(i){const e=ai[i];return e?e.lightEmit:0}const kc=new Set(["air","water","furnace_lit","door_open","farmland_wet"]),cb=new Set([L.WHEAT_0,L.WHEAT_1,L.WHEAT_2,L.WHEAT_3,L.DEWBERRY_EMPTY]),ub=new Set([L.AIR,L.WATER,L.TALL_GRASS,L.DEAD_BUSH,L.FLOWER_RED,L.FLOWER_YELLOW,L.FLOWER_BLUE,L.MUSHROOM_RED,L.MUSHROOM_BROWN,L.SNOW_BLOCK]),wn=new Map;function En(i,e,t={}){const n={id:i,kind:e,blockId:t.blockId??-1,stackSize:t.stackSize??64,...t};return wn.set(i,n),n}for(const i of Qa)i&&(kc.has(i.name)||En(i.name,"block",{blockId:i.id,stackSize:i.stackSize}));const pf=["stick","coal","charcoal","raw_ferrite","ferrite_ingot","raw_copper","copper_ingot","raw_aurum","aurum_ingot","aetherite_gem","ember_dust","clay_ball","brick","stone_shard","string","leather","feather","bone","wheat","seeds","cobbled_understone"];for(const i of pf)En(i,"material",{fuelSeconds:i==="coal"||i==="charcoal"?80:i==="stick"?5:void 0});const mf=[{id:"apple",hunger:4,saturation:2.4},{id:"bread",hunger:6,saturation:3.6},{id:"dewberry",hunger:2,saturation:1.2},{id:"raw_meat",hunger:3,saturation:1.2},{id:"cooked_meat",hunger:8,saturation:6.4}];for(const i of mf)En(i.id,"food",{food:{hunger:i.hunger,saturation:i.saturation},useAction:"eat"});const gf=[{name:"wood",tier:1,efficiency:2,durability:60,swordDamage:4,materialItem:"planks"},{name:"stone",tier:2,efficiency:4,durability:132,swordDamage:5,materialItem:"cobblestone"},{name:"ferrite",tier:3,efficiency:6,durability:260,swordDamage:6,materialItem:"ferrite_ingot"},{name:"aurum",tier:4,efficiency:10,durability:40,swordDamage:4,materialItem:"aurum_ingot"},{name:"aetherite",tier:5,efficiency:12,durability:1600,swordDamage:8,materialItem:"aetherite_gem"}],_f=["pickaxe","axe","shovel","hoe","sword"];for(const i of gf)for(const e of _f)En(`${i.name}_${e}`,"tool",{stackSize:1,tool:{kind:e,tier:i.tier,efficiency:i.efficiency,damage:e==="sword"?i.swordDamage:1+i.tier*.5,durability:i.durability}});En("ferrite_shears","tool",{stackSize:1,tool:{kind:"shears",tier:3,efficiency:5,damage:1,durability:238}});const xf=[{name:"leather",points:{head:1,chest:3,legs:2,feet:1},durability:80,toughness:0,materialItem:"leather"},{name:"ferrite",points:{head:2,chest:6,legs:5,feet:2},durability:240,toughness:0,materialItem:"ferrite_ingot"},{name:"aurum",points:{head:2,chest:5,legs:3,feet:1},durability:112,toughness:0,materialItem:"aurum_ingot"},{name:"aetherite",points:{head:3,chest:8,legs:6,feet:3},durability:528,toughness:2,materialItem:"aetherite_gem"}],vf=["head","chest","legs","feet"];for(const i of xf)for(const e of vf)En(`${i.name}_${e}`,"armor",{stackSize:1,armor:{slot:e,points:i.points[e],durability:i.durability,toughness:i.toughness}});En("bow","misc",{stackSize:1,useAction:"bow",projectile:{damage:5,speed:34},fuelSeconds:15});En("arrow","misc",{stackSize:64});En("name_tag","misc",{stackSize:16});En("ground_bone","misc",{stackSize:64,useAction:"bone_meal"});En("bucket","misc",{stackSize:1});En("water_bucket","misc",{stackSize:1,blockId:-99});const hb={planks:15,log:15,log_pine:15,log_dune:15,coal_block:800,sapling_sable:5,sapling_pine:5,sapling_dune:5,dead_bush:5,tall_grass:3,wool:5,wool_red:5,wool_blue:5,wool_yellow:5,crafting_table:15,chest:15,door_closed:15};for(const[i,e]of Object.entries(hb)){const t=wn.get(i);t&&(t.fuelSeconds=e)}function Vi(i){return wn.get(i)}function bf(){return[...wn.values()]}function Ss(i){return wn.get(i)?.stackSize??64}function Nr(i){const e=wn.get(i);return e?e.tool?e.tool.durability:e.armor?e.armor.durability:0:0}function Ei(i){return wn.get(i)?.tool}function sa(i){return wn.get(i)?.armor}function Oc(i){return wn.get(i)?.fuelSeconds??0}function Da(i){return wn.get(i)?.food}function yf(i){return wn.get(i)?.blockId??-1}function Mf(i){return wn.get(i)?.kind==="block"}function Bc(i){const e=gt(i);if(e&&!kc.has(e.name))return e.name}const ws=[{id:"bramblehog",category:"passive",model:"quadruped",health:10,speed:2.1,hostileSpeed:2.1,damage:0,size:{w:.9,h:1.05},drops:[{item:"raw_meat",min:1,max:2},{item:"leather",min:0,max:1}],xpDrop:2,spawnLightMax:15,spawnBiome:["plains","forest","beach"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:11561558,head:12615528,accent:9062970,legs:8011828},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:8},{id:"woolback",category:"passive",model:"quadruped",health:10,speed:2,hostileSpeed:2,damage:0,size:{w:1,h:1.25},drops:[{item:"wool",min:1,max:2}],xpDrop:2,spawnLightMax:15,spawnBiome:["plains","forest","mountains"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:15262420,head:14208954,accent:12630180,legs:11577492},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,shearDrop:{item:"wool",min:1,max:3},fleeRadius:8},{id:"cluckhen",category:"passive",model:"bird",health:4,speed:2.2,hostileSpeed:2.2,damage:0,size:{w:.5,h:.75},drops:[{item:"feather",min:1,max:2},{item:"raw_meat",min:1,max:1}],xpDrop:1,spawnLightMax:15,spawnBiome:["plains","forest"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:16118506,head:16448245,accent:14174762,legs:14196784},babyScale:.5,breedItem:"seeds",breedCooldownSeconds:30,fleeRadius:7},{id:"hornbleat",category:"passive",model:"quadruped",health:10,speed:2,hostileSpeed:2,damage:0,size:{w:.95,h:1.3},drops:[{item:"raw_meat",min:1,max:2},{item:"leather",min:1,max:2}],xpDrop:2,spawnLightMax:15,spawnBiome:["mountains","plains"],spawnSurface:!0,spawnUnderground:!1,minY:30,maxY:95,burnsInDaylight:!1,colors:{body:9071178,head:8019006,accent:15260872,legs:6178096},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:8},{id:"cave_crawler",category:"neutral",model:"crawler",health:12,speed:3.1,hostileSpeed:4.4,damage:2,size:{w:1.1,h:.8},drops:[{item:"string",min:1,max:2}],xpDrop:4,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!1,spawnUnderground:!0,minY:2,maxY:50,burnsInDaylight:!1,colors:{body:4868690,head:3816002,accent:9054762,legs:3026484},babyScale:.6,fleeRadius:0},{id:"shadewisp",category:"hostile",model:"wisp",health:16,speed:2.4,hostileSpeed:3.6,damage:3,size:{w:.7,h:1.8},drops:[{item:"ember_dust",min:0,max:1,chance:.3}],xpDrop:5,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:90,burnsInDaylight:!0,colors:{body:3812946,head:4864616,accent:10111704,legs:2760768},babyScale:.9},{id:"rattler",category:"hostile",model:"biped",health:14,speed:2.3,hostileSpeed:3.1,damage:2,size:{w:.7,h:1.8},drops:[{item:"bone",min:1,max:2},{item:"string",min:1,max:1,chance:.5}],xpDrop:5,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:90,burnsInDaylight:!0,ranged:{damage:3,speed:26,cooldown:2.2,range:16},colors:{body:14210248,head:14999764,accent:9078904,legs:12894384},babyScale:.9},{id:"rime_wisp",category:"hostile",model:"wisp",health:18,speed:2.2,hostileSpeed:3.2,damage:3,size:{w:.7,h:1.8},drops:[{item:"frostglass",min:1,max:1,chance:.4},{item:"aetherite_gem",min:1,max:1,chance:.04}],xpDrop:7,spawnLightMax:7,spawnBiome:["snow_taiga","mountains"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:95,burnsInDaylight:!1,slowsOnHit:!0,colors:{body:13625584,head:14742778,accent:7391464,legs:11065576},babyScale:.9}],db=new Map;for(const i of ws)db.set(i.id,i);const vt=1e-4;function ja(i,e){return[Math.floor(i-e+vt),Math.floor(i+e-vt)]}function eo(i,e){return[Math.floor(i-e+vt),Math.floor(i+e-vt)]}function Si(i,e,t,n,r,s){for(let a=r;a<=s;a++)for(let o=e;o<=t;o++)if(Jt(i.getBlock(o,n,a)))return!0;return!1}function fb(i,e,t,n,r,s){for(let a=r;a<=s;a++)for(let o=e;o<=t;o++)if(Ms(i.getBlock(o,n,a)))return!0;return!1}function Sh(i,e,t,n,r,s){const a=r/2,[o,c]=ja(e,a),[l,u]=eo(n,a);for(let d=Math.floor(t+vt);d<=Math.floor(t+s-vt);d++)if(Si(i,o,c,d,l,u))return!0;return!1}function wh(i,e,t,n,r,s,a){if(r===0)return{x:e,blocked:!1};const o=s/2,[c,l]=eo(n,o),u=Math.floor(t+vt),d=Math.floor(t+a-vt),h=e+r;if(r>0){const p=Math.floor(e+o-vt),g=Math.floor(h+o-vt);for(let x=p+1;x<=g;x++)for(let f=u;f<=d;f++)if(Si(i,x,x,f,c,l))return{x:x-o,blocked:!0}}else{const p=Math.floor(e-o+vt),g=Math.floor(h-o+vt);for(let x=p-1;x>=g;x--)for(let f=u;f<=d;f++)if(Si(i,x,x,f,c,l))return{x:x+1+o,blocked:!0}}return{x:h,blocked:!1}}function pb(i,e,t,n,r,s,a){if(r===0)return{y:t,landed:!1,ceiling:!1};const o=s/2,[c,l]=ja(e,o),[u,d]=eo(n,o),h=t+r;if(r<0){const p=Math.floor(t+vt),g=Math.floor(h+vt);for(let x=p;x>=g;x--)if(Si(i,c,l,x,u,d))return{y:x+1,landed:!0,ceiling:!1}}else{const p=Math.floor(t+a-vt),g=Math.floor(h+a-vt);for(let x=p+1;x<=g;x++)if(Si(i,c,l,x,u,d))return{y:x-a,landed:!1,ceiling:!0}}return{y:h,landed:!1,ceiling:!1}}function Eh(i,e,t,n,r,s,a){if(r===0)return{z:n,blocked:!1};const o=s/2,[c,l]=ja(e,o),u=Math.floor(t+vt),d=Math.floor(t+a-vt),h=n+r;if(r>0){const p=Math.floor(n+o-vt),g=Math.floor(h+o-vt);for(let x=p+1;x<=g;x++)for(let f=u;f<=d;f++)if(Si(i,c,l,f,x,x))return{z:x-o,blocked:!0}}else{const p=Math.floor(n-o+vt),g=Math.floor(h-o+vt);for(let x=p-1;x>=g;x--)for(let f=u;f<=d;f++)if(Si(i,c,l,f,x,x))return{z:x+1+o,blocked:!0}}return{z:h,blocked:!1}}function Sf(i,e,t,n,r,s,a,o={}){const c=o.width??of,l=o.height??Ia,u=o.stepHeight??lf;let d=e,h=t,p=n,g=!1;const x=wh(i,d,h,p,r,c,l);if(x.blocked){const T=h+u,D=u>0&&!Sh(i,d,T,p,c,l)?wh(i,d,T,p,r,c,l):null;D&&!D.blocked?(d=D.x,h=T):(d=x.x,g=!0)}else d=x.x;const f=pb(i,d,h,p,s,c,l);h=f.y;const m=Eh(i,d,h,p,a,c,l);if(m.blocked){const T=h+u,D=u>0&&!Sh(i,d,T,p,c,l)?Eh(i,d,T,p,a,c,l):null;D&&!D.blocked?(p=D.z,h=T):(p=m.z,g=!0)}else p=m.z;const M=c/2,[A,y]=ja(d,M),[R,E]=eo(p,M);let I=!1;const v=Math.floor(h+l-vt);for(let T=Math.floor(h+vt);T<=v;T++)if(fb(i,A,y,T,R,E)){I=!0;break}const w=Math.floor(h+vt)-1,U=f.landed||Si(i,A,y,w,R,E)&&h-(w+1)<vt;return{x:d,y:h,z:p,onGround:U,hitCeiling:f.ceiling,hitWall:g,inWater:I}}function Ii(i,e){return`${i},${e}`}function Pt(i,e,t){return(e*we+t)*le+i}function br(i,e,t){return i>=0&&i<le&&e>=0&&e<Ze&&t>=0&&t<we}class mb{constructor(e,t){P(this,"cx");P(this,"cz");P(this,"blocks");P(this,"skyLight");P(this,"blockLight");P(this,"biomes");P(this,"heightMap");P(this,"generated",!1);P(this,"modified",!1);P(this,"meshDirty",!0);P(this,"lightDirty",!0);P(this,"entitiesLoaded",!1);this.cx=e,this.cz=t,this.blocks=new Uint8Array(ba),this.skyLight=new Uint8Array(ba),this.blockLight=new Uint8Array(ba),this.biomes=new Uint8Array(le*we),this.heightMap=new Uint8Array(le*we)}getBlock(e,t,n){return br(e,t,n)?this.blocks[Pt(e,t,n)]:0}setBlockRaw(e,t,n,r){br(e,t,n)&&(this.blocks[Pt(e,t,n)]=r,this.modified=!0)}getSky(e,t,n){return t>=Ze?15:br(e,t,n)?this.skyLight[Pt(e,t,n)]:0}setSky(e,t,n,r){br(e,t,n)&&(this.skyLight[Pt(e,t,n)]=r)}getBlockLight(e,t,n){return br(e,t,n)?this.blockLight[Pt(e,t,n)]:0}setBlockLight(e,t,n,r){br(e,t,n)&&(this.blockLight[Pt(e,t,n)]=r)}getBiome(e,t){return this.biomes[t*le+e]}setBiome(e,t,n){this.biomes[t*le+e]=n}columnHeight(e,t){return this.heightMap[t*le+e]}recomputeHeight(e,t){for(let n=Ze-1;n>=0;n--)if(this.blocks[Pt(e,n,t)]!==0)return this.heightMap[t*le+e]=n,n;return this.heightMap[t*le+e]=0,0}recomputeAllHeights(){for(let e=0;e<we;e++)for(let t=0;t<le;t++)this.recomputeHeight(t,e)}topSolidY(e,t){for(let n=Ze-1;n>=0;n--){const r=this.blocks[Pt(e,n,t)];if(r!==0&&gt(r).solid)return n}return-1}forEachBlock(e){for(let t=0;t<Ze;t++)for(let n=0;n<we;n++)for(let r=0;r<le;r++){const s=this.blocks[Pt(r,t,n)];e(s,r,t,n)}}}const wf=0,Ef=1,xs=2,zc=3,to=4,Gc=5,no=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],hc=[[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],Tf=[[[0,0],[0,1],[1,1],[1,0]],[[0,0],[0,1],[1,1],[1,0]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]]],Th=[0,1,0],dc=[1,1,1,1],gb=[[0,0,0],[0,1,0],[1,1,1],[1,0,1]],_b=[[1,0,0],[1,1,0],[0,1,1],[0,0,1]],Ah=[[0,0],[0,1],[1,1],[1,0]];function Xo(){return{positions:[],normals:[],uvs:[],sky:[],block:[],ao:[],indices:[]}}function xb(i,e,t){if(i&&e)return .5;const n=(i?1:0)+(e?1:0)+(t?1:0);return n===0?1:n===1?.82:n===2?.66:.5}function Ko(i){return{positions:new Float32Array(i.positions),normals:new Float32Array(i.normals),uvs:new Float32Array(i.uvs),sky:new Float32Array(i.sky),block:new Float32Array(i.block),ao:new Float32Array(i.ao),indices:new Uint32Array(i.indices)}}function Na(i,e,t,n,r,s,a,o,c,l,u){const d=r%sn,h=r/sn|0,p=i.positions.length/3;for(let g=0;g<4;g++)i.positions.push(c+e[g][0],l+e[g][1],u+e[g][2]),i.normals.push(n[0],n[1],n[2]),i.uvs.push((d+t[g][0])/sn,(h+t[g][1])/sn),i.sky.push(s),i.block.push(a),i.ao.push(o[g]);i.indices.push(p,p+1,p+2,p,p+2,p+3)}const Rh=[1,1,1,1];function qo(i,e,t,n){return gt(i.getBlock(e,t,n)).opaque}function vb(i,e,t,n,r,s){const a=no[e],o=a[0]!==0?0:a[1]!==0?1:2,c=o===0?1:0,l=o===2?1:2,u=t+a[0],d=n+a[1],h=r+a[2];for(let p=0;p<4;p++){const g=s[p][c]===0?-1:1,x=s[p][l]===0?-1:1,f=c===0?u+g:u,m=c===1?d+g:d,M=c===2?h+g:h,A=l===0?u+x:u,y=l===1?d+x:d,R=l===2?h+x:h;Rh[p]=xb(qo(i,f,m,M),qo(i,A,y,R),qo(i,u+(c===0?g:0)+(l===0?x:0),d+(c===1?g:0)+(l===1?x:0),h+(c===2?g:0)+(l===2?x:0)))}return Rh}function bb(i,e,t,n,r,s,a,o,c,l,u,d){const h=vb(e,t,a,o,c,hc[t]);Na(i,hc[t],Tf[t],no[t],n,r,s,h,l,u,d)}const yb=.1875;function Mb(i,e,t,n){return Jt(i.getBlock(e-1,t,n))&&Jt(i.getBlock(e+1,t,n))?!0:!(Jt(i.getBlock(e,t,n-1))&&Jt(i.getBlock(e,t,n+1)))}function Sb(i,e){const t=yb;return i?e?[0,0,0,t,1,1]:[0,0,0,1,1,t]:e?[0,0,.5-t/2,1,1,.5+t/2]:[.5-t/2,0,0,.5+t/2,1,1]}function wb(i,e,t,n,r,s,a,o,c,l){const[u,d,h,p,g,x]=t;for(let f=0;f<6;f++){const m=no[f],M=e.getSkyLight(r+m[0],s+m[1],a+m[2])/bi,A=e.getBlockLight(r+m[0],s+m[1],a+m[2])/bi,y=hc[f].map(([R,E,I])=>[R?p:u,E?g:d,I?x:h]);Na(i,y,Tf[f],m,n(f),M,A,dc,o,c,l)}}function Eb(i,e,t,n,r,s,a){Na(i,gb,Ah,Th,e,t,n,dc,r,s,a),Na(i,_b,Ah,Th,e,t,n,dc,r,s,a)}function Tb(i,e,t){const n=Xo(),r=Xo(),s=Xo(),a=e.cx*le,o=e.cz*we;for(let c=0;c<Ze;c++)for(let l=0;l<we;l++)for(let u=0;u<le;u++){const d=e.blocks[Pt(u,c,l)];if(d===0)continue;const h=gt(d),p=a+u,g=o+l;if(d===L.DOOR_CLOSED||d===L.DOOR_OPEN){const f=Mb(i,p,c,g);wb(n,i,Sb(d===L.DOOR_OPEN,f),m=>t(d,m),p,c,g,u,c,l);continue}if(h.render==="cross"){const f=i.getSkyLight(p,c,g)/bi,m=i.getBlockLight(p,c,g)/bi;Eb(s,t(d,xs),f,m,u,c,l);continue}const x=h.render==="liquid"?r:n;for(let f=0;f<6;f++){const m=no[f],M=p+m[0],A=c+m[1],y=g+m[2],R=i.getBlock(M,A,y);if(R!==0){const v=gt(R);if(v.opaque||h.render==="liquid"&&Ms(R)||h.render==="cube"&&R===d||h.render==="liquid"&&v.render==="cross")continue}const E=i.getSkyLight(M,A,y)/bi,I=i.getBlockLight(M,A,y)/bi;bb(x,i,f,t(d,f),E,I,p,c,g,u,c,l)}}return{opaque:Ko(n),water:Ko(r),plants:Ko(s)}}function Ab(i){return i!==L.AIR&&!Ms(i)}function Af(i,e,t,n,r,s,a,o){const c=Math.hypot(r,s,a);if(c===0||o<=0)return null;const l=r/c,u=s/c,d=a/c;let h=Math.floor(e),p=Math.floor(t),g=Math.floor(n);const x=l>0?1:l<0?-1:0,f=u>0?1:u<0?-1:0,m=d>0?1:d<0?-1:0,M=x===0?Number.POSITIVE_INFINITY:Math.abs(1/l),A=f===0?Number.POSITIVE_INFINITY:Math.abs(1/u),y=m===0?Number.POSITIVE_INFINITY:Math.abs(1/d),R=(T,D,q)=>q>0?D+1-T:q<0?T-D:Number.POSITIVE_INFINITY;let E=x===0?Number.POSITIVE_INFINITY:R(e,h,x)*M,I=f===0?Number.POSITIVE_INFINITY:R(t,p,f)*A,v=m===0?Number.POSITIVE_INFINITY:R(n,g,m)*y,w=xs,U=0;for(;U<=o;){const T=i.getBlock(h,p,g);if(Ab(T))return{x:h,y:p,z:g,id:T,face:w,distance:U};E<I&&E<v?(U=E,h+=x,E+=M,w=x>0?Ef:wf):I<v?(U=I,p+=f,I+=A,w=f>0?zc:xs):(U=v,g+=m,v+=y,w=m>0?Gc:to)}return null}function Rb(i,e,t,n,r){const s=Math.max(n.x,Math.min(i,n.x+1)),a=Math.max(n.y,Math.min(e,n.y+1)),o=Math.max(n.z,Math.min(t,n.z+1));return Math.hypot(i-s,t-o)<=r&&Math.abs(e-a)<=r}function Cb(i,e,t){const n=t.x-e.x,r=t.y-e.y,s=t.z-e.z,a=Math.hypot(n,r,s);return a===0?!0:Af(i,e.x,e.y,e.z,n,r,s,a)===null}const Lb=32,Pb=40,Ib=8,Db=1,Nb=6,Ub=.55,Fb=1.45;function kb(i){return 1.1+i.size.w/2}function Ob(i,e,t){return i.damage<=0&&!i.ranged?!1:i.category==="hostile"?e.isNight||e.light<Ib:i.category==="neutral"?t:!1}function Bb(i){return i.ranged?i.ranged.range:kb(i)}function zb(i,e,t){const n=i.def,r=i.provoked>0,s=i.hurtTime>0;if(e.playerAlive&&Ob(n,e,r)){const a=i.state==="approach"||i.state==="attack",o=a?Pb:Lb;if(e.distance<=o&&(e.canSee||a))return{state:e.distance<=Bb(n)&&e.canSee?"attack":"approach"}}if(n.category==="passive"&&e.playerAlive){const a=n.fleeRadius??Nb;if(s||i.state==="flee"&&i.stateTime<3&&e.distance<a*2)return{state:"flee",duration:3}}return i.state==="flee"||i.state==="approach"||i.state==="attack"?{state:"idle",duration:t.range(1,3)}:i.stateTime<i.stateDuration?{state:i.state}:i.state==="idle"?{state:"wander",heading:t.range(-Math.PI,Math.PI),duration:t.range(2,5)}:{state:"idle",duration:t.range(1,4)}}function Gb(i,e){e.state!==i.state&&(i.state=e.state,i.stateTime=0),e.heading!==void 0&&(i.heading=e.heading),e.duration!==void 0&&(i.stateDuration=e.duration)}function Hb(i){const e=i.def;switch(i.state){case"wander":return e.speed*Ub;case"flee":return e.speed*Fb;case"approach":return e.hostileSpeed;case"attack":return e.ranged?0:e.hostileSpeed*.5;default:return 0}}const Ot={OCEAN:0,BEACH:1,PLAINS:2,FOREST:3,DESERT:4,MOUNTAINS:5,SNOW_TAIGA:6},Ua=[{id:Ot.OCEAN,name:"ocean",topBlock:L.SAND,fillerBlock:L.SAND,fillerDepth:3,tree:"none",treeAttempts:0,grassDensity:0,flowerDensity:0,cactusDensity:0,boulderChance:0,campChance:0,snow:!1},{id:Ot.BEACH,name:"beach",topBlock:L.SAND,fillerBlock:L.SAND,fillerDepth:3,tree:"none",treeAttempts:0,grassDensity:0,flowerDensity:0,cactusDensity:0,boulderChance:.01,campChance:.004,snow:!1},{id:Ot.PLAINS,name:"plains",topBlock:L.GRASS,fillerBlock:L.DIRT,fillerDepth:3,tree:"sable",treeAttempts:2,grassDensity:.14,flowerDensity:.02,cactusDensity:0,boulderChance:.006,campChance:.006,snow:!1},{id:Ot.FOREST,name:"forest",topBlock:L.GRASS,fillerBlock:L.DIRT,fillerDepth:3,tree:"sable",treeAttempts:11,grassDensity:.18,flowerDensity:.03,cactusDensity:0,boulderChance:.01,campChance:.005,snow:!1},{id:Ot.DESERT,name:"desert",topBlock:L.SAND,fillerBlock:L.SAND,fillerDepth:4,tree:"dune",treeAttempts:1,grassDensity:0,flowerDensity:0,cactusDensity:.012,boulderChance:.004,campChance:.008,snow:!1},{id:Ot.MOUNTAINS,name:"mountains",topBlock:L.STONE,fillerBlock:L.STONE,fillerDepth:3,tree:"pine",treeAttempts:2,grassDensity:.03,flowerDensity:.004,cactusDensity:0,boulderChance:.03,campChance:.002,snow:!0},{id:Ot.SNOW_TAIGA,name:"snow_taiga",topBlock:L.SNOW_GRASS,fillerBlock:L.DIRT,fillerDepth:3,tree:"pine",treeAttempts:6,grassDensity:.04,flowerDensity:.004,cactusDensity:0,boulderChance:.012,campChance:.003,snow:!0}];function yr(i){return Ua[i]??Ua[Ot.PLAINS]}const Vb=24,Wb=48,Xb=72,Kb=24,qb=11;function Rf(i,e,t,n,r){const s=i.getSkyLight(e,t,n);return Math.max(i.getBlockLight(e,t,n),r?Math.max(0,s-qb):s)}function Yb(i){let e=0,t=0;for(const n of i)n.def.category==="hostile"?t++:e++;return{passive:e,hostile:t,total:i.length}}function $b(i,e,t){return Ua[i.getBiome(e,t)]?.name??""}function Zb(i,e,t,n,r){const s=Math.ceil(e.size.h);for(let a=0;a<s;a++){const o=i.getBlock(t,n+a,r);if(Jt(o)||Ms(o))return!1}return Jt(i.getBlock(t,n-1,r))}function Jb(i,e,t,n,r,s){return n<e.minY||n>e.maxY||!e.spawnBiome.includes("*")&&!e.spawnBiome.includes($b(i,t,r))||!Zb(i,e,t,n,r)?!1:Rf(i,t,n,r,s)<=e.spawnLightMax}function Qb(i,e,t,n){const r=t.range(0,Math.PI*2),s=t.range(Vb,Wb),a=Math.floor(e.x+Math.cos(r)*s),o=Math.floor(e.z+Math.sin(r)*s);if(!i.isBlockLoaded(a,o))return null;const c=i.highestSolidY(a,o)+1;if(!n)return{x:a,y:c,z:o};const l=Math.min(c-4,Ze-2);if(l<=4)return null;for(let u=0;u<6;u++){const d=t.intRange(4,l);if(!Jt(i.getBlock(a,d,o))&&Jt(i.getBlock(a,d-1,o)))return{x:a,y:d,z:o}}return null}function jb(i,e,t,n,r,s=ws){if(n.total>=$v)return null;const a=n.hostile<Zv,o=n.passive<Jv,c=s.filter(h=>h.category==="hostile"?a:o);if(c.length===0)return null;const l=c[r.nextInt(c.length)],u=l.spawnUnderground&&(!l.spawnSurface||r.next()<.5),d=Qb(i,e,r,u);return!d||l.category==="passive"&&t||!Jb(i,l,d.x,d.y,d.z,t)?null:{def:l,x:d.x+.5,y:d.y,z:d.z+.5}}function ey(i,e,t){const n=Math.hypot(i.x-e.x,i.z-e.z);return n>Xb?!0:i.def.category==="hostile"&&!t&&n>Kb}function Yo(i){return i.model==="wisp"}const ty=.5,aa=.5,ny=20,Ch=6,iy=4,ry=7.5,Lh=48,sy=1;function ay(i,e){const t=[];for(const n of i.drops){if(n.chance!==void 0&&e.next()>=n.chance)continue;const r=e.intRange(n.min,n.max);r>0&&t.push({item:n.item,count:r})}return t}class oy{constructor(e){P(this,"entities",[]);P(this,"nextId",1);P(this,"playerHits",new WeakSet);P(this,"spawnTimer",0);P(this,"aiCursor",0);P(this,"spawningEnabled",!0);this.rng=e}create(e,t,n,r){const s={id:this.nextId++,def:e,x:t,y:n,z:r,vx:0,vy:0,vz:0,yaw:this.rng.range(-Math.PI,Math.PI),health:e.health,state:"idle",stateTime:0,stateDuration:this.rng.range(.5,2),heading:0,attackCooldown:0,hurtTime:0,provoked:0,onGround:!1,age:0,walkPhase:0,burnTimer:0};return this.entities.push(s),s}tick(e,t,n,r={}){if(this.spawnTimer+=n,this.spawningEnabled&&this.spawnTimer>=ty){this.spawnTimer=0;const o=jb(e,t,e.isNight,Yb(this.entities),this.rng);o&&this.create(o.def,o.x,o.y,o.z)}const s=this.entities.length,a=new Set;for(let o=0;o<Math.min(s,Lh);o++)a.add(this.entities[(this.aiCursor+o)%s]);this.aiCursor=s>0?(this.aiCursor+Lh)%s:0;for(let o=this.entities.length-1;o>=0;o--){const c=this.entities[o];if(ey(c,t,e.isNight)){this.entities.splice(o,1);continue}e.isBlockLoaded(Math.floor(c.x),Math.floor(c.z))&&(this.update(e,c,t,n,a.has(c),r),c.health<=0&&this.kill(o,r))}}damage(e,t,n,r){if(e.health<=0||e.hurtTime>aa*.5)return;this.playerHits.add(e),e.health-=t,e.hurtTime=aa,e.provoked=ny;const s=e.x-n,a=e.z-r,o=Math.hypot(s,a)||1;e.vx=s/o*Ch,e.vz=a/o*Ch,e.vy=Math.max(e.vy,iy)}raycast(e,t,n){let r=null;for(const s of this.entities){const a=s.def.size.w/2,o=ly(e,t,s.x-a,s.y,s.z-a,s.x+a,s.y+s.def.size.h,s.z+a);o===null||o>n||(!r||o<r.distance)&&(r={entity:s,distance:o})}return r}clear(){this.entities.length=0}toJSON(){return this.entities.map(e=>({type:e.def.id,x:e.x,y:e.y,z:e.z,yaw:e.yaw,health:e.health}))}load(e){if(this.clear(),!!Array.isArray(e))for(const t of e){if(!t||typeof t!="object")continue;const n=t,r=ws.find(a=>a.id===n.type);if(!r||![n.x,n.y,n.z].every(a=>typeof a=="number"&&Number.isFinite(a)))continue;const s=this.create(r,n.x,n.y,n.z);typeof n.yaw=="number"&&(s.yaw=n.yaw),typeof n.health=="number"&&n.health>0&&(s.health=Math.min(r.health,n.health))}}kill(e,t){const[n]=this.entities.splice(e,1);t.onKill?.(n,this.playerHits.has(n));for(const r of ay(n.def,this.rng))t.dropLoot?.(r,n.x,n.y+.5,n.z)}update(e,t,n,r,s,a){const o=t.def;t.age+=r,t.stateTime+=r,t.hurtTime=Math.max(0,t.hurtTime-r),t.provoked=Math.max(0,t.provoked-r),t.attackCooldown=Math.max(0,t.attackCooldown-r);const c=n.x-t.x,l=n.z-t.z,u=Math.hypot(c,n.y-t.y,l);if(s){const x=Math.floor(t.x),f=Math.floor(t.y+o.size.h*.5),m=Math.floor(t.z),M={x:t.x,y:t.y+o.size.h*.85,z:t.z},A={x:n.x,y:n.y+n.eyeHeight,z:n.z},y={distance:u,canSee:u<40&&Cb(e,M,A),light:Rf(e,x,f,m,e.isNight),isNight:e.isNight,playerAlive:n.alive};Gb(t,zb(t,y,this.rng))}o.burnsInDaylight&&!e.isNight&&e.getSkyLight(Math.floor(t.x),Math.floor(t.y+o.size.h),Math.floor(t.z))>=15&&(t.burnTimer+=r,t.burnTimer>=1&&(t.burnTimer-=1,t.health-=sy,t.hurtTime=aa));let d=t.heading;(t.state==="approach"||t.state==="attack")&&(d=Math.atan2(c,l)),t.state==="flee"&&(d=Math.atan2(-c,-l));const h=Hb(t);if(!(t.hurtTime>aa*.6)){const x=Math.min(1,r*8);t.vx+=(Math.sin(d)*h-t.vx)*x,t.vz+=(Math.cos(d)*h-t.vz)*x}if(h>0&&(t.yaw=d),Yo(o)){const x=t.state==="approach"||t.state==="attack"?n.y+1:e.highestSolidY(Math.floor(t.x),Math.floor(t.z))+3;t.vy+=(Math.sign(x-t.y)*Math.min(2,Math.abs(x-t.y))-t.vy)*Math.min(1,r*3)}else t.vy=Math.max(Nc,t.vy+Dr*r);const p=Sf(e,t.x,t.y,t.z,t.vx*r,t.vy*r,t.vz*r,{width:o.size.w,height:o.size.h,stepHeight:t.onGround?.55:0});p.hitWall&&p.onGround&&h>0&&!Yo(o)?t.vy=ry:p.onGround&&t.vy<0&&(t.vy=0),p.hitCeiling&&t.vy>0&&(t.vy=0),p.inWater&&!Yo(o)&&(t.vy=Math.max(t.vy,1.5));const g=Math.hypot(p.x-t.x,p.z-t.z);if(t.walkPhase+=g*2.4,t.x=p.x,t.y=p.y,t.z=p.z,t.onGround=p.onGround,t.state==="attack"&&t.attackCooldown<=0&&n.alive){t.attackCooldown=o.ranged?o.ranged.cooldown:Db;const x=Math.hypot(c,l)||1;if(o.ranged){if(o.ranged.damage>0){const f={x:t.x,y:t.y+o.size.h*.85,z:t.z},m={x:n.x-f.x,y:n.y+n.eyeHeight-f.y,z:n.z-f.z};a.shootProjectile?a.shootProjectile(f,m,o.ranged.speed,o.ranged.damage):a.damagePlayer?.(o.ranged.damage,t,c/x,l/x)}}else o.damage>0&&a.damagePlayer?.(o.damage,t,c/x,l/x)}}}function ly(i,e,t,n,r,s,a,o){let c=0,l=Number.POSITIVE_INFINITY;const u=[[i.x,e.x,t,s],[i.y,e.y,n,a],[i.z,e.z,r,o]];for(const[d,h,p,g]of u){if(Math.abs(h)<1e-12){if(d<p||d>g)return null;continue}let x=(p-d)/h,f=(g-d)/h;if(x>f&&([x,f]=[f,x]),c=Math.max(c,x),l=Math.min(l,f),c>l)return null}return c}function cy(i){let e=i|0;return e=Math.imul(e^e>>>16,73244475),e=Math.imul(e^e>>>16,73244475),(e^e>>>16)>>>0}function fs(i,e,t=0){let n=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435769);return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),(n^n>>>16)>>>0}function fc(i,e,t,n=0){let r=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,461845907)^Math.imul(n|0,2654435769);return r=Math.imul(r^r>>>15,2246822507),r=Math.imul(r^r>>>13,3266489909),(r^r>>>16)>>>0}function uy(i,e,t=0){return fs(i,e,t)/4294967296}function Ph(i,e,t,n=0){return fc(i,e,t,n)/4294967296}class Wi{constructor(e){P(this,"state");this.state=e>>>0,this.state===0&&(this.state=2654435769)}next(){let e=this.state+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}nextInt(e){return Math.floor(this.next()*e)}range(e,t){return e+this.next()*(t-e)}intRange(e,t){return e+Math.floor(this.next()*(t-e+1))}chance(e){return this.next()<e}pick(e){return e[this.nextInt(e.length)]}shuffle(e){for(let t=e.length-1;t>0;t--){const n=this.nextInt(t+1),r=e[t];e[t]=e[n],e[n]=r}return e}}const Hc=[];let Cf=0;function ut(i,e,t,n=1,r="table"){const s={type:"shaped",id:`r${Cf++}`,pattern:i,key:e,result:{item:t,count:n},station:r};return Hc.push(s),s}function Tn(i,e,t=1,n="hand"){const r={type:"shapeless",id:`r${Cf++}`,ingredients:i,result:{item:e,count:t},station:n};return Hc.push(r),r}for(const i of["log","log_pine","log_dune"])Tn([i],"planks",4,"hand");ut(["P","P"],{P:"planks"},"stick",4,"hand");ut(["PP","PP"],{P:"planks"},"crafting_table",1,"hand");ut(["CCC","C C","CCC"],{C:"cobblestone"},"furnace",1);ut(["PPP","P P","PPP"],{P:"planks"},"chest",1);ut(["P P","PPP","P P"],{P:"planks"},"door_closed",3);ut(["C","S"],{C:"coal",S:"stick"},"torch",4);ut(["C","S"],{C:"charcoal",S:"stick"},"torch",4);ut([" S ","SCS","SSS"],{S:"stick",C:"coal"},"campfire",1);ut(["WWW","PPP"],{W:"wool",P:"planks"},"bed",1);ut(["BB","BB"],{B:"brick"},"bricks",1);ut(["SS","SS"],{S:"stone"},"stone_bricks",4);ut(["SS","SS"],{S:"sandstone"},"sandstone_bricks",4);ut(["SS","SS"],{S:"understone"},"understone_bricks",4);ut(["SS","SS"],{S:"emberstone"},"emberstone_bricks",4);ut(["SS","SS"],{S:"rustrock"},"rustrock_bricks",4);Tn(["cobblestone","tall_grass"],"mossy_stone",1);ut([" D ","DGD"," D "],{D:"ember_dust",G:"glass"},"emberlight",1);ut(["I I"," T ","I I"],{I:"ferrite_ingot",T:"torch"},"ferro_lantern",1);const hy={pickaxe:{pattern:["MMM"," S "," S "],station:"table"},axe:{pattern:["MM ","MS "," S "],station:"table"},shovel:{pattern:[" M "," S "," S "],station:"hand"},hoe:{pattern:["MM "," S "," S "],station:"table"},sword:{pattern:[" M "," M "," S "],station:"hand"}},dy={wood:"planks",stone:"cobblestone",ferrite:"ferrite_ingot",aurum:"aurum_ingot",aetherite:"aetherite_gem"};for(const[i,e]of Object.entries(dy))for(const[t,n]of Object.entries(hy))ut(n.pattern,{M:e,S:"stick"},`${i}_${t}`,1,n.station);ut(["I "," I"],{I:"ferrite_ingot"},"ferrite_shears",1);ut(["S T","S T","S T"],{S:"stick",T:"string"},"bow",1);ut(["F","S","H"],{F:"feather",S:"stick",H:"stone_shard"},"arrow",4);const fy={head:["MMM","M M"],chest:["M M","MMM","MMM"],legs:["MMM","M M","M M"],feet:["M M","M M"]},py={leather:"leather",ferrite:"ferrite_ingot",aurum:"aurum_ingot",aetherite:"aetherite_gem"};for(const[i,e]of Object.entries(py))for(const[t,n]of Object.entries(fy))ut(n,{M:e},`${i}_${t}`,1);Tn(["string","leather"],"name_tag",1);Tn(["bone"],"ground_bone",3,"hand");ut(["WWW"],{W:"wheat"},"bread",1,"hand");Tn(["wool","flower_red"],"wool_red",1);Tn(["wool","flower_blue"],"wool_blue",1);Tn(["wool","flower_yellow"],"wool_yellow",1);ut(["I I"," I "],{I:"ferrite_ingot"},"bucket",1);ut(["CCC","CCC","CCC"],{C:"coal"},"coal_block",1);Tn(["coal_block"],"coal",9);ut(["III","III","III"],{I:"ferrite_ingot"},"ferrite_block",1);Tn(["ferrite_block"],"ferrite_ingot",9);ut(["III","III","III"],{I:"aurum_ingot"},"aurum_block",1);Tn(["aurum_block"],"aurum_ingot",9);ut(["III","III","III"],{I:"copper_ingot"},"copper_block",1);Tn(["copper_block"],"copper_ingot",9);ut(["GGG","GGG","GGG"],{G:"aetherite_gem"},"crystal_block",1);Tn(["crystal_block"],"aetherite_gem",9);const vs=Hc,Vc=[{input:"raw_ferrite",output:"ferrite_ingot",count:1,seconds:10},{input:"raw_copper",output:"copper_ingot",count:1,seconds:10},{input:"raw_aurum",output:"aurum_ingot",count:1,seconds:10},{input:"sand",output:"glass",count:1,seconds:10},{input:"clay_ball",output:"brick",count:1,seconds:10},{input:"cobblestone",output:"stone",count:1,seconds:10},{input:"cobbled_understone",output:"understone",count:1,seconds:10},{input:"raw_meat",output:"cooked_meat",count:1,seconds:12},{input:"log",output:"charcoal",count:1,seconds:12},{input:"log_pine",output:"charcoal",count:1,seconds:12},{input:"log_dune",output:"charcoal",count:1,seconds:12}];function io(i){return Vc.find(e=>e.input===i)}const Fa=0,pc=1,ka=2,my=.5;function gy(){return{kind:"furnace",slots:[null,null,null],burnLeft:0,burnTotal:0,progress:0}}function mc(i){return i.burnLeft>0}function _y(i){const e=i.slots[Fa];if(!e)return!1;const t=io(e.item);if(!t)return!1;const n=i.slots[ka];return n?n.item===t.output&&n.count+t.count<=Ss(n.item):!0}function xy(i){const e=i.slots[Fa];return e?io(e.item)?.seconds??0:0}function Ih(i,e){const t=i[e];t&&(i[e]=t.count>1?{item:t.item,count:t.count-1}:null)}function vy(i,e){const t=_y(i);if(i.burnLeft<=0&&t){const a=i.slots[pc],o=a?Oc(a.item):0;o>0&&(Ih(i.slots,pc),i.burnLeft=o,i.burnTotal=o)}if(i.burnLeft<=0){i.progress=Math.max(0,i.progress-e*2);return}if(i.burnLeft=Math.max(0,i.burnLeft-e),!t){i.progress=0;return}i.progress+=e;const n=i.slots[Fa],r=n?io(n.item):void 0;if(!r||i.progress<r.seconds)return;i.progress=0,Ih(i.slots,Fa);const s=i.slots[ka];i.slots[ka]=s?{item:s.item,count:s.count+r.count}:{item:r.output,count:r.count}}function by(i,e){const t=mc(i);let n=Math.max(0,e);for(;n>1e-9;){const s=Math.min(n,my);vy(i,s),n-=s}const r=mc(i);return{lit:r,changed:r!==t}}function yy(i,e){return i===pc?Oc(e.item)>0:i===ka?!1:io(e.item)!==void 0}function My(i){const e=i.burnTotal>0?Math.round(i.burnLeft/i.burnTotal*100):0,t=xy(i),n=t>0?Math.round(i.progress/t*100):0;return{lit:mc(i),fuel:e,smelt:n}}const Lf=27;function Sy(i){if(!i||typeof i!="object")return null;const e=i;if(typeof e.item!="string"||typeof e.count!="number"||e.count<=0)return null;const t={item:e.item,count:Math.floor(e.count)};return typeof e.durability=="number"&&(t.durability=e.durability),t}function Dh(i,e){const t=Array.isArray(i)?i:[],n=[];for(let r=0;r<e;r++)n.push(Sy(t[r]));return n}function $o(i){return typeof i=="number"&&Number.isFinite(i)&&i>0?i:0}function Zo(i,e,t){return`${i},${e},${t}`}function wy(i){return i==="furnace"?gy():{kind:"chest",slots:new Array(Lf).fill(null)}}class Oa{constructor(){P(this,"states",new Map)}get size(){return this.states.size}get(e,t,n){return this.states.get(Zo(e,t,n))}open(e,t,n,r){const s=Zo(t,n,r),a=this.states.get(s);if(a&&a.kind===e)return a;const o=wy(e);return this.states.set(s,o),o}remove(e,t,n){const r=Zo(e,t,n),s=this.states.get(r);return s?(this.states.delete(r),s.slots.filter(a=>a!==null)):[]}*furnaces(){for(const[e,t]of this.states){if(t.kind!=="furnace")continue;const[n,r,s]=e.split(",").map(Number);yield[n,r,s,t]}}toJSON(){return[...this.states.entries()].sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>({key:e,state:JSON.parse(JSON.stringify(t))}))}static fromJSON(e){const t=new Oa;if(!Array.isArray(e))return t;for(const n of e){if(!n||typeof n!="object")continue;const{key:r,state:s}=n;if(typeof r!="string"||!/^-?\d+,-?\d+,-?\d+$/.test(r)||!s||typeof s!="object")continue;const a=s;a.kind==="chest"?t.states.set(r,{kind:"chest",slots:Dh(a.slots,Lf)}):a.kind==="furnace"&&t.states.set(r,{kind:"furnace",slots:Dh(a.slots,3),burnLeft:$o(a.burnLeft),burnTotal:$o(a.burnTotal),progress:$o(a.progress)})}return t}}const Ey=.4,Ty=.75,Nh=.125;function Ay(i,e){const t=gt(i);if(t.drops==="none")return[];if(t.drops==="self"){const r=Bc(i);return r?[{item:r,count:1}]:[]}const n=[];for(const r of t.drops){if(r.chance!==void 0&&e.next()>=r.chance)continue;const s=e.intRange(r.min,r.max);s>0&&Vi(r.item)&&n.push({item:r.item,count:s})}return n}class Ry{constructor(){P(this,"drops",[])}spawn(e,t,n,r,s=2.5,a=Ey){if(e.count<=0)return;const o={item:e.item,count:e.count,x:t,y:n,z:r,vy:s,age:0,pickupDelay:a};e.durability!==void 0&&(o.durability=e.durability),this.drops.push(o)}tick(e,t,n,r){for(const s of this.drops)s.age+=t,s.pickupDelay=Math.max(0,s.pickupDelay-t),!(n&&s.pickupDelay<=0&&this.attract(s,n,t))&&this.fall(e,s,t);this.merge();for(let s=this.drops.length-1;s>=0;s--){const a=this.drops[s];if(a.age>=Qv){this.drops.splice(s,1);continue}if(!n||a.pickupDelay>0)continue;const o=a.x-n.x,c=a.y-(n.y+Ia/2),l=a.z-n.z;if(o*o+c*c+l*l>Mh*Mh)continue;const u={item:a.item,count:a.count};a.durability!==void 0&&(u.durability=a.durability);const d=r(u);d?a.count=d.count:this.drops.splice(s,1)}}clear(){this.drops.length=0}attract(e,t,n){const r=t.x-e.x,s=t.y+Ia/2-e.y,a=t.z-e.z,o=Math.hypot(r,s,a);if(o>sb||o<1e-6)return!1;const c=Math.min(o,ab*n)/o;return e.x+=r*c,e.y+=s*c,e.z+=a*c,e.vy=0,!0}fall(e,t,n){t.vy=Math.max(Nc,t.vy+Dr*n);const r=t.y+t.vy*n,s=Math.floor(r-Nh);if(t.vy<=0&&Jt(e.getBlock(Math.floor(t.x),s,Math.floor(t.z)))){t.y=s+1+Nh,t.vy=0;return}t.y=r}merge(){for(let e=0;e<this.drops.length;e++){const t=this.drops[e];if(!(Nr(t.item)>0))for(let n=this.drops.length-1;n>e;n--){const r=this.drops[n];if(r.item!==t.item||Math.hypot(t.x-r.x,t.y-r.y,t.z-r.z)>Ty)continue;const s=Ss(t.item)-t.count;if(s<=0)break;const a=Math.min(s,r.count);t.count+=a,t.age=Math.min(t.age,r.age),r.count-=a,r.count<=0&&this.drops.splice(n,1)}}}}const Cy=4,Ly=.6,Py=.25,Iy=.3,Dy={tree_sable:{log:L.LOG,leaves:L.LEAVES,shape:"round",minTrunk:4,maxTrunk:5},tree_pine:{log:L.LOG_PINE,leaves:L.LEAVES_PINE,shape:"cone",minTrunk:6,maxTrunk:8},tree_dune:{log:L.LOG_DUNE,leaves:L.LEAVES_DUNE,shape:"flat",minTrunk:3,maxTrunk:4}};function Wc(i){const e=gt(i).growth;return e!==void 0&&e.crop==="wheat"}function Ny(i,e,t,n,r=Cy){for(let s=0;s<=1;s++)for(let a=-r;a<=r;a++)for(let o=-r;o<=r;o++)if(i.getBlock(e+o,t+s,n+a)===L.WATER)return!0;return!1}function Uy(i,e,t,n){const r=i.getBlock(e,t,n);if(r!==L.FARMLAND&&r!==L.FARMLAND_WET)return r;if(Jt(i.getBlock(e,t+1,n)))return i.setBlock(e,t,n,L.DIRT),L.DIRT;const s=Ny(i,e,t,n)?L.FARMLAND_WET:L.FARMLAND;return s!==r&&i.setBlock(e,t,n,s),s}function Xc(i,e,t,n,r=1){let s=i.getBlock(e,t,n),a=!1;for(let o=0;o<r;o++){const c=gt(s).growth?.next;if(c==null)break;s=c,a=!0}return a&&i.setBlock(e,t,n,s),a}function Fy(i,e,t,n,r){return!Wc(i.getBlock(e,t,n))||i.getBlock(e,t-1,n)!==L.FARMLAND_WET||r.next()>=Ly?!1:Xc(i,e,t,n)}function ts(i,e,t,n,r){if(t<1||t>=Ze)return;const s=i.getBlock(e,t,n);(s===L.AIR||s===L.TALL_GRASS||gt(s).render==="cross")&&i.setBlock(e,t,n,r)}function Pf(i,e,t,n,r){const s=gt(i.getBlock(e,t,n)),a=s.saplingOf?Dy[s.saplingOf]:void 0;if(!a)return!1;const o=r.intRange(a.minTrunk,a.maxTrunk);if(t+o+3>=Ze)return!1;for(let l=1;l<=o+1;l++){const u=i.getBlock(e,t+l,n);if(u!==L.AIR&&gt(u).render!=="cross")return!1}i.setBlock(e,t,n,a.log);for(let l=1;l<o;l++)i.setBlock(e,t+l,n,a.log);const c=t+o;if(a.shape==="round")for(let l=-2;l<=1;l++){const u=l<=-1?2:1;for(let d=-u;d<=u;d++)for(let h=-u;h<=u;h++)u===2&&Math.abs(d)===2&&Math.abs(h)===2||ts(i,e+d,c+l,n+h,a.leaves)}else if(a.shape==="cone"){let l=0;for(let u=c;u>=t+2;u--){for(let d=-l;d<=l;d++)for(let h=-l;h<=l;h++)Math.abs(d)+Math.abs(h)>l+1||ts(i,e+d,u,n+h,a.leaves);l=(l+1)%3}}else{for(let l=-2;l<=2;l++)for(let u=-2;u<=2;u++)Math.abs(l)===2&&Math.abs(u)===2||ts(i,e+l,c,n+u,a.leaves);for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)ts(i,e+l,c+1,n+u,a.leaves)}return ts(i,e,c+1,n,a.leaves),!0}function ky(i,e,t,n,r){const s=i.getBlock(e,t,n);return Wc(s)||s===L.DEWBERRY_EMPTY?Xc(i,e,t,n,r.intRange(1,2)):gt(s).saplingOf?r.next()<.45?Pf(i,e,t,n,r):!0:!1}function Oy(i,e,t,n,r){const s=i.getBlock(e,t,n);if(s===L.FARMLAND||s===L.FARMLAND_WET){Uy(i,e,t,n);return}if(Wc(s)){Fy(i,e,t,n,r);return}if(s===L.DEWBERRY_EMPTY){r.next()<Iy&&Xc(i,e,t,n);return}gt(s).saplingOf&&r.next()<Py&&Pf(i,e,t,n,r)}const By={[wf]:[1,0,0],[Ef]:[-1,0,0],[xs]:[0,1,0],[zc]:[0,-1,0],[to]:[0,0,1],[Gc]:[0,0,-1]},zy={farmland_wet:"farmland"};function Gy(i){return i==="seeds"?L.WHEAT_0:i==="water_bucket"?L.WATER:Mf(i)?yf(i):-1}function If(i){return ub.has(i)}function Df(i){if(i.id!==L.AIR&&If(i.id))return{x:i.x,y:i.y,z:i.z};const[e,t,n]=By[i.face]??[0,1,0];return{x:i.x+e,y:i.y+t,z:i.z+n}}function Hy(i,e){const t=of/2;return i.x<e.x+t&&i.x+1>e.x-t&&i.z<e.z+t&&i.z+1>e.z-t&&i.y<e.y+Ia&&i.y+1>e.y}function Vy(i){const e=gt(i).name;return zy[e]??e}function Nf(i,e,t){const n=gt(t),r=i.getBlock(e.x,e.y-1,e.z);return cb.has(t)&&t!==L.DEWBERRY_EMPTY?r===L.FARMLAND||r===L.FARMLAND_WET?null:"wrong-soil":n.plantedOn?n.plantedOn.includes(Vy(r))?null:"wrong-soil":n.needsSupport&&!Jt(r)?"no-support":null}function Wy(i,e,t,n){const r=Gy(t);if(r<0||r===L.AIR)return{ok:!1,reason:"not-placeable"};const s=Df(e);if(s.y<1||s.y>=Ze)return{ok:!1,reason:"out-of-world"};if(!If(i.getBlock(s.x,s.y,s.z)))return{ok:!1,reason:"occupied"};const a=Nf(i,s,r);if(a)return{ok:!1,reason:a};if(Jt(r)&&Hy(s,n))return{ok:!1,reason:"player"};i.setBlock(s.x,s.y,s.z,r);const o=t==="water_bucket"?{item:"bucket",count:1}:null;return{ok:!0,x:s.x,y:s.y,z:s.z,blockId:r,give:o}}function Xy(i,e,t){if(Ei(t)?.kind==="hoe"){const n=i.getBlock(e.x,e.y+1,e.z);return(e.id===L.GRASS||e.id===L.DIRT)&&!Jt(n)?(i.setBlock(e.x,e.y,e.z,L.FARMLAND),{ok:!0,x:e.x,y:e.y,z:e.z,consume:!1,give:null,wear:1}):{ok:!1}}if(t==="bucket"){const n=Df(e);return i.getBlock(n.x,n.y,n.z)!==L.WATER?{ok:!1}:(i.setBlock(n.x,n.y,n.z,L.AIR),{ok:!0,...n,consume:!0,give:{item:"water_bucket",count:1},wear:0})}return{ok:!1}}function Ky(i,e,t){const n=i.getBlock(t.x,t.y,t.z);switch(gt(n).interactive){case"door":{const r=n===L.DOOR_CLOSED;return i.setBlock(t.x,t.y,t.z,r?L.DOOR_OPEN:L.DOOR_CLOSED),{kind:"door",open:r}}case"crafting":return{kind:"crafting"};case"chest":return{kind:"container",state:e.open("chest",t.x,t.y,t.z),at:t};case"furnace":return{kind:"container",state:e.open("furnace",t.x,t.y,t.z),at:t};case"fume":return{kind:"fume",at:t};case"bed":{const r={x:t.x+.5,y:t.y+1,z:t.z+.5};return i.isNight?(i.skipToMorning(),{kind:"bed",slept:!0,spawn:r}):{kind:"bed",slept:!1,spawn:r}}default:return null}}function qy(i,e,t,n){const r=[];let s=t+1;for(let a=0;a<8;a++,s++){const o=i.getBlock(e,s,n),c=gt(o);if(!c.needsSupport&&!c.plantedOn||!Nf(i,{x:e,y:s,z:n},o))break;i.setBlock(e,s,n,L.AIR),r.push({x:e,y:s,z:n,id:o})}return r}const Jo=["head","chest","legs","feet"],Yy=20;function $y(i,e,t){if(i<=0||t<=0)return 0;const n=Math.max(i/5,i-t/(e+8));return t*(Math.max(0,Math.min(Yy,n))/25)}class Ba{constructor(){P(this,"slots",Jo.map(()=>null))}get points(){let e=0;for(const t of this.slots)t&&(e+=sa(t.item)?.points??0);return e}get toughness(){let e=0;for(const t of this.slots)t&&(e+=sa(t.item)?.toughness??0);return e}accepts(e,t){return sa(t.item)?.slot===Jo[e]}wear(){for(let e=0;e<this.slots.length;e++){const t=this.slots[e];if(!t)continue;const n=Nr(t.item);if(n<=0)continue;const r=(t.durability??n)-1;this.slots[e]=r<=0?null:{item:t.item,count:1,durability:r}}}clear(){for(let e=0;e<this.slots.length;e++)this.slots[e]=null}toJSON(){return{slots:this.slots.map(e=>e?e.durability===void 0?{item:e.item,count:1}:{item:e.item,count:1,durability:e.durability}:null)}}static fromJSON(e){const t=new Ba;if(!e||typeof e!="object")return t;const n=e.slots;if(!Array.isArray(n))return t;for(let r=0;r<t.slots.length;r++){const s=n[r];if(!s||typeof s.item!="string")continue;const a=sa(s.item);if(!a||a.slot!==Jo[r])continue;const o=typeof s.durability=="number"&&Number.isFinite(s.durability)?Math.max(1,Math.min(a.durability,Math.floor(s.durability))):void 0;t.slots[r]=o===void 0?{item:s.item,count:1}:{item:s.item,count:1,durability:o}}return t}}function gc(i,e,t){return Number.isFinite(i)?Math.max(e,Math.min(t,Math.floor(i))):e}function Qo(i){const e=Vi(i);return e?e.tool?qv:e.stackSize:Uc}function Ln(i,e,t){const n=Nr(i);if(n<=0)return{item:i,count:e};const r=t===void 0?n:gc(t,1,n);return{item:i,count:e,durability:r}}function Uh(i){return Ln(i.item,i.count,i.durability)}class za{constructor(){P(this,"slots");P(this,"hotbarIndex");this.slots=new Array(Kv).fill(null),this.hotbarIndex=0}get selected(){return this.slots[this.hotbarIndex]??null}get selectedIndex(){return this.hotbarIndex}set selectedIndex(e){this.hotbarIndex=gc(e,0,Kt-1)}add(e){if(!Number.isFinite(e.count)||e.count<=0)return null;const t=Qo(e.item),n=Nr(e.item)>0;let r=Math.floor(e.count);if(!n)for(let s=0;s<this.slots.length&&r>0;s++){const a=this.slots[s];if(!a||a.item!==e.item)continue;const o=t-a.count;if(o<=0)continue;const c=Math.min(o,r);this.slots[s]={item:a.item,count:a.count+c},r-=c}for(let s=0;s<this.slots.length&&r>0;s++){if(this.slots[s]!==null)continue;const a=Math.min(t,r);this.slots[s]=Ln(e.item,a,e.durability),r-=a}return r<=0?null:Ln(e.item,r,e.durability)}removeAt(e,t){const n=this.stackAt(e);if(!n||!Number.isFinite(t)||t<=0)return null;const r=Math.min(Math.floor(t),n.count);return r<=0?null:(this.slots[e]=r===n.count?null:Ln(n.item,n.count-r,n.durability),Ln(n.item,r,n.durability))}swap(e,t){if(!this.inBounds(e)||!this.inBounds(t)||e===t)return!1;const n=this.slots[e];return this.slots[e]=this.slots[t],this.slots[t]=n,!0}split(e){const t=this.stackAt(e);if(!t||t.count<2)return null;let n=-1;for(let a=0;a<this.slots.length;a++)if(a!==e&&this.slots[a]===null){n=a;break}if(n<0)return null;const r=Math.floor(t.count/2),s=Ln(t.item,r,t.durability);return this.slots[e]=Ln(t.item,t.count-r,t.durability),this.slots[n]=s,s}moveTo(e,t){if(!this.inBounds(e)||!this.inBounds(t)||e===t)return!1;const n=this.slots[e];if(!n)return!1;const r=this.slots[t];if(!r)return this.slots[t]=Uh(n),this.slots[e]=null,!0;if(r.item!==n.item)return!1;const s=Qo(r.item)-r.count;if(s<=0)return!1;const a=Math.min(s,n.count);return this.slots[t]=Ln(r.item,r.count+a,r.durability),this.slots[e]=a===n.count?null:Ln(n.item,n.count-a,n.durability),!0}count(e){let t=0;for(const n of this.slots)n&&n.item===e&&(t+=n.count);return t}consume(e,t){if(!Number.isFinite(t))return!1;const n=Math.floor(t);if(n<=0)return!0;if(this.count(e)<n)return!1;let r=n;for(let s=0;s<this.slots.length&&r>0;s++){const a=this.slots[s];if(!a||a.item!==e)continue;const o=Math.min(a.count,r);this.slots[s]=o===a.count?null:Ln(a.item,a.count-o,a.durability),r-=o}return!0}damage(e,t=1){const n=this.stackAt(e);if(!n||!Number.isFinite(t)||t<=0)return!1;const r=Nr(n.item);if(r<=0)return!1;const s=(n.durability??r)-Math.floor(t);return s<=0?(this.slots[e]=null,!0):(this.slots[e]={item:n.item,count:n.count,durability:s},!1)}toJSON(){return{slots:this.slots.map(e=>e?Uh(e):null),hotbarIndex:this.hotbarIndex}}static fromJSON(e){const t=new za,n=Array.isArray(e?.slots)?e.slots:[];for(let r=0;r<t.slots.length;r++){const s=n[r];if(!s||typeof s.item!="string"||typeof s.count!="number")continue;const a=Math.min(Math.floor(s.count),Qo(s.item));if(a<=0)continue;const o=typeof s.durability=="number"?s.durability:void 0;t.slots[r]=Ln(s.item,a,o)}return t.hotbarIndex=gc(e?.hotbarIndex??0,0,Kt-1),t}stackAt(e){return this.inBounds(e)?this.slots[e]:null}inBounds(e){return Number.isInteger(e)&&e>=0&&e<this.slots.length}}const Zy=[{item:"bread",min:1,max:3,chance:.9},{item:"coal",min:2,max:6,chance:.8},{item:"stick",min:3,max:8,chance:.7},{item:"arrow",min:4,max:10,chance:.5},{item:"leather",min:1,max:2,chance:.4},{item:"ferrite_ingot",min:1,max:2,chance:.25},{item:"apple",min:1,max:2,chance:.35},{item:"torch",min:2,max:4,chance:.3}];function Jy(i){const e=[];for(const t of Zy){if(i.next()>=t.chance)continue;const n=i.intRange(t.min,t.max);n>0&&e.push({item:t.item,count:n})}return e}const Qy=.3,jy=5,eM=.25;class tM{constructor(){P(this,"list",[])}get count(){return this.list.length}shoot(e,t,n,r,s=!1){const a=Math.hypot(t.x,t.y,t.z)||1,o={x:e.x,y:e.y,z:e.z,vx:t.x/a*n,vy:t.y/a*n,vz:t.z/a*n,damage:r,life:jy,hostile:s};return this.list.push(o),o}tick(e,t,n){const r=[];for(let s=this.list.length-1;s>=0;s--){const a=this.list[s];if(a.life-=t,a.life<=0){this.list.splice(s,1);continue}a.vy+=Dr*Qy*t;let o=Math.hypot(a.vx,a.vy,a.vz)*t;const c=Math.hypot(a.vx,a.vy,a.vz)||1,l={x:a.vx/c,y:a.vy/c,z:a.vz/c};let u=null;for(;o>0&&!u;){const d=Math.min(eM,o);if(o-=d,n(a,l,d)){u={x:a.x,y:a.y,z:a.z,blocked:!1};break}a.x+=l.x*d,a.y+=l.y*d,a.z+=l.z*d,Jt(e.getBlock(Math.floor(a.x),Math.floor(a.y),Math.floor(a.z)))&&(u={x:a.x,y:a.y,z:a.z,blocked:!0})}u&&(r.push(u),this.list.splice(s,1))}return r}clear(){this.list.length=0}}const Fh=1.5,nM=5;function Uf(i,e){const t=gt(i);if(t.hardness<0)return"unbreakable";const n=e?Ei(e):void 0,r=!!n&&t.tool!==null&&n.kind===t.tool;return r&&n.tier<t.tier?"blocked":r?"fast":"slow"}function Ff(i,e){return gt(i).tier<=0?!0:Uf(i,e)==="fast"}function iM(i,e){const t=gt(i),n=Uf(i,e);if(n==="unbreakable"||n==="blocked")return Number.POSITIVE_INFINITY;if(t.hardness===0)return 0;if(n==="fast"){const s=Ei(e??"")?.efficiency??1;return t.hardness*Fh/s}const r=Ff(i,e)?Fh:nM;return t.hardness*r}function rM(i,e){return!e||!Ei(e)?0:gt(i).hardness>0?1:0}class sM{constructor(){P(this,"target",null);P(this,"progress",0);P(this,"blocked",!1)}reset(){this.target=null,this.progress=0,this.blocked=!1}tick(e,t,n,r,s){if(!t)return this.reset(),null;const a=e.getBlock(t.x,t.y,t.z);this.target!==null&&this.target.x===t.x&&this.target.y===t.y&&this.target.z===t.z&&this.target.id===a||(this.target={x:t.x,y:t.y,z:t.z,id:a},this.progress=0,this.blocked=!1);const o=s&&gt(a).hardness>=0?0:iM(a,n);if(!Number.isFinite(o)){const c=!this.blocked;return this.blocked=!0,c?{kind:"blocked",x:t.x,y:t.y,z:t.z,id:a}:null}return this.progress=o<=0?1:this.progress+r/o,this.progress<1?null:(e.setBlock(t.x,t.y,t.z,0),this.reset(),{kind:"broken",x:t.x,y:t.y,z:t.z,id:a,harvest:!s&&Ff(a,n),wear:s?0:rM(a,n)})}}const aM=10,oM=50,lM=100;class cM{constructor(e){P(this,"blocks",0);P(this,"kills",0);P(this,"days",0);P(this,"startTicks",0);this.dayTicks=e}reset(e=0){this.blocks=0,this.kills=0,this.days=0,this.startTicks=e}blockBroken(){this.blocks++}kill(){this.kills++}update(e){this.days=Math.max(0,Math.floor((e-this.startTicks)/this.dayTicks))}get value(){return this.blocks*aM+this.kills*oM+this.days*lM}}const kh=89*Math.PI/180,jo=1e-6,el=Math.PI*2;function uM(i){return((i+Math.PI)%el+el)%el-Math.PI}function hM(i){return Math.min(kh,Math.max(-kh,i))}function oa(i,e,t,n){const r=1-Math.pow(t,n*_s);return i+(e-i)*r}class dM{constructor(e,t,n={}){P(this,"state");P(this,"canFly");this.world=e,this.canFly=n.canFly??!1,this.state={position:{x:t.x,y:t.y,z:t.z},velocity:{x:0,y:0,z:0},yaw:0,pitch:0,onGround:!1,inWater:!1,flying:!1,sprinting:!1}}spawnAt(e){const{position:t,velocity:n}=this.state;t.x=e.x,t.y=e.y,t.z=e.z,n.x=0,n.y=0,n.z=0,this.state.onGround=!1,this.state.inWater=!1,this.state.flying=!1,this.state.sprinting=!1}look(e,t){this.state.yaw=uM(this.state.yaw+e),this.state.pitch=hM(this.state.pitch+t)}eyePosition(){const{x:e,y:t,z:n}=this.state.position;return{x:e,y:t+Ov,z:n}}lookDirection(){const{yaw:e,pitch:t}=this.state,n=Math.cos(t);return{x:-Math.sin(e)*n,y:Math.sin(t),z:-Math.cos(e)*n}}move(e,t){if(!(t>0))return;let n=t;for(;n>jo;){const r=Math.min(n,rb);this.step(e,r),n-=r}}step(e,t){const n=this.state,{position:r,velocity:s}=n;if(this.world.isBlockLoaded&&!this.world.isBlockLoaded(Math.floor(r.x),Math.floor(r.z))){s.x=0,s.y=0,s.z=0;return}n.flying=this.canFly&&e.fly;let a=e.forward,o=e.strafe;const c=Math.hypot(a,o);c>1&&(a/=c,o/=c),n.sprinting=e.sprint&&a>0&&!e.sneak&&!n.inWater;let l=Bv;n.flying?l=xh:n.inWater?l=ra:n.sprinting&&(l=zv),e.sneak&&!n.flying&&(l*=tb);const u=Math.sin(n.yaw),d=Math.cos(n.yaw),h=(-u*a+d*o)*l,p=(-d*a-u*o)*l;let g=nb;if(n.flying||n.onGround?g=vh:n.inWater&&(g=Wo),s.x=oa(s.x,h,g,t),s.z=oa(s.z,p,g,t),n.flying){const A=(e.jump?1:0)-(e.sneak?1:0);s.y=oa(s.y,A*xh,vh,t)}else n.inWater?(s.y+=Dr*ib*t,e.jump&&(s.y=oa(s.y,ra,Wo,t)),s.y*=Math.pow(Wo,t*_s),s.y=Math.min(ra,Math.max(-ra,s.y))):(e.jump&&n.onGround&&(s.y=Gv,n.onGround=!1),s.y+=Dr*t,s.y*=Math.pow(Hv,t*_s),s.y=Math.max(Nc,s.y));const x=s.x*t,f=s.y*t,m=s.z*t,M=Sf(this.world,r.x,r.y,r.z,x,f,m,{stepHeight:n.onGround&&!n.flying?lf:0});Math.abs(M.x-r.x)+jo<Math.abs(x)&&(s.x=0),Math.abs(M.z-r.z)+jo<Math.abs(m)&&(s.z=0),(M.onGround&&s.y<0||M.hitCeiling&&s.y>0)&&(s.y=0),r.x=M.x,r.y=M.y,r.z=M.z,n.onGround=M.onGround,n.inWater=M.inWater}}const Oh=1,fM=5,pM=2,Bh=1,mM=1,zh=4,gM=17,Gh=4,_M=3,tl=4,xM=.01,vM=.05,bM=.2,nl=5,yM=-16;function gi(i,e,t){return Math.min(t,Math.max(e,i))}function ns(i,e){return typeof i=="number"&&Number.isFinite(i)?i:e}function MM(i){return i<=bh?0:Math.ceil((i-bh)*Vv)}class Ga{constructor(){P(this,"health",Fi);P(this,"hunger",ki);P(this,"saturation",nl);P(this,"air",zi);P(this,"exhaustion",0);P(this,"armorPoints",0);P(this,"armorToughness",0);P(this,"lastDamage",null);P(this,"peakY",null);P(this,"drownTimer",0);P(this,"starveTimer",0);P(this,"regenTimer",0)}get dead(){return this.health<=0}damage(e,t){if(this.dead||e<=0)return{amount:0,source:t,died:!1};const n=t==="mob"||t==="fall"?$y(this.armorPoints,this.armorToughness,e):0,r=Math.round((e-n)*10)/10;this.health=Math.max(0,this.health-r),this.lastDamage=t;const s={amount:r,source:t,died:this.dead};return n>0&&(s.absorbed=n),s}heal(e){this.dead||(this.health=gi(this.health+e,0,Fi))}canEat(e){return!this.dead&&Da(e)!==void 0&&this.hunger<ki}eat(e){const t=Da(e);return!t||!this.canEat(e)?!1:(this.hunger=gi(this.hunger+t.hunger,0,ki),this.saturation=gi(this.saturation+t.saturation,0,this.hunger),!0)}addExhaustion(e){for(this.exhaustion+=e;this.exhaustion>=tl;)this.exhaustion-=tl,this.saturation>0?this.saturation=Math.max(0,this.saturation-1):this.hunger=Math.max(0,this.hunger-1)}tick(e,t){const n=[];if(this.dead||e<=0)return n;const r=a=>{a.amount>0&&n.push(a)};if(t.y<yM)return r(this.damage(this.health,"void")),n;if(t.flying||t.inWater?this.peakY=null:t.onGround?(this.peakY!==null&&r(this.damage(MM(this.peakY-t.y),"fall")),this.peakY=null):this.peakY=this.peakY===null?t.y:Math.max(this.peakY,t.y),t.headInWater){const a=Math.max(0,e-this.air/Oh);if(this.air=Math.max(0,this.air-Oh*e),a>0)for(this.drownTimer+=a;this.drownTimer>=Bh&&!this.dead;)this.drownTimer-=Bh,r(this.damage(pM,"drown"))}else this.air=Math.min(zi,this.air+fM*e),this.drownTimer=0;let s=xM;if(t.moving&&(s+=t.sprinting?bM:vM),this.addExhaustion(s*e),this.hunger<=0)for(this.starveTimer+=e;this.starveTimer>=zh&&!this.dead;)this.starveTimer-=zh,r(this.damage(mM,"starve"));else this.starveTimer=0;if(this.hunger>gM&&this.health<Fi&&!this.dead)for(this.regenTimer+=e;this.regenTimer>=Gh&&this.health<Fi;)this.regenTimer-=Gh,this.heal(1),this.addExhaustion(_M);else this.regenTimer=0;return n}respawn(){this.health=yh,this.hunger=ki,this.saturation=nl,this.air=zi,this.exhaustion=0,this.lastDamage=null,this.peakY=null,this.drownTimer=0,this.starveTimer=0,this.regenTimer=0}toJSON(){return{health:this.health,hunger:this.hunger,saturation:this.saturation,air:this.air,exhaustion:this.exhaustion}}static fromJSON(e){const t=new Ga;if(!e||typeof e!="object")return t;const n=e;return t.health=gi(ns(n.health,Fi),0,Fi),t.health<=0&&(t.health=yh),t.hunger=gi(ns(n.hunger,ki),0,ki),t.saturation=gi(ns(n.saturation,nl),0,t.hunger),t.air=gi(ns(n.air,zi),0,zi),t.exhaustion=gi(ns(n.exhaustion,0),0,tl),t}}function SM(i){const e=[];for(let t=0;t<i.slots.length;t++){const n=i.slots[t];n&&(e.push(n),i.slots[t]=null)}return e}class qn extends Error{}const wM=/^-?\d+,-?\d+$/;function kf(i){const e=[];let t=0;for(;t<i.length;){const n=i[t];let r=1;for(;t+r<i.length&&i[t+r]===n&&r<255;)r++;e.push(r,n),t+=r}return Uint8Array.from(e)}function EM(i,e){if(i.length%2!==0)throw new qn("Corrupt chunk data");const t=new Uint8Array(e);let n=0;for(let r=0;r<i.length;r+=2){const s=i[r];if(s===0||n+s>e)throw new qn("Corrupt chunk data");t.fill(i[r+1],n,n+s),n+=s}if(n!==e)throw new qn("Corrupt chunk data");return t}function Of(i){let e="";for(let t=0;t<i.length;t+=32768)e+=String.fromCharCode(...i.subarray(t,t+32768));return btoa(e)}function TM(i){let e;try{e=atob(i)}catch{throw new qn("Corrupt chunk data")}const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}class AM{constructor(){P(this,"cache",new Map);P(this,"encoded",0)}encode(e,t,n){const r=this.cache.get(e);if(r&&r.revision===t)return r.text;const s=Of(kf(n));return this.cache.set(e,{revision:t,text:s}),this.encoded++,s}get encodedCount(){return this.encoded}retain(e){const t=new Set(e);for(const n of[...this.cache.keys()])t.has(n)||this.cache.delete(n)}}function RM(i,e){const t={};for(const n of[...i.chunks.keys()].sort()){const r=i.chunks.get(n);r&&(t[n]=e?e(n,r):Of(kf(r)))}return{version:Fv,seed:i.seed>>>0,mode:i.mode,time:Math.max(0,Math.floor(i.time)),player:i.player,stats:i.stats,inventory:i.inventory,armor:i.armor??null,containers:i.containers,entities:i.entities,chunks:t}}function Sr(i){return typeof i=="number"&&Number.isFinite(i)}function CM(i){if(!i||typeof i!="object")throw new qn("Missing player");const e=i;if(![e.x,e.y,e.z].every(Sr))throw new qn("Invalid player position");const t=e.respawn,n=t&&[t.x,t.y,t.z].every(Sr)?{x:t.x,y:t.y,z:t.z}:null;return{x:e.x,y:e.y,z:e.z,yaw:Sr(e.yaw)?e.yaw:0,pitch:Sr(e.pitch)?e.pitch:0,respawn:n}}function LM(i){if(!i||typeof i!="object")throw new qn("Save is not an object");const e=i;switch(e.version){case 1:{if(!Sr(e.seed))throw new qn("Invalid seed");const t={};if(e.chunks&&typeof e.chunks=="object")for(const[n,r]of Object.entries(e.chunks))wM.test(n)&&typeof r=="string"&&(t[n]=r);return{version:1,seed:e.seed>>>0,mode:e.mode==="creative"?"creative":"survival",time:Sr(e.time)&&e.time>=0?Math.floor(e.time):0,player:CM(e.player),stats:e.stats??null,inventory:e.inventory??null,armor:e.armor??null,containers:e.containers??[],entities:e.entities??[],chunks:t}}default:throw new qn(`Unsupported save version: ${String(e.version)}`)}}function PM(i){const e=new Map;for(const[t,n]of Object.entries(i.chunks))e.set(t,EM(TM(n),ba));return e}function IM(i,e){return`world:${i>>>0}:${e}`}async function DM(i,e,t){await i.put(e,JSON.stringify(t))}async function NM(i,e){const t=await i.get(e);if(t===null)return null;let n;try{n=JSON.parse(t)}catch{throw new qn("Save is not valid JSON")}return LM(n)}class UM{constructor(e,t){P(this,"elapsed",0);P(this,"saving",!1);this.intervalSeconds=e,this.save=t}tick(e){return this.elapsed+=e,this.elapsed<this.intervalSeconds||this.saving?!1:(this.elapsed=0,this.now(),!0)}async now(){if(!this.saving){this.saving=!0;try{await this.save()}finally{this.saving=!1}}}}const ne=Vn,FM=[[2,2],[13,2],[2,13],[13,13]];function kM(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function yt(i){return new Wi(kM(i))}function Ke(i,e,t,n){i.fillStyle=n,i.fillRect(e,t,ne,ne)}function k(i,e,t,n,r,s,a,o){const c=Math.max(0,n),l=Math.max(0,r),u=Math.min(ne,n+s),d=Math.min(ne,r+a);u<=c||d<=l||(i.fillStyle=o,i.fillRect(e+c,t+l,u-c,d-l))}function Ae(i,e,t,n,r,s){k(i,e,t,n,r,1,1,s)}function Ti(i,e,t,n,r,s){for(let a=0;a<s;a++)Ae(i,e,t,n.nextInt(ne),n.nextInt(ne),n.pick(r))}function Gr(i,e,t,n,r,s){for(let a=0;a<ne;a++)for(let o=0;o<ne;o++)n.next()<s&&Ae(i,e,t,o,a,n.pick(r))}function tn(i,e,t,n){return{name:i,draw(r,s,a){Ke(r,s,a,e),Gr(r,s,a,yt(i),t,n)}}}function is(i,e,t,n,r){return{name:i,draw(s,a,o){Ke(s,a,o,e);const c=yt(i);for(let l=0;l<4;l++){const u=l*4,d=l%2===0?0:-4;for(let h=d;h<ne;h+=8)k(s,a,o,h,u,7,3,t),k(s,a,o,h,u+2,7,1,n),c.chance(.5)&&k(s,a,o,h,u,7,1,r)}}}}function OM(i,e,t){return{name:i,draw(n,r,s){Ke(n,r,s,e);const a=yt(i);for(let o=0;o<4;o++){const c=o*4,l=o%2===0?0:-3;for(let u=l;u<ne+1;u+=7){const d=5+a.nextInt(2);k(n,r,s,u,c,d,3,a.pick(t)),k(n,r,s,u,c,d,1,a.pick(t))}}}}}function Mr(i,e,t,n,r,s){return{name:i,draw(a,o,c){Ke(a,o,c,e);const l=yt(i);Gr(a,o,c,l,t,.28);const u=4+l.nextInt(3);for(let d=0;d<u;d++){const h=1+l.nextInt(11),p=1+l.nextInt(11),g=2+l.nextInt(2),x=2+l.nextInt(2);k(a,o,c,h,p,g,x,n),k(a,o,c,h,p,g,1,r),l.chance(.5)&&Ae(a,o,c,h,p,s)}}}}function Hh(i,e,t,n,r,s){return{name:i,draw(a,o,c){Ke(a,o,c,e);const l=yt(i);Gr(a,o,c,l,t,.35);for(let u=0;u<ne;u++){const d=3+l.nextInt(3);k(a,o,c,u,0,1,d,n),Ae(a,o,c,u,d,r),l.chance(.3)&&Ae(a,o,c,u,1,s)}}}}function BM(i,e,t,n,r){return{name:i,draw(s,a,o){Ke(s,a,o,e);const c=yt(i);for(let l=0;l<4;l++){const u=l*4;k(s,a,o,0,u+3,ne,1,t);for(let d=0;d<3;d++){const h=c.nextInt(ne-3);k(s,a,o,h,u+c.nextInt(3),2+c.nextInt(3),1,c.chance(.5)?n:r)}}}}}function il(i,e,t,n){return{name:i,draw(r,s,a){Ke(r,s,a,e);const o=yt(i);for(let c=0;c<ne;c++){const l=o.next();l<.3?k(r,s,a,c,o.nextInt(8),1,6+o.nextInt(10),t):l<.55&&k(r,s,a,c,o.nextInt(10),1,4+o.nextInt(8),n)}k(r,s,a,0,0,1,ne,t),k(r,s,a,ne-1,0,1,ne,n)}}}function rl(i,e,t,n,r){return{name:i,draw(s,a,o){Ke(s,a,o,r);for(let c=0;c<ne;c++)for(let l=0;l<ne;l++){const u=l-7.5,d=c-7.5,h=Math.sqrt(u*u+d*d);h<=6.5&&(h<1.5?Ae(s,a,o,l,c,n):Ae(s,a,o,l,c,Math.floor(h)%2===0?e:t))}}}}function la(i,e,t,n){return{name:i,draw(r,s,a){Ke(r,s,a,e);const o=yt(i);for(let c=0;c<ne;c+=2)for(let l=c/2%2;l<ne;l+=2)o.chance(.75)&&k(r,s,a,l,c,2,2,t);Ti(r,s,a,o,[n],8)}}}function Vh(i,e,t,n,r){return{name:i,draw(s,a,o){Ke(s,a,o,e);const c=yt(i);for(let l=0;l<ne;l+=2)k(s,a,o,0,l,ne,1,c.chance(.5)?t:n);for(const[l,u]of FM)Ae(s,a,o,l,u,t),Ae(s,a,o,l+1,u,n);r&&Ti(s,a,o,c,[r],10)}}}function Wh(i,e,t,n,r){return{name:i,draw(s,a,o){Ke(s,a,o,e),k(s,a,o,0,0,ne,1,t),k(s,a,o,0,ne-1,ne,1,t),k(s,a,o,0,0,1,ne,t),k(s,a,o,ne-1,0,1,ne,t),k(s,a,o,2,2,1,5,n),k(s,a,o,3,2,1,3,n),k(s,a,o,11,9,1,4,n),r&&(Ae(s,a,o,11,3,r),Ae(s,a,o,10,3,r),Ae(s,a,o,12,3,r),Ae(s,a,o,11,2,r),Ae(s,a,o,11,4,r),Ae(s,a,o,4,11,r),Ae(s,a,o,3,11,r),Ae(s,a,o,5,11,r))}}}function zM(i){return{name:i,draw(e,t,n){Ke(e,t,n,"#3a6ea8");const r=yt(i);for(let s=0;s<10;s++){const a=r.nextInt(ne),o=r.nextInt(ne-6);k(e,t,n,o,a,4+r.nextInt(4),1,r.chance(.5)?"#4a80bc":"#2e5c90")}for(let s=0;s<6;s++)Ae(e,t,n,r.nextInt(ne),r.nextInt(ne),"#5a90cc")}}}function GM(i){return{name:i,draw(e,t,n){Ke(e,t,n,"#8a8378");const r=yt(i);for(let s=0;s<24;s++){const a=r.nextInt(ne),o=r.nextInt(ne);k(e,t,n,a,o,1+r.nextInt(2),1+r.nextInt(2),r.pick(["#9a938a","#6e675e","#7d766d","#a49c92"]))}}}}function HM(i){return{name:i,draw(e,t,n){Ke(e,t,n,"#d8c890"),k(e,t,n,0,2,ne,1,"#d0bc7e"),k(e,t,n,0,5,ne,2,"#e0d0a0"),k(e,t,n,0,9,ne,1,"#cbb878"),k(e,t,n,0,12,ne,2,"#d5c488"),Ti(e,t,n,yt(i),["#efe4b8"],12)}}}function VM(i){return{name:i,draw(e,t,n){Ke(e,t,n,"#3a3a3e");const r=yt(i);for(let s=0;s<16;s++)k(e,t,n,r.nextInt(14),r.nextInt(14),2+r.nextInt(2),2+r.nextInt(2),r.pick(["#2a2a2e","#4a4a50","#323236","#444448"]))}}}function WM(i){return{name:i,draw(e,t,n){Ke(e,t,n,"#a8d4f0");const r=yt(i);for(let s=0;s<9;s++)k(e,t,n,r.nextInt(8),r.nextInt(ne),4+r.nextInt(6),1,r.chance(.5)?"#c2e4f8":"#8fc0e0");Ti(e,t,n,r,["#e0f2fc"],8)}}}function XM(i){return{name:i,draw(e,t,n){Ke(e,t,n,"#1f9a90");const r=yt(i);for(let s=0;s<5;s++)k(e,t,n,1+r.nextInt(10),1+r.nextInt(10),3+r.nextInt(4),3+r.nextInt(4),r.pick(["#2ab5a8","#188a80","#35c8ba"]));Ti(e,t,n,r,["#8af0e4","#d0fff8"],10)}}}function KM(i){return{name:i,draw(e,t,n){const r=yt(i);for(let s=0;s<ne;s++)for(let a=0;a<ne;a++){const o=(a*2+s)%7,c=o<1?"#c8bef8":o<3?"#8a7ad0":o<5?"#6a5ab0":"#5a4a9a";Ae(e,t,n,a,s,c)}Ti(e,t,n,r,["#e0d8ff"],8)}}}function qM(i){return{name:i,draw(e,t,n){const r=yt(i);for(let s=0;s<ne;s++)for(let a=0;a<ne;a++){const o=(a+s)%6,c=o<1?"#f0d060":o<3?"#d4af37":o<5?"#b89028":"#c9a430";Ae(e,t,n,a,s,c)}Ti(e,t,n,r,["#ffe890"],6)}}}function YM(i){return{name:i,draw(e,t,n){Ke(e,t,n,"#ff9a30");const r=yt(i);Gr(e,t,n,r,["#ffb45a","#ff8a20","#ffd070"],.5),k(e,t,n,4,4,8,8,"#ffd060"),k(e,t,n,6,6,4,4,"#fff0c0")}}}function $M(i){return{name:i,draw(e,t,n){Ke(e,t,n,"#55585a");const r=yt(i);for(let s=0;s<4;s++){const a=s*4,o=s%2===0?0:-4;for(let c=o;c<ne;c+=8)k(e,t,n,c,a,7,3,r.chance(.5)?"#7d7d7b":"#787876"),k(e,t,n,c,a+2,7,1,"#686866")}for(let s=0;s<9;s++)k(e,t,n,r.nextInt(12),r.nextInt(12),2+r.nextInt(3),2+r.nextInt(2),r.pick(["#4a8a34","#3f7a2c","#5a9a44"]))}}}function ZM(i){return{name:i,draw(e,t,n){Ke(e,t,n,"#4a2e22");const r=yt(i);Gr(e,t,n,r,["#5a3830","#3a2218","#63382c"],.4);for(let s=0;s<6;s++){let a=r.nextInt(ne),o=r.nextInt(ne);const c=4+r.nextInt(5);for(let l=0;l<c;l++)Ae(e,t,n,a,o,r.chance(.5)?"#ff7a2f":"#ffb45a"),a+=r.nextInt(3)-1,o+=r.nextInt(2)}}}}function JM(i){return{name:i,draw(e,t,n){Ke(e,t,n,"#5a3226");const r=yt(i);for(let s=0;s<4;s++){const a=s*4,o=s%2===0?0:-4;for(let c=o;c<ne;c+=8)k(e,t,n,c,a,7,3,r.chance(.5)?"#6a3c2c":"#5f3628"),k(e,t,n,c,a+2,7,1,"#3f2418")}for(let s=0;s<4;s++){let a=r.nextInt(ne),o=r.nextInt(ne);const c=3+r.nextInt(4);for(let l=0;l<c;l++)Ae(e,t,n,a,o,r.chance(.5)?"#ff7a2f":"#ffb45a"),a+=r.nextInt(3)-1,o+=r.nextInt(2)}}}}function Xh(i,e,t,n){return{name:i,draw(r,s,a){Ke(r,s,a,e);for(const o of[2,6,10,14])k(r,s,a,0,o,ne,1,t);Ti(r,s,a,yt(i),[n],18)}}}function Kh(i,e){return{name:i,draw(t,n,r){Ke(t,n,r,"#6a6a6e");const s=yt(i);if(Gr(t,n,r,s,["#5f5f63","#757579"],.3),k(t,n,r,4,5,8,8,"#2e2e32"),k(t,n,r,5,4,6,1,"#2e2e32"),e)k(t,n,r,5,9,6,4,"#ff7a20"),k(t,n,r,6,8,4,4,"#ff9a30"),k(t,n,r,7,10,2,3,"#ffd060"),Ae(t,n,r,8,11,"#fff0b0"),Ae(t,n,r,5,8,"#ffb45a"),Ae(t,n,r,10,8,"#ffb45a");else for(let a=7;a<13;a+=2)k(t,n,r,5,a,6,1,"#1f1f23")}}}function QM(i){return{name:i,draw(e,t,n){Ke(e,t,n,"#4a9a3a");const r=yt(i);for(let s=2;s<ne;s+=4)k(e,t,n,s,0,1,ne,"#3a7e2c");for(let s=0;s<ne;s++)r.chance(.25)&&Ae(e,t,n,s,r.nextInt(ne),"#e8e0a0")}}}function ca(i,e){return{name:i,draw(t,n,r){const s=yt(i),a=e===3?"#b08830":e===2?"#7aa83c":"#5aa03c",o=e===3?"#d8b040":"#8ab040",c=3+e;for(let l=0;l<c;l++){const u=2+l*3+s.nextInt(2),d=3+e*3+s.nextInt(3),h=ne-d;k(t,n,r,u,h,1,d,a),e>=2&&(k(t,n,r,u-1,h,3,2,o),e===3&&Ae(t,n,r,u,h-1,o))}}}}function sl(i,e,t){return(n,r,s)=>{k(n,r,s,7,8,2,8,"#3f7a2c"),k(n,r,s,5,10,2,1,"#3f7a2c"),k(n,r,s,9,12,2,1,"#3f7a2c"),k(n,r,s,5,3,6,5,i),k(n,r,s,6,2,4,7,i),k(n,r,s,6,4,2,2,e),k(n,r,s,7,5,2,2,t)}}function qh(i,e,t,n){return(r,s,a)=>{k(r,s,a,7,9,2,7,n),k(r,s,a,4,5,8,4,i),k(r,s,a,5,4,6,1,i),k(r,s,a,5,5,3,1,e),Ae(r,s,a,6,6,t),Ae(r,s,a,9,6,t),Ae(r,s,a,8,7,t)}}function al(i,e,t,n){return(r,s,a)=>{k(r,s,a,7,9,2,7,i),n?(k(r,s,a,7,1,2,2,e),k(r,s,a,6,3,4,2,e),k(r,s,a,5,5,6,2,e),k(r,s,a,4,7,8,3,e),Ae(r,s,a,6,4,t),Ae(r,s,a,9,6,t),Ae(r,s,a,5,8,t)):(k(r,s,a,5,3,6,1,e),k(r,s,a,4,4,8,2,e),k(r,s,a,3,6,10,4,e),k(r,s,a,5,10,6,1,e),Ae(r,s,a,6,5,t),Ae(r,s,a,9,6,t),Ae(r,s,a,5,8,t),Ae(r,s,a,10,7,t))}}function Yh(i){return(e,t,n)=>{k(e,t,n,3,6,10,5,"#3f7a2c"),k(e,t,n,5,4,6,2,"#4a8e30"),k(e,t,n,4,11,8,2,"#356a24"),i?(Ae(e,t,n,5,7,"#4060d0"),Ae(e,t,n,6,7,"#4060d0"),Ae(e,t,n,9,8,"#6080f0"),Ae(e,t,n,10,8,"#6080f0"),Ae(e,t,n,7,10,"#4060d0"),Ae(e,t,n,8,10,"#7090ff")):(k(e,t,n,6,6,1,2,"#7a5a34"),k(e,t,n,9,7,1,2,"#7a5a34"),Ae(e,t,n,7,9,"#8a6a44"))}}function jM(i,e,t){k(i,e,t,5,0,6,2,"#d0ecfa"),k(i,e,t,6,2,4,3,"#d0ecfa"),k(i,e,t,7,5,2,5,"#d0ecfa"),k(i,e,t,7,10,1,3,"#d0ecfa"),k(i,e,t,6,2,1,4,"#ffffff"),k(i,e,t,9,1,1,4,"#a8d0e8")}function eS(i,e,t){Ke(i,e,t,"#3f8a30"),k(i,e,t,1,1,14,14,"#4a9a3a"),k(i,e,t,3,3,10,10,"#56a844"),k(i,e,t,6,6,4,4,"#66b854"),Ae(i,e,t,7,7,"#8ad078")}function tS(i,e,t){const n=[[3,9,"#4a8e30"],[5,12,"#5aa03c"],[7,10,"#3f7a2c"],[8,13,"#5aa03c"],[10,11,"#4a8e30"],[12,8,"#3f7a2c"]];for(const[r,s,a]of n)k(i,e,t,r,ne-s,1,s,a)}function nS(i,e,t){k(i,e,t,7,10,1,6,"#7a5a34"),k(i,e,t,3,8,1,4,"#6a4c2a"),k(i,e,t,11,7,1,5,"#6a4c2a"),k(i,e,t,5,5,1,4,"#7a5a34"),k(i,e,t,9,4,1,5,"#7a5a34"),k(i,e,t,6,4,1,3,"#8a6a44"),k(i,e,t,10,5,1,3,"#8a6a44")}function iS(i,e,t){k(i,e,t,7,7,2,9,"#7a5a34"),k(i,e,t,7,7,1,9,"#8a6a44"),k(i,e,t,6,3,4,4,"#ff9a30"),k(i,e,t,7,2,2,3,"#ffd060"),k(i,e,t,7,1,2,1,"#fff0b0"),Ae(i,e,t,6,4,"#ffc860"),Ae(i,e,t,9,4,"#ff7a20")}function rS(i,e,t){k(i,e,t,7,8,2,8,"#9adfd8"),k(i,e,t,4,4,8,4,"#5ec4d4"),k(i,e,t,5,3,6,1,"#5ec4d4"),k(i,e,t,5,5,6,2,"#7ad8e4"),Ae(i,e,t,6,5,"#c8f6ff"),Ae(i,e,t,9,6,"#c8f6ff"),Ae(i,e,t,7,6,"#e6fbff"),Ae(i,e,t,7,12,"#7ad8e4")}function sS(i,e,t){Ke(i,e,t,"#5f5f63"),k(i,e,t,1,1,14,14,"#4a4a4e"),k(i,e,t,2,2,12,12,"#5a5a5e"),k(i,e,t,6,6,4,4,"#3a3a3e")}function aS(i,e,t){Ke(i,e,t,"#6a6a6e"),k(i,e,t,0,0,ne,1,"#5a5a5e"),k(i,e,t,0,5,ne,1,"#565656"),k(i,e,t,0,10,ne,1,"#565656"),k(i,e,t,3,3,10,2,"#4a4a4e"),k(i,e,t,3,12,10,2,"#4a4a4e")}function oS(i,e,t){Ke(i,e,t,"#b08c54"),k(i,e,t,0,5,ne,1,"#6e4f2e"),k(i,e,t,0,10,ne,1,"#6e4f2e"),k(i,e,t,5,0,1,ne,"#6e4f2e"),k(i,e,t,10,0,1,ne,"#6e4f2e"),k(i,e,t,1,1,3,3,"#c0a070"),k(i,e,t,11,11,4,4,"#9a7a48")}function lS(i,e,t){Ke(i,e,t,"#a8804c"),k(i,e,t,0,5,ne,1,"#8a6839"),k(i,e,t,0,11,ne,1,"#8a6839"),k(i,e,t,2,6,12,6,"#7a5a34"),k(i,e,t,3,7,10,1,"#b0b0b8"),k(i,e,t,12,6,2,3,"#6e4f2e")}function cS(i,e,t){Ke(i,e,t,"#b08c54"),k(i,e,t,0,5,ne,1,"#8a6839"),k(i,e,t,0,11,ne,1,"#8a6839"),k(i,e,t,2,3,5,4,"#9a7a48"),k(i,e,t,9,3,5,4,"#9a7a48"),k(i,e,t,2,3,5,1,"#6e4f2e"),k(i,e,t,9,3,5,1,"#6e4f2e"),Ae(i,e,t,4,5,"#d8c070"),Ae(i,e,t,11,5,"#d8c070")}function uS(i,e,t){Ke(i,e,t,"#a8804c"),k(i,e,t,0,0,ne,1,"#6e4f2e"),k(i,e,t,0,ne-1,ne,1,"#6e4f2e"),k(i,e,t,0,0,1,ne,"#6e4f2e"),k(i,e,t,ne-1,0,1,ne,"#6e4f2e"),k(i,e,t,0,7,ne,1,"#8a6839"),k(i,e,t,1,1,3,1,"#c8a06a")}function hS(i,e,t){Ke(i,e,t,"#a8804c"),k(i,e,t,0,5,ne,1,"#8a6839"),k(i,e,t,0,11,ne,1,"#8a6839"),k(i,e,t,0,7,ne,3,"#5a4a3a"),Ae(i,e,t,2,8,"#8a7a60"),Ae(i,e,t,13,8,"#8a7a60")}function dS(i,e,t){Ke(i,e,t,"#a8804c"),k(i,e,t,0,5,ne,1,"#8a6839"),k(i,e,t,0,11,ne,1,"#8a6839"),k(i,e,t,0,7,ne,3,"#5a4a3a"),Ae(i,e,t,2,8,"#8a7a60"),Ae(i,e,t,13,8,"#8a7a60"),k(i,e,t,6,6,4,5,"#c8a840"),k(i,e,t,7,9,2,2,"#3a2a14")}function fS(i,e,t){Ke(i,e,t,"#c03040"),k(i,e,t,0,0,ne,4,"#f0f0e8"),k(i,e,t,0,3,ne,1,"#d0d0c8"),k(i,e,t,0,4,ne,1,"#a02838");for(const n of[4,8,12])k(i,e,t,n,5,1,11,"#b02838")}function pS(i,e,t){Ke(i,e,t,"#c03040"),k(i,e,t,0,0,ne,2,"#f0f0e8"),k(i,e,t,0,12,ne,1,"#a02838"),k(i,e,t,0,13,ne,3,"#6e4f2e"),k(i,e,t,1,13,2,3,"#5a3f24"),k(i,e,t,13,13,2,3,"#5a3f24")}function mS(i,e,t){Ke(i,e,t,"#8a6a3e"),k(i,e,t,5,0,1,ne,"#6e4f2e"),k(i,e,t,10,0,1,ne,"#6e4f2e"),k(i,e,t,0,3,ne,2,"#6e4f2e"),k(i,e,t,0,11,ne,2,"#6e4f2e"),k(i,e,t,11,7,2,2,"#c8a840"),k(i,e,t,1,0,4,1,"#a88858")}function gS(i,e,t){Ke(i,e,t,"#5a5a5e"),k(i,e,t,1,1,14,14,"#6a6a70");for(const n of[4,7,10])k(i,e,t,3,n,10,2,"#2a2a2e");Ae(i,e,t,1,1,"#8a8a90"),Ae(i,e,t,14,1,"#8a8a90"),Ae(i,e,t,1,14,"#8a8a90"),Ae(i,e,t,14,14,"#8a8a90")}function _S(i,e,t){Ke(i,e,t,"#3f3f46"),k(i,e,t,0,0,ne,2,"#6a6a70"),k(i,e,t,0,ne-2,ne,2,"#6a6a70"),k(i,e,t,0,0,2,ne,"#6a6a70"),k(i,e,t,ne-2,0,2,ne,"#6a6a70"),k(i,e,t,2,2,12,12,"#ffd070"),k(i,e,t,4,4,8,8,"#ffe8a0"),k(i,e,t,7,0,2,ne,"#5a5a60"),k(i,e,t,0,7,ne,2,"#5a5a60"),Ae(i,e,t,2,2,"#8a8a90"),Ae(i,e,t,13,13,"#8a8a90")}function xS(i,e,t){Ke(i,e,t,"#2e1f14");const n=yt("campfire_top");for(let r=0;r<14;r++)Ae(i,e,t,n.nextInt(ne),n.nextInt(ne),n.pick(["#ff7a2f","#ffb45a","#ff5a10"]));k(i,e,t,2,6,12,3,"#6e4f2e"),k(i,e,t,6,2,3,12,"#6e4f2e"),k(i,e,t,2,6,12,1,"#8a6a3e"),k(i,e,t,6,2,1,12,"#8a6a3e")}function vS(i,e,t){Ke(i,e,t,"#3a2a1c"),k(i,e,t,1,10,14,3,"#6e4f2e"),k(i,e,t,2,13,12,3,"#5a3f24"),k(i,e,t,1,10,14,1,"#8a6a3e"),k(i,e,t,3,9,10,1,"#ff7a2f"),k(i,e,t,4,4,8,5,"#ff9a30"),k(i,e,t,6,2,4,4,"#ffd060"),k(i,e,t,7,1,2,2,"#fff0b0"),Ae(i,e,t,5,9,"#ffb45a"),Ae(i,e,t,10,9,"#ffb45a")}function bS(i){const e={};for(let t=0;t<i.length;t++)e[i[t].name]=t;return e}const _c=[{name:"air",draw:()=>{}},tn("stone","#7a7a78",["#6e6e6c","#878785","#747472"],.35),tn("grass_top","#5d9b3a",["#528f32","#6bb044","#4c8630"],.4),tn("dirt","#8a6247",["#75523a","#966e50","#6b4a34"],.35),Hh("grass_side","#8a6247",["#75523a","#966e50"],"#5d9b3a","#4a8030","#6bb044"),OM("cobblestone","#4f4f4f",["#8a8a88","#7b7b79","#969694"]),tn("sand","#dbcf98",["#d0c288","#e4d9a8","#c8b87c"],.3),tn("sandstone_top","#d8c890",["#d0bc82","#e2d29c"],.25),HM("sandstone_side"),GM("gravel"),zM("water"),rl("log_top","#a3814f","#8f6f42","#6e5433","#6b4a2c"),il("log_side","#6e4f2e","#5a3f24","#7d5c38"),tn("leaves","#3f8f2f",["#2f7a24","#4fa03c","#27661e"],.5),BM("planks","#b08c54","#8a6a3e","#a07c48","#c0a06a"),Wh("glass","#d4ecf6","#a8c8dc","#ffffff"),Mr("coal_ore","#7a7a78",["#6e6e6c","#878785"],"#2e2e30","#44444a","#6a6a70"),Mr("copper_ore","#7a7a78",["#6e6e6c","#878785"],"#b06a3a","#c88450","#e0a070"),Mr("ferrite_ore","#7a7a78",["#6e6e6c","#878785"],"#8a939d","#b0b8c0","#d8e0e8"),Mr("aurum_ore","#7a7a78",["#6e6e6c","#878785"],"#b89028","#d4af37","#ffe890"),Mr("aetherite_ore","#7a7a78",["#6e6e6c","#878785"],"#2ab5a8","#5ad8c8","#d0fff4"),Mr("ember_ore","#7a7a78",["#6e6e6c","#878785"],"#ff6a1f","#ff9a30","#ffe0a0"),VM("bedrock"),tn("snow","#f2f6fa",["#e4ecf4","#ffffff"],.3),Hh("snow_grass_side","#8a6247",["#75523a","#966e50"],"#f2f6fa","#d8e4ee","#ffffff"),WM("ice"),tn("permafrost","#7a8a96",["#6a7a86","#8a9aa6","#728290"],.3),Wh("frostglass","#dcebf6","#b0cfe0","#ffffff","#a8c8dc"),XM("glowcrystal"),{name:"icicle",draw:jM},{name:"cactus_top",draw:eS},QM("cactus_side"),{name:"tall_grass",draw:tS},{name:"flower_red",draw:sl("#d83a3a","#f06050","#f0d040")},{name:"flower_yellow",draw:sl("#f0c832","#ffe070","#c07820")},{name:"flower_blue",draw:sl("#3a6ad8","#6090f0","#f0e040")},{name:"mushroom_red",draw:qh("#d83a3a","#f06050","#f0f0e8","#e8dcc8")},{name:"mushroom_brown",draw:qh("#8a5a3a","#a07048","#6a4428","#d8c8a8")},{name:"dead_bush",draw:nS},{name:"torch",draw:iS},{name:"crafting_table_top",draw:oS},{name:"crafting_table_side",draw:lS},{name:"crafting_table_front",draw:cS},{name:"furnace_top",draw:sS},{name:"furnace_side",draw:aS},Kh("furnace_front",!1),Kh("furnace_front_lit",!0),{name:"chest_top",draw:uS},{name:"chest_side",draw:hS},{name:"chest_front",draw:dS},{name:"bed_top",draw:fS},{name:"bed_side",draw:pS},{name:"door",draw:mS},is("bricks","#8a7a70","#9e4a3a","#7a3428","#b05848"),is("stone_bricks","#55585a","#7d7d7b","#686866","#8a8a88"),$M("mossy_stone"),is("sandstone_bricks","#b8a878","#d0c090","#bcaa7c","#e0d2a4"),ZM("emberstone"),JM("emberstone_bricks"),tn("rustrock","#7a5040",["#8f6050","#634030","#a06848"],.4),is("rustrock_bricks","#5a3828","#8a5a48","#6a4232","#a07058"),YM("emberlight"),tn("understone","#4a4452",["#3a3442","#5a5464","#524c5c"],.35),is("understone_bricks","#38323f","#524c5c","#443e4c","#5e5870"),{name:"fume_vent",draw:gS},Xh("farmland","#5a3e28","#422e1c","#6a4c32"),Xh("farmland_wet","#42301c","#2e2012","#5a4430"),ca("wheat_0",0),ca("wheat_1",1),ca("wheat_2",2),ca("wheat_3",3),rl("log_pine_top","#8a6a48","#75583a","#5a4428","#4e3824"),il("log_pine_side","#4e3824","#3e2c1a","#5e4830"),tn("leaves_pine","#2a6a4a",["#1e5538","#358058","#225e42"],.5),rl("log_dune_top","#c8a868","#b89858","#9a7c40","#a88848"),il("log_dune_side","#a88848","#987838","#b89858"),tn("leaves_dune","#7a9a3a",["#6a8a2e","#8aaa48","#5e7e28"],.5),tn("clay","#a8a098",["#b8b0a8","#989088","#b0a8a0"],.25),tn("voidrock","#1e1a28",["#141020","#2a2438","#4a3a6a"],.35),la("wool_white","#f0f0ec","#e4e4e0","#ffffff"),la("wool_red","#c03040","#b02838","#d04050"),la("wool_blue","#3050c0","#2844a8","#4060d0"),la("wool_yellow","#e0c030","#d0b028","#f0d040"),{name:"ferro_lantern",draw:_S},{name:"campfire_top",draw:xS},{name:"campfire_side",draw:vS},{name:"glowshroom",draw:rS},KM("crystal_block"),qM("aurum_block"),Vh("ferrite_block","#9aa3ad","#c0c8d0","#7a838d"),Vh("copper_block","#b06a3a","#c88450","#905830","#6a9a80"),tn("coal_block","#2a2a2c",["#3a3a40","#1e1e22","#333338"],.5),{name:"sapling_sable",draw:al("#6e4f2e","#4a9a3a","#3a7e2c",!1)},{name:"sapling_pine",draw:al("#4e3824","#2a6a4a","#1e5538",!0)},{name:"sapling_dune",draw:al("#a88848","#7a9a3a","#6a8a2e",!1)},{name:"dewberry_full",draw:Yh(!0)},{name:"dewberry_empty",draw:Yh(!1)}],Bf=bS(_c);function yS(i){for(let e=0;e<_c.length;e++){const t=e%sn*ne,n=(sn-1-Math.floor(e/sn))*ne;i.clearRect(t,n,ne,ne),_c[e].draw(i,t,n)}}function MS(){const i=document.createElement("canvas");i.width=sn*ne,i.height=sn*ne;const e=i.getContext("2d");if(!e)throw new Error("Unable to acquire 2D context for atlas canvas");return e.imageSmoothingEnabled=!1,yS(e),i}function Kc(i,e){const t=gt(i);if(!t)return 0;const n=t.tiles;let r;if(t.render==="cross"?r=n.all:e===xs?r=n.top??n.all??n.side??n.front:e===zc?r=n.bottom??n.all??n.side??n.front:e===Gc?r=n.front??n.side??n.all:r=n.side??n.all??n.front,r===void 0)return 0;const s=Bf[r];return s===void 0?0:s}function zf(){const i=new $a(MS());return i.magFilter=Mt,i.minFilter=Mt,i.generateMipmaps=!1,i.wrapS=In,i.wrapT=In,i.needsUpdate=!0,i}const ol=`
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
`,ll=`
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
`;function Gf(i,e="medium"){const t={uAtlas:{value:i},uDay:{value:1},uMinLight:{value:.12},uFogColor:{value:new $e(.62,.76,.9)},uFogDensity:{value:$i[e].fogDensity},uFogStartFactor:{value:Yv},uFogDistance:{value:uf*16},uCameraPosition:{value:new B}},n=(r,s)=>({...t,uWaterAlpha:{value:r},uAlphaTest:{value:s}});return{terrain:new _n({vertexShader:ol,fragmentShader:ll,uniforms:n(1,0)}),water:new _n({vertexShader:ol,fragmentShader:ll,uniforms:n(.75,0),transparent:!0,depthWrite:!1}),plants:new _n({vertexShader:ol,fragmentShader:ll,uniforms:n(1,.5),side:yn,alphaTest:.5})}}function SS(i){const e=new xn;return e.setAttribute("position",new Bt(i.positions,3)),e.setAttribute("normal",new Bt(i.normals,3)),e.setAttribute("uv",new Bt(i.uvs,2)),e.setAttribute("sky",new Bt(i.sky,1)),e.setAttribute("block",new Bt(i.block,1)),e.setAttribute("ao",new Bt(i.ao,1)),e.setIndex(new Bt(i.indices,1)),e}class wS{constructor(e,t,n={}){P(this,"chunks",new Map);P(this,"dirty",new Map);P(this,"materials");P(this,"clock");P(this,"centerX",0);P(this,"centerZ",0);P(this,"sequence",0);this.scene=e,this.world=t;const r=n.atlas??zf();this.materials=n.materials??Gf(r),this.clock=n.clock??(()=>performance.now())}update(e,t){this.centerX=e,this.centerZ=t;for(const n of this.world.chunks.values())(n.meshDirty||!this.chunks.has(this.key(n.cx,n.cz)))&&this.markDirty(n.cx,n.cz);this.sortDirty()}markDirty(e,t){const n=this.key(e,t);this.dirty.has(n)||this.dirty.set(n,{cx:e,cz:t,sequence:this.sequence++})}rebuildBudgeted(e){const t=this.clock();let n=0;for(;this.dirty.size>0;){const[r,s]=this.nextDirty();this.dirty.delete(r);const a=this.world.getChunkIfLoaded(s.cx,s.cz);if(a?(this.rebuild(a),n++):this.dispose(s.cx,s.cz),this.clock()-t>e)break}return n}dispose(e,t){const n=this.key(e,t);this.dirty.delete(n);const r=this.chunks.get(n);if(r){for(const s of r.meshes)this.scene.remove(s),s.geometry.dispose();this.chunks.delete(n)}}rebuild(e){const t=this.key(e.cx,e.cz),n=Tb(this.world,e,Kc),r=[{arrays:n.opaque,material:this.materials.terrain},{arrays:n.water,material:this.materials.water},{arrays:n.plants,material:this.materials.plants}],s=[];for(const a of r){if(a.arrays.indices.length===0)continue;const o=new jt(SS(a.arrays),a.material);o.position.set(e.cx*le,0,e.cz*we),o.userData.chunkX=e.cx,o.userData.chunkZ=e.cz,s.push(o)}this.disposeRendered(t);for(const a of s)this.scene.add(a);this.chunks.set(t,{meshes:s}),e.meshDirty=!1}disposeRendered(e){const t=this.chunks.get(e);if(t)for(const n of t.meshes)this.scene.remove(n),n.geometry.dispose()}nextDirty(){this.sortDirty();const e=this.dirty.entries().next();if(e.done)throw new Error("Dirty chunk queue unexpectedly empty");return e.value}sortDirty(){const e=[...this.dirty.entries()].sort(([,t],[,n])=>this.distance(t)-this.distance(n)||t.sequence-n.sequence);this.dirty.clear();for(const[t,n]of e)this.dirty.set(t,n)}distance(e){const t=Math.abs(e.cx-this.centerX),n=Math.abs(e.cz-this.centerZ);return Math.max(t,n)+Math.min(t,n)/2}key(e,t){return`${e},${t}`}}const ES=.32,TS=.08;class AS{constructor(e,t){P(this,"sprites",new Map);P(this,"materials",new Map);this.scene=e,this.icons=t}sync(e,t){const n=new Set(e);for(const[r,s]of this.sprites)n.has(r)||(this.scene.remove(s),this.sprites.delete(r));for(const r of e){let s=this.sprites.get(r);s||(s=new bm(this.material(r.item)),s.scale.setScalar(ES),this.scene.add(s),this.sprites.set(r,s));const a=Math.sin(t*3+r.x*1.7+r.z)*TS;s.position.set(r.x,r.y+.05+a,r.z)}}dispose(){for(const e of this.sprites.values())this.scene.remove(e);this.sprites.clear();for(const e of this.materials.values())e.map?.dispose(),e.dispose();this.materials.clear()}material(e){const t=this.materials.get(e);if(t)return t;const n=new $a(this.icons.canvasFor(e));n.magFilter=Mt,n.minFilter=Mt,n.colorSpace=rn;const r=new zd({map:n,transparent:!0,alphaTest:.1});return this.materials.set(e,r),r}}const RS=new $e(1,.25,.2),Hf=new wi(1,1,1);function an(i,e,t,n,r,s,a,o,c,l){const u=new Yi({color:e});c.push(u),l.push(new $e(e));const d=new jt(Hf,u);return d.scale.set(t,n,r),d.position.set(s,a,o),i.add(d),d}function rs(i,e,t,n,r,s,a,o,c){const l=new Vt;return l.position.set(r,a,s),i.add(l),an(l,e,t,n,t,0,-n/2,0,o,c),l}function CS(i){const e=new cs,t=[],n=[],r=[],{w:s,h:a}=i.size,o=i.colors;switch(i.model){case"quadruped":{const c=a*.38;an(e,o.body,s*.8,a*.42,s*1.25,0,c+a*.21,0,t,n),an(e,o.head,s*.55,a*.4,s*.5,0,c+a*.42,s*.78,t,n),an(e,o.accent,s*.3,a*.12,s*.12,0,c+a*.33,s*1.06,t,n);for(const[l,u]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.push(rs(e,o.legs,s*.22,c,l*s*.26,u*s*.42,c,t,n));break}case"bird":{const c=a*.25;an(e,o.body,s*.7,a*.45,s*.9,0,c+a*.22,0,t,n),an(e,o.head,s*.45,a*.35,s*.45,0,c+a*.55,s*.35,t,n),an(e,o.accent,s*.18,a*.1,s*.25,0,c+a*.5,s*.65,t,n);for(const l of[-1,1])r.push(rs(e,o.legs,s*.1,c,l*s*.16,0,c,t,n));break}case"wisp":{an(e,o.body,s*.8,a*.6,s*.8,0,a*.5,0,t,n),an(e,o.head,s*.45,a*.3,s*.45,0,a*.95,0,t,n),an(e,o.accent,s*.3,a*.25,s*.3,0,a*.12,0,t,n);break}case"crawler":{an(e,o.body,s,a*.5,s*1.2,0,a*.45,0,t,n),an(e,o.head,s*.6,a*.45,s*.45,0,a*.5,s*.75,t,n);for(const c of[-1,1])for(const l of[-1,0,1])r.push(rs(e,o.legs,s*.12,a*.35,c*s*.55,l*s*.4,a*.35,t,n));break}default:{const c=a*.45;an(e,o.body,s*.75,a*.35,s*.4,0,c+a*.18,0,t,n),an(e,o.head,s*.6,a*.22,s*.55,0,c+a*.46,0,t,n);for(const l of[-1,1])r.push(rs(e,o.legs,s*.22,c,l*s*.2,0,c,t,n)),r.push(rs(e,o.accent,s*.16,a*.32,l*s*.48,0,c+a*.34,t,n))}}return{group:e,legs:r,materials:t,colors:n}}class LS{constructor(e,t){P(this,"materials",[]);P(this,"textures",new Map);P(this,"heldKey","");P(this,"swing",0);P(this,"bob",0);this.icons=t,this.scene=new kd,this.camera=new pn(e,window.innerWidth/window.innerHeight,.01,10),this.root=new Vt,this.scene.add(this.root);const n=s=>{const a=new Yi({color:s});return this.materials.push([a,new $e(s)]),a},r=(s,a,o,c,l,u,d)=>{const h=new jt(Hf,n(c));return h.scale.set(s,a,o),h.position.set(l,u,d),h};this.arm=new Vt,this.arm.add(r(.09,.5,.09,"#a8262c",0,-.3,0)),this.arm.add(r(.094,.035,.094,"#e6b93c",0,-.06,0)),this.arm.add(r(.085,.09,.085,"#d8a57a",0,-0,0)),this.arm.position.set(.3,-.24,-.5),this.arm.rotation.set(-.95,.35,.1),this.root.add(this.arm),this.itemMat=new Yi({transparent:!0,alphaTest:.1,side:yn}),this.item=new jt(new Br(.2,.2),this.itemMat),this.item.position.set(.26,-.2,-.5),this.item.rotation.set(-.15,-.7,.1),this.item.visible=!1,this.root.add(this.item)}setItem(e){const t=e?.item??"";if(t===this.heldKey)return;if(this.heldKey=t,!t){this.item.visible=!1,this.arm.visible=!0;return}let n=this.textures.get(t);n||(n=new $a(this.icons.canvasFor(t)),n.magFilter=Mt,n.minFilter=Mt,n.colorSpace=rn,this.textures.set(t,n)),this.itemMat.map=n,this.itemMat.needsUpdate=!0,this.item.visible=!0,this.arm.visible=!1}update(e,{swinging:t,speed:n,light:r}){this.swing=t||this.swing>0?(this.swing+e*4)%1:0,this.bob+=e*Math.min(n,6)*1.6;const s=Math.sin(this.swing*Math.PI),a=Math.min(n/4.3,1),o=Math.sin(this.bob)*.012*a,c=-Math.abs(Math.cos(this.bob))*.016*a,l=document.body.classList.contains("bw-touch")?.07:0;this.root.position.set(o-s*.1,c+s*.05+l,-s*.06),this.root.rotation.x=-s*.18,this.root.rotation.y=s*.25;for(const[u,d]of this.materials)u.color.copy(d).multiplyScalar(r);this.itemMat.color.setScalar(r)}render(e,t){this.camera.aspect!==t&&(this.camera.aspect=t,this.camera.updateProjectionMatrix()),e.autoClear=!1,e.clearDepth(),e.render(this.scene,this.camera),e.autoClear=!0}}class PS{constructor(e,t){P(this,"models",new Map);this.scene=e,this.lights=t}sync(e,t,n,r,s){const a=new Set(e);for(const[o,c]of this.models)if(!a.has(o)){this.scene.remove(c.group);for(const l of c.materials)l.dispose();this.models.delete(o)}for(const o of e){let c=this.models.get(o);c||(c=CS(o.def),this.models.set(o,c),this.scene.add(c.group));const l=o.x-t.x,u=o.z-t.z;if(c.group.visible=l*l+u*u<=n*n,!c.group.visible)continue;const d=o.def.model==="wisp"?Math.sin(s*2.5+o.id)*.08:0;c.group.position.set(o.x,o.y+d,o.z),c.group.rotation.y=o.yaw;const h=Math.sin(o.walkPhase)*.6;c.legs.forEach((M,A)=>{M.rotation.x=A%2===0?h:-h});const p=Math.floor(o.x),g=Math.floor(o.y+o.def.size.h*.5),x=Math.floor(o.z),f=.25+.75*Math.max(this.lights.getSkyLight(p,g,x)/15*r,this.lights.getBlockLight(p,g,x)/15),m=o.hurtTime>0;c.materials.forEach((M,A)=>{M.color.copy(c.colors[A]).multiplyScalar(f),m&&M.color.lerp(RS,.55)})}}dispose(){for(const e of this.models.values()){this.scene.remove(e.group);for(const t of e.materials)t.dispose()}this.models.clear()}}const IS=84,Di=128,$h=6,DS=.6;function NS(i,e){const t=new Uint8Array(i*i),n=(r,s,a)=>{const o=Math.floor(r/a),c=Math.floor(s/a),l=r/a-o,u=s/a-c,d=i/a,h=(m,M)=>fs((m%d+d)%d,(M%d+d)%d,e)/4294967296,p=l*l*(3-2*l),g=u*u*(3-2*u),x=h(o,c)+(h(o+1,c)-h(o,c))*p,f=h(o,c+1)+(h(o+1,c+1)-h(o,c+1))*p;return x+(f-x)*g};for(let r=0;r<i;r++)for(let s=0;s<i;s++){const a=n(s,r,16)*.6+n(s,r,8)*.3+n(s,r,4)*.1;t[r*i+s]=a>.56?1:0}return t}class US{constructor(e,t,n){P(this,"mesh");P(this,"texture");P(this,"material");P(this,"span");const r=document.createElement("canvas");r.width=Di,r.height=Di;const s=r.getContext("2d"),a=NS(Di,t);if(s){const c=s.createImageData(Di,Di);for(let l=0;l<a.length;l++)c.data[l*4]=255,c.data[l*4+1]=255,c.data[l*4+2]=255,c.data[l*4+3]=a[l]?215:0;s.putImageData(c,0,0)}this.texture=new $a(r),this.texture.magFilter=Mt,this.texture.minFilter=Mt,this.texture.wrapS=ps,this.texture.wrapT=ps,this.span=Math.max(256,n*3);const o=this.span/(Di*$h);this.texture.repeat.set(o,o),this.material=new Yi({map:this.texture,transparent:!0,depthWrite:!1,side:yn,fog:!1}),this.mesh=new jt(new Br(this.span,this.span),this.material),this.mesh.rotation.x=-Math.PI/2,this.mesh.renderOrder=2,e.add(this.mesh)}update(e,t,n,r){this.mesh.position.set(e,IS,t);const s=Di*$h,a=n*DS;this.texture.offset.set((e+a)/s,-t/s),this.material.color.setScalar(Math.max(.25,r))}setVisible(e){this.mesh.visible=e}dispose(e){e.remove(this.mesh),this.mesh.geometry.dispose(),this.material.dispose(),this.texture.dispose()}}const FS=[[3,3],[12,4],[7,8],[4,12],[11,11],[8,2]];class kS{constructor(e){P(this,"cache",new Map);P(this,"ctx");this.ctx=e.getContext("2d",{willReadFrequently:!0})}colorsFor(e){const t=this.cache.get(e);if(t)return t;const n=gt(e),r=(n.particleTile?Bf[n.particleTile]:void 0)??Kc(e,to),s=r%sn*Vn,a=(sn-1-Math.floor(r/sn))*Vn,o=[];if(this.ctx){const c=this.ctx.getImageData(s,a,Vn,Vn).data;for(const[l,u]of FS){const d=(u*Vn+l)*4;c[d+3]<128||o.push(c[d]<<16|c[d+1]<<8|c[d+2])}}return o.length===0&&o.push(8947848),this.cache.set(e,o),o}}class OS{constructor(e,t){P(this,"mesh");P(this,"matrix",new bt);P(this,"color",new $e);P(this,"quaternion",new Ji);P(this,"position",new B);P(this,"scale",new B);this.scene=e,this.capacity=t;const n=new Yi({color:16777215});this.mesh=new Sm(new wi(1,1,1),n,Math.max(1,t)),this.mesh.instanceMatrix.setUsage(Zp),this.mesh.frustumCulled=!1,this.mesh.count=0,e.add(this.mesh)}sync(e,t){const n=Math.min(e.length,this.capacity);for(let r=0;r<n;r++){const s=e[r],a=Math.min(1,s.life/(s.maxLife*.4));this.position.set(s.x,s.y,s.z),this.scale.setScalar(s.size*a),this.matrix.compose(this.position,this.quaternion,this.scale),this.mesh.setMatrixAt(r,this.matrix),this.mesh.setColorAt(r,this.color.setHex(s.color).multiplyScalar(t))}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const BS=8,zS=12,GS=.45,HS=.9,VS=.9;class WS{constructor(e){P(this,"particles",[]);this.cap=e}burst(e,t,n,r,s,a){if(r.length===0||this.cap<=0)return 0;const o=a??s.intRange(BS,zS);let c=0;for(let l=0;l<o;l++){this.particles.length>=this.cap&&this.particles.shift();const u=s.range(GS,HS);this.particles.push({x:e+s.range(-.35,.35),y:t+s.range(-.35,.35),z:n+s.range(-.35,.35),vx:s.range(-2,2),vy:s.range(1.5,4.5),vz:s.range(-2,2),life:u,maxLife:u,color:r[s.nextInt(r.length)],size:s.range(.07,.13)}),c++}return c}step(e,t=null){const n=Math.pow(VS,e*20);for(let r=this.particles.length-1;r>=0;r--){const s=this.particles[r];if(s.life-=e,s.life<=0){this.particles.splice(r,1);continue}s.vy+=Dr*.6*e,s.vx*=n,s.vz*=n;const a=s.y+s.vy*e;t&&s.vy<0&&Jt(t.getBlock(Math.floor(s.x),Math.floor(a-s.size/2),Math.floor(s.z)))?(s.y=Math.floor(a-s.size/2)+1+s.size/2,s.vy=0,s.vx*=.5,s.vz*=.5):s.y=a,s.x+=s.vx*e,s.z+=s.vz*e}}setCap(e){this.cap=Math.max(0,Math.floor(e)),this.particles.length>this.cap&&this.particles.splice(0,this.particles.length-this.cap)}clear(){this.particles.length=0}}const Rr=.08,XS={top:[.03,.04,.1],horizon:[.07,.08,.16],fog:[.05,.06,.12],sunIntensity:.05},Zh={top:[.32,.28,.44],horizon:[.86,.54,.32],fog:[.52,.42,.46],sunIntensity:.35},KS={top:[.36,.58,.88],horizon:[.74,.86,.96],fog:[.62,.76,.92],sunIntensity:1};function ya(i,e,t){return i+(e-i)*t}function cl(i,e,t){return[ya(i[0],e[0],t),ya(i[1],e[1],t),ya(i[2],e[2],t)]}function Jh(i,e,t){return{top:cl(i.top,e.top,t),horizon:cl(i.horizon,e.horizon,t),fog:cl(i.fog,e.fog,t),sunIntensity:ya(i.sunIntensity,e.sunIntensity,t)}}function qS(i){const e=Math.min(1,Math.max(Rr,i));return e<=.5?Jh(XS,Zh,(e-Rr)/(.5-Rr)):Jh(Zh,KS,(e-.5)/.5)}const Qh=[[1,0],[-1,0],[0,1],[0,-1]];function jh(i){const e=[[0,0]];for(let t=1;t<=i;t++){for(let n=-t;n<=t;n++)e.push([n,-t]);for(let n=-t+1;n<=t;n++)e.push([t,n]);for(let n=t-1;n>=-t;n--)e.push([n,t]);for(let n=t-1;n>-t;n--)e.push([-t,n])}return e}function ua(i,e){return Math.floor(i/e)}class ed{constructor(e,t,n={}){P(this,"renderDistance");P(this,"unloadMargin");P(this,"loadsPerUpdate");P(this,"offsets");P(this,"counters",{centerCx:0,centerCz:0,loaded:0,pending:0,loadedLastUpdate:0,unloadedLastUpdate:0,loadedTotal:0,unloadedTotal:0});this.world=e,this.renderer=t,this.renderDistance=Math.max(0,Math.floor(n.renderDistance??uf)),this.unloadMargin=Math.max(0,Math.floor(n.unloadMargin??eb)),this.loadsPerUpdate=Math.max(1,Math.floor(n.loadsPerUpdate??2)),this.offsets=jh(this.renderDistance)}get stats(){return this.counters}update(e,t){const n=ua(e,le),r=ua(t,we);return this.counters.centerCx=n,this.counters.centerCz=r,this.counters.unloadedLastUpdate=this.unloadFar(n,r),this.counters.loadedLastUpdate=this.loadNear(n,r),this.counters.loaded=this.countLoaded(),this.counters.pending=this.countPending(n,r),this.counters}loadAllNow(e,t,n=this.renderDistance){const r=ua(e,le),s=ua(t,we),a=n===this.renderDistance?this.offsets:jh(Math.min(n,this.renderDistance));let o=0;for(const[c,l]of a)this.load(r+c,s+l)&&o++;return this.counters.loaded=this.countLoaded(),this.counters.pending=this.countPending(r,s),o}loadNear(e,t){let n=0;for(const[r,s]of this.offsets){if(n>=this.loadsPerUpdate)break;this.load(e+r,t+s)&&n++}return n}load(e,t){if(this.world.isChunkLoaded(e,t))return!1;this.world.ensureChunk(e,t),this.renderer.markDirty(e,t);for(const[n,r]of Qh)this.world.isChunkLoaded(e+n,t+r)&&this.renderer.markDirty(e+n,t+r);return this.counters.loadedTotal++,!0}unloadFar(e,t){const n=this.renderDistance+this.unloadMargin,r=[];for(const s of this.world.chunks.values())Math.max(Math.abs(s.cx-e),Math.abs(s.cz-t))>n&&r.push([s.cx,s.cz]);for(const[s,a]of r){this.world.unloadChunk(s,a),this.renderer.dispose(s,a);for(const[o,c]of Qh)this.world.isChunkLoaded(s+o,a+c)&&this.renderer.markDirty(s+o,a+c)}return this.counters.unloadedTotal+=r.length,r.length}countLoaded(){return this.world.chunks.size}countPending(e,t){let n=0;for(const[r,s]of this.offsets)this.world.isChunkLoaded(e+r,t+s)||n++;return n}}function ss(i){return i*i*i*(i*(i*6-15)+10)}function zn(i,e,t){return i+(e-i)*t}const ul=new Int8Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);class ei{constructor(e){P(this,"perm",new Uint8Array(512));const t=new Uint8Array(256);for(let r=0;r<256;r++)t[r]=r;const n=new Wi(e);for(let r=255;r>0;r--){const s=n.nextInt(r+1),a=t[r];t[r]=t[s],t[s]=a}for(let r=0;r<512;r++)this.perm[r]=t[r&255]}noise2(e,t){const n=Math.floor(e),r=Math.floor(t),s=n&255,a=r&255,o=e-n,c=t-r,l=ss(o),u=ss(c),d=this.perm,h=d[d[s]+a],p=d[d[s]+a+1],g=d[d[s+1]+a],x=d[d[s+1]+a+1],f=this.grad2(h,o,c),m=this.grad2(g,o-1,c),M=this.grad2(p,o,c-1),A=this.grad2(x,o-1,c-1);return zn(zn(f,m,l),zn(M,A,l),u)}noise3(e,t,n){const r=Math.floor(e),s=Math.floor(t),a=Math.floor(n),o=r&255,c=s&255,l=a&255,u=e-r,d=t-s,h=n-a,p=ss(u),g=ss(d),x=ss(h),f=this.perm,m=f[f[f[o]+c]+l],M=f[f[f[o]+c+1]+l],A=f[f[f[o]+c]+l+1],y=f[f[f[o]+c+1]+l+1],R=f[f[f[o+1]+c]+l],E=f[f[f[o+1]+c+1]+l],I=f[f[f[o+1]+c]+l+1],v=f[f[f[o+1]+c+1]+l+1],w=this.grad3(m,u,d,h),U=this.grad3(R,u-1,d,h),T=this.grad3(M,u,d-1,h),D=this.grad3(E,u-1,d-1,h),q=this.grad3(A,u,d,h-1),J=this.grad3(I,u-1,d,h-1),z=this.grad3(y,u,d-1,h-1),K=this.grad3(v,u-1,d-1,h-1),G=zn(w,U,p),ee=zn(T,D,p),te=zn(q,J,p),fe=zn(z,K,p),_e=zn(G,ee,g),Se=zn(te,fe,g);return zn(_e,Se,x)}fbm2(e,t,n,r=2,s=.5){let a=0,o=1,c=1,l=0;for(let u=0;u<n;u++)a+=this.noise2(e*c,t*c)*o,l+=o,o*=s,c*=r;return a/l}fbm3(e,t,n,r,s=2,a=.5){let o=0,c=1,l=1,u=0;for(let d=0;d<r;d++)o+=this.noise3(e*l,t*l,n*l)*c,u+=c,c*=a,l*=s;return o/u}ridged2(e,t,n){let r=0,s=1,a=1,o=0;for(let c=0;c<n;c++){const l=1-Math.abs(this.noise2(e*a,t*a));r+=l*l*s,o+=s,s*=.5,a*=2}return r/o}grad2(e,t,n){const r=e&7,s=r<4?t:n,a=r<4?n:t;return(r&1?-s:s)+(r&2?-a:a)}grad3(e,t,n,r){const s=e%12*3;return ul[s]*t+ul[s+1]*n+ul[s+2]*r}}function Ha(i,e,t){return i<e?e:i>t?t:i}function YS(i,e,t){const n=Ha((t-i)/(e-i),0,1);return n*n*(3-2*n)}const ro=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function Vf(i,e,t,n){let r=0;for(;r<t.length;){const s=t[r++],a=t[r++],o=t[r++],c=t[r++];for(const l of ro){const u=s+l[0],d=a+l[1],h=o+l[2],p=i(u,d,h);p!==0&&(p<c?(e(u,d,h,0),t.push(u,d,h,p)):n.push(u,d,h,p))}}t.length=0}function Va(i,e,t,n){let r=0;for(;r<n.length;){const s=n[r++],a=n[r++],o=n[r++],c=n[r++];if(e(s,a,o)===c&&!(c<=1))for(const l of ro){const u=s+l[0],d=a+l[1],h=o+l[2];if(d<0||d>=Ze)continue;const p=i.getBlock(u,d,h),g=Math.max(1,Fc(p)),x=c-g;x<=0||e(u,d,h)<x&&(t(u,d,h,x),n.push(u,d,h,x))}}n.length=0}function $S(i,e,t){let n=bi;for(let r=Ze-1;r>=0;r--){const s=i.blocks[Pt(e,r,t)],a=Fc(s);a>=15?n=0:n=Math.max(0,n-a),i.skyLight[Pt(e,r,t)]=n}i.recomputeHeight(e,t)}function ZS(i,e,t,n,r,s){const a=t+r,o=n+s,c=e.cx+r,l=e.cz+s,u=i.getChunkIfLoaded(c,l);if(!u)return Ze-1;const d=(a%le+le)%le,h=(o%we+we)%we;return u.columnHeight(d,h)}function td(i,e){const t=[],n=[];for(let r=0;r<we;r++)for(let s=0;s<le;s++)$S(e,s,r);for(let r=0;r<we;r++)for(let s=0;s<le;s++){const a=e.cx*le+s,o=e.cz*we+r;let c=e.columnHeight(s,r);for(const l of[[1,0],[-1,0],[0,1],[0,-1]]){const u=ZS(i,e,a,o,l[0],l[1]);u>c&&(c=u)}c>=Ze-1&&(c=Ze-2);for(let l=1;l<=c;l++){const u=Pt(s,l,r);e.skyLight[u]>0&&t.push(a,l,o,e.skyLight[u])}}for(let r=0;r<Ze;r++)for(let s=0;s<we;s++)for(let a=0;a<le;a++){const o=e.blocks[Pt(a,r,s)],c=ff(o);if(c>0){const l=Pt(a,r,s);e.blockLight[l]=c,n.push(e.cx*le+a,r,e.cz*we+s,c)}}JS(i,e,t,n),Va(i,(r,s,a)=>i.getSkyLight(r,s,a),(r,s,a,o)=>i.setSkyLight(r,s,a,o),t),Va(i,(r,s,a)=>i.getBlockLight(r,s,a),(r,s,a,o)=>i.setBlockLight(r,s,a,o),n)}function JS(i,e,t,n){const r=(a,o)=>{const c=e.cx*le+a,l=e.cz*we+o;for(let u=0;u<Ze;u++){const d=Pt(a,u,o),h=e.skyLight[d];h>0&&t.push(c,u,l,h);const p=e.blockLight[d];p>0&&n.push(c,u,l,p)}};for(let a=0;a<le;a++)r(a,0),r(a,we-1);for(let a=0;a<we;a++)r(0,a),r(le-1,a);const s=(a,o,c)=>{const l=i.getChunkIfLoaded(a,o);if(l)for(let u=0;u<le;u++){const{lx:d,lz:h}=c(u),p=a*le+d,g=o*we+h;for(let x=0;x<Ze;x++){const f=Pt(d,x,h),m=l.skyLight[f];m>0&&t.push(p,x,g,m);const M=l.blockLight[f];M>0&&n.push(p,x,g,M)}}};s(e.cx-1,e.cz,a=>({lx:le-1,lz:a})),s(e.cx+1,e.cz,a=>({lx:0,lz:a})),s(e.cx,e.cz-1,a=>({lx:a,lz:we-1})),s(e.cx,e.cz+1,a=>({lx:a,lz:0}))}function QS(i,e,t){const n=[],r=[],s=new Int16Array(Ze);for(let l=0;l<Ze;l++)s[l]=i.getSkyLight(e,l,t);let a=bi;for(let l=Ze-1;l>=0;l--){const u=i.getBlock(e,l,t),d=Fc(u);d>=15?a=0:a=Math.max(0,a-d);const h=s[l];h!==a&&(i.setSkyLight(e,l,t,a),a<h&&n.push(e,l,t,h)),h<a&&r.push(e,l,t,a)}for(let l=0;l<Ze;l++)for(const u of ro){const d=e+u[0],h=l+u[1],p=t+u[2];if(h<0||h>=Ze)continue;const g=i.getSkyLight(d,h,p);g>0&&r.push(d,h,p,g)}const o=(l,u,d)=>i.getSkyLight(l,u,d),c=(l,u,d,h)=>i.setSkyLight(l,u,d,h);Vf(o,c,n,r),Va(i,o,c,r)}function jS(i,e,t,n,r){const s=[],a=[],o=i.getBlockLight(e,t,n);o>0&&(i.setBlockLight(e,t,n,0),s.push(e,t,n,o)),r>0&&(i.setBlockLight(e,t,n,r),a.push(e,t,n,r));for(const u of ro){const d=e+u[0],h=t+u[1],p=n+u[2];if(h<0||h>=Ze)continue;const g=i.getBlockLight(d,h,p);g>0&&a.push(d,h,p,g)}const c=(u,d,h)=>i.getBlockLight(u,d,h),l=(u,d,h,p)=>i.setBlockLight(u,d,h,p);Vf(c,l,s,a),Va(i,c,l,a)}const hl=15,dl=77,fl=31,ew=601,tw=733,nw=909;class iw{constructor(e){P(this,"seedInt");P(this,"campChests",new Set);P(this,"pHeight");P(this,"pDetail");P(this,"pRidge");P(this,"pMountMask");P(this,"pTemp");P(this,"pHumid");P(this,"pCave");P(this,"pCave2");P(this,"pUnderstone");this.seedInt=e>>>0,this.pHeight=new ei(this.seedInt+1),this.pDetail=new ei(this.seedInt+2),this.pRidge=new ei(this.seedInt+3),this.pMountMask=new ei(this.seedInt+hl),this.pTemp=new ei(this.seedInt+dl),this.pHumid=new ei(this.seedInt+fl),this.pCave=new ei(this.seedInt+ew),this.pCave2=new ei(this.seedInt+tw),this.pUnderstone=new ei(this.seedInt+nw)}mountainMaskAt(e,t){return YS(.12,.52,this.pMountMask.fbm2(e*8e-4+hl,t*8e-4+hl,2))}temperatureAt(e,t,n){return this.pTemp.noise2(e*.0011,t*.0011)*.75+this.pTemp.noise2(e*.004+dl,t*.004+dl)*.25-(n-on)*.007}humidityAt(e,t){return this.pHumid.noise2(e*.0013+fl,t*.0013+fl)}columnHeight(e,t){const n=this.pHeight.fbm2(e*.0016,t*.0016,4),r=this.pRidge.ridged2(e*.0045,t*.0045,3),s=this.mountainMaskAt(e,t),a=this.pDetail.fbm2(e*.02,t*.02,3),o=on+n*12+s*(r*34-4)+a*2.5;return Ha(Math.round(o),3,Ze-12)}biomeAtColumn(e,t,n){if(n<on-1)return Ot.OCEAN;if(n<=on+1)return Ot.BEACH;const r=this.mountainMaskAt(e,t);if(n>on+26||r>.3&&n>on+12)return Ot.MOUNTAINS;const s=this.temperatureAt(e,t,n),a=this.humidityAt(e,t);return s>.18&&a<.15?Ot.DESERT:s<-.25?Ot.SNOW_TAIGA:a>.05?Ot.FOREST:Ot.PLAINS}generateChunk(e){const t=new Int16Array(le*we),n=new Uint8Array(le*we);for(let r=0;r<we;r++)for(let s=0;s<le;s++){const a=e.cx*le+s,o=e.cz*we+r,c=this.columnHeight(a,o);t[r*le+s]=c;const l=this.biomeAtColumn(a,o,c);n[r*le+s]=l,e.setBiome(s,r,l),this.fillColumn(e,s,r,a,o,c,l)}this.placeOreVeins(e,t),this.decorateCaves(e,n,t),this.decorateSurface(e,n,t),this.placeStructures(e,n,t),e.blocks[Pt(0,0,0)]=L.BEDROCK,e.generated=!0,e.recomputeAllHeights(),e.modified=!1}fillColumn(e,t,n,r,s,a,o){const c=yr(o),l=a<=on,u=a<on-7;e.setBlockRaw(t,0,n,L.BEDROCK);for(let d=1;d<=a;d++){let h;d===a?h=u&&o===Ot.OCEAN?uy(r,s,this.seedInt)<.5?L.GRAVEL:L.SAND:c.topBlock:d>=a-c.fillerDepth?h=c.fillerBlock:d>1&&o===Ot.DESERT&&d>a-6?h=L.SANDSTONE:h=this.understoneTop(r,s)>d?L.UNDERSTONE:L.STONE,this.shouldCarve(r,d,s,a,l)&&(h=L.AIR),h!==L.AIR&&e.setBlockRaw(t,d,n,h)}if(a<on)for(let d=a+1;d<=on;d++)e.setBlockRaw(t,d,n,L.WATER);c.snow&&!l&&a+1<Ze&&this.shouldSnowCap(o,a)&&e.getBlock(t,a+1,n)===L.AIR&&!this.shouldCarve(r,a+1,s,a,l)&&e.setBlockRaw(t,a+1,n,L.SNOW_BLOCK)}shouldSnowCap(e,t){return e===Ot.MOUNTAINS&&t>on+16}understoneTop(e,t){return 15+Math.round(this.pUnderstone.fbm2(e*.01,t*.01,2)*7)}shouldCarve(e,t,n,r,s){return t<=1||s&&t>r-5?!1:this.pCave.noise3(e*.05,t*.075,n*.05)>.6||t<40&&this.pCave2.noise3(e*.085,t*.11,n*.085)>.72}placeOreVeins(e,t){const n=new Wi(fs(e.cx,e.cz,this.seedInt^24301)),r=[{ore:L.COAL_ORE,count:10,minY:6,maxY:58,size:8},{ore:L.COPPER_ORE,count:6,minY:6,maxY:46,size:7},{ore:L.FERRITE_ORE,count:5,minY:4,maxY:40,size:6},{ore:L.EMBER_ORE,count:3,minY:4,maxY:30,size:5},{ore:L.AURUM_ORE,count:2,minY:2,maxY:24,size:5},{ore:L.AETHERITE_ORE,count:1,minY:2,maxY:15,size:4}];for(const s of r)for(let a=0;a<s.count;a++){const o=n.nextInt(le),c=n.nextInt(we),l=t[c*le+o],u=n.intRange(Math.min(s.minY,l-1),Math.min(s.maxY,Math.max(s.minY,l-2)));let d=o,h=u,p=c;const g=n.intRange(Math.max(2,s.size-3),s.size);for(let x=0;x<g;x++){if(h>1&&h<Ze){const m=e.getBlock(d,h,p);(m===L.STONE||m===L.UNDERSTONE)&&e.setBlockRaw(d,h,p,s.ore)}const f=n.nextInt(6);f===0&&d<le-1?d++:f===1&&d>0?d--:f===2?h++:f===3?h--:f===4&&p<we-1?p++:f===5&&p>0&&p--}}}decorateCaves(e,t,n){for(let r=0;r<we;r++)for(let s=0;s<le;s++){const a=n[r*le+s],o=t[r*le+s],c=yr(o),l=e.cx*le+s,u=e.cz*we+r,d=Math.min(a-2,52);for(let h=2;h<=d;h++){if(e.getBlock(s,h,r)!==L.AIR)continue;const p=e.getBlock(s,h-1,r),g=e.getBlock(s,h+1,r);if(p===L.AIR||g!==L.AIR)continue;const x=Ph(l,h,u,this.seedInt^51729);(p===L.STONE||p===L.UNDERSTONE||p===L.DIRT||p===L.SAND)&&(x<.012?e.setBlockRaw(s,h,r,L.GLOWSHROOM):x<.016&&h<30&&p===L.UNDERSTONE?e.setBlockRaw(s,h,r,L.GLOWCRYSTAL):x<.02&&h<22&&p===L.UNDERSTONE?e.setBlockRaw(s,h,r,L.FUME_VENT):x<.05&&c.snow&&g===L.AIR&&e.setBlockRaw(s,h,r,L.ICICLE))}}}decorateSurface(e,t,n){for(let r=0;r<we;r++)for(let s=0;s<le;s++){const a=n[r*le+s],o=yr(t[r*le+s]),c=e.cx*le+s,l=e.cz*we+r,u=e.getBlock(s,a,r);if(e.getBlock(s,a+1,r)!==L.AIR||u===L.WATER||u===L.AIR)continue;const d=Ph(c,9871,l,this.seedInt);if(u===L.GRASS||u===L.SNOW_GRASS)if(d<o.grassDensity)e.setBlockRaw(s,a+1,r,L.TALL_GRASS);else if(d<o.grassDensity+o.flowerDensity){const h=fc(c,555,l,this.seedInt)%3;e.setBlockRaw(s,a+1,r,h===0?L.FLOWER_RED:h===1?L.FLOWER_YELLOW:L.FLOWER_BLUE)}else d<o.grassDensity+o.flowerDensity+.004&&e.setBlockRaw(s,a+1,r,L.DEWBERRY_FULL);else if(u===L.SAND&&o.id===Ot.DESERT)if(d<o.cactusDensity){const h=1+fc(c,999,l,this.seedInt)%3;for(let p=1;p<=h&&a+p<Ze;p++)e.setBlockRaw(s,a+p,r,L.CACTUS)}else d<o.cactusDensity+.003&&e.setBlockRaw(s,a+1,r,L.DEAD_BUSH)}this.placeTrees(e,t,n)}placeTrees(e,t,n){const r=new Wi(fs(e.cx,e.cz,this.seedInt^32485));let s=yr(t[we/2*le+le/2]).treeAttempts;if(s!==0)for(let a=0;a<s;a++){const o=r.intRange(3,le-4),c=r.intRange(3,we-4),l=n[c*le+o],u=yr(t[c*le+o]);if(u.tree==="none")continue;const d=e.getBlock(o,l,c),h=e.getBlock(o,l+1,c);!(d===u.topBlock||u.tree==="pine"&&(d===L.STONE||d===L.SNOW_GRASS||d===L.PERMAFROST))||h!==L.AIR||u.treeAttempts>4&&!r.chance(.85)||(u.tree==="sable"?this.placeSableTree(e,o,l+1,c,r):u.tree==="pine"?this.placePineTree(e,o,l+1,c,r):u.tree==="dune"&&this.placeDuneTree(e,o,l+1,c,r))}}setIfReplaceable(e,t,n,r,s){if(t<0||t>=le||r<0||r>=we||n<0||n>=Ze)return;const a=e.getBlock(t,n,r);(a===L.AIR||a===L.LEAVES||a===L.LEAVES_PINE||a===L.LEAVES_DUNE||a===L.TALL_GRASS)&&e.setBlockRaw(t,n,r,s)}placeSableTree(e,t,n,r,s){const a=s.intRange(4,5);for(let l=0;l<a;l++)this.setIfReplaceable(e,t,n+l,r,L.LOG);const o=n+a,c=[{dy:-1,r:2},{dy:0,r:2},{dy:1,r:1},{dy:2,r:1}];for(const l of c)for(let u=-l.r;u<=l.r;u++)for(let d=-l.r;d<=l.r;d++)u===0&&d===0&&l.dy<=1||Math.abs(u)===l.r&&Math.abs(d)===l.r&&l.r>1||this.setIfReplaceable(e,t+u,o+l.dy,r+d,L.LEAVES);this.setIfReplaceable(e,t,o+2,r,L.LEAVES)}placePineTree(e,t,n,r,s){const a=s.intRange(6,9);for(let l=0;l<a;l++)this.setIfReplaceable(e,t,n+l,r,L.LOG_PINE);const o=n+a-1;let c=0;for(let l=o+1;l>=n+1;l--){for(let u=-c;u<=c;u++)for(let d=-c;d<=c;d++)u===0&&d===0&&l<=o||Math.abs(u)+Math.abs(d)>c+1||this.setIfReplaceable(e,t+u,l,r+d,L.LEAVES_PINE);c=(c+1)%3}this.setIfReplaceable(e,t,o+1,r,L.LEAVES_PINE)}placeDuneTree(e,t,n,r,s){const a=s.intRange(3,4);for(let c=0;c<a;c++)this.setIfReplaceable(e,t,n+c,r,L.LOG_DUNE);const o=n+a;for(let c=-2;c<=2;c++)for(let l=-2;l<=2;l++)Math.abs(c)===2&&Math.abs(l)===2||this.setIfReplaceable(e,t+c,o,r+l,L.LEAVES_DUNE);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++)this.setIfReplaceable(e,t+c,o+1,r+l,L.LEAVES_DUNE);this.setIfReplaceable(e,t,o+2,r,L.LEAVES_DUNE)}placeStructures(e,t,n){const r=new Wi(fs(e.cx,e.cz,this.seedInt^22300)),s=yr(t[we/2*le+le/2]);if(r.chance(s.boulderChance)){const a=r.intRange(2,le-3),o=r.intRange(2,we-3),c=n[o*le+a],l=r.intRange(3,7);for(let u=0;u<l;u++){const d=a+r.intRange(-2,2),h=o+r.intRange(-2,2),p=c+r.intRange(0,1);d<0||d>=le||h<0||h>=we||e.getBlock(d,p,h)===L.AIR&&e.setBlockRaw(d,p,h,r.chance(.6)?L.MOSSY_STONE:L.STONE)}}if(r.chance(s.campChance)){const a=r.intRange(4,le-5),o=r.intRange(4,we-5),c=n[o*le+a];let l=!0,u=c,d=c;for(let h=-2;h<=2;h++)for(let p=-2;p<=2;p++){const g=n[(o+p)*le+(a+h)];g>u&&(u=g),g<d&&(d=g)}if(u-d>2&&(l=!1),l)for(let h=-2;h<=2&&l;h++)for(let p=-2;p<=2;p++){const g=n[(o+p)*le+(a+h)];if(e.getBlock(a+h,g,o+p)===L.WATER){l=!1;break}const x=Math.min(on+2,Ze-1);for(let f=g+1;f<=x;f++)if(e.getBlock(a+h,f,o+p)===L.WATER){l=!1;break}if(!l)break}if(l){const h=u;for(let p=-2;p<=2;p++)for(let g=-2;g<=2;g++){const x=e.getBlock(a+p,h,o+g);x!==L.WATER&&x!==L.BEDROCK&&e.setBlockRaw(a+p,h,o+g,L.PLANKS);for(let f=1;f<=3;f++){const m=e.getBlock(a+p,h+f,o+g);m!==L.AIR&&m!==L.PLANKS&&m!==L.WATER&&e.setBlockRaw(a+p,h+f,o+g,L.AIR)}}e.setBlockRaw(a,h+1,o,L.CAMPFIRE),e.setBlockRaw(a+1,h+1,o,L.LOG),e.setBlockRaw(a-1,h+1,o,L.LOG),e.setBlockRaw(a+2,h+1,o+2,L.CHEST),this.campChests.add(`${e.cx*le+a+2},${h+1},${e.cz*we+o+2}`)}}}}const ti=kv*_s;class rw{constructor(e,t){P(this,"seedInt");P(this,"generator");P(this,"chunks",new Map);P(this,"storedChunks",new Map);P(this,"revisions",new Map);P(this,"time",0);P(this,"cacheKeys",new Float64Array(16).fill(Number.NaN));P(this,"cacheChunks",new Array(16).fill(void 0));this.seedInt=e>>>0,this.generator=t??new iw(this.seedInt)}chunkAt(e,t){const n=(e*31+t&15)>>>0,r=e*1e5+t;if(this.cacheKeys[n]===r)return this.cacheChunks[n];const s=this.chunks.get(Ii(e,t));return this.cacheKeys[n]=r,this.cacheChunks[n]=s,s}invalidateChunkCache(){this.cacheKeys.fill(Number.NaN),this.cacheChunks.fill(void 0)}get loadedChunkCount(){return this.chunks.size}isChunkLoaded(e,t){return this.chunks.has(Ii(e,t))}getChunkIfLoaded(e,t){return this.chunkAt(e,t)}ensureChunk(e,t){const n=Ii(e,t),r=this.chunks.get(n);if(r)return r;const s=new mb(e,t);this.generator.generateChunk(s);const a=this.storedChunks.get(n);return a&&a.length===s.blocks.length&&(s.blocks.set(a),s.modified=!0,s.recomputeAllHeights(),this.storedChunks.delete(n)),this.chunks.set(n,s),this.invalidateChunkCache(),td(this,s),s}unloadChunk(e,t){const n=Ii(e,t),r=this.chunks.get(n);return r&&(r.modified&&this.storedChunks.set(n,r.blocks.slice()),this.chunks.delete(n),this.invalidateChunkCache()),r}getBlock(e,t,n){if(t<0)return L.BEDROCK;if(t>=Ze)return L.AIR;const r=Math.floor(e/le),s=Math.floor(n/we),a=this.chunkAt(r,s);return a?a.blocks[Pt(e-r*le,t,n-s*we)]:L.AIR}isCampChest(e,t,n){return this.generator.campChests.has(`${e},${t},${n}`)}isBlockLoaded(e,t){return this.isChunkLoaded(Math.floor(e/le),Math.floor(t/we))}setBlock(e,t,n,r){if(t<1||t>=Ze)return!1;const s=Math.floor(e/le),a=Math.floor(n/we),o=this.chunkAt(s,a);if(!o)return!1;const c=e-s*le,l=n-a*we;return o.blocks[Pt(c,t,l)]===r?!1:(o.setBlockRaw(c,t,l,r),o.recomputeHeight(c,l),this.markMeshArea(e,n),QS(this,e,n),jS(this,e,t,n,ff(r)),this.bumpRevision(Ii(s,a)),!0)}markMeshArea(e,t){const n=Math.floor(e/le),r=Math.floor(t/we);for(let s=-1;s<=1;s++)for(let a=-1;a<=1;a++){const o=s===0?0:s===1?(n+1)*le-e:e-(n*le-1),c=a===0?0:a===1?(r+1)*we-t:t-(r*we-1);if(o*o+c*c>15*15)continue;const l=this.getChunkIfLoaded(n+s,r+a);l&&(l.meshDirty=!0)}}getSkyLight(e,t,n){if(t>=Ze)return 15;if(t<0)return 0;const r=Math.floor(e/le),s=Math.floor(n/we),a=this.chunkAt(r,s);return a?a.skyLight[Pt(e-r*le,t,n-s*we)]:0}setSkyLight(e,t,n,r){if(t<0||t>=Ze)return;const s=Math.floor(e/le),a=Math.floor(n/we),o=this.chunkAt(s,a);o&&o.setSky(e-s*le,t,n-a*we,r)}getBlockLight(e,t,n){if(t<0||t>=Ze)return 0;const r=Math.floor(e/le),s=Math.floor(n/we),a=this.chunkAt(r,s);return a?a.blockLight[Pt(e-r*le,t,n-s*we)]:0}setBlockLight(e,t,n,r){if(t<0||t>=Ze)return;const s=Math.floor(e/le),a=Math.floor(n/we),o=this.chunkAt(s,a);o&&o.setBlockLight(e-s*le,t,n-a*we,r)}relightChunk(e){e.skyLight.fill(0),e.blockLight.fill(0),td(this,e)}applySavedBlocks(e,t,n){const r=this.ensureChunk(e,t);r.blocks.set(n),r.modified=!0,this.bumpRevision(Ii(e,t)),r.recomputeAllHeights(),this.relightChunk(r),r.meshDirty=!0}getBiome(e,t){const n=Math.floor(e/le),r=Math.floor(t/we),s=this.getChunkIfLoaded(n,r);if(s)return s.getBiome(e-n*le,t-r*we);const a=this.generator.columnHeight(e,t);return this.generator.biomeAtColumn(e,t,a)}columnHeight(e,t){const n=Math.floor(e/le),r=Math.floor(t/we),s=this.getChunkIfLoaded(n,r);return s?s.columnHeight(e-n*le,t-r*we):this.generator.columnHeight(e,t)}highestSolidY(e,t){const n=Math.floor(e/le),r=Math.floor(t/we),s=this.getChunkIfLoaded(n,r);return s?s.topSolidY(e-n*le,t-r*we):this.generator.columnHeight(e,t)}findSpawn(){const e=(n,r)=>{const s=this.generator.columnHeight(n,r);return this.generator.biomeAtColumn(n,r,s)===Ot.OCEAN||s<=on+1?null:{x:n+.5,y:s+1.02,z:r+.5}},t=e(0,0);if(t)return t;for(let n=1;n<=48;n++){const r=[[n,0],[-n,0],[0,n],[0,-n],[n,n],[-n,n],[n,-n],[-n,-n]];for(const[s,a]of r){const o=e(s,a);if(o)return o}}return{x:.5,y:on+2,z:.5}}advanceTime(e){this.time+=e}get dayFraction(){const e=this.time%ti;return(e<0?e+ti:e)/ti}get dayFactor(){return Ha(.5+.75*Math.sin(this.dayFraction*Math.PI*2),.08,1)}get isNight(){return this.dayFraction>.5}setTimeOfDay(e){const t=Ha(e,0,.999);this.time=Math.floor(this.time/ti)*ti+Math.floor(t*ti)}skipToMorning(){this.time=(Math.floor(this.time/ti)+1)*ti}chunkRevision(e){return this.revisions.get(e)??0}bumpRevision(e){this.revisions.set(e,(this.revisions.get(e)??0)+1)}modifiedChunkData(){const e=new Map(this.storedChunks);for(const t of this.getModifiedChunks())e.set(Ii(t.cx,t.cz),t.blocks);return e}getModifiedChunks(){const e=[];for(const t of this.chunks.values())t.modified&&e.push(t);return e}}const sw=70,aw=.1,ow=4,lw=1,cw=.25,uw=6,hw=.45,dw=.6,fw=.05,pw=1,nd=7,mw=1.7,gw=.24,_w=400;function xw(i){return i==="peaceful"?0:i==="easy"?.6:i==="hard"?1.5:1}class vw{constructor(e,t,n={}){P(this,"world");P(this,"renderer");P(this,"scene");P(this,"camera");P(this,"materials");P(this,"chunkRenderer");P(this,"player");P(this,"streamer");P(this,"playerPosition",new B);P(this,"mode");P(this,"difficulty","normal");P(this,"inventory",new za);P(this,"equipment",new Ba);P(this,"mining",new sM);P(this,"drops",new Ry);P(this,"projectiles",new tM);P(this,"score",new cM(ti));P(this,"chunkEncoder",new AM);P(this,"containers",new Oa);P(this,"entities");P(this,"stats",new Ga);P(this,"entityRenderer");P(this,"attackCooldown",0);P(this,"bowCooldown",0);P(this,"trailTimer",0);P(this,"particles",new WS(0));P(this,"particleRenderer",null);P(this,"blockColors",null);P(this,"clouds",null);P(this,"stepDistance",0);P(this,"digSoundTimer",0);P(this,"quality");P(this,"respawnPoint",null);P(this,"events",{});P(this,"target",null);P(this,"dropRenderer",null);P(this,"rng");P(this,"selection");P(this,"atlas");P(this,"background",new $e);P(this,"clock");P(this,"lastFrame");P(this,"heldView",null);P(this,"showHand",!0);P(this,"handInput",{swinging:!1,used:0});P(this,"lastHandFrame",0);const r=n.quality??"medium";this.quality=r;const s=$i[r],a=n.renderDistance??s.renderDistance,o=t.findSpawn();this.world=t,this.score.reset(t.time),this.clock=n.clock??(()=>performance.now()),this.lastFrame=this.clock(),this.mode=n.mode??"survival",this.difficulty=n.difficulty??"normal",this.rng=new Wi(t.seedInt^24301),this.player=new dM(t,o,{canFly:this.mode==="creative"}),this.entities=new oy(new Wi(t.seedInt^12648430)),this.renderer=new Uv({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,s.pixelRatioCap)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=rn,this.scene=new kd,this.scene.background=this.background,this.camera=new pn(sw,window.innerWidth/window.innerHeight,aw,(a+2)*16),this.camera.rotation.order="YXZ",this.selection=new Rm(new Lm(new wi(1.004,1.004,1.004)),new Xd({color:1053720,transparent:!0,opacity:.7})),this.selection.visible=!1,this.scene.add(this.selection),this.entityRenderer=new PS(this.scene,t),this.particles.setCap(s.particles),this.particleRenderer=new OS(this.scene,_w),this.clouds=new US(this.scene,t.seedInt,a*16),this.clouds.setVisible(s.clouds),this.atlas=zf(),this.materials=Gf(this.atlas,r);for(const c of[this.materials.terrain,this.materials.water,this.materials.plants])c.uniforms.uFogDistance.value=a*16;this.chunkRenderer=new wS(this.scene,t,{atlas:this.atlas,materials:this.materials}),this.streamer=new ed(t,this.chunkRenderer,{renderDistance:a}),this.streamer.loadAllNow(o.x,o.z,lw),this.syncCamera(),this.chunkRenderer.update(this.chunkX,this.chunkZ),this.applySky()}get streamStats(){return this.streamer.stats}get atlasCanvas(){return this.atlas.image}attachIcons(e){this.blockColors=new kS(this.atlasCanvas),this.dropRenderer?.dispose(),this.dropRenderer=new AS(this.scene,e),this.heldView=new LS(this.camera.fov,e)}snapshot(){const{position:e,yaw:t,pitch:n}=this.player.state;return{seed:this.world.seedInt,mode:this.mode,time:this.world.time,player:{x:e.x,y:e.y,z:e.z,yaw:t,pitch:n,respawn:this.respawnPoint},stats:this.stats.toJSON(),inventory:this.inventory.toJSON(),armor:this.equipment.toJSON(),containers:this.containers.toJSON(),entities:this.entities.toJSON(),chunks:this.world.modifiedChunkData()}}saveFile(){const e=this.snapshot(),t=RM(e,(n,r)=>this.chunkEncoder.encode(n,this.world.chunkRevision(n),r));return this.chunkEncoder.retain(e.chunks.keys()),t}restore(e){this.world.time=e.time,this.score.reset(this.world.time),this.inventory=za.fromJSON(e.inventory),this.equipment=Ba.fromJSON(e.armor),this.stats=Ga.fromJSON(e.stats),this.containers=Oa.fromJSON(e.containers),this.entities.load(e.entities),this.respawnPoint=e.player.respawn,this.drops.clear(),this.projectiles.clear(),this.mining.reset(),this.player.spawnAt(e.player),this.player.state.yaw=e.player.yaw,this.player.state.pitch=e.player.pitch,this.streamer.loadAllNow(e.player.x,e.player.z,1),this.syncCamera()}setRenderDistance(e){if(e!==this.streamer.renderDistance){this.streamer=new ed(this.world,this.chunkRenderer,{renderDistance:e}),this.camera.far=(e+2)*16,this.camera.updateProjectionMatrix();for(const t of[this.materials.terrain,this.materials.water,this.materials.plants])t.uniforms.uFogDistance.value=e*16}}setPixelRatioCap(e){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1)}get creative(){return this.mode==="creative"}damageScale(){return xw(this.difficulty)}update(e){const t=this.clock(),n=Math.min(Math.max((t-this.lastFrame)/1e3,0),cw);this.lastFrame=t,this.handInput={swinging:!!(e.active&&(e.attack||e.uses>0))},this.inventory.selectedIndex=e.hotbarSlot,e.active&&this.playerAlive&&(this.player.look(e.dyaw,e.dpitch),this.player.move(e.move,n));const{x:r,y:s,z:a}=this.player.state.position;this.streamer.update(r,a),this.syncCamera(),this.updateTarget(),e.active&&this.playerAlive?(this.tickStats(n,e.move),this.tickEntities(n),this.playerAlive&&this.interact(e,n)):this.mining.reset(),e.active&&(this.drops.tick(this.world,n,{x:r,y:s,z:a},o=>{const c=this.inventory.add(o);return(!c||c.count<o.count)&&this.sound("pickup","plant"),c}),this.tickProjectiles(n)),this.particles.step(n,this.world),e.active&&this.footsteps(n)}playerHit(e,t,n){const r=this.player.state.position;return Math.abs(e-r.x)<.45&&t>r.y-.2&&t<r.y+1.9&&Math.abs(n-r.z)<.45}tickProjectiles(e){if(this.projectiles.count===0)return;if(this.trailTimer+=e,this.trailTimer>=fw){this.trailTimer=0;for(const n of this.projectiles.list)this.trailParticle(n.x,n.y,n.z,n.hostile)}const t=this.projectiles.tick(this.world,e,(n,r,s)=>{if(n.hostile){const o=Math.max(1,Math.ceil(s/.15));for(let c=1;c<=o;c++){const l=s*c/o;if(this.playerHit(n.x+r.x*l,n.y+r.y*l,n.z+r.z*l))return this.playerAlive&&!this.creative&&this.hurtPlayer(n.damage,"mob",null),!0}return!1}const a=this.entities.raycast(n,r,s);return a?(this.entities.damage(a.entity,n.damage,n.x,n.z),this.sound("hurt","wool"),!0):!1});for(const n of t)n.blocked&&this.particles.burst(n.x,n.y,n.z,[15262415],this.rng,3)}trailParticle(e,t,n,r=!1){const s=this.particles;s.cap<=0||s.particles.length>=s.cap||s.particles.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:.16,maxLife:.16,color:r?16739166:15262415,size:r?.09:.06})}sound(e,t){this.events.onSound?.(e,t)}materialOf(e){return gt(e).material}footsteps(e){const t=this.player.state;if(!t.onGround||t.flying){this.stepDistance=0;return}if(this.stepDistance+=Math.hypot(t.velocity.x,t.velocity.z)*e,this.stepDistance<mw)return;this.stepDistance=0;const{x:n,y:r,z:s}=t.position,a=this.world.getBlock(Math.floor(n),Math.floor(r)-1,Math.floor(s));a!==L.AIR&&this.sound("step",this.materialOf(a))}setQuality(e){this.quality=e;const t=$i[e];this.particles.setCap(t.particles),this.clouds?.setVisible(t.clouds)}updateTarget(){const e=this.player.eyePosition(),t=this.player.lookDirection(),n=this.creative?_h:gh,r=Af(this.world,e.x,e.y,e.z,t.x,t.y,t.z,n*Math.SQRT2+.001);this.target=r&&Rb(e.x,e.y,e.z,r,n)?r:null,this.selection.visible=this.target!==null,this.target&&this.selection.position.set(this.target.x+.5,this.target.y+.5,this.target.z+.5)}tickEntities(e){if(this.difficulty==="peaceful")for(let a=this.entities.entities.length-1;a>=0;a--)this.entities.entities[a].def.category==="hostile"&&this.entities.entities.splice(a,1);const{x:t,y:n,z:r}=this.player.state.position,s=this.difficulty==="peaceful";this.entities.tick(this.world,{x:t,y:n,z:r,alive:this.playerAlive&&!this.creative&&!s,eyeHeight:this.player.eyePosition().y-n},e,{damagePlayer:(a,o,c,l)=>{const u=a*this.damageScale();if(u<=0)return;const d=this.player.state.velocity;d.x+=c*nd,d.z+=l*nd,d.y=Math.max(d.y,4),this.hurtPlayer(u,"mob",o)},dropLoot:(a,o,c,l)=>this.drops.spawn(a,o,c,l),onKill:(a,o)=>{o&&!this.creative&&this.score.kill()},shootProjectile:(a,o,c,l)=>{this.difficulty!=="peaceful"&&(this.projectiles.shoot(a,o,c,l*this.damageScale(),!0),this.sound("place","wood"))}})}get playerAlive(){return!this.stats.dead}hurtPlayer(e,t,n=null){if(this.creative||this.stats.dead)return;this.syncArmor();const r=this.stats.damage(e,t);r.amount<=0||((r.absorbed??0)>0&&this.equipment.wear(),this.events.onPlayerDamaged?.(r.amount,t,n),this.sound("hurt","wool"),r.died&&this.die())}die(){const{x:e,y:t,z:n}=this.player.state.position,r=SM(this.inventory);for(const s of this.equipment.slots)s&&r.push(s);this.equipment.clear();for(const s of r)this.drops.spawn(s,e+this.rng.range(-.6,.6),t+1,n+this.rng.range(-.6,.6),this.rng.range(2,5),1.5);this.mining.reset(),this.score.update(this.world.time),this.events.onDeath?.(this.stats.lastDamage)}respawn(){const e=this.respawnPoint??this.world.findSpawn();this.player.spawnAt(e),this.stats.respawn(),this.score.reset(this.world.time),this.streamer.loadAllNow(e.x,e.z,1),this.syncCamera()}syncArmor(){this.stats.armorPoints=this.equipment.points,this.stats.armorToughness=this.equipment.toughness}tickStats(e,t){if(this.creative||this.stats.dead)return;this.difficulty==="peaceful"&&this.stats.hunger<20&&(this.stats.hunger=20),this.syncArmor();const n=this.player.state,r=this.player.eyePosition(),s=this.stats.tick(e,{y:n.position.y,onGround:n.onGround,inWater:n.inWater,headInWater:Ms(this.world.getBlock(Math.floor(r.x),Math.floor(r.y),Math.floor(r.z))),flying:n.flying,moving:t.forward!==0||t.strafe!==0,sprinting:n.sprinting});for(const a of s)(a.absorbed??0)>0&&this.equipment.wear(),this.events.onPlayerDamaged?.(a.amount,a.source,null),this.sound("hurt","wool"),a.died&&this.die()}hitEntity(){const e=this.player.eyePosition(),t=this.player.lookDirection(),n=this.creative?_h:gh,r=this.target?this.target.distance:n,s=this.entities.raycast(e,t,Math.min(n,r+.01));if(!s)return!1;if(this.attackCooldown>0)return!0;this.attackCooldown=hw;const a=this.inventory.selected,o=a?Ei(a.item):void 0,{x:c,z:l}=this.player.state.position;return this.entities.damage(s.entity,o?o.damage:pw,c,l),o&&!this.creative&&this.inventory.damage(this.inventory.selectedIndex,1),!0}interact(e,t){const n=this.inventory.selected?.item??null;if(this.attackCooldown=Math.max(0,this.attackCooldown-t),this.bowCooldown=Math.max(0,this.bowCooldown-t),e.attack&&this.hitEntity())this.mining.reset();else if(e.attack){const r=this.mining.tick(this.world,this.target,n,t,this.creative);r&&this.onMiningEvent(r),this.digSoundTimer-=t,!r&&this.target&&this.mining.progress>0&&this.digSoundTimer<=0&&(this.digSoundTimer=gw,this.sound("dig",this.materialOf(this.target.id)))}else this.mining.reset();if(e.uses>0&&Vi(n??"")?.useAction==="bow")this.fireArrow();else for(let r=0;r<e.uses&&this.target;r++)this.use(this.target,e.move.sneak)}fireArrow(){if(this.bowCooldown>0)return;const e=Vi("bow")?.projectile;if(!e||!this.creative&&!this.inventory.consume("arrow",1))return;this.bowCooldown=dw;const t=this.player.eyePosition(),n=this.player.lookDirection();this.projectiles.shoot({x:t.x+n.x*.4,y:t.y+n.y*.4,z:t.z+n.z*.4},n,e.speed,e.damage),this.sound("place","wood")}fumeBurst(e){this.particles.burst(e.x+.5,e.y+1.05,e.z+.5,[12174025],this.rng,10),this.sound("dig","stone")}seedCampChest(e){if(!this.world.isCampChest(e.x,e.y,e.z)||this.containers.get(e.x,e.y,e.z))return;const t=this.containers.open("chest",e.x,e.y,e.z);if(t.kind!=="chest")return;let n=0;for(const r of Jy(this.rng)){if(n>=t.slots.length)break;t.slots[n++]=r}}onMiningEvent(e){if(this.events.onMining?.(e),e.kind==="broken"){this.creative||this.score.blockBroken(),this.sound("break",this.materialOf(e.id)),this.blockColors&&this.particles.burst(e.x+.5,e.y+.5,e.z+.5,this.blockColors.colorsFor(e.id),this.rng),e.harvest&&this.dropBlock(e.id,e);for(const t of this.containers.remove(e.x,e.y,e.z))this.drops.spawn(t,e.x+.5,e.y+.5,e.z+.5);for(const t of qy(this.world,e.x,e.y,e.z))this.creative||this.dropBlock(t.id,t);e.wear>0&&this.inventory.damage(this.inventory.selectedIndex,e.wear)}}dropBlock(e,t){for(const n of Ay(e,this.rng))this.drops.spawn(n,t.x+.5,t.y+.5,t.z+.5)}use(e,t){if(!t){this.seedCampChest(e);const o=Ky(this.world,this.containers,e);if(o){o.kind==="bed"&&(this.respawnPoint=o.spawn),o.kind==="fume"&&this.fumeBurst(o.at),this.events.onInteract?.(o);return}}const n=this.inventory.selectedIndex,r=this.inventory.selected;if(!r)return;if(Da(r.item)){!this.creative&&this.stats.eat(r.item)&&(this.inventory.removeAt(n,1),this.sound("eat","plant"));return}if(Vi(r.item)?.useAction==="bone_meal"){ky(this.world,e.x,e.y,e.z,this.rng)&&!this.creative&&this.inventory.removeAt(n,1);return}const s=Xy(this.world,e,r.item);if(s.ok){s.wear>0&&!this.creative&&this.inventory.damage(n,s.wear),s.consume&&!this.creative&&this.inventory.removeAt(n,1),s.give&&this.giveOrDrop(s.give);return}const a=Wy(this.world,e,r.item,this.player.state.position);if(!a.ok){this.events.onPlaceFailed?.(a.reason);return}this.sound("place",this.materialOf(a.blockId)),this.creative||(this.inventory.removeAt(n,1),a.give&&this.giveOrDrop(a.give))}giveOrDrop(e){const t=this.inventory.add(e);if(!t)return;const{x:n,y:r,z:s}=this.player.state.position;this.drops.spawn(t,n,r+1,s)}tick(){this.world.advanceTime(1),this.creative||this.score.update(this.world.time);const e=af/1e3;for(const[t,n,r,s]of this.containers.furnaces()){const a=by(s,e);if(!a.changed)continue;const o=this.world.getBlock(t,n,r);(o===L.FURNACE||o===L.FURNACE_LIT)&&this.world.setBlock(t,n,r,a.lit?L.FURNACE_LIT:L.FURNACE)}for(const t of this.world.chunks.values())for(let n=0;n<uw;n++){const r=t.cx*le+this.rng.nextInt(le),s=t.cz*we+this.rng.nextInt(we),a=1+this.rng.nextInt(Ze-2);Oy(this.world,r,a,s,this.rng)}}render(){this.applySky(),this.chunkRenderer.update(this.chunkX,this.chunkZ),this.chunkRenderer.rebuildBudgeted(ow),this.dropRenderer?.sync(this.drops.drops,this.clock()/1e3),this.entityRenderer.sync(this.entities.entities,this.camera.position,this.camera.far,Math.max(this.world.dayFactor,Rr),this.clock()/1e3);const e=Math.max(this.world.dayFactor,Rr);this.particleRenderer?.sync(this.particles.particles,.35+.65*e),this.clouds?.update(this.camera.position.x,this.camera.position.z,this.clock()/1e3,e),this.renderer.render(this.scene,this.camera);const t=this.heldView;if(t&&this.showHand&&this.playerAlive){const n=this.clock(),r=Math.min(Math.max((n-this.lastHandFrame)/1e3,0),.1),s=this.player.state.velocity,{x:a,y:o,z:c}=this.player.eyePosition(),l=.3+.7*Math.max(this.world.getSkyLight(Math.floor(a),Math.floor(o),Math.floor(c))/15*e,this.world.getBlockLight(Math.floor(a),Math.floor(o),Math.floor(c))/15);this.lastHandFrame=n,t.setItem(this.inventory.slots[this.inventory.selectedIndex]??null),t.update(r,{swinging:this.handInput.swinging,speed:this.player.state.onGround?Math.hypot(s.x,s.z):0,light:Math.min(1,l)}),t.render(this.renderer,this.camera.aspect)}}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}dispose(){this.dropRenderer?.dispose(),this.particleRenderer?.dispose(),this.clouds?.dispose(this.scene),this.entityRenderer.dispose();for(const e of this.world.chunks.values())this.chunkRenderer.dispose(e.cx,e.cz);this.materials.terrain.dispose(),this.materials.water.dispose(),this.materials.plants.dispose(),this.atlas.dispose(),this.renderer.dispose()}get chunkX(){return Math.floor(this.player.state.position.x/le)}get chunkZ(){return Math.floor(this.player.state.position.z/we)}syncCamera(){const{position:e,yaw:t,pitch:n}=this.player.state,r=this.player.eyePosition();this.playerPosition.set(e.x,e.y,e.z),this.camera.position.set(r.x,r.y,r.z),this.camera.rotation.set(n,t,0)}applySky(){const e=Math.max(this.world.dayFactor,Rr),t=qS(e);this.background.setRGB(t.horizon[0],t.horizon[1],t.horizon[2]);for(const n of[this.materials.terrain,this.materials.water,this.materials.plants])n.uniforms.uDay.value=e,n.uniforms.uFogColor.value.setRGB(t.fog[0],t.fog[1],t.fog[2]),n.uniforms.uCameraPosition.value.copy(this.camera.position)}}const bw=300,yw=.0025,Mw=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight"]);function Sw(){return{held:new Set,locked:!1,flying:!1,sprintLatched:!1,lastForwardTapMs:Number.NEGATIVE_INFINITY,lookYaw:0,lookPitch:0,hotbarSlot:0,attack:!1,usePresses:0,analogForward:0,analogStrafe:0,lookScale:1}}function id(i,e,t){const n=e.some(s=>i.held.has(s))?1:0,r=t.some(s=>i.held.has(s))?1:0;return n-r}function rd(i){return Math.max(-1,Math.min(1,i))}function ww(i){const e=rd(id(i,["KeyW","ArrowUp"],["KeyS","ArrowDown"])+i.analogForward),t=rd(id(i,["KeyD","ArrowRight"],["KeyA","ArrowLeft"])+i.analogStrafe);return{forward:e,strafe:t,jump:i.held.has("Space"),sneak:i.held.has("ShiftLeft")||i.held.has("ShiftRight"),sprint:e>0&&i.sprintLatched,fly:i.flying}}function Wf(i,e,t,n){i.locked&&(i.lookYaw-=e*n*i.lookScale,i.lookPitch-=t*n*i.lookScale)}function Ew(i){const e={dyaw:i.lookYaw,dpitch:i.lookPitch};return i.lookYaw=0,i.lookPitch=0,e}function xc(i){i.held.clear(),i.sprintLatched=!1,i.attack=!1,i.usePresses=0,i.analogForward=0,i.analogStrafe=0}function Tw(i,e,t){return e===0?(i.attack=t&&i.locked,i.locked):e===2?(t&&i.locked&&i.usePresses++,i.locked):!1}function Aw(i){const e=i.usePresses;return i.usePresses=0,e}function Xf(i,e,t){const n=(Math.floor(e)%Kt+Kt)%Kt;n!==i.hotbarSlot&&(i.hotbarSlot=n,t.onHotbarSelect?.(n))}function vc(i,e,t){i.locked!==e&&(i.locked=e,e||xc(i),t.onPauseChange?.(!e))}function Kf(i,e,t,n,r,s,a){if(e==="F3")return t&&!n&&s.onToggleDebug?.(),!0;if(e==="KeyE")return t&&!n&&s.onToggleInventory?.(),!0;if(e.startsWith("Digit")){const o=Number(e.slice(5))-1;return Number.isInteger(o)&&o>=0&&o<Kt?(t&&!n&&(i.hotbarSlot=o,s.onHotbarSelect?.(o)),!0):!1}return i.locked?e==="KeyF"?(t&&!n&&a.canFly&&(i.flying=!i.flying,s.onFlyChange?.(i.flying)),!0):Mw.has(e)?(t?(e==="KeyW"&&!n&&(r-i.lastForwardTapMs<=bw&&(i.sprintLatched=!0),i.lastForwardTapMs=r),i.held.add(e)):(i.held.delete(e),e==="KeyW"&&(i.sprintLatched=!1)),!0):!1:(t||i.held.delete(e),!1)}function Rw(i,e,t={},n={}){const r=n.sensitivity??yw,s=n.now??(()=>performance.now()),a={canFly:n.canFly??!1},o=()=>{if(document.pointerLockElement!==i){const f=i.requestPointerLock();f instanceof Promise&&f.catch(()=>{})}},c=()=>{vc(e,document.pointerLockElement===i,t)},l=f=>{const m=f.target;m instanceof HTMLElement&&(m.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(m.tagName))||Kf(e,f.code,f.type==="keydown",f.repeat,s(),t,a)&&f.preventDefault()},u=()=>document.pointerLockElement===i,d=f=>{u()&&Wf(e,f.movementX,f.movementY,r)},h=f=>{u()&&Tw(e,f.button,f.type==="mousedown")&&f.preventDefault()},p=f=>{!u()||!e.locked||f.deltaY===0||(f.preventDefault(),Xf(e,e.hotbarSlot+Math.sign(f.deltaY),t))},g=()=>{xc(e)},x=f=>{f.preventDefault()};return i.addEventListener("click",o),i.addEventListener("contextmenu",x),document.addEventListener("pointerlockchange",c),document.addEventListener("mousemove",d),document.addEventListener("mousedown",h),document.addEventListener("mouseup",h),window.addEventListener("wheel",p,{passive:!1}),window.addEventListener("keydown",l),window.addEventListener("keyup",l),window.addEventListener("blur",g),()=>{i.removeEventListener("click",o),i.removeEventListener("contextmenu",x),document.removeEventListener("pointerlockchange",c),document.removeEventListener("mousemove",d),document.removeEventListener("mousedown",h),document.removeEventListener("mouseup",h),window.removeEventListener("wheel",p),window.removeEventListener("keydown",l),window.removeEventListener("keyup",l),window.removeEventListener("blur",g),document.pointerLockElement===i&&document.exitPointerLock(),xc(e)}}const qf=["en","ar"],Cw=new Set(["ar"]),Wt=new Map,Xt=new Map;function un(i){return i.split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}const Wa={wool:"White Wool",wool_red:"Red Wool",wool_blue:"Blue Wool",wool_yellow:"Yellow Wool",flower_red:"Red Flower",flower_yellow:"Yellow Flower",flower_blue:"Blue Flower",mushroom_red:"Red Mushroom",mushroom_brown:"Brown Mushroom",ferro_lantern:"Ferro Lantern",furnace_lit:"Furnace (Lit)",door_closed:"Oak Door",door_open:"Oak Door (Open)",farmland_wet:"Wet Farmland",dewberry_full:"Dewberry Bush",dewberry_empty:"Dewberry Bush (Empty)",emberlight:"Emberlight",glowshroom:"Glowshroom",understone:"Understone",understone_bricks:"Understone Bricks",permafrost:"Permafrost",frostglass:"Frostglass",ice:"Ice",cactus:"Cactus",wheat_0:"Wheat Sprout",wheat_1:"Young Wheat",wheat_2:"Growing Wheat",wheat_3:"Ripe Wheat",sapling_sable:"Sable Sapling",sapling_pine:"Pine Sapling",sapling_dune:"Dune Willow Sapling",log:"Sable Log",leaves:"Sable Leaves",log_pine:"Pine Log",leaves_pine:"Pine Leaves",log_dune:"Dune Willow Log",leaves_dune:"Dune Willow Leaves",stone_shard:"Stone Shard",cobbled_understone:"Cobbled Understone"},Yf={air:"الهواء",stone:"حجر",grass:"عشب",dirt:"تراب",cobblestone:"حجر مكسر",sand:"رمل",sandstone:"حجر رملي",gravel:"حصى",water:"ماء",log:"جذع سابل",leaves:"أوراق سابل",planks:"ألواح خشبية",glass:"زجاج",coal_ore:"خام الفحم",copper_ore:"خام النحاس",ferrite_ore:"خام الفيريت",aurum_ore:"خام الأوروم",aetherite_ore:"خام الإيثريت",ember_ore:"خام الجمر",bedrock:"صخر الأساس",snow_block:"كتلة ثلج",snow_grass:"عشب ثلجي",ice:"جليد",permafrost:"أرض متجمدة",frostglass:"زجاج صقيعي",glowcrystal:"بلورة مضيئة",icicle:"دلاية جليدية",cactus:"صبار",tall_grass:"عشب طويل",flower_red:"زهرة حمراء",flower_yellow:"زهرة صفراء",flower_blue:"زهرة زرقاء",mushroom_red:"فطر أحمر",mushroom_brown:"فطر بني",dead_bush:"شجيرة يابسة",torch:"مشعل",crafting_table:"طاولة صناعة",furnace:"فرن",furnace_lit:"فرن موقَد",chest:"صندوق",bed:"سرير",door_closed:"باب خشبي",door_open:"باب خشبي (مفتوح)",bricks:"طوب",stone_bricks:"طوب حجري",mossy_stone:"حجر مطحلب",sandstone_bricks:"طوب رملي",emberstone:"حجر الجمر",emberstone_bricks:"طوب الجمر",rustrock:"صخر الصدأ",rustrock_bricks:"طوب الصدأ",emberlight:"ضوء الجمر",understone:"حجر الأعماق",understone_bricks:"طوب الأعماق",fume_vent:"فتحة أبخرة",farmland:"أرض زراعية",farmland_wet:"أرض زراعية مبللة",wheat_0:"شتلة قمح",wheat_1:"قمح صغير",wheat_2:"قمح متوسط",wheat_3:"قمح ناضج",log_pine:"جذع صنوبر",leaves_pine:"أوراق صنوبر",log_dune:"جذع صفصاف الدون",leaves_dune:"أوراق صفصاف الدون",clay:"طين",voidrock:"صخر العدم",wool:"صوف أبيض",wool_red:"صوف أحمر",wool_blue:"صوف أزرق",wool_yellow:"صوف أصفر",ferro_lantern:"فانوس فيريتي",campfire:"نار مخيم",glowshroom:"فطر مضيء",crystal_block:"كتلة بلورية",aurum_block:"كتلة أوروم",ferrite_block:"كتلة فيريت",copper_block:"كتلة نحاس",coal_block:"كتلة فحم",sapling_sable:"شتلة سابل",sapling_pine:"شتلة صنوبر",sapling_dune:"شتلة صفصاف الدون",dewberry_full:"نبتة توت الندى",dewberry_empty:"نبتة توت الندى (فارغة)"},Lw={stick:"عصا",coal:"فحم",charcoal:"فحم نباتي",raw_ferrite:"فيريت خام",ferrite_ingot:"سبيكة فيريت",raw_copper:"نحاس خام",copper_ingot:"سبيكة نحاس",raw_aurum:"أوروم خام",aurum_ingot:"سبيكة أوروم",aetherite_gem:"جوهرة إيثريت",ember_dust:"غبار الجمر",clay_ball:"كرة طين",brick:"طوبة",stone_shard:"شظية حجر",string:"خيط",leather:"جلد",feather:"ريشة",bone:"عظم",ground_bone:"عظم مطحون",wheat:"قمح",seeds:"بذور",cobbled_understone:"حجر أعماق مكسر"},Pw={apple:"تفاحة",bread:"خبز",dewberry:"توت الندى",raw_meat:"لحم نيء",cooked_meat:"لحم مشوي"},Iw={pickaxe:"معول",axe:"فأس",shovel:"مجرفة",hoe:"معزقة",sword:"سيف"},Dw={head:"خوذة",chest:"درع صدر",legs:"بنطال",feet:"حذاء"},Nw={wood:"Wooden",stone:"Stone",ferrite:"Ferrite",aurum:"Aurum",aetherite:"Aetherite"},$f={wood:"خشبي",stone:"حجري",ferrite:"فيريتي",aurum:"أورومي",aetherite:"إيثريتي"},Uw={head:"Helmet",chest:"Chestplate",legs:"Leggings",feet:"Boots"};for(const i of Qa)i&&(Wt.set(`block.${i.name}`,Wa[i.name]??un(i.name)),Xt.set(`block.${i.name}`,Yf[i.name]??Wa[i.name]??un(i.name)));for(const i of Qa)i&&(kc.has(i.name)||(Wt.set(`item.${i.name}`,Wa[i.name]??un(i.name)),Xt.set(`item.${i.name}`,Yf[i.name]??un(i.name))));for(const i of pf)Wt.set(`item.${i}`,Wa[i]??un(i)),Xt.set(`item.${i}`,Lw[i]??un(i));for(const i of mf)Wt.set(`item.${i.id}`,un(i.id)),Xt.set(`item.${i.id}`,Pw[i.id]??un(i.id));Wt.set("item.bow","Shortbow");Xt.set("item.bow","قوس قصير");Wt.set("item.arrow","Arrow");Xt.set("item.arrow","سهم");Wt.set("item.ground_bone","Ground Bone");Xt.set("item.ground_bone","عظم مطحون");Wt.set("item.name_tag","Name Tag");Xt.set("item.name_tag","بطاقة تسمية");Wt.set("item.bucket","Bucket");Xt.set("item.bucket","دلو");Wt.set("item.water_bucket","Water Bucket");Xt.set("item.water_bucket","دلو ماء");for(const i of gf)for(const e of _f)Wt.set(`item.${i.name}_${e}`,`${Nw[i.name]} ${un(e)}`),Xt.set(`item.${i.name}_${e}`,`${Iw[e]??un(e)} ${$f[i.name]}`);Wt.set("item.ferrite_shears","Ferrite Shears");Xt.set("item.ferrite_shears","مقص فيريتي");for(const i of xf)for(const e of vf)Wt.set(`item.${i.name}_${e}`,`${un(i.name)} ${Uw[e]}`),Xt.set(`item.${i.name}_${e}`,`${Dw[e]} ${$f[i.name]??un(i.name)}`);const Fw={bramblehog:"Bramblehog",woolback:"Woolback",cluckhen:"Cluckhen",hornbleat:"Hornbleat",cave_crawler:"Cave Crawler",shadewisp:"Shadewisp",rattler:"Rattler",rime_wisp:"Rime Wisp"},kw={bramblehog:"شوكي",woolback:"صوفان",cluckhen:"دجاجة",hornbleat:"قرنان",cave_crawler:"زاحف الكهوف",shadewisp:"وهج الظل",rattler:"قعقع",rime_wisp:"وهج الصقيع"};for(const i of ws)Wt.set(`creature.${i.id}`,Fw[i.id]??un(i.id)),Xt.set(`creature.${i.id}`,kw[i.id]??un(i.id));const Ow={ocean:"Ocean",beach:"Beach",plains:"Plains",forest:"Forest",desert:"Desert",mountains:"Mountains",snow_taiga:"Snowy Taiga"},Bw={ocean:"محيط",beach:"شاطئ",plains:"سهول",forest:"غابة",desert:"صحراء",mountains:"جبال",snow_taiga:"تايغا ثلجية"};for(const[i,e]of Object.entries(Ow))Wt.set(`biome.${i}`,e),Xt.set(`biome.${i}`,Bw[i]??e);const zw={"ui.play":"Play","ui.new_world":"New World","ui.continue":"Continue","ui.world_name":"World Name","ui.seed":"Seed","ui.seed_placeholder":"leave empty for random","ui.game_mode":"Game Mode","ui.survival":"Survival","ui.creative":"Creative","ui.create":"Create","ui.load":"Load","ui.delete":"Delete","ui.back":"Back","ui.resume":"Resume","ui.settings":"Settings","ui.save_and_quit":"Save and Quit","ui.paused":"Paused","ui.inventory":"Inventory","ui.crafting":"Crafting","ui.creative_inventory":"Creative Inventory","ui.encyclopedia":"Encyclopedia","ui.health":"Health","ui.hunger":"Hunger","ui.breath":"Breath","ui.xp":"Experience","ui.level":"Level","ui.day":"Day","ui.time":"Time","ui.death_title":"You Died!","ui.respawn":"Respawn","ui.time_survived":"Time survived","ui.drops_lost":"Your items dropped where you died","ui.language":"Language","ui.render_distance":"Render Distance","ui.fov":"Field of View","ui.mouse_sensitivity":"Mouse Sensitivity","ui.volume_master":"Master Volume","ui.volume_music":"Music Volume","ui.volume_sfx":"Effects Volume","ui.invert_y":"Invert Y Axis","ui.quality":"Graphics Quality","ui.quality_low":"Low","ui.quality_medium":"Medium","ui.quality_high":"High","ui.fullscreen":"Fullscreen","ui.vsync":"VSync","ui.on":"On","ui.off":"Off","ui.keybinds":"Controls","ui.move_forward":"Move Forward","ui.move_back":"Move Back","ui.move_left":"Move Left","ui.move_right":"Move Right","ui.jump":"Jump","ui.sneak":"Sneak","ui.sprint":"Sprint","ui.inventory_key":"Inventory","ui.drop":"Drop Item","ui.attack":"Attack / Mine","ui.use":"Use / Place","ui.pick_block":"Pick Block","ui.toggle_fly":"Toggle Flight (Creative)","ui.encyclopedia_key":"Encyclopedia","ui.recipe_hint":"Recipes you can make are highlighted","ui.smelt":"Smelting","ui.fuel":"Fuel","ui.input":"Input","ui.output":"Output","ui.empty":"Empty","ui.search":"Search","ui.all":"All","ui.blocks":"Blocks","ui.items":"Items","ui.tools":"Tools","ui.armor":"Armor","ui.food":"Food","ui.creatures":"Creatures","ui.biomes":"Biomes","ui.obtained":"Obtained","ui.not_obtained":"Not obtained","ui.how_to_craft":"How to craft","ui.drops":"Drops","ui.hp":"Health","ui.found_in":"Found in","ui.at_y":"Below y =","ui.light":"Light","ui.day_light":"Daylight","ui.night_light":"Nightlight","ui.tool_required":"Tool","ui.any_tool":"Any tool","ui.hand":"Hand","ui.respawn_set":"Respawn point set","ui.sleeping":"Sleeping...","ui.morning":"Good morning!","ui.must_be_night":"You can only sleep at night","ui.monsters_nearby":"There are monsters nearby","ui.renamed":"Renamed to","ui.tamed":"Tamed!","ui.breed_ready":"Love mode","ui.baby_born":"A baby was born!","ui.food_level":"Food","ui.saturation":"Saturation","ui.eat_hint":"Right-click to eat","ui.place_hint":"Right-click to place","ui.no_room":"Not enough room","ui.night_speed":"Sleep to skip the night","ui.saved":"World saved","ui.autosaving":"Autosaving...","ui.loading":"Generating world...","ui.loading_chunks":"Loading chunks...","ui.controls_hint":"WASD move · Space jump · Shift sneak · E inventory · Q drop · F flight (creative) · Esc pause","ui.click_to_play":"Click to Play","ui.release_mouse":"Press Esc to release the mouse","ui.hide_ui":"F1 to hide interface","ui.help":"Help","ui.enable_audio":"Sound","ui.break_blocks":"To break blocks you need","ui.creative_only":"Creative mode only","ui.copied":"Copied to clipboard","ui.unknown_recipe":"No matching recipe","ui.learned":"Learned","ui.muted":"Muted"},Gw={"ui.play":"العب","ui.new_world":"عالم جديد","ui.continue":"متابعة","ui.world_name":"اسم العالم","ui.seed":"البذرة","ui.seed_placeholder":"اتركه فارغًا لعشوائية","ui.game_mode":"نمط اللعب","ui.survival":"البقاء","ui.creative":"الإبداع","ui.create":"إنشاء","ui.load":"تحميل","ui.delete":"حذف","ui.back":"رجوع","ui.resume":"استئناف","ui.settings":"الإعدادات","ui.save_and_quit":"حفظ وخروج","ui.paused":"متوقف مؤقتًا","ui.inventory":"حقيبة","ui.crafting":"صناعة","ui.creative_inventory":"حقيبة الإبداع","ui.encyclopedia":"الموسوعة","ui.health":"الصحة","ui.hunger":"الجوع","ui.breath":"النفس","ui.xp":"الخبرة","ui.level":"المستوى","ui.day":"اليوم","ui.time":"الوقت","ui.death_title":"لقد متّ!","ui.respawn":"إعادة الظهور","ui.time_survived":"مدة البقاء","ui.drops_lost":"سقطت أدواتك حيث مت","ui.language":"اللغة","ui.render_distance":"مسافة العرض","ui.fov":"مجال الرؤية","ui.mouse_sensitivity":"حساسية الفأرة","ui.volume_master":"الصوت العام","ui.volume_music":"الموسيقى","ui.volume_sfx":"المؤثرات الصوتية","ui.invert_y":"اعكس المحور Y","ui.quality":"جودة الرسوميات","ui.quality_low":"منخفضة","ui.quality_medium":"متوسطة","ui.quality_high":"عالية","ui.fullscreen":"ملء الشاشة","ui.vsync":"مزامنة عمودية","ui.on":"تشغيل","ui.off":"إيقاف","ui.keybinds":"التحكم","ui.move_forward":"تقدّم","ui.move_back":"تراجع","ui.move_left":"يسار","ui.move_right":"يمين","ui.jump":"قفز","ui.sneak":"انخفاض","ui.sprint":"عدو","ui.inventory_key":"الحقيبة","ui.drop":"إسقاط العنصر","ui.attack":"هجوم / تعدين","ui.use":"استخدام / وضع","ui.pick_block":"التقاط الكتلة","ui.toggle_fly":"تفعيل الطيران (الإبداع)","ui.encyclopedia_key":"الموسوعة","ui.recipe_hint":"الوصفات المتاحة مميزة","ui.smelt":"صهر","ui.fuel":"وقود","ui.input":"المدخل","ui.output":"المخرج","ui.empty":"فارغ","ui.search":"بحث","ui.all":"الكل","ui.blocks":"كتل","ui.items":"عناصر","ui.tools":"أدوات","ui.armor":"دروع","ui.food":"طعام","ui.creatures":"مخلوقات","ui.biomes":"بيئات","ui.obtained":"تم الحصول عليه","ui.not_obtained":"لم يتم الحصول عليه","ui.how_to_craft":"طريقة الصناعة","ui.drops":"الإسقاطات","ui.hp":"الصحة","ui.found_in":"يتواجد في","ui.at_y":"تحت مستوى","ui.light":"الضوء","ui.day_light":"ضوء النهار","ui.night_light":"ضوء الليل","ui.tool_required":"الأداة","ui.any_tool":"أي أداة","ui.hand":"اليد","ui.respawn_set":"تم تحديد نقطة الظهور","ui.sleeping":"أنت نائم...","ui.morning":"صباح الخير!","ui.must_be_night":"يمكنك النوم في الليل فقط","ui.monsters_nearby":"هناك وحوش قريبة","ui.renamed":"تم التسمية","ui.tamed":"تم الترويض!","ui.breed_ready":"جاهز للتزاوج","ui.baby_born":"وُلد صغير!","ui.food_level":"الشبع","ui.saturation":"الإشباع","ui.eat_hint":"انقر بالزر الأيمن للأكل","ui.place_hint":"انقر بالزر الأيمن للوضع","ui.no_room":"لا توجد مساحة كافية","ui.night_speed":"نم لتخطي الليل","ui.saved":"تم حفظ العالم","ui.autosaving":"جارٍ الحفظ التلقائي...","ui.loading":"جارٍ توليد العالم...","ui.loading_chunks":"جارٍ تحميل المقاطع...","ui.controls_hint":"WASD للحركة · مسافة للقفز · Shift للانخفاض · E للحقيبة · Q للإسقاط · F للطيران (الإبداع) · Esc للإيقاف","ui.click_to_play":"انقر للعب","ui.release_mouse":"اضغط Esc لتحرير الفأرة","ui.hide_ui":"F1 لإخفاء الواجهة","ui.help":"مساعدة","ui.enable_audio":"الصوت","ui.break_blocks":"لكسر هذه الكتلة تحتاج","ui.creative_only":"في نمط الإبداع فقط","ui.copied":"تم النسخ","ui.unknown_recipe":"لا توجد وصفة مطابقة","ui.learned":"مكتشفة","ui.muted":"صامت"};for(const[i,e]of Object.entries(zw))Wt.set(i,e);for(const[i,e]of Object.entries(Gw))Xt.set(i,e);const Hw={"game.title":"King Craft","ui.game_menu":"Game Menu","ui.save_quit":"Save and Quit to Title","game.save_now":"Save now","game.new_world_confirm":"Delete this saved world and start again?","game.info_save_loaded":"save loaded","game.info_new_world":"new world","game.info_no_saving":"saving unavailable in this browser","game.controls_desktop":`Left mouse break · Right mouse place or use · Wheel or 1-9 hotbar
WASD move · Space jump · Shift sneak · double-tap W sprint
E inventory · J encyclopedia · F fly (creative) · F3 debug · Esc pause`,"game.food":"Food","game.air":"Air","game.close":"Close","game.crafting_table":"Crafting table","game.chest":"Chest","game.furnace":"Furnace","game.furnace_slots":"Input · Fuel · Output","game.all_items":"All items","game.furnace_burning":"Fuel {fuel}% · Smelting {smelt}%","game.furnace_idle":"Not burning","game.toast_stronger_tool":"This needs a stronger tool","game.toast_no_support":"Needs a solid block below","game.toast_wrong_soil":"Cannot be planted here","game.toast_hit_by":"Hit by {name} (-{amount})","game.toast_drowning":"You are drowning","game.toast_starving":"You are starving","game.toast_saved":"World saved","game.toast_saved_session":"Saved for this session only","game.toast_save_failed":"Saving failed","game.toast_load_failed":"The saved world could not be loaded. Starting fresh.","game.toast_slept":"You slept through the night. Spawn point set.","game.toast_bed_day":"Spawn point set. You can only sleep at night.","game.death_mob":"You were defeated by a creature.","game.death_fall":"You fell from a high place.","game.death_drown":"You ran out of air.","game.death_starve":"You starved.","game.death_void":"You fell out of the world.","game.death_items":"Your items were dropped where you fell.","game.view_distance":"View distance","game.look_speed":"Look speed","game.hud_size":"HUD size","game.touch_controls":"Touch controls","game.auto":"Auto","game.sound":"Sound","game.difficulty":"Difficulty","game.diff_peaceful":"Peaceful","game.diff_easy":"Easy","game.diff_normal":"Normal","game.diff_hard":"Hard","game.settings_note":"Quality sets the default view distance and pixel density. Settings are saved in this browser.","game.language_note":"The new language applies instantly, without saving and reloading.","game.touch_bag":"Bag","game.touch_pause":"Pause","game.touch_sneak":"Sneak","game.touch_break":"Break","game.touch_place":"Place","game.touch_fly":"Fly","game.touch_sprint":"Sprint","game.touch_down":"Down","game.rotate_title":"Turn your phone sideways","game.rotate_hint":"King Craft is played in landscape.","game.touch_jump":"Jump","game.recipes":"Recipes","game.search_placeholder":"Search by name","game.no_results":"Nothing found","game.entries":"{count} entries","game.fact_hardness":"Hardness {value}","game.fact_unbreakable":"Cannot be broken","game.fact_tool":"Best tool: {tool}","game.fact_tier":"Needs a tool of tier {tier} or better to drop anything","game.fact_drops":"Drops: {items}","game.fact_drops_nothing":"Drops nothing","game.fact_light":"Gives off light level {value}","game.fact_made_by_hand":"Crafted by hand","game.fact_made_at_table":"Crafted at a crafting table","game.fact_ingredients":"Ingredients: {items}","game.fact_makes":"Makes {count} × {item}","game.fact_smelts_into":"Smelts into {item} in {seconds} s","game.fact_smelted_from":"Smelted from {item}","game.fact_used_in":"Used to make: {items}","game.fact_material":"A crafting material","game.fact_fuel":"Burns as fuel for {seconds} s","game.fact_food":"Restores {hunger} food","game.fact_tool_stats":"{kind}, tier {tier}, durability {durability}, damage {damage}","game.fact_health":"Health {value}","game.fact_behaviour_passive":"Peaceful, runs away when hurt","game.fact_behaviour_neutral":"Peaceful until attacked","game.fact_behaviour_hostile":"Hostile at night and in the dark","game.fact_damage":"Attack damage {value}","game.fact_ranged":"Attacks from up to {range} blocks away","game.fact_burns":"Burns in direct sunlight","game.fact_found_in":"Found in: {places}","game.fact_underground":"underground","game.anywhere":"anywhere","game.tool_pickaxe":"Pickaxe","game.tool_axe":"Axe","game.tool_shovel":"Shovel","game.tool_hoe":"Hoe","game.tool_sword":"Sword","game.tool_shears":"Shears"},Vw={"game.title":"كينغ كرافت","ui.game_menu":"قائمة اللعبة","ui.save_quit":"احفظ واخرج إلى البداية","game.save_now":"احفظ الآن","game.new_world_confirm":"هل تريد حذف هذا العالم المحفوظ والبدء من جديد؟","game.info_save_loaded":"تم تحميل الحفظ","game.info_new_world":"عالم جديد","game.info_no_saving":"الحفظ غير متاح في هذا المتصفح","game.controls_desktop":`زر الفأرة الأيسر للكسر · الأيمن للوضع أو الاستخدام · العجلة أو 1-9 للشريط
WASD للحركة · المسافة للقفز · Shift للتسلل · W مرتين للركض
E للحقيبة · J للموسوعة · F للطيران (الإبداع) · F3 للتشخيص · Esc للإيقاف`,"game.food":"الطعام","game.air":"الهواء","game.close":"إغلاق","game.crafting_table":"طاولة الصناعة","game.chest":"الصندوق","game.furnace":"الفرن","game.furnace_slots":"المادة · الوقود · الناتج","game.all_items":"كل العناصر","game.furnace_burning":"الوقود {fuel}% · الصهر {smelt}%","game.furnace_idle":"الفرن مطفأ","game.toast_stronger_tool":"تحتاج أداة أقوى","game.toast_no_support":"تحتاج كتلة صلبة تحتها","game.toast_wrong_soil":"لا يمكن زراعتها هنا","game.toast_hit_by":"أصابك {name} (-{amount})","game.toast_drowning":"أنت تغرق","game.toast_starving":"أنت تتضوّر جوعاً","game.toast_saved":"تم حفظ العالم","game.toast_saved_session":"حُفظ لهذه الجلسة فقط","game.toast_save_failed":"فشل الحفظ","game.toast_load_failed":"تعذّر تحميل العالم المحفوظ، فبدأ عالم جديد.","game.toast_slept":"نمت حتى الصباح، وحُدّدت نقطة العودة.","game.toast_bed_day":"حُدّدت نقطة العودة. لا يمكنك النوم إلا ليلاً.","game.death_mob":"هزمك أحد المخلوقات.","game.death_fall":"سقطت من مكان مرتفع.","game.death_drown":"نفد منك الهواء.","game.death_starve":"مت من الجوع.","game.death_void":"سقطت خارج العالم.","game.death_items":"سقطت أغراضك في المكان الذي مت فيه.","game.view_distance":"مدى الرؤية","game.look_speed":"سرعة الالتفات","game.hud_size":"حجم الواجهة","game.touch_controls":"أزرار اللمس","game.auto":"تلقائي","game.sound":"الصوت","game.difficulty":"الصعوبة","game.diff_peaceful":"مسالم","game.diff_easy":"سهل","game.diff_normal":"عادي","game.diff_hard":"صعب","game.settings_note":"تحدد الجودة مدى الرؤية الافتراضي ودقة العرض. تُحفظ الإعدادات في هذا المتصفح.","game.language_note":"اللغة الجديدة تُطبَّق فورًا، دون حفظ الصفحة ولا إعادة تحميلها.","game.touch_bag":"الحقيبة","game.touch_pause":"إيقاف","game.touch_sneak":"تسلل","game.touch_break":"كسر","game.touch_place":"وضع","game.touch_fly":"طيران","game.touch_sprint":"ركض","game.touch_down":"نزول","game.rotate_title":"اقلب جوالك على جنب","game.rotate_hint":"كينغ كرافت تُلعب بالوضع الأفقي.","game.touch_jump":"قفز","game.recipes":"الوصفات","game.search_placeholder":"ابحث بالاسم","game.no_results":"لا توجد نتائج","game.entries":"{count} مدخلاً","game.fact_hardness":"الصلابة {value}","game.fact_unbreakable":"لا يمكن كسرها","game.fact_tool":"الأداة المناسبة: {tool}","game.fact_tier":"تحتاج أداة من المستوى {tier} أو أعلى لتسقط شيئاً","game.fact_drops":"تُسقط: {items}","game.fact_drops_nothing":"لا تُسقط شيئاً","game.fact_light":"تُصدر ضوءاً بمستوى {value}","game.fact_made_by_hand":"تُصنع باليد","game.fact_made_at_table":"تُصنع على طاولة الصناعة","game.fact_ingredients":"المكونات: {items}","game.fact_makes":"تنتج {count} × {item}","game.fact_smelts_into":"تُصهر إلى {item} في {seconds} ث","game.fact_smelted_from":"تُصهر من {item}","game.fact_used_in":"تُستخدم لصنع: {items}","game.fact_material":"مادة للصناعة","game.fact_fuel":"تشتعل وقوداً لمدة {seconds} ث","game.fact_food":"تعيد {hunger} من الطعام","game.fact_tool_stats":"{kind}، المستوى {tier}، المتانة {durability}، الضرر {damage}","game.fact_health":"الصحة {value}","game.fact_behaviour_passive":"مسالم، يهرب إذا أُصيب","game.fact_behaviour_neutral":"مسالم ما لم تهاجمه","game.fact_behaviour_hostile":"عدائي ليلاً وفي الظلام","game.fact_damage":"ضرر الهجوم {value}","game.fact_ranged":"يهاجم من مسافة تصل إلى {range} كتلة","game.fact_burns":"يحترق تحت أشعة الشمس المباشرة","game.fact_found_in":"يوجد في: {places}","game.fact_underground":"تحت الأرض","game.anywhere":"في كل مكان","game.tool_pickaxe":"معول","game.tool_axe":"فأس","game.tool_shovel":"مجرفة","game.tool_hoe":"معزقة","game.tool_sword":"سيف","game.tool_shears":"مقص"};for(const[i,e]of Object.entries(Hw))Wt.set(i,e);for(const[i,e]of Object.entries(Vw))Xt.set(i,e);const Xa={en:Wt,ar:Xt},Ww=[{id:"en",label:"English"},{id:"ar",label:"العربية"}];function it(i,e,t){let n=Xa[e]?.get(i);if(n===void 0&&(n=Xa.en.get(i)),n===void 0)return i;if(t)for(const[r,s]of Object.entries(t))n=n.split(`{${r}}`).join(String(s));return n}function Xw(i,e){return it(`block.${i}`,e)}function gn(i,e){const t=Xa[e]?.get(`item.${i}`);if(t!==void 0)return t;const n=Xa.en.get(`item.${i}`);return n!==void 0?n:it(`block.${i}`,e)}function Zf(i,e){return it(`creature.${i}`,e)}function Kw(i,e){return it(`biome.${i}`,e)}function qw(i){return Cw.has(i)?"rtl":"ltr"}let so="en";function Yw(i){for(const e of i){const t=e.toLowerCase().split("-")[0];if(qf.includes(t))return t}return"en"}function $w(i){return typeof i=="string"&&qf.includes(i)}function sd(i,e=typeof document>"u"?null:document.documentElement){so=i,e&&(e.lang=i,e.dir=qw(i))}function re(i,e){return it(i,so,e)}function Jf(i){return gn(i,so)}function Zw(i){return Zf(i,so)}const Jw=.006,wr=56,Qw=220,ad=10,jw=350,od="bw-touch-styles",e1=`
.bw-touch-root{position:absolute;inset:0;z-index:1;pointer-events:none;touch-action:none;-webkit-user-select:none;user-select:none}
.bw-look{position:absolute;inset:0;pointer-events:auto}
.bw-stick{position:absolute;left:calc(18px + env(safe-area-inset-left));bottom:calc(18px + env(safe-area-inset-bottom));width:${wr*2}px;height:${wr*2}px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);pointer-events:auto}
.bw-knob{position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px 0 0 -24px;border-radius:50%;background:rgba(255,255,255,.45)}
.bw-pad{position:absolute;right:calc(16px + env(safe-area-inset-right));bottom:calc(16px + env(safe-area-inset-bottom));display:grid;grid-template-columns:60px 68px;grid-template-rows:60px 68px;grid-template-areas:"a b" "s j";gap:8px;pointer-events:none;direction:ltr}
.bw-tbtn{width:56px;height:56px;border-radius:4px;border:2px solid rgba(255,255,255,.55);box-shadow:inset 0 -3px 0 rgba(0,0,0,.35);background:rgba(0,0,0,.32);color:#eef;font:600 12px/1 var(--ui-font);pointer-events:auto;touch-action:none;display:flex;align-items:center;justify-content:center;text-align:center;-webkit-tap-highlight-color:transparent}
.bw-tbtn:active{background:rgba(255,255,255,.28)}
.bw-tbtn.ico{background-repeat:no-repeat;background-position:center;background-size:36px 36px;image-rendering:pixelated}
.bw-tbtn.on{background-color:rgba(90,170,90,.6);border-color:#bff5b0}
.bw-tbtn.off{visibility:hidden}
.bw-pad .bw-tbtn{width:100%;height:100%}
.bw-pad .sprint,.bw-pad .fly{grid-area:a}
.bw-pad .down{grid-area:b}
.bw-pad .sneak{grid-area:s}
.bw-pad .jump{grid-area:j;background-size:44px 44px}
.bw-top{position:absolute;right:calc(14px + env(safe-area-inset-right));top:calc(10px + env(safe-area-inset-top));display:flex;gap:8px;pointer-events:none;direction:ltr}
.bw-top .bw-tbtn{width:44px;height:44px;background-size:28px 28px}
.bw-rotate{display:none;position:fixed;inset:0;z-index:50;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#14100c;color:#fff;font:700 18px/1.4 var(--ui-font);text-align:center;padding:24px;text-shadow:2px 2px 0 #000}
.bw-rotate p{margin:0;font-weight:500;font-size:14px;opacity:.75}
.bw-rotate i{width:72px;height:72px;background-size:72px 72px;image-rendering:pixelated;animation:bw-turn 2.2s ease-in-out infinite}
@keyframes bw-turn{0%,25%{transform:rotate(0)}55%,100%{transform:rotate(-90deg)}}
@media (orientation:portrait){body.bw-mobile .bw-rotate{display:flex}}
.bw-touch .bw-bottom{bottom:calc(150px + env(safe-area-inset-bottom))}
@media (orientation:landscape){.bw-touch .bw-bottom{bottom:calc(6px + env(safe-area-inset-bottom))}}
.bw-touch .bw-hud{z-index:2}
.bw-touch .bw-hotbar{pointer-events:auto}
`;function qc(){if(document.getElementById(od))return;const i=document.createElement("style");i.id=od,i.textContent=e1+M1(),document.head.append(i)}let Ni=null;function t1(i){qc(),document.body.classList.add("bw-mobile"),Ni||(Ni=Pn("div","bw-rotate",i),Pn("i","phone",Ni),Pn("div","t",Ni),Pn("p","",Ni)),Ni.querySelector(".t").textContent=re("game.rotate_title"),Ni.querySelector("p").textContent=re("game.rotate_hint")}function n1(){document.body.classList.remove("bw-mobile")}function i1(){try{const i=document.documentElement,e=()=>screen.orientation?.lock?.("landscape").catch(()=>{});!document.fullscreenElement&&i.requestFullscreen?i.requestFullscreen({navigationUI:"hide"}).then(e,e):e()}catch{}}function Pn(i,e,t,n=""){const r=document.createElement(i);return r.className=e,n&&(r.textContent=n),t.append(r),r}function ld(i,e,t,n){qc();const r=Pn("div","bw-touch-root hidden",i),s=Pn("div","bw-look",r),a=Pn("div","bw-stick",r),o=Pn("div","bw-knob",a),c=Pn("div","bw-top",r),l=Pn("div","bw-pad",r),u=[],d=(T,D,q)=>{T.addEventListener(D,q),u.push(()=>T.removeEventListener(D,q))};let h=null;const p=(T,D)=>{const q=Math.hypot(T,D),J=q>wr?wr/q:1,z=T*J,K=D*J;o.style.transform=`translate(${z}px,${K}px)`,e.analogStrafe=z/wr,e.analogForward=-K/wr},g=()=>{const T=a.getBoundingClientRect();return{x:T.left+T.width/2,y:T.top+T.height/2}};d(a,"pointerdown",T=>{T.preventDefault(),h=T.pointerId,a.setPointerCapture(T.pointerId);const D=g();p(T.clientX-D.x,T.clientY-D.y)}),d(a,"pointermove",T=>{if(T.pointerId!==h)return;const D=g();p(T.clientX-D.x,T.clientY-D.y)});const x=T=>{T.pointerId===h&&(h=null,p(0,0))};d(a,"pointerup",x),d(a,"pointercancel",x);const f=new Map;d(s,"pointerdown",T=>{T.preventDefault(),s.setPointerCapture(T.pointerId);const D={x:T.clientX,y:T.clientY,startX:T.clientX,startY:T.clientY,start:performance.now(),timer:0,holding:!1};D.timer=window.setTimeout(()=>{Math.hypot(D.x-D.startX,D.y-D.startY)<=ad&&(D.holding=!0,e.attack=e.locked)},jw),f.set(T.pointerId,D)}),d(s,"pointermove",T=>{const D=f.get(T.pointerId);D&&(Wf(e,T.clientX-D.x,T.clientY-D.y,Jw),D.x=T.clientX,D.y=T.clientY)});const m=T=>{const D=f.get(T.pointerId);if(!D)return;f.delete(T.pointerId),window.clearTimeout(D.timer),D.holding&&(e.attack=!1);const q=Math.hypot(T.clientX-D.startX,T.clientY-D.startY);!D.holding&&q<=ad&&performance.now()-D.start<=Qw&&e.locked&&e.usePresses++};d(s,"pointerup",m),d(s,"pointercancel",m);const M=(T,D,q,J,z)=>{const K=Pn("button",`bw-tbtn ${z?`ico ${z}`:""}`,T);return K.type="button",K.setAttribute("aria-label",D),K.title=D,d(K,"pointerdown",G=>{G.preventDefault(),G.stopPropagation(),K.setPointerCapture(G.pointerId),q()}),J&&(d(K,"pointerup",()=>J()),d(K,"pointercancel",()=>J())),K},A=T=>[()=>e.held.add(T),()=>e.held.delete(T)];M(c,re("game.touch_pause"),()=>n.onPause(),void 0,"pause"),M(c,re("game.touch_bag"),()=>t.onToggleInventory?.(),void 0,"bag");const[y,R]=A("Space");let E=null,I=null,v=null,w=null;const U=()=>{E?.classList.toggle("on",e.held.has("ShiftLeft")),v?.classList.toggle("on",e.sprintLatched),I?.classList.toggle("on",e.flying),w?.classList.toggle("off",!e.flying)};return n.canFly?I=M(l,re("game.touch_fly"),()=>{Kf(e,"KeyF",!0,!1,performance.now(),t,{canFly:!0}),U()},void 0,"fly"):v=M(l,re("game.touch_sprint"),()=>{e.sprintLatched=!e.sprintLatched,U()},void 0,"sprint"),n.canFly&&(w=M(l,re("game.touch_down"),...A("ShiftRight"),"down")),E=M(l,re("game.touch_sneak"),()=>{e.held.has("ShiftLeft")?e.held.delete("ShiftLeft"):e.held.add("ShiftLeft"),U()},void 0,"sneak"),M(l,re("game.touch_jump"),y,R,"jump"),{root:r,setVisible(T){r.classList.toggle("hidden",!T),document.body.classList.toggle("bw-touch",T),T&&U()},detach(){for(const T of u)T();r.remove(),document.body.classList.remove("bw-touch")}}}const cd={stone:{freq:1700,q:1.2,filter:"bandpass"},dirt:{freq:520,q:.8,filter:"lowpass"},grass:{freq:900,q:.7,filter:"bandpass"},sand:{freq:3200,q:.6,filter:"highpass"},wood:{freq:760,q:3,filter:"bandpass"},plant:{freq:4200,q:.8,filter:"bandpass"},glass:{freq:3600,q:8,filter:"bandpass"},metal:{freq:2400,q:12,filter:"bandpass"},wool:{freq:380,q:.5,filter:"lowpass"},snow:{freq:2600,q:.5,filter:"highpass"},liquid:{freq:700,q:2,filter:"lowpass"},gem:{freq:3e3,q:10,filter:"bandpass"}};function as(i,e,t,n=0,r=1){const s=cd[i]??cd.stone;return{type:"noise",filter:s.filter,frequency:s.freq*r,q:s.q,duration:e,gain:t,delay:n}}function r1(i,e="stone"){switch(i){case"dig":return[as(e,.06,.35)];case"break":return[as(e,.16,.6),as(e,.1,.35,.05,.7)];case"place":return[as(e,.08,.5,0,.8),{type:"tone",wave:"sine",from:180,to:120,duration:.07,gain:.25,delay:0}];case"step":return[as(e,.05,.18,0,.9)];case"hurt":return[{type:"tone",wave:"square",from:320,to:140,duration:.18,gain:.25,delay:0},{type:"noise",filter:"lowpass",frequency:900,q:.7,duration:.12,gain:.3,delay:0}];case"craft":return[{type:"tone",wave:"triangle",from:660,to:660,duration:.09,gain:.22,delay:0},{type:"tone",wave:"triangle",from:990,to:990,duration:.12,gain:.2,delay:.08}];case"eat":return[0,.12,.24].map(t=>({type:"noise",filter:"bandpass",frequency:1400,q:1.5,duration:.06,gain:.3,delay:t}));case"pickup":return[{type:"tone",wave:"sine",from:700,to:1300,duration:.08,gain:.18,delay:0}];default:return[]}}const s1=.035;class a1{constructor(){P(this,"ctx",null);P(this,"master",null);P(this,"noiseBuffer",null);P(this,"volume",.7);P(this,"lastPlayed",new Map)}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.master&&(this.master.gain.value=this.volume)}get muted(){return this.volume<=0}unlock(){if(this.volume<=0)return;const e=window.AudioContext??window.webkitAudioContext;if(e){if(!this.ctx){this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const t=Math.floor(this.ctx.sampleRate*.5);this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);let r=38177486;for(let s=0;s<t;s++)r=r*1664525+1013904223>>>0,n[s]=r/2147483648-1}this.ctx.state==="suspended"&&this.ctx.resume()}}play(e,t="stone"){const n=this.ctx,r=this.master;if(!n||!r||this.volume<=0||n.state!=="running")return;const s=`${e}:${t}`,a=n.currentTime;if(!(a-(this.lastPlayed.get(s)??-1)<s1)){this.lastPlayed.set(s,a);for(const o of r1(e,t)){const c=a+o.delay,l=n.createGain();if(l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(o.gain,c+.005),l.gain.exponentialRampToValueAtTime(1e-4,c+o.duration),l.connect(r),o.type==="noise"&&this.noiseBuffer){const u=n.createBufferSource();u.buffer=this.noiseBuffer;const d=n.createBiquadFilter();d.type=o.filter,d.frequency.value=o.frequency,d.Q.value=o.q,u.connect(d),d.connect(l),u.start(c,Math.random()*.3,o.duration+.02)}else if(o.type==="tone"){const u=n.createOscillator();u.type=o.wave,u.frequency.setValueAtTime(o.from,c),u.frequency.exponentialRampToValueAtTime(Math.max(1,o.to),c+o.duration),u.connect(l),u.start(c),u.stop(c+o.duration+.02)}}}}}const o1=250,l1=500;class c1{constructor(e,t){P(this,"raf",0);P(this,"last",0);P(this,"accumulator",0);P(this,"running",!1);P(this,"frames",0);P(this,"windowStarted",0);P(this,"fpsValue",0);P(this,"tickMs");P(this,"handlers");P(this,"step",e=>{if(!this.running)return;const t=Math.min(e-this.last,o1);for(this.last=e,this.accumulator+=t;this.accumulator>=this.tickMs;)this.handlers.tick(),this.accumulator-=this.tickMs;this.handlers.render(),this.frames+=1,e-this.windowStarted>=l1&&(this.fpsValue=this.frames*1e3/(e-this.windowStarted),this.frames=0,this.windowStarted=e),this.raf=requestAnimationFrame(this.step)});this.tickMs=e,this.handlers=t}get fps(){return this.fpsValue}get isRunning(){return this.running}start(){this.running||(this.running=!0,this.last=performance.now(),this.windowStarted=this.last,this.frames=0,this.accumulator=0,this.raf=requestAnimationFrame(this.step))}stop(){this.running&&(this.running=!1,cancelAnimationFrame(this.raf))}}class u1{constructor(e=60){P(this,"samples",[]);this.window=e}add(e){!Number.isFinite(e)||e<0||(this.samples.push(e),this.samples.length>this.window&&this.samples.shift())}get average(){return this.samples.length===0?0:this.samples.reduce((e,t)=>e+t,0)/this.samples.length}get worst(){return this.samples.length===0?0:Math.max(...this.samples)}}function h1(i,e,t,n,r){return[`Frame ${i.average.toFixed(1)} ms avg  ${i.worst.toFixed(1)} ms worst`,`Draw calls ${e.calls}  triangles ${e.triangles}`,`Geometries ${e.geometries}  textures ${e.textures}`,`Chunks +${t.loadedTotal} -${t.unloadedTotal}  entities ${n}  particles ${r}`]}class ud{constructor(){P(this,"persistent",!1);P(this,"data",new Map)}async get(e){return this.data.get(e)??null}async put(e,t){this.data.set(e,t)}async delete(e){this.data.delete(e)}}const d1="blockworld",_i="saves";function pl(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error??new Error("IndexedDB request failed"))})}class Yc{constructor(e){P(this,"persistent",!0);this.db=e}static open(e){return new Promise((t,n)=>{const r=e.open(d1,1);r.onupgradeneeded=()=>{r.result.objectStoreNames.contains(_i)||r.result.createObjectStore(_i)},r.onsuccess=()=>t(new Yc(r.result)),r.onerror=()=>n(r.error??new Error("IndexedDB open failed")),r.onblocked=()=>n(new Error("IndexedDB open blocked"))})}async get(e){const t=await pl(this.db.transaction(_i,"readonly").objectStore(_i).get(e));return typeof t=="string"?t:null}async put(e,t){await pl(this.db.transaction(_i,"readwrite").objectStore(_i).put(t,e))}async delete(e){await pl(this.db.transaction(_i,"readwrite").objectStore(_i).delete(e))}}async function f1(i){if(!i)return new ud;try{return await Yc.open(i)}catch{return new ud}}function p1(){return bf().filter(i=>i.kind!=="block"||!gt(i.blockId).creativeHidden).map(i=>i.id)}function m1(){const i=p1(),e=()=>i.map(n=>({item:n,count:Ss(n)})),t={title:re("game.all_items"),slots:e(),accepts:()=>!1,onChange:()=>{const n=e();for(let r=0;r<n.length;r++)t.slots[r]=n[r]}};return t}const hd="bw-ui-styles",g1=1800,_1=`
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
`;function Hr(){if(document.getElementById(hd))return;const i=document.createElement("style");i.id=hd,i.textContent=_1,document.head.append(i)}function se(i,e="",t){const n=document.createElement(i);return e&&(n.className=e),t?.append(n),n}function bc(i,e,t){if(i.replaceChildren(),delete i.dataset.name,!e)return;const n=se("img","",i);n.src=t.urlFor(e.item),n.alt=e.item,n.draggable=!1,i.dataset.name=Jf(e.item),e.count>1&&(se("span","n",i).textContent=String(e.count));const r=Nr(e.item);if(r>0&&e.durability!==void 0&&e.durability<r){const s=e.durability/r,a=se("i","",se("span","d",i));a.style.width=`${Math.round(s*100)}%`,a.style.background=`hsl(${Math.round(s*120)},80%,50%)`}}function yc(i){return i?`${i.item}:${i.count}:${i.durability??""}`:"-"}const x1={K:"#1b1414",R:"#e0262b",D:"#8f1015",W:"#ffffff",E:"#3a3232",M:"#c4622d",N:"#7d3a17",H:"#f2a46a",O:"#e8e2cf",A:"#c9cdd2",G:"#868c94",B:"#3f8fe0",L:"#b9dcff",S:"#8b8b8b"},v1={heart:[".KK...KK.","KRRK.KRRK","KRWRKRRRK","KRRRRRRRK","KRRRRRRDK",".KRRRRDK.","..KRRDK..","...KDK...","....K...."],food:["....KKK..","...KMMMK.","..KMHMMNK","..KMMMMNK","..KMMMNNK",".KKKMNNK.","KOK.KKK..","KOOK.....",".KK......"],armor:["KK.....KK","KAK...KAK","KAAKKKAAK",".KAAAAAK.",".KAWAAAK.",".KAAAAAK.",".KAAAAGK.",".KAAAAGK.",".KKKKKKK."],air:["..KKKKK..",".KBBBBBK.","KBLLBBBBK","KBLBBBBBK","KBBBBBBBK","KBBBBBBBK","KBBBBBBBK",".KBBBBBK.","..KKKKK.."]};function b1(i,e){return i.map(t=>[...t].map((n,r)=>n==="."||n==="K"||e==="full"||e==="half"&&r<=4?n:"E").join(""))}function Qf(i){const e=document.createElement("canvas");e.width=9,e.height=9;const t=e.getContext("2d");return i.forEach((n,r)=>[...n].forEach((s,a)=>{s!=="."&&(t.fillStyle=x1[s],t.fillRect(a,r,1,1))})),`url(${e.toDataURL()})`}const y1={jump:["....K....","...KWK...","..KWWWK..",".KWWWWWK.","KKKWWWKKK","..KWWWK..","..KWWWK..","..KWWWK..","..KKKKK.."],sneak:[".........","KK.....KK","KWK...KWK",".KWK.KWK.","..KWKWK..","KK.KWK.KK","KWK.K.KWK",".KWK.KWK.","..KWKWK.."],down:["..KKKKK..","..KWWWK..","KKKWWWKKK",".KWWWWWK.","..KWWWK..","...KWK...","....K....","KKKKKKKKK","KWWWWWWWK"],sprint:[".KK..KK..",".KWK.KWK.","..KWK.KWK","...KWK.KW","...KWK.KW","..KWK.KWK",".KWK.KWK.",".KK..KK..","........."],fly:["KKKK.....","KWWWKK...",".KWWWWKK.","..KWWWWWK","KKKWWWWWK","KWWWWWWK.",".KWWWWK..","..KKKK...","........."],pause:["KKKK.KKKK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KKKK.KKKK"],bag:["...KKK...","..K...K..","KKKKKKKKK","KMMMMMMMK","KMMMKMMMK","KNNKWKNNK","KMMMKMMMK","KMMMMMMMK","KKKKKKKKK"],arrow:[".........","....S....","....SS...","SSSSSSS..","SSSSSSSS.","SSSSSSS..","....SS...","....S....","........."],phone:[".KKKKKKK.",".KWWWWWK.",".KWBBBWK.",".KWBBBWK.",".KWBBBWK.",".KWBBBWK.",".KWWWWWK.",".KWWKWWK.",".KKKKKKK."]};let ml=null;function M1(){return ml||(ml=Object.entries(y1).map(([i,e])=>`.bw-tbtn.${i},.bw-rotate i.${i},.bw-inv-arrow.${i}{background-image:${Qf(e)}}`).join(`
`))}let gl=null;function S1(){if(gl)return gl;const i=document.createElement("canvas");i.width=16,i.height=32;const e=i.getContext("2d"),t=(n,r,s,a,o)=>(e.fillStyle=o,e.fillRect(n,r,s,a));return t(4,0,8,8,"#d8a57a"),t(4,0,8,2,"#1d1a1a"),t(4,2,1,3,"#1d1a1a"),t(11,2,1,3,"#1d1a1a"),t(4,6,8,2,"#1d1a1a"),t(6,6,4,1,"#d8a57a"),t(6,3,1,1,"#fff"),t(7,3,1,1,"#3b2a1a"),t(9,3,1,1,"#3b2a1a"),t(10,3,1,1,"#fff"),t(4,0,8,1,"#e6b93c"),t(4,0,1,2,"#e6b93c"),t(7,0,2,2,"#e6b93c"),t(11,0,1,2,"#e6b93c"),t(7,1,1,1,"#d23b32"),t(4,8,8,12,"#a8262c"),t(7,8,2,12,"#f1e7d0"),t(0,8,4,12,"#a8262c"),t(12,8,4,12,"#a8262c"),t(0,8,4,2,"#f1e7d0"),t(12,8,4,2,"#f1e7d0"),t(0,17,4,3,"#d8a57a"),t(12,17,4,3,"#d8a57a"),t(4,18,8,2,"#e6b93c"),t(4,20,8,9,"#4a3426"),t(7,22,2,7,"#3a281c"),t(4,29,8,3,"#1f1f1f"),gl=i.toDataURL()}let _l=null;function w1(){if(_l)return _l;const i=[];for(const[e,t]of Object.entries(v1))for(const n of["full","half","empty"])i.push(`.bw-icon.${e}.${n}{background-image:${Qf(b1(t,n))}}`);return _l=i.join(`
`)}class E1{constructor(e,t){P(this,"root");P(this,"crosshair");P(this,"progress");P(this,"progressFill");P(this,"vitals");P(this,"rows");P(this,"itemName");P(this,"itemNameTimer",0);P(this,"lastSelected",-1);P(this,"lastHealth");P(this,"hurtTimer");P(this,"slots",[]);P(this,"debug");P(this,"toastEl");P(this,"hotbarKey","");P(this,"toastTimer",0);if(this.icons=t,Hr(),this.root=se("div","bw-hud",e),this.crosshair=se("div","bw-crosshair hidden",this.root),this.progress=se("div","bw-progress hidden",this.root),this.progressFill=se("i","",this.progress),!document.getElementById("bw-hud-icons")){const c=document.createElement("style");c.id="bw-hud-icons",c.textContent=w1(),document.head.append(c)}const n=se("div","bw-bottom",this.root);this.itemName=se("div","bw-itemname",n),this.vitals=se("div","bw-vitals",n);const r=se("div","bw-vcol",this.vitals),s=se("div","bw-vcol right",this.vitals),a=(c,l)=>{const u=se("div",`bw-icons ${l}`,c),d=[];for(let h=0;h<10;h++)d.push(se("i",`bw-icon ${l} empty`,u));return{el:u,icons:d}};this.rows={armor:a(r,"armor"),health:a(r,"heart"),air:a(s,"air"),hunger:a(s,"food")},this.lastHealth=-1,this.hurtTimer=0,this.relabel();const o=se("div","bw-hotbar",n);for(let c=0;c<Kt;c++){const l=se("div","bw-slot",o);this.slots.push(l)}this.debug=se("div","bw-panel bw-debug hidden",this.root),this.toastEl=se("div","bw-toast",this.root)}enableHotbarTaps(e){this.slots.forEach((t,n)=>{t.addEventListener("pointerdown",r=>{r.preventDefault(),e(n)})})}setPlaying(e){this.crosshair.classList.toggle("hidden",!e),e||this.setMiningProgress(0)}setHotbar(e,t){const n=`${t}|${e.slice(0,Kt).map(yc).join(",")}`;if(n!==this.hotbarKey){this.hotbarKey=n;for(let s=0;s<Kt;s++){const a=this.slots[s];bc(a,e[s]??null,this.icons),se("span","k",a).textContent=String(s+1),a.classList.toggle("sel",s===t)}const r=e[t]??null;t!==this.lastSelected&&this.lastSelected!==-1&&r&&(this.itemName.textContent=Jf(r.item),this.itemName.classList.add("show"),window.clearTimeout(this.itemNameTimer),this.itemNameTimer=window.setTimeout(()=>this.itemName.classList.remove("show"),1600)),this.lastSelected=t}}setVitals(e){if(this.vitals.classList.toggle("hidden",e===null),!e)return;const t=(n,r,s)=>{const a=Math.max(0,Math.min(20,Math.round(r/s*20)));n.icons.forEach((o,c)=>{const l=a>=c*2+2?"full":a===c*2+1?"half":"empty";o.dataset.mode!==l&&(o.dataset.mode=l,o.classList.remove("full","half","empty"),o.classList.add(l))})};t(this.rows.health,e.health,e.maxHealth),t(this.rows.hunger,e.hunger,e.maxHunger),t(this.rows.air,e.air,e.maxAir),t(this.rows.armor,e.armor??0,20),this.rows.air.el.classList.toggle("off",!e.showAir),this.rows.armor.el.classList.toggle("off",!(e.armor>0)),this.rows.health.el.classList.toggle("low",e.health<=4),this.rows.hunger.el.classList.toggle("low",e.hunger<=6),this.lastHealth>=0&&e.health<this.lastHealth&&(this.rows.health.el.classList.add("hurt"),window.clearTimeout(this.hurtTimer),this.hurtTimer=window.setTimeout(()=>this.rows.health.el.classList.remove("hurt"),350)),this.lastHealth=e.health}relabel(){this.rows.health.el.title=re("ui.health"),this.rows.hunger.el.title=re("game.food"),this.rows.air.el.title=re("game.air")}setMiningProgress(e){const t=e>0&&e<1;this.progress.classList.toggle("hidden",!t),t&&(this.progressFill.style.width=`${Math.round(e*100)}%`)}toggleDebug(){this.debug.classList.toggle("hidden")}get debugVisible(){return!this.debug.classList.contains("hidden")}setDebug(e){this.debug.textContent=e.join(`
`)}toast(e){this.toastEl.textContent=e,this.toastEl.classList.add("show"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.remove("show"),g1)}}const T1={mob:"game.death_mob",fall:"game.death_fall",drown:"game.death_drown",starve:"game.death_starve",void:"game.death_void"};class A1{constructor(e,t){P(this,"root");P(this,"cause");P(this,"titleEl");P(this,"itemsEl");P(this,"respawnBtn");Hr(),this.root=se("div","bw-screen bw-death hidden",e),this.root.style.background="linear-gradient(rgba(120,10,10,.35),rgba(80,0,0,.75))";const n=se("div","bw-panel bw-menu",this.root);this.titleEl=se("h1","",n),this.titleEl.textContent=re("ui.death_title"),this.cause=se("p","",n),this.itemsEl=se("p","",n),this.itemsEl.textContent=re("game.death_items");const r=se("button","bw-btn primary",n);r.type="button",r.textContent=re("ui.respawn"),r.addEventListener("click",t),this.respawnBtn=r}relabel(){this.titleEl.textContent=re("ui.death_title"),this.itemsEl.textContent=re("game.death_items"),this.respawnBtn.textContent=re("ui.respawn")}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.cause.textContent=e?re(T1[e]):"",this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}}const ha=32,R1={1:"#a8793f",2:"#8d8f93",3:"#cfc8bd",4:"#e6b93c",5:"#4fd2c4"},C1=[["ferrite","#cfc8bd"],["copper","#d0814a"],["aurum","#e6b93c"],["aetherite","#4fd2c4"],["ember","#e2553a"],["coal","#2c2c30"],["charcoal","#3a3330"],["clay","#a9b0bd"],["brick","#a5533a"],["bone","#e8e2cf"],["leather","#8a5a34"],["string","#eeeeee"],["feather","#f4f4f0"],["wheat","#d9bf55"],["seeds","#7aa83f"],["apple","#d23b32"],["bread","#c48a43"],["dewberry","#6a4fc2"],["meat","#c25a4f"],["stone","#8d8f93"],["stick","#8a6236"],["bucket","#b9bec6"]];function ot(i,e,t,n,r,s){i.fillStyle=s,i.fillRect(e*2,t*2,n*2,r*2)}function ln(i,e){const t=Number.parseInt(i.slice(1),16),n=Math.min(255,Math.round((t>>16&255)*e)),r=Math.min(255,Math.round((t>>8&255)*e)),s=Math.min(255,Math.round((t&255)*e));return`rgb(${n},${r},${s})`}function hs(i,e){for(let t=e;t<14;t++)ot(i,14-t,t+1,2,1,"#7a5430")}const L1={pickaxe:(i,e)=>{hs(i,3);for(let t=0;t<9;t++)ot(i,4+t,2+Math.abs(4-t)*.5,1,2,e);ot(i,9,3,3,2,ln(e,.8))},axe:(i,e)=>{hs(i,3),ot(i,6,1,5,5,e),ot(i,5,2,2,3,ln(e,1.15))},shovel:(i,e)=>{hs(i,5),ot(i,9,1,5,5,e),ot(i,10,2,3,3,ln(e,1.15))},hoe:(i,e)=>{hs(i,3),ot(i,6,2,6,2,e),ot(i,6,4,2,2,ln(e,.8))},sword:(i,e)=>{for(let t=0;t<10;t++)ot(i,4+t,11-t,2,2,t<2?"#7a5430":e);ot(i,3,9,5,2,ln(e,.7))},shears:(i,e)=>{ot(i,3,3,4,8,e),ot(i,9,3,4,8,ln(e,.85)),ot(i,3,11,4,3,"#a03a32"),ot(i,9,11,4,3,"#a03a32")}};function P1(i){for(const[e,t]of C1)if(i.includes(e))return t;return`hsl(${cy(i.length*131+i.charCodeAt(0)*7+i.charCodeAt(i.length-1))%360},45%,55%)`}function I1(i,e){const t=P1(e),n=Vi(e);if(e==="stick"){hs(i,1);return}if(e.endsWith("bucket")){ot(i,3,4,10,9,t),ot(i,4,12,8,2,ln(t,.8)),e==="water_bucket"&&ot(i,4,5,8,3,"#3a74d0");return}if(e.endsWith("_ingot")||e==="brick"){ot(i,2,6,12,5,t),ot(i,3,5,10,1,ln(t,1.2)),ot(i,2,10,12,1,ln(t,.7));return}if(e.endsWith("_gem")||e.endsWith("_dust")){for(let r=0;r<6;r++)ot(i,8-r,3+r,r*2,1,t);for(let r=0;r<6;r++)ot(i,3+r,9+r,10-r*2,1,ln(t,.75));return}if(e==="seeds"){for(const[r,s]of[[4,5],[9,4],[6,9],[11,9],[8,12]])ot(i,r,s,2,2,t);return}if(e==="wheat"){for(let r=0;r<3;r++)ot(i,4+r*3,2,2,12,r===1?t:ln(t,.85));return}if(n?.kind==="food"){ot(i,4,4,8,9,t),ot(i,3,6,10,5,t),ot(i,5,5,3,2,ln(t,1.3));return}ot(i,3,4,10,9,t),ot(i,4,3,8,11,t),ot(i,5,5,3,2,ln(t,1.25)),ot(i,4,11,8,2,ln(t,.7))}class D1{constructor(e){P(this,"canvases",new Map);P(this,"urls",new Map);this.atlas=e}canvasFor(e){const t=this.canvases.get(e);if(t)return t;const n=document.createElement("canvas");n.width=ha,n.height=ha;const r=n.getContext("2d");return r&&(r.imageSmoothingEnabled=!1,this.paint(r,e)),this.canvases.set(e,n),n}urlFor(e){const t=this.urls.get(e);if(t)return t;const n=this.canvasFor(e).toDataURL();return this.urls.set(e,n),n}paint(e,t){const n=Mf(t)?yf(t):-1;if(n>0){const s=Kc(n,to),a=s%sn*Vn,o=(sn-1-Math.floor(s/sn))*Vn;e.drawImage(this.atlas,a,o,Vn,Vn,0,0,ha,ha);return}const r=Ei(t);if(r){const s=L1[r.kind];if(s){s(e,R1[r.tier]??"#cccccc");return}}I1(e,t)}}function bs(i){return!!i&&i.count>0}function N1(i,e){let t=e,n=e,r=-1,s=-1;for(let l=0;l<e;l++)for(let u=0;u<e;u++)bs(i[l*e+u])&&(u<t&&(t=u),l<n&&(n=l),u>r&&(r=u),l>s&&(s=l));if(r<0||s<0)return null;const a=r-t+1,o=s-n+1,c=[];for(let l=0;l<o;l++)for(let u=0;u<a;u++){const d=i[(l+n)*e+(u+t)];c.push(bs(d)?d:null)}return{width:a,height:o,cells:c}}function U1(i){let e=0;for(const o of i)o.length>e&&(e=o.length);if(e===0)return null;let t=e,n=i.length,r=-1,s=-1;for(let o=0;o<i.length;o++){const c=i[o];for(let l=0;l<c.length;l++)c[l]!==" "&&(l<t&&(t=l),o<n&&(n=o),l>r&&(r=l),o>s&&(s=o))}if(r<0||s<0)return null;const a=[];for(let o=n;o<=s;o++){const c=i[o];let l="";for(let u=t;u<=r;u++)l+=u<c.length?c[u]:" ";a.push(l)}return{width:r-t+1,height:s-n+1,rows:a}}function F1(i,e){const t=U1(i.pattern);if(!t||t.width!==e.width||t.height!==e.height)return!1;for(let n=0;n<t.height;n++)for(let r=0;r<t.width;r++){const s=e.cells[n*e.width+r],a=t.rows[n][r];if(a===" "){if(bs(s))return!1}else{const o=i.key[a];if(!o||!s||s.item!==o)return!1}}return!0}function k1(i,e){const t=new Map;let n=0;for(const r of e.cells)bs(r)&&(n++,t.set(r.item,(t.get(r.item)??0)+1));if(n!==i.ingredients.length)return!1;for(const r of i.ingredients){const s=t.get(r)??0;if(s<=0)return!1;t.set(r,s-1)}return!0}function jf(i,e){const t=N1(i,e);if(!t)return null;for(const n of vs)if(n.type==="shaped"&&F1(n,t))return n;for(const n of vs)if(n.type==="shapeless"&&k1(n,t))return n;return null}function O1(i,e,t){const n=Math.max(1,Ss(e));let r=t;for(;r>0;){const s=i.length>0?i[i.length-1]:void 0;if(s&&s.item===e&&s.count<n){const a=Math.min(n-s.count,r);s.count+=a,r-=a}else{const a=Math.min(n,r);i.push({item:e,count:a}),r-=a}}}function ep(i,e,t){const n=e*e,r=[];for(let a=0;a<n;a++){const o=i[a];r.push(bs(o)?{item:o.item,count:o.count}:null)}const s=[];for(;;){const a=jf(r,e);if(!a)break;for(let o=0;o<n;o++){const c=r[o];c&&(c.count-=1,c.count<=0&&(r[o]=null))}O1(s,a.result.item,a.result.count);break}return{output:s,remaining:r}}function Ur(i){return Ei(i)?1:Math.max(1,Ss(i))}function Tt(i,e){if(!i)return null;const t=e??i.count;if(t<=0)return null;const n={item:i.item,count:t};return i.durability!==void 0&&(n.durability=i.durability),n}function Ka(i,e){return i.item===e.item&&i.durability===e.durability&&Ur(i.item)>1}function B1(i,e,t){if(t==="left"){if(!e)return{slot:null,cursor:Tt(i)};if(!i)return{slot:Tt(e),cursor:null};if(Ka(i,e)){const n=Ur(i.item)-i.count,r=Math.min(n,e.count);return{slot:Tt(i,i.count+r),cursor:Tt(e,e.count-r)}}return{slot:Tt(e),cursor:Tt(i)}}if(!e){if(!i)return{slot:null,cursor:null};const n=Math.ceil(i.count/2);return{slot:Tt(i,i.count-n),cursor:Tt(i,n)}}return i?Ka(i,e)&&i.count<Ur(i.item)?{slot:Tt(i,i.count+1),cursor:Tt(e,e.count-1)}:{slot:Tt(i),cursor:Tt(e)}:{slot:Tt(e,1),cursor:Tt(e,e.count-1)}}function Fr(i,e,t,n){let r=Tt(e);for(let s=t;s<n&&r;s++){const a=i[s];if(a&&Ka(a,r)){const o=Math.min(Ur(a.item)-a.count,r.count);if(o<=0)continue;i[s]=Tt(a,a.count+o),r=Tt(r,r.count-o)}}for(let s=t;s<n&&r;s++){if(i[s])continue;const a=Math.min(Ur(r.item),r.count);i[s]=Tt(r,a),r=Tt(r,r.count-a)}return r}function dd(i,e){const t=i[e];if(!t)return!1;const n=e<Kt?Fr(i,t,Kt,i.length):Fr(i,t,0,Kt);return n&&n.count===t.count?!1:(i[e]=n,!0)}function $c(i,e){const t=jf(i,e);return!t||t.station==="table"&&e===2?null:{item:t.result.item,count:t.result.count}}function z1(i,e,t){const n=$c(i,e);if(!n||t&&(!Ka(t,n)||t.count+n.count>Ur(t.item)))return null;const r=ep(i,e),s=r.output[0];if(!s)return null;const a=t?Tt(t,t.count+s.count):Tt(s);return{grid:r.remaining,cursor:a}}function G1(i,e,t){let n=i.map(s=>Tt(s)),r=0;for(let s=0;s<64;s++){const a=$c(n,e);if(!a)break;const o=t.map(l=>Tt(l));if(Fr(o,a,0,o.length))break;const c=ep(n,e);if(c.output.length===0)break;for(const l of c.output)Fr(t,l,0,t.length);n=c.remaining,r+=a.count}return{grid:n,crafted:r}}const H1=4;class V1{constructor(e,t){P(this,"root");P(this,"cursorEl");P(this,"inventory",null);P(this,"grid",[]);P(this,"craftSize",2);P(this,"extra");P(this,"cursor",null);P(this,"onLeftover",()=>{});P(this,"dragFrom",null);P(this,"dragStart",{x:0,y:0});P(this,"elements",new Map);P(this,"statusEl",null);P(this,"closeHandler",()=>{});P(this,"craftHandler",()=>{});P(this,"tipEl",null);P(this,"onPointerDown",e=>{const t=this.refAt(e.target);t&&(e.preventDefault(),this.dragFrom=this.cursor?null:t,this.dragStart={x:e.clientX,y:e.clientY},this.apply(t,e.button===2?"right":"left",e.shiftKey),this.refresh(),this.moveCursor(e))});P(this,"onPointerUp",e=>{const t=this.dragFrom;if(this.dragFrom=null,!t||!this.cursor||!(Math.hypot(e.clientX-this.dragStart.x,e.clientY-this.dragStart.y)>H1))return;const n=this.refAt(document.elementFromPoint(e.clientX,e.clientY));!n||this.key(n)===this.key(t)||n.kind==="output"||(this.apply(n,"left",!1),this.refresh())});P(this,"onPointerMove",e=>{this.moveCursor(e),this.showTip(e)});this.icons=t,Hr(),this.root=se("div","bw-screen hidden",e),this.cursorEl=se("div","bw-cursor hidden",e),this.root.addEventListener("pointerdown",this.onPointerDown),this.root.addEventListener("pointerup",this.onPointerUp),this.root.addEventListener("pointermove",this.onPointerMove),this.root.addEventListener("contextmenu",n=>n.preventDefault())}setCraftHandler(e){this.craftHandler=e}setCloseHandler(e){this.closeHandler=e}get isOpen(){return this.inventory!==null}open(e,t,n){this.inventory=e,this.craftSize=t.craftSize,this.grid=new Array(t.craftSize*t.craftSize).fill(null),this.extra=t.extra,this.cursor=null,this.onLeftover=n,this.build(t.title),this.root.classList.remove("hidden"),this.refresh()}close(){const e=this.inventory;if(e){for(const t of[...this.grid,this.cursor]){if(!t)continue;const n=e.add(t);n&&this.onLeftover(n)}this.grid=[],this.cursor=null,this.inventory=null,this.extra=void 0,this.root.classList.add("hidden"),this.cursorEl.classList.add("hidden"),this.cursorEl.dataset.stack="-"}}refresh(){if(!this.inventory)return;for(const[t,n]of this.elements){const r=this.stackAt(this.parseKey(t)),s=yc(r);n.dataset.stack!==s&&(n.dataset.stack=s,bc(n,r,this.icons))}this.statusEl&&this.extra?.render&&(this.statusEl.textContent=this.extra.render());const e=yc(this.cursor);this.cursorEl.dataset.stack!==e&&(this.cursorEl.dataset.stack=e,this.cursorEl.classList.toggle("hidden",!this.cursor),bc(this.cursorEl,this.cursor,this.icons))}build(e){qc(),this.root.replaceChildren(),this.elements.clear();const t=se("div","bw-panel bw-window bw-inv",this.root),n=se("div","bw-inv-head",t);se("h2","",n).textContent=e;const r=se("button","bw-inv-close",n);r.type="button",r.textContent="×",r.setAttribute("aria-label",re("game.close")),r.title=re("game.close"),r.addEventListener("click",()=>this.closeHandler());const s=se("div","bw-inv-top",t),a=this.extra,o=a&&this.craftSize===2&&a.slots.length===4,c=a&&a.slots.length>18;if(a&&!c){const x=se("div",`bw-inv-extra${o?" armor":""}`,s);o||(se("div","bw-inv-label",x).textContent=a.title);const f=se("div","bw-grid",x);if(f.style.setProperty("--cols",String(o?1:Math.min(9,a.slots.length))),a.slots.forEach((m,M)=>this.slotEl(f,{kind:"extra",index:M})),this.statusEl=se("span","bw-inv-status",x),o){const m=se("div","bw-inv-figure",s);se("img","",m).src=S1()}}else this.statusEl=null;const l=se("div","bw-inv-craft",s);se("div","bw-inv-label",l).textContent=re("ui.crafting");const u=se("div","bw-inv-craftrow",l),d=se("div","bw-grid",u);if(d.style.setProperty("--cols",String(this.craftSize)),this.grid.forEach((x,f)=>this.slotEl(d,{kind:"grid",index:f})),se("i","bw-inv-arrow arrow",u),this.slotEl(u,{kind:"output"}).classList.add("out"),c){const x=se("div","bw-inv-list",t);se("div","bw-inv-label",x).textContent=a.title;const f=se("div","bw-grid",x);f.style.setProperty("--cols",String(Kt)),a.slots.forEach((m,M)=>this.slotEl(f,{kind:"extra",index:M}))}se("div","bw-inv-label",t).textContent=re("ui.inventory");const h=se("div","bw-grid",t);h.style.setProperty("--cols",String(Kt));const p=this.inventory?.slots.length??0;for(let x=Kt;x<p;x++)this.slotEl(h,{kind:"inv",index:x});se("div","bw-sep",t);const g=se("div","bw-grid",t);g.style.setProperty("--cols",String(Kt));for(let x=0;x<Kt;x++)this.slotEl(g,{kind:"inv",index:x});this.tipEl=se("div","bw-tip hidden",this.root)}showTip(e){if(!this.tipEl)return;const t=e.pointerType==="mouse"&&!this.cursor&&e.target instanceof HTMLElement?e.target.closest("[data-slot]"):null,n=t?.dataset.name;this.tipEl.classList.toggle("hidden",!n),n&&(this.tipEl.textContent=n,this.tipEl.style.left=`${e.clientX+14}px`,this.tipEl.style.top=`${e.clientY-30}px`)}slotEl(e,t){const n=se("div","bw-slot",e),r=this.key(t);return n.dataset.slot=r,this.elements.set(r,n),n}key(e){return e.kind==="output"?"output":`${e.kind}:${e.index}`}parseKey(e){if(e==="output")return{kind:"output"};const[t,n]=e.split(":"),r=Number(n);return t==="grid"?{kind:"grid",index:r}:t==="extra"?{kind:"extra",index:r}:{kind:"inv",index:r}}stackAt(e){return e.kind==="inv"?this.inventory?.slots[e.index]??null:e.kind==="grid"?this.grid[e.index]??null:e.kind==="extra"?this.extra?.slots[e.index]??null:$c(this.grid,this.craftSize)}setStack(e,t){e.kind==="inv"&&this.inventory?this.inventory.slots[e.index]=t:e.kind==="grid"?this.grid[e.index]=t:e.kind==="extra"&&this.extra&&(this.extra.slots[e.index]=t,this.extra.onChange?.())}refAt(e){const t=e instanceof HTMLElement?e.closest("[data-slot]"):null;return t?.dataset.slot?this.parseKey(t.dataset.slot):null}apply(e,t,n){const r=this.inventory;if(!r)return;if(e.kind==="output"){if(n){const a=G1(this.grid,this.craftSize,r.slots);this.grid=a.grid,a.crafted>0&&this.craftHandler()}else{const a=z1(this.grid,this.craftSize,this.cursor);a&&(this.grid=a.grid,this.cursor=a.cursor,this.craftHandler())}return}if(e.kind==="extra"&&this.extra?.readOnly?.includes(e.index)&&this.cursor)return;if(n){this.shiftMove(e);return}if(e.kind==="extra"&&this.cursor&&this.extra?.accepts&&!this.extra.accepts(e.index,this.cursor))return;const s=B1(this.stackAt(e),this.cursor,t);this.setStack(e,s.slot),this.cursor=s.cursor}shiftMove(e){const t=this.inventory;if(!t)return;if(e.kind==="inv"){if(this.extra){const r=t.slots[e.index];if(!r)return;const s=this.extra.slots.findIndex((o,c)=>!this.extra?.readOnly?.includes(c)&&(this.extra?.accepts?.(c,r)??!0));if(s<0){dd(t.slots,e.index);return}const a=Fr(this.extra.slots,r,s,this.extra.accepts?s+1:this.extra.slots.length);t.slots[e.index]=a,this.extra.onChange?.();return}dd(t.slots,e.index);return}const n=this.stackAt(e);n&&this.setStack(e,Fr(t.slots,n,0,t.slots.length))}moveCursor(e){this.cursorEl.style.left=`${e.clientX}px`,this.cursorEl.style.top=`${e.clientY}px`}}const fd={K:["X...X","X..X.","X.X..","XX...","X.X..","X..X.","X...X"],I:["XXX",".X.",".X.",".X.",".X.",".X.","XXX"],N:["X...X","XX..X","X.X.X","X..XX","X...X","X...X","X...X"],G:[".XXX.","X...X","X....","X.XXX","X...X","X...X",".XXX."],C:[".XXX.","X...X","X....","X....","X....","X...X",".XXX."],R:["XXXX.","X...X","X...X","XXXX.","X.X..","X..X.","X...X"],A:[".XXX.","X...X","X...X","XXXXX","X...X","X...X","X...X"],F:["XXXXX","X....","X....","XXXX.","X....","X....","X...."],T:["XXXXX","..X..","..X..","..X..","..X..","..X..","..X.."]},xl=["X..X..X","XX.X.XX","XXXXXXX","XrXbXrX","XXXXXXX"];let vl=null;function W1(){if(vl)return vl;const i="KING CRAFT",e=6,t=1,n=[...i].map(x=>x===" "?3:fd[x][0].length),r=n.reduce((x,f)=>x+f+t,0)-t+2,s=xl.length+1,a=s+7+2,o=document.createElement("canvas");o.width=r*e,o.height=a*e;const c=o.getContext("2d");let l=7;const u=()=>(l=l*16807%2147483647)/2147483647,d=(x,f,m,M=!0)=>{if(c.fillStyle=m,c.fillRect(x*e,f*e,e,e),M)for(let A=0;A<3;A++)c.fillStyle=u()<.5?"rgba(0,0,0,.18)":"rgba(255,255,255,.12)",c.fillRect(x*e+Math.floor(u()*(e-2)),f*e+Math.floor(u()*(e-2)),2,2)},h=["#d9d9d9","#cfcfcf","#c2c2c2","#b3b3b3","#a3a3a3","#949494","#848484"];for(const x of["edge","face"]){let f=0;[...i].forEach((m,M)=>{m!==" "&&fd[m].forEach((A,y)=>[...A].forEach((R,E)=>{R==="X"&&(x==="edge"?d(f+E+1,s+y+1,"#262626",!1):d(f+E+1,s+y,h[y]))})),f+=n[M]+t})}const p=n.slice(0,4).reduce((x,f)=>x+f+t,0)-t,g=1+Math.floor((p-xl[0].length)/2);return xl.forEach((x,f)=>[...x].forEach((m,M)=>{m!=="."&&d(g+M,f,m==="r"?"#d23b32":m==="b"?"#3f8fe0":f<2?"#ffd75a":"#e6b93c",m==="X")})),vl=o.toDataURL()}class X1{constructor(e,t){P(this,"root");P(this,"menu");P(this,"heading");P(this,"infoEl");P(this,"resume");P(this,"extras");P(this,"logo");P(this,"titleMode",!0);Hr(),this.root=se("div","bw-screen",e),this.menu=se("div","bw-panel bw-menu",this.root),this.logo=se("img","bw-logo",this.menu),this.logo.src=W1(),this.logo.alt=t.title,this.logo.draggable=!1,this.heading=se("h1","",this.menu),this.heading.textContent=t.title,this.resume=se("button","bw-btn primary",this.menu),this.resume.type="button",this.resume.textContent=re("ui.play"),this.resume.addEventListener("click",()=>t.onResume()),this.extras=se("div","bw-menu",this.menu),this.extras.style.padding="0",this.extras.style.minWidth="0",this.infoEl=se("p","",this.menu),this.infoEl.textContent=t.info}setTitleMode(e){this.titleMode=e,this.root.classList.toggle("bw-title",e),this.relabel()}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.resume.textContent=e??re(this.titleMode?"ui.play":"ui.resume"),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}setInfo(e){this.infoEl.textContent=e}setTitle(e){this.heading.textContent=e}relabel(){this.resume.textContent=re(this.titleMode?"ui.play":"ui.resume"),this.logo.alt=re("game.title"),this.setTitle(re(this.titleMode?"game.title":"ui.game_menu"))}setButtons(e){this.extras.replaceChildren();for(const t of e){const n=se("button","bw-btn",this.extras);n.type="button",n.textContent=t.label,n.addEventListener("click",()=>t.onClick())}}}const tp="blockworld.settings.v1",np=.2,ip=3,rp=.6,Zc=1.5,K1=["low","medium","high"],q1=["auto","on","off"],Y1=["peaceful","easy","normal","hard"];function ds(i,e,t){return Math.min(t,Math.max(e,i))}function da(i,e){return typeof i=="number"&&Number.isFinite(i)?i:e}function $1(i){const e=i.cores??4,t=i.memoryGb??4;return e<=2||t<=2?"low":i.coarsePointer?e>=8&&t>=6?"medium":"low":e>=8&&t>=8?"high":"medium"}function Mc(i){const e=$1(i);return{quality:e,renderDistance:$i[e].renderDistance,sensitivity:1,hudScale:1,touch:"auto",volume:.7,language:Yw(i.languages??[]),difficulty:"normal"}}function Z1(i,e){const t=Mc(e);if(!i||typeof i!="object")return t;const n=i,r=K1.includes(n.quality)?n.quality:t.quality;return{quality:r,renderDistance:Math.round(ds(da(n.renderDistance,$i[r].renderDistance),hf,df)),sensitivity:ds(da(n.sensitivity,t.sensitivity),np,ip),hudScale:ds(da(n.hudScale,t.hudScale),rp,Zc),touch:q1.includes(n.touch)?n.touch:t.touch,difficulty:Y1.includes(n.difficulty)?n.difficulty:t.difficulty,volume:ds(da(n.volume,t.volume),0,1),language:$w(n.language)?n.language:t.language}}function J1(i,e){if(!i)return Mc(e);try{const t=i.getItem(tp);return Z1(t?JSON.parse(t):null,e)}catch{return Mc(e)}}function Q1(i,e){if(!i)return!1;try{return i.setItem(tp,JSON.stringify(e)),!0}catch{return!1}}function j1(i,e){return{...i,quality:e,renderDistance:$i[e].renderDistance}}function pd(i,e){return i.touch==="on"?!0:i.touch==="off"?!1:e.coarsePointer}function eE(i,e,t){const n=Math.min(1,(i-24)/476,(e-24)/360);return ds(Math.max(.55,n)*t,.45,Zc)}function tE(){const i=navigator,e=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(hover: none)").matches:"ontouchstart"in window;return{cores:typeof i.hardwareConcurrency=="number"?i.hardwareConcurrency:void 0,memoryGb:typeof i.deviceMemory=="number"?i.deviceMemory:void 0,coarsePointer:e,languages:navigator.languages?.length?navigator.languages:[navigator.language]}}function nE(){try{return window.localStorage??null}catch{return null}}function bl(i,e){i.style.setProperty("--hud-scale",String(eE(window.innerWidth,window.innerHeight,e)))}const iE=`
.bw-settings label{display:grid;grid-template-columns:minmax(84px,120px) minmax(90px,1fr) 44px;gap:10px;align-items:center;text-align:left;font-size:14px;min-height:44px}
.bw-settings input[type=range]{width:100%;min-height:32px}
.bw-settings select{font:inherit;font-size:16px;padding:6px 8px;border-radius:6px;background:#1c2630;color:#e8eef4;border:1px solid rgba(140,165,190,.4)}
.bw-settings small{grid-column:1/-1;opacity:.65;font-size:12px}
`;class rE{constructor(e,t,n,r){P(this,"root");P(this,"body");P(this,"heading");P(this,"backBtn");P(this,"settings");if(this.onChange=n,Hr(),!document.getElementById("bw-settings-styles")){const o=document.createElement("style");o.id="bw-settings-styles",o.textContent=iE,document.head.append(o)}this.settings=t,this.root=se("div","bw-screen hidden",e);const s=se("div","bw-panel bw-menu bw-settings",this.root);this.heading=se("h1","",s),this.heading.textContent=re("ui.settings"),this.body=se("div","",s);const a=se("button","bw-btn primary",s);a.type="button",a.textContent=re("ui.back"),a.addEventListener("click",r),this.backBtn=a}relabel(){this.heading.textContent=re("ui.settings"),this.backBtn.textContent=re("ui.back"),this.isVisible&&this.render()}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.settings=e,this.render(),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}commit(e){this.settings=e,this.onChange(e),this.render()}render(){this.body.replaceChildren();const e=this.settings,t=(s,a,o,c)=>{const l=se("label","",this.body);se("span","",l).textContent=s;const u=se("select","",l);for(const[d,h]of o){const p=se("option","",u);p.value=d,p.textContent=h,p.selected=d===a}se("span","",l),u.addEventListener("change",()=>this.commit(c(u.value)))},n=(s,a,o,c,l,u,d)=>{const h=se("label","",this.body);se("span","",h).textContent=s;const p=se("input","",h);p.type="range",p.min=String(o),p.max=String(c),p.step=String(l),p.value=String(a);const g=se("span","",h);g.textContent=u(a),p.addEventListener("input",()=>g.textContent=u(Number(p.value))),p.addEventListener("change",()=>this.commit(d(Number(p.value))))};t(re("ui.language"),e.language,Ww.map(s=>[s.id,s.label]),s=>({...e,language:s})),t(re("ui.quality"),e.quality,[["low",re("ui.quality_low")],["medium",re("ui.quality_medium")],["high",re("ui.quality_high")]],s=>j1(e,s)),n(re("game.view_distance"),e.renderDistance,hf,df,1,s=>`${s}`,s=>({...e,renderDistance:s})),n(re("game.look_speed"),e.sensitivity,np,ip,.1,s=>`${s.toFixed(1)}x`,s=>({...e,sensitivity:s})),n(re("game.hud_size"),e.hudScale,rp,Zc,.05,s=>`${Math.round(s*100)}%`,s=>({...e,hudScale:s})),n(re("game.sound"),e.volume,0,1,.05,s=>s<=0?re("ui.off"):`${Math.round(s*100)}%`,s=>({...e,volume:s})),t(re("game.difficulty"),e.difficulty,[["peaceful",re("game.diff_peaceful")],["easy",re("game.diff_easy")],["normal",re("game.diff_normal")],["hard",re("game.diff_hard")]],s=>({...e,difficulty:s})),t(re("game.touch_controls"),e.touch,[["auto",re("game.auto")],["on",re("ui.on")],["off",re("ui.off")]],s=>({...e,touch:s}));const r=se("small","",this.body);r.textContent=`${re("game.settings_note")} ${re("game.language_note")}`}}function ys(i,e){return i.join(e==="ar"?"، ":", ")}function sp(i){const e=new Map,t=n=>{e.set(n,(e.get(n)??0)+1)};if(i.type==="shaped")for(const n of i.pattern)for(const r of n){const s=i.key[r];r!==" "&&s&&t(s)}else for(const n of i.ingredients)t(n);return e}function ap(i,e){const t=[...sp(i)].map(([n,r])=>`${r} × ${gn(n,e)}`);return[it(i.station==="table"?"game.fact_made_at_table":"game.fact_made_by_hand",e),it("game.fact_ingredients",e,{items:ys(t,e)}),it("game.fact_makes",e,{count:i.result.count,item:gn(i.result.item,e)})]}function op(i,e){const t=[],n=Ei(i);n&&t.push(it("game.fact_tool_stats",e,{kind:it(`game.tool_${n.kind}`,e),tier:n.tier,durability:n.durability,damage:n.damage}));const r=Da(i);r&&t.push(it("game.fact_food",e,{hunger:r.hunger}));const s=Oc(i);s>0&&t.push(it("game.fact_fuel",e,{seconds:s}));for(const o of Vc)o.input===i&&t.push(it("game.fact_smelts_into",e,{item:gn(o.output,e),seconds:o.seconds})),o.output===i&&t.push(it("game.fact_smelted_from",e,{item:gn(o.input,e)}));for(const o of vs)if(o.result.item===i){t.push(...ap(o,e));break}const a=[...new Set(vs.filter(o=>sp(o).has(i)).map(o=>gn(o.result.item,e)))];return a.length>0&&t.push(it("game.fact_used_in",e,{items:ys(a.slice(0,8),e)})),t.length===0&&t.push(it("game.fact_material",e)),t}function sE(i,e){const t=[];i.hardness<0?t.push(it("game.fact_unbreakable",e)):t.push(it("game.fact_hardness",e,{value:i.hardness})),i.tool&&t.push(it("game.fact_tool",e,{tool:it(`game.tool_${i.tool}`,e)})),i.tier>0&&t.push(it("game.fact_tier",e,{tier:i.tier})),i.drops==="none"?t.push(it("game.fact_drops_nothing",e)):Array.isArray(i.drops)&&i.drops.length>0&&t.push(it("game.fact_drops",e,{items:ys(i.drops.map(r=>gn(r.item,e)),e)})),i.lightEmit>0&&t.push(it("game.fact_light",e,{value:i.lightEmit}));const n=Bc(i.id);return n&&t.push(...op(n,e).filter(r=>!t.includes(r))),t}function aE(i,e){const t=[it("game.fact_health",e,{value:i.health}),it(`game.fact_behaviour_${i.category}`,e)];i.damage>0&&t.push(it("game.fact_damage",e,{value:i.damage})),i.ranged&&t.push(it("game.fact_ranged",e,{range:i.ranged.range})),i.burnsInDaylight&&t.push(it("game.fact_burns",e));const n=i.spawnBiome.includes("*")?[it("game.anywhere",e)]:i.spawnBiome.map(r=>Kw(r,e));return i.spawnUnderground&&n.push(it("game.fact_underground",e)),t.push(it("game.fact_found_in",e,{places:ys(n,e)})),i.drops.length>0&&t.push(it("game.fact_drops",e,{items:ys(i.drops.map(r=>gn(r.item,e)),e)})),t}function os(i,e,t,n,r){return{id:i,category:e,name:t,icon:n,facts:r,search:`${t} ${i}`.toLowerCase()}}function md(i){const e=[];for(const t of Qa)!t||t.id===0||t.creativeHidden||e.push(os(`block:${t.name}`,"blocks",Xw(t.name,i),Bc(t.id)??null,sE(t,i)));for(const t of bf())t.kind!=="block"&&e.push(os(`item:${t.id}`,"items",gn(t.id,i),t.id,op(t.id,i)));for(const t of ws)e.push(os(`creature:${t.id}`,"creatures",Zf(t.id,i),null,aE(t,i)));for(const t of vs){const n=Vi(t.result.item)?t.result.item:null;e.push(os(`recipe:${t.id}`,"recipes",gn(t.result.item,i),n,ap(t,i)))}for(const t of Vc)e.push(os(`smelt:${t.input}`,"recipes",gn(t.output,i),t.output,[it("game.fact_smelts_into",i,{item:gn(t.output,i),seconds:t.seconds}),it("game.fact_smelted_from",i,{item:gn(t.input,i)})]));return e}function oE(i,e,t){const n=e.trim().toLowerCase();return i.filter(r=>(t==="all"||r.category===t)&&(n===""||r.search.includes(n))).sort((r,s)=>r.name.localeCompare(s.name))}const lE=`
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
`;class cE{constructor(e,t,n,r){P(this,"root");P(this,"listEl");P(this,"detailEl");P(this,"searchEl");P(this,"headingEl");P(this,"closeBtn");P(this,"tabs",new Map);P(this,"entries",[]);P(this,"category","all");P(this,"selected",null);P(this,"onListKey",e=>{if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();const t=[...this.listEl.querySelectorAll("button[data-entry]")],n=t.findIndex(s=>s.dataset.entry===this.selected),r=t[Math.max(0,Math.min(t.length-1,n+(e.key==="ArrowDown"?1:-1)))];r?.dataset.entry&&(this.select(r.dataset.entry),r.focus())});if(this.icons=t,this.locale=n,Hr(),!document.getElementById("bw-ency-styles")){const d=document.createElement("style");d.id="bw-ency-styles",d.textContent=lE,document.head.append(d)}this.root=se("div","bw-screen hidden",e);const s=se("div","bw-panel bw-ency",this.root),a=se("div","bw-ency-head",s);this.headingEl=se("h2","",a),this.headingEl.textContent=re("ui.encyclopedia"),this.searchEl=se("input","",a),this.searchEl.type="search",this.searchEl.placeholder=re("game.search_placeholder"),this.searchEl.setAttribute("aria-label",re("ui.search")),this.searchEl.addEventListener("input",()=>this.renderList());const o=se("button","bw-btn",a);o.type="button",o.textContent=re("game.close"),o.addEventListener("click",r),this.closeBtn=o;const c=se("div","bw-ency-tabs",s),l=[["all",re("ui.all")],["blocks",re("ui.blocks")],["items",re("ui.items")],["creatures",re("ui.creatures")],["recipes",re("game.recipes")]];for(const[d,h]of l){const p=se("button","bw-btn",c);p.type="button",p.textContent=h,p.addEventListener("click",()=>{this.category=d,this.renderList()}),this.tabs.set(d,p)}const u=se("div","bw-ency-body",s);this.listEl=se("div","bw-ency-list",u),this.listEl.setAttribute("role","listbox"),this.listEl.addEventListener("keydown",this.onListKey),this.detailEl=se("div","bw-ency-detail",u)}get isOpen(){return!this.root.classList.contains("hidden")}setLocale(e){if(e===this.locale)return;this.locale=e,this.entries=[],this.headingEl.textContent=re("ui.encyclopedia"),this.searchEl.placeholder=re("game.search_placeholder"),this.searchEl.setAttribute("aria-label",re("ui.search")),this.closeBtn.textContent=re("game.close");const t=[["all",re("ui.all")],["blocks",re("ui.blocks")],["items",re("ui.items")],["creatures",re("ui.creatures")],["recipes",re("game.recipes")]];for(const[n,r]of t){const s=this.tabs.get(n);s&&(s.textContent=r)}this.isOpen&&(this.entries=md(e),this.renderList())}open(){this.entries.length===0&&(this.entries=md(this.locale)),this.root.classList.remove("hidden"),this.renderList(),this.searchEl.focus()}close(){this.root.classList.add("hidden")}renderList(){for(const[t,n]of this.tabs)n.classList.toggle("on",t===this.category);const e=oE(this.entries,this.searchEl.value,this.category);if(this.listEl.replaceChildren(),e.length===0){se("p","",this.listEl).textContent=re("game.no_results"),this.detailEl.replaceChildren();return}(!this.selected||!e.some(t=>t.id===this.selected))&&(this.selected=e[0].id);for(const t of e.slice(0,400)){const n=se("button",t.id===this.selected?"on":"",this.listEl);if(n.type="button",n.dataset.entry=t.id,n.setAttribute("role","option"),t.icon){const r=se("img","",n);r.src=this.icons.urlFor(t.icon),r.alt=""}se("span","",n).textContent=t.name,se("small","bw-ency-cat",n).textContent=this.categoryLabel(t.category),n.addEventListener("click",()=>this.select(t.id))}this.renderDetail()}categoryLabel(e){return re(e==="recipes"?"game.recipes":`ui.${e}`)}select(e){this.selected=e;for(const t of this.listEl.querySelectorAll("button[data-entry]"))t.classList.toggle("on",t.dataset.entry===e);this.renderDetail()}renderDetail(){const e=this.entries.find(r=>r.id===this.selected);if(this.detailEl.replaceChildren(),!e)return;const t=se("h3","",this.detailEl);if(e.icon){const r=se("img","",t);r.src=this.icons.urlFor(e.icon),r.alt=""}se("span","",t).textContent=e.name;const n=se("ul","",this.detailEl);for(const r of e.facts)se("li","",n).textContent=r}}const gd=271828,uE=250,lp="kingcraft:seed";function hE(){try{const i=Number(window.localStorage.getItem(lp));return Number.isSafeInteger(i)&&i>0?i>>>0:null}catch{return null}}function dE(i){try{window.localStorage.setItem(lp,String(i>>>0))}catch{}}function fE(){const i=new Uint32Array(1);return crypto.getRandomValues(i),i[0]||1}function pE(i){const e=new URLSearchParams(i).get("seed");if(e===null)return hE()??gd;const t=Number(e);return Number.isSafeInteger(t)?t>>>0:gd}function mE(i){const e=Math.floor((i+.25)%1*24*60);return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}async function gE(){const i=document.querySelector("#game-canvas"),e=document.querySelector("#ui-root");if(!i||!e)throw new Error("Block World requires #game-canvas and #ui-root in index.html");const t=new URLSearchParams(window.location.search),n=new rw(pE(window.location.search)),r=t.get("mode")==="creative"?"creative":"survival",s=t.get("difficulty"),a=s==="peaceful"||s==="easy"||s==="hard"?s:"normal",o=t.has("difficulty"),c=await f1(typeof indexedDB>"u"?void 0:indexedDB),l=IM(n.seedInt,r);let u=null,d="";try{if(u=await NM(c,l),u)for(const[C,Ye]of PM(u))n.storedChunks.set(C,Ye)}catch(C){u=null,n.storedChunks.clear(),d=C instanceof Error?C.message:String(C),console.warn("Save could not be loaded, starting a new world:",d)}const h=tE(),p=nE();let g=J1(p,h);sd(g.language);let x=pd(g,h);const f=new vw(i,n,{mode:r,quality:g.quality,renderDistance:g.renderDistance,difficulty:o?a:g.difficulty});u&&f.restore(u);const m=Number(t.get("time"));t.has("time")&&Number.isFinite(m)&&m>=0&&m<1&&n.setTimeOfDay(m);const M=new D1(f.atlasCanvas);f.attachIcons(M);const A=new E1(e,M),y=new V1(e,M),R=Sw();R.lookScale=g.sensitivity;const E=new a1;E.setVolume(g.volume),f.events.onSound=(C,Ye)=>E.play(C,Ye);const I=new u1;bl(A.root,g.hudScale);let v="paused",w=!0,U=0,T=0;const D={};let q=0,J=performance.now();const z=()=>{document.pointerLockElement!==i&&(y.isOpen||Fe.isOpen||ht.isVisible||ce.isVisible||(te.isVisible||te.show(),A.setPlaying(!1),v="paused"))},K=()=>{if(E.unlock(),et(),x){i1(),vc(R,!0,D);return}const C=i.requestPointerLock();C instanceof Promise&&C.catch(()=>z())},G=()=>{x?vc(R,!1,D):document.pointerLockElement===i&&document.exitPointerLock()},ee=()=>`${re(f.mode==="creative"?"ui.creative":"ui.survival")} · ${re("ui.seed")} ${n.seedInt} · ${re(c.persistent?u?"game.info_save_loaded":"game.info_new_world":"game.info_no_saving")}${x||w?"":`

${re("game.controls_desktop")}`}`,te=new X1(e,{title:re("game.title"),info:ee(),onResume:K});te.show(re("ui.play"));const fe=C=>{const{x:Ye,y:Ge,z:S}=f.player.state.position;f.drops.spawn(C,Ye,Ge+1.2,S)},_e=()=>({title:re("ui.armor"),slots:f.equipment.slots,accepts:(C,Ye)=>f.equipment.accepts(C,Ye)}),Se=(C,Ye,Ge)=>{v="inventory",y.open(f.inventory,{craftSize:C,title:Ye,extra:Ge},fe),A.setPlaying(!1),G()},je=()=>{y.close(),v="paused",K()};f.events.onMining=C=>{C.kind==="blocked"&&A.toast(re("game.toast_stronger_tool"))},f.events.onInteract=C=>{if(C.kind==="crafting")Se(3,re("game.crafting_table"));else if(C.kind==="bed")A.toast(re(C.slept?"game.toast_slept":"game.toast_bed_day"));else if(C.kind==="container"&&C.state.kind==="chest")Se(2,re("game.chest"),{title:re("game.chest"),slots:C.state.slots});else if(C.kind==="container"&&C.state.kind==="furnace"){const Ye=C.state;Se(2,re("game.furnace"),{title:re("game.furnace_slots"),slots:Ye.slots,accepts:yy,render:()=>{const Ge=My(Ye);return Ge.lit?re("game.furnace_burning",{fuel:Ge.fuel,smelt:Ge.smelt}):re("game.furnace_idle")}})}};const ht=new A1(e,()=>{ht.hide(),f.respawn(),K()});f.events.onPlayerDamaged=(C,Ye,Ge)=>{Ge?A.toast(re("game.toast_hit_by",{name:Zw(Ge.def.id),amount:C})):Ye==="drown"?A.toast(re("game.toast_drowning")):Ye==="starve"&&A.toast(re("game.toast_starving"))},f.events.onDeath=C=>{y.isOpen&&y.close(),v="paused",ht.show(C);const Ye=f.score.value;Ye>0&&window.parent!==window&&window.parent.postMessage({source:"kingcraft",channel:"king",type:"gameover",score:Ye},"*"),te.hide(),G()},f.events.onPlaceFailed=C=>{C==="no-support"?A.toast(re("game.toast_no_support")):C==="wrong-soil"&&A.toast(re("game.toast_wrong_soil"))};let Qe=ld(e,R,D,{canFly:f.player.canFly,onPause:G});const Z=()=>(te.setInfo(ee()),x?t1(e):n1());Z(),window.matchMedia("(orientation: portrait)").addEventListener("change",C=>{C.matches&&x&&v==="playing"&&G()});const ce=new rE(e,g,C=>{const Ye=C.language!==g.language;if(g=C,Q1(p,g),Ye){sd(g.language),te.relabel(),te.setInfo(ee()),te.setButtons(We()),A.relabel(),ht.relabel(),ce.relabel(),Fe.setLocale(g.language),Qe.detach(),Qe=ld(e,R,D,{canFly:f.player.canFly,onPause:G}),Qe.setVisible(x&&v==="playing"),Z();return}f.difficulty=g.difficulty,f.setRenderDistance(g.renderDistance),f.setPixelRatioCap($i[g.quality].pixelRatioCap),f.setQuality(g.quality),E.setVolume(g.volume),R.lookScale=g.sensitivity,bl(A.root,g.hudScale),x=pd(g,h),Z()},()=>{ce.hide(),te.show()}),ae=new UM(jv,()=>DM(c,l,f.saveFile()));let Oe=!1;const Fe=new cE(e,M,g.language,()=>St()),Ne=C=>{Oe=C,v="book",te.hide(),A.setPlaying(!1),Fe.open(),G()},St=()=>{Fe.close(),v="paused",Oe?te.show():K()},We=()=>w?[{label:re("ui.encyclopedia"),onClick:()=>Ne(!0)},{label:re("ui.settings"),onClick:()=>{te.hide(),ce.show(g)}},{label:re("ui.new_world"),onClick:()=>{window.confirm(re("game.new_world_confirm"))&&(Et.stop(),c.delete(l).finally(()=>{dE(fE());const C=new URL(window.location.href);C.searchParams.delete("seed"),window.location.replace(C.toString())}))}}]:[{label:re("ui.encyclopedia"),onClick:()=>Ne(!0)},{label:re("ui.settings"),onClick:()=>{te.hide(),ce.show(g)}},{label:re("ui.save_quit"),onClick:()=>{ae.now().catch(()=>A.toast(re("game.toast_save_failed"))),st()}}],lt=()=>(te.setTitleMode(w),te.setButtons(We()),te.setInfo(ee()),A.root.classList.toggle("hidden",w),f.showHand=!w),st=()=>{w=!0,U=f.player.state.yaw,lt(),te.show()},et=()=>{w&&(w=!1,f.player.state.yaw=U,lt())};U=f.player.state.yaw,lt(),te.setButtons(We()),d&&A.toast(re("game.toast_load_failed")),y.setCloseHandler(()=>je()),y.setCraftHandler(()=>E.play("craft","wood")),A.enableHotbarTaps(C=>Xf(R,C,D)),D.onToggleDebug=()=>A.toggleDebug(),D.onToggleInventory=()=>{y.isOpen?je():v==="playing"&&Se(2,re("ui.inventory"),f.creative?m1():_e())},D.onPauseChange=C=>{if(Qe.setVisible(x&&!C),!C){y.isOpen&&y.close(),Fe.isOpen&&Fe.close(),v="playing",te.hide(),A.setPlaying(!0);return}A.setPlaying(!1),!(v==="inventory"||v==="book"||ht.isVisible)&&(v="paused",te.show())};const At=Rw(i,R,D,{canFly:f.player.canFly}),Dt=C=>{C.code!=="Escape"&&C.target instanceof HTMLInputElement||(C.code==="Escape"&&y.isOpen?(C.preventDefault(),je()):C.code==="Escape"&&Fe.isOpen?(C.preventDefault(),St()):C.code==="KeyJ"&&v==="playing"&&!C.repeat&&(C.preventDefault(),Ne(!1)))},Et=new c1(af,{tick:()=>{v==="playing"&&f.tick()},render:()=>{const C=performance.now();I.add(C-J),R.locked&&ae.tick((C-J)/1e3),J=C,w&&te.isVisible&&f.player.look(Math.min(.05,(C-T)/1e3)*.08,0),T=C;const Ye=Ew(R);f.update({move:ww(R),dyaw:Ye.dyaw,dpitch:Ye.dpitch,attack:R.attack,uses:Aw(R),hotbarSlot:R.hotbarSlot,active:R.locked&&v==="playing"}),f.render(),A.setHotbar(f.inventory.slots,f.inventory.selectedIndex),A.setMiningProgress(f.mining.progress),A.setVitals(f.creative?null:{health:f.stats.health,maxHealth:Fi,hunger:f.stats.hunger,maxHunger:ki,air:f.stats.air,maxAir:zi,showAir:f.stats.air<zi,armor:f.stats.armorPoints}),y.isOpen&&y.refresh();const Ge=performance.now();if(A.debugVisible&&Ge-q>=uE){q=Ge;const S=f.player.state,_=S.position,O=Math.floor(_.x),W=Math.floor(_.y),Y=Math.floor(_.z),oe=f.streamStats,he=S.flying?"fly":S.inWater?"swim":S.onGround?"ground":"air",$=f.target?`${f.target.x} ${f.target.y} ${f.target.z} ${gt(n.getBlock(f.target.x,f.target.y,f.target.z)).name}`:"none";A.setDebug([`FPS ${Et.fps.toFixed(0)}  ${f.mode}`,`XYZ ${_.x.toFixed(2)} ${_.y.toFixed(2)} ${_.z.toFixed(2)}  ${he}`,`Biome ${Ua[n.getBiome(O,Y)]?.name??"unknown"}`,`Light sky ${n.getSkyLight(O,W,Y)} block ${n.getBlockLight(O,W,Y)}`,`Time ${mE(n.dayFraction)}  day ${(n.dayFactor*100).toFixed(0)}%`,`Chunks ${oe.loaded} loaded  ${oe.pending} pending`,`Creatures ${f.entities.entities.length}  night ${n.isNight?"yes":"no"}`,`Facing yaw ${(S.yaw*180/Math.PI).toFixed(0)} pitch ${(S.pitch*180/Math.PI).toFixed(0)}  target ${$}`,...h1(I,{calls:f.renderer.info.render.calls,triangles:f.renderer.info.render.triangles,geometries:f.renderer.info.memory.geometries,textures:f.renderer.info.memory.textures},oe,f.entities.entities.length,f.particles.particles.length),`Sound ${E.muted?"off":"on"}  quality ${f.quality}`])}}}),Ft=()=>{f.resize(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight)),bl(A.root,g.hudScale)},wt=()=>{document.visibilityState==="hidden"&&ae.now()},Rt=()=>{ae.now(),Et.stop(),At(),Qe.detach(),f.dispose()};window.addEventListener("resize",Ft),window.addEventListener("keydown",Dt),document.addEventListener("pointerlockerror",z),window.addEventListener("pagehide",Rt,{once:!0}),document.addEventListener("visibilitychange",wt),Ft(),Et.start(),window.parent!==window&&window.parent.postMessage({source:"kingcraft",type:"ready"},"*")}function _d(){gE().catch(i=>{console.error("Block World failed to start:",i),window.parent!==window&&window.parent.postMessage({source:"kingcraft",type:"error"},"*")})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",_d,{once:!0}):_d();
