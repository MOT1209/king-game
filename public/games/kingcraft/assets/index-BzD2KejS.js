var zp=Object.defineProperty;var Gp=(i,e,t)=>e in i?zp(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var L=(i,e,t)=>Gp(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Oc="185",Hp=0,Cu=1,Vp=2,Sa=1,Wp=2,xr=3,Di=0,fn=1,An=2,ci=0,ks=1,Lu=2,Pu=3,Iu=4,Xp=5,Ki=100,Kp=101,qp=102,Yp=103,$p=104,Zp=200,Jp=201,Qp=202,jp=203,Nl=204,Ul=205,em=206,tm=207,nm=208,im=209,sm=210,rm=211,am=212,om=213,lm=214,kl=0,Fl=1,Ol=2,zs=3,Bl=4,zl=5,Gl=6,Hl=7,Wd=0,cm=1,um=2,Jn=0,Xd=1,Kd=2,qd=3,Yd=4,$d=5,Zd=6,Jd=7,Qd=300,es=301,Gs=302,yo=303,Mo=304,oo=306,wr=1e3,Fn=1001,Vl=1002,ut=1003,hm=1004,Fr=1005,sn=1006,So=1007,$i=1008,Rn=1009,jd=1010,ef=1011,Er=1012,Bc=1013,ei=1014,On=1015,di=1016,zc=1017,Gc=1018,Tr=1020,tf=35902,nf=35899,sf=1021,rf=1022,Bn=1023,fi=1026,Zi=1027,Hc=1028,Vc=1029,ts=1030,Wc=1031,Xc=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,Wl=35840,Xl=35841,Kl=35842,ql=35843,Yl=36196,$l=37492,Zl=37496,Jl=37488,Ql=37489,Ia=37490,jl=37491,ec=37808,tc=37809,nc=37810,ic=37811,sc=37812,rc=37813,ac=37814,oc=37815,lc=37816,cc=37817,uc=37818,hc=37819,dc=37820,fc=37821,pc=36492,mc=36494,gc=36495,_c=36283,xc=36284,Da=36285,vc=36286,dm=3200,Du=0,fm=1,Ci="",Zt="srgb",Na="srgb-linear",Ua="linear",ct="srgb",hs=7680,Nu=519,pm=512,mm=513,gm=514,Kc=515,_m=516,xm=517,qc=518,vm=519,bc=35044,bm=35048,Uu="300 es",Zn=2e3,ka=2001;function ym(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mm(){const i=Fa("canvas");return i.style.display="block",i}const ku={};function Oa(...i){const e="THREE."+i.shift();console.log(e,...i)}function af(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=af(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=af(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Fs(...i){const e=i.join(" ");e in ku||(ku[e]=!0,Oe(...i))}function Sm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const wm={[kl]:Fl,[Ol]:Gl,[Bl]:Hl,[zs]:zl,[Fl]:kl,[Gl]:Ol,[Hl]:Bl,[zl]:zs};class ss{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ra=Math.PI/180,yc=180/Math.PI;function Ii(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Em(i,e){return(i%e+e)%e}function wo(i,e,t){return(1-t)*i+t*e}function $n(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function ft(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const mu=class mu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mu.prototype.isVector2=!0;let $e=mu;class rs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==p||u!==g){let f=l*h+c*p+u*g+d*_;f<0&&(h=-h,p=-p,g=-g,_=-_,f=-f);let m=1-o;if(f<.9995){const M=Math.acos(f),w=Math.sin(M);m=Math.sin(m*M)/w,o=Math.sin(o*M)/w,l=l*m+h*o,c=c*m+p*o,u=u*m+g*o,d=d*m+_*o}else{l=l*m+h*o,c=c*m+p*o,u=u*m+g*o,d=d*m+_*o;const M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*p-c*h,e[t+1]=l*g+u*h+c*d-o*p,e[t+2]=c*g+u*p+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>d){const p=2*Math.sqrt(1+n-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-n-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const gu=class gu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Eo.copy(this).projectOnVector(e),this.sub(Eo)}reflect(e){return this.sub(Eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gu.prototype.isVector3=!0;let B=gu;const Eo=new B,Fu=new rs,_u=class _u{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],p=n[5],g=n[8],_=s[0],f=s[3],m=s[6],M=s[1],w=s[4],y=s[7],A=s[2],E=s[5],P=s[8];return r[0]=a*_+o*M+l*A,r[3]=a*f+o*w+l*E,r[6]=a*m+o*y+l*P,r[1]=c*_+u*M+d*A,r[4]=c*f+u*w+d*E,r[7]=c*m+u*y+d*P,r[2]=h*_+p*M+g*A,r[5]=h*f+p*w+g*E,r[8]=h*m+p*y+g*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,p=c*r-a*l,g=t*d+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(To.makeScale(e,t)),this}rotate(e){return Fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(To.makeRotation(-e)),this}translate(e,t){return Fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(To.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_u.prototype.isMatrix3=!0;let He=_u;const To=new He,Ou=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tm(){const i={enabled:!0,workingColorSpace:Na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Ua:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Fs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Fs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Na]:{primaries:e,whitePoint:n,transfer:Ua,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}const et=Tm();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ds;class Am{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ds===void 0&&(ds=Fa("canvas")),ds.width=e.width,ds.height=e.height;const s=ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rm=0;class Yc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ao(s[a].image)):r.push(Ao(s[a]))}else r=Ao(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ao(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Am.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}let Cm=0;const Ro=new B;class an extends ss{constructor(e=an.DEFAULT_IMAGE,t=an.DEFAULT_MAPPING,n=Fn,s=Fn,r=sn,a=$i,o=Bn,l=Rn,c=an.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Ii(),this.name="",this.source=new Yc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case Fn:e.x=e.x<0?0:1;break;case Vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case Fn:e.y=e.y<0?0:1;break;case Vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Qd;an.DEFAULT_ANISOTROPY=1;const xu=class xu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,y=(p+1)/2,A=(m+1)/2,E=(u+h)/4,P=(d+_)/4,v=(g+f)/4;return w>y&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=P/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=v/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=P/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((f-g)*(f-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xu.prototype.isVector4=!0;let Pt=xu;class Lm extends ss{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:n.depth},r=new an(s),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yc(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends Lm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class of extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pm extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=ut,this.minFilter=ut,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ao=class ao{constructor(e,t,n,s,r,a,o,l,c,u,d,h,p,g,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,p,g,_,f)}set(e,t,n,s,r,a,o,l,c,u,d,h,p,g,_,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=p,m[7]=g,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ao().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/fs.setFromMatrixColumn(e,0).length(),r=1/fs.setFromMatrixColumn(e,1).length(),a=1/fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,p=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,p=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=p*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,p=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,p=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=p*d+g,t[10]=h-_*d}else if(e.order==="XZY"){const h=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Im,e,Dm)}lookAt(e,t,n){const s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),yi.crossVectors(n,_n),yi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),yi.crossVectors(n,_n)),yi.normalize(),Or.crossVectors(_n,yi),s[0]=yi.x,s[4]=Or.x,s[8]=_n.x,s[1]=yi.y,s[5]=Or.y,s[9]=_n.y,s[2]=yi.z,s[6]=Or.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],p=n[13],g=n[2],_=n[6],f=n[10],m=n[14],M=n[3],w=n[7],y=n[11],A=n[15],E=s[0],P=s[4],v=s[8],T=s[12],k=s[1],R=s[5],D=s[9],J=s[13],te=s[2],G=s[6],Z=s[10],H=s[14],ie=s[3],j=s[7],ge=s[11],xe=s[15];return r[0]=a*E+o*k+l*te+c*ie,r[4]=a*P+o*R+l*G+c*j,r[8]=a*v+o*D+l*Z+c*ge,r[12]=a*T+o*J+l*H+c*xe,r[1]=u*E+d*k+h*te+p*ie,r[5]=u*P+d*R+h*G+p*j,r[9]=u*v+d*D+h*Z+p*ge,r[13]=u*T+d*J+h*H+p*xe,r[2]=g*E+_*k+f*te+m*ie,r[6]=g*P+_*R+f*G+m*j,r[10]=g*v+_*D+f*Z+m*ge,r[14]=g*T+_*J+f*H+m*xe,r[3]=M*E+w*k+y*te+A*ie,r[7]=M*P+w*R+y*G+A*j,r[11]=M*v+w*D+y*Z+A*ge,r[15]=M*T+w*J+y*H+A*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14],g=e[3],_=e[7],f=e[11],m=e[15],M=l*p-c*h,w=o*p-c*d,y=o*h-l*d,A=a*p-c*u,E=a*h-l*u,P=a*d-o*u;return t*(_*M-f*w+m*y)-n*(g*M-f*A+m*E)+s*(g*w-_*A+m*P)-r*(g*y-_*E+f*P)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],_=e[13],f=e[14],m=e[15],M=t*o-n*a,w=t*l-s*a,y=t*c-r*a,A=n*l-s*o,E=n*c-r*o,P=s*c-r*l,v=u*_-d*g,T=u*f-h*g,k=u*m-p*g,R=d*f-h*_,D=d*m-p*_,J=h*m-p*f,te=M*J-w*D+y*R+A*k-E*T+P*v;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/te;return e[0]=(o*J-l*D+c*R)*G,e[1]=(s*D-n*J-r*R)*G,e[2]=(_*P-f*E+m*A)*G,e[3]=(h*E-d*P-p*A)*G,e[4]=(l*k-a*J-c*T)*G,e[5]=(t*J-s*k+r*T)*G,e[6]=(f*y-g*P-m*w)*G,e[7]=(u*P-h*y+p*w)*G,e[8]=(a*D-o*k+c*v)*G,e[9]=(n*k-t*D-r*v)*G,e[10]=(g*E-_*y+m*M)*G,e[11]=(d*y-u*E-p*M)*G,e[12]=(o*T-a*R-l*v)*G,e[13]=(t*R-n*T+s*v)*G,e[14]=(_*w-g*A-f*M)*G,e[15]=(u*A-d*w+h*M)*G,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,p=r*u,g=r*d,_=a*u,f=a*d,m=o*d,M=l*c,w=l*u,y=l*d,A=n.x,E=n.y,P=n.z;return s[0]=(1-(_+m))*A,s[1]=(p+y)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(h+m))*E,s[6]=(f+M)*E,s[7]=0,s[8]=(g+w)*P,s[9]=(f-M)*P,s[10]=(1-(h+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=fs.set(s[0],s[1],s[2]).length();const o=fs.set(s[4],s[5],s[6]).length(),l=fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);const c=1/a,u=1/o,d=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Zn,l=!1){const c=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Zn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ka)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Zn,l=!1){const c=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Zn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ka)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ao.prototype.isMatrix4=!0;let Mt=ao;const fs=new B,In=new Mt,Im=new B(0,0,0),Dm=new B(1,1,1),yi=new B,Or=new B,_n=new B,zu=new Mt,Gu=new rs;class ns{constructor(e=0,t=0,n=0,s=ns.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ns.DEFAULT_ORDER="XYZ";class lf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nm=0;const Hu=new B,ps=new rs,ti=new Mt,Br=new B,js=new B,Um=new B,km=new rs,Vu=new B(1,0,0),Wu=new B(0,1,0),Xu=new B(0,0,1),Ku={type:"added"},Fm={type:"removed"},ms={type:"childadded",child:null},Co={type:"childremoved",child:null};class Kt extends ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Kt.DEFAULT_UP.clone();const e=new B,t=new ns,n=new rs,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new He}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=Kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(Vu,e)}rotateY(e){return this.rotateOnAxis(Wu,e)}rotateZ(e){return this.rotateOnAxis(Xu,e)}translateOnAxis(e,t){return Hu.copy(e).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vu,e)}translateY(e){return this.translateOnAxis(Wu,e)}translateZ(e){return this.translateOnAxis(Xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Br.copy(e):Br.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(js,Br,this.up):ti.lookAt(Br,js,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ti),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),ms.child=e,this.dispatchEvent(ms),ms.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fm),Co.child=e,this.dispatchEvent(Co),Co.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,km,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Kt.DEFAULT_UP=new B(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vr extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Om={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const f=t.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},zr={h:0,s:0,l:0};function Po(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=Em(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Po(a,r,e+1/3),this.g=Po(a,r,e),this.b=Po(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return et.workingToColorSpace(tn.copy(this),e),Math.round(tt(tn.r*255,0,255))*65536+Math.round(tt(tn.g*255,0,255))*256+Math.round(tt(tn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(tn.copy(this),t);const n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Zt){et.workingToColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,s=tn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(zr);const n=wo(Mi.h,zr.h,t),s=wo(Mi.s,zr.s,t),r=wo(Mi.l,zr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Xe;Xe.NAMES=cf;class uf extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Dn=new B,ni=new B,Io=new B,ii=new B,gs=new B,_s=new B,qu=new B,Do=new B,No=new B,Uo=new B,ko=new Pt,Fo=new Pt,Oo=new Pt;class yn{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Dn.subVectors(e,t),s.cross(Dn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Dn.subVectors(s,t),ni.subVectors(n,t),Io.subVectors(e,t);const a=Dn.dot(Dn),o=Dn.dot(ni),l=Dn.dot(Io),c=ni.dot(ni),u=ni.dot(Io),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,p=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ko.setScalar(0),Fo.setScalar(0),Oo.setScalar(0),ko.fromBufferAttribute(e,t),Fo.fromBufferAttribute(e,n),Oo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ko,r.x),a.addScaledVector(Fo,r.y),a.addScaledVector(Oo,r.z),a}static isFrontFacing(e,t,n,s){return Dn.subVectors(n,t),ni.subVectors(e,t),Dn.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Dn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;gs.subVectors(s,n),_s.subVectors(r,n),Do.subVectors(e,n);const l=gs.dot(Do),c=_s.dot(Do);if(l<=0&&c<=0)return t.copy(n);No.subVectors(e,s);const u=gs.dot(No),d=_s.dot(No);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(gs,a);Uo.subVectors(e,r);const p=gs.dot(Uo),g=_s.dot(Uo);if(g>=0&&p<=g)return t.copy(r);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(_s,o);const f=u*g-p*d;if(f<=0&&d-u>=0&&p-g>=0)return qu.subVectors(r,s),o=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(qu,o);const m=1/(f+_+h);return a=_*m,o=h*m,t.copy(n).addScaledVector(gs,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class as{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(er),Hr.subVectors(this.max,er),xs.subVectors(e.a,er),vs.subVectors(e.b,er),bs.subVectors(e.c,er),Si.subVectors(vs,xs),wi.subVectors(bs,vs),Fi.subVectors(xs,bs);let t=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Fi.z,Fi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Fi.z,0,-Fi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Fi.y,Fi.x,0];return!Bo(t,xs,vs,bs,Hr)||(t=[1,0,0,0,1,0,0,0,1],!Bo(t,xs,vs,bs,Hr))?!1:(Vr.crossVectors(Si,wi),t=[Vr.x,Vr.y,Vr.z],Bo(t,xs,vs,bs,Hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const si=[new B,new B,new B,new B,new B,new B,new B,new B],Nn=new B,Gr=new as,xs=new B,vs=new B,bs=new B,Si=new B,wi=new B,Fi=new B,er=new B,Hr=new B,Vr=new B,Oi=new B;function Bo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Oi.fromArray(i,r);const o=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=e.dot(Oi),c=t.dot(Oi),u=n.dot(Oi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ft=new B,Wr=new $e;let Bm=0;class Bt extends ss{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bc,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Wr.fromBufferAttribute(this,t),Wr.applyMatrix3(e),this.setXY(t,Wr.x,Wr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$n(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$n(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$n(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$n(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bc&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class hf extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class df extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Cn extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const zm=new as,tr=new B,zo=new B;class Zs{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):zm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);const t=tr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(zo)),this.expandByPoint(tr.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gm=0;const En=new Mt,Go=new Kt,ys=new B,xn=new as,nr=new as,Wt=new B;class Sn extends ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ym(e)?df:hf)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Go.lookAt(e),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Cn(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(xn.min,nr.min),xn.expandByPoint(Wt),Wt.addVectors(xn.max,nr.max),xn.expandByPoint(Wt)):(xn.expandByPoint(nr.min),xn.expandByPoint(nr.max))}xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Wt.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(e,c),Wt.add(ys)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let v=0;v<n.count;v++)o[v]=new B,l[v]=new B;const c=new B,u=new B,d=new B,h=new $e,p=new $e,g=new $e,_=new B,f=new B;function m(v,T,k){c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,k),h.fromBufferAttribute(r,v),p.fromBufferAttribute(r,T),g.fromBufferAttribute(r,k),u.sub(c),d.sub(c),p.sub(h),g.sub(h);const R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(R),f.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(R),o[v].add(_),o[T].add(_),o[k].add(_),l[v].add(f),l[T].add(f),l[k].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let v=0,T=M.length;v<T;++v){const k=M[v],R=k.start,D=k.count;for(let J=R,te=R+D;J<te;J+=3)m(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const w=new B,y=new B,A=new B,E=new B;function P(v){A.fromBufferAttribute(s,v),E.copy(A);const T=o[v];w.copy(T),w.sub(A.multiplyScalar(A.dot(T))).normalize(),y.crossVectors(E,T);const R=y.dot(l[v])<0?-1:1;a.setXYZW(v,w.x,w.y,w.z,R)}for(let v=0,T=M.length;v<T;++v){const k=M[v],R=k.start,D=k.count;for(let J=R,te=R+D;J<te;J+=3)P(e.getX(J+0)),P(e.getX(J+1)),P(e.getX(J+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);const s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,d=new B;if(e)for(let h=0,p=e.count;h<p;h+=3){const g=e.getX(h+0),_=e.getX(h+1),f=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let p=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*u;for(let m=0;m<u;m++)h[g++]=c[p++]}return new Bt(h,u,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Sn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],p=e(h,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hm{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bc,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new B;class Ba{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$n(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$n(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$n(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$n(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$n(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ba(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Vm=0;class Js extends ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=ks,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Ul,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nl&&(n.blendSrc=this.blendSrc),this.blendDst!==Ul&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ff extends Js{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ms;const ir=new B,Ss=new B,ws=new B,Es=new $e,sr=new $e,pf=new Mt,Xr=new B,rr=new B,Kr=new B,Yu=new $e,Ho=new $e,$u=new $e;class Wm extends Kt{constructor(e=new ff){if(super(),this.isSprite=!0,this.type="Sprite",Ms===void 0){Ms=new Sn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Hm(t,5);Ms.setIndex([0,1,2,0,2,3]),Ms.setAttribute("position",new Ba(n,3,0,!1)),Ms.setAttribute("uv",new Ba(n,2,3,!1))}this.geometry=Ms,this.material=e,this.center=new $e(.5,.5),this.count=1}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),pf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-ws.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;qr(Xr.set(-.5,-.5,0),ws,a,Ss,s,r),qr(rr.set(.5,-.5,0),ws,a,Ss,s,r),qr(Kr.set(.5,.5,0),ws,a,Ss,s,r),Yu.set(0,0),Ho.set(1,0),$u.set(1,1);let o=e.ray.intersectTriangle(Xr,rr,Kr,!1,ir);if(o===null&&(qr(rr.set(-.5,.5,0),ws,a,Ss,s,r),Ho.set(0,1),o=e.ray.intersectTriangle(Xr,Kr,rr,!1,ir),o===null))return;const l=e.ray.origin.distanceTo(ir);l<e.near||l>e.far||t.push({distance:l,point:ir.clone(),uv:yn.getInterpolation(ir,Xr,rr,Kr,Yu,Ho,$u,new $e),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function qr(i,e,t,n,s,r){Es.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(sr.x=r*Es.x-s*Es.y,sr.y=s*Es.x+r*Es.y):sr.copy(Es),i.copy(e),i.x+=sr.x,i.y+=sr.y,i.applyMatrix4(pf)}const ri=new B,Vo=new B,Yr=new B,Ei=new B,Wo=new B,$r=new B,Xo=new B;class mf{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Vo.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Vo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Yr),o=Ei.dot(this.direction),l=-Ei.dot(Yr),c=Ei.lengthSq(),u=Math.abs(1-a*a);let d,h,p,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){const _=1/u;d*=_,h*=_,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Vo).addScaledVector(Yr,h),p}intersectSphere(e,t){ri.subVectors(e.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){Wo.subVectors(t,e),$r.subVectors(n,e),Xo.crossVectors(Wo,$r);let a=this.direction.dot(Xo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ei.subVectors(this.origin,e);const l=o*this.direction.dot($r.crossVectors(Ei,$r));if(l<0)return null;const c=o*this.direction.dot(Wo.cross(Ei));if(c<0||l+c>a)return null;const u=-o*Ei.dot(Xo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class hi extends Js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=Wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zu=new Mt,Bi=new mf,Zr=new Zs,Ju=new B,Jr=new B,Qr=new B,jr=new B,Ko=new B,ea=new B,Qu=new B,ta=new B;class zt extends Kt{constructor(e=new Sn,t=new hi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(Ko.fromBufferAttribute(d,e),a?ea.addScaledVector(Ko,u):ea.addScaledVector(Ko.sub(t),u))}t.add(ea)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(Zr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Zr,Ju)===null||Bi.origin.distanceToSquared(Ju)>(e.far-e.near)**2))&&(Zu.copy(r).invert(),Bi.copy(e.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const f=h[g],m=a[f.materialIndex],M=Math.max(f.start,p.start),w=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let y=M,A=w;y<A;y+=3){const E=o.getX(y),P=o.getX(y+1),v=o.getX(y+2);s=na(this,m,e,n,c,u,d,E,P,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const M=o.getX(f),w=o.getX(f+1),y=o.getX(f+2);s=na(this,a,e,n,c,u,d,M,w,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const f=h[g],m=a[f.materialIndex],M=Math.max(f.start,p.start),w=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));for(let y=M,A=w;y<A;y+=3){const E=y,P=y+1,v=y+2;s=na(this,m,e,n,c,u,d,E,P,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let f=g,m=_;f<m;f+=3){const M=f,w=f+1,y=f+2;s=na(this,a,e,n,c,u,d,M,w,y),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}}function Xm(i,e,t,n,s,r,a,o){let l;if(e.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ta);return c<t.near||c>t.far?null:{distance:c,point:ta.clone(),object:i}}function na(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Jr),i.getVertexPosition(l,Qr),i.getVertexPosition(c,jr);const u=Xm(i,e,t,n,Jr,Qr,jr,Qu);if(u){const d=new B;yn.getBarycoord(Qu,Jr,Qr,jr,d),s&&(u.uv=yn.getInterpolatedAttribute(s,o,l,c,d,new $e)),r&&(u.uv1=yn.getInterpolatedAttribute(r,o,l,c,d,new $e)),a&&(u.normal=yn.getInterpolatedAttribute(a,o,l,c,d,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new B,materialIndex:0};yn.getNormal(Jr,Qr,jr,h.normal),u.face=h,u.barycoord=d}return u}class gf extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=ut,u=ut,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ju extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ts=new Mt,eh=new Mt,ia=[],th=new as,Km=new Mt,ar=new zt,or=new Zs;class qm extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ju(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Km)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new as),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),th.copy(e.boundingBox).applyMatrix4(Ts),this.boundingBox.union(th)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ts),or.copy(e.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(or)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),or.copy(this.boundingSphere),or.applyMatrix4(n),e.ray.intersectsSphere(or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ts),eh.multiplyMatrices(n,Ts),ar.matrixWorld=eh,ar.raycast(e,ia);for(let a=0,o=ia.length;a<o;a++){const l=ia[a];l.instanceId=r,l.object=this,t.push(l)}ia.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ju(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gf(new Float32Array(s*this.count),s,this.count,Hc,On));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qo=new B,Ym=new B,$m=new He;class Vi{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=qo.subVectors(n,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(qo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||$m.getNormalMatrix(e),s=this.coplanarPoint(qo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new Zs,Zm=new $e(.5,.5),sa=new B;class _f{constructor(e=new Vi,t=new Vi,n=new Vi,s=new Vi,r=new Vi,a=new Vi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Zn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],g=r[8],_=r[9],f=r[10],m=r[11],M=r[12],w=r[13],y=r[14],A=r[15];if(s[0].setComponents(c-a,p-u,m-g,A-M).normalize(),s[1].setComponents(c+a,p+u,m+g,A+M).normalize(),s[2].setComponents(c+o,p+d,m+_,A+w).normalize(),s[3].setComponents(c-o,p-d,m-_,A-w).normalize(),n)s[4].setComponents(l,h,f,y).normalize(),s[5].setComponents(c-l,p-h,m-f,A-y).normalize();else if(s[4].setComponents(c-l,p-h,m-f,A-y).normalize(),t===Zn)s[5].setComponents(c+l,p+h,m+f,A+y).normalize();else if(t===ka)s[5].setComponents(l,h,f,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);const t=Zm.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(sa.x=s.normal.x>0?e.max.x:e.min.x,sa.y=s.normal.y>0?e.max.y:e.min.y,sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xf extends Js{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const za=new B,Ga=new B,nh=new Mt,lr=new mf,ra=new Zs,Yo=new B,ih=new B;class Jm extends Kt{constructor(e=new Sn,t=new xf){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)za.fromBufferAttribute(t,s-1),Ga.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=za.distanceTo(Ga);e.setAttribute("lineDistance",new Cn(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;nh.copy(s).invert(),lr.copy(e.ray).applyMatrix4(nh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=u.getX(_),M=u.getX(_+1),w=aa(this,e,lr,l,m,M,_);w&&t.push(w)}if(this.isLineLoop){const _=u.getX(g-1),f=u.getX(p),m=aa(this,e,lr,l,_,f,g-1);m&&t.push(m)}}else{const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,f=g-1;_<f;_+=c){const m=aa(this,e,lr,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){const _=aa(this,e,lr,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function aa(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(za.fromBufferAttribute(o,s),Ga.fromBufferAttribute(o,r),t.distanceSqToSegment(za,Ga,Yo,ih)>n)return;Yo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Yo);if(!(c<e.near||c>e.far))return{distance:c,point:ih.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const sh=new B,rh=new B;class Qm extends Jm{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)sh.fromBufferAttribute(t,s),rh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+sh.distanceTo(rh);e.setAttribute("lineDistance",new Cn(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vf extends an{constructor(e=[],t=es,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Hs extends an{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vs extends an{constructor(e,t,n=ei,s,r,a,o=ut,l=ut,c,u=fi,d=1){if(u!==fi&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class jm extends Vs{constructor(e,t=ei,n=es,s,r,a=ut,o=ut,l,c=fi){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class bf extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class mi extends Sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Cn(c,3)),this.setAttribute("normal",new Cn(u,3)),this.setAttribute("uv",new Cn(d,2));function g(_,f,m,M,w,y,A,E,P,v,T){const k=y/P,R=A/v,D=y/2,J=A/2,te=E/2,G=P+1,Z=v+1;let H=0,ie=0;const j=new B;for(let ge=0;ge<Z;ge++){const xe=ge*R-J;for(let we=0;we<G;we++){const je=we*k-D;j[_]=je*M,j[f]=xe*w,j[m]=te,c.push(j.x,j.y,j.z),j[_]=0,j[f]=0,j[m]=E>0?1:-1,u.push(j.x,j.y,j.z),d.push(we/P),d.push(1-ge/v),H+=1}}for(let ge=0;ge<v;ge++)for(let xe=0;xe<P;xe++){const we=h+xe+G*ge,je=h+xe+G*(ge+1),ht=h+(xe+1)+G*(ge+1),Ze=h+(xe+1)+G*ge;l.push(we,je,Ze),l.push(je,ht,Ze),ie+=6}o.addGroup(p,ie,T),p+=ie,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}const oa=new B,la=new B,$o=new B,ca=new yn;class eg extends Sn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Ra*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:_,b:f,c:m}=ca;if(_.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),ca.getNormal($o),d[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,d[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,d[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){const w=(M+1)%3,y=d[M],A=d[w],E=ca[u[M]],P=ca[u[w]],v=`${y}_${A}`,T=`${A}_${y}`;T in h&&h[T]?($o.dot(h[T].normal)<=r&&(p.push(E.x,E.y,E.z),p.push(P.x,P.y,P.z)),h[T]=null):v in h||(h[v]={index0:c[M],index1:c[w],normal:$o.clone()})}}for(const g in h)if(h[g]){const{index0:_,index1:f}=h[g];oa.fromBufferAttribute(o,_),la.fromBufferAttribute(o,f),p.push(oa.x,oa.y,oa.z),p.push(la.x,la.y,la.z)}this.setAttribute("position",new Cn(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class os extends Sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,p=[],g=[],_=[],f=[];for(let m=0;m<u;m++){const M=m*h-a;for(let w=0;w<c;w++){const y=w*d-r;g.push(y,-M,0),_.push(0,0,1),f.push(w/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){const w=M+c*m,y=M+c*(m+1),A=M+1+c*(m+1),E=M+1+c*m;p.push(w,y,E),p.push(y,A,E)}this.setIndex(p),this.setAttribute("position",new Cn(g,3)),this.setAttribute("normal",new Cn(_,3)),this.setAttribute("uv",new Cn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new os(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ws(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(ah(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ah(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=Ws(i[t]);for(const s in n)e[s]=n[s]}return e}function ah(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function yf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const ng={clone:Ws,merge:ln};var ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pn extends Js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Mt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class rg extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ag extends Js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class og extends Js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ua=new B,ha=new rs,Vn=new B;class Mf extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ua,ha,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,ha,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ua,ha,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,ha,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ti=new B,oh=new $e,lh=new $e;class bn extends Mf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yc*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,oh,lh),t.subVectors(lh,oh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Sf extends Mf{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const As=-90,Rs=1;class lg extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(As,Rs,e,t);s.layers=this.layers,this.add(s);const r=new bn(As,Rs,e,t);r.layers=this.layers,this.add(r);const a=new bn(As,Rs,e,t);a.layers=this.layers,this.add(a);const o=new bn(As,Rs,e,t);o.layers=this.layers,this.add(o);const l=new bn(As,Rs,e,t);l.layers=this.layers,this.add(l);const c=new bn(As,Rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class cg extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const vu=class vu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};vu.prototype.isMatrix2=!0;let ch=vu;function uh(i,e,t,n){const s=ug(n);switch(t){case sf:return i*e;case Hc:return i*e/s.components*s.byteLength;case Vc:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case Wc:return i*e*2/s.components*s.byteLength;case rf:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case Xc:return i*e*4/s.components*s.byteLength;case wa:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xl:case ql:return Math.max(i,16)*Math.max(e,8)/4;case Wl:case Kl:return Math.max(i,8)*Math.max(e,8)/2;case Yl:case $l:case Jl:case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case Ia:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pc:case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _c:case xc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Da:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ug(i){switch(i){case Rn:case jd:return{byteLength:1,components:1};case Er:case ef:case di:return{byteLength:2,components:1};case zc:case Gc:return{byteLength:2,components:4};case ei:case Bc:case On:return{byteLength:4,components:1};case tf:case nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wf(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hg(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){const g=d[h],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var dg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fg=`#ifdef USE_ALPHAHASH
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
#endif`,pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_g=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,vg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bg=`#ifdef USE_BATCHING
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
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Eg=`#ifdef USE_IRIDESCENCE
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
#endif`,Tg=`#ifdef USE_BUMPMAP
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ug=`#define PI 3.141592653589793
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
} // validated`,kg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fg=`vec3 transformedNormal = objectNormal;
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
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Kg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,$g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jg=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,u0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,E0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,k0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,e_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t_=`#ifdef USE_SKINNING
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
#endif`,n_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,__=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x_=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,b_=`#define DISTANCE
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
}`,y_=`#define DISTANCE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
}`,E_=`uniform vec3 diffuse;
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
}`,T_=`#include <common>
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#define LAMBERT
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
}`,C_=`#define LAMBERT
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
}`,L_=`#define MATCAP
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
}`,P_=`#define MATCAP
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
}`,I_=`#define NORMAL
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
}`,D_=`#define NORMAL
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
}`,N_=`#define PHONG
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
}`,U_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,F_=`#define STANDARD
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
}`,O_=`#define TOON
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
}`,B_=`#define TOON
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
}`,z_=`uniform float size;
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
}`,G_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,V_=`uniform vec3 color;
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
}`,W_=`uniform float rotation;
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
}`,X_=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:dg,alphahash_pars_fragment:fg,alphamap_fragment:pg,alphamap_pars_fragment:mg,alphatest_fragment:gg,alphatest_pars_fragment:_g,aomap_fragment:xg,aomap_pars_fragment:vg,batching_pars_vertex:bg,batching_vertex:yg,begin_vertex:Mg,beginnormal_vertex:Sg,bsdfs:wg,iridescence_fragment:Eg,bumpmap_pars_fragment:Tg,clipping_planes_fragment:Ag,clipping_planes_pars_fragment:Rg,clipping_planes_pars_vertex:Cg,clipping_planes_vertex:Lg,color_fragment:Pg,color_pars_fragment:Ig,color_pars_vertex:Dg,color_vertex:Ng,common:Ug,cube_uv_reflection_fragment:kg,defaultnormal_vertex:Fg,displacementmap_pars_vertex:Og,displacementmap_vertex:Bg,emissivemap_fragment:zg,emissivemap_pars_fragment:Gg,colorspace_fragment:Hg,colorspace_pars_fragment:Vg,envmap_fragment:Wg,envmap_common_pars_fragment:Xg,envmap_pars_fragment:Kg,envmap_pars_vertex:qg,envmap_physical_pars_fragment:s0,envmap_vertex:Yg,fog_vertex:$g,fog_pars_vertex:Zg,fog_fragment:Jg,fog_pars_fragment:Qg,gradientmap_pars_fragment:jg,lightmap_pars_fragment:e0,lights_lambert_fragment:t0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:u0,lights_fragment_begin:h0,lights_fragment_maps:d0,lights_fragment_end:f0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:x0,map_fragment:v0,map_pars_fragment:b0,map_particle_fragment:y0,map_particle_pars_fragment:M0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:w0,morphinstance_vertex:E0,morphcolor_vertex:T0,morphnormal_vertex:A0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:L0,normal_fragment_maps:P0,normal_pars_fragment:I0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:k0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:B0,opaque_fragment:z0,packing:G0,premultiplied_alpha_fragment:H0,project_vertex:V0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:$0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:Q0,skinning_pars_vertex:j0,skinning_vertex:e_,skinnormal_vertex:t_,specularmap_fragment:n_,specularmap_pars_fragment:i_,tonemapping_fragment:s_,tonemapping_pars_fragment:r_,transmission_fragment:a_,transmission_pars_fragment:o_,uv_pars_fragment:l_,uv_pars_vertex:c_,uv_vertex:u_,worldpos_vertex:h_,background_vert:d_,background_frag:f_,backgroundCube_vert:p_,backgroundCube_frag:m_,cube_vert:g_,cube_frag:__,depth_vert:x_,depth_frag:v_,distance_vert:b_,distance_frag:y_,equirect_vert:M_,equirect_frag:S_,linedashed_vert:w_,linedashed_frag:E_,meshbasic_vert:T_,meshbasic_frag:A_,meshlambert_vert:R_,meshlambert_frag:C_,meshmatcap_vert:L_,meshmatcap_frag:P_,meshnormal_vert:I_,meshnormal_frag:D_,meshphong_vert:N_,meshphong_frag:U_,meshphysical_vert:k_,meshphysical_frag:F_,meshtoon_vert:O_,meshtoon_frag:B_,points_vert:z_,points_frag:G_,shadow_vert:H_,shadow_frag:V_,sprite_vert:W_,sprite_frag:X_},ve={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new B},probesMax:{value:new B},probesResolution:{value:new B}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Yn={basic:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:ln([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:ln([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:ln([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:ln([ve.points,ve.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:ln([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:ln([ve.common,ve.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:ln([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:ln([ve.sprite,ve.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:ln([ve.common,ve.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:ln([ve.lights,ve.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Yn.physical={uniforms:ln([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const da={r:0,b:0,g:0},K_=new Mt,Ef=new He;Ef.set(-1,0,0,0,1,0,0,0,1);function q_(i,e,t,n,s,r){const a=new Xe(0);let o=s===!0?0:1,l,c,u=null,d=0,h=null;function p(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){const y=M.backgroundBlurriness>0;w=e.get(w,y)}return w}function g(M){let w=!1;const y=p(M);y===null?f(a,o):y&&y.isColor&&(f(y,1),w=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,w){const y=p(w);y&&(y.isCubeTexture||y.mapping===oo)?(c===void 0&&(c=new zt(new mi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ws(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(K_.makeRotationFromEuler(w.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ef),c.material.toneMapped=et.getTransfer(y.colorSpace)!==ct,(u!==y||d!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new zt(new os(2,2),new pn({name:"BackgroundMaterial",uniforms:Ws(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=et.getTransfer(y.colorSpace)!==ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function f(M,w){M.getRGB(da,yf(i)),t.buffers.color.setClear(da.r,da.g,da.b,w,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,f(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(a,o)},render:g,addToRenderList:_,dispose:m}}function Y_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(R,D,J,te,G){let Z=!1;const H=d(R,te,J,D);r!==H&&(r=H,c(r.object)),Z=p(R,te,J,G),Z&&g(R,te,J,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(R,D,J,te),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function d(R,D,J,te){const G=te.wireframe===!0;let Z=n[D.id];Z===void 0&&(Z={},n[D.id]=Z);const H=R.isInstancedMesh===!0?R.id:0;let ie=Z[H];ie===void 0&&(ie={},Z[H]=ie);let j=ie[J.id];j===void 0&&(j={},ie[J.id]=j);let ge=j[G];return ge===void 0&&(ge=h(l()),j[G]=ge),ge}function h(R){const D=[],J=[],te=[];for(let G=0;G<t;G++)D[G]=0,J[G]=0,te[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:J,attributeDivisors:te,object:R,attributes:{},index:null}}function p(R,D,J,te){const G=r.attributes,Z=D.attributes;let H=0;const ie=J.getAttributes();for(const j in ie)if(ie[j].location>=0){const xe=G[j];let we=Z[j];if(we===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(we=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(we=R.instanceColor)),xe===void 0||xe.attribute!==we||we&&xe.data!==we.data)return!0;H++}return r.attributesNum!==H||r.index!==te}function g(R,D,J,te){const G={},Z=D.attributes;let H=0;const ie=J.getAttributes();for(const j in ie)if(ie[j].location>=0){let xe=Z[j];xe===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(xe=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(xe=R.instanceColor));const we={};we.attribute=xe,xe&&xe.data&&(we.data=xe.data),G[j]=we,H++}r.attributes=G,r.attributesNum=H,r.index=te}function _(){const R=r.newAttributes;for(let D=0,J=R.length;D<J;D++)R[D]=0}function f(R){m(R,0)}function m(R,D){const J=r.newAttributes,te=r.enabledAttributes,G=r.attributeDivisors;J[R]=1,te[R]===0&&(i.enableVertexAttribArray(R),te[R]=1),G[R]!==D&&(i.vertexAttribDivisor(R,D),G[R]=D)}function M(){const R=r.newAttributes,D=r.enabledAttributes;for(let J=0,te=D.length;J<te;J++)D[J]!==R[J]&&(i.disableVertexAttribArray(J),D[J]=0)}function w(R,D,J,te,G,Z,H){H===!0?i.vertexAttribIPointer(R,D,J,G,Z):i.vertexAttribPointer(R,D,J,te,G,Z)}function y(R,D,J,te){_();const G=te.attributes,Z=J.getAttributes(),H=D.defaultAttributeValues;for(const ie in Z){const j=Z[ie];if(j.location>=0){let ge=G[ie];if(ge===void 0&&(ie==="instanceMatrix"&&R.instanceMatrix&&(ge=R.instanceMatrix),ie==="instanceColor"&&R.instanceColor&&(ge=R.instanceColor)),ge!==void 0){const xe=ge.normalized,we=ge.itemSize,je=e.get(ge);if(je===void 0)continue;const ht=je.buffer,Ze=je.type,ee=je.bytesPerElement,ue=Ze===i.INT||Ze===i.UNSIGNED_INT||ge.gpuType===Bc;if(ge.isInterleavedBufferAttribute){const ae=ge.data,Fe=ae.stride,ze=ge.offset;if(ae.isInstancedInterleavedBuffer){for(let Ie=0;Ie<j.locationSize;Ie++)m(j.location+Ie,ae.meshPerAttribute);R.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ie=0;Ie<j.locationSize;Ie++)f(j.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let Ie=0;Ie<j.locationSize;Ie++)w(j.location+Ie,we/j.locationSize,Ze,xe,Fe*ee,(ze+we/j.locationSize*Ie)*ee,ue)}else{if(ge.isInstancedBufferAttribute){for(let ae=0;ae<j.locationSize;ae++)m(j.location+ae,ge.meshPerAttribute);R.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ae=0;ae<j.locationSize;ae++)f(j.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let ae=0;ae<j.locationSize;ae++)w(j.location+ae,we/j.locationSize,Ze,xe,we*ee,we/j.locationSize*ae*ee,ue)}}else if(H!==void 0){const xe=H[ie];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(j.location,xe);break;case 3:i.vertexAttrib3fv(j.location,xe);break;case 4:i.vertexAttrib4fv(j.location,xe);break;default:i.vertexAttrib1fv(j.location,xe)}}}}M()}function A(){T();for(const R in n){const D=n[R];for(const J in D){const te=D[J];for(const G in te){const Z=te[G];for(const H in Z)u(Z[H].object),delete Z[H];delete te[G]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;const D=n[R.id];for(const J in D){const te=D[J];for(const G in te){const Z=te[G];for(const H in Z)u(Z[H].object),delete Z[H];delete te[G]}}delete n[R.id]}function P(R){for(const D in n){const J=n[D];for(const te in J){const G=J[te];if(G[R.id]===void 0)continue;const Z=G[R.id];for(const H in Z)u(Z[H].object),delete Z[H];delete G[R.id]}}}function v(R){for(const D in n){const J=n[D],te=R.isInstancedMesh===!0?R.id:0,G=J[te];if(G!==void 0){for(const Z in G){const H=G[Z];for(const ie in H)u(H[ie].object),delete H[ie];delete G[Z]}delete J[te],Object.keys(J).length===0&&delete n[D]}}}function T(){k(),a=!0,r!==s&&(r=s,c(r.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:k,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:v,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:f,disableUnusedAttributes:M}}function $_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Z_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==Bn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const v=P===di&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Rn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==On&&!v)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Oe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:y,maxSamples:A,samples:E}}function J_(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Vi,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){const g=d.clippingPlanes,_=d.clipIntersection,f=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!f)r?u(null):c();else{const M=r?0:n,w=M*4;let y=m.clippingState||null;l.value=y,y=u(g,h,w,p);for(let A=0;A!==w;++A)y[A]=t[A];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,g){const _=d!==null?d.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const m=p+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let w=0,y=p;w!==_;++w,y+=4)a.copy(d[w]).applyMatrix4(M,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}const Li=4,hh=[.125,.215,.35,.446,.526,.582],qi=20,Q_=256,cr=new Sf,dh=new Xe;let Zo=null,Jo=0,Qo=0,jo=!1;const j_=new B;class fh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=j_}=r;Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Zo,Jo,Qo),this._renderer.xr.enabled=jo,e.scissorTest=!1,Cs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:di,format:Bn,colorSpace:Na,depthBuffer:!1},s=ph(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(e,t,n);const{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ex(r)),this._blurMaterial=nx(r,e,t),this._ggxMaterial=tx(r,e,t)}return s}_compileMaterial(e){const t=new zt(new Sn,e);this._renderer.compile(t,cr)}_sceneToCubeUV(e,t,n,s,r){const l=new bn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(dh),d.toneMapping=Jn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new zt(new mi,new hi({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1})));const _=this._backgroundBox,f=_.material;let m=!1;const M=e.background;M?M.isColor&&(f.color.copy(M),e.background=null,m=!0):(f.color.copy(dh),m=!0);for(let w=0;w<6;w++){const y=w%3;y===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):y===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));const A=this._cubeSize;Cs(s,y*A,w>2?A:0,A,A),d.setRenderTarget(s),m&&d.render(_,l),d.render(e,l)}d.toneMapping=p,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===es||e.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;const o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Cs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,cr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){const s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;const l=a.uniforms,c=n/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,p=d*h,{_lodMax:g}=this,_=this._sizeLods[n],f=3*_*(n>g-Li?n-g+Li:0),m=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=g-t,Cs(r,f,m,3*_,2*_),s.setRenderTarget(r),s.render(o,cr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Cs(e,f,m,3*_,2*_),s.setRenderTarget(e),s.render(o,cr)}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&st("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[s];d.material=c;const h=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qi-1),_=r/g,f=isFinite(r)?1+Math.floor(u*_):qi;f>qi&&Oe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${qi}`);const m=[];let M=0;for(let P=0;P<qi;++P){const v=P/_,T=Math.exp(-v*v/2);m.push(T),P===0?M+=T:P<f&&(M+=2*T)}for(let P=0;P<m.length;P++)m[P]=m[P]/M;h.envMap.value=e.texture,h.samples.value=f,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:w}=this;h.dTheta.value=g,h.mipInt.value=w-n;const y=this._sizeLods[s],A=3*y*(s>w-Li?s-w+Li:0),E=4*(this._cubeSize-y);Cs(t,A,E,3*y,2*y),l.setRenderTarget(t),l.render(d,cr)}}function ex(i){const e=[],t=[],n=[];let s=i;const r=i-Li+1+hh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Li?l=hh[a-i+Li-1]:a===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,_=3,f=2,m=1,M=new Float32Array(_*g*p),w=new Float32Array(f*g*p),y=new Float32Array(m*g*p);for(let E=0;E<p;E++){const P=E%3*2/3-1,v=E>2?0:-1,T=[P,v,0,P+2/3,v,0,P+2/3,v+1,0,P,v,0,P+2/3,v+1,0,P,v+1,0];M.set(T,_*g*E),w.set(h,f*g*E);const k=[E,E,E,E,E,E];y.set(k,m*g*E)}const A=new Sn;A.setAttribute("position",new Bt(M,_)),A.setAttribute("uv",new Bt(w,f)),A.setAttribute("faceIndex",new Bt(y,m)),n.push(new zt(A,null)),s>Li&&s--}return{lodMeshes:n,sizeLods:e,sigmas:t}}function ph(i,e,t){const n=new Qn(i,e,t);return n.texture.mapping=oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function tx(i,e,t){return new pn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Q_,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:lo(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function nx(i,e,t){const n=new Float32Array(qi),s=new B(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lo(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function mh(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lo(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function gh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lo(),fragmentShader:`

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
	`}class Tf extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new vf(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ci});r.uniforms.tEquirect.value=t;const a=new zt(s,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=sn),new lg(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}function ix(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){const p=h.mapping;if(p===yo||p===Mo)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const _=new Tf(g.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){const p=h.mapping,g=p===yo||p===Mo,_=p===es||p===Gs;if(g||_){let f=t.get(h);const m=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new fh(i)),f=g?n.fromEquirectangular(h,f):n.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{const M=h.image;return g&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new fh(i)),f=g?n.fromEquirectangular(h):n.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",u),f.texture):null}}}return h}function o(h,p){return p===yo?h.mapping=es:p===Mo&&(h.mapping=Gs),h}function l(h){let p=0;const g=6;for(let _=0;_<g;_++)h[_]!==void 0&&p++;return p===g}function c(h){const p=h.target;p.removeEventListener("dispose",c);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function sx(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Fs("WebGLRenderer: "+n+" extension not supported."),s}}}function rx(i,e,t,n){const s={},r=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];const p=r.get(h);p&&(e.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(d){const h=[],p=d.index,g=d.attributes.position;let _=0;if(g===void 0)return;if(p!==null){const M=p.array;_=p.version;for(let w=0,y=M.length;w<y;w+=3){const A=M[w+0],E=M[w+1],P=M[w+2];h.push(A,E,E,P,P,A)}}else{const M=g.array;_=g.version;for(let w=0,y=M.length/3-1;w<y;w+=3){const A=w+0,E=w+1,P=w+2;h.push(A,E,E,P,P,A)}}const f=new(g.count>=65535?df:hf)(h,1);f.version=_;const m=r.get(d);m&&e.remove(m),r.set(d,f)}function u(d){const h=r.get(d);if(h){const p=d.index;p!==null&&h.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function ax(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function c(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*a,p),t.update(h,n,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let _=0;for(let f=0;f<p;f++)_+=h[f];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ox(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lx(i,e,t){const n=new WeakMap,s=new Pt;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let k=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",k)};var p=k;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),f===!0&&(y=3);let A=o.attributes.position.count*y,E=1;A>e.maxTextureSize&&(E=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const P=new Float32Array(A*E*4*d),v=new of(P,A,E,d);v.type=On,v.needsUpdate=!0;const T=y*4;for(let R=0;R<d;R++){const D=m[R],J=M[R],te=w[R],G=A*E*4*R;for(let Z=0;Z<D.count;Z++){const H=Z*T;g===!0&&(s.fromBufferAttribute(D,Z),P[G+H+0]=s.x,P[G+H+1]=s.y,P[G+H+2]=s.z,P[G+H+3]=0),_===!0&&(s.fromBufferAttribute(J,Z),P[G+H+4]=s.x,P[G+H+5]=s.y,P[G+H+6]=s.z,P[G+H+7]=0),f===!0&&(s.fromBufferAttribute(te,Z),P[G+H+8]=s.x,P[G+H+9]=s.y,P[G+H+10]=s.z,P[G+H+11]=te.itemSize===4?s.w:1)}}h={count:d,texture:v,size:new $e(A,E)},n.set(o,h),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function cx(i,e,t,n,s){let r=new WeakMap;function a(c){const u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const ux={[Xd]:"LINEAR_TONE_MAPPING",[Kd]:"REINHARD_TONE_MAPPING",[qd]:"CINEON_TONE_MAPPING",[Yd]:"ACES_FILMIC_TONE_MAPPING",[Zd]:"AGX_TONE_MAPPING",[Jd]:"NEUTRAL_TONE_MAPPING",[$d]:"CUSTOM_TONE_MAPPING"};function hx(i,e,t,n,s,r){const a=new Qn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,depthTexture:s?new Vs(e,t):void 0}),o=new Qn(e,t,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new Sn;l.setAttribute("position",new Cn([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Cn([0,2,0,0,2,0],2));const c=new rg({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new zt(l,c),d=new Sf(-1,1,1,-1,0,1);let h=null,p=null,g=!1,_,f=null,m=[],M=!1;this.setSize=function(w,y){a.setSize(w,y),o.setSize(w,y);for(let A=0;A<m.length;A++){const E=m[A];E.setSize&&E.setSize(w,y)}},this.setEffects=function(w){m=w,M=m.length>0&&m[0].isRenderPass===!0;const y=a.width,A=a.height;for(let E=0;E<m.length;E++){const P=m[E];P.setSize&&P.setSize(y,A)}},this.begin=function(w,y){if(g||w.toneMapping===Jn&&m.length===0)return!1;if(f=y,y!==null){const A=y.width,E=y.height;(a.width!==A||a.height!==E)&&this.setSize(A,E)}return M===!1&&w.setRenderTarget(a),_=w.toneMapping,w.toneMapping=Jn,!0},this.hasRenderPass=function(){return M},this.end=function(w,y){w.toneMapping=_,g=!0;let A=a,E=o;for(let P=0;P<m.length;P++){const v=m[P];if(v.enabled!==!1&&(v.render(w,E,A,y),v.needsSwap!==!1)){const T=A;A=E,E=T}}if(h!==w.outputColorSpace||p!==w.toneMapping){h=w.outputColorSpace,p=w.toneMapping,c.defines={},et.getTransfer(h)===ct&&(c.defines.SRGB_TRANSFER="");const P=ux[p];P&&(c.defines[P]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(f),w.render(u,d),f=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),l.dispose(),c.dispose()}}const Af=new an,Mc=new Vs(1,1),Rf=new of,Cf=new Pm,Lf=new vf,_h=[],xh=[],vh=new Float32Array(16),bh=new Float32Array(9),yh=new Float32Array(4);function Qs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function co(i,e){let t=xh[e];t===void 0&&(t=new Int32Array(e),xh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function px(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function gx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;yh.set(n),i.uniformMatrix2fv(this.addr,!1,yh),Ht(t,n)}}function _x(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;bh.set(n),i.uniformMatrix3fv(this.addr,!1,bh),Ht(t,n)}}function xx(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;vh.set(n),i.uniformMatrix4fv(this.addr,!1,vh),Ht(t,n)}}function vx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function yx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function Mx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function Sx(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function Ex(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function Tx(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function Ax(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Mc.compareFunction=t.isReversedDepthBuffer()?qc:Kc,r=Mc):r=Af,t.setTexture2D(e||r,s)}function Rx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cf,s)}function Cx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Lf,s)}function Lx(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Rf,s)}function Px(i){switch(i){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return _x;case 35676:return xx;case 5124:case 35670:return vx;case 35667:case 35671:return bx;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return wx;case 36295:return Ex;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ax;case 35679:case 36299:case 36307:return Rx;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Lx}}function Ix(i,e){i.uniform1fv(this.addr,e)}function Dx(i,e){const t=Qs(e,this.size,2);i.uniform2fv(this.addr,t)}function Nx(i,e){const t=Qs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ux(i,e){const t=Qs(e,this.size,4);i.uniform4fv(this.addr,t)}function kx(i,e){const t=Qs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fx(i,e){const t=Qs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ox(i,e){const t=Qs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Bx(i,e){i.uniform1iv(this.addr,e)}function zx(i,e){i.uniform2iv(this.addr,e)}function Gx(i,e){i.uniform3iv(this.addr,e)}function Hx(i,e){i.uniform4iv(this.addr,e)}function Vx(i,e){i.uniform1uiv(this.addr,e)}function Wx(i,e){i.uniform2uiv(this.addr,e)}function Xx(i,e){i.uniform3uiv(this.addr,e)}function Kx(i,e){i.uniform4uiv(this.addr,e)}function qx(i,e,t){const n=this.cache,s=e.length,r=co(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mc:a=Af;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Yx(i,e,t){const n=this.cache,s=e.length,r=co(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Cf,r[a])}function $x(i,e,t){const n=this.cache,s=e.length,r=co(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Lf,r[a])}function Zx(i,e,t){const n=this.cache,s=e.length,r=co(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Rf,r[a])}function Jx(i){switch(i){case 5126:return Ix;case 35664:return Dx;case 35665:return Nx;case 35666:return Ux;case 35674:return kx;case 35675:return Fx;case 35676:return Ox;case 5124:case 35670:return Bx;case 35667:case 35671:return zx;case 35668:case 35672:return Gx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Wx;case 36295:return Xx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return $x;case 36289:case 36303:case 36311:case 36292:return Zx}}class Qx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Px(t.type)}}class jx{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jx(t.type)}}class ev{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const el=/(\w+)(\])?(\[|\.)?/g;function Mh(i,e){i.seq.push(e),i.map[e.id]=e}function tv(i,e,t){const n=i.name,s=n.length;for(el.lastIndex=0;;){const r=el.exec(n),a=el.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mh(t,c===void 0?new Qx(o,i,e):new jx(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new ev(o),Mh(t,d)),t=d}}}class Ca{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);tv(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Sh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const nv=37297;let iv=0;function sv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const wh=new He;function rv(i){et._getMatrix(wh,et.workingColorSpace,i);const e=`mat3( ${wh.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case Ua:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Eh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+sv(i.getShaderSource(e),o)}else return r}function av(i,e){const t=rv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const ov={[Xd]:"Linear",[Kd]:"Reinhard",[qd]:"Cineon",[Yd]:"ACESFilmic",[Zd]:"AgX",[Jd]:"Neutral",[$d]:"Custom"};function lv(i,e){const t=ov[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fa=new B;function cv(){et.getLuminanceCoefficients(fa);const i=fa.x.toFixed(4),e=fa.y.toFixed(4),t=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function hv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function br(i){return i!==""}function Th(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(fv,mv)}const pv=new Map;function mv(i,e){let t=Ke[e];if(t===void 0){const n=pv.get(e);if(n!==void 0)t=Ke[n],Oe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Sc(t)}const gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(i){return i.replace(gv,_v)}function _v(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ch(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const xv={[Sa]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function vv(i){return xv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const bv={[es]:"ENVMAP_TYPE_CUBE",[Gs]:"ENVMAP_TYPE_CUBE",[oo]:"ENVMAP_TYPE_CUBE_UV"};function yv(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":bv[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const Mv={[Gs]:"ENVMAP_MODE_REFRACTION"};function Sv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const wv={[Wd]:"ENVMAP_BLENDING_MULTIPLY",[cm]:"ENVMAP_BLENDING_MIX",[um]:"ENVMAP_BLENDING_ADD"};function Ev(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wv[i.combine]||"ENVMAP_BLENDING_NONE"}function Tv(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Av(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=vv(t),c=yv(t),u=Sv(t),d=Ev(t),h=Tv(t),p=uv(t),g=hv(r),_=s.createProgram();let f,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`)):(f=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),m=[Ch(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Jn?lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,av("linearToOutputTexel",t.outputColorSpace),cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),a=Sc(a),a=Th(a,t),a=Ah(a,t),o=Sc(o),o=Th(o,t),o=Ah(o,t),a=Rh(a),o=Rh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=M+f+a,y=M+m+o,A=Sh(s,s.VERTEX_SHADER,w),E=Sh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,A),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(R){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",J=s.getShaderInfoLog(A)||"",te=s.getShaderInfoLog(E)||"",G=D.trim(),Z=J.trim(),H=te.trim();let ie=!0,j=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{const ge=Eh(s,A,"vertex"),xe=Eh(s,E,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+ge+`
`+xe)}else G!==""?Oe("WebGLProgram: Program Info Log:",G):(Z===""||H==="")&&(j=!1);j&&(R.diagnostics={runnable:ie,programLog:G,vertexShader:{log:Z,prefix:f},fragmentShader:{log:H,prefix:m}})}s.deleteShader(A),s.deleteShader(E),v=new Ca(s,_),T=dv(s,_)}let v;this.getUniforms=function(){return v===void 0&&P(this),v};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(_,nv)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}let Rv=0;class Cv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Lv(e),t.set(e,n)),n}}class Lv{constructor(e){this.id=Rv++,this.code=e,this.usedTimes=0}}function Pv(i){return i===ts||i===Ia||i===Da}function Iv(i,e,t,n,s,r){const a=new lf,o=new Cv,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer;let h=n.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,T,k,R,D,J){const te=R.fog,G=D.geometry,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ie=e.get(v.envMap||Z,H),j=ie&&ie.mapping===oo?ie.image.height:null,ge=p[v.type];v.precision!==null&&(h=n.getMaxPrecision(v.precision),h!==v.precision&&Oe("WebGLProgram.getParameters:",v.precision,"not supported, using",h,"instead."));const xe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,we=xe!==void 0?xe.length:0;let je=0;G.morphAttributes.position!==void 0&&(je=1),G.morphAttributes.normal!==void 0&&(je=2),G.morphAttributes.color!==void 0&&(je=3);let ht,Ze,ee,ue;if(ge){const Ce=Yn[ge];ht=Ce.vertexShader,Ze=Ce.fragmentShader}else{ht=v.vertexShader,Ze=v.fragmentShader;const Ce=o.getVertexShaderStage(v),Rt=o.getFragmentShaderStage(v);o.update(v,Ce,Rt),ee=Ce.id,ue=Rt.id}const ae=i.getRenderTarget(),Fe=i.state.buffers.depth.getReversed(),ze=D.isInstancedMesh===!0,Ie=D.isBatchedMesh===!0,St=!!v.map,Ge=!!v.matcap,Je=!!ie,it=!!v.aoMap,Qe=!!v.lightMap,wt=!!v.bumpMap&&v.wireframe===!1,It=!!v.normalMap,Dt=!!v.displacementMap,Et=!!v.emissiveMap,xt=!!v.metalnessMap,Tt=!!v.roughnessMap,U=v.anisotropy>0,Vt=v.clearcoat>0,ot=v.dispersion>0,S=v.iridescence>0,x=v.sheen>0,z=v.transmission>0,V=U&&!!v.anisotropyMap,Q=Vt&&!!v.clearcoatMap,he=Vt&&!!v.clearcoatNormalMap,me=Vt&&!!v.clearcoatRoughnessMap,I=S&&!!v.iridescenceMap,q=S&&!!v.iridescenceThicknessMap,oe=x&&!!v.sheenColorMap,Se=x&&!!v.sheenRoughnessMap,ce=!!v.specularMap,fe=!!v.specularColorMap,De=!!v.specularIntensityMap,ke=z&&!!v.transmissionMap,Be=z&&!!v.thicknessMap,N=!!v.gradientMap,pe=!!v.alphaMap,ne=v.alphaTest>0,_e=!!v.alphaHash,Me=!!v.extensions;let re=Jn;v.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(re=i.toneMapping);const Pe={shaderID:ge,shaderType:v.type,shaderName:v.name,vertexShader:ht,fragmentShader:Ze,defines:v.defines,customVertexShaderID:ee,customFragmentShaderID:ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:h,batching:Ie,batchingColor:Ie&&D._colorsTexture!==null,instancing:ze,instancingColor:ze&&D.instanceColor!==null,instancingMorph:ze&&D.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:St,matcap:Ge,envMap:Je,envMapMode:Je&&ie.mapping,envMapCubeUVHeight:j,aoMap:it,lightMap:Qe,bumpMap:wt,normalMap:It,displacementMap:Dt,emissiveMap:Et,normalMapObjectSpace:It&&v.normalMapType===fm,normalMapTangentSpace:It&&v.normalMapType===Du,packedNormalMap:It&&v.normalMapType===Du&&Pv(v.normalMap.format),metalnessMap:xt,roughnessMap:Tt,anisotropy:U,anisotropyMap:V,clearcoat:Vt,clearcoatMap:Q,clearcoatNormalMap:he,clearcoatRoughnessMap:me,dispersion:ot,iridescence:S,iridescenceMap:I,iridescenceThicknessMap:q,sheen:x,sheenColorMap:oe,sheenRoughnessMap:Se,specularMap:ce,specularColorMap:fe,specularIntensityMap:De,transmission:z,transmissionMap:ke,thicknessMap:Be,gradientMap:N,opaque:v.transparent===!1&&v.blending===ks&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:ne,alphaHash:_e,combine:v.combine,mapUv:St&&g(v.map.channel),aoMapUv:it&&g(v.aoMap.channel),lightMapUv:Qe&&g(v.lightMap.channel),bumpMapUv:wt&&g(v.bumpMap.channel),normalMapUv:It&&g(v.normalMap.channel),displacementMapUv:Dt&&g(v.displacementMap.channel),emissiveMapUv:Et&&g(v.emissiveMap.channel),metalnessMapUv:xt&&g(v.metalnessMap.channel),roughnessMapUv:Tt&&g(v.roughnessMap.channel),anisotropyMapUv:V&&g(v.anisotropyMap.channel),clearcoatMapUv:Q&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&g(v.clearcoatRoughnessMap.channel),iridescenceMapUv:I&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:q&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:Se&&g(v.sheenRoughnessMap.channel),specularMapUv:ce&&g(v.specularMap.channel),specularColorMapUv:fe&&g(v.specularColorMap.channel),specularIntensityMapUv:De&&g(v.specularIntensityMap.channel),transmissionMapUv:ke&&g(v.transmissionMap.channel),thicknessMapUv:Be&&g(v.thicknessMap.channel),alphaMapUv:pe&&g(v.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(It||U),vertexNormals:!!G.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(St||pe),fog:!!te,useFog:v.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||G.attributes.normal===void 0&&It===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Fe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:je,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:J.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:St&&v.map.isVideoTexture===!0&&et.getTransfer(v.map.colorSpace)===ct,decodeVideoTextureEmissive:Et&&v.emissiveMap.isVideoTexture===!0&&et.getTransfer(v.emissiveMap.colorSpace)===ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Me&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&v.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function f(v){const T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(const k in v.defines)T.push(k),T.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(m(T,v),M(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function M(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function w(v){const T=p[v.type];let k;if(T){const R=Yn[T];k=ng.clone(R.uniforms)}else k=v.uniforms;return k}function y(v,T){let k=u.get(T);return k!==void 0?++k.usedTimes:(k=new Av(i,T,v,s),c.push(k),u.set(T,k)),k}function A(v){if(--v.usedTimes===0){const T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function P(){o.dispose()}return{getParameters:_,getProgramCacheKey:f,getUniforms:w,acquireProgram:y,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:P}}function Dv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Lh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ph(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,_,f,m){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:f,group:m},i[e]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=g,M.materialVariant=a(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=f,M.group=m),e++,M}function l(h,p,g,_,f,m){const M=o(h,p,g,_,f,m);g.transmission>0?n.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(h,p,g,_,f,m){const M=o(h,p,g,_,f,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,p,g){t.length>1&&t.sort(h||Nv),n.length>1&&n.sort(p||Lh),s.length>1&&s.sort(p||Lh),g&&(t.reverse(),n.reverse(),s.reverse())}function d(){for(let h=e,p=i.length;h<p;h++){const g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function Uv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Ph,i.set(n,[a])):s>=r.length?(a=new Ph,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function kv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Xe};break;case"SpotLight":t={position:new B,direction:new B,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function Fv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Ov=0;function Bv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zv(i){const e=new kv,t=Fv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);const s=new B,r=new Mt,a=new Mt;function o(c){let u=0,d=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,g=0,_=0,f=0,m=0,M=0,w=0,y=0,A=0,E=0,P=0;c.sort(Bv);for(let T=0,k=c.length;T<k;T++){const R=c[T],D=R.color,J=R.intensity,te=R.distance;let G=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===ts?G=R.shadow.map.texture:G=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=D.r*J,d+=D.g*J,h+=D.b*J;else if(R.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(R.sh.coefficients[Z],J);P++}else if(R.isDirectionalLight){const Z=e.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const H=R.shadow,ie=t.get(R);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,n.directionalShadow[p]=ie,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=R.shadow.matrix,M++}n.directional[p]=Z,p++}else if(R.isSpotLight){const Z=e.get(R);Z.position.setFromMatrixPosition(R.matrixWorld),Z.color.copy(D).multiplyScalar(J),Z.distance=te,Z.coneCos=Math.cos(R.angle),Z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Z.decay=R.decay,n.spot[_]=Z;const H=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,H.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[_]=H.matrix,R.castShadow){const ie=t.get(R);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,n.spotShadow[_]=ie,n.spotShadowMap[_]=G,y++}_++}else if(R.isRectAreaLight){const Z=e.get(R);Z.color.copy(D).multiplyScalar(J),Z.halfWidth.set(R.width*.5,0,0),Z.halfHeight.set(0,R.height*.5,0),n.rectArea[f]=Z,f++}else if(R.isPointLight){const Z=e.get(R);if(Z.color.copy(R.color).multiplyScalar(R.intensity),Z.distance=R.distance,Z.decay=R.decay,R.castShadow){const H=R.shadow,ie=t.get(R);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,ie.shadowCameraNear=H.camera.near,ie.shadowCameraFar=H.camera.far,n.pointShadow[g]=ie,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=R.shadow.matrix,w++}n.point[g]=Z,g++}else if(R.isHemisphereLight){const Z=e.get(R);Z.skyColor.copy(R.color).multiplyScalar(J),Z.groundColor.copy(R.groundColor).multiplyScalar(J),n.hemi[m]=Z,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const v=n.hash;(v.directionalLength!==p||v.pointLength!==g||v.spotLength!==_||v.rectAreaLength!==f||v.hemiLength!==m||v.numDirectionalShadows!==M||v.numPointShadows!==w||v.numSpotShadows!==y||v.numSpotMaps!==A||v.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=y+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=P,v.directionalLength=p,v.pointLength=g,v.spotLength=_,v.rectAreaLength=f,v.hemiLength=m,v.numDirectionalShadows=M,v.numPointShadows=w,v.numSpotShadows=y,v.numSpotMaps=A,v.numLightProbes=P,n.version=Ov++)}function l(c,u){let d=0,h=0,p=0,g=0,_=0;const f=u.matrixWorldInverse;for(let m=0,M=c.length;m<M;m++){const w=c[m];if(w.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),d++}else if(w.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(f),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(f),p++}else if(w.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(f),a.identity(),r.copy(w.matrixWorld),r.premultiply(f),a.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const y=n.point[h];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(f),h++}else if(w.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:n}}function Ih(i){const e=new zv(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){t.push(h)}function o(h){n.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Gv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ih(i),e.set(s,[o])):r>=a.length?(o=new Ih(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vv=`uniform sampler2D shadow_pass;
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
}`,Wv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Xv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Dh=new Mt,ur=new B,tl=new B;function Kv(i,e,t){let n=new _f;const s=new $e,r=new $e,a=new Pt,o=new ag,l=new og,c={},u=t.maxTextureSize,d={[Di]:fn,[fn]:Di,[An]:An},h=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Hv,fragmentShader:Vv}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const g=new Sn;g.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new zt(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let m=this.type;this.render=function(E,P,v){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Wp&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Sa);const T=i.getRenderTarget(),k=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ci),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const J=m!==this.type;J&&P.traverse(function(te){te.material&&(Array.isArray(te.material)?te.material.forEach(G=>G.needsUpdate=!0):te.material.needsUpdate=!0)});for(let te=0,G=E.length;te<G;te++){const Z=E[te],H=Z.shadow;if(H===void 0){Oe("WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const ie=H.getFrameExtents();s.multiply(ie),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,H.mapSize.y=r.y));const j=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=j,H.map===null||J===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===xr){if(Z.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Qn(s.x,s.y,{format:ts,type:di,minFilter:sn,magFilter:sn,generateMipmaps:!1}),H.map.texture.name=Z.name+".shadowMap",H.map.depthTexture=new Vs(s.x,s.y,On),H.map.depthTexture.name=Z.name+".shadowMapDepth",H.map.depthTexture.format=fi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ut,H.map.depthTexture.magFilter=ut}else Z.isPointLight?(H.map=new Tf(s.x),H.map.depthTexture=new jm(s.x,ei)):(H.map=new Qn(s.x,s.y),H.map.depthTexture=new Vs(s.x,s.y,ei)),H.map.depthTexture.name=Z.name+".shadowMap",H.map.depthTexture.format=fi,this.type===Sa?(H.map.depthTexture.compareFunction=j?qc:Kc,H.map.depthTexture.minFilter=sn,H.map.depthTexture.magFilter=sn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=ut,H.map.depthTexture.magFilter=ut);H.camera.updateProjectionMatrix()}const ge=H.map.isWebGLCubeRenderTarget?6:1;for(let xe=0;xe<ge;xe++){if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,xe),i.clear();else{xe===0&&(i.setRenderTarget(H.map),i.clear());const we=H.getViewport(xe);a.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),D.viewport(a)}if(Z.isPointLight){const we=H.camera,je=H.matrix,ht=Z.distance||we.far;ht!==we.far&&(we.far=ht,we.updateProjectionMatrix()),ur.setFromMatrixPosition(Z.matrixWorld),we.position.copy(ur),tl.copy(we.position),tl.add(Wv[xe]),we.up.copy(Xv[xe]),we.lookAt(tl),we.updateMatrixWorld(),je.makeTranslation(-ur.x,-ur.y,-ur.z),Dh.multiplyMatrices(we.projectionMatrix,we.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Dh,we.coordinateSystem,we.reversedDepth)}else H.updateMatrices(Z);n=H.getFrustum(),y(P,v,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===xr&&M(H,v),H.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(T,k,R)};function M(E,P){const v=e.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Qn(s.x,s.y,{format:ts,type:di})),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(P,null,v,h,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(P,null,v,p,_,null)}function w(E,P,v,T){let k=null;const R=v.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)k=R;else if(k=v.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const D=k.uuid,J=P.uuid;let te=c[D];te===void 0&&(te={},c[D]=te);let G=te[J];G===void 0&&(G=k.clone(),te[J]=G,P.addEventListener("dispose",A)),k=G}if(k.visible=P.visible,k.wireframe=P.wireframe,T===xr?k.side=P.shadowSide!==null?P.shadowSide:P.side:k.side=P.shadowSide!==null?P.shadowSide:d[P.side],k.alphaMap=P.alphaMap,k.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,k.map=P.map,k.clipShadows=P.clipShadows,k.clippingPlanes=P.clippingPlanes,k.clipIntersection=P.clipIntersection,k.displacementMap=P.displacementMap,k.displacementScale=P.displacementScale,k.displacementBias=P.displacementBias,k.wireframeLinewidth=P.wireframeLinewidth,k.linewidth=P.linewidth,v.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const D=i.properties.get(k);D.light=v}return k}function y(E,P,v,T,k){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&k===xr)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,E.matrixWorld);const J=e.update(E),te=E.material;if(Array.isArray(te)){const G=J.groups;for(let Z=0,H=G.length;Z<H;Z++){const ie=G[Z],j=te[ie.materialIndex];if(j&&j.visible){const ge=w(E,j,T,k);E.onBeforeShadow(i,E,P,v,J,ge,ie),i.renderBufferDirect(v,null,J,ge,E,ie),E.onAfterShadow(i,E,P,v,J,ge,ie)}}}else if(te.visible){const G=w(E,te,T,k);E.onBeforeShadow(i,E,P,v,J,G,null),i.renderBufferDirect(v,null,J,G,E,null),E.onAfterShadow(i,E,P,v,J,G,null)}}const D=E.children;for(let J=0,te=D.length;J<te;J++)y(D[J],P,v,T,k)}function A(E){E.target.removeEventListener("dispose",A);for(const v in c){const T=c[v],k=E.target.uuid;k in T&&(T[k].dispose(),delete T[k])}}}function qv(i,e){function t(){let N=!1;const pe=new Pt;let ne=null;const _e=new Pt(0,0,0,0);return{setMask:function(Me){ne!==Me&&!N&&(i.colorMask(Me,Me,Me,Me),ne=Me)},setLocked:function(Me){N=Me},setClear:function(Me,re,Pe,Ce,Rt){Rt===!0&&(Me*=Ce,re*=Ce,Pe*=Ce),pe.set(Me,re,Pe,Ce),_e.equals(pe)===!1&&(i.clearColor(Me,re,Pe,Ce),_e.copy(pe))},reset:function(){N=!1,ne=null,_e.set(-1,0,0,0)}}}function n(){let N=!1,pe=!1,ne=null,_e=null,Me=null;return{setReversed:function(re){if(pe!==re){const Pe=e.get("EXT_clip_control");re?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),pe=re;const Ce=Me;Me=null,this.setClear(Ce)}},getReversed:function(){return pe},setTest:function(re){re?ae(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(re){ne!==re&&!N&&(i.depthMask(re),ne=re)},setFunc:function(re){if(pe&&(re=wm[re]),_e!==re){switch(re){case kl:i.depthFunc(i.NEVER);break;case Fl:i.depthFunc(i.ALWAYS);break;case Ol:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case Bl:i.depthFunc(i.EQUAL);break;case zl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Hl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=re}},setLocked:function(re){N=re},setClear:function(re){Me!==re&&(Me=re,pe&&(re=1-re),i.clearDepth(re))},reset:function(){N=!1,ne=null,_e=null,Me=null,pe=!1}}}function s(){let N=!1,pe=null,ne=null,_e=null,Me=null,re=null,Pe=null,Ce=null,Rt=null;return{setTest:function(vt){N||(vt?ae(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(vt){pe!==vt&&!N&&(i.stencilMask(vt),pe=vt)},setFunc:function(vt,zn,Gn){(ne!==vt||_e!==zn||Me!==Gn)&&(i.stencilFunc(vt,zn,Gn),ne=vt,_e=zn,Me=Gn)},setOp:function(vt,zn,Gn){(re!==vt||Pe!==zn||Ce!==Gn)&&(i.stencilOp(vt,zn,Gn),re=vt,Pe=zn,Ce=Gn)},setLocked:function(vt){N=vt},setClear:function(vt){Rt!==vt&&(i.clearStencil(vt),Rt=vt)},reset:function(){N=!1,pe=null,ne=null,_e=null,Me=null,re=null,Pe=null,Ce=null,Rt=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},d={},h={},p=new WeakMap,g=[],_=null,f=!1,m=null,M=null,w=null,y=null,A=null,E=null,P=null,v=new Xe(0,0,0),T=0,k=!1,R=null,D=null,J=null,te=null,G=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,ie=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(j)[1]),H=ie>=1):j.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),H=ie>=2);let ge=null,xe={};const we=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),ht=new Pt().fromArray(we),Ze=new Pt().fromArray(je);function ee(N,pe,ne,_e){const Me=new Uint8Array(4),re=i.createTexture();i.bindTexture(N,re),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ne;Pe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(pe+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return re}const ue={};ue[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(i.DEPTH_TEST),a.setFunc(zs),wt(!1),It(Cu),ae(i.CULL_FACE),it(ci);function ae(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Fe(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function ze(N,pe){return h[N]!==pe?(i.bindFramebuffer(N,pe),h[N]=pe,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pe),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pe),!0):!1}function Ie(N,pe){let ne=g,_e=!1;if(N){ne=p.get(pe),ne===void 0&&(ne=[],p.set(pe,ne));const Me=N.textures;if(ne.length!==Me.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Pe=Me.length;re<Pe;re++)ne[re]=i.COLOR_ATTACHMENT0+re;ne.length=Me.length,_e=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ne)}function St(N){return _!==N?(i.useProgram(N),_=N,!0):!1}const Ge={[Ki]:i.FUNC_ADD,[Kp]:i.FUNC_SUBTRACT,[qp]:i.FUNC_REVERSE_SUBTRACT};Ge[Yp]=i.MIN,Ge[$p]=i.MAX;const Je={[Zp]:i.ZERO,[Jp]:i.ONE,[Qp]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[sm]:i.SRC_ALPHA_SATURATE,[nm]:i.DST_COLOR,[em]:i.DST_ALPHA,[jp]:i.ONE_MINUS_SRC_COLOR,[Ul]:i.ONE_MINUS_SRC_ALPHA,[im]:i.ONE_MINUS_DST_COLOR,[tm]:i.ONE_MINUS_DST_ALPHA,[rm]:i.CONSTANT_COLOR,[am]:i.ONE_MINUS_CONSTANT_COLOR,[om]:i.CONSTANT_ALPHA,[lm]:i.ONE_MINUS_CONSTANT_ALPHA};function it(N,pe,ne,_e,Me,re,Pe,Ce,Rt,vt){if(N===ci){f===!0&&(Fe(i.BLEND),f=!1);return}if(f===!1&&(ae(i.BLEND),f=!0),N!==Xp){if(N!==m||vt!==k){if((M!==Ki||A!==Ki)&&(i.blendEquation(i.FUNC_ADD),M=Ki,A=Ki),vt)switch(N){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lu:i.blendFunc(i.ONE,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",N);break}else switch(N){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pu:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Iu:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",N);break}w=null,y=null,E=null,P=null,v.set(0,0,0),T=0,m=N,k=vt}return}Me=Me||pe,re=re||ne,Pe=Pe||_e,(pe!==M||Me!==A)&&(i.blendEquationSeparate(Ge[pe],Ge[Me]),M=pe,A=Me),(ne!==w||_e!==y||re!==E||Pe!==P)&&(i.blendFuncSeparate(Je[ne],Je[_e],Je[re],Je[Pe]),w=ne,y=_e,E=re,P=Pe),(Ce.equals(v)===!1||Rt!==T)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Rt),v.copy(Ce),T=Rt),m=N,k=!1}function Qe(N,pe){N.side===An?Fe(i.CULL_FACE):ae(i.CULL_FACE);let ne=N.side===fn;pe&&(ne=!ne),wt(ne),N.blending===ks&&N.transparent===!1?it(ci):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const _e=N.stencilWrite;o.setTest(_e),_e&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Et(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function It(N){N!==Hp?(ae(i.CULL_FACE),N!==D&&(N===Cu?i.cullFace(i.BACK):N===Vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),D=N}function Dt(N){N!==J&&(H&&i.lineWidth(N),J=N)}function Et(N,pe,ne){N?(ae(i.POLYGON_OFFSET_FILL),(te!==pe||G!==ne)&&(te=pe,G=ne,a.getReversed()&&(pe=-pe),i.polygonOffset(pe,ne))):Fe(i.POLYGON_OFFSET_FILL)}function xt(N){N?ae(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function Tt(N){N===void 0&&(N=i.TEXTURE0+Z-1),ge!==N&&(i.activeTexture(N),ge=N)}function U(N,pe,ne){ne===void 0&&(ge===null?ne=i.TEXTURE0+Z-1:ne=ge);let _e=xe[ne];_e===void 0&&(_e={type:void 0,texture:void 0},xe[ne]=_e),(_e.type!==N||_e.texture!==pe)&&(ge!==ne&&(i.activeTexture(ne),ge=ne),i.bindTexture(N,pe||ue[N]),_e.type=N,_e.texture=pe)}function Vt(){const N=xe[ge];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ot(){try{i.compressedTexImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function S(){try{i.compressedTexImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function x(){try{i.texSubImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function z(){try{i.texSubImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function V(){try{i.compressedTexSubImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function he(){try{i.texStorage2D(...arguments)}catch(N){st("WebGLState:",N)}}function me(){try{i.texStorage3D(...arguments)}catch(N){st("WebGLState:",N)}}function I(){try{i.texImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function q(){try{i.texImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function oe(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function Se(N,pe){d[N]!==pe&&(i.pixelStorei(N,pe),d[N]=pe)}function ce(N){ht.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ht.copy(N))}function fe(N){Ze.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ze.copy(N))}function De(N,pe){let ne=c.get(pe);ne===void 0&&(ne=new WeakMap,c.set(pe,ne));let _e=ne.get(N);_e===void 0&&(_e=i.getUniformBlockIndex(pe,N.name),ne.set(N,_e))}function ke(N,pe){const _e=c.get(pe).get(N);l.get(pe)!==_e&&(i.uniformBlockBinding(pe,_e,N.__bindingPointIndex),l.set(pe,_e))}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},ge=null,xe={},h={},p=new WeakMap,g=[],_=null,f=!1,m=null,M=null,w=null,y=null,A=null,E=null,P=null,v=new Xe(0,0,0),T=0,k=!1,R=null,D=null,J=null,te=null,G=null,ht.set(0,0,i.canvas.width,i.canvas.height),Ze.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ae,disable:Fe,bindFramebuffer:ze,drawBuffers:Ie,useProgram:St,setBlending:it,setMaterial:Qe,setFlipSided:wt,setCullFace:It,setLineWidth:Dt,setPolygonOffset:Et,setScissorTest:xt,activeTexture:Tt,bindTexture:U,unbindTexture:Vt,compressedTexImage2D:ot,compressedTexImage3D:S,texImage2D:I,texImage3D:q,pixelStorei:Se,getParameter:oe,updateUBOMapping:De,uniformBlockBinding:ke,texStorage2D:he,texStorage3D:me,texSubImage2D:x,texSubImage3D:z,compressedTexSubImage2D:V,compressedTexSubImage3D:Q,scissor:ce,viewport:fe,reset:Be}}function Yv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,u=new WeakMap,d=new Set;let h;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(S,x){return g?new OffscreenCanvas(S,x):Fa("canvas")}function f(S,x,z){let V=1;const Q=ot(S);if((Q.width>z||Q.height>z)&&(V=z/Math.max(Q.width,Q.height)),V<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const he=Math.floor(V*Q.width),me=Math.floor(V*Q.height);h===void 0&&(h=_(he,me));const I=x?_(he,me):h;return I.width=he,I.height=me,I.getContext("2d").drawImage(S,0,0,he,me),Oe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+he+"x"+me+")."),I}else return"data"in S&&Oe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),S;return S}function m(S){return S.generateMipmaps}function M(S){i.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(S,x,z,V,Q,he=!1){if(S!==null){if(i[S]!==void 0)return i[S];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let me;V&&(me=e.get("EXT_texture_norm16"),me||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let I=x;if(x===i.RED&&(z===i.FLOAT&&(I=i.R32F),z===i.HALF_FLOAT&&(I=i.R16F),z===i.UNSIGNED_BYTE&&(I=i.R8),z===i.UNSIGNED_SHORT&&me&&(I=me.R16_EXT),z===i.SHORT&&me&&(I=me.R16_SNORM_EXT)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(I=i.R8UI),z===i.UNSIGNED_SHORT&&(I=i.R16UI),z===i.UNSIGNED_INT&&(I=i.R32UI),z===i.BYTE&&(I=i.R8I),z===i.SHORT&&(I=i.R16I),z===i.INT&&(I=i.R32I)),x===i.RG&&(z===i.FLOAT&&(I=i.RG32F),z===i.HALF_FLOAT&&(I=i.RG16F),z===i.UNSIGNED_BYTE&&(I=i.RG8),z===i.UNSIGNED_SHORT&&me&&(I=me.RG16_EXT),z===i.SHORT&&me&&(I=me.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(I=i.RG8UI),z===i.UNSIGNED_SHORT&&(I=i.RG16UI),z===i.UNSIGNED_INT&&(I=i.RG32UI),z===i.BYTE&&(I=i.RG8I),z===i.SHORT&&(I=i.RG16I),z===i.INT&&(I=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(I=i.RGB8UI),z===i.UNSIGNED_SHORT&&(I=i.RGB16UI),z===i.UNSIGNED_INT&&(I=i.RGB32UI),z===i.BYTE&&(I=i.RGB8I),z===i.SHORT&&(I=i.RGB16I),z===i.INT&&(I=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(I=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(I=i.RGBA16UI),z===i.UNSIGNED_INT&&(I=i.RGBA32UI),z===i.BYTE&&(I=i.RGBA8I),z===i.SHORT&&(I=i.RGBA16I),z===i.INT&&(I=i.RGBA32I)),x===i.RGB&&(z===i.UNSIGNED_SHORT&&me&&(I=me.RGB16_EXT),z===i.SHORT&&me&&(I=me.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(I=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(I=i.R11F_G11F_B10F)),x===i.RGBA){const q=he?Ua:et.getTransfer(Q);z===i.FLOAT&&(I=i.RGBA32F),z===i.HALF_FLOAT&&(I=i.RGBA16F),z===i.UNSIGNED_BYTE&&(I=q===ct?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&me&&(I=me.RGBA16_EXT),z===i.SHORT&&me&&(I=me.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(I=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(I=i.RGB5_A1)}return(I===i.R16F||I===i.R32F||I===i.RG16F||I===i.RG32F||I===i.RGBA16F||I===i.RGBA32F)&&e.get("EXT_color_buffer_float"),I}function A(S,x){let z;return S?x===null||x===ei||x===Tr?z=i.DEPTH24_STENCIL8:x===On?z=i.DEPTH32F_STENCIL8:x===Er&&(z=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ei||x===Tr?z=i.DEPTH_COMPONENT24:x===On?z=i.DEPTH_COMPONENT32F:x===Er&&(z=i.DEPTH_COMPONENT16),z}function E(S,x){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==ut&&S.minFilter!==sn?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function P(S){const x=S.target;x.removeEventListener("dispose",P),T(x),x.isVideoTexture&&u.delete(x),x.isHTMLTexture&&d.delete(x)}function v(S){const x=S.target;x.removeEventListener("dispose",v),R(x)}function T(S){const x=n.get(S);if(x.__webglInit===void 0)return;const z=S.source,V=p.get(z);if(V){const Q=V[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(S),Object.keys(V).length===0&&p.delete(z)}n.remove(S)}function k(S){const x=n.get(S);i.deleteTexture(x.__webglTexture);const z=S.source,V=p.get(z);delete V[x.__cacheKey],a.memory.textures--}function R(S){const x=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(x.__webglFramebuffer[V]))for(let Q=0;Q<x.__webglFramebuffer[V].length;Q++)i.deleteFramebuffer(x.__webglFramebuffer[V][Q]);else i.deleteFramebuffer(x.__webglFramebuffer[V]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[V])}else{if(Array.isArray(x.__webglFramebuffer))for(let V=0;V<x.__webglFramebuffer.length;V++)i.deleteFramebuffer(x.__webglFramebuffer[V]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let V=0;V<x.__webglColorRenderbuffer.length;V++)x.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[V]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=S.textures;for(let V=0,Q=z.length;V<Q;V++){const he=n.get(z[V]);he.__webglTexture&&(i.deleteTexture(he.__webglTexture),a.memory.textures--),n.remove(z[V])}n.remove(S)}let D=0;function J(){D=0}function te(){return D}function G(S){D=S}function Z(){const S=D;return S>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),D+=1,S}function H(S){const x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function ie(S,x){const z=n.get(S);if(S.isVideoTexture&&U(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&z.__version!==S.version){const V=S.image;if(V===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(z,S,x);return}}else S.isExternalTexture&&(z.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function j(S,x){const z=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&z.__version!==S.version){Fe(z,S,x);return}else S.isExternalTexture&&(z.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function ge(S,x){const z=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&z.__version!==S.version){Fe(z,S,x);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function xe(S,x){const z=n.get(S);if(S.isCubeDepthTexture!==!0&&S.version>0&&z.__version!==S.version){ze(z,S,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}const we={[wr]:i.REPEAT,[Fn]:i.CLAMP_TO_EDGE,[Vl]:i.MIRRORED_REPEAT},je={[ut]:i.NEAREST,[hm]:i.NEAREST_MIPMAP_NEAREST,[Fr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[So]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},ht={[pm]:i.NEVER,[vm]:i.ALWAYS,[mm]:i.LESS,[Kc]:i.LEQUAL,[gm]:i.EQUAL,[qc]:i.GEQUAL,[_m]:i.GREATER,[xm]:i.NOTEQUAL};function Ze(S,x){if(x.type===On&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===sn||x.magFilter===So||x.magFilter===Fr||x.magFilter===$i||x.minFilter===sn||x.minFilter===So||x.minFilter===Fr||x.minFilter===$i)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,we[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,we[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,we[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,je[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,je[x.minFilter]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,ht[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ut||x.minFilter!==Fr&&x.minFilter!==$i||x.type===On&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ee(S,x){let z=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",P));const V=x.source;let Q=p.get(V);Q===void 0&&(Q={},p.set(V,Q));const he=H(x);if(he!==S.__cacheKey){Q[he]===void 0&&(Q[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[he].usedTimes++;const me=Q[S.__cacheKey];me!==void 0&&(Q[S.__cacheKey].usedTimes--,me.usedTimes===0&&k(x)),S.__cacheKey=he,S.__webglTexture=Q[he].texture}return z}function ue(S,x,z){return Math.floor(Math.floor(S/z)/x)}function ae(S,x,z,V){const he=S.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,z,V,x.data);else{he.sort((Se,ce)=>Se.start-ce.start);let me=0;for(let Se=1;Se<he.length;Se++){const ce=he[me],fe=he[Se],De=ce.start+ce.count,ke=ue(fe.start,x.width,4),Be=ue(ce.start,x.width,4);fe.start<=De+1&&ke===Be&&ue(fe.start+fe.count-1,x.width,4)===ke?ce.count=Math.max(ce.count,fe.start+fe.count-ce.start):(++me,he[me]=fe)}he.length=me+1;const I=t.getParameter(i.UNPACK_ROW_LENGTH),q=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Se=0,ce=he.length;Se<ce;Se++){const fe=he[Se],De=Math.floor(fe.start/4),ke=Math.ceil(fe.count/4),Be=De%x.width,N=Math.floor(De/x.width),pe=ke,ne=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Be),t.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Be,N,pe,ne,z,V,x.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,I),t.pixelStorei(i.UNPACK_SKIP_PIXELS,q),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Fe(S,x,z){let V=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(V=i.TEXTURE_3D);const Q=ee(S,x),he=x.source;t.bindTexture(V,S.__webglTexture,i.TEXTURE0+z);const me=n.get(he);if(he.version!==me.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const ne=et.getPrimaries(et.workingColorSpace),_e=x.colorSpace===Ci?null:et.getPrimaries(x.colorSpace),Me=x.colorSpace===Ci||ne===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let q=f(x.image,!1,s.maxTextureSize);q=Vt(x,q);const oe=r.convert(x.format,x.colorSpace),Se=r.convert(x.type);let ce=y(x.internalFormat,oe,Se,x.normalized,x.colorSpace,x.isVideoTexture);Ze(V,x);let fe;const De=x.mipmaps,ke=x.isVideoTexture!==!0,Be=me.__version===void 0||Q===!0,N=he.dataReady,pe=E(x,q);if(x.isDepthTexture)ce=A(x.format===Zi,x.type),Be&&(ke?t.texStorage2D(i.TEXTURE_2D,1,ce,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,ce,q.width,q.height,0,oe,Se,null));else if(x.isDataTexture)if(De.length>0){ke&&Be&&t.texStorage2D(i.TEXTURE_2D,pe,ce,De[0].width,De[0].height);for(let ne=0,_e=De.length;ne<_e;ne++)fe=De[ne],ke?N&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,oe,Se,fe.data):t.texImage2D(i.TEXTURE_2D,ne,ce,fe.width,fe.height,0,oe,Se,fe.data);x.generateMipmaps=!1}else ke?(Be&&t.texStorage2D(i.TEXTURE_2D,pe,ce,q.width,q.height),N&&ae(x,q,oe,Se)):t.texImage2D(i.TEXTURE_2D,0,ce,q.width,q.height,0,oe,Se,q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ke&&Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ce,De[0].width,De[0].height,q.depth);for(let ne=0,_e=De.length;ne<_e;ne++)if(fe=De[ne],x.format!==Bn)if(oe!==null)if(ke){if(N)if(x.layerUpdates.size>0){const Me=uh(fe.width,fe.height,x.format,x.type);for(const re of x.layerUpdates){const Pe=fe.data.subarray(re*Me/fe.data.BYTES_PER_ELEMENT,(re+1)*Me/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,re,fe.width,fe.height,1,oe,Pe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,q.depth,oe,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,ce,fe.width,fe.height,q.depth,0,fe.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,fe.width,fe.height,q.depth,oe,Se,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,ce,fe.width,fe.height,q.depth,0,oe,Se,fe.data)}else{ke&&Be&&t.texStorage2D(i.TEXTURE_2D,pe,ce,De[0].width,De[0].height);for(let ne=0,_e=De.length;ne<_e;ne++)fe=De[ne],x.format!==Bn?oe!==null?ke?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,oe,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,ce,fe.width,fe.height,0,fe.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?N&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,fe.width,fe.height,oe,Se,fe.data):t.texImage2D(i.TEXTURE_2D,ne,ce,fe.width,fe.height,0,oe,Se,fe.data)}else if(x.isDataArrayTexture)if(ke){if(Be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,pe,ce,q.width,q.height,q.depth),N)if(x.layerUpdates.size>0){const ne=uh(q.width,q.height,x.format,x.type);for(const _e of x.layerUpdates){const Me=q.data.subarray(_e*ne/q.data.BYTES_PER_ELEMENT,(_e+1)*ne/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_e,q.width,q.height,1,oe,Se,Me)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,oe,Se,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,q.width,q.height,q.depth,0,oe,Se,q.data);else if(x.isData3DTexture)ke?(Be&&t.texStorage3D(i.TEXTURE_3D,pe,ce,q.width,q.height,q.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,oe,Se,q.data)):t.texImage3D(i.TEXTURE_3D,0,ce,q.width,q.height,q.depth,0,oe,Se,q.data);else if(x.isFramebufferTexture){if(Be)if(ke)t.texStorage2D(i.TEXTURE_2D,pe,ce,q.width,q.height);else{let ne=q.width,_e=q.height;for(let Me=0;Me<pe;Me++)t.texImage2D(i.TEXTURE_2D,Me,ce,ne,_e,0,oe,Se,null),ne>>=1,_e>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const ne=i.canvas;if(ne.hasAttribute("layoutsubtree")||ne.setAttribute("layoutsubtree","true"),q.parentNode!==ne){ne.appendChild(q),d.add(x),ne.onpaint=_e=>{const Me=_e.changedElements;for(const re of d)Me.includes(re.image)&&(re.needsUpdate=!0)},ne.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,q);else{const Me=i.RGBA,re=i.RGBA,Pe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,re,Pe,q)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(De.length>0){if(ke&&Be){const ne=ot(De[0]);t.texStorage2D(i.TEXTURE_2D,pe,ce,ne.width,ne.height)}for(let ne=0,_e=De.length;ne<_e;ne++)fe=De[ne],ke?N&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,oe,Se,fe):t.texImage2D(i.TEXTURE_2D,ne,ce,oe,Se,fe);x.generateMipmaps=!1}else if(ke){if(Be){const ne=ot(q);t.texStorage2D(i.TEXTURE_2D,pe,ce,ne.width,ne.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,Se,q)}else t.texImage2D(i.TEXTURE_2D,0,ce,oe,Se,q);m(x)&&M(V),me.__version=he.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function ze(S,x,z){if(x.image.length!==6)return;const V=ee(S,x),Q=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+z);const he=n.get(Q);if(Q.version!==he.__version||V===!0){t.activeTexture(i.TEXTURE0+z);const me=et.getPrimaries(et.workingColorSpace),I=x.colorSpace===Ci?null:et.getPrimaries(x.colorSpace),q=x.colorSpace===Ci||me===I?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const oe=x.isCompressedTexture||x.image[0].isCompressedTexture,Se=x.image[0]&&x.image[0].isDataTexture,ce=[];for(let re=0;re<6;re++)!oe&&!Se?ce[re]=f(x.image[re],!0,s.maxCubemapSize):ce[re]=Se?x.image[re].image:x.image[re],ce[re]=Vt(x,ce[re]);const fe=ce[0],De=r.convert(x.format,x.colorSpace),ke=r.convert(x.type),Be=y(x.internalFormat,De,ke,x.normalized,x.colorSpace),N=x.isVideoTexture!==!0,pe=he.__version===void 0||V===!0,ne=Q.dataReady;let _e=E(x,fe);Ze(i.TEXTURE_CUBE_MAP,x);let Me;if(oe){N&&pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Be,fe.width,fe.height);for(let re=0;re<6;re++){Me=ce[re].mipmaps;for(let Pe=0;Pe<Me.length;Pe++){const Ce=Me[Pe];x.format!==Bn?De!==null?N?ne&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,Ce.width,Ce.height,De,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,Be,Ce.width,Ce.height,0,Ce.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,0,0,Ce.width,Ce.height,De,ke,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe,Be,Ce.width,Ce.height,0,De,ke,Ce.data)}}}else{if(Me=x.mipmaps,N&&pe){Me.length>0&&_e++;const re=ot(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Be,re.width,re.height)}for(let re=0;re<6;re++)if(Se){N?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ce[re].width,ce[re].height,De,ke,ce[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Be,ce[re].width,ce[re].height,0,De,ke,ce[re].data);for(let Pe=0;Pe<Me.length;Pe++){const Rt=Me[Pe].image[re].image;N?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,Rt.width,Rt.height,De,ke,Rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,Be,Rt.width,Rt.height,0,De,ke,Rt.data)}}else{N?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,De,ke,ce[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Be,De,ke,ce[re]);for(let Pe=0;Pe<Me.length;Pe++){const Ce=Me[Pe];N?ne&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,0,0,De,ke,Ce.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Pe+1,Be,De,ke,Ce.image[re])}}}m(x)&&M(i.TEXTURE_CUBE_MAP),he.__version=Q.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Ie(S,x,z,V,Q,he){const me=r.convert(z.format,z.colorSpace),I=r.convert(z.type),q=y(z.internalFormat,me,I,z.normalized,z.colorSpace),oe=n.get(x),Se=n.get(z);if(Se.__renderTarget=x,!oe.__hasExternalTextures){const ce=Math.max(1,x.width>>he),fe=Math.max(1,x.height>>he);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,he,q,ce,fe,x.depth,0,me,I,null):t.texImage2D(Q,he,q,ce,fe,0,me,I,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),Tt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,Q,Se.__webglTexture,0,xt(x)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,Q,Se.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(S,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){const V=x.depthTexture,Q=V&&V.isDepthTexture?V.type:null,he=A(x.stencilBuffer,Q),me=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(x),he,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(x),he,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,he,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,S)}else{const V=x.textures;for(let Q=0;Q<V.length;Q++){const he=V[Q],me=r.convert(he.format,he.colorSpace),I=r.convert(he.type),q=y(he.internalFormat,me,I,he.normalized,he.colorSpace);Tt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(x),q,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(x),q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ge(S,x,z){const V=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(x.depthTexture);if(Q.__renderTarget=x,(!Q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),V){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,x.depthTexture.addEventListener("dispose",P)),Q.__webglTexture===void 0){Q.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,x.depthTexture);const oe=r.convert(x.depthTexture.format),Se=r.convert(x.depthTexture.type);let ce;x.depthTexture.format===fi?ce=i.DEPTH_COMPONENT24:x.depthTexture.format===Zi&&(ce=i.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,ce,x.width,x.height,0,oe,Se,null)}}else ie(x.depthTexture,0);const he=Q.__webglTexture,me=xt(x),I=V?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,q=x.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===fi)Tt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,I,he,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,q,I,he,0);else if(x.depthTexture.format===Zi)Tt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,I,he,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,q,I,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(S){const x=n.get(S),z=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){const V=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),V){const Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,V.removeEventListener("dispose",Q)};V.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=V}if(S.depthTexture&&!x.__autoAllocateDepthBuffer)if(z)for(let V=0;V<6;V++)Ge(x.__webglFramebuffer[V],S,V);else{const V=S.texture.mipmaps;V&&V.length>0?Ge(x.__webglFramebuffer[0],S,0):Ge(x.__webglFramebuffer,S,0)}else if(z){x.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[V]),x.__webglDepthbuffer[V]===void 0)x.__webglDepthbuffer[V]=i.createRenderbuffer(),St(x.__webglDepthbuffer[V],S,!1);else{const Q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,he)}}else{const V=S.texture.mipmaps;if(V&&V.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),St(x.__webglDepthbuffer,S,!1);else{const Q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,he)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(S,x,z){const V=n.get(S);x!==void 0&&Ie(V.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Je(S)}function Qe(S){const x=S.texture,z=n.get(S),V=n.get(x);S.addEventListener("dispose",v);const Q=S.textures,he=S.isWebGLCubeRenderTarget===!0,me=Q.length>1;if(me||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=x.version,a.memory.textures++),he){z.__webglFramebuffer=[];for(let I=0;I<6;I++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[I]=[];for(let q=0;q<x.mipmaps.length;q++)z.__webglFramebuffer[I][q]=i.createFramebuffer()}else z.__webglFramebuffer[I]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let I=0;I<x.mipmaps.length;I++)z.__webglFramebuffer[I]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(me)for(let I=0,q=Q.length;I<q;I++){const oe=n.get(Q[I]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&Tt(S)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let I=0;I<Q.length;I++){const q=Q[I];z.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[I]);const oe=r.convert(q.format,q.colorSpace),Se=r.convert(q.type),ce=y(q.internalFormat,oe,Se,q.normalized,q.colorSpace,S.isXRRenderTarget===!0),fe=xt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,ce,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,z.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),St(z.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,x);for(let I=0;I<6;I++)if(x.mipmaps&&x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)Ie(z.__webglFramebuffer[I][q],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,q);else Ie(z.__webglFramebuffer[I],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);m(x)&&M(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let I=0,q=Q.length;I<q;I++){const oe=Q[I],Se=n.get(oe);let ce=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ce=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Se.__webglTexture),Ze(ce,oe),Ie(z.__webglFramebuffer,S,oe,i.COLOR_ATTACHMENT0+I,ce,0),m(oe)&&M(ce)}t.unbindTexture()}else{let I=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(I=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,V.__webglTexture),Ze(I,x),x.mipmaps&&x.mipmaps.length>0)for(let q=0;q<x.mipmaps.length;q++)Ie(z.__webglFramebuffer[q],S,x,i.COLOR_ATTACHMENT0,I,q);else Ie(z.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,I,0);m(x)&&M(I),t.unbindTexture()}S.depthBuffer&&Je(S)}function wt(S){const x=S.textures;for(let z=0,V=x.length;z<V;z++){const Q=x[z];if(m(Q)){const he=w(S),me=n.get(Q).__webglTexture;t.bindTexture(he,me),M(he),t.unbindTexture()}}}const It=[],Dt=[];function Et(S){if(S.samples>0){if(Tt(S)===!1){const x=S.textures,z=S.width,V=S.height;let Q=i.COLOR_BUFFER_BIT;const he=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(S),I=x.length>1;if(I)for(let oe=0;oe<x.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);const q=S.texture.mipmaps;q&&q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let oe=0;oe<x.length;oe++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[oe]);const Se=n.get(x[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,z,V,0,0,z,V,Q,i.NEAREST),l===!0&&(It.length=0,Dt.length=0,It.push(i.COLOR_ATTACHMENT0+oe),S.depthBuffer&&S.resolveDepthBuffer===!1&&(It.push(he),Dt.push(he),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Dt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let oe=0;oe<x.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,me.__webglColorRenderbuffer[oe]);const Se=n.get(x[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,Se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){const x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function xt(S){return Math.min(s.maxSamples,S.samples)}function Tt(S){const x=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function U(S){const x=a.render.frame;u.get(S)!==x&&(u.set(S,x),S.update())}function Vt(S,x){const z=S.colorSpace,V=S.format,Q=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||z!==Na&&z!==Ci&&(et.getTransfer(z)===ct?(V!==Bn||Q!==Rn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",z)),x}function ot(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=J,this.getTextureUnits=te,this.setTextureUnits=G,this.setTexture2D=ie,this.setTexture2DArray=j,this.setTexture3D=ge,this.setTextureCube=xe,this.rebindTextures=it,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Tt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function $v(i,e){function t(n,s=Ci){let r;const a=et.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jd)return i.BYTE;if(n===ef)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Bc)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===di)return i.HALF_FLOAT;if(n===sf)return i.ALPHA;if(n===rf)return i.RGB;if(n===Bn)return i.RGBA;if(n===fi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===wa||n===Ea||n===Ta||n===Aa)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wl||n===Xl||n===Kl||n===ql)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yl||n===$l||n===Zl||n===Jl||n===Ql||n===Ia||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Yl||n===$l)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Jl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ia)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===uc||n===hc||n===dc||n===fc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===pc)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===xc||n===Da||n===vc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jv=`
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

}`;class Qv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new bf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pn({vertexShader:Zv,fragmentShader:Jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jv extends ss{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null;const _=typeof XRWebGLBinding<"u",f=new Qv,m={},M=t.getContextAttributes();let w=null,y=null;const A=[],E=[],P=new $e;let v=null;const T=new bn;T.viewport=new Pt;const k=new bn;k.viewport=new Pt;const R=[T,k],D=new cg;let J=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ue=A[ee];return ue===void 0&&(ue=new Lo,A[ee]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ee){let ue=A[ee];return ue===void 0&&(ue=new Lo,A[ee]=ue),ue.getGripSpace()},this.getHand=function(ee){let ue=A[ee];return ue===void 0&&(ue=new Lo,A[ee]=ue),ue.getHandSpace()};function G(ee){const ue=E.indexOf(ee.inputSource);if(ue===-1)return;const ae=A[ue];ae!==void 0&&(ae.update(ee.inputSource,ee.frame,c||a),ae.dispatchEvent({type:ee.type,data:ee.inputSource}))}function Z(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",H);for(let ee=0;ee<A.length;ee++){const ue=E[ee];ue!==null&&(E[ee]=null,A[ee].disconnect(ue))}J=null,te=null,f.reset();for(const ee in m)delete m[ee];e.setRenderTarget(w),p=null,h=null,d=null,s=null,y=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",H),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Fe=null,ze=null;M.depth&&(ze=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=M.stencil?Zi:fi,Fe=M.stencil?Tr:ei);const Ie={colorFormat:t.RGBA8,depthFormat:ze,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new Qn(h.textureWidth,h.textureHeight,{format:Bn,type:Rn,depthTexture:new Vs(h.textureWidth,h.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ae={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Qn(p.framebufferWidth,p.framebufferHeight,{format:Bn,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function H(ee){for(let ue=0;ue<ee.removed.length;ue++){const ae=ee.removed[ue],Fe=E.indexOf(ae);Fe>=0&&(E[Fe]=null,A[Fe].disconnect(ae))}for(let ue=0;ue<ee.added.length;ue++){const ae=ee.added[ue];let Fe=E.indexOf(ae);if(Fe===-1){for(let Ie=0;Ie<A.length;Ie++)if(Ie>=E.length){E.push(ae),Fe=Ie;break}else if(E[Ie]===null){E[Ie]=ae,Fe=Ie;break}if(Fe===-1)break}const ze=A[Fe];ze&&ze.connect(ae)}}const ie=new B,j=new B;function ge(ee,ue,ae){ie.setFromMatrixPosition(ue.matrixWorld),j.setFromMatrixPosition(ae.matrixWorld);const Fe=ie.distanceTo(j),ze=ue.projectionMatrix.elements,Ie=ae.projectionMatrix.elements,St=ze[14]/(ze[10]-1),Ge=ze[14]/(ze[10]+1),Je=(ze[9]+1)/ze[5],it=(ze[9]-1)/ze[5],Qe=(ze[8]-1)/ze[0],wt=(Ie[8]+1)/Ie[0],It=St*Qe,Dt=St*wt,Et=Fe/(-Qe+wt),xt=Et*-Qe;if(ue.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(xt),ee.translateZ(Et),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),ze[10]===-1)ee.projectionMatrix.copy(ue.projectionMatrix),ee.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const Tt=St+Et,U=Ge+Et,Vt=It-xt,ot=Dt+(Fe-xt),S=Je*Ge/U*Tt,x=it*Ge/U*Tt;ee.projectionMatrix.makePerspective(Vt,ot,S,x,Tt,U),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function xe(ee,ue){ue===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ue.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ue=ee.near,ae=ee.far;f.texture!==null&&(f.depthNear>0&&(ue=f.depthNear),f.depthFar>0&&(ae=f.depthFar)),D.near=k.near=T.near=ue,D.far=k.far=T.far=ae,(J!==D.near||te!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),J=D.near,te=D.far),D.layers.mask=ee.layers.mask|6,T.layers.mask=D.layers.mask&-5,k.layers.mask=D.layers.mask&-3;const Fe=ee.parent,ze=D.cameras;xe(D,Fe);for(let Ie=0;Ie<ze.length;Ie++)xe(ze[Ie],Fe);ze.length===2?ge(D,T,k):D.projectionMatrix.copy(T.projectionMatrix),we(ee,D,Fe)};function we(ee,ue,ae){ae===null?ee.matrix.copy(ue.matrixWorld):(ee.matrix.copy(ae.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ue.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ue.projectionMatrix),ee.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=yc*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(D)},this.getCameraTexture=function(ee){return m[ee]};let je=null;function ht(ee,ue){if(u=ue.getViewerPose(c||a),g=ue,u!==null){const ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Fe=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,Fe=!0);for(let Ge=0;Ge<ae.length;Ge++){const Je=ae[Ge];let it=null;if(p!==null)it=p.getViewport(Je);else{const wt=d.getViewSubImage(h,Je);it=wt.viewport,Ge===0&&(e.setRenderTargetTextures(y,wt.colorTexture,wt.depthStencilTexture),e.setRenderTarget(y))}let Qe=R[Ge];Qe===void 0&&(Qe=new bn,Qe.layers.enable(Ge),Qe.viewport=new Pt,R[Ge]=Qe),Qe.matrix.fromArray(Je.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(Je.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(it.x,it.y,it.width,it.height),Ge===0&&(D.matrix.copy(Qe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Fe===!0&&D.cameras.push(Qe)}const ze=s.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const Ge=d.getDepthInformation(ae[0]);Ge&&Ge.isValid&&Ge.texture&&f.init(Ge,s.renderState)}if(ze&&ze.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ge=0;Ge<ae.length;Ge++){const Je=ae[Ge].camera;if(Je){let it=m[Je];it||(it=new bf,m[Je]=it);const Qe=d.getCameraImage(Je);it.sourceTexture=Qe}}}}for(let ae=0;ae<A.length;ae++){const Fe=E[ae],ze=A[ae];Fe!==null&&ze!==void 0&&ze.update(Fe,ue,c||a)}je&&je(ee,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}const Ze=new wf;Ze.setAnimationLoop(ht),this.setAnimationLoop=function(ee){je=ee},this.dispose=function(){}}}const eb=new Mt,Pf=new He;Pf.set(-1,0,0,0,1,0,0,0,1);function tb(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,yf(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,M,w,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),d(f,m)):m.isMeshPhongMaterial?(r(f,m),u(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),h(f,m),m.isMeshPhysicalMaterial&&p(f,m,y)):m.isMeshMatcapMaterial?(r(f,m),g(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,M,w):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===fn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===fn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const M=e.get(m),w=M.envMap,y=M.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Pf),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,M,w){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=w*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function u(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function d(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function h(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,M){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){const M=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nb(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,A){const E=A.program;n.uniformBlockBinding(y,E)}function c(y,A){let E=s[y.id];E===void 0&&(f(y),E=u(y),s[y.id]=E,y.addEventListener("dispose",M));const P=A.program;n.updateUBOMapping(y,P);const v=e.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function u(y){const A=d();y.__bindingPointIndex=A;const E=i.createBuffer(),P=y.__size,v=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,P,v),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,E),E}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return st("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const A=s[y.id],E=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let v=0,T=E.length;v<T;v++){const k=E[v];if(Array.isArray(k))for(let R=0,D=k.length;R<D;R++)p(k[R],v,R,P);else p(k,v,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,A,E,P){if(_(y,A,E,P)===!0){const v=y.__offset,T=y.value;if(Array.isArray(T)){let k=0;for(let R=0;R<T.length;R++){const D=T[R],J=m(D);g(D,y.__data,k),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(k+=J.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(T,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function g(y,A,E){typeof y=="number"||typeof y=="boolean"?A[0]=y:y.isMatrix3?(A[0]=y.elements[0],A[1]=y.elements[1],A[2]=y.elements[2],A[3]=0,A[4]=y.elements[3],A[5]=y.elements[4],A[6]=y.elements[5],A[7]=0,A[8]=y.elements[6],A[9]=y.elements[7],A[10]=y.elements[8],A[11]=0):ArrayBuffer.isView(y)?A.set(new y.constructor(y.buffer,y.byteOffset,A.length)):y.toArray(A,E)}function _(y,A,E,P){const v=y.value,T=A+"_"+E;if(P[T]===void 0)return typeof v=="number"||typeof v=="boolean"?P[T]=v:ArrayBuffer.isView(v)?P[T]=v.slice():P[T]=v.clone(),!0;{const k=P[T];if(typeof v=="number"||typeof v=="boolean"){if(k!==v)return P[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(k.equals(v)===!1)return k.copy(v),!0}}return!1}function f(y){const A=y.uniforms;let E=0;const P=16;for(let T=0,k=A.length;T<k;T++){const R=Array.isArray(A[T])?A[T]:[A[T]];for(let D=0,J=R.length;D<J;D++){const te=R[D],G=Array.isArray(te.value)?te.value:[te.value];for(let Z=0,H=G.length;Z<H;Z++){const ie=G[Z],j=m(ie),ge=E%P,xe=ge%j.boundary,we=ge+xe;E+=xe,we!==0&&P-we<j.storage&&(E+=P-we),te.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=E,E+=j.storage}}}const v=E%P;return v>0&&(E+=P-v),y.__size=E,y.__cache={},this}function m(y){const A={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(A.boundary=4,A.storage=4):y.isVector2?(A.boundary=8,A.storage=8):y.isVector3||y.isColor?(A.boundary=16,A.storage=12):y.isVector4?(A.boundary=16,A.storage=16):y.isMatrix3?(A.boundary=48,A.storage=48):y.isMatrix4?(A.boundary=64,A.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(A.boundary=16,A.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),A}function M(y){const A=y.target;A.removeEventListener("dispose",M);const E=a.indexOf(A.__bindingPointIndex);a.splice(E,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function w(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:w}}const ib=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wn=null;function sb(){return Wn===null&&(Wn=new gf(ib,16,16,ts,di),Wn.name="DFG_LUT",Wn.minFilter=sn,Wn.magFilter=sn,Wn.wrapS=Fn,Wn.wrapT=Fn,Wn.generateMipmaps=!1,Wn.needsUpdate=!0),Wn}class rb{constructor(e={}){const{canvas:t=Mm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Rn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const _=p,f=new Set([Xc,Wc,Vc]),m=new Set([Rn,ei,Er,Tr,zc,Gc]),M=new Uint32Array(4),w=new Int32Array(4),y=new B;let A=null,E=null;const P=[],v=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let R=!1,D=null,J=null,te=null,G=null;this._outputColorSpace=Zt;let Z=0,H=0,ie=null,j=-1,ge=null;const xe=new Pt,we=new Pt;let je=null;const ht=new Xe(0);let Ze=0,ee=t.width,ue=t.height,ae=1,Fe=null,ze=null;const Ie=new Pt(0,0,ee,ue),St=new Pt(0,0,ee,ue);let Ge=!1;const Je=new _f;let it=!1,Qe=!1;const wt=new Mt,It=new B,Dt=new Pt,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let xt=!1;function Tt(){return ie===null?ae:1}let U=n;function Vt(b,F){return t.getContext(b,F)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Oc}`),t.addEventListener("webglcontextlost",Rt,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",zn,!1),U===null){const F="webgl2";if(U=Vt(F,b),U===null)throw Vt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(b){throw st("WebGLRenderer: "+b.message),b}let ot,S,x,z,V,Q,he,me,I,q,oe,Se,ce,fe,De,ke,Be,N,pe,ne,_e,Me,re;function Pe(){ot=new sx(U),ot.init(),_e=new $v(U,ot),S=new Z_(U,ot,e,_e),x=new qv(U,ot),S.reversedDepthBuffer&&h&&x.buffers.depth.setReversed(!0),J=U.createFramebuffer(),te=U.createFramebuffer(),G=U.createFramebuffer(),z=new ox(U),V=new Dv,Q=new Yv(U,ot,x,V,S,_e,z),he=new ix(k),me=new hg(U),Me=new Y_(U,me),I=new rx(U,me,z,Me),q=new cx(U,I,me,Me,z),N=new lx(U,S,Q),De=new J_(V),oe=new Iv(k,he,ot,S,Me,De),Se=new tb(k,V),ce=new Uv,fe=new Gv(ot),Be=new q_(k,he,x,q,g,l),ke=new Kv(k,q,S),re=new nb(U,z,S,x),pe=new $_(U,ot,z),ne=new ax(U,ot,z),z.programs=oe.programs,k.capabilities=S,k.extensions=ot,k.properties=V,k.renderLists=ce,k.shadowMap=ke,k.state=x,k.info=z}Pe(),_!==Rn&&(T=new hx(_,t.width,t.height,o,s,r));const Ce=new jv(k,U);this.xr=Ce,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const b=ot.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ot.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(b){b!==void 0&&(ae=b,this.setSize(ee,ue,!1))},this.getSize=function(b){return b.set(ee,ue)},this.setSize=function(b,F,Y=!0){if(Ce.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=b,ue=F,t.width=Math.floor(b*ae),t.height=Math.floor(F*ae),Y===!0&&(t.style.width=b+"px",t.style.height=F+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(ee*ae,ue*ae).floor()},this.setDrawingBufferSize=function(b,F,Y){ee=b,ue=F,ae=Y,t.width=Math.floor(b*Y),t.height=Math.floor(F*Y),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(_===Rn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(xe)},this.getViewport=function(b){return b.copy(Ie)},this.setViewport=function(b,F,Y,W){b.isVector4?Ie.set(b.x,b.y,b.z,b.w):Ie.set(b,F,Y,W),x.viewport(xe.copy(Ie).multiplyScalar(ae).round())},this.getScissor=function(b){return b.copy(St)},this.setScissor=function(b,F,Y,W){b.isVector4?St.set(b.x,b.y,b.z,b.w):St.set(b,F,Y,W),x.scissor(we.copy(St).multiplyScalar(ae).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(b){x.setScissorTest(Ge=b)},this.setOpaqueSort=function(b){Fe=b},this.setTransparentSort=function(b){ze=b},this.getClearColor=function(b){return b.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Y=!0){let W=0;if(b){let X=!1;if(ie!==null){const ye=ie.texture.format;X=f.has(ye)}if(X){const ye=ie.texture.type,Ae=m.has(ye),be=Be.getClearColor(),Le=Be.getClearAlpha(),Ne=be.r,Ve=be.g,qe=be.b;Ae?(M[0]=Ne,M[1]=Ve,M[2]=qe,M[3]=Le,U.clearBufferuiv(U.COLOR,0,M)):(w[0]=Ne,w[1]=Ve,w[2]=qe,w[3]=Le,U.clearBufferiv(U.COLOR,0,w))}else W|=U.COLOR_BUFFER_BIT}F&&(W|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&U.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),D=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Rt,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",zn,!1),Be.dispose(),ce.dispose(),fe.dispose(),V.dispose(),he.dispose(),q.dispose(),Me.dispose(),re.dispose(),oe.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",yu),Ce.removeEventListener("sessionend",Mu),ki.stop()};function Rt(b){b.preventDefault(),Oa("WebGLRenderer: Context Lost."),R=!0}function vt(){Oa("WebGLRenderer: Context Restored."),R=!1;const b=z.autoReset,F=ke.enabled,Y=ke.autoUpdate,W=ke.needsUpdate,X=ke.type;Pe(),z.autoReset=b,ke.enabled=F,ke.autoUpdate=Y,ke.needsUpdate=W,ke.type=X}function zn(b){st("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Gn(b){const F=b.target;F.removeEventListener("dispose",Gn),Dp(F)}function Dp(b){Np(b),V.remove(b)}function Np(b){const F=V.get(b).programs;F!==void 0&&(F.forEach(function(Y){oe.releaseProgram(Y)}),b.isShaderMaterial&&oe.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,Y,W,X,ye){F===null&&(F=Et);const Ae=X.isMesh&&X.matrixWorld.determinantAffine()<0,be=Fp(b,F,Y,W,X);x.setMaterial(W,Ae);let Le=Y.index,Ne=1;if(W.wireframe===!0){if(Le=I.getWireframeAttribute(Y),Le===void 0)return;Ne=2}const Ve=Y.drawRange,qe=Y.attributes.position;let Ue=Ve.start*Ne,dt=(Ve.start+Ve.count)*Ne;ye!==null&&(Ue=Math.max(Ue,ye.start*Ne),dt=Math.min(dt,(ye.start+ye.count)*Ne)),Le!==null?(Ue=Math.max(Ue,0),dt=Math.min(dt,Le.count)):qe!=null&&(Ue=Math.max(Ue,0),dt=Math.min(dt,qe.count));const Nt=dt-Ue;if(Nt<0||Nt===1/0)return;Me.setup(X,W,be,Y,Le);let Ct,mt=pe;if(Le!==null&&(Ct=me.get(Le),mt=ne,mt.setIndex(Ct)),X.isMesh)W.wireframe===!0?(x.setLineWidth(W.wireframeLinewidth*Tt()),mt.setMode(U.LINES)):mt.setMode(U.TRIANGLES);else if(X.isLine){let jt=W.linewidth;jt===void 0&&(jt=1),x.setLineWidth(jt*Tt()),X.isLineSegments?mt.setMode(U.LINES):X.isLineLoop?mt.setMode(U.LINE_LOOP):mt.setMode(U.LINE_STRIP)}else X.isPoints?mt.setMode(U.POINTS):X.isSprite&&mt.setMode(U.TRIANGLES);if(X.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const jt=X._multiDrawStarts,Te=X._multiDrawCounts,gn=X._multiDrawCount,rt=Le?me.get(Le).bytesPerElement:1,wn=V.get(W).currentProgram.getUniforms();for(let Hn=0;Hn<gn;Hn++)wn.setValue(U,"_gl_DrawID",Hn),mt.render(jt[Hn]/rt,Te[Hn])}else if(X.isInstancedMesh)mt.renderInstances(Ue,Nt,X.count);else if(Y.isInstancedBufferGeometry){const jt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Te=Math.min(Y.instanceCount,jt);mt.renderInstances(Ue,Nt,Te)}else mt.render(Ue,Nt)};function bu(b,F,Y){b.transparent===!0&&b.side===An&&b.forceSinglePass===!1?(b.side=fn,b.needsUpdate=!0,kr(b,F,Y),b.side=Di,b.needsUpdate=!0,kr(b,F,Y),b.side=An):kr(b,F,Y)}this.compile=function(b,F,Y=null){Y===null&&(Y=b),E=fe.get(Y),E.init(F),v.push(E),Y.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),b!==Y&&b.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights();const W=new Set;return b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ye=X.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){const be=ye[Ae];bu(be,Y,X),W.add(be)}else bu(ye,Y,X),W.add(ye)}),E=v.pop(),W},this.compileAsync=function(b,F,Y=null){const W=this.compile(b,F,Y);return new Promise(X=>{function ye(){if(W.forEach(function(Ae){V.get(Ae).currentProgram.isReady()&&W.delete(Ae)}),W.size===0){X(b);return}setTimeout(ye,10)}ot.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let vo=null;function Up(b){vo&&vo(b)}function yu(){ki.stop()}function Mu(){ki.start()}const ki=new wf;ki.setAnimationLoop(Up),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(b){vo=b,Ce.setAnimationLoop(b),b===null?ki.stop():ki.start()},Ce.addEventListener("sessionstart",yu),Ce.addEventListener("sessionend",Mu),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(b,F);const Y=Ce.enabled===!0&&Ce.isPresenting===!0,W=T!==null&&(ie===null||Y)&&T.begin(k,ie);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(F),F=Ce.getCamera()),b.isScene===!0&&b.onBeforeRender(k,b,F,ie),E=fe.get(b,v.length),E.init(F),E.state.textureUnits=Q.getTextureUnits(),v.push(E),wt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Je.setFromProjectionMatrix(wt,Zn,F.reversedDepth),Qe=this.localClippingEnabled,it=De.init(this.clippingPlanes,Qe),A=ce.get(b,P.length),A.init(),P.push(A),Ce.enabled===!0&&Ce.isPresenting===!0){const Ae=k.xr.getDepthSensingMesh();Ae!==null&&bo(Ae,F,-1/0,k.sortObjects)}bo(b,F,0,k.sortObjects),A.finish(),k.sortObjects===!0&&A.sort(Fe,ze,F.reversedDepth),xt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,xt&&Be.addToRenderList(A,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),it===!0&&De.beginShadows();const X=E.state.shadowsArray;if(ke.render(X,b,F),it===!0&&De.endShadows(),(W&&T.hasRenderPass())===!1){const Ae=A.opaque,be=A.transmissive;if(E.setupLights(),F.isArrayCamera){const Le=F.cameras;if(be.length>0)for(let Ne=0,Ve=Le.length;Ne<Ve;Ne++){const qe=Le[Ne];wu(Ae,be,b,qe)}xt&&Be.render(b);for(let Ne=0,Ve=Le.length;Ne<Ve;Ne++){const qe=Le[Ne];Su(A,b,qe,qe.viewport)}}else be.length>0&&wu(Ae,be,b,F),xt&&Be.render(b),Su(A,b,F)}ie!==null&&H===0&&(Q.updateMultisampleRenderTarget(ie),Q.updateRenderTargetMipmap(ie)),W&&T.end(k),b.isScene===!0&&b.onAfterRender(k,b,F),Me.resetDefaultState(),j=-1,ge=null,v.pop(),v.length>0?(E=v[v.length-1],Q.setTextureUnits(E.state.textureUnits),it===!0&&De.setGlobalState(k.clippingPlanes,E.state.camera)):E=null,P.pop(),P.length>0?A=P[P.length-1]:A=null,D!==null&&D.renderEnd()};function bo(b,F,Y,W){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLightProbeGrid)E.pushLightProbeGrid(b);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Je.intersectsSprite(b)){W&&Dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(wt);const Ae=q.update(b),be=b.material;be.visible&&A.push(b,Ae,be,Y,Dt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Je.intersectsObject(b))){const Ae=q.update(b),be=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Dt.copy(b.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Dt.copy(Ae.boundingSphere.center)),Dt.applyMatrix4(b.matrixWorld).applyMatrix4(wt)),Array.isArray(be)){const Le=Ae.groups;for(let Ne=0,Ve=Le.length;Ne<Ve;Ne++){const qe=Le[Ne],Ue=be[qe.materialIndex];Ue&&Ue.visible&&A.push(b,Ae,Ue,Y,Dt.z,qe)}}else be.visible&&A.push(b,Ae,be,Y,Dt.z,null)}}const ye=b.children;for(let Ae=0,be=ye.length;Ae<be;Ae++)bo(ye[Ae],F,Y,W)}function Su(b,F,Y,W){const{opaque:X,transmissive:ye,transparent:Ae}=b;E.setupLightsView(Y),it===!0&&De.setGlobalState(k.clippingPlanes,Y),W&&x.viewport(xe.copy(W)),X.length>0&&Ur(X,F,Y),ye.length>0&&Ur(ye,F,Y),Ae.length>0&&Ur(Ae,F,Y),x.buffers.depth.setTest(!0),x.buffers.depth.setMask(!0),x.buffers.color.setMask(!0),x.setPolygonOffset(!1)}function wu(b,F,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){const Ue=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new Qn(1,1,{generateMipmaps:!0,type:Ue?di:Rn,minFilter:$i,samples:Math.max(4,S.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace})}const ye=E.state.transmissionRenderTarget[W.id],Ae=W.viewport||xe;ye.setSize(Ae.z*k.transmissionResolutionScale,Ae.w*k.transmissionResolutionScale);const be=k.getRenderTarget(),Le=k.getActiveCubeFace(),Ne=k.getActiveMipmapLevel();k.setRenderTarget(ye),k.getClearColor(ht),Ze=k.getClearAlpha(),Ze<1&&k.setClearColor(16777215,.5),k.clear(),xt&&Be.render(Y);const Ve=k.toneMapping;k.toneMapping=Jn;const qe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),it===!0&&De.setGlobalState(k.clippingPlanes,W),Ur(b,Y,W),Q.updateMultisampleRenderTarget(ye),Q.updateRenderTargetMipmap(ye),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let dt=0,Nt=F.length;dt<Nt;dt++){const Ct=F[dt],{object:mt,geometry:jt,material:Te,group:gn}=Ct;if(Te.side===An&&mt.layers.test(W.layers)){const rt=Te.side;Te.side=fn,Te.needsUpdate=!0,Eu(mt,Y,W,jt,Te,gn),Te.side=rt,Te.needsUpdate=!0,Ue=!0}}Ue===!0&&(Q.updateMultisampleRenderTarget(ye),Q.updateRenderTargetMipmap(ye))}k.setRenderTarget(be,Le,Ne),k.setClearColor(ht,Ze),qe!==void 0&&(W.viewport=qe),k.toneMapping=Ve}function Ur(b,F,Y){const W=F.isScene===!0?F.overrideMaterial:null;for(let X=0,ye=b.length;X<ye;X++){const Ae=b[X],{object:be,geometry:Le,group:Ne}=Ae;let Ve=Ae.material;Ve.allowOverride===!0&&W!==null&&(Ve=W),be.layers.test(Y.layers)&&Eu(be,F,Y,Le,Ve,Ne)}}function Eu(b,F,Y,W,X,ye){b.onBeforeRender(k,F,Y,W,X,ye),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(k,F,Y,W,b,ye),X.transparent===!0&&X.side===An&&X.forceSinglePass===!1?(X.side=fn,X.needsUpdate=!0,k.renderBufferDirect(Y,F,W,X,b,ye),X.side=Di,X.needsUpdate=!0,k.renderBufferDirect(Y,F,W,X,b,ye),X.side=An):k.renderBufferDirect(Y,F,W,X,b,ye),b.onAfterRender(k,F,Y,W,X,ye)}function kr(b,F,Y){F.isScene!==!0&&(F=Et);const W=V.get(b),X=E.state.lights,ye=E.state.shadowsArray,Ae=X.state.version,be=oe.getParameters(b,X.state,ye,F,Y,E.state.lightProbeGridArray),Le=oe.getProgramCacheKey(be);let Ne=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,W.fog=F.fog;const Ve=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=he.get(b.envMap||W.environment,Ve),W.envMapRotation=W.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ne===void 0&&(b.addEventListener("dispose",Gn),Ne=new Map,W.programs=Ne);let qe=Ne.get(Le);if(qe!==void 0){if(W.currentProgram===qe&&W.lightsStateVersion===Ae)return Au(b,be),qe}else be.uniforms=oe.getUniforms(b),D!==null&&b.isNodeMaterial&&D.build(b,Y,be),b.onBeforeCompile(be,k),qe=oe.acquireProgram(be,Le),Ne.set(Le,qe),W.uniforms=be.uniforms;const Ue=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ue.clippingPlanes=De.uniform),Au(b,be),W.needsLights=Bp(b),W.lightsStateVersion=Ae,W.needsLights&&(Ue.ambientLightColor.value=X.state.ambient,Ue.lightProbe.value=X.state.probe,Ue.directionalLights.value=X.state.directional,Ue.directionalLightShadows.value=X.state.directionalShadow,Ue.spotLights.value=X.state.spot,Ue.spotLightShadows.value=X.state.spotShadow,Ue.rectAreaLights.value=X.state.rectArea,Ue.ltc_1.value=X.state.rectAreaLTC1,Ue.ltc_2.value=X.state.rectAreaLTC2,Ue.pointLights.value=X.state.point,Ue.pointLightShadows.value=X.state.pointShadow,Ue.hemisphereLights.value=X.state.hemi,Ue.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ue.spotLightMatrix.value=X.state.spotLightMatrix,Ue.spotLightMap.value=X.state.spotLightMap,Ue.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=E.state.lightProbeGridArray.length>0,W.currentProgram=qe,W.uniformsList=null,qe}function Tu(b){if(b.uniformsList===null){const F=b.currentProgram.getUniforms();b.uniformsList=Ca.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Au(b,F){const Y=V.get(b);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function kp(b,F){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;y.setFromMatrixPosition(F.matrixWorld);for(let Y=0,W=b.length;Y<W;Y++){const X=b[Y];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function Fp(b,F,Y,W,X){F.isScene!==!0&&(F=Et),Q.resetTextureUnits();const ye=F.fog,Ae=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?F.environment:null,be=ie===null?k.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:et.workingColorSpace,Le=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ne=he.get(W.envMap||Ae,Le),Ve=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qe=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ue=!!Y.morphAttributes.position,dt=!!Y.morphAttributes.normal,Nt=!!Y.morphAttributes.color;let Ct=Jn;W.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ct=k.toneMapping);const mt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,jt=mt!==void 0?mt.length:0,Te=V.get(W),gn=E.state.lights;if(it===!0&&(Qe===!0||b!==ge)){const bt=b===ge&&W.id===j;De.setState(W,b,bt)}let rt=!1;W.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==gn.state.version||Te.outputColorSpace!==be||X.isBatchedMesh&&Te.batching===!1||!X.isBatchedMesh&&Te.batching===!0||X.isBatchedMesh&&Te.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Te.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Te.instancing===!1||!X.isInstancedMesh&&Te.instancing===!0||X.isSkinnedMesh&&Te.skinning===!1||!X.isSkinnedMesh&&Te.skinning===!0||X.isInstancedMesh&&Te.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Te.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Te.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Te.instancingMorph===!1&&X.morphTexture!==null||Te.envMap!==Ne||W.fog===!0&&Te.fog!==ye||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==De.numPlanes||Te.numIntersection!==De.numIntersection)||Te.vertexAlphas!==Ve||Te.vertexTangents!==qe||Te.morphTargets!==Ue||Te.morphNormals!==dt||Te.morphColors!==Nt||Te.toneMapping!==Ct||Te.morphTargetsCount!==jt||!!Te.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(rt=!0):(rt=!0,Te.__version=W.version);let wn=Te.currentProgram;rt===!0&&(wn=kr(W,F,X),D&&W.isNodeMaterial&&D.onUpdateProgram(W,wn,Te));let Hn=!1,xi=!1,cs=!1;const gt=wn.getUniforms(),Ut=Te.uniforms;if(x.useProgram(wn.program)&&(Hn=!0,xi=!0,cs=!0),W.id!==j&&(j=W.id,xi=!0),Te.needsLights){const bt=kp(E.state.lightProbeGridArray,X);Te.lightProbeGrid!==bt&&(Te.lightProbeGrid=bt,xi=!0)}if(Hn||ge!==b){x.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),gt.setValue(U,"projectionMatrix",b.projectionMatrix),gt.setValue(U,"viewMatrix",b.matrixWorldInverse);const bi=gt.map.cameraPosition;bi!==void 0&&bi.setValue(U,It.setFromMatrixPosition(b.matrixWorld)),S.logarithmicDepthBuffer&&gt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&gt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),ge!==b&&(ge=b,xi=!0,cs=!0)}if(Te.needsLights&&(gn.state.directionalShadowMap.length>0&&gt.setValue(U,"directionalShadowMap",gn.state.directionalShadowMap,Q),gn.state.spotShadowMap.length>0&&gt.setValue(U,"spotShadowMap",gn.state.spotShadowMap,Q),gn.state.pointShadowMap.length>0&&gt.setValue(U,"pointShadowMap",gn.state.pointShadowMap,Q)),X.isSkinnedMesh){gt.setOptional(U,X,"bindMatrix"),gt.setOptional(U,X,"bindMatrixInverse");const bt=X.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),gt.setValue(U,"boneTexture",bt.boneTexture,Q))}X.isBatchedMesh&&(gt.setOptional(U,X,"batchingTexture"),gt.setValue(U,"batchingTexture",X._matricesTexture,Q),gt.setOptional(U,X,"batchingIdTexture"),gt.setValue(U,"batchingIdTexture",X._indirectTexture,Q),gt.setOptional(U,X,"batchingColorTexture"),X._colorsTexture!==null&&gt.setValue(U,"batchingColorTexture",X._colorsTexture,Q));const vi=Y.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&N.update(X,Y,wn),(xi||Te.receiveShadow!==X.receiveShadow)&&(Te.receiveShadow=X.receiveShadow,gt.setValue(U,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&F.environment!==null&&(Ut.envMapIntensity.value=F.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=sb()),xi){if(gt.setValue(U,"toneMappingExposure",k.toneMappingExposure),Te.needsLights&&Op(Ut,cs),ye&&W.fog===!0&&Se.refreshFogUniforms(Ut,ye),Se.refreshMaterialUniforms(Ut,W,ae,ue,E.state.transmissionRenderTarget[b.id]),Te.needsLights&&Te.lightProbeGrid){const bt=Te.lightProbeGrid;Ut.probesSH.value=bt.texture,Ut.probesMin.value.copy(bt.boundingBox.min),Ut.probesMax.value.copy(bt.boundingBox.max),Ut.probesResolution.value.copy(bt.resolution)}Ca.upload(U,Tu(Te),Ut,Q)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ca.upload(U,Tu(Te),Ut,Q),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&gt.setValue(U,"center",X.center),gt.setValue(U,"modelViewMatrix",X.modelViewMatrix),gt.setValue(U,"normalMatrix",X.normalMatrix),gt.setValue(U,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const bt=W.uniformsGroups;for(let bi=0,us=bt.length;bi<us;bi++){const Ru=bt[bi];re.update(Ru,wn),re.bind(Ru,wn)}}return wn}function Op(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Bp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(b,F,Y){const W=V.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),V.get(b.texture).__webglTexture=F,V.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){const Y=V.get(b);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,Y=0){ie=b,Z=F,H=Y;let W=null,X=!1,ye=!1;if(b){const be=V.get(b);if(be.__useDefaultFramebuffer!==void 0){x.bindFramebuffer(U.FRAMEBUFFER,be.__webglFramebuffer),xe.copy(b.viewport),we.copy(b.scissor),je=b.scissorTest,x.viewport(xe),x.scissor(we),x.setScissorTest(je),j=-1;return}else if(be.__webglFramebuffer===void 0)Q.setupRenderTarget(b);else if(be.__hasExternalTextures)Q.rebindTextures(b,V.get(b.texture).__webglTexture,V.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ve=b.depthTexture;if(be.__boundDepthTexture!==Ve){if(Ve!==null&&V.has(Ve)&&(b.width!==Ve.image.width||b.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(b)}}const Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ye=!0);const Ne=V.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ne[F])?W=Ne[F][Y]:W=Ne[F],X=!0):b.samples>0&&Q.useMultisampledRTT(b)===!1?W=V.get(b).__webglMultisampledFramebuffer:Array.isArray(Ne)?W=Ne[Y]:W=Ne,xe.copy(b.viewport),we.copy(b.scissor),je=b.scissorTest}else xe.copy(Ie).multiplyScalar(ae).floor(),we.copy(St).multiplyScalar(ae).floor(),je=Ge;if(Y!==0&&(W=J),x.bindFramebuffer(U.FRAMEBUFFER,W)&&x.drawBuffers(b,W),x.viewport(xe),x.scissor(we),x.setScissorTest(je),X){const be=V.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,Y)}else if(ye){const be=F;for(let Le=0;Le<b.textures.length;Le++){const Ne=V.get(b.textures[Le]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Le,Ne.__webglTexture,Y,be)}}else if(b!==null&&Y!==0){const be=V.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,be.__webglTexture,Y)}j=-1},this.readRenderTargetPixels=function(b,F,Y,W,X,ye,Ae,be=0){if(!(b&&b.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=V.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){x.bindFramebuffer(U.FRAMEBUFFER,Le);try{const Ne=b.textures[be],Ve=Ne.format,qe=Ne.type;if(b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+be),!S.textureFormatReadable(Ve)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!S.textureTypeReadable(qe)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-W&&Y>=0&&Y<=b.height-X&&U.readPixels(F,Y,W,X,_e.convert(Ve),_e.convert(qe),ye)}finally{const Ne=ie!==null?V.get(ie).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(b,F,Y,W,X,ye,Ae,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=V.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le)if(F>=0&&F<=b.width-W&&Y>=0&&Y<=b.height-X){x.bindFramebuffer(U.FRAMEBUFFER,Le);const Ne=b.textures[be],Ve=Ne.format,qe=Ne.type;if(b.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+be),!S.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!S.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ue=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ue),U.bufferData(U.PIXEL_PACK_BUFFER,ye.byteLength,U.STREAM_READ),U.readPixels(F,Y,W,X,_e.convert(Ve),_e.convert(qe),0);const dt=ie!==null?V.get(ie).__webglFramebuffer:null;x.bindFramebuffer(U.FRAMEBUFFER,dt);const Nt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Sm(U,Nt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ue),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ye),U.deleteBuffer(Ue),U.deleteSync(Nt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Y=0){const W=Math.pow(2,-Y),X=Math.floor(b.image.width*W),ye=Math.floor(b.image.height*W),Ae=F!==null?F.x:0,be=F!==null?F.y:0;Q.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,Ae,be,X,ye),x.unbindTexture()},this.copyTextureToTexture=function(b,F,Y=null,W=null,X=0,ye=0){let Ae,be,Le,Ne,Ve,qe,Ue,dt,Nt;const Ct=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(Y!==null)Ae=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,Ne=Y.min.x,Ve=Y.min.y,qe=Y.isBox3?Y.min.z:0;else{const Ut=Math.pow(2,-X);Ae=Math.floor(Ct.width*Ut),be=Math.floor(Ct.height*Ut),b.isDataArrayTexture?Le=Ct.depth:b.isData3DTexture?Le=Math.floor(Ct.depth*Ut):Le=1,Ne=0,Ve=0,qe=0}W!==null?(Ue=W.x,dt=W.y,Nt=W.z):(Ue=0,dt=0,Nt=0);const mt=_e.convert(F.format),jt=_e.convert(F.type);let Te;F.isData3DTexture?(Q.setTexture3D(F,0),Te=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Q.setTexture2DArray(F,0),Te=U.TEXTURE_2D_ARRAY):(Q.setTexture2D(F,0),Te=U.TEXTURE_2D),x.activeTexture(U.TEXTURE0),x.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),x.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),x.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);const gn=x.getParameter(U.UNPACK_ROW_LENGTH),rt=x.getParameter(U.UNPACK_IMAGE_HEIGHT),wn=x.getParameter(U.UNPACK_SKIP_PIXELS),Hn=x.getParameter(U.UNPACK_SKIP_ROWS),xi=x.getParameter(U.UNPACK_SKIP_IMAGES);x.pixelStorei(U.UNPACK_ROW_LENGTH,Ct.width),x.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ct.height),x.pixelStorei(U.UNPACK_SKIP_PIXELS,Ne),x.pixelStorei(U.UNPACK_SKIP_ROWS,Ve),x.pixelStorei(U.UNPACK_SKIP_IMAGES,qe);const cs=b.isDataArrayTexture||b.isData3DTexture,gt=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){const Ut=V.get(b),vi=V.get(F),bt=V.get(Ut.__renderTarget),bi=V.get(vi.__renderTarget);x.bindFramebuffer(U.READ_FRAMEBUFFER,bt.__webglFramebuffer),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let us=0;us<Le;us++)cs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,V.get(b).__webglTexture,X,qe+us),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,V.get(F).__webglTexture,ye,Nt+us)),U.blitFramebuffer(Ne,Ve,Ae,be,Ue,dt,Ae,be,U.DEPTH_BUFFER_BIT,U.NEAREST);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||V.has(b)){const Ut=V.get(b),vi=V.get(F);x.bindFramebuffer(U.READ_FRAMEBUFFER,te),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,G);for(let bt=0;bt<Le;bt++)cs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ut.__webglTexture,X,qe+bt):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ut.__webglTexture,X),gt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,vi.__webglTexture,ye,Nt+bt):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,vi.__webglTexture,ye),X!==0?U.blitFramebuffer(Ne,Ve,Ae,be,Ue,dt,Ae,be,U.COLOR_BUFFER_BIT,U.NEAREST):gt?U.copyTexSubImage3D(Te,ye,Ue,dt,Nt+bt,Ne,Ve,Ae,be):U.copyTexSubImage2D(Te,ye,Ue,dt,Ne,Ve,Ae,be);x.bindFramebuffer(U.READ_FRAMEBUFFER,null),x.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else gt?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(Te,ye,Ue,dt,Nt,Ae,be,Le,mt,jt,Ct.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,ye,Ue,dt,Nt,Ae,be,Le,mt,Ct.data):U.texSubImage3D(Te,ye,Ue,dt,Nt,Ae,be,Le,mt,jt,Ct):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ye,Ue,dt,Ae,be,mt,jt,Ct.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ye,Ue,dt,Ct.width,Ct.height,mt,Ct.data):U.texSubImage2D(U.TEXTURE_2D,ye,Ue,dt,Ae,be,mt,jt,Ct);x.pixelStorei(U.UNPACK_ROW_LENGTH,gn),x.pixelStorei(U.UNPACK_IMAGE_HEIGHT,rt),x.pixelStorei(U.UNPACK_SKIP_PIXELS,wn),x.pixelStorei(U.UNPACK_SKIP_ROWS,Hn),x.pixelStorei(U.UNPACK_SKIP_IMAGES,xi),ye===0&&F.generateMipmaps&&U.generateMipmap(Te),x.unbindTexture()},this.initRenderTarget=function(b){V.get(b).__webglFramebuffer===void 0&&Q.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Q.setTextureCube(b,0):b.isData3DTexture?Q.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Q.setTexture2DArray(b,0):Q.setTexture2D(b,0),x.unbindTexture()},this.resetState=function(){Z=0,H=0,ie=null,x.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}const le=16,Ye=96,Ee=16,La=le*Ye*Ee,un=34,ab=1,ob=600,Ar=20,If=1e3/Ar,Ha=1.8,lb=1.62,Df=.6,Nh=5.5,Uh=6.5,Xs=-28,$c=-60,cb=4.3,ub=5.9,kh=11,hb=8.6,pa=3.2,nl=.82,db=.995,Fh=.72,Nf=.55,Oh=3.5,fb=1,Bh=20,Wi=20,Xi=20,Yi=10,Uf=9,pb=1,mb=4,gb=Uf*(mb+pb),Jt=Uf,Zc=64,_b=1,kf=6,Ff=2,Of=12,xb=.55,vb=160,bb=24,yb=20,Mb=300,zh=1.6,Pi=15,Xt=16,hn=16,Sb=60,wb=2,is={low:{renderDistance:4,pixelRatioCap:1,particles:60,entityShadows:!1,clouds:!1,fogDensity:1.35},medium:{renderDistance:6,pixelRatioCap:1.5,particles:160,entityShadows:!1,clouds:!0,fogDensity:1},high:{renderDistance:9,pixelRatioCap:2,particles:320,entityShadows:!0,clouds:!0,fogDensity:.85}},Eb=.3,Tb=.9,Ab=.2,Rb=.1,Cb=3.2,Lb=7,C={AIR:0,STONE:1,GRASS:2,DIRT:3,COBBLESTONE:4,SAND:5,SANDSTONE:6,GRAVEL:7,WATER:8,LOG:9,LEAVES:10,PLANKS:11,GLASS:12,COAL_ORE:13,COPPER_ORE:14,FERRITE_ORE:15,AURUM_ORE:16,AETHERITE_ORE:17,EMBER_ORE:18,BEDROCK:19,SNOW_BLOCK:20,SNOW_GRASS:21,ICE:22,PERMAFROST:23,FROSTGLASS:24,GLOWCRYSTAL:25,ICICLE:26,CACTUS:27,TALL_GRASS:28,FLOWER_RED:29,FLOWER_YELLOW:30,FLOWER_BLUE:31,MUSHROOM_RED:32,MUSHROOM_BROWN:33,DEAD_BUSH:34,TORCH:35,CRAFTING_TABLE:36,FURNACE:37,FURNACE_LIT:38,CHEST:39,BED:40,DOOR_CLOSED:41,DOOR_OPEN:42,BRICKS:43,STONE_BRICKS:44,MOSSY_STONE:45,SANDSTONE_BRICKS:46,EMBERSTONE:47,EMBERSTONE_BRICKS:48,RUSTROCK:49,RUSTROCK_BRICKS:50,EMBERLIGHT:51,UNDERSTONE:52,UNDERSTONE_BRICKS:53,FUME_VENT:54,FARMLAND:55,FARMLAND_WET:56,WHEAT_0:57,WHEAT_1:58,WHEAT_2:59,WHEAT_3:60,LOG_PINE:61,LEAVES_PINE:62,LOG_DUNE:63,LEAVES_DUNE:64,CLAY:65,VOIDROCK:66,WOOL:67,WOOL_RED:68,WOOL_BLUE:69,WOOL_YELLOW:70,FERRO_LANTERN:71,CAMPFIRE:72,GLOWSHROOM:73,CRYSTAL_BLOCK:74,AURUM_BLOCK:75,FERRITE_BLOCK:76,COPPER_BLOCK:77,COAL_BLOCK:78,SAPLING_SABLE:79,SAPLING_PINE:80,SAPLING_DUNE:81,DEWBERRY_FULL:82,DEWBERRY_EMPTY:83,ROSESTONE:84,PALESTONE:85,STRAW_BALE:86,WOOL_GREEN:87,WOOL_BLACK:88},pi=[];function de(i,e,t,n={}){const s={id:i,name:e,tiles:t,render:n.render??"cube",solid:n.solid??!0,opaque:n.opaque??!0,lightFilter:n.lightFilter??(n.opaque===!1?0:15),lightEmit:n.lightEmit??0,hardness:n.hardness??1,tool:n.tool===void 0?"pickaxe":n.tool,tier:n.tier??0,drops:n.drops??"self",material:n.material??"stone",stackSize:n.stackSize??Zc,liquid:n.liquid,replaceable:n.replaceable,flammable:n.flammable,interactive:n.interactive,growth:n.growth,needsSupport:n.needsSupport,climbable:n.climbable,creativeHidden:n.creativeHidden,fallHazard:n.fallHazard,saplingOf:n.saplingOf,plantedOn:n.plantedOn,particleTile:n.particleTile,emissiveTint:n.emissiveTint};return pi[i]=s,s}de(C.AIR,"air",{all:"air"},{render:"cube",solid:!1,opaque:!1,lightFilter:0,hardness:0,tool:null,drops:"none",creativeHidden:!0});de(C.STONE,"stone",{all:"stone"},{hardness:1.6,tool:"pickaxe",tier:1,drops:[{item:"cobblestone",min:1,max:1}],material:"stone"});de(C.GRASS,"grass",{top:"grass_top",bottom:"dirt",side:"grass_side"},{hardness:.7,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"grass"});de(C.DIRT,"dirt",{all:"dirt"},{hardness:.6,tool:"shovel",material:"dirt"});de(C.COBBLESTONE,"cobblestone",{all:"cobblestone"},{hardness:1.8,tool:"pickaxe",tier:1,material:"stone"});de(C.SAND,"sand",{all:"sand"},{hardness:.5,tool:"shovel",material:"sand"});de(C.SANDSTONE,"sandstone",{top:"sandstone_top",bottom:"sandstone_top",side:"sandstone_side"},{hardness:1.4,tool:"pickaxe",tier:1,material:"stone"});de(C.GRAVEL,"gravel",{all:"gravel"},{hardness:.65,tool:"shovel",material:"sand",drops:[{item:"gravel",min:1,max:1,chance:.85},{item:"stone_shard",min:1,max:1,chance:.15}]});de(C.WATER,"water",{all:"water"},{render:"liquid",solid:!1,opaque:!1,lightFilter:1,hardness:-1,tool:null,drops:"none",liquid:!0,replaceable:!0,material:"liquid",stackSize:1,creativeHidden:!0,particleTile:"water"});de(C.LOG,"log",{top:"log_top",bottom:"log_top",side:"log_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});de(C.LEAVES,"leaves",{all:"leaves"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_sable",min:1,max:1,chance:.12},{item:"apple",min:1,max:1,chance:.05},{item:"stick",min:1,max:2,chance:.1}]});de(C.PLANKS,"planks",{all:"planks"},{hardness:1.1,tool:"axe",material:"wood",flammable:!0});de(C.GLASS,"glass",{all:"glass"},{hardness:.4,tool:"pickaxe",opaque:!1,lightFilter:0,drops:"none",material:"glass"});de(C.COAL_ORE,"coal_ore",{all:"coal_ore"},{hardness:2.2,tool:"pickaxe",tier:1,drops:[{item:"coal",min:1,max:1}],material:"stone"});de(C.COPPER_ORE,"copper_ore",{all:"copper_ore"},{hardness:2.4,tool:"pickaxe",tier:1,drops:[{item:"raw_copper",min:2,max:3}],material:"stone"});de(C.FERRITE_ORE,"ferrite_ore",{all:"ferrite_ore"},{hardness:2.8,tool:"pickaxe",tier:2,drops:[{item:"raw_ferrite",min:1,max:1}],material:"stone"});de(C.AURUM_ORE,"aurum_ore",{all:"aurum_ore"},{hardness:3,tool:"pickaxe",tier:3,drops:[{item:"raw_aurum",min:1,max:1}],material:"stone"});de(C.AETHERITE_ORE,"aetherite_ore",{all:"aetherite_ore"},{hardness:3.4,tool:"pickaxe",tier:3,drops:[{item:"aetherite_gem",min:1,max:1}],material:"gem"});de(C.EMBER_ORE,"ember_ore",{all:"ember_ore"},{hardness:2.9,tool:"pickaxe",tier:2,drops:[{item:"ember_dust",min:3,max:5}],material:"stone",lightEmit:4});de(C.BEDROCK,"bedrock",{all:"bedrock"},{hardness:-1,tool:"pickaxe",tier:99,drops:"none",material:"stone",creativeHidden:!0});de(C.SNOW_BLOCK,"snow_block",{all:"snow"},{hardness:.4,tool:"shovel",material:"snow"});de(C.SNOW_GRASS,"snow_grass",{top:"snow",bottom:"dirt",side:"snow_grass_side"},{hardness:.7,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"snow"});de(C.ICE,"ice",{all:"ice"},{hardness:.6,tool:"pickaxe",tier:1,opaque:!1,lightFilter:3,drops:"none",material:"glass"});de(C.PERMAFROST,"permafrost",{all:"permafrost"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone"});de(C.FROSTGLASS,"frostglass",{all:"frostglass"},{hardness:.7,tool:"pickaxe",tier:1,opaque:!1,lightFilter:2,drops:"self",material:"glass"});de(C.GLOWCRYSTAL,"glowcrystal",{all:"glowcrystal"},{hardness:.8,tool:"pickaxe",tier:1,opaque:!1,lightFilter:4,lightEmit:13,material:"gem",needsSupport:!0});de(C.ICICLE,"icicle",{all:"icicle"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.3,tool:"pickaxe",drops:"none",material:"glass",needsSupport:!0,fallHazard:!0});de(C.CACTUS,"cactus",{top:"cactus_top",bottom:"cactus_top",side:"cactus_side"},{hardness:.6,tool:null,material:"plant",needsSupport:!0});de(C.TALL_GRASS,"tall_grass",{all:"tall_grass"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:"shears",material:"plant",flammable:!0,needsSupport:!0,drops:[{item:"seeds",min:1,max:2,chance:.3},{item:"tall_grass",min:1,max:1,chance:.6}]});de(C.FLOWER_RED,"flower_red",{all:"flower_red"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.FLOWER_YELLOW,"flower_yellow",{all:"flower_yellow"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.FLOWER_BLUE,"flower_blue",{all:"flower_blue"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.MUSHROOM_RED,"mushroom_red",{all:"mushroom_red"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.MUSHROOM_BROWN,"mushroom_brown",{all:"mushroom_brown"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",needsSupport:!0});de(C.DEAD_BUSH,"dead_bush",{all:"dead_bush"},{render:"cross",solid:!1,opaque:!1,lightFilter:1,hardness:.1,tool:null,material:"plant",flammable:!0,needsSupport:!0,drops:[{item:"stick",min:1,max:2,chance:.7}]});de(C.TORCH,"torch",{all:"torch"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,lightEmit:14,hardness:.05,tool:null,material:"wood",needsSupport:!0,emissiveTint:[1,.85,.5],particleTile:"torch"});de(C.CRAFTING_TABLE,"crafting_table",{top:"crafting_table_top",bottom:"planks",side:"crafting_table_side",front:"crafting_table_front"},{hardness:1.6,tool:"axe",material:"wood",interactive:"crafting",flammable:!0});de(C.FURNACE,"furnace",{top:"furnace_top",bottom:"furnace_top",side:"furnace_side",front:"furnace_front"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",interactive:"furnace"});de(C.FURNACE_LIT,"furnace_lit",{top:"furnace_top",bottom:"furnace_top",side:"furnace_side",front:"furnace_front_lit"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",interactive:"furnace",lightEmit:12,drops:[{item:"furnace",min:1,max:1}],creativeHidden:!0,emissiveTint:[1,.7,.35]});de(C.CHEST,"chest",{top:"chest_top",bottom:"chest_top",side:"chest_side",front:"chest_front"},{hardness:1.6,tool:"axe",material:"wood",interactive:"chest",flammable:!0});de(C.BED,"bed",{top:"bed_top",bottom:"planks",side:"bed_side"},{render:"cube",solid:!0,hardness:.9,tool:null,material:"wool",interactive:"bed",opaque:!1,lightFilter:0,stackSize:1});de(C.DOOR_CLOSED,"door_closed",{all:"door"},{hardness:1.4,tool:"axe",material:"wood",interactive:"door",opaque:!1,lightFilter:0,drops:[{item:"door_closed",min:1,max:1}],stackSize:1});de(C.DOOR_OPEN,"door_open",{all:"door"},{hardness:1.4,tool:"axe",material:"wood",interactive:"door",solid:!1,opaque:!1,lightFilter:0,drops:[{item:"door_closed",min:1,max:1}],creativeHidden:!0,stackSize:1});de(C.BRICKS,"bricks",{all:"bricks"},{hardness:2.1,tool:"pickaxe",tier:1,material:"stone"});de(C.STONE_BRICKS,"stone_bricks",{all:"stone_bricks"},{hardness:2,tool:"pickaxe",tier:1,material:"stone"});de(C.MOSSY_STONE,"mossy_stone",{all:"mossy_stone"},{hardness:2,tool:"pickaxe",tier:1,material:"stone"});de(C.SANDSTONE_BRICKS,"sandstone_bricks",{all:"sandstone_bricks"},{hardness:1.8,tool:"pickaxe",tier:1,material:"stone"});de(C.EMBERSTONE,"emberstone",{all:"emberstone"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.EMBERSTONE_BRICKS,"emberstone_bricks",{all:"emberstone_bricks"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.RUSTROCK,"rustrock",{all:"rustrock"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.RUSTROCK_BRICKS,"rustrock_bricks",{all:"rustrock_bricks"},{hardness:2.6,tool:"pickaxe",tier:2,material:"stone"});de(C.EMBERLIGHT,"emberlight",{all:"emberlight"},{hardness:1.2,tool:"pickaxe",tier:1,material:"gem",lightEmit:15,emissiveTint:[1,.75,.4]});de(C.UNDERSTONE,"understone",{all:"understone"},{hardness:2.2,tool:"pickaxe",tier:1,drops:[{item:"cobbled_understone",min:1,max:1}],material:"stone"});de(C.UNDERSTONE_BRICKS,"understone_bricks",{all:"understone_bricks"},{hardness:2.2,tool:"pickaxe",tier:1,material:"stone"});de(C.FUME_VENT,"fume_vent",{all:"fume_vent"},{hardness:2,tool:"pickaxe",tier:1,material:"stone",interactive:"fume"});de(C.FARMLAND,"farmland",{top:"farmland",bottom:"dirt",side:"dirt"},{hardness:.6,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"dirt"});de(C.FARMLAND_WET,"farmland_wet",{top:"farmland_wet",bottom:"dirt",side:"dirt"},{hardness:.6,tool:"shovel",drops:[{item:"dirt",min:1,max:1}],material:"dirt",creativeHidden:!0});const Pb=["wheat_0","wheat_1","wheat_2","wheat_3"];for(let i=0;i<4;i++)de(C.WHEAT_0+i,`wheat_${i}`,{all:Pb[i]},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,growth:{stage:i,next:i<3?C.WHEAT_0+i+1:null,crop:"wheat"},drops:i===3?[{item:"wheat",min:1,max:1},{item:"seeds",min:1,max:3}]:[{item:"seeds",min:1,max:1}],creativeHidden:i!==3,stackSize:Zc});de(C.LOG_PINE,"log_pine",{top:"log_pine_top",bottom:"log_pine_top",side:"log_pine_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});de(C.LEAVES_PINE,"leaves_pine",{all:"leaves_pine"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_pine",min:1,max:1,chance:.12},{item:"stick",min:1,max:2,chance:.08}]});de(C.LOG_DUNE,"log_dune",{top:"log_dune_top",bottom:"log_dune_top",side:"log_dune_side"},{hardness:2,tool:"axe",material:"wood",flammable:!0});de(C.LEAVES_DUNE,"leaves_dune",{all:"leaves_dune"},{hardness:.25,tool:"shears",opaque:!1,lightFilter:2,material:"plant",flammable:!0,drops:[{item:"sapling_dune",min:1,max:1,chance:.12}]});de(C.CLAY,"clay",{all:"clay"},{hardness:.6,tool:"shovel",drops:[{item:"clay_ball",min:4,max:4}],material:"dirt"});de(C.VOIDROCK,"voidrock",{all:"voidrock"},{hardness:8,tool:"pickaxe",tier:3,material:"stone"});de(C.WOOL,"wool",{all:"wool_white"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_RED,"wool_red",{all:"wool_red"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_BLUE,"wool_blue",{all:"wool_blue"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_YELLOW,"wool_yellow",{all:"wool_yellow"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.FERRO_LANTERN,"ferro_lantern",{all:"ferro_lantern"},{hardness:1.4,tool:"pickaxe",tier:1,material:"metal",lightEmit:15,emissiveTint:[1,.9,.7]});de(C.CAMPFIRE,"campfire",{top:"campfire_top",bottom:"log_top",side:"campfire_side"},{hardness:1.2,tool:"axe",material:"wood",lightEmit:13,opaque:!1,lightFilter:0,solid:!1,emissiveTint:[1,.6,.3]});de(C.GLOWSHROOM,"glowshroom",{all:"glowshroom"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,lightEmit:7,hardness:.1,tool:null,material:"plant",needsSupport:!0,emissiveTint:[.5,.9,1]});de(C.CRYSTAL_BLOCK,"crystal_block",{all:"crystal_block"},{hardness:2.4,tool:"pickaxe",tier:3,material:"gem",opaque:!1,lightFilter:3});de(C.AURUM_BLOCK,"aurum_block",{all:"aurum_block"},{hardness:2.6,tool:"pickaxe",tier:3,material:"metal"});de(C.FERRITE_BLOCK,"ferrite_block",{all:"ferrite_block"},{hardness:3.2,tool:"pickaxe",tier:2,material:"metal"});de(C.COPPER_BLOCK,"copper_block",{all:"copper_block"},{hardness:2.8,tool:"pickaxe",tier:2,material:"metal"});de(C.COAL_BLOCK,"coal_block",{all:"coal_block"},{hardness:2.4,tool:"pickaxe",tier:1,material:"stone",flammable:!0});de(C.SAPLING_SABLE,"sapling_sable",{all:"sapling_sable"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["grass","dirt","farmland"],saplingOf:"tree_sable"});de(C.SAPLING_PINE,"sapling_pine",{all:"sapling_pine"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["grass","dirt","snow_grass","snow_block","farmland"],saplingOf:"tree_pine"});de(C.SAPLING_DUNE,"sapling_dune",{all:"sapling_dune"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.05,tool:null,material:"plant",needsSupport:!0,plantedOn:["sand","dirt","farmland"],saplingOf:"tree_dune"});de(C.DEWBERRY_FULL,"dewberry_full",{all:"dewberry_full"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.1,tool:null,material:"plant",needsSupport:!0,growth:{stage:1,next:null,crop:"dewberry"},drops:[{item:"dewberry",min:1,max:2},{item:"dewberry_full",min:1,max:1,chance:.5}]});de(C.DEWBERRY_EMPTY,"dewberry_empty",{all:"dewberry_empty"},{render:"cross",solid:!1,opaque:!1,lightFilter:0,hardness:.1,tool:null,material:"plant",needsSupport:!0,growth:{stage:0,next:C.DEWBERRY_FULL,crop:"dewberry"},drops:[{item:"dewberry_empty",min:1,max:1,chance:.5}],creativeHidden:!0});const uo=pi;function pt(i){return pi[i]||pi[0]}const Ib=new Map;for(const i of pi)i&&Ib.set(i.name,i);function rn(i){const e=pi[i];return e?e.solid:!1}function Ir(i){return pi[i]?.liquid===!0}function Jc(i){const e=pi[i];return e?e.lightFilter:15}function Bf(i){const e=pi[i];return e?e.lightEmit:0}const Qc=new Set(["air","water","furnace_lit","door_open","farmland_wet"]),Db=new Set([C.WHEAT_0,C.WHEAT_1,C.WHEAT_2,C.WHEAT_3,C.DEWBERRY_EMPTY]),Nb=new Set([C.AIR,C.WATER,C.TALL_GRASS,C.DEAD_BUSH,C.FLOWER_RED,C.FLOWER_YELLOW,C.FLOWER_BLUE,C.MUSHROOM_RED,C.MUSHROOM_BROWN,C.SNOW_BLOCK]),Ln=new Map;function Pn(i,e,t={}){const n={id:i,kind:e,blockId:t.blockId??-1,stackSize:t.stackSize??64,...t};return Ln.set(i,n),n}for(const i of uo)i&&(Qc.has(i.name)||Pn(i.name,"block",{blockId:i.id,stackSize:i.stackSize}));const zf=["stick","coal","charcoal","raw_ferrite","ferrite_ingot","raw_copper","copper_ingot","raw_aurum","aurum_ingot","aetherite_gem","ember_dust","clay_ball","brick","stone_shard","string","leather","feather","bone","wheat","seeds","cobbled_understone"];for(const i of zf)Pn(i,"material",{fuelSeconds:i==="coal"||i==="charcoal"?80:i==="stick"?5:void 0});const Gf=[{id:"apple",hunger:4,saturation:2.4},{id:"bread",hunger:6,saturation:3.6},{id:"dewberry",hunger:2,saturation:1.2},{id:"raw_meat",hunger:3,saturation:1.2},{id:"cooked_meat",hunger:8,saturation:6.4}];for(const i of Gf)Pn(i.id,"food",{food:{hunger:i.hunger,saturation:i.saturation},useAction:"eat"});const Hf=[{name:"wood",tier:1,efficiency:2,durability:60,swordDamage:4,materialItem:"planks"},{name:"stone",tier:2,efficiency:4,durability:132,swordDamage:5,materialItem:"cobblestone"},{name:"ferrite",tier:3,efficiency:6,durability:260,swordDamage:6,materialItem:"ferrite_ingot"},{name:"aurum",tier:4,efficiency:10,durability:40,swordDamage:4,materialItem:"aurum_ingot"},{name:"aetherite",tier:5,efficiency:12,durability:1600,swordDamage:8,materialItem:"aetherite_gem"}],Vf=["pickaxe","axe","shovel","hoe","sword"];for(const i of Hf)for(const e of Vf)Pn(`${i.name}_${e}`,"tool",{stackSize:1,tool:{kind:e,tier:i.tier,efficiency:i.efficiency,damage:e==="sword"?i.swordDamage:1+i.tier*.5,durability:i.durability}});Pn("ferrite_shears","tool",{stackSize:1,tool:{kind:"shears",tier:3,efficiency:5,damage:1,durability:238}});const Wf=[{name:"leather",points:{head:1,chest:3,legs:2,feet:1},durability:80,toughness:0,materialItem:"leather"},{name:"ferrite",points:{head:2,chest:6,legs:5,feet:2},durability:240,toughness:0,materialItem:"ferrite_ingot"},{name:"aurum",points:{head:2,chest:5,legs:3,feet:1},durability:112,toughness:0,materialItem:"aurum_ingot"},{name:"aetherite",points:{head:3,chest:8,legs:6,feet:3},durability:528,toughness:2,materialItem:"aetherite_gem"}],Xf=["head","chest","legs","feet"];for(const i of Wf)for(const e of Xf)Pn(`${i.name}_${e}`,"armor",{stackSize:1,armor:{slot:e,points:i.points[e],durability:i.durability,toughness:i.toughness}});Pn("bow","misc",{stackSize:1,useAction:"bow",projectile:{damage:5,speed:34},fuelSeconds:15});Pn("arrow","misc",{stackSize:64});Pn("name_tag","misc",{stackSize:16});Pn("ground_bone","misc",{stackSize:64,useAction:"bone_meal"});Pn("bucket","misc",{stackSize:1});Pn("water_bucket","misc",{stackSize:1,blockId:-99});de(C.ROSESTONE,"rosestone",{all:"rosestone"},{hardness:1.6,tool:"pickaxe",tier:1});de(C.PALESTONE,"palestone",{all:"palestone"},{hardness:1.6,tool:"pickaxe",tier:1});de(C.STRAW_BALE,"straw_bale",{top:"straw_bale_top",bottom:"straw_bale_top",side:"straw_bale_side"},{hardness:.5,tool:null,material:"plant",flammable:!0});de(C.WOOL_GREEN,"wool_green",{all:"wool_green"},{hardness:.8,tool:null,material:"wool",flammable:!0});de(C.WOOL_BLACK,"wool_black",{all:"wool_black"},{hardness:.8,tool:null,material:"wool",flammable:!0});const Ub={planks:15,log:15,log_pine:15,log_dune:15,coal_block:800,sapling_sable:5,sapling_pine:5,sapling_dune:5,dead_bush:5,tall_grass:3,wool:5,wool_red:5,wool_blue:5,wool_yellow:5,wool_green:5,wool_black:5,straw_bale:15,crafting_table:15,chest:15,door_closed:15};for(const[i,e]of Object.entries(Ub)){const t=Ln.get(i);t&&(t.fuelSeconds=e)}function Ji(i){return Ln.get(i)}function Kf(){return[...Ln.values()]}function Dr(i){return Ln.get(i)?.stackSize??64}function Ks(i){const e=Ln.get(i);return e?e.tool?e.tool.durability:e.armor?e.armor.durability:0:0}function gi(i){return Ln.get(i)?.tool}function ma(i){return Ln.get(i)?.armor}function jc(i){return Ln.get(i)?.fuelSeconds??0}function Va(i){return Ln.get(i)?.food}function Rr(i){return Ln.get(i)?.blockId??-1}function eu(i){return Ln.get(i)?.kind==="block"}function tu(i){const e=pt(i);if(e&&!Qc.has(e.name))return e.name}const Nr=[{id:"bramblehog",category:"passive",model:"quadruped",health:10,speed:2.1,hostileSpeed:2.1,damage:0,size:{w:.9,h:1.05},drops:[{item:"raw_meat",min:1,max:2},{item:"leather",min:0,max:1}],xpDrop:2,spawnLightMax:15,spawnBiome:["plains","forest","beach"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:11561558,head:12615528,accent:9062970,legs:8011828},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:8},{id:"woolback",category:"passive",model:"quadruped",health:10,speed:2,hostileSpeed:2,damage:0,size:{w:1,h:1.25},drops:[{item:"wool",min:1,max:2}],xpDrop:2,spawnLightMax:15,spawnBiome:["plains","forest","mountains"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:15262420,head:14208954,accent:12630180,legs:11577492},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,shearDrop:{item:"wool",min:1,max:3},fleeRadius:8},{id:"cluckhen",category:"passive",model:"bird",health:4,speed:2.2,hostileSpeed:2.2,damage:0,size:{w:.5,h:.75},drops:[{item:"feather",min:1,max:2},{item:"raw_meat",min:1,max:1}],xpDrop:1,spawnLightMax:15,spawnBiome:["plains","forest"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:16118506,head:16448245,accent:14174762,legs:14196784},babyScale:.5,breedItem:"seeds",breedCooldownSeconds:30,fleeRadius:7},{id:"hornbleat",category:"passive",model:"quadruped",health:10,speed:2,hostileSpeed:2,damage:0,size:{w:.95,h:1.3},drops:[{item:"raw_meat",min:1,max:2},{item:"leather",min:1,max:2}],xpDrop:2,spawnLightMax:15,spawnBiome:["mountains","plains"],spawnSurface:!0,spawnUnderground:!1,minY:30,maxY:95,burnsInDaylight:!1,colors:{body:9071178,head:8019006,accent:15260872,legs:6178096},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:8},{id:"mossback",category:"passive",model:"quadruped",health:14,speed:1.8,hostileSpeed:1.8,damage:0,size:{w:1.1,h:1.35},drops:[{item:"raw_meat",min:1,max:3},{item:"leather",min:0,max:2}],xpDrop:3,spawnLightMax:15,spawnBiome:["forest","plains"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:4885818,head:6794328,accent:3828270,legs:3828270},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:7},{id:"frostfawn",category:"passive",model:"quadruped",health:10,speed:2.7,hostileSpeed:2.7,damage:0,size:{w:.85,h:1.3},drops:[{item:"raw_meat",min:1,max:2},{item:"leather",min:1,max:1}],xpDrop:2,spawnLightMax:15,spawnBiome:["snow_taiga"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:95,burnsInDaylight:!1,colors:{body:14214892,head:15395578,accent:10669280,legs:9283528},babyScale:.55,breedItem:"wheat",breedCooldownSeconds:45,fleeRadius:10},{id:"dunepip",category:"passive",model:"bird",health:4,speed:2.8,hostileSpeed:2.8,damage:0,size:{w:.45,h:.6},drops:[{item:"feather",min:0,max:2},{item:"raw_meat",min:0,max:1}],xpDrop:1,spawnLightMax:15,spawnBiome:["desert"],spawnSurface:!0,spawnUnderground:!1,minY:28,maxY:90,burnsInDaylight:!1,colors:{body:13280600,head:14335096,accent:15114040,legs:10388806},babyScale:.5,breedItem:"seeds",breedCooldownSeconds:30,fleeRadius:9},{id:"cave_crawler",category:"neutral",model:"crawler",health:12,speed:3.1,hostileSpeed:4.4,damage:2,size:{w:1.1,h:.8},drops:[{item:"string",min:1,max:2}],xpDrop:4,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!1,spawnUnderground:!0,minY:2,maxY:50,burnsInDaylight:!1,colors:{body:4868690,head:3816002,accent:9054762,legs:3026484},babyScale:.6,fleeRadius:0},{id:"shadewisp",category:"hostile",model:"wisp",health:16,speed:2.4,hostileSpeed:3.6,damage:3,size:{w:.7,h:1.8},drops:[{item:"ember_dust",min:0,max:1,chance:.3}],xpDrop:5,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:90,burnsInDaylight:!0,colors:{body:3812946,head:4864616,accent:10111704,legs:2760768},babyScale:.9},{id:"rattler",category:"hostile",model:"biped",health:14,speed:2.3,hostileSpeed:3.1,damage:2,size:{w:.7,h:1.8},drops:[{item:"bone",min:1,max:2},{item:"string",min:1,max:1,chance:.5}],xpDrop:5,spawnLightMax:7,spawnBiome:["*"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:90,burnsInDaylight:!0,ranged:{damage:3,speed:26,cooldown:2.2,range:16},colors:{body:14210248,head:14999764,accent:9078904,legs:12894384},babyScale:.9},{id:"rime_wisp",category:"hostile",model:"wisp",health:18,speed:2.2,hostileSpeed:3.2,damage:3,size:{w:.7,h:1.8},drops:[{item:"frostglass",min:1,max:1,chance:.4},{item:"aetherite_gem",min:1,max:1,chance:.04}],xpDrop:7,spawnLightMax:7,spawnBiome:["snow_taiga","mountains"],spawnSurface:!0,spawnUnderground:!0,minY:2,maxY:95,burnsInDaylight:!1,slowsOnHit:!0,colors:{body:13625584,head:14742778,accent:7391464,legs:11065576},babyScale:.9}],kb=new Map;for(const i of Nr)kb.set(i.id,i);const yt=1e-4;function ho(i,e){return[Math.floor(i-e+yt),Math.floor(i+e-yt)]}function fo(i,e){return[Math.floor(i-e+yt),Math.floor(i+e-yt)]}function Ni(i,e,t,n,s,r){for(let a=s;a<=r;a++)for(let o=e;o<=t;o++)if(rn(i.getBlock(o,n,a)))return!0;return!1}function Fb(i,e,t,n,s,r){for(let a=s;a<=r;a++)for(let o=e;o<=t;o++)if(Ir(i.getBlock(o,n,a)))return!0;return!1}function Gh(i,e,t,n,s,r){const a=s/2,[o,l]=ho(e,a),[c,u]=fo(n,a);for(let d=Math.floor(t+yt);d<=Math.floor(t+r-yt);d++)if(Ni(i,o,l,d,c,u))return!0;return!1}function Hh(i,e,t,n,s,r,a){if(s===0)return{x:e,blocked:!1};const o=r/2,[l,c]=fo(n,o),u=Math.floor(t+yt),d=Math.floor(t+a-yt),h=e+s;if(s>0){const p=Math.floor(e+o-yt),g=Math.floor(h+o-yt);for(let _=p+1;_<=g;_++)for(let f=u;f<=d;f++)if(Ni(i,_,_,f,l,c))return{x:_-o,blocked:!0}}else{const p=Math.floor(e-o+yt),g=Math.floor(h-o+yt);for(let _=p-1;_>=g;_--)for(let f=u;f<=d;f++)if(Ni(i,_,_,f,l,c))return{x:_+1+o,blocked:!0}}return{x:h,blocked:!1}}function Ob(i,e,t,n,s,r,a){if(s===0)return{y:t,landed:!1,ceiling:!1};const o=r/2,[l,c]=ho(e,o),[u,d]=fo(n,o),h=t+s;if(s<0){const p=Math.floor(t+yt),g=Math.floor(h+yt);for(let _=p;_>=g;_--)if(Ni(i,l,c,_,u,d))return{y:_+1,landed:!0,ceiling:!1}}else{const p=Math.floor(t+a-yt),g=Math.floor(h+a-yt);for(let _=p+1;_<=g;_++)if(Ni(i,l,c,_,u,d))return{y:_-a,landed:!1,ceiling:!0}}return{y:h,landed:!1,ceiling:!1}}function Vh(i,e,t,n,s,r,a){if(s===0)return{z:n,blocked:!1};const o=r/2,[l,c]=ho(e,o),u=Math.floor(t+yt),d=Math.floor(t+a-yt),h=n+s;if(s>0){const p=Math.floor(n+o-yt),g=Math.floor(h+o-yt);for(let _=p+1;_<=g;_++)for(let f=u;f<=d;f++)if(Ni(i,l,c,f,_,_))return{z:_-o,blocked:!0}}else{const p=Math.floor(n-o+yt),g=Math.floor(h-o+yt);for(let _=p-1;_>=g;_--)for(let f=u;f<=d;f++)if(Ni(i,l,c,f,_,_))return{z:_+1+o,blocked:!0}}return{z:h,blocked:!1}}function qf(i,e,t,n,s,r,a,o={}){const l=o.width??Df,c=o.height??Ha,u=o.stepHeight??Nf;let d=e,h=t,p=n,g=!1;const _=Hh(i,d,h,p,s,l,c);if(_.blocked){const R=h+u,D=u>0&&!Gh(i,d,R,p,l,c)?Hh(i,d,R,p,s,l,c):null;D&&!D.blocked?(d=D.x,h=R):(d=_.x,g=!0)}else d=_.x;const f=Ob(i,d,h,p,r,l,c);h=f.y;const m=Vh(i,d,h,p,a,l,c);if(m.blocked){const R=h+u,D=u>0&&!Gh(i,d,R,p,l,c)?Vh(i,d,R,p,a,l,c):null;D&&!D.blocked?(p=D.z,h=R):(p=m.z,g=!0)}else p=m.z;const M=l/2,[w,y]=ho(d,M),[A,E]=fo(p,M);let P=!1;const v=Math.floor(h+c-yt);for(let R=Math.floor(h+yt);R<=v;R++)if(Fb(i,w,y,R,A,E)){P=!0;break}const T=Math.floor(h+yt)-1,k=f.landed||Ni(i,w,y,T,A,E)&&h-(T+1)<yt;return{x:d,y:h,z:p,onGround:k,hitCeiling:f.ceiling,hitWall:g,inWater:P}}function Gi(i,e){return`${i},${e}`}function Lt(i,e,t){return(e*Ee+t)*le+i}function Ls(i,e,t){return i>=0&&i<le&&e>=0&&e<Ye&&t>=0&&t<Ee}class Bb{constructor(e,t){L(this,"cx");L(this,"cz");L(this,"blocks");L(this,"skyLight");L(this,"blockLight");L(this,"biomes");L(this,"heightMap");L(this,"generated",!1);L(this,"modified",!1);L(this,"meshDirty",!0);L(this,"lightDirty",!0);L(this,"entitiesLoaded",!1);this.cx=e,this.cz=t,this.blocks=new Uint8Array(La),this.skyLight=new Uint8Array(La),this.blockLight=new Uint8Array(La),this.biomes=new Uint8Array(le*Ee),this.heightMap=new Uint8Array(le*Ee)}getBlock(e,t,n){return Ls(e,t,n)?this.blocks[Lt(e,t,n)]:0}setBlockRaw(e,t,n,s){Ls(e,t,n)&&(this.blocks[Lt(e,t,n)]=s,this.modified=!0)}getSky(e,t,n){return t>=Ye?15:Ls(e,t,n)?this.skyLight[Lt(e,t,n)]:0}setSky(e,t,n,s){Ls(e,t,n)&&(this.skyLight[Lt(e,t,n)]=s)}getBlockLight(e,t,n){return Ls(e,t,n)?this.blockLight[Lt(e,t,n)]:0}setBlockLight(e,t,n,s){Ls(e,t,n)&&(this.blockLight[Lt(e,t,n)]=s)}getBiome(e,t){return this.biomes[t*le+e]}setBiome(e,t,n){this.biomes[t*le+e]=n}columnHeight(e,t){return this.heightMap[t*le+e]}recomputeHeight(e,t){for(let n=Ye-1;n>=0;n--)if(this.blocks[Lt(e,n,t)]!==0)return this.heightMap[t*le+e]=n,n;return this.heightMap[t*le+e]=0,0}recomputeAllHeights(){for(let e=0;e<Ee;e++)for(let t=0;t<le;t++)this.recomputeHeight(t,e)}topSolidY(e,t){for(let n=Ye-1;n>=0;n--){const s=this.blocks[Lt(e,n,t)];if(s!==0&&pt(s).solid)return n}return-1}forEachBlock(e){for(let t=0;t<Ye;t++)for(let n=0;n<Ee;n++)for(let s=0;s<le;s++){const r=this.blocks[Lt(s,t,n)];e(r,s,t,n)}}}const Yf=0,$f=1,qs=2,po=3,Qi=4,mo=5,go=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],wc=[[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],Zf=[[[0,0],[0,1],[1,1],[1,0]],[[0,0],[0,1],[1,1],[1,0]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]],[[0,0],[1,0],[1,1],[0,1]]],Wh=[0,1,0],Ec=[1,1,1,1],zb=[[0,0,0],[0,1,0],[1,1,1],[1,0,1]],Gb=[[1,0,0],[1,1,0],[0,1,1],[0,0,1]],Xh=[[0,0],[0,1],[1,1],[1,0]];function il(){return{positions:[],normals:[],uvs:[],sky:[],block:[],ao:[],indices:[]}}function Hb(i,e,t){if(i&&e)return .5;const n=(i?1:0)+(e?1:0)+(t?1:0);return n===0?1:n===1?.82:n===2?.66:.5}function sl(i){return{positions:new Float32Array(i.positions),normals:new Float32Array(i.normals),uvs:new Float32Array(i.uvs),sky:new Float32Array(i.sky),block:new Float32Array(i.block),ao:new Float32Array(i.ao),indices:new Uint32Array(i.indices)}}function Wa(i,e,t,n,s,r,a,o,l,c,u){const d=s%Xt,h=s/Xt|0,p=i.positions.length/3;for(let g=0;g<4;g++)i.positions.push(l+e[g][0],c+e[g][1],u+e[g][2]),i.normals.push(n[0],n[1],n[2]),i.uvs.push((d+t[g][0])/Xt,(h+t[g][1])/Xt),i.sky.push(r),i.block.push(a),i.ao.push(o[g]);i.indices.push(p,p+1,p+2,p,p+2,p+3)}const Kh=[1,1,1,1];function rl(i,e,t,n){return pt(i.getBlock(e,t,n)).opaque}function Vb(i,e,t,n,s,r){const a=go[e],o=a[0]!==0?0:a[1]!==0?1:2,l=o===0?1:0,c=o===2?1:2,u=t+a[0],d=n+a[1],h=s+a[2];for(let p=0;p<4;p++){const g=r[p][l]===0?-1:1,_=r[p][c]===0?-1:1,f=l===0?u+g:u,m=l===1?d+g:d,M=l===2?h+g:h,w=c===0?u+_:u,y=c===1?d+_:d,A=c===2?h+_:h;Kh[p]=Hb(rl(i,f,m,M),rl(i,w,y,A),rl(i,u+(l===0?g:0)+(c===0?_:0),d+(l===1?g:0)+(c===1?_:0),h+(l===2?g:0)+(c===2?_:0)))}return Kh}function Wb(i,e,t,n,s,r,a,o,l,c,u,d){const h=Vb(e,t,a,o,l,wc[t]);Wa(i,wc[t],Zf[t],go[t],n,s,r,h,c,u,d)}const Xb=.1875;function Kb(i,e,t,n){return rn(i.getBlock(e-1,t,n))&&rn(i.getBlock(e+1,t,n))?!0:!(rn(i.getBlock(e,t,n-1))&&rn(i.getBlock(e,t,n+1)))}function qb(i,e){const t=Xb;return i?e?[0,0,0,t,1,1]:[0,0,0,1,1,t]:e?[0,0,.5-t/2,1,1,.5+t/2]:[.5-t/2,0,0,.5+t/2,1,1]}function Yb(i,e,t,n,s,r,a,o,l,c){const[u,d,h,p,g,_]=t;for(let f=0;f<6;f++){const m=go[f],M=e.getSkyLight(s+m[0],r+m[1],a+m[2])/Pi,w=e.getBlockLight(s+m[0],r+m[1],a+m[2])/Pi,y=wc[f].map(([A,E,P])=>[A?p:u,E?g:d,P?_:h]);Wa(i,y,Zf[f],m,n(f),M,w,Ec,o,l,c)}}function $b(i,e,t,n,s,r,a){Wa(i,zb,Xh,Wh,e,t,n,Ec,s,r,a),Wa(i,Gb,Xh,Wh,e,t,n,Ec,s,r,a)}function Zb(i,e,t){const n=il(),s=il(),r=il(),a=e.cx*le,o=e.cz*Ee;for(let l=0;l<Ye;l++)for(let c=0;c<Ee;c++)for(let u=0;u<le;u++){const d=e.blocks[Lt(u,l,c)];if(d===0)continue;const h=pt(d),p=a+u,g=o+c;if(d===C.DOOR_CLOSED||d===C.DOOR_OPEN){const f=Kb(i,p,l,g);Yb(n,i,qb(d===C.DOOR_OPEN,f),m=>t(d,m),p,l,g,u,l,c);continue}if(h.render==="cross"){const f=i.getSkyLight(p,l,g)/Pi,m=i.getBlockLight(p,l,g)/Pi;$b(r,t(d,qs),f,m,u,l,c);continue}const _=h.render==="liquid"?s:n;for(let f=0;f<6;f++){const m=go[f],M=p+m[0],w=l+m[1],y=g+m[2],A=i.getBlock(M,w,y);if(A!==0){const v=pt(A);if(v.opaque||h.render==="liquid"&&Ir(A)||h.render==="cube"&&A===d||h.render==="liquid"&&v.render==="cross")continue}const E=i.getSkyLight(M,w,y)/Pi,P=i.getBlockLight(M,w,y)/Pi;Wb(_,i,f,t(d,f),E,P,p,l,g,u,l,c)}}return{opaque:sl(n),water:sl(s),plants:sl(r)}}function Jb(i){return i!==C.AIR&&!Ir(i)}function Jf(i,e,t,n,s,r,a,o){const l=Math.hypot(s,r,a);if(l===0||o<=0)return null;const c=s/l,u=r/l,d=a/l;let h=Math.floor(e),p=Math.floor(t),g=Math.floor(n);const _=c>0?1:c<0?-1:0,f=u>0?1:u<0?-1:0,m=d>0?1:d<0?-1:0,M=_===0?Number.POSITIVE_INFINITY:Math.abs(1/c),w=f===0?Number.POSITIVE_INFINITY:Math.abs(1/u),y=m===0?Number.POSITIVE_INFINITY:Math.abs(1/d),A=(R,D,J)=>J>0?D+1-R:J<0?R-D:Number.POSITIVE_INFINITY;let E=_===0?Number.POSITIVE_INFINITY:A(e,h,_)*M,P=f===0?Number.POSITIVE_INFINITY:A(t,p,f)*w,v=m===0?Number.POSITIVE_INFINITY:A(n,g,m)*y,T=qs,k=0;for(;k<=o;){const R=i.getBlock(h,p,g);if(Jb(R))return{x:h,y:p,z:g,id:R,face:T,distance:k};E<P&&E<v?(k=E,h+=_,E+=M,T=_>0?$f:Yf):P<v?(k=P,p+=f,P+=w,T=f>0?po:qs):(k=v,g+=m,v+=y,T=m>0?mo:Qi)}return null}function Qb(i,e,t,n,s){const r=Math.max(n.x,Math.min(i,n.x+1)),a=Math.max(n.y,Math.min(e,n.y+1)),o=Math.max(n.z,Math.min(t,n.z+1));return Math.hypot(i-r,t-o)<=s&&Math.abs(e-a)<=s}function jb(i,e,t){const n=t.x-e.x,s=t.y-e.y,r=t.z-e.z,a=Math.hypot(n,s,r);return a===0?!0:Jf(i,e.x,e.y,e.z,n,s,r,a)===null}const ey=32,ty=40,ny=8,iy=1,sy=6,ry=.55,ay=1.45;function oy(i){return 1.1+i.size.w/2}function ly(i,e,t){return i.damage<=0&&!i.ranged?!1:i.category==="hostile"?e.isNight||e.light<ny:i.category==="neutral"?t:!1}function cy(i){return i.ranged?i.ranged.range:oy(i)}function uy(i,e,t){const n=i.def,s=i.provoked>0,r=i.hurtTime>0;if(e.playerAlive&&ly(n,e,s)){const a=i.state==="approach"||i.state==="attack",o=a?ty:ey;if(e.distance<=o&&(e.canSee||a))return{state:e.distance<=cy(n)&&e.canSee?"attack":"approach"}}if(n.category==="passive"&&e.playerAlive){const a=n.fleeRadius??sy;if(r||i.state==="flee"&&i.stateTime<3&&e.distance<a*2)return{state:"flee",duration:3}}return i.state==="flee"||i.state==="approach"||i.state==="attack"?{state:"idle",duration:t.range(1,3)}:i.stateTime<i.stateDuration?{state:i.state}:i.state==="idle"?{state:"wander",heading:t.range(-Math.PI,Math.PI),duration:t.range(2,5)}:{state:"idle",duration:t.range(1,4)}}function hy(i,e){e.state!==i.state&&(i.state=e.state,i.stateTime=0),e.heading!==void 0&&(i.heading=e.heading),e.duration!==void 0&&(i.stateDuration=e.duration)}function dy(i){const e=i.def;switch(i.state){case"wander":return e.speed*ry;case"flee":return e.speed*ay;case"approach":return e.hostileSpeed;case"attack":return e.ranged?0:e.hostileSpeed*.5;default:return 0}}const Ot={OCEAN:0,BEACH:1,PLAINS:2,FOREST:3,DESERT:4,MOUNTAINS:5,SNOW_TAIGA:6},Xa=[{id:Ot.OCEAN,name:"ocean",topBlock:C.SAND,fillerBlock:C.SAND,fillerDepth:3,tree:"none",treeAttempts:0,grassDensity:0,flowerDensity:0,cactusDensity:0,boulderChance:0,campChance:0,snow:!1},{id:Ot.BEACH,name:"beach",topBlock:C.SAND,fillerBlock:C.SAND,fillerDepth:3,tree:"none",treeAttempts:0,grassDensity:0,flowerDensity:0,cactusDensity:0,boulderChance:.01,campChance:.004,snow:!1},{id:Ot.PLAINS,name:"plains",topBlock:C.GRASS,fillerBlock:C.DIRT,fillerDepth:3,tree:"sable",treeAttempts:2,grassDensity:.14,flowerDensity:.02,cactusDensity:0,boulderChance:.006,campChance:.006,snow:!1},{id:Ot.FOREST,name:"forest",topBlock:C.GRASS,fillerBlock:C.DIRT,fillerDepth:3,tree:"sable",treeAttempts:11,grassDensity:.18,flowerDensity:.03,cactusDensity:0,boulderChance:.01,campChance:.005,snow:!1},{id:Ot.DESERT,name:"desert",topBlock:C.SAND,fillerBlock:C.SAND,fillerDepth:4,tree:"dune",treeAttempts:1,grassDensity:0,flowerDensity:0,cactusDensity:.012,boulderChance:.004,campChance:.008,snow:!1},{id:Ot.MOUNTAINS,name:"mountains",topBlock:C.STONE,fillerBlock:C.STONE,fillerDepth:3,tree:"pine",treeAttempts:2,grassDensity:.03,flowerDensity:.004,cactusDensity:0,boulderChance:.03,campChance:.002,snow:!0},{id:Ot.SNOW_TAIGA,name:"snow_taiga",topBlock:C.SNOW_GRASS,fillerBlock:C.DIRT,fillerDepth:3,tree:"pine",treeAttempts:6,grassDensity:.04,flowerDensity:.004,cactusDensity:0,boulderChance:.012,campChance:.003,snow:!0}];function Ps(i){return Xa[i]??Xa[Ot.PLAINS]}const fy=24,py=48,my=72,gy=24,_y=11;function Qf(i,e,t,n,s){const r=i.getSkyLight(e,t,n);return Math.max(i.getBlockLight(e,t,n),s?Math.max(0,r-_y):r)}function xy(i){let e=0,t=0;for(const n of i)n.def.category==="hostile"?t++:e++;return{passive:e,hostile:t,total:i.length}}function vy(i,e,t){return Xa[i.getBiome(e,t)]?.name??""}function by(i,e,t,n,s){const r=Math.ceil(e.size.h);for(let a=0;a<r;a++){const o=i.getBlock(t,n+a,s);if(rn(o)||Ir(o))return!1}return rn(i.getBlock(t,n-1,s))}function yy(i,e,t,n,s,r){return n<e.minY||n>e.maxY||!e.spawnBiome.includes("*")&&!e.spawnBiome.includes(vy(i,t,s))||!by(i,e,t,n,s)?!1:Qf(i,t,n,s,r)<=e.spawnLightMax}function My(i,e,t,n){const s=t.range(0,Math.PI*2),r=t.range(fy,py),a=Math.floor(e.x+Math.cos(s)*r),o=Math.floor(e.z+Math.sin(s)*r);if(!i.isBlockLoaded(a,o))return null;const l=i.highestSolidY(a,o)+1;if(!n)return{x:a,y:l,z:o};const c=Math.min(l-4,Ye-2);if(c<=4)return null;for(let u=0;u<6;u++){const d=t.intRange(4,c);if(!rn(i.getBlock(a,d,o))&&rn(i.getBlock(a,d-1,o)))return{x:a,y:d,z:o}}return null}function Sy(i,e,t,n,s,r=Nr){if(n.total>=vb)return null;const a=n.hostile<bb,o=n.passive<yb,l=r.filter(h=>h.category==="hostile"?a:o);if(l.length===0)return null;const c=l[s.nextInt(l.length)],u=c.spawnUnderground&&(!c.spawnSurface||s.next()<.5),d=My(i,e,s,u);return!d||c.category==="passive"&&t||!yy(i,c,d.x,d.y,d.z,t)?null:{def:c,x:d.x+.5,y:d.y,z:d.z+.5}}function wy(i,e,t){const n=Math.hypot(i.x-e.x,i.z-e.z);return n>my?!0:i.def.category==="hostile"&&!t&&n>gy}function al(i){return i.model==="wisp"}const Ey=.5,ga=.5,Ty=20,qh=6,Ay=4,Ry=7.5,Yh=48,Cy=1;function Ly(i,e){const t=[];for(const n of i.drops){if(n.chance!==void 0&&e.next()>=n.chance)continue;const s=e.intRange(n.min,n.max);s>0&&t.push({item:n.item,count:s})}return t}class Py{constructor(e){L(this,"entities",[]);L(this,"corpses",[]);L(this,"nextId",1);L(this,"playerHits",new WeakSet);L(this,"spawnTimer",0);L(this,"aiCursor",0);L(this,"spawningEnabled",!0);this.rng=e}create(e,t,n,s){const r={id:this.nextId++,def:e,x:t,y:n,z:s,vx:0,vy:0,vz:0,yaw:this.rng.range(-Math.PI,Math.PI),health:e.health,state:"idle",stateTime:0,stateDuration:this.rng.range(.5,2),heading:0,attackCooldown:0,hurtTime:0,provoked:0,onGround:!1,age:0,walkPhase:0,burnTimer:0};return this.entities.push(r),r}tick(e,t,n,s={}){for(let o=this.corpses.length-1;o>=0;o--)this.corpses[o].deadAge+=n,this.corpses[o].deadAge>.9&&this.corpses.splice(o,1);if(this.spawnTimer+=n,this.spawningEnabled&&this.spawnTimer>=Ey){this.spawnTimer=0;const o=Sy(e,t,e.isNight,xy(this.entities),this.rng);o&&this.create(o.def,o.x,o.y,o.z)}const r=this.entities.length,a=new Set;for(let o=0;o<Math.min(r,Yh);o++)a.add(this.entities[(this.aiCursor+o)%r]);this.aiCursor=r>0?(this.aiCursor+Yh)%r:0;for(let o=this.entities.length-1;o>=0;o--){const l=this.entities[o];if(wy(l,t,e.isNight)){this.entities.splice(o,1);continue}e.isBlockLoaded(Math.floor(l.x),Math.floor(l.z))&&(this.update(e,l,t,n,a.has(l),s),l.health<=0&&this.kill(o,s))}}damage(e,t,n,s){if(e.health<=0||e.hurtTime>ga*.5)return;this.playerHits.add(e),e.health-=t,e.hurtTime=ga,e.provoked=Ty;const r=e.x-n,a=e.z-s,o=Math.hypot(r,a)||1;e.vx=r/o*qh,e.vz=a/o*qh,e.vy=Math.max(e.vy,Ay)}raycast(e,t,n){let s=null;for(const r of this.entities){const a=r.def.size.w/2,o=Iy(e,t,r.x-a,r.y,r.z-a,r.x+a,r.y+r.def.size.h,r.z+a);o===null||o>n||(!s||o<s.distance)&&(s={entity:r,distance:o})}return s}clear(){this.entities.length=0}toJSON(){return this.entities.map(e=>({type:e.def.id,x:e.x,y:e.y,z:e.z,yaw:e.yaw,health:e.health}))}load(e){if(this.clear(),!!Array.isArray(e))for(const t of e){if(!t||typeof t!="object")continue;const n=t,s=Nr.find(a=>a.id===n.type);if(!s||![n.x,n.y,n.z].every(a=>typeof a=="number"&&Number.isFinite(a)))continue;const r=this.create(s,n.x,n.y,n.z);typeof n.yaw=="number"&&(r.yaw=n.yaw),typeof n.health=="number"&&n.health>0&&(r.health=Math.min(s.health,n.health))}}kill(e,t){const[n]=this.entities.splice(e,1);n.deadAge=0,n.hurtTime=1,this.corpses.push(n),t.onKill?.(n,this.playerHits.has(n));for(const s of Ly(n.def,this.rng))t.dropLoot?.(s,n.x,n.y+.5,n.z)}update(e,t,n,s,r,a){const o=t.def;t.age+=s,t.stateTime+=s,t.hurtTime=Math.max(0,t.hurtTime-s),t.provoked=Math.max(0,t.provoked-s),t.attackCooldown=Math.max(0,t.attackCooldown-s);const l=n.x-t.x,c=n.z-t.z,u=Math.hypot(l,n.y-t.y,c);if(r){const _=Math.floor(t.x),f=Math.floor(t.y+o.size.h*.5),m=Math.floor(t.z),M={x:t.x,y:t.y+o.size.h*.85,z:t.z},w={x:n.x,y:n.y+n.eyeHeight,z:n.z},y={distance:u,canSee:u<40&&jb(e,M,w),light:Qf(e,_,f,m,e.isNight),isNight:e.isNight,playerAlive:n.alive};hy(t,uy(t,y,this.rng))}o.burnsInDaylight&&!e.isNight&&e.getSkyLight(Math.floor(t.x),Math.floor(t.y+o.size.h),Math.floor(t.z))>=15&&(t.burnTimer+=s,t.burnTimer>=1&&(t.burnTimer-=1,t.health-=Cy,t.hurtTime=ga));let d=t.heading;(t.state==="approach"||t.state==="attack")&&(d=Math.atan2(l,c)),t.state==="flee"&&(d=Math.atan2(-l,-c));const h=dy(t);if(!(t.hurtTime>ga*.6)){const _=Math.min(1,s*8);t.vx+=(Math.sin(d)*h-t.vx)*_,t.vz+=(Math.cos(d)*h-t.vz)*_}if(h>0&&(t.yaw=d),al(o)){const _=t.state==="approach"||t.state==="attack"?n.y+1:e.highestSolidY(Math.floor(t.x),Math.floor(t.z))+3;t.vy+=(Math.sign(_-t.y)*Math.min(2,Math.abs(_-t.y))-t.vy)*Math.min(1,s*3)}else t.vy=Math.max($c,t.vy+Xs*s);const p=qf(e,t.x,t.y,t.z,t.vx*s,t.vy*s,t.vz*s,{width:o.size.w,height:o.size.h,stepHeight:t.onGround?.55:0});p.hitWall&&p.onGround&&h>0&&!al(o)?t.vy=Ry:p.onGround&&t.vy<0&&(t.vy=0),p.hitCeiling&&t.vy>0&&(t.vy=0),p.inWater&&!al(o)&&(t.vy=Math.max(t.vy,1.5));const g=Math.hypot(p.x-t.x,p.z-t.z);if(t.walkPhase+=g*2.4,t.x=p.x,t.y=p.y,t.z=p.z,t.onGround=p.onGround,t.state==="attack"&&t.attackCooldown<=0&&n.alive){t.attackCooldown=o.ranged?o.ranged.cooldown:iy;const _=Math.hypot(l,c)||1;if(o.ranged){if(o.ranged.damage>0){const f={x:t.x,y:t.y+o.size.h*.85,z:t.z},m={x:n.x-f.x,y:n.y+n.eyeHeight-f.y,z:n.z-f.z};a.shootProjectile?a.shootProjectile(f,m,o.ranged.speed,o.ranged.damage):a.damagePlayer?.(o.ranged.damage,t,l/_,c/_)}}else o.damage>0&&a.damagePlayer?.(o.damage,t,l/_,c/_)}}}function Iy(i,e,t,n,s,r,a,o){let l=0,c=Number.POSITIVE_INFINITY;const u=[[i.x,e.x,t,r],[i.y,e.y,n,a],[i.z,e.z,s,o]];for(const[d,h,p,g]of u){if(Math.abs(h)<1e-12){if(d<p||d>g)return null;continue}let _=(p-d)/h,f=(g-d)/h;if(_>f&&([_,f]=[f,_]),l=Math.max(l,_),c=Math.min(c,f),l>c)return null}return l}function Dy(i){let e=i|0;return e=Math.imul(e^e>>>16,73244475),e=Math.imul(e^e>>>16,73244475),(e^e>>>16)>>>0}function Sr(i,e,t=0){let n=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,2654435769);return n=Math.imul(n^n>>>15,2246822507),n=Math.imul(n^n>>>13,3266489909),(n^n>>>16)>>>0}function Tc(i,e,t,n=0){let s=Math.imul(i|0,668265261)^Math.imul(e|0,374761393)^Math.imul(t|0,461845907)^Math.imul(n|0,2654435769);return s=Math.imul(s^s>>>15,2246822507),s=Math.imul(s^s>>>13,3266489909),(s^s>>>16)>>>0}function Ny(i,e,t=0){return Sr(i,e,t)/4294967296}function $h(i,e,t,n=0){return Tc(i,e,t,n)/4294967296}class ji{constructor(e){L(this,"state");this.state=e>>>0,this.state===0&&(this.state=2654435769)}next(){let e=this.state+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}nextInt(e){return Math.floor(this.next()*e)}range(e,t){return e+this.next()*(t-e)}intRange(e,t){return e+Math.floor(this.next()*(t-e+1))}chance(e){return this.next()<e}pick(e){return e[this.nextInt(e.length)]}shuffle(e){for(let t=e.length-1;t>0;t--){const n=this.nextInt(t+1),s=e[t];e[t]=e[n],e[n]=s}return e}}const nu=[];let jf=0;function lt(i,e,t,n=1,s="table"){const r={type:"shaped",id:`r${jf++}`,pattern:i,key:e,result:{item:t,count:n},station:s};return nu.push(r),r}function Qt(i,e,t=1,n="hand"){const s={type:"shapeless",id:`r${jf++}`,ingredients:i,result:{item:e,count:t},station:n};return nu.push(s),s}for(const i of["log","log_pine","log_dune"])Qt([i],"planks",4,"hand");lt(["P","P"],{P:"planks"},"stick",4,"hand");lt(["PP","PP"],{P:"planks"},"crafting_table",1,"hand");lt(["CCC","C C","CCC"],{C:"cobblestone"},"furnace",1);lt(["PPP","P P","PPP"],{P:"planks"},"chest",1);lt(["P P","PPP","P P"],{P:"planks"},"door_closed",3);lt(["C","S"],{C:"coal",S:"stick"},"torch",4);lt(["C","S"],{C:"charcoal",S:"stick"},"torch",4);lt([" S ","SCS","SSS"],{S:"stick",C:"coal"},"campfire",1);lt(["WWW","PPP"],{W:"wool",P:"planks"},"bed",1);lt(["BB","BB"],{B:"brick"},"bricks",1);lt(["SS","SS"],{S:"stone"},"stone_bricks",4);lt(["SS","SS"],{S:"sandstone"},"sandstone_bricks",4);lt(["SS","SS"],{S:"understone"},"understone_bricks",4);lt(["SS","SS"],{S:"emberstone"},"emberstone_bricks",4);lt(["SS","SS"],{S:"rustrock"},"rustrock_bricks",4);Qt(["cobblestone","tall_grass"],"mossy_stone",1);lt([" D ","DGD"," D "],{D:"ember_dust",G:"glass"},"emberlight",1);lt(["I I"," T ","I I"],{I:"ferrite_ingot",T:"torch"},"ferro_lantern",1);const Uy={pickaxe:{pattern:["MMM"," S "," S "],station:"table"},axe:{pattern:["MM ","MS "," S "],station:"table"},shovel:{pattern:[" M "," S "," S "],station:"hand"},hoe:{pattern:["MM "," S "," S "],station:"table"},sword:{pattern:[" M "," M "," S "],station:"hand"}},ky={wood:"planks",stone:"cobblestone",ferrite:"ferrite_ingot",aurum:"aurum_ingot",aetherite:"aetherite_gem"};for(const[i,e]of Object.entries(ky))for(const[t,n]of Object.entries(Uy))lt(n.pattern,{M:e,S:"stick"},`${i}_${t}`,1,n.station);lt(["I "," I"],{I:"ferrite_ingot"},"ferrite_shears",1);lt(["S T","S T","S T"],{S:"stick",T:"string"},"bow",1);lt(["F","S","H"],{F:"feather",S:"stick",H:"stone_shard"},"arrow",4);const Fy={head:["MMM","M M"],chest:["M M","MMM","MMM"],legs:["MMM","M M","M M"],feet:["M M","M M"]},Oy={leather:"leather",ferrite:"ferrite_ingot",aurum:"aurum_ingot",aetherite:"aetherite_gem"};for(const[i,e]of Object.entries(Oy))for(const[t,n]of Object.entries(Fy))lt(n,{M:e},`${i}_${t}`,1);Qt(["string","leather"],"name_tag",1);Qt(["bone"],"ground_bone",3,"hand");lt(["WWW"],{W:"wheat"},"bread",1,"hand");Qt(["wool","flower_red"],"wool_red",1);Qt(["wool","flower_blue"],"wool_blue",1);Qt(["wool","flower_yellow"],"wool_yellow",1);Qt(["wool","cactus"],"wool_green",1);Qt(["wool","coal"],"wool_black",1);Qt(["cobblestone","flower_red"],"rosestone",2);Qt(["cobblestone","sand"],"palestone",2);lt(["WWW","WWW","WWW"],{W:"wheat"},"straw_bale",1);Qt(["straw_bale"],"wheat",9);lt(["I I"," I "],{I:"ferrite_ingot"},"bucket",1);lt(["CCC","CCC","CCC"],{C:"coal"},"coal_block",1);Qt(["coal_block"],"coal",9);lt(["III","III","III"],{I:"ferrite_ingot"},"ferrite_block",1);Qt(["ferrite_block"],"ferrite_ingot",9);lt(["III","III","III"],{I:"aurum_ingot"},"aurum_block",1);Qt(["aurum_block"],"aurum_ingot",9);lt(["III","III","III"],{I:"copper_ingot"},"copper_block",1);Qt(["copper_block"],"copper_ingot",9);lt(["GGG","GGG","GGG"],{G:"aetherite_gem"},"crystal_block",1);Qt(["crystal_block"],"aetherite_gem",9);const Cr=nu,iu=[{input:"raw_ferrite",output:"ferrite_ingot",count:1,seconds:10},{input:"raw_copper",output:"copper_ingot",count:1,seconds:10},{input:"raw_aurum",output:"aurum_ingot",count:1,seconds:10},{input:"sand",output:"glass",count:1,seconds:10},{input:"clay_ball",output:"brick",count:1,seconds:10},{input:"cobblestone",output:"stone",count:1,seconds:10},{input:"cobbled_understone",output:"understone",count:1,seconds:10},{input:"raw_meat",output:"cooked_meat",count:1,seconds:12},{input:"log",output:"charcoal",count:1,seconds:12},{input:"log_pine",output:"charcoal",count:1,seconds:12},{input:"log_dune",output:"charcoal",count:1,seconds:12}];function _o(i){return iu.find(e=>e.input===i)}const Ka=0,Ac=1,qa=2,By=.5;function zy(){return{kind:"furnace",slots:[null,null,null],burnLeft:0,burnTotal:0,progress:0}}function Rc(i){return i.burnLeft>0}function Gy(i){const e=i.slots[Ka];if(!e)return!1;const t=_o(e.item);if(!t)return!1;const n=i.slots[qa];return n?n.item===t.output&&n.count+t.count<=Dr(n.item):!0}function Hy(i){const e=i.slots[Ka];return e?_o(e.item)?.seconds??0:0}function Zh(i,e){const t=i[e];t&&(i[e]=t.count>1?{item:t.item,count:t.count-1}:null)}function Vy(i,e){const t=Gy(i);if(i.burnLeft<=0&&t){const a=i.slots[Ac],o=a?jc(a.item):0;o>0&&(Zh(i.slots,Ac),i.burnLeft=o,i.burnTotal=o)}if(i.burnLeft<=0){i.progress=Math.max(0,i.progress-e*2);return}if(i.burnLeft=Math.max(0,i.burnLeft-e),!t){i.progress=0;return}i.progress+=e;const n=i.slots[Ka],s=n?_o(n.item):void 0;if(!s||i.progress<s.seconds)return;i.progress=0,Zh(i.slots,Ka);const r=i.slots[qa];i.slots[qa]=r?{item:r.item,count:r.count+s.count}:{item:s.output,count:s.count}}function Wy(i,e){const t=Rc(i);let n=Math.max(0,e);for(;n>1e-9;){const r=Math.min(n,By);Vy(i,r),n-=r}const s=Rc(i);return{lit:s,changed:s!==t}}function Xy(i,e){return i===Ac?jc(e.item)>0:i===qa?!1:_o(e.item)!==void 0}function Ky(i){const e=i.burnTotal>0?Math.round(i.burnLeft/i.burnTotal*100):0,t=Hy(i),n=t>0?Math.round(i.progress/t*100):0;return{lit:Rc(i),fuel:e,smelt:n}}const ep=27;function qy(i){if(!i||typeof i!="object")return null;const e=i;if(typeof e.item!="string"||typeof e.count!="number"||e.count<=0)return null;const t={item:e.item,count:Math.floor(e.count)};return typeof e.durability=="number"&&(t.durability=e.durability),t}function Jh(i,e){const t=Array.isArray(i)?i:[],n=[];for(let s=0;s<e;s++)n.push(qy(t[s]));return n}function ol(i){return typeof i=="number"&&Number.isFinite(i)&&i>0?i:0}function ll(i,e,t){return`${i},${e},${t}`}function Yy(i){return i==="furnace"?zy():{kind:"chest",slots:new Array(ep).fill(null)}}class Ya{constructor(){L(this,"states",new Map)}get size(){return this.states.size}get(e,t,n){return this.states.get(ll(e,t,n))}open(e,t,n,s){const r=ll(t,n,s),a=this.states.get(r);if(a&&a.kind===e)return a;const o=Yy(e);return this.states.set(r,o),o}remove(e,t,n){const s=ll(e,t,n),r=this.states.get(s);return r?(this.states.delete(s),r.slots.filter(a=>a!==null)):[]}*furnaces(){for(const[e,t]of this.states){if(t.kind!=="furnace")continue;const[n,s,r]=e.split(",").map(Number);yield[n,s,r,t]}}toJSON(){return[...this.states.entries()].sort(([e],[t])=>e<t?-1:e>t?1:0).map(([e,t])=>({key:e,state:JSON.parse(JSON.stringify(t))}))}static fromJSON(e){const t=new Ya;if(!Array.isArray(e))return t;for(const n of e){if(!n||typeof n!="object")continue;const{key:s,state:r}=n;if(typeof s!="string"||!/^-?\d+,-?\d+,-?\d+$/.test(s)||!r||typeof r!="object")continue;const a=r;a.kind==="chest"?t.states.set(s,{kind:"chest",slots:Jh(a.slots,ep)}):a.kind==="furnace"&&t.states.set(s,{kind:"furnace",slots:Jh(a.slots,3),burnLeft:ol(a.burnLeft),burnTotal:ol(a.burnTotal),progress:ol(a.progress)})}return t}}const $y=.4,Zy=.75,Qh=.125;function Jy(i,e){const t=pt(i);if(t.drops==="none")return[];if(t.drops==="self"){const s=tu(i);return s?[{item:s,count:1}]:[]}const n=[];for(const s of t.drops){if(s.chance!==void 0&&e.next()>=s.chance)continue;const r=e.intRange(s.min,s.max);r>0&&Ji(s.item)&&n.push({item:s.item,count:r})}return n}class Qy{constructor(){L(this,"drops",[])}spawn(e,t,n,s,r=2.5,a=$y){if(e.count<=0)return;const o={item:e.item,count:e.count,x:t,y:n,z:s,vy:r,age:0,pickupDelay:a};e.durability!==void 0&&(o.durability=e.durability),this.drops.push(o)}tick(e,t,n,s){for(const r of this.drops)r.age+=t,r.pickupDelay=Math.max(0,r.pickupDelay-t),!(n&&r.pickupDelay<=0&&this.attract(r,n,t))&&this.fall(e,r,t);this.merge();for(let r=this.drops.length-1;r>=0;r--){const a=this.drops[r];if(a.age>=Mb){this.drops.splice(r,1);continue}if(!n||a.pickupDelay>0)continue;const o=a.x-n.x,l=a.y-(n.y+Ha/2),c=a.z-n.z;if(o*o+l*l+c*c>zh*zh)continue;const u={item:a.item,count:a.count};a.durability!==void 0&&(u.durability=a.durability);const d=s(u);d?a.count=d.count:this.drops.splice(r,1)}}clear(){this.drops.length=0}attract(e,t,n){const s=t.x-e.x,r=t.y+Ha/2-e.y,a=t.z-e.z,o=Math.hypot(s,r,a);if(o>Cb||o<1e-6)return!1;const l=Math.min(o,Lb*n)/o;return e.x+=s*l,e.y+=r*l,e.z+=a*l,e.vy=0,!0}fall(e,t,n){t.vy=Math.max($c,t.vy+Xs*n);const s=t.y+t.vy*n,r=Math.floor(s-Qh);if(t.vy<=0&&rn(e.getBlock(Math.floor(t.x),r,Math.floor(t.z)))){t.y=r+1+Qh,t.vy=0;return}t.y=s}merge(){for(let e=0;e<this.drops.length;e++){const t=this.drops[e];if(!(Ks(t.item)>0))for(let n=this.drops.length-1;n>e;n--){const s=this.drops[n];if(s.item!==t.item||Math.hypot(t.x-s.x,t.y-s.y,t.z-s.z)>Zy)continue;const r=Dr(t.item)-t.count;if(r<=0)break;const a=Math.min(r,s.count);t.count+=a,t.age=Math.min(t.age,s.age),s.count-=a,s.count<=0&&this.drops.splice(n,1)}}}}const jy=4,eM=.6,tM=.25,nM=.3,iM={tree_sable:{log:C.LOG,leaves:C.LEAVES,shape:"round",minTrunk:4,maxTrunk:5},tree_pine:{log:C.LOG_PINE,leaves:C.LEAVES_PINE,shape:"cone",minTrunk:6,maxTrunk:8},tree_dune:{log:C.LOG_DUNE,leaves:C.LEAVES_DUNE,shape:"flat",minTrunk:3,maxTrunk:4}};function su(i){const e=pt(i).growth;return e!==void 0&&e.crop==="wheat"}function sM(i,e,t,n,s=jy){for(let r=0;r<=1;r++)for(let a=-s;a<=s;a++)for(let o=-s;o<=s;o++)if(i.getBlock(e+o,t+r,n+a)===C.WATER)return!0;return!1}function rM(i,e,t,n){const s=i.getBlock(e,t,n);if(s!==C.FARMLAND&&s!==C.FARMLAND_WET)return s;if(rn(i.getBlock(e,t+1,n)))return i.setBlock(e,t,n,C.DIRT),C.DIRT;const r=sM(i,e,t,n)?C.FARMLAND_WET:C.FARMLAND;return r!==s&&i.setBlock(e,t,n,r),r}function ru(i,e,t,n,s=1){let r=i.getBlock(e,t,n),a=!1;for(let o=0;o<s;o++){const l=pt(r).growth?.next;if(l==null)break;r=l,a=!0}return a&&i.setBlock(e,t,n,r),a}function aM(i,e,t,n,s){return!su(i.getBlock(e,t,n))||i.getBlock(e,t-1,n)!==C.FARMLAND_WET||s.next()>=eM?!1:ru(i,e,t,n)}function hr(i,e,t,n,s){if(t<1||t>=Ye)return;const r=i.getBlock(e,t,n);(r===C.AIR||r===C.TALL_GRASS||pt(r).render==="cross")&&i.setBlock(e,t,n,s)}function tp(i,e,t,n,s){const r=pt(i.getBlock(e,t,n)),a=r.saplingOf?iM[r.saplingOf]:void 0;if(!a)return!1;const o=s.intRange(a.minTrunk,a.maxTrunk);if(t+o+3>=Ye)return!1;for(let c=1;c<=o+1;c++){const u=i.getBlock(e,t+c,n);if(u!==C.AIR&&pt(u).render!=="cross")return!1}i.setBlock(e,t,n,a.log);for(let c=1;c<o;c++)i.setBlock(e,t+c,n,a.log);const l=t+o;if(a.shape==="round")for(let c=-2;c<=1;c++){const u=c<=-1?2:1;for(let d=-u;d<=u;d++)for(let h=-u;h<=u;h++)u===2&&Math.abs(d)===2&&Math.abs(h)===2||hr(i,e+d,l+c,n+h,a.leaves)}else if(a.shape==="cone"){let c=0;for(let u=l;u>=t+2;u--){for(let d=-c;d<=c;d++)for(let h=-c;h<=c;h++)Math.abs(d)+Math.abs(h)>c+1||hr(i,e+d,u,n+h,a.leaves);c=(c+1)%3}}else{for(let c=-2;c<=2;c++)for(let u=-2;u<=2;u++)Math.abs(c)===2&&Math.abs(u)===2||hr(i,e+c,l,n+u,a.leaves);for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++)hr(i,e+c,l+1,n+u,a.leaves)}return hr(i,e,l+1,n,a.leaves),!0}function oM(i,e,t,n,s){const r=i.getBlock(e,t,n);return su(r)||r===C.DEWBERRY_EMPTY?ru(i,e,t,n,s.intRange(1,2)):pt(r).saplingOf?s.next()<.45?tp(i,e,t,n,s):!0:!1}function lM(i,e,t,n,s){const r=i.getBlock(e,t,n);if(r===C.FARMLAND||r===C.FARMLAND_WET){rM(i,e,t,n);return}if(su(r)){aM(i,e,t,n,s);return}if(r===C.DEWBERRY_EMPTY){s.next()<nM&&ru(i,e,t,n);return}pt(r).saplingOf&&s.next()<tM&&tp(i,e,t,n,s)}const cM={[Yf]:[1,0,0],[$f]:[-1,0,0],[qs]:[0,1,0],[po]:[0,-1,0],[Qi]:[0,0,1],[mo]:[0,0,-1]},uM={farmland_wet:"farmland"};function hM(i){return i==="seeds"?C.WHEAT_0:i==="water_bucket"?C.WATER:eu(i)?Rr(i):-1}function np(i){return Nb.has(i)}function ip(i){if(i.id!==C.AIR&&np(i.id))return{x:i.x,y:i.y,z:i.z};const[e,t,n]=cM[i.face]??[0,1,0];return{x:i.x+e,y:i.y+t,z:i.z+n}}function dM(i,e){const t=Df/2;return i.x<e.x+t&&i.x+1>e.x-t&&i.z<e.z+t&&i.z+1>e.z-t&&i.y<e.y+Ha&&i.y+1>e.y}function fM(i){const e=pt(i).name;return uM[e]??e}function sp(i,e,t){const n=pt(t),s=i.getBlock(e.x,e.y-1,e.z);return Db.has(t)&&t!==C.DEWBERRY_EMPTY?s===C.FARMLAND||s===C.FARMLAND_WET?null:"wrong-soil":n.plantedOn?n.plantedOn.includes(fM(s))?null:"wrong-soil":n.needsSupport&&!rn(s)?"no-support":null}function pM(i,e,t,n){const s=hM(t);if(s<0||s===C.AIR)return{ok:!1,reason:"not-placeable"};const r=ip(e);if(r.y<1||r.y>=Ye)return{ok:!1,reason:"out-of-world"};if(!np(i.getBlock(r.x,r.y,r.z)))return{ok:!1,reason:"occupied"};const a=sp(i,r,s);if(a)return{ok:!1,reason:a};if(rn(s)&&dM(r,n))return{ok:!1,reason:"player"};i.setBlock(r.x,r.y,r.z,s);const o=t==="water_bucket"?{item:"bucket",count:1}:null;return{ok:!0,x:r.x,y:r.y,z:r.z,blockId:s,give:o}}function mM(i,e,t){if(gi(t)?.kind==="hoe"){const n=i.getBlock(e.x,e.y+1,e.z);return(e.id===C.GRASS||e.id===C.DIRT)&&!rn(n)?(i.setBlock(e.x,e.y,e.z,C.FARMLAND),{ok:!0,x:e.x,y:e.y,z:e.z,consume:!1,give:null,wear:1}):{ok:!1}}if(t==="bucket"){const n=ip(e);return i.getBlock(n.x,n.y,n.z)!==C.WATER?{ok:!1}:(i.setBlock(n.x,n.y,n.z,C.AIR),{ok:!0,...n,consume:!0,give:{item:"water_bucket",count:1},wear:0})}return{ok:!1}}function gM(i,e,t){const n=i.getBlock(t.x,t.y,t.z);switch(pt(n).interactive){case"door":{const s=n===C.DOOR_CLOSED;return i.setBlock(t.x,t.y,t.z,s?C.DOOR_OPEN:C.DOOR_CLOSED),{kind:"door",open:s}}case"crafting":return{kind:"crafting"};case"chest":return{kind:"container",state:e.open("chest",t.x,t.y,t.z),at:t};case"furnace":return{kind:"container",state:e.open("furnace",t.x,t.y,t.z),at:t};case"fume":return{kind:"fume",at:t};case"bed":{const s={x:t.x+.5,y:t.y+1,z:t.z+.5};return i.isNight?(i.skipToMorning(),{kind:"bed",slept:!0,spawn:s}):{kind:"bed",slept:!1,spawn:s}}default:return null}}function _M(i,e,t,n){const s=[];let r=t+1;for(let a=0;a<8;a++,r++){const o=i.getBlock(e,r,n),l=pt(o);if(!l.needsSupport&&!l.plantedOn||!sp(i,{x:e,y:r,z:n},o))break;i.setBlock(e,r,n,C.AIR),s.push({x:e,y:r,z:n,id:o})}return s}const cl=["head","chest","legs","feet"],xM=20;function vM(i,e,t){if(i<=0||t<=0)return 0;const n=Math.max(i/5,i-t/(e+8));return t*(Math.max(0,Math.min(xM,n))/25)}class $a{constructor(){L(this,"slots",cl.map(()=>null))}get points(){let e=0;for(const t of this.slots)t&&(e+=ma(t.item)?.points??0);return e}get toughness(){let e=0;for(const t of this.slots)t&&(e+=ma(t.item)?.toughness??0);return e}accepts(e,t){return ma(t.item)?.slot===cl[e]}wear(){for(let e=0;e<this.slots.length;e++){const t=this.slots[e];if(!t)continue;const n=Ks(t.item);if(n<=0)continue;const s=(t.durability??n)-1;this.slots[e]=s<=0?null:{item:t.item,count:1,durability:s}}}clear(){for(let e=0;e<this.slots.length;e++)this.slots[e]=null}toJSON(){return{slots:this.slots.map(e=>e?e.durability===void 0?{item:e.item,count:1}:{item:e.item,count:1,durability:e.durability}:null)}}static fromJSON(e){const t=new $a;if(!e||typeof e!="object")return t;const n=e.slots;if(!Array.isArray(n))return t;for(let s=0;s<t.slots.length;s++){const r=n[s];if(!r||typeof r.item!="string")continue;const a=ma(r.item);if(!a||a.slot!==cl[s])continue;const o=typeof r.durability=="number"&&Number.isFinite(r.durability)?Math.max(1,Math.min(a.durability,Math.floor(r.durability))):void 0;t.slots[s]=o===void 0?{item:r.item,count:1}:{item:r.item,count:1,durability:o}}return t}}function Cc(i,e,t){return Number.isFinite(i)?Math.max(e,Math.min(t,Math.floor(i))):e}function ul(i){const e=Ji(i);return e?e.tool?_b:e.stackSize:Zc}function Un(i,e,t){const n=Ks(i);if(n<=0)return{item:i,count:e};const s=t===void 0?n:Cc(t,1,n);return{item:i,count:e,durability:s}}function jh(i){return Un(i.item,i.count,i.durability)}class Za{constructor(){L(this,"slots");L(this,"hotbarIndex");this.slots=new Array(gb).fill(null),this.hotbarIndex=0}get selected(){return this.slots[this.hotbarIndex]??null}get selectedIndex(){return this.hotbarIndex}set selectedIndex(e){this.hotbarIndex=Cc(e,0,Jt-1)}add(e){if(!Number.isFinite(e.count)||e.count<=0)return null;const t=ul(e.item),n=Ks(e.item)>0;let s=Math.floor(e.count);if(!n)for(let r=0;r<this.slots.length&&s>0;r++){const a=this.slots[r];if(!a||a.item!==e.item)continue;const o=t-a.count;if(o<=0)continue;const l=Math.min(o,s);this.slots[r]={item:a.item,count:a.count+l},s-=l}for(let r=0;r<this.slots.length&&s>0;r++){if(this.slots[r]!==null)continue;const a=Math.min(t,s);this.slots[r]=Un(e.item,a,e.durability),s-=a}return s<=0?null:Un(e.item,s,e.durability)}removeAt(e,t){const n=this.stackAt(e);if(!n||!Number.isFinite(t)||t<=0)return null;const s=Math.min(Math.floor(t),n.count);return s<=0?null:(this.slots[e]=s===n.count?null:Un(n.item,n.count-s,n.durability),Un(n.item,s,n.durability))}swap(e,t){if(!this.inBounds(e)||!this.inBounds(t)||e===t)return!1;const n=this.slots[e];return this.slots[e]=this.slots[t],this.slots[t]=n,!0}split(e){const t=this.stackAt(e);if(!t||t.count<2)return null;let n=-1;for(let a=0;a<this.slots.length;a++)if(a!==e&&this.slots[a]===null){n=a;break}if(n<0)return null;const s=Math.floor(t.count/2),r=Un(t.item,s,t.durability);return this.slots[e]=Un(t.item,t.count-s,t.durability),this.slots[n]=r,r}moveTo(e,t){if(!this.inBounds(e)||!this.inBounds(t)||e===t)return!1;const n=this.slots[e];if(!n)return!1;const s=this.slots[t];if(!s)return this.slots[t]=jh(n),this.slots[e]=null,!0;if(s.item!==n.item)return!1;const r=ul(s.item)-s.count;if(r<=0)return!1;const a=Math.min(r,n.count);return this.slots[t]=Un(s.item,s.count+a,s.durability),this.slots[e]=a===n.count?null:Un(n.item,n.count-a,n.durability),!0}count(e){let t=0;for(const n of this.slots)n&&n.item===e&&(t+=n.count);return t}consume(e,t){if(!Number.isFinite(t))return!1;const n=Math.floor(t);if(n<=0)return!0;if(this.count(e)<n)return!1;let s=n;for(let r=0;r<this.slots.length&&s>0;r++){const a=this.slots[r];if(!a||a.item!==e)continue;const o=Math.min(a.count,s);this.slots[r]=o===a.count?null:Un(a.item,a.count-o,a.durability),s-=o}return!0}damage(e,t=1){const n=this.stackAt(e);if(!n||!Number.isFinite(t)||t<=0)return!1;const s=Ks(n.item);if(s<=0)return!1;const r=(n.durability??s)-Math.floor(t);return r<=0?(this.slots[e]=null,!0):(this.slots[e]={item:n.item,count:n.count,durability:r},!1)}toJSON(){return{slots:this.slots.map(e=>e?jh(e):null),hotbarIndex:this.hotbarIndex}}static fromJSON(e){const t=new Za,n=Array.isArray(e?.slots)?e.slots:[];for(let s=0;s<t.slots.length;s++){const r=n[s];if(!r||typeof r.item!="string"||typeof r.count!="number")continue;const a=Math.min(Math.floor(r.count),ul(r.item));if(a<=0)continue;const o=typeof r.durability=="number"?r.durability:void 0;t.slots[s]=Un(r.item,a,o)}return t.hotbarIndex=Cc(e?.hotbarIndex??0,0,Jt-1),t}stackAt(e){return this.inBounds(e)?this.slots[e]:null}inBounds(e){return Number.isInteger(e)&&e>=0&&e<this.slots.length}}const bM=[{item:"bread",min:1,max:3,chance:.9},{item:"coal",min:2,max:6,chance:.8},{item:"stick",min:3,max:8,chance:.7},{item:"arrow",min:4,max:10,chance:.5},{item:"leather",min:1,max:2,chance:.4},{item:"ferrite_ingot",min:1,max:2,chance:.25},{item:"apple",min:1,max:2,chance:.35},{item:"torch",min:2,max:4,chance:.3}];function yM(i){const e=[];for(const t of bM){if(i.next()>=t.chance)continue;const n=i.intRange(t.min,t.max);n>0&&e.push({item:t.item,count:n})}return e}const MM=.3,SM=5,wM=.25;class EM{constructor(){L(this,"list",[])}get count(){return this.list.length}shoot(e,t,n,s,r=!1){const a=Math.hypot(t.x,t.y,t.z)||1,o={x:e.x,y:e.y,z:e.z,vx:t.x/a*n,vy:t.y/a*n,vz:t.z/a*n,damage:s,life:SM,hostile:r};return this.list.push(o),o}tick(e,t,n){const s=[];for(let r=this.list.length-1;r>=0;r--){const a=this.list[r];if(a.life-=t,a.life<=0){this.list.splice(r,1);continue}a.vy+=Xs*MM*t;let o=Math.hypot(a.vx,a.vy,a.vz)*t;const l=Math.hypot(a.vx,a.vy,a.vz)||1,c={x:a.vx/l,y:a.vy/l,z:a.vz/l};let u=null;for(;o>0&&!u;){const d=Math.min(wM,o);if(o-=d,n(a,c,d)){u={x:a.x,y:a.y,z:a.z,blocked:!1};break}a.x+=c.x*d,a.y+=c.y*d,a.z+=c.z*d,rn(e.getBlock(Math.floor(a.x),Math.floor(a.y),Math.floor(a.z)))&&(u={x:a.x,y:a.y,z:a.z,blocked:!0})}u&&(s.push(u),this.list.splice(r,1))}return s}clear(){this.list.length=0}}const ed=1.5,TM=5;function rp(i,e){const t=pt(i);if(t.hardness<0)return"unbreakable";const n=e?gi(e):void 0,s=!!n&&t.tool!==null&&n.kind===t.tool;return s&&n.tier<t.tier?"blocked":s?"fast":"slow"}function ap(i,e){return pt(i).tier<=0?!0:rp(i,e)==="fast"}function AM(i,e){const t=pt(i),n=rp(i,e);if(n==="unbreakable"||n==="blocked")return Number.POSITIVE_INFINITY;if(t.hardness===0)return 0;if(n==="fast"){const r=gi(e??"")?.efficiency??1;return t.hardness*ed/r}const s=ap(i,e)?ed:TM;return t.hardness*s}function RM(i,e){return!e||!gi(e)?0:pt(i).hardness>0?1:0}class CM{constructor(){L(this,"target",null);L(this,"progress",0);L(this,"blocked",!1)}reset(){this.target=null,this.progress=0,this.blocked=!1}tick(e,t,n,s,r){if(!t)return this.reset(),null;const a=e.getBlock(t.x,t.y,t.z);this.target!==null&&this.target.x===t.x&&this.target.y===t.y&&this.target.z===t.z&&this.target.id===a||(this.target={x:t.x,y:t.y,z:t.z,id:a},this.progress=0,this.blocked=!1);const o=r&&pt(a).hardness>=0?0:AM(a,n);if(!Number.isFinite(o)){const l=!this.blocked;return this.blocked=!0,l?{kind:"blocked",x:t.x,y:t.y,z:t.z,id:a}:null}return this.progress=o<=0?1:this.progress+s/o,this.progress<1?null:(e.setBlock(t.x,t.y,t.z,0),this.reset(),{kind:"broken",x:t.x,y:t.y,z:t.z,id:a,harvest:!r&&ap(a,n),wear:r?0:RM(a,n)})}}const LM=10,PM=50,IM=100;class DM{constructor(e){L(this,"blocks",0);L(this,"kills",0);L(this,"days",0);L(this,"startTicks",0);this.dayTicks=e}reset(e=0){this.blocks=0,this.kills=0,this.days=0,this.startTicks=e}blockBroken(){this.blocks++}kill(){this.kills++}update(e){this.days=Math.max(0,Math.floor((e-this.startTicks)/this.dayTicks))}get value(){return this.blocks*LM+this.kills*PM+this.days*IM}}const td=89*Math.PI/180,hl=1e-6,dl=Math.PI*2;function NM(i){return((i+Math.PI)%dl+dl)%dl-Math.PI}function UM(i){return Math.min(td,Math.max(-td,i))}function _a(i,e,t,n){const s=1-Math.pow(t,n*Ar);return i+(e-i)*s}class kM{constructor(e,t,n={}){L(this,"state");L(this,"canFly");this.world=e,this.canFly=n.canFly??!1,this.state={position:{x:t.x,y:t.y,z:t.z},velocity:{x:0,y:0,z:0},yaw:0,pitch:0,onGround:!1,inWater:!1,flying:!1,sprinting:!1}}spawnAt(e){const{position:t,velocity:n}=this.state;t.x=e.x,t.y=e.y,t.z=e.z,n.x=0,n.y=0,n.z=0,this.state.onGround=!1,this.state.inWater=!1,this.state.flying=!1,this.state.sprinting=!1}look(e,t){this.state.yaw=NM(this.state.yaw+e),this.state.pitch=UM(this.state.pitch+t)}eyePosition(){const{x:e,y:t,z:n}=this.state.position;return{x:e,y:t+lb,z:n}}lookDirection(){const{yaw:e,pitch:t}=this.state,n=Math.cos(t);return{x:-Math.sin(e)*n,y:Math.sin(t),z:-Math.cos(e)*n}}move(e,t){if(!(t>0))return;let n=t;for(;n>hl;){const s=Math.min(n,Rb);this.step(e,s),n-=s}}step(e,t){const n=this.state,{position:s,velocity:r}=n;if(this.world.isBlockLoaded&&!this.world.isBlockLoaded(Math.floor(s.x),Math.floor(s.z))){r.x=0,r.y=0,r.z=0;return}n.flying=this.canFly&&e.fly;let a=e.forward,o=e.strafe;const l=Math.hypot(a,o);l>1&&(a/=l,o/=l),n.sprinting=e.sprint&&a>0&&!e.sneak&&!n.inWater;let c=cb;n.flying?c=kh:n.inWater?c=pa:n.sprinting&&(c=ub),e.sneak&&!n.flying&&(c*=Eb);const u=Math.sin(n.yaw),d=Math.cos(n.yaw),h=(-u*a+d*o)*c,p=(-d*a-u*o)*c;let g=Tb;if(n.flying||n.onGround?g=Fh:n.inWater&&(g=nl),r.x=_a(r.x,h,g,t),r.z=_a(r.z,p,g,t),n.flying){const w=(e.jump?1:0)-(e.sneak?1:0);r.y=_a(r.y,w*kh,Fh,t)}else n.inWater?(r.y+=Xs*Ab*t,e.jump&&(r.y=_a(r.y,pa,nl,t)),r.y*=Math.pow(nl,t*Ar),r.y=Math.min(pa,Math.max(-pa,r.y))):(e.jump&&n.onGround&&(r.y=hb,n.onGround=!1),r.y+=Xs*t,r.y*=Math.pow(db,t*Ar),r.y=Math.max($c,r.y));const _=r.x*t,f=r.y*t,m=r.z*t,M=qf(this.world,s.x,s.y,s.z,_,f,m,{stepHeight:n.onGround&&!n.flying?Nf:0});Math.abs(M.x-s.x)+hl<Math.abs(_)&&(r.x=0),Math.abs(M.z-s.z)+hl<Math.abs(m)&&(r.z=0),(M.onGround&&r.y<0||M.hitCeiling&&r.y>0)&&(r.y=0),s.x=M.x,s.y=M.y,s.z=M.z,n.onGround=M.onGround,n.inWater=M.inWater}}const nd=1,FM=5,OM=2,id=1,BM=1,sd=4,zM=17,rd=4,GM=3,fl=4,HM=.01,VM=.05,WM=.2,pl=5,XM=-16;function Ai(i,e,t){return Math.min(t,Math.max(e,i))}function dr(i,e){return typeof i=="number"&&Number.isFinite(i)?i:e}function KM(i){return i<=Oh?0:Math.ceil((i-Oh)*fb)}class Ja{constructor(){L(this,"health",Wi);L(this,"hunger",Xi);L(this,"saturation",pl);L(this,"air",Yi);L(this,"exhaustion",0);L(this,"armorPoints",0);L(this,"armorToughness",0);L(this,"lastDamage",null);L(this,"peakY",null);L(this,"drownTimer",0);L(this,"starveTimer",0);L(this,"regenTimer",0)}get dead(){return this.health<=0}damage(e,t){if(this.dead||e<=0)return{amount:0,source:t,died:!1};const n=t==="mob"||t==="fall"?vM(this.armorPoints,this.armorToughness,e):0,s=Math.round((e-n)*10)/10;this.health=Math.max(0,this.health-s),this.lastDamage=t;const r={amount:s,source:t,died:this.dead};return n>0&&(r.absorbed=n),r}heal(e){this.dead||(this.health=Ai(this.health+e,0,Wi))}canEat(e){return!this.dead&&Va(e)!==void 0&&this.hunger<Xi}eat(e){const t=Va(e);return!t||!this.canEat(e)?!1:(this.hunger=Ai(this.hunger+t.hunger,0,Xi),this.saturation=Ai(this.saturation+t.saturation,0,this.hunger),!0)}addExhaustion(e){for(this.exhaustion+=e;this.exhaustion>=fl;)this.exhaustion-=fl,this.saturation>0?this.saturation=Math.max(0,this.saturation-1):this.hunger=Math.max(0,this.hunger-1)}tick(e,t){const n=[];if(this.dead||e<=0)return n;const s=a=>{a.amount>0&&n.push(a)};if(t.y<XM)return s(this.damage(this.health,"void")),n;if(t.flying||t.inWater?this.peakY=null:t.onGround?(this.peakY!==null&&s(this.damage(KM(this.peakY-t.y),"fall")),this.peakY=null):this.peakY=this.peakY===null?t.y:Math.max(this.peakY,t.y),t.headInWater){const a=Math.max(0,e-this.air/nd);if(this.air=Math.max(0,this.air-nd*e),a>0)for(this.drownTimer+=a;this.drownTimer>=id&&!this.dead;)this.drownTimer-=id,s(this.damage(OM,"drown"))}else this.air=Math.min(Yi,this.air+FM*e),this.drownTimer=0;let r=HM;if(t.moving&&(r+=t.sprinting?WM:VM),this.addExhaustion(r*e),this.hunger<=0)for(this.starveTimer+=e;this.starveTimer>=sd&&!this.dead;)this.starveTimer-=sd,s(this.damage(BM,"starve"));else this.starveTimer=0;if(this.hunger>zM&&this.health<Wi&&!this.dead)for(this.regenTimer+=e;this.regenTimer>=rd&&this.health<Wi;)this.regenTimer-=rd,this.heal(1),this.addExhaustion(GM);else this.regenTimer=0;return n}respawn(){this.health=Bh,this.hunger=Xi,this.saturation=pl,this.air=Yi,this.exhaustion=0,this.lastDamage=null,this.peakY=null,this.drownTimer=0,this.starveTimer=0,this.regenTimer=0}toJSON(){return{health:this.health,hunger:this.hunger,saturation:this.saturation,air:this.air,exhaustion:this.exhaustion}}static fromJSON(e){const t=new Ja;if(!e||typeof e!="object")return t;const n=e;return t.health=Ai(dr(n.health,Wi),0,Wi),t.health<=0&&(t.health=Bh),t.hunger=Ai(dr(n.hunger,Xi),0,Xi),t.saturation=Ai(dr(n.saturation,pl),0,t.hunger),t.air=Ai(dr(n.air,Yi),0,Yi),t.exhaustion=Ai(dr(n.exhaustion,0),0,fl),t}}function qM(i){const e=[];for(let t=0;t<i.slots.length;t++){const n=i.slots[t];n&&(e.push(n),i.slots[t]=null)}return e}class jn extends Error{}const YM=/^-?\d+,-?\d+$/;function op(i){const e=[];let t=0;for(;t<i.length;){const n=i[t];let s=1;for(;t+s<i.length&&i[t+s]===n&&s<255;)s++;e.push(s,n),t+=s}return Uint8Array.from(e)}function $M(i,e){if(i.length%2!==0)throw new jn("Corrupt chunk data");const t=new Uint8Array(e);let n=0;for(let s=0;s<i.length;s+=2){const r=i[s];if(r===0||n+r>e)throw new jn("Corrupt chunk data");t.fill(i[s+1],n,n+r),n+=r}if(n!==e)throw new jn("Corrupt chunk data");return t}function lp(i){let e="";for(let t=0;t<i.length;t+=32768)e+=String.fromCharCode(...i.subarray(t,t+32768));return btoa(e)}function ZM(i){let e;try{e=atob(i)}catch{throw new jn("Corrupt chunk data")}const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}class JM{constructor(){L(this,"cache",new Map);L(this,"encoded",0)}encode(e,t,n){const s=this.cache.get(e);if(s&&s.revision===t)return s.text;const r=lp(op(n));return this.cache.set(e,{revision:t,text:r}),this.encoded++,r}get encodedCount(){return this.encoded}retain(e){const t=new Set(e);for(const n of[...this.cache.keys()])t.has(n)||this.cache.delete(n)}}function QM(i,e){const t={};for(const n of[...i.chunks.keys()].sort()){const s=i.chunks.get(n);s&&(t[n]=e?e(n,s):lp(op(s)))}return{version:ab,seed:i.seed>>>0,mode:i.mode,time:Math.max(0,Math.floor(i.time)),player:i.player,stats:i.stats,inventory:i.inventory,armor:i.armor??null,containers:i.containers,entities:i.entities,chunks:t}}function Ns(i){return typeof i=="number"&&Number.isFinite(i)}function jM(i){if(!i||typeof i!="object")throw new jn("Missing player");const e=i;if(![e.x,e.y,e.z].every(Ns))throw new jn("Invalid player position");const t=e.respawn,n=t&&[t.x,t.y,t.z].every(Ns)?{x:t.x,y:t.y,z:t.z}:null;return{x:e.x,y:e.y,z:e.z,yaw:Ns(e.yaw)?e.yaw:0,pitch:Ns(e.pitch)?e.pitch:0,respawn:n}}function eS(i){if(!i||typeof i!="object")throw new jn("Save is not an object");const e=i;switch(e.version){case 1:{if(!Ns(e.seed))throw new jn("Invalid seed");const t={};if(e.chunks&&typeof e.chunks=="object")for(const[n,s]of Object.entries(e.chunks))YM.test(n)&&typeof s=="string"&&(t[n]=s);return{version:1,seed:e.seed>>>0,mode:e.mode==="creative"?"creative":"survival",time:Ns(e.time)&&e.time>=0?Math.floor(e.time):0,player:jM(e.player),stats:e.stats??null,inventory:e.inventory??null,armor:e.armor??null,containers:e.containers??[],entities:e.entities??[],chunks:t}}default:throw new jn(`Unsupported save version: ${String(e.version)}`)}}function tS(i){const e=new Map;for(const[t,n]of Object.entries(i.chunks))e.set(t,$M(ZM(n),La));return e}function ad(i,e){return`world:${i>>>0}:${e}`}async function nS(i,e,t){await i.put(e,JSON.stringify(t))}async function iS(i,e){const t=await i.get(e);if(t===null)return null;let n;try{n=JSON.parse(t)}catch{throw new jn("Save is not valid JSON")}return eS(n)}class sS{constructor(e,t){L(this,"elapsed",0);L(this,"saving",!1);this.intervalSeconds=e,this.save=t}tick(e){return this.elapsed+=e,this.elapsed<this.intervalSeconds||this.saving?!1:(this.elapsed=0,this.now(),!0)}async now(){if(!this.saving){this.saving=!0;try{await this.save()}finally{this.saving=!1}}}}const se=hn,rS=[[2,2],[13,2],[2,13],[13,13]];function aS(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function _t(i){return new ji(aS(i))}function We(i,e,t,n){i.fillStyle=n,i.fillRect(e,t,se,se)}function O(i,e,t,n,s,r,a,o){const l=Math.max(0,n),c=Math.max(0,s),u=Math.min(se,n+r),d=Math.min(se,s+a);u<=l||d<=c||(i.fillStyle=o,i.fillRect(e+l,t+c,u-l,d-c))}function Re(i,e,t,n,s,r){O(i,e,t,n,s,1,1,r)}function Ui(i,e,t,n,s,r){for(let a=0;a<r;a++)Re(i,e,t,n.nextInt(se),n.nextInt(se),n.pick(s))}function ls(i,e,t,n,s,r){for(let a=0;a<se;a++)for(let o=0;o<se;o++)n.next()<r&&Re(i,e,t,o,a,n.pick(s))}function $t(i,e,t,n){return{name:i,draw(s,r,a){We(s,r,a,e),ls(s,r,a,_t(i),t,n)}}}function fr(i,e,t,n,s){return{name:i,draw(r,a,o){We(r,a,o,e);const l=_t(i);for(let c=0;c<4;c++){const u=c*4,d=c%2===0?0:-4;for(let h=d;h<se;h+=8)O(r,a,o,h,u,7,3,t),O(r,a,o,h,u+2,7,1,n),l.chance(.5)&&O(r,a,o,h,u,7,1,s)}}}}function oS(i,e,t){return{name:i,draw(n,s,r){We(n,s,r,e);const a=_t(i);for(let o=0;o<4;o++){const l=o*4,c=o%2===0?0:-3;for(let u=c;u<se+1;u+=7){const d=5+a.nextInt(2);O(n,s,r,u,l,d,3,a.pick(t)),O(n,s,r,u,l,d,1,a.pick(t))}}}}}function Is(i,e,t,n,s,r){return{name:i,draw(a,o,l){We(a,o,l,e);const c=_t(i);ls(a,o,l,c,t,.28);const u=4+c.nextInt(3);for(let d=0;d<u;d++){const h=1+c.nextInt(11),p=1+c.nextInt(11),g=2+c.nextInt(2),_=2+c.nextInt(2);O(a,o,l,h,p,g,_,n),O(a,o,l,h,p,g,1,s),c.chance(.5)&&Re(a,o,l,h,p,r)}}}}function od(i,e,t,n,s,r){return{name:i,draw(a,o,l){We(a,o,l,e);const c=_t(i);ls(a,o,l,c,t,.35);for(let u=0;u<se;u++){const d=3+c.nextInt(3);O(a,o,l,u,0,1,d,n),Re(a,o,l,u,d,s),c.chance(.3)&&Re(a,o,l,u,1,r)}}}}function lS(i,e,t,n,s){return{name:i,draw(r,a,o){We(r,a,o,e);const l=_t(i);for(let c=0;c<4;c++){const u=c*4;O(r,a,o,0,u+3,se,1,t);for(let d=0;d<3;d++){const h=l.nextInt(se-3);O(r,a,o,h,u+l.nextInt(3),2+l.nextInt(3),1,l.chance(.5)?n:s)}}}}}function ml(i,e,t,n){return{name:i,draw(s,r,a){We(s,r,a,e);const o=_t(i);for(let l=0;l<se;l++){const c=o.next();c<.3?O(s,r,a,l,o.nextInt(8),1,6+o.nextInt(10),t):c<.55&&O(s,r,a,l,o.nextInt(10),1,4+o.nextInt(8),n)}O(s,r,a,0,0,1,se,t),O(s,r,a,se-1,0,1,se,n)}}}function gl(i,e,t,n,s){return{name:i,draw(r,a,o){We(r,a,o,s);for(let l=0;l<se;l++)for(let c=0;c<se;c++){const u=c-7.5,d=l-7.5,h=Math.sqrt(u*u+d*d);h<=6.5&&(h<1.5?Re(r,a,o,c,l,n):Re(r,a,o,c,l,Math.floor(h)%2===0?e:t))}}}}function Ds(i,e,t,n){return{name:i,draw(s,r,a){We(s,r,a,e);const o=_t(i);for(let l=0;l<se;l+=2)for(let c=l/2%2;c<se;c+=2)o.chance(.75)&&O(s,r,a,c,l,2,2,t);Ui(s,r,a,o,[n],8)}}}function ld(i,e,t,n,s){return{name:i,draw(r,a,o){We(r,a,o,e);const l=_t(i);for(let c=0;c<se;c+=2)O(r,a,o,0,c,se,1,l.chance(.5)?t:n);for(const[c,u]of rS)Re(r,a,o,c,u,t),Re(r,a,o,c+1,u,n);s&&Ui(r,a,o,l,[s],10)}}}function cd(i,e,t,n,s){return{name:i,draw(r,a,o){We(r,a,o,e),O(r,a,o,0,0,se,1,t),O(r,a,o,0,se-1,se,1,t),O(r,a,o,0,0,1,se,t),O(r,a,o,se-1,0,1,se,t),O(r,a,o,2,2,1,5,n),O(r,a,o,3,2,1,3,n),O(r,a,o,11,9,1,4,n),s&&(Re(r,a,o,11,3,s),Re(r,a,o,10,3,s),Re(r,a,o,12,3,s),Re(r,a,o,11,2,s),Re(r,a,o,11,4,s),Re(r,a,o,4,11,s),Re(r,a,o,3,11,s),Re(r,a,o,5,11,s))}}}function cS(i){return{name:i,draw(e,t,n){We(e,t,n,"#3a6ea8");const s=_t(i);for(let r=0;r<10;r++){const a=s.nextInt(se),o=s.nextInt(se-6);O(e,t,n,o,a,4+s.nextInt(4),1,s.chance(.5)?"#4a80bc":"#2e5c90")}for(let r=0;r<6;r++)Re(e,t,n,s.nextInt(se),s.nextInt(se),"#5a90cc")}}}function uS(i){return{name:i,draw(e,t,n){We(e,t,n,"#8a8378");const s=_t(i);for(let r=0;r<24;r++){const a=s.nextInt(se),o=s.nextInt(se);O(e,t,n,a,o,1+s.nextInt(2),1+s.nextInt(2),s.pick(["#9a938a","#6e675e","#7d766d","#a49c92"]))}}}}function hS(i){return{name:i,draw(e,t,n){We(e,t,n,"#d8c890"),O(e,t,n,0,2,se,1,"#d0bc7e"),O(e,t,n,0,5,se,2,"#e0d0a0"),O(e,t,n,0,9,se,1,"#cbb878"),O(e,t,n,0,12,se,2,"#d5c488"),Ui(e,t,n,_t(i),["#efe4b8"],12)}}}function dS(i){return{name:i,draw(e,t,n){We(e,t,n,"#3a3a3e");const s=_t(i);for(let r=0;r<16;r++)O(e,t,n,s.nextInt(14),s.nextInt(14),2+s.nextInt(2),2+s.nextInt(2),s.pick(["#2a2a2e","#4a4a50","#323236","#444448"]))}}}function fS(i){return{name:i,draw(e,t,n){We(e,t,n,"#a8d4f0");const s=_t(i);for(let r=0;r<9;r++)O(e,t,n,s.nextInt(8),s.nextInt(se),4+s.nextInt(6),1,s.chance(.5)?"#c2e4f8":"#8fc0e0");Ui(e,t,n,s,["#e0f2fc"],8)}}}function pS(i){return{name:i,draw(e,t,n){We(e,t,n,"#1f9a90");const s=_t(i);for(let r=0;r<5;r++)O(e,t,n,1+s.nextInt(10),1+s.nextInt(10),3+s.nextInt(4),3+s.nextInt(4),s.pick(["#2ab5a8","#188a80","#35c8ba"]));Ui(e,t,n,s,["#8af0e4","#d0fff8"],10)}}}function mS(i){return{name:i,draw(e,t,n){const s=_t(i);for(let r=0;r<se;r++)for(let a=0;a<se;a++){const o=(a*2+r)%7,l=o<1?"#c8bef8":o<3?"#8a7ad0":o<5?"#6a5ab0":"#5a4a9a";Re(e,t,n,a,r,l)}Ui(e,t,n,s,["#e0d8ff"],8)}}}function gS(i){return{name:i,draw(e,t,n){const s=_t(i);for(let r=0;r<se;r++)for(let a=0;a<se;a++){const o=(a+r)%6,l=o<1?"#f0d060":o<3?"#d4af37":o<5?"#b89028":"#c9a430";Re(e,t,n,a,r,l)}Ui(e,t,n,s,["#ffe890"],6)}}}function _S(i){return{name:i,draw(e,t,n){We(e,t,n,"#ff9a30");const s=_t(i);ls(e,t,n,s,["#ffb45a","#ff8a20","#ffd070"],.5),O(e,t,n,4,4,8,8,"#ffd060"),O(e,t,n,6,6,4,4,"#fff0c0")}}}function xS(i){return{name:i,draw(e,t,n){We(e,t,n,"#55585a");const s=_t(i);for(let r=0;r<4;r++){const a=r*4,o=r%2===0?0:-4;for(let l=o;l<se;l+=8)O(e,t,n,l,a,7,3,s.chance(.5)?"#7d7d7b":"#787876"),O(e,t,n,l,a+2,7,1,"#686866")}for(let r=0;r<9;r++)O(e,t,n,s.nextInt(12),s.nextInt(12),2+s.nextInt(3),2+s.nextInt(2),s.pick(["#4a8a34","#3f7a2c","#5a9a44"]))}}}function vS(i){return{name:i,draw(e,t,n){We(e,t,n,"#4a2e22");const s=_t(i);ls(e,t,n,s,["#5a3830","#3a2218","#63382c"],.4);for(let r=0;r<6;r++){let a=s.nextInt(se),o=s.nextInt(se);const l=4+s.nextInt(5);for(let c=0;c<l;c++)Re(e,t,n,a,o,s.chance(.5)?"#ff7a2f":"#ffb45a"),a+=s.nextInt(3)-1,o+=s.nextInt(2)}}}}function bS(i){return{name:i,draw(e,t,n){We(e,t,n,"#5a3226");const s=_t(i);for(let r=0;r<4;r++){const a=r*4,o=r%2===0?0:-4;for(let l=o;l<se;l+=8)O(e,t,n,l,a,7,3,s.chance(.5)?"#6a3c2c":"#5f3628"),O(e,t,n,l,a+2,7,1,"#3f2418")}for(let r=0;r<4;r++){let a=s.nextInt(se),o=s.nextInt(se);const l=3+s.nextInt(4);for(let c=0;c<l;c++)Re(e,t,n,a,o,s.chance(.5)?"#ff7a2f":"#ffb45a"),a+=s.nextInt(3)-1,o+=s.nextInt(2)}}}}function ud(i,e,t,n){return{name:i,draw(s,r,a){We(s,r,a,e);for(const o of[2,6,10,14])O(s,r,a,0,o,se,1,t);Ui(s,r,a,_t(i),[n],18)}}}function hd(i,e){return{name:i,draw(t,n,s){We(t,n,s,"#6a6a6e");const r=_t(i);if(ls(t,n,s,r,["#5f5f63","#757579"],.3),O(t,n,s,4,5,8,8,"#2e2e32"),O(t,n,s,5,4,6,1,"#2e2e32"),e)O(t,n,s,5,9,6,4,"#ff7a20"),O(t,n,s,6,8,4,4,"#ff9a30"),O(t,n,s,7,10,2,3,"#ffd060"),Re(t,n,s,8,11,"#fff0b0"),Re(t,n,s,5,8,"#ffb45a"),Re(t,n,s,10,8,"#ffb45a");else for(let a=7;a<13;a+=2)O(t,n,s,5,a,6,1,"#1f1f23")}}}function yS(i){return{name:i,draw(e,t,n){We(e,t,n,"#4a9a3a");const s=_t(i);for(let r=2;r<se;r+=4)O(e,t,n,r,0,1,se,"#3a7e2c");for(let r=0;r<se;r++)s.chance(.25)&&Re(e,t,n,r,s.nextInt(se),"#e8e0a0")}}}function xa(i,e){return{name:i,draw(t,n,s){const r=_t(i),a=e===3?"#b08830":e===2?"#7aa83c":"#5aa03c",o=e===3?"#d8b040":"#8ab040",l=3+e;for(let c=0;c<l;c++){const u=2+c*3+r.nextInt(2),d=3+e*3+r.nextInt(3),h=se-d;O(t,n,s,u,h,1,d,a),e>=2&&(O(t,n,s,u-1,h,3,2,o),e===3&&Re(t,n,s,u,h-1,o))}}}}function _l(i,e,t){return(n,s,r)=>{O(n,s,r,7,8,2,8,"#3f7a2c"),O(n,s,r,5,10,2,1,"#3f7a2c"),O(n,s,r,9,12,2,1,"#3f7a2c"),O(n,s,r,5,3,6,5,i),O(n,s,r,6,2,4,7,i),O(n,s,r,6,4,2,2,e),O(n,s,r,7,5,2,2,t)}}function dd(i,e,t,n){return(s,r,a)=>{O(s,r,a,7,9,2,7,n),O(s,r,a,4,5,8,4,i),O(s,r,a,5,4,6,1,i),O(s,r,a,5,5,3,1,e),Re(s,r,a,6,6,t),Re(s,r,a,9,6,t),Re(s,r,a,8,7,t)}}function xl(i,e,t,n){return(s,r,a)=>{O(s,r,a,7,9,2,7,i),n?(O(s,r,a,7,1,2,2,e),O(s,r,a,6,3,4,2,e),O(s,r,a,5,5,6,2,e),O(s,r,a,4,7,8,3,e),Re(s,r,a,6,4,t),Re(s,r,a,9,6,t),Re(s,r,a,5,8,t)):(O(s,r,a,5,3,6,1,e),O(s,r,a,4,4,8,2,e),O(s,r,a,3,6,10,4,e),O(s,r,a,5,10,6,1,e),Re(s,r,a,6,5,t),Re(s,r,a,9,6,t),Re(s,r,a,5,8,t),Re(s,r,a,10,7,t))}}function fd(i){return(e,t,n)=>{O(e,t,n,3,6,10,5,"#3f7a2c"),O(e,t,n,5,4,6,2,"#4a8e30"),O(e,t,n,4,11,8,2,"#356a24"),i?(Re(e,t,n,5,7,"#4060d0"),Re(e,t,n,6,7,"#4060d0"),Re(e,t,n,9,8,"#6080f0"),Re(e,t,n,10,8,"#6080f0"),Re(e,t,n,7,10,"#4060d0"),Re(e,t,n,8,10,"#7090ff")):(O(e,t,n,6,6,1,2,"#7a5a34"),O(e,t,n,9,7,1,2,"#7a5a34"),Re(e,t,n,7,9,"#8a6a44"))}}function MS(i,e,t){O(i,e,t,5,0,6,2,"#d0ecfa"),O(i,e,t,6,2,4,3,"#d0ecfa"),O(i,e,t,7,5,2,5,"#d0ecfa"),O(i,e,t,7,10,1,3,"#d0ecfa"),O(i,e,t,6,2,1,4,"#ffffff"),O(i,e,t,9,1,1,4,"#a8d0e8")}function SS(i,e,t){We(i,e,t,"#3f8a30"),O(i,e,t,1,1,14,14,"#4a9a3a"),O(i,e,t,3,3,10,10,"#56a844"),O(i,e,t,6,6,4,4,"#66b854"),Re(i,e,t,7,7,"#8ad078")}function wS(i,e,t){const n=[[3,9,"#4a8e30"],[5,12,"#5aa03c"],[7,10,"#3f7a2c"],[8,13,"#5aa03c"],[10,11,"#4a8e30"],[12,8,"#3f7a2c"]];for(const[s,r,a]of n)O(i,e,t,s,se-r,1,r,a)}function ES(i,e,t){O(i,e,t,7,10,1,6,"#7a5a34"),O(i,e,t,3,8,1,4,"#6a4c2a"),O(i,e,t,11,7,1,5,"#6a4c2a"),O(i,e,t,5,5,1,4,"#7a5a34"),O(i,e,t,9,4,1,5,"#7a5a34"),O(i,e,t,6,4,1,3,"#8a6a44"),O(i,e,t,10,5,1,3,"#8a6a44")}function TS(i,e,t){O(i,e,t,7,7,2,9,"#7a5a34"),O(i,e,t,7,7,1,9,"#8a6a44"),O(i,e,t,6,3,4,4,"#ff9a30"),O(i,e,t,7,2,2,3,"#ffd060"),O(i,e,t,7,1,2,1,"#fff0b0"),Re(i,e,t,6,4,"#ffc860"),Re(i,e,t,9,4,"#ff7a20")}function AS(i,e,t){O(i,e,t,7,8,2,8,"#9adfd8"),O(i,e,t,4,4,8,4,"#5ec4d4"),O(i,e,t,5,3,6,1,"#5ec4d4"),O(i,e,t,5,5,6,2,"#7ad8e4"),Re(i,e,t,6,5,"#c8f6ff"),Re(i,e,t,9,6,"#c8f6ff"),Re(i,e,t,7,6,"#e6fbff"),Re(i,e,t,7,12,"#7ad8e4")}function RS(i,e,t){We(i,e,t,"#5f5f63"),O(i,e,t,1,1,14,14,"#4a4a4e"),O(i,e,t,2,2,12,12,"#5a5a5e"),O(i,e,t,6,6,4,4,"#3a3a3e")}function CS(i,e,t){We(i,e,t,"#6a6a6e"),O(i,e,t,0,0,se,1,"#5a5a5e"),O(i,e,t,0,5,se,1,"#565656"),O(i,e,t,0,10,se,1,"#565656"),O(i,e,t,3,3,10,2,"#4a4a4e"),O(i,e,t,3,12,10,2,"#4a4a4e")}function LS(i,e,t){We(i,e,t,"#b08c54"),O(i,e,t,0,5,se,1,"#6e4f2e"),O(i,e,t,0,10,se,1,"#6e4f2e"),O(i,e,t,5,0,1,se,"#6e4f2e"),O(i,e,t,10,0,1,se,"#6e4f2e"),O(i,e,t,1,1,3,3,"#c0a070"),O(i,e,t,11,11,4,4,"#9a7a48")}function PS(i,e,t){We(i,e,t,"#a8804c"),O(i,e,t,0,5,se,1,"#8a6839"),O(i,e,t,0,11,se,1,"#8a6839"),O(i,e,t,2,6,12,6,"#7a5a34"),O(i,e,t,3,7,10,1,"#b0b0b8"),O(i,e,t,12,6,2,3,"#6e4f2e")}function IS(i,e,t){We(i,e,t,"#b08c54"),O(i,e,t,0,5,se,1,"#8a6839"),O(i,e,t,0,11,se,1,"#8a6839"),O(i,e,t,2,3,5,4,"#9a7a48"),O(i,e,t,9,3,5,4,"#9a7a48"),O(i,e,t,2,3,5,1,"#6e4f2e"),O(i,e,t,9,3,5,1,"#6e4f2e"),Re(i,e,t,4,5,"#d8c070"),Re(i,e,t,11,5,"#d8c070")}function DS(i,e,t){We(i,e,t,"#a8804c"),O(i,e,t,0,0,se,1,"#6e4f2e"),O(i,e,t,0,se-1,se,1,"#6e4f2e"),O(i,e,t,0,0,1,se,"#6e4f2e"),O(i,e,t,se-1,0,1,se,"#6e4f2e"),O(i,e,t,0,7,se,1,"#8a6839"),O(i,e,t,1,1,3,1,"#c8a06a")}function NS(i,e,t){We(i,e,t,"#a8804c"),O(i,e,t,0,5,se,1,"#8a6839"),O(i,e,t,0,11,se,1,"#8a6839"),O(i,e,t,0,7,se,3,"#5a4a3a"),Re(i,e,t,2,8,"#8a7a60"),Re(i,e,t,13,8,"#8a7a60")}function US(i,e,t){We(i,e,t,"#a8804c"),O(i,e,t,0,5,se,1,"#8a6839"),O(i,e,t,0,11,se,1,"#8a6839"),O(i,e,t,0,7,se,3,"#5a4a3a"),Re(i,e,t,2,8,"#8a7a60"),Re(i,e,t,13,8,"#8a7a60"),O(i,e,t,6,6,4,5,"#c8a840"),O(i,e,t,7,9,2,2,"#3a2a14")}function kS(i,e,t){We(i,e,t,"#c03040"),O(i,e,t,0,0,se,4,"#f0f0e8"),O(i,e,t,0,3,se,1,"#d0d0c8"),O(i,e,t,0,4,se,1,"#a02838");for(const n of[4,8,12])O(i,e,t,n,5,1,11,"#b02838")}function FS(i,e,t){We(i,e,t,"#c03040"),O(i,e,t,0,0,se,2,"#f0f0e8"),O(i,e,t,0,12,se,1,"#a02838"),O(i,e,t,0,13,se,3,"#6e4f2e"),O(i,e,t,1,13,2,3,"#5a3f24"),O(i,e,t,13,13,2,3,"#5a3f24")}function OS(i,e,t){We(i,e,t,"#8a6a3e"),O(i,e,t,5,0,1,se,"#6e4f2e"),O(i,e,t,10,0,1,se,"#6e4f2e"),O(i,e,t,0,3,se,2,"#6e4f2e"),O(i,e,t,0,11,se,2,"#6e4f2e"),O(i,e,t,11,7,2,2,"#c8a840"),O(i,e,t,1,0,4,1,"#a88858")}function BS(i,e,t){We(i,e,t,"#5a5a5e"),O(i,e,t,1,1,14,14,"#6a6a70");for(const n of[4,7,10])O(i,e,t,3,n,10,2,"#2a2a2e");Re(i,e,t,1,1,"#8a8a90"),Re(i,e,t,14,1,"#8a8a90"),Re(i,e,t,1,14,"#8a8a90"),Re(i,e,t,14,14,"#8a8a90")}function zS(i,e,t){We(i,e,t,"#3f3f46"),O(i,e,t,0,0,se,2,"#6a6a70"),O(i,e,t,0,se-2,se,2,"#6a6a70"),O(i,e,t,0,0,2,se,"#6a6a70"),O(i,e,t,se-2,0,2,se,"#6a6a70"),O(i,e,t,2,2,12,12,"#ffd070"),O(i,e,t,4,4,8,8,"#ffe8a0"),O(i,e,t,7,0,2,se,"#5a5a60"),O(i,e,t,0,7,se,2,"#5a5a60"),Re(i,e,t,2,2,"#8a8a90"),Re(i,e,t,13,13,"#8a8a90")}function GS(i,e,t){We(i,e,t,"#2e1f14");const n=_t("campfire_top");for(let s=0;s<14;s++)Re(i,e,t,n.nextInt(se),n.nextInt(se),n.pick(["#ff7a2f","#ffb45a","#ff5a10"]));O(i,e,t,2,6,12,3,"#6e4f2e"),O(i,e,t,6,2,3,12,"#6e4f2e"),O(i,e,t,2,6,12,1,"#8a6a3e"),O(i,e,t,6,2,1,12,"#8a6a3e")}function HS(i,e,t){We(i,e,t,"#3a2a1c"),O(i,e,t,1,10,14,3,"#6e4f2e"),O(i,e,t,2,13,12,3,"#5a3f24"),O(i,e,t,1,10,14,1,"#8a6a3e"),O(i,e,t,3,9,10,1,"#ff7a2f"),O(i,e,t,4,4,8,5,"#ff9a30"),O(i,e,t,6,2,4,4,"#ffd060"),O(i,e,t,7,1,2,2,"#fff0b0"),Re(i,e,t,5,9,"#ffb45a"),Re(i,e,t,10,9,"#ffb45a")}function VS(i){const e={};for(let t=0;t<i.length;t++)e[i[t].name]=t;return e}const Lc=[{name:"air",draw:()=>{}},$t("stone","#7a7a78",["#6e6e6c","#878785","#747472"],.35),$t("grass_top","#5d9b3a",["#528f32","#6bb044","#4c8630"],.4),$t("dirt","#8a6247",["#75523a","#966e50","#6b4a34"],.35),od("grass_side","#8a6247",["#75523a","#966e50"],"#5d9b3a","#4a8030","#6bb044"),oS("cobblestone","#4f4f4f",["#8a8a88","#7b7b79","#969694"]),$t("sand","#dbcf98",["#d0c288","#e4d9a8","#c8b87c"],.3),$t("sandstone_top","#d8c890",["#d0bc82","#e2d29c"],.25),hS("sandstone_side"),uS("gravel"),cS("water"),gl("log_top","#a3814f","#8f6f42","#6e5433","#6b4a2c"),ml("log_side","#6e4f2e","#5a3f24","#7d5c38"),$t("leaves","#3f8f2f",["#2f7a24","#4fa03c","#27661e"],.5),lS("planks","#b08c54","#8a6a3e","#a07c48","#c0a06a"),cd("glass","#d4ecf6","#a8c8dc","#ffffff"),Is("coal_ore","#7a7a78",["#6e6e6c","#878785"],"#2e2e30","#44444a","#6a6a70"),Is("copper_ore","#7a7a78",["#6e6e6c","#878785"],"#b06a3a","#c88450","#e0a070"),Is("ferrite_ore","#7a7a78",["#6e6e6c","#878785"],"#8a939d","#b0b8c0","#d8e0e8"),Is("aurum_ore","#7a7a78",["#6e6e6c","#878785"],"#b89028","#d4af37","#ffe890"),Is("aetherite_ore","#7a7a78",["#6e6e6c","#878785"],"#2ab5a8","#5ad8c8","#d0fff4"),Is("ember_ore","#7a7a78",["#6e6e6c","#878785"],"#ff6a1f","#ff9a30","#ffe0a0"),dS("bedrock"),$t("snow","#f2f6fa",["#e4ecf4","#ffffff"],.3),od("snow_grass_side","#8a6247",["#75523a","#966e50"],"#f2f6fa","#d8e4ee","#ffffff"),fS("ice"),$t("permafrost","#7a8a96",["#6a7a86","#8a9aa6","#728290"],.3),cd("frostglass","#dcebf6","#b0cfe0","#ffffff","#a8c8dc"),pS("glowcrystal"),{name:"icicle",draw:MS},{name:"cactus_top",draw:SS},yS("cactus_side"),{name:"tall_grass",draw:wS},{name:"flower_red",draw:_l("#d83a3a","#f06050","#f0d040")},{name:"flower_yellow",draw:_l("#f0c832","#ffe070","#c07820")},{name:"flower_blue",draw:_l("#3a6ad8","#6090f0","#f0e040")},{name:"mushroom_red",draw:dd("#d83a3a","#f06050","#f0f0e8","#e8dcc8")},{name:"mushroom_brown",draw:dd("#8a5a3a","#a07048","#6a4428","#d8c8a8")},{name:"dead_bush",draw:ES},{name:"torch",draw:TS},{name:"crafting_table_top",draw:LS},{name:"crafting_table_side",draw:PS},{name:"crafting_table_front",draw:IS},{name:"furnace_top",draw:RS},{name:"furnace_side",draw:CS},hd("furnace_front",!1),hd("furnace_front_lit",!0),{name:"chest_top",draw:DS},{name:"chest_side",draw:NS},{name:"chest_front",draw:US},{name:"bed_top",draw:kS},{name:"bed_side",draw:FS},{name:"door",draw:OS},fr("bricks","#8a7a70","#9e4a3a","#7a3428","#b05848"),fr("stone_bricks","#55585a","#7d7d7b","#686866","#8a8a88"),xS("mossy_stone"),fr("sandstone_bricks","#b8a878","#d0c090","#bcaa7c","#e0d2a4"),vS("emberstone"),bS("emberstone_bricks"),$t("rustrock","#7a5040",["#8f6050","#634030","#a06848"],.4),fr("rustrock_bricks","#5a3828","#8a5a48","#6a4232","#a07058"),_S("emberlight"),$t("understone","#4a4452",["#3a3442","#5a5464","#524c5c"],.35),fr("understone_bricks","#38323f","#524c5c","#443e4c","#5e5870"),{name:"fume_vent",draw:BS},ud("farmland","#5a3e28","#422e1c","#6a4c32"),ud("farmland_wet","#42301c","#2e2012","#5a4430"),xa("wheat_0",0),xa("wheat_1",1),xa("wheat_2",2),xa("wheat_3",3),gl("log_pine_top","#8a6a48","#75583a","#5a4428","#4e3824"),ml("log_pine_side","#4e3824","#3e2c1a","#5e4830"),$t("leaves_pine","#2a6a4a",["#1e5538","#358058","#225e42"],.5),gl("log_dune_top","#c8a868","#b89858","#9a7c40","#a88848"),ml("log_dune_side","#a88848","#987838","#b89858"),$t("leaves_dune","#7a9a3a",["#6a8a2e","#8aaa48","#5e7e28"],.5),$t("clay","#a8a098",["#b8b0a8","#989088","#b0a8a0"],.25),$t("voidrock","#1e1a28",["#141020","#2a2438","#4a3a6a"],.35),Ds("wool_white","#f0f0ec","#e4e4e0","#ffffff"),Ds("wool_red","#c03040","#b02838","#d04050"),Ds("wool_blue","#3050c0","#2844a8","#4060d0"),Ds("wool_yellow","#e0c030","#d0b028","#f0d040"),{name:"ferro_lantern",draw:zS},{name:"campfire_top",draw:GS},{name:"campfire_side",draw:HS},{name:"glowshroom",draw:AS},mS("crystal_block"),gS("aurum_block"),ld("ferrite_block","#9aa3ad","#c0c8d0","#7a838d"),ld("copper_block","#b06a3a","#c88450","#905830","#6a9a80"),$t("coal_block","#2a2a2c",["#3a3a40","#1e1e22","#333338"],.5),{name:"sapling_sable",draw:xl("#6e4f2e","#4a9a3a","#3a7e2c",!1)},{name:"sapling_pine",draw:xl("#4e3824","#2a6a4a","#1e5538",!0)},{name:"sapling_dune",draw:xl("#a88848","#7a9a3a","#6a8a2e",!1)},{name:"dewberry_full",draw:fd(!0)},{name:"dewberry_empty",draw:fd(!1)},$t("rosestone","#a8777a",["#b88a8c","#98666a","#a07074"],.35),$t("palestone","#bdbdb6",["#cfcfc8","#a9a9a2","#c4c4bc"],.35),{name:"straw_bale_top",draw(i,e,t){We(i,e,t,"#d6b449"),ls(i,e,t,_t("straw_bale_top"),["#e6c85e","#c4a23a"],.4)}},{name:"straw_bale_side",draw(i,e,t){We(i,e,t,"#cdaa3e");for(let n=0;n<se;n+=4)O(i,e,t,0,n,se,1,"#9a7c26");for(let n=2;n<se;n+=4)O(i,e,t,0,n,se,1,"#e0c05a");O(i,e,t,3,0,1,se,"#8a6a20"),O(i,e,t,se-4,0,1,se,"#8a6a20")}},Ds("wool_green","#4f9a3a","#448a30","#62ae4a"),Ds("wool_black","#26262a","#1c1c20","#38383e")],cp=VS(Lc);function WS(i){for(let e=0;e<Lc.length;e++){const t=e%Xt*se,n=(Xt-1-Math.floor(e/Xt))*se;i.clearRect(t,n,se,se),Lc[e].draw(i,t,n)}}function XS(){const i=document.createElement("canvas");i.width=Xt*se,i.height=Xt*se;const e=i.getContext("2d");if(!e)throw new Error("Unable to acquire 2D context for atlas canvas");return e.imageSmoothingEnabled=!1,WS(e),i}function Qa(i,e){const t=pt(i);if(!t)return 0;const n=t.tiles;let s;if(t.render==="cross"?s=n.all:e===qs?s=n.top??n.all??n.side??n.front:e===po?s=n.bottom??n.all??n.side??n.front:e===mo?s=n.front??n.side??n.all:s=n.side??n.all??n.front,s===void 0)return 0;const r=cp[s];return r===void 0?0:r}function up(){const i=new Hs(XS());return i.magFilter=ut,i.minFilter=ut,i.generateMipmaps=!1,i.wrapS=Fn,i.wrapT=Fn,i.needsUpdate=!0,i}const vl=`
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
`;function hp(i,e="medium"){const t={uAtlas:{value:i},uDay:{value:1},uMinLight:{value:.12},uFogColor:{value:new Xe(.62,.76,.9)},uFogDensity:{value:is[e].fogDensity},uFogStartFactor:{value:xb},uFogDistance:{value:kf*16},uCameraPosition:{value:new B}},n=(s,r)=>({...t,uWaterAlpha:{value:s},uAlphaTest:{value:r}});return{terrain:new pn({vertexShader:vl,fragmentShader:bl,uniforms:n(1,0)}),water:new pn({vertexShader:vl,fragmentShader:bl,uniforms:n(.75,0),transparent:!0,depthWrite:!1}),plants:new pn({vertexShader:vl,fragmentShader:bl,uniforms:n(1,.5),side:An,alphaTest:.5})}}function KS(i){const e=new Sn;return e.setAttribute("position",new Bt(i.positions,3)),e.setAttribute("normal",new Bt(i.normals,3)),e.setAttribute("uv",new Bt(i.uvs,2)),e.setAttribute("sky",new Bt(i.sky,1)),e.setAttribute("block",new Bt(i.block,1)),e.setAttribute("ao",new Bt(i.ao,1)),e.setIndex(new Bt(i.indices,1)),e}class qS{constructor(e,t,n={}){L(this,"chunks",new Map);L(this,"dirty",new Map);L(this,"materials");L(this,"clock");L(this,"centerX",0);L(this,"centerZ",0);L(this,"sequence",0);this.scene=e,this.world=t;const s=n.atlas??up();this.materials=n.materials??hp(s),this.clock=n.clock??(()=>performance.now())}update(e,t){this.centerX=e,this.centerZ=t;for(const n of this.world.chunks.values())(n.meshDirty||!this.chunks.has(this.key(n.cx,n.cz)))&&this.markDirty(n.cx,n.cz);this.sortDirty()}markDirty(e,t){const n=this.key(e,t);this.dirty.has(n)||this.dirty.set(n,{cx:e,cz:t,sequence:this.sequence++})}rebuildBudgeted(e){const t=this.clock();let n=0;for(;this.dirty.size>0;){const[s,r]=this.nextDirty();this.dirty.delete(s);const a=this.world.getChunkIfLoaded(r.cx,r.cz);if(a?(this.rebuild(a),n++):this.dispose(r.cx,r.cz),this.clock()-t>e)break}return n}dispose(e,t){const n=this.key(e,t);this.dirty.delete(n);const s=this.chunks.get(n);if(s){for(const r of s.meshes)this.scene.remove(r),r.geometry.dispose();this.chunks.delete(n)}}rebuild(e){const t=this.key(e.cx,e.cz),n=Zb(this.world,e,Qa),s=[{arrays:n.opaque,material:this.materials.terrain},{arrays:n.water,material:this.materials.water},{arrays:n.plants,material:this.materials.plants}],r=[];for(const a of s){if(a.arrays.indices.length===0)continue;const o=new zt(KS(a.arrays),a.material);o.position.set(e.cx*le,0,e.cz*Ee),o.userData.chunkX=e.cx,o.userData.chunkZ=e.cz,r.push(o)}this.disposeRendered(t);for(const a of r)this.scene.add(a);this.chunks.set(t,{meshes:r}),e.meshDirty=!1}disposeRendered(e){const t=this.chunks.get(e);if(t)for(const n of t.meshes)this.scene.remove(n),n.geometry.dispose()}nextDirty(){this.sortDirty();const e=this.dirty.entries().next();if(e.done)throw new Error("Dirty chunk queue unexpectedly empty");return e.value}sortDirty(){const e=[...this.dirty.entries()].sort(([,t],[,n])=>this.distance(t)-this.distance(n)||t.sequence-n.sequence);this.dirty.clear();for(const[t,n]of e)this.dirty.set(t,n)}distance(e){const t=Math.abs(e.cx-this.centerX),n=Math.abs(e.cz-this.centerZ);return Math.max(t,n)+Math.min(t,n)/2}key(e,t){return`${e},${t}`}}const YS=.32,$S=.08;class ZS{constructor(e,t){L(this,"sprites",new Map);L(this,"materials",new Map);this.scene=e,this.icons=t}sync(e,t){const n=new Set(e);for(const[s,r]of this.sprites)n.has(s)||(this.scene.remove(r),this.sprites.delete(s));for(const s of e){let r=this.sprites.get(s);r||(r=new Wm(this.material(s.item)),r.scale.setScalar(YS),this.scene.add(r),this.sprites.set(s,r));const a=Math.sin(t*3+s.x*1.7+s.z)*$S;r.position.set(s.x,s.y+.05+a,s.z)}}dispose(){for(const e of this.sprites.values())this.scene.remove(e);this.sprites.clear();for(const e of this.materials.values())e.map?.dispose(),e.dispose();this.materials.clear()}material(e){const t=this.materials.get(e);if(t)return t;const n=new Hs(this.icons.canvasFor(e));n.magFilter=ut,n.minFilter=ut,n.colorSpace=Zt;const s=new ff({map:n,transparent:!0,alphaTest:.1});return this.materials.set(e,s),s}}const JS=new Xe(1,.25,.2),Pc=new mi(1,1,1);function cn(i,e,t,n,s,r,a,o,l,c){const u=new hi({color:e});l.push(u),c.push(new Xe(e));const d=new zt(Pc,u);return d.scale.set(t,n,s),d.position.set(r,a,o),i.add(d),d}function pr(i,e,t,n,s,r,a,o,l){const c=new Kt;return c.position.set(s,a,r),i.add(c),cn(c,e,t,n,t,0,-n/2,0,o,l),c}function QS(i){const e=new vr,t=[],n=[],s=[],{w:r,h:a}=i.size,o=i.colors;switch(i.model){case"quadruped":{const l=a*.38;cn(e,o.body,r*.8,a*.42,r*1.25,0,l+a*.21,0,t,n),cn(e,o.head,r*.55,a*.4,r*.5,0,l+a*.42,r*.78,t,n),cn(e,o.accent,r*.3,a*.12,r*.12,0,l+a*.33,r*1.06,t,n);for(const[c,u]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.push(pr(e,o.legs,r*.22,l,c*r*.26,u*r*.42,l,t,n));break}case"bird":{const l=a*.25;cn(e,o.body,r*.7,a*.45,r*.9,0,l+a*.22,0,t,n),cn(e,o.head,r*.45,a*.35,r*.45,0,l+a*.55,r*.35,t,n),cn(e,o.accent,r*.18,a*.1,r*.25,0,l+a*.5,r*.65,t,n);for(const c of[-1,1])s.push(pr(e,o.legs,r*.1,l,c*r*.16,0,l,t,n));break}case"wisp":{cn(e,o.body,r*.8,a*.6,r*.8,0,a*.5,0,t,n),cn(e,o.head,r*.45,a*.3,r*.45,0,a*.95,0,t,n),cn(e,o.accent,r*.3,a*.25,r*.3,0,a*.12,0,t,n);break}case"crawler":{cn(e,o.body,r,a*.5,r*1.2,0,a*.45,0,t,n),cn(e,o.head,r*.6,a*.45,r*.45,0,a*.5,r*.75,t,n);for(const l of[-1,1])for(const c of[-1,0,1])s.push(pr(e,o.legs,r*.12,a*.35,l*r*.55,c*r*.4,a*.35,t,n));break}default:{const l=a*.45;cn(e,o.body,r*.75,a*.35,r*.4,0,l+a*.18,0,t,n),cn(e,o.head,r*.6,a*.22,r*.55,0,l+a*.46,0,t,n);for(const c of[-1,1])s.push(pr(e,o.legs,r*.22,l,c*r*.2,0,l,t,n)),s.push(pr(e,o.accent,r*.16,a*.32,c*r*.48,0,l+a*.34,t,n))}}return{group:e,legs:s,materials:t,colors:n}}class jS{constructor(e,t){L(this,"cubeMats",new Map);L(this,"materials",[]);L(this,"textures",new Map);L(this,"heldKey","");L(this,"swing",0);L(this,"bob",0);this.icons=t,this.scene=new uf,this.camera=new bn(e,window.innerWidth/window.innerHeight,.01,10),this.root=new Kt,this.scene.add(this.root);const n=r=>{const a=new hi({color:r});return this.materials.push([a,new Xe(r)]),a},s=(r,a,o,l,c,u,d)=>{const h=new zt(Pc,n(l));return h.scale.set(r,a,o),h.position.set(c,u,d),h};this.arm=new Kt,this.arm.add(s(.09,.5,.09,"#a8262c",0,-.3,0)),this.arm.add(s(.094,.035,.094,"#e6b93c",0,-.06,0)),this.arm.add(s(.085,.09,.085,"#d8a57a",0,-0,0)),this.arm.position.set(.3,-.24,-.5),this.arm.rotation.set(-.95,.35,.1),this.root.add(this.arm),this.itemMat=new hi({transparent:!0,alphaTest:.1,side:An}),this.item=new zt(new os(.2,.2),this.itemMat),this.item.position.set(.26,-.2,-.5),this.item.rotation.set(-.15,-.7,.1),this.item.visible=!1,this.root.add(this.item),this.cube=new zt(Pc,[]),this.cube.scale.setScalar(.13),this.cube.position.set(.25,-.17,-.5),this.cube.rotation.set(.3,-.65,0),this.cube.visible=!1,this.root.add(this.cube)}cubeFor(e){let t=this.cubeMats.get(e);return t||(t=[[Qi,.7],[Qi,.7],[qs,1],[po,.5],[mo,.85],[Qi,.7]].map(([s,r])=>{const a=new Hs(this.icons.tileCanvas(e,s));return a.magFilter=ut,a.minFilter=ut,a.colorSpace=Zt,{mat:new hi({map:a}),shade:r}}),this.cubeMats.set(e,t),t)}setItem(e){const t=e?.item??"";if(t===this.heldKey)return;if(this.heldKey=t,this.cube.visible=!1,!t){this.item.visible=!1,this.arm.visible=!0;return}if(eu(t)&&Rr(t)>0&&pt(Rr(t))?.render!=="cross"){this.curCube=this.cubeFor(t),this.cube.material=this.curCube.map(s=>s.mat),this.cube.visible=!0,this.item.visible=!1,this.arm.visible=!1;return}this.curCube=null;let n=this.textures.get(t);n||(n=new Hs(this.icons.canvasFor(t)),n.magFilter=ut,n.minFilter=ut,n.colorSpace=Zt,this.textures.set(t,n)),this.itemMat.map=n,this.itemMat.needsUpdate=!0,this.item.visible=!0,this.arm.visible=!1}update(e,{swinging:t,speed:n,light:s}){this.swing=t||this.swing>0?(this.swing+e*4)%1:0,this.bob+=e*Math.min(n,6)*1.6;const r=Math.sin(this.swing*Math.PI),a=Math.min(n/4.3,1),o=Math.sin(this.bob)*.012*a,l=-Math.abs(Math.cos(this.bob))*.016*a,c=document.body.classList.contains("bw-touch")?.07:0;this.root.position.set(o-r*.1,l+r*.05+c,-r*.06),this.root.rotation.x=-r*.18,this.root.rotation.y=r*.25;for(const[u,d]of this.materials)u.color.copy(d).multiplyScalar(s);if(this.itemMat.color.setScalar(s),this.curCube&&this.cube.visible)for(const u of this.curCube)u.mat.color.setScalar(s*u.shade)}render(e,t){this.camera.aspect!==t&&(this.camera.aspect=t,this.camera.updateProjectionMatrix()),e.autoClear=!1,e.clearDepth(),e.render(this.scene,this.camera),e.autoClear=!0}}class ew{constructor(e,t){L(this,"models",new Map);this.scene=e,this.lights=t}sync(e,t,n,s,r){const a=new Set(e);for(const[o,l]of this.models)if(!a.has(o)){this.scene.remove(l.group);for(const c of l.materials)c.dispose();this.models.delete(o)}for(const o of e){let l=this.models.get(o);l||(l=QS(o.def),this.models.set(o,l),this.scene.add(l.group));const c=o.x-t.x,u=o.z-t.z;if(l.group.visible=c*c+u*u<=n*n,!l.group.visible)continue;const d=o.def.model==="wisp"?Math.sin(r*2.5+o.id)*.08:0;l.group.position.set(o.x,o.y+d,o.z),l.group.rotation.y=o.yaw;const h=o.deadAge!==void 0;l.group.rotation.z=h?Math.min(1,o.deadAge/.35)*(Math.PI/2):0,l.group.scale.setScalar(h?Math.max(.01,Math.min(1,(.9-o.deadAge)/.3)):1);const p=h?0:Math.sin(o.walkPhase)*.6;l.legs.forEach((w,y)=>{w.rotation.x=y%2===0?p:-p});const g=Math.floor(o.x),_=Math.floor(o.y+o.def.size.h*.5),f=Math.floor(o.z),m=.25+.75*Math.max(this.lights.getSkyLight(g,_,f)/15*s,this.lights.getBlockLight(g,_,f)/15),M=o.hurtTime>0;l.materials.forEach((w,y)=>{w.color.copy(l.colors[y]).multiplyScalar(m),M&&w.color.lerp(JS,.55)})}}dispose(){for(const e of this.models.values()){this.scene.remove(e.group);for(const t of e.materials)t.dispose()}this.models.clear()}}const tw=84,Hi=128,pd=6,nw=.6;function iw(i,e){const t=new Uint8Array(i*i),n=(s,r,a)=>{const o=Math.floor(s/a),l=Math.floor(r/a),c=s/a-o,u=r/a-l,d=i/a,h=(m,M)=>Sr((m%d+d)%d,(M%d+d)%d,e)/4294967296,p=c*c*(3-2*c),g=u*u*(3-2*u),_=h(o,l)+(h(o+1,l)-h(o,l))*p,f=h(o,l+1)+(h(o+1,l+1)-h(o,l+1))*p;return _+(f-_)*g};for(let s=0;s<i;s++)for(let r=0;r<i;r++){const a=n(r,s,16)*.6+n(r,s,8)*.3+n(r,s,4)*.1;t[s*i+r]=a>.56?1:0}return t}function md(i,e){const t=document.createElement("canvas");t.width=i[0].length,t.height=i.length;const n=t.getContext("2d");i.forEach((r,a)=>[...r].forEach((o,l)=>{o!=="."&&(n.fillStyle=e[o],n.fillRect(l,a,1,1))}));const s=new Hs(t);return s.magFilter=ut,s.minFilter=ut,s.colorSpace=Zt,s}const sw=["oooooooo","oyyyyyyo","oywwwwyo","oywwwwyo","oywwwwyo","oywwwwyo","oyyyyyyo","oooooooo"],rw=["gggggggg","gmmmmdmg","gmdmmmmg","gmmmmmmg","gmmmdmmg","gdmmmmmg","gmmmmmdg","gggggggg"];class aw{constructor(e){this.material=new pn({uniforms:{uTop:{value:new Xe},uHorizon:{value:new Xe},uFog:{value:new Xe},uSunDir:{value:new B(0,1,0)},uGlow:{value:0}},vertexShader:`varying vec3 vDir;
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
}`,side:1,depthWrite:!1,fog:!1}),this.dome=new zt(new mi(1,1,1),this.material),this.dome.renderOrder=-10,this.dome.frustumCulled=!1;const t=n=>{const s=new zt(new os(1,1),new hi({map:n,transparent:!0,depthWrite:!1,fog:!1}));return s.renderOrder=-9,s.frustumCulled=!1,s};this.sun=t(md(sw,{o:"#f2b632",y:"#ffd94a",w:"#fff6c4"})),this.moon=t(md(rw,{g:"#b9bcc4",m:"#e4e6ea",d:"#a3a7b0"})),e.add(this.dome,this.sun,this.moon)}update(e,t,n){const s=e.far*.85,r=n*Math.PI*2,a=new B(Math.cos(r),Math.sin(r),.25).normalize(),o=this.material.uniforms;this.dome.position.copy(e.position),this.dome.scale.setScalar(s*1.15),o.uTop.value.setRGB(t.top[0],t.top[1],t.top[2]),o.uHorizon.value.setRGB(t.horizon[0],t.horizon[1],t.horizon[2]),o.uFog.value.setRGB(t.fog[0],t.fog[1],t.fog[2]),o.uSunDir.value.copy(a),o.uGlow.value=Math.max(0,1-Math.abs(a.y)*3.2)*.85;for(const[l,c,u]of[[this.sun,a,.16],[this.moon,a.clone().multiplyScalar(-1),.11]])l.position.copy(e.position).addScaledVector(c,s),l.scale.setScalar(s*u),l.lookAt(e.position)}}class ow{constructor(e,t,n){L(this,"mesh");L(this,"texture");L(this,"material");L(this,"span");const s=document.createElement("canvas");s.width=Hi,s.height=Hi;const r=s.getContext("2d"),a=iw(Hi,t);if(r){const l=r.createImageData(Hi,Hi);for(let c=0;c<a.length;c++)l.data[c*4]=255,l.data[c*4+1]=255,l.data[c*4+2]=255,l.data[c*4+3]=a[c]?215:0;r.putImageData(l,0,0)}this.texture=new Hs(s),this.texture.magFilter=ut,this.texture.minFilter=ut,this.texture.wrapS=wr,this.texture.wrapT=wr,this.span=Math.max(256,n*3);const o=this.span/(Hi*pd);this.texture.repeat.set(o,o),this.material=new hi({map:this.texture,transparent:!0,depthWrite:!1,side:An,fog:!1}),this.mesh=new zt(new os(this.span,this.span),this.material),this.mesh.rotation.x=-Math.PI/2,this.mesh.renderOrder=2,e.add(this.mesh)}update(e,t,n,s){this.mesh.position.set(e,tw,t);const r=Hi*pd,a=n*nw;this.texture.offset.set((e+a)/r,-t/r),this.material.color.setScalar(Math.max(.25,s))}setVisible(e){this.mesh.visible=e}dispose(e){e.remove(this.mesh),this.mesh.geometry.dispose(),this.material.dispose(),this.texture.dispose()}}const lw=[[3,3],[12,4],[7,8],[4,12],[11,11],[8,2]];class cw{constructor(e){L(this,"cache",new Map);L(this,"ctx");this.ctx=e.getContext("2d",{willReadFrequently:!0})}colorsFor(e){const t=this.cache.get(e);if(t)return t;const n=pt(e),s=(n.particleTile?cp[n.particleTile]:void 0)??Qa(e,Qi),r=s%Xt*hn,a=(Xt-1-Math.floor(s/Xt))*hn,o=[];if(this.ctx){const l=this.ctx.getImageData(r,a,hn,hn).data;for(const[c,u]of lw){const d=(u*hn+c)*4;l[d+3]<128||o.push(l[d]<<16|l[d+1]<<8|l[d+2])}}return o.length===0&&o.push(8947848),this.cache.set(e,o),o}}class uw{constructor(e,t){L(this,"mesh");L(this,"matrix",new Mt);L(this,"color",new Xe);L(this,"quaternion",new rs);L(this,"position",new B);L(this,"scale",new B);this.scene=e,this.capacity=t;const n=new hi({color:16777215});this.mesh=new qm(new mi(1,1,1),n,Math.max(1,t)),this.mesh.instanceMatrix.setUsage(bm),this.mesh.frustumCulled=!1,this.mesh.count=0,e.add(this.mesh)}sync(e,t){const n=Math.min(e.length,this.capacity);for(let s=0;s<n;s++){const r=e[s],a=Math.min(1,r.life/(r.maxLife*.4));this.position.set(r.x,r.y,r.z),this.scale.setScalar(r.size*a),this.matrix.compose(this.position,this.quaternion,this.scale),this.mesh.setMatrixAt(s,this.matrix),this.mesh.setColorAt(s,this.color.setHex(r.color).multiplyScalar(t))}this.mesh.count=n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const hw=8,dw=12,fw=.45,pw=.9,mw=.9;class gw{constructor(e){L(this,"particles",[]);this.cap=e}burst(e,t,n,s,r,a){if(s.length===0||this.cap<=0)return 0;const o=a??r.intRange(hw,dw);let l=0;for(let c=0;c<o;c++){this.particles.length>=this.cap&&this.particles.shift();const u=r.range(fw,pw);this.particles.push({x:e+r.range(-.35,.35),y:t+r.range(-.35,.35),z:n+r.range(-.35,.35),vx:r.range(-2,2),vy:r.range(1.5,4.5),vz:r.range(-2,2),life:u,maxLife:u,color:s[r.nextInt(s.length)],size:r.range(.07,.13)}),l++}return l}step(e,t=null){const n=Math.pow(mw,e*20);for(let s=this.particles.length-1;s>=0;s--){const r=this.particles[s];if(r.life-=e,r.life<=0){this.particles.splice(s,1);continue}r.vy+=Xs*.6*e,r.vx*=n,r.vz*=n;const a=r.y+r.vy*e;t&&r.vy<0&&rn(t.getBlock(Math.floor(r.x),Math.floor(a-r.size/2),Math.floor(r.z)))?(r.y=Math.floor(a-r.size/2)+1+r.size/2,r.vy=0,r.vx*=.5,r.vz*=.5):r.y=a,r.x+=r.vx*e,r.z+=r.vz*e}}setCap(e){this.cap=Math.max(0,Math.floor(e)),this.particles.length>this.cap&&this.particles.splice(0,this.particles.length-this.cap)}clear(){this.particles.length=0}}const Bs=.08,_w={top:[.03,.04,.1],horizon:[.07,.08,.16],fog:[.05,.06,.12],sunIntensity:.05},gd={top:[.32,.28,.44],horizon:[.86,.54,.32],fog:[.52,.42,.46],sunIntensity:.35},xw={top:[.36,.58,.88],horizon:[.74,.86,.96],fog:[.62,.76,.92],sunIntensity:1};function Pa(i,e,t){return i+(e-i)*t}function yl(i,e,t){return[Pa(i[0],e[0],t),Pa(i[1],e[1],t),Pa(i[2],e[2],t)]}function _d(i,e,t){return{top:yl(i.top,e.top,t),horizon:yl(i.horizon,e.horizon,t),fog:yl(i.fog,e.fog,t),sunIntensity:Pa(i.sunIntensity,e.sunIntensity,t)}}function vw(i){const e=Math.min(1,Math.max(Bs,i));return e<=.5?_d(_w,gd,(e-Bs)/(.5-Bs)):_d(gd,xw,(e-.5)/.5)}const xd=[[1,0],[-1,0],[0,1],[0,-1]];function vd(i){const e=[[0,0]];for(let t=1;t<=i;t++){for(let n=-t;n<=t;n++)e.push([n,-t]);for(let n=-t+1;n<=t;n++)e.push([t,n]);for(let n=t-1;n>=-t;n--)e.push([n,t]);for(let n=t-1;n>-t;n--)e.push([-t,n])}return e}function va(i,e){return Math.floor(i/e)}class bd{constructor(e,t,n={}){L(this,"renderDistance");L(this,"unloadMargin");L(this,"loadsPerUpdate");L(this,"offsets");L(this,"counters",{centerCx:0,centerCz:0,loaded:0,pending:0,loadedLastUpdate:0,unloadedLastUpdate:0,loadedTotal:0,unloadedTotal:0});this.world=e,this.renderer=t,this.renderDistance=Math.max(0,Math.floor(n.renderDistance??kf)),this.unloadMargin=Math.max(0,Math.floor(n.unloadMargin??wb)),this.loadsPerUpdate=Math.max(1,Math.floor(n.loadsPerUpdate??2)),this.offsets=vd(this.renderDistance)}get stats(){return this.counters}update(e,t){const n=va(e,le),s=va(t,Ee);return this.counters.centerCx=n,this.counters.centerCz=s,this.counters.unloadedLastUpdate=this.unloadFar(n,s),this.counters.loadedLastUpdate=this.loadNear(n,s),this.counters.loaded=this.countLoaded(),this.counters.pending=this.countPending(n,s),this.counters}loadAllNow(e,t,n=this.renderDistance){const s=va(e,le),r=va(t,Ee),a=n===this.renderDistance?this.offsets:vd(Math.min(n,this.renderDistance));let o=0;for(const[l,c]of a)this.load(s+l,r+c)&&o++;return this.counters.loaded=this.countLoaded(),this.counters.pending=this.countPending(s,r),o}loadNear(e,t){let n=0;for(const[s,r]of this.offsets){if(n>=this.loadsPerUpdate)break;this.load(e+s,t+r)&&n++}return n}load(e,t){if(this.world.isChunkLoaded(e,t))return!1;this.world.ensureChunk(e,t),this.renderer.markDirty(e,t);for(const[n,s]of xd)this.world.isChunkLoaded(e+n,t+s)&&this.renderer.markDirty(e+n,t+s);return this.counters.loadedTotal++,!0}unloadFar(e,t){const n=this.renderDistance+this.unloadMargin,s=[];for(const r of this.world.chunks.values())Math.max(Math.abs(r.cx-e),Math.abs(r.cz-t))>n&&s.push([r.cx,r.cz]);for(const[r,a]of s){this.world.unloadChunk(r,a),this.renderer.dispose(r,a);for(const[o,l]of xd)this.world.isChunkLoaded(r+o,a+l)&&this.renderer.markDirty(r+o,a+l)}return this.counters.unloadedTotal+=s.length,s.length}countLoaded(){return this.world.chunks.size}countPending(e,t){let n=0;for(const[s,r]of this.offsets)this.world.isChunkLoaded(e+s,t+r)||n++;return n}}function mr(i){return i*i*i*(i*(i*6-15)+10)}function Xn(i,e,t){return i+(e-i)*t}const Ml=new Int8Array([1,1,0,-1,1,0,1,-1,0,-1,-1,0,1,0,1,-1,0,1,1,0,-1,-1,0,-1,0,1,1,0,-1,1,0,1,-1,0,-1,-1]);class ai{constructor(e){L(this,"perm",new Uint8Array(512));const t=new Uint8Array(256);for(let s=0;s<256;s++)t[s]=s;const n=new ji(e);for(let s=255;s>0;s--){const r=n.nextInt(s+1),a=t[s];t[s]=t[r],t[r]=a}for(let s=0;s<512;s++)this.perm[s]=t[s&255]}noise2(e,t){const n=Math.floor(e),s=Math.floor(t),r=n&255,a=s&255,o=e-n,l=t-s,c=mr(o),u=mr(l),d=this.perm,h=d[d[r]+a],p=d[d[r]+a+1],g=d[d[r+1]+a],_=d[d[r+1]+a+1],f=this.grad2(h,o,l),m=this.grad2(g,o-1,l),M=this.grad2(p,o,l-1),w=this.grad2(_,o-1,l-1);return Xn(Xn(f,m,c),Xn(M,w,c),u)}noise3(e,t,n){const s=Math.floor(e),r=Math.floor(t),a=Math.floor(n),o=s&255,l=r&255,c=a&255,u=e-s,d=t-r,h=n-a,p=mr(u),g=mr(d),_=mr(h),f=this.perm,m=f[f[f[o]+l]+c],M=f[f[f[o]+l+1]+c],w=f[f[f[o]+l]+c+1],y=f[f[f[o]+l+1]+c+1],A=f[f[f[o+1]+l]+c],E=f[f[f[o+1]+l+1]+c],P=f[f[f[o+1]+l]+c+1],v=f[f[f[o+1]+l+1]+c+1],T=this.grad3(m,u,d,h),k=this.grad3(A,u-1,d,h),R=this.grad3(M,u,d-1,h),D=this.grad3(E,u-1,d-1,h),J=this.grad3(w,u,d,h-1),te=this.grad3(P,u-1,d,h-1),G=this.grad3(y,u,d-1,h-1),Z=this.grad3(v,u-1,d-1,h-1),H=Xn(T,k,p),ie=Xn(R,D,p),j=Xn(J,te,p),ge=Xn(G,Z,p),xe=Xn(H,ie,g),we=Xn(j,ge,g);return Xn(xe,we,_)}fbm2(e,t,n,s=2,r=.5){let a=0,o=1,l=1,c=0;for(let u=0;u<n;u++)a+=this.noise2(e*l,t*l)*o,c+=o,o*=r,l*=s;return a/c}fbm3(e,t,n,s,r=2,a=.5){let o=0,l=1,c=1,u=0;for(let d=0;d<s;d++)o+=this.noise3(e*c,t*c,n*c)*l,u+=l,l*=a,c*=r;return o/u}ridged2(e,t,n){let s=0,r=1,a=1,o=0;for(let l=0;l<n;l++){const c=1-Math.abs(this.noise2(e*a,t*a));s+=c*c*r,o+=r,r*=.5,a*=2}return s/o}grad2(e,t,n){const s=e&7,r=s<4?t:n,a=s<4?n:t;return(s&1?-r:r)+(s&2?-a:a)}grad3(e,t,n,s){const r=e%12*3;return Ml[r]*t+Ml[r+1]*n+Ml[r+2]*s}}function ja(i,e,t){return i<e?e:i>t?t:i}function bw(i,e,t){const n=ja((t-i)/(e-i),0,1);return n*n*(3-2*n)}const au=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];function dp(i,e,t,n){let s=0;for(;s<t.length;){const r=t[s++],a=t[s++],o=t[s++],l=t[s++];for(const c of au){const u=r+c[0],d=a+c[1],h=o+c[2],p=i(u,d,h);p!==0&&(p<l?(e(u,d,h,0),t.push(u,d,h,p)):n.push(u,d,h,p))}}t.length=0}let ba=null;function eo(i,e,t){if(!ba){ba=new Uint8Array(256);for(let l=0;l<256;l++)ba[l]=Jc(l)}const n=ba;let s=Number.NaN,r=Number.NaN,a,o=0;for(;o<t.length;){const l=t[o++],c=t[o++],u=t[o++],d=t[o++];if(d<=1||c<0||c>=Ye)continue;const h=l>>4,p=u>>4;if((h!==s||p!==r)&&(a=i.chunkAt(h,p),s=h,r=p),!(!a||(e?a.skyLight:a.blockLight)[c<<8|(u&15)<<4|l&15]!==d))for(let _=0;_<6;_++){let f=l,m=c,M=u;if(_===0?f++:_===1?f--:_===2?m++:_===3?m--:_===4?M++:M--,m<0||m>=Ye)continue;const w=f>>4,y=M>>4;if((w!==s||y!==r)&&(a=i.chunkAt(w,y),s=w,r=y),!a)continue;const A=m<<8|(M&15)<<4|f&15,E=n[a.blocks[A]],P=d-(E>1?E:1);if(P<=0)continue;const v=e?a.skyLight:a.blockLight;v[A]<P&&(v[A]=P,t.push(f,m,M,P))}}t.length=0}function yw(i,e,t){let n=Pi;for(let s=Ye-1;s>=0;s--){const r=i.blocks[Lt(e,s,t)],a=Jc(r);a>=15?n=0:n=Math.max(0,n-a),i.skyLight[Lt(e,s,t)]=n}i.recomputeHeight(e,t)}function Mw(i,e,t,n,s,r){const a=t+s,o=n+r,l=e.cx+s,c=e.cz+r,u=i.getChunkIfLoaded(l,c);if(!u)return Ye-1;const d=(a%le+le)%le,h=(o%Ee+Ee)%Ee;return u.columnHeight(d,h)}function yd(i,e){const t=[],n=[];for(let s=0;s<Ee;s++)for(let r=0;r<le;r++)yw(e,r,s);for(let s=0;s<Ee;s++)for(let r=0;r<le;r++){const a=e.cx*le+r,o=e.cz*Ee+s;let l=e.columnHeight(r,s);for(const c of[[1,0],[-1,0],[0,1],[0,-1]]){const u=Mw(i,e,a,o,c[0],c[1]);u>l&&(l=u)}l>=Ye-1&&(l=Ye-2);for(let c=1;c<=l;c++){const u=Lt(r,c,s);e.skyLight[u]>0&&t.push(a,c,o,e.skyLight[u])}}for(let s=0;s<Ye;s++)for(let r=0;r<Ee;r++)for(let a=0;a<le;a++){const o=e.blocks[Lt(a,s,r)],l=Bf(o);if(l>0){const c=Lt(a,s,r);e.blockLight[c]=l,n.push(e.cx*le+a,s,e.cz*Ee+r,l)}}Sw(i,e,t,n),eo(i,!0,t),eo(i,!1,n)}function Sw(i,e,t,n){const s=(a,o)=>{const l=e.cx*le+a,c=e.cz*Ee+o;for(let u=0;u<Ye;u++){const d=Lt(a,u,o),h=e.skyLight[d];h>0&&t.push(l,u,c,h);const p=e.blockLight[d];p>0&&n.push(l,u,c,p)}};for(let a=0;a<le;a++)s(a,0),s(a,Ee-1);for(let a=0;a<Ee;a++)s(0,a),s(le-1,a);const r=(a,o,l)=>{const c=i.getChunkIfLoaded(a,o);if(c)for(let u=0;u<le;u++){const{lx:d,lz:h}=l(u),p=a*le+d,g=o*Ee+h;for(let _=0;_<Ye;_++){const f=Lt(d,_,h),m=c.skyLight[f];m>0&&t.push(p,_,g,m);const M=c.blockLight[f];M>0&&n.push(p,_,g,M)}}};r(e.cx-1,e.cz,a=>({lx:le-1,lz:a})),r(e.cx+1,e.cz,a=>({lx:0,lz:a})),r(e.cx,e.cz-1,a=>({lx:a,lz:Ee-1})),r(e.cx,e.cz+1,a=>({lx:a,lz:0}))}function ww(i,e,t){const n=[],s=[],r=new Int16Array(Ye);for(let c=0;c<Ye;c++)r[c]=i.getSkyLight(e,c,t);let a=Pi;for(let c=Ye-1;c>=0;c--){const u=i.getBlock(e,c,t),d=Jc(u);d>=15?a=0:a=Math.max(0,a-d);const h=r[c];h!==a&&(i.setSkyLight(e,c,t,a),a<h&&n.push(e,c,t,h)),h<a&&s.push(e,c,t,a)}for(let c=0;c<Ye;c++)for(const u of au){const d=e+u[0],h=c+u[1],p=t+u[2];if(h<0||h>=Ye)continue;const g=i.getSkyLight(d,h,p);g>0&&s.push(d,h,p,g)}dp((c,u,d)=>i.getSkyLight(c,u,d),(c,u,d,h)=>i.setSkyLight(c,u,d,h),n,s),eo(i,!0,s)}function Ew(i,e,t,n,s){const r=[],a=[],o=i.getBlockLight(e,t,n);o>0&&(i.setBlockLight(e,t,n,0),r.push(e,t,n,o)),s>0&&(i.setBlockLight(e,t,n,s),a.push(e,t,n,s));for(const u of au){const d=e+u[0],h=t+u[1],p=n+u[2];if(h<0||h>=Ye)continue;const g=i.getBlockLight(d,h,p);g>0&&a.push(d,h,p,g)}dp((u,d,h)=>i.getBlockLight(u,d,h),(u,d,h,p)=>i.setBlockLight(u,d,h,p),r,a),eo(i,!1,a)}const Sl=15,wl=77,El=31,Tw=601,Aw=733,Rw=909;class Cw{constructor(e){L(this,"seedInt");L(this,"campChests",new Set);L(this,"pHeight");L(this,"pDetail");L(this,"pRidge");L(this,"pMountMask");L(this,"pTemp");L(this,"pHumid");L(this,"pCave");L(this,"pCave2");L(this,"pUnderstone");this.seedInt=e>>>0,this.pHeight=new ai(this.seedInt+1),this.pDetail=new ai(this.seedInt+2),this.pRidge=new ai(this.seedInt+3),this.pMountMask=new ai(this.seedInt+Sl),this.pTemp=new ai(this.seedInt+wl),this.pHumid=new ai(this.seedInt+El),this.pCave=new ai(this.seedInt+Tw),this.pCave2=new ai(this.seedInt+Aw),this.pUnderstone=new ai(this.seedInt+Rw)}mountainMaskAt(e,t){return bw(.12,.52,this.pMountMask.fbm2(e*8e-4+Sl,t*8e-4+Sl,2))}temperatureAt(e,t,n){return this.pTemp.noise2(e*.0011,t*.0011)*.75+this.pTemp.noise2(e*.004+wl,t*.004+wl)*.25-(n-un)*.007}humidityAt(e,t){return this.pHumid.noise2(e*.0013+El,t*.0013+El)}columnHeight(e,t){const n=this.pHeight.fbm2(e*.0016,t*.0016,4),s=this.pRidge.ridged2(e*.0045,t*.0045,3),r=this.mountainMaskAt(e,t),a=this.pDetail.fbm2(e*.02,t*.02,3),o=un+n*12+r*(s*34-4)+a*2.5;return ja(Math.round(o),3,Ye-12)}biomeAtColumn(e,t,n){if(n<un-1)return Ot.OCEAN;if(n<=un+1)return Ot.BEACH;const s=this.mountainMaskAt(e,t);if(n>un+26||s>.3&&n>un+12)return Ot.MOUNTAINS;const r=this.temperatureAt(e,t,n),a=this.humidityAt(e,t);return r>.18&&a<.15?Ot.DESERT:r<-.25?Ot.SNOW_TAIGA:a>.05?Ot.FOREST:Ot.PLAINS}generateChunk(e){const t=new Int16Array(le*Ee),n=new Uint8Array(le*Ee);for(let s=0;s<Ee;s++)for(let r=0;r<le;r++){const a=e.cx*le+r,o=e.cz*Ee+s,l=this.columnHeight(a,o);t[s*le+r]=l;const c=this.biomeAtColumn(a,o,l);n[s*le+r]=c,e.setBiome(r,s,c),this.fillColumn(e,r,s,a,o,l,c)}this.placeOreVeins(e,t),this.decorateCaves(e,n,t),this.decorateSurface(e,n,t),this.placeStructures(e,n,t),e.blocks[Lt(0,0,0)]=C.BEDROCK,e.generated=!0,e.recomputeAllHeights(),e.modified=!1}fillColumn(e,t,n,s,r,a,o){const l=Ps(o),c=a<=un,u=a<un-7;e.setBlockRaw(t,0,n,C.BEDROCK);for(let d=1;d<=a;d++){let h;d===a?h=u&&o===Ot.OCEAN?Ny(s,r,this.seedInt)<.5?C.GRAVEL:C.SAND:l.topBlock:d>=a-l.fillerDepth?h=l.fillerBlock:d>1&&o===Ot.DESERT&&d>a-6?h=C.SANDSTONE:h=this.understoneTop(s,r)>d?C.UNDERSTONE:C.STONE,this.shouldCarve(s,d,r,a,c)&&(h=C.AIR),h!==C.AIR&&e.setBlockRaw(t,d,n,h)}if(a<un)for(let d=a+1;d<=un;d++)e.setBlockRaw(t,d,n,C.WATER);l.snow&&!c&&a+1<Ye&&this.shouldSnowCap(o,a)&&e.getBlock(t,a+1,n)===C.AIR&&!this.shouldCarve(s,a+1,r,a,c)&&e.setBlockRaw(t,a+1,n,C.SNOW_BLOCK)}shouldSnowCap(e,t){return e===Ot.MOUNTAINS&&t>un+16}understoneTop(e,t){return 15+Math.round(this.pUnderstone.fbm2(e*.01,t*.01,2)*7)}shouldCarve(e,t,n,s,r){return t<=1||r&&t>s-5?!1:this.pCave.noise3(e*.05,t*.075,n*.05)>.6||t<40&&this.pCave2.noise3(e*.085,t*.11,n*.085)>.72}placeOreVeins(e,t){const n=new ji(Sr(e.cx,e.cz,this.seedInt^24301)),s=[{ore:C.COAL_ORE,count:10,minY:6,maxY:58,size:8},{ore:C.COPPER_ORE,count:6,minY:6,maxY:46,size:7},{ore:C.FERRITE_ORE,count:5,minY:4,maxY:40,size:6},{ore:C.EMBER_ORE,count:3,minY:4,maxY:30,size:5},{ore:C.AURUM_ORE,count:2,minY:2,maxY:24,size:5},{ore:C.AETHERITE_ORE,count:1,minY:2,maxY:15,size:4}];for(const r of s)for(let a=0;a<r.count;a++){const o=n.nextInt(le),l=n.nextInt(Ee),c=t[l*le+o],u=n.intRange(Math.min(r.minY,c-1),Math.min(r.maxY,Math.max(r.minY,c-2)));let d=o,h=u,p=l;const g=n.intRange(Math.max(2,r.size-3),r.size);for(let _=0;_<g;_++){if(h>1&&h<Ye){const m=e.getBlock(d,h,p);(m===C.STONE||m===C.UNDERSTONE)&&e.setBlockRaw(d,h,p,r.ore)}const f=n.nextInt(6);f===0&&d<le-1?d++:f===1&&d>0?d--:f===2?h++:f===3?h--:f===4&&p<Ee-1?p++:f===5&&p>0&&p--}}}decorateCaves(e,t,n){for(let s=0;s<Ee;s++)for(let r=0;r<le;r++){const a=n[s*le+r],o=t[s*le+r],l=Ps(o),c=e.cx*le+r,u=e.cz*Ee+s,d=Math.min(a-2,52);for(let h=2;h<=d;h++){if(e.getBlock(r,h,s)!==C.AIR)continue;const p=e.getBlock(r,h-1,s),g=e.getBlock(r,h+1,s);if(p===C.AIR||g!==C.AIR)continue;const _=$h(c,h,u,this.seedInt^51729);(p===C.STONE||p===C.UNDERSTONE||p===C.DIRT||p===C.SAND)&&(_<.012?e.setBlockRaw(r,h,s,C.GLOWSHROOM):_<.016&&h<30&&p===C.UNDERSTONE?e.setBlockRaw(r,h,s,C.GLOWCRYSTAL):_<.02&&h<22&&p===C.UNDERSTONE?e.setBlockRaw(r,h,s,C.FUME_VENT):_<.05&&l.snow&&g===C.AIR&&e.setBlockRaw(r,h,s,C.ICICLE))}}}decorateSurface(e,t,n){for(let s=0;s<Ee;s++)for(let r=0;r<le;r++){const a=n[s*le+r],o=Ps(t[s*le+r]),l=e.cx*le+r,c=e.cz*Ee+s,u=e.getBlock(r,a,s);if(e.getBlock(r,a+1,s)!==C.AIR||u===C.WATER||u===C.AIR)continue;const d=$h(l,9871,c,this.seedInt);if(u===C.GRASS||u===C.SNOW_GRASS)if(d<o.grassDensity)e.setBlockRaw(r,a+1,s,C.TALL_GRASS);else if(d<o.grassDensity+o.flowerDensity){const h=Tc(l,555,c,this.seedInt)%3;e.setBlockRaw(r,a+1,s,h===0?C.FLOWER_RED:h===1?C.FLOWER_YELLOW:C.FLOWER_BLUE)}else d<o.grassDensity+o.flowerDensity+.004&&e.setBlockRaw(r,a+1,s,C.DEWBERRY_FULL);else if(u===C.SAND&&o.id===Ot.DESERT)if(d<o.cactusDensity){const h=1+Tc(l,999,c,this.seedInt)%3;for(let p=1;p<=h&&a+p<Ye;p++)e.setBlockRaw(r,a+p,s,C.CACTUS)}else d<o.cactusDensity+.003&&e.setBlockRaw(r,a+1,s,C.DEAD_BUSH)}this.placeTrees(e,t,n)}placeTrees(e,t,n){const s=new ji(Sr(e.cx,e.cz,this.seedInt^32485));let r=Ps(t[Ee/2*le+le/2]).treeAttempts;if(r!==0)for(let a=0;a<r;a++){const o=s.intRange(3,le-4),l=s.intRange(3,Ee-4),c=n[l*le+o],u=Ps(t[l*le+o]);if(u.tree==="none")continue;const d=e.getBlock(o,c,l),h=e.getBlock(o,c+1,l);!(d===u.topBlock||u.tree==="pine"&&(d===C.STONE||d===C.SNOW_GRASS||d===C.PERMAFROST))||h!==C.AIR||u.treeAttempts>4&&!s.chance(.85)||(u.tree==="sable"?this.placeSableTree(e,o,c+1,l,s):u.tree==="pine"?this.placePineTree(e,o,c+1,l,s):u.tree==="dune"&&this.placeDuneTree(e,o,c+1,l,s))}}setIfReplaceable(e,t,n,s,r){if(t<0||t>=le||s<0||s>=Ee||n<0||n>=Ye)return;const a=e.getBlock(t,n,s);(a===C.AIR||a===C.LEAVES||a===C.LEAVES_PINE||a===C.LEAVES_DUNE||a===C.TALL_GRASS)&&e.setBlockRaw(t,n,s,r)}placeSableTree(e,t,n,s,r){const a=r.intRange(4,5);for(let c=0;c<a;c++)this.setIfReplaceable(e,t,n+c,s,C.LOG);const o=n+a,l=[{dy:-1,r:2},{dy:0,r:2},{dy:1,r:1},{dy:2,r:1}];for(const c of l)for(let u=-c.r;u<=c.r;u++)for(let d=-c.r;d<=c.r;d++)u===0&&d===0&&c.dy<=1||Math.abs(u)===c.r&&Math.abs(d)===c.r&&c.r>1||this.setIfReplaceable(e,t+u,o+c.dy,s+d,C.LEAVES);this.setIfReplaceable(e,t,o+2,s,C.LEAVES)}placePineTree(e,t,n,s,r){const a=r.intRange(6,9);for(let c=0;c<a;c++)this.setIfReplaceable(e,t,n+c,s,C.LOG_PINE);const o=n+a-1;let l=0;for(let c=o+1;c>=n+1;c--){for(let u=-l;u<=l;u++)for(let d=-l;d<=l;d++)u===0&&d===0&&c<=o||Math.abs(u)+Math.abs(d)>l+1||this.setIfReplaceable(e,t+u,c,s+d,C.LEAVES_PINE);l=(l+1)%3}this.setIfReplaceable(e,t,o+1,s,C.LEAVES_PINE)}placeDuneTree(e,t,n,s,r){const a=r.intRange(3,4);for(let l=0;l<a;l++)this.setIfReplaceable(e,t,n+l,s,C.LOG_DUNE);const o=n+a;for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++)Math.abs(l)===2&&Math.abs(c)===2||this.setIfReplaceable(e,t+l,o,s+c,C.LEAVES_DUNE);for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++)this.setIfReplaceable(e,t+l,o+1,s+c,C.LEAVES_DUNE);this.setIfReplaceable(e,t,o+2,s,C.LEAVES_DUNE)}placeStructures(e,t,n){const s=new ji(Sr(e.cx,e.cz,this.seedInt^22300)),r=Ps(t[Ee/2*le+le/2]);if(s.chance(r.boulderChance)){const a=s.intRange(2,le-3),o=s.intRange(2,Ee-3),l=n[o*le+a],c=s.intRange(3,7);for(let u=0;u<c;u++){const d=a+s.intRange(-2,2),h=o+s.intRange(-2,2),p=l+s.intRange(0,1);d<0||d>=le||h<0||h>=Ee||e.getBlock(d,p,h)===C.AIR&&e.setBlockRaw(d,p,h,s.chance(.6)?C.MOSSY_STONE:C.STONE)}}if(s.chance(r.campChance)){const a=s.intRange(4,le-5),o=s.intRange(4,Ee-5),l=n[o*le+a];let c=!0,u=l,d=l;for(let h=-2;h<=2;h++)for(let p=-2;p<=2;p++){const g=n[(o+p)*le+(a+h)];g>u&&(u=g),g<d&&(d=g)}if(u-d>2&&(c=!1),c)for(let h=-2;h<=2&&c;h++)for(let p=-2;p<=2;p++){const g=n[(o+p)*le+(a+h)];if(e.getBlock(a+h,g,o+p)===C.WATER){c=!1;break}const _=Math.min(un+2,Ye-1);for(let f=g+1;f<=_;f++)if(e.getBlock(a+h,f,o+p)===C.WATER){c=!1;break}if(!c)break}if(c){const h=u;for(let p=-2;p<=2;p++)for(let g=-2;g<=2;g++){const _=e.getBlock(a+p,h,o+g);_!==C.WATER&&_!==C.BEDROCK&&e.setBlockRaw(a+p,h,o+g,C.PLANKS);for(let f=1;f<=3;f++){const m=e.getBlock(a+p,h+f,o+g);m!==C.AIR&&m!==C.PLANKS&&m!==C.WATER&&e.setBlockRaw(a+p,h+f,o+g,C.AIR)}}e.setBlockRaw(a,h+1,o,C.CAMPFIRE),e.setBlockRaw(a+1,h+1,o,C.LOG),e.setBlockRaw(a-1,h+1,o,C.LOG),e.setBlockRaw(a+2,h+1,o+2,C.CHEST),this.campChests.add(`${e.cx*le+a+2},${h+1},${e.cz*Ee+o+2}`)}}}}const oi=ob*Ar;class Lw{constructor(e,t){L(this,"seedInt");L(this,"generator");L(this,"chunks",new Map);L(this,"storedChunks",new Map);L(this,"revisions",new Map);L(this,"time",0);L(this,"cacheKeys",new Float64Array(16).fill(Number.NaN));L(this,"cacheChunks",new Array(16).fill(void 0));this.seedInt=e>>>0,this.generator=t??new Cw(this.seedInt)}chunkAt(e,t){const n=(e*31+t&15)>>>0,s=e*1e5+t;if(this.cacheKeys[n]===s)return this.cacheChunks[n];const r=this.chunks.get(Gi(e,t));return this.cacheKeys[n]=s,this.cacheChunks[n]=r,r}invalidateChunkCache(){this.cacheKeys.fill(Number.NaN),this.cacheChunks.fill(void 0)}get loadedChunkCount(){return this.chunks.size}isChunkLoaded(e,t){return this.chunks.has(Gi(e,t))}getChunkIfLoaded(e,t){return this.chunkAt(e,t)}ensureChunk(e,t){const n=Gi(e,t),s=this.chunks.get(n);if(s)return s;const r=new Bb(e,t);this.generator.generateChunk(r);const a=this.storedChunks.get(n);return a&&a.length===r.blocks.length&&(r.blocks.set(a),r.modified=!0,r.recomputeAllHeights(),this.storedChunks.delete(n)),this.chunks.set(n,r),this.invalidateChunkCache(),yd(this,r),r}unloadChunk(e,t){const n=Gi(e,t),s=this.chunks.get(n);return s&&(s.modified&&this.storedChunks.set(n,s.blocks.slice()),this.chunks.delete(n),this.invalidateChunkCache()),s}getBlock(e,t,n){if(t<0)return C.BEDROCK;if(t>=Ye)return C.AIR;const s=Math.floor(e/le),r=Math.floor(n/Ee),a=this.chunkAt(s,r);return a?a.blocks[Lt(e-s*le,t,n-r*Ee)]:C.AIR}isCampChest(e,t,n){return this.generator.campChests.has(`${e},${t},${n}`)}isBlockLoaded(e,t){return this.isChunkLoaded(Math.floor(e/le),Math.floor(t/Ee))}setBlock(e,t,n,s){if(t<1||t>=Ye)return!1;const r=Math.floor(e/le),a=Math.floor(n/Ee),o=this.chunkAt(r,a);if(!o)return!1;const l=e-r*le,c=n-a*Ee;return o.blocks[Lt(l,t,c)]===s?!1:(o.setBlockRaw(l,t,c,s),o.recomputeHeight(l,c),this.markMeshArea(e,n),ww(this,e,n),Ew(this,e,t,n,Bf(s)),this.bumpRevision(Gi(r,a)),!0)}markMeshArea(e,t){const n=Math.floor(e/le),s=Math.floor(t/Ee);for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++){const o=r===0?0:r===1?(n+1)*le-e:e-(n*le-1),l=a===0?0:a===1?(s+1)*Ee-t:t-(s*Ee-1);if(o*o+l*l>15*15)continue;const c=this.getChunkIfLoaded(n+r,s+a);c&&(c.meshDirty=!0)}}getSkyLight(e,t,n){if(t>=Ye)return 15;if(t<0)return 0;const s=Math.floor(e/le),r=Math.floor(n/Ee),a=this.chunkAt(s,r);return a?a.skyLight[Lt(e-s*le,t,n-r*Ee)]:0}setSkyLight(e,t,n,s){if(t<0||t>=Ye)return;const r=Math.floor(e/le),a=Math.floor(n/Ee),o=this.chunkAt(r,a);o&&o.setSky(e-r*le,t,n-a*Ee,s)}getBlockLight(e,t,n){if(t<0||t>=Ye)return 0;const s=Math.floor(e/le),r=Math.floor(n/Ee),a=this.chunkAt(s,r);return a?a.blockLight[Lt(e-s*le,t,n-r*Ee)]:0}setBlockLight(e,t,n,s){if(t<0||t>=Ye)return;const r=Math.floor(e/le),a=Math.floor(n/Ee),o=this.chunkAt(r,a);o&&o.setBlockLight(e-r*le,t,n-a*Ee,s)}relightChunk(e){e.skyLight.fill(0),e.blockLight.fill(0),yd(this,e)}applySavedBlocks(e,t,n){const s=this.ensureChunk(e,t);s.blocks.set(n),s.modified=!0,this.bumpRevision(Gi(e,t)),s.recomputeAllHeights(),this.relightChunk(s),s.meshDirty=!0}getBiome(e,t){const n=Math.floor(e/le),s=Math.floor(t/Ee),r=this.getChunkIfLoaded(n,s);if(r)return r.getBiome(e-n*le,t-s*Ee);const a=this.generator.columnHeight(e,t);return this.generator.biomeAtColumn(e,t,a)}columnHeight(e,t){const n=Math.floor(e/le),s=Math.floor(t/Ee),r=this.getChunkIfLoaded(n,s);return r?r.columnHeight(e-n*le,t-s*Ee):this.generator.columnHeight(e,t)}highestSolidY(e,t){const n=Math.floor(e/le),s=Math.floor(t/Ee),r=this.getChunkIfLoaded(n,s);return r?r.topSolidY(e-n*le,t-s*Ee):this.generator.columnHeight(e,t)}findSpawn(){const e=(n,s)=>{const r=this.generator.columnHeight(n,s);return this.generator.biomeAtColumn(n,s,r)===Ot.OCEAN||r<=un+1?null:{x:n+.5,y:r+1.02,z:s+.5}},t=e(0,0);if(t)return t;for(let n=1;n<=48;n++){const s=[[n,0],[-n,0],[0,n],[0,-n],[n,n],[-n,n],[n,-n],[-n,-n]];for(const[r,a]of s){const o=e(r,a);if(o)return o}}return{x:.5,y:un+2,z:.5}}advanceTime(e){this.time+=e}get dayFraction(){const e=this.time%oi;return(e<0?e+oi:e)/oi}get dayFactor(){return ja(.5+.75*Math.sin(this.dayFraction*Math.PI*2),.08,1)}get isNight(){return this.dayFraction>.5}setTimeOfDay(e){const t=ja(e,0,.999);this.time=Math.floor(this.time/oi)*oi+Math.floor(t*oi)}skipToMorning(){this.time=(Math.floor(this.time/oi)+1)*oi}chunkRevision(e){return this.revisions.get(e)??0}bumpRevision(e){this.revisions.set(e,(this.revisions.get(e)??0)+1)}modifiedChunkData(){const e=new Map(this.storedChunks);for(const t of this.getModifiedChunks())e.set(Gi(t.cx,t.cz),t.blocks);return e}getModifiedChunks(){const e=[];for(const t of this.chunks.values())t.modified&&e.push(t);return e}}const Pw=70,Iw=.1,Dw=4,Nw=1,Uw=.25,kw=6,Fw=.45,Ow=.6,Bw=.05,zw=1,Md=7,Gw=1.7,Hw=.24,Vw=400;function Ww(i){return i==="peaceful"?0:i==="easy"?.6:i==="hard"?1.5:1}class Xw{constructor(e,t,n={}){L(this,"world");L(this,"renderer");L(this,"scene");L(this,"camera");L(this,"materials");L(this,"chunkRenderer");L(this,"player");L(this,"streamer");L(this,"playerPosition",new B);L(this,"mode");L(this,"difficulty","normal");L(this,"inventory",new Za);L(this,"equipment",new $a);L(this,"mining",new CM);L(this,"drops",new Qy);L(this,"projectiles",new EM);L(this,"score",new DM(oi));L(this,"chunkEncoder",new JM);L(this,"containers",new Ya);L(this,"entities");L(this,"stats",new Ja);L(this,"entityRenderer");L(this,"attackCooldown",0);L(this,"bowCooldown",0);L(this,"trailTimer",0);L(this,"particles",new gw(0));L(this,"particleRenderer",null);L(this,"blockColors",null);L(this,"clouds",null);L(this,"stepDistance",0);L(this,"digSoundTimer",0);L(this,"quality");L(this,"respawnPoint",null);L(this,"events",{});L(this,"target",null);L(this,"dropRenderer",null);L(this,"rng");L(this,"selection");L(this,"atlas");L(this,"background",new Xe);L(this,"clock");L(this,"lastFrame");L(this,"heldView",null);L(this,"showHand",!0);L(this,"handInput",{swinging:!1,used:0});L(this,"lastHandFrame",0);L(this,"mobHurtSeen",new WeakMap);const s=n.quality??"medium";this.quality=s;const r=is[s],a=n.renderDistance??r.renderDistance,o=t.findSpawn();this.world=t,this.score.reset(t.time),this.clock=n.clock??(()=>performance.now()),this.lastFrame=this.clock(),this.mode=n.mode??"survival",this.difficulty=n.difficulty??"normal",this.rng=new ji(t.seedInt^24301),this.player=new kM(t,o,{canFly:this.mode==="creative"}),this.entities=new Py(new ji(t.seedInt^12648430)),this.renderer=new rb({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,r.pixelRatioCap)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=Zt,this.scene=new uf,this.scene.background=this.background,this.camera=new bn(Pw,window.innerWidth/window.innerHeight,Iw,(a+2)*16),this.camera.rotation.order="YXZ",this.selection=new Qm(new eg(new mi(1.004,1.004,1.004)),new xf({color:1053720,transparent:!0,opacity:.7})),this.selection.visible=!1,this.scene.add(this.selection),this.entityRenderer=new ew(this.scene,t),this.particles.setCap(r.particles),this.particleRenderer=new uw(this.scene,Vw),this.clouds=new ow(this.scene,t.seedInt,a*16),this.clouds.setVisible(r.clouds),this.atlas=up(),this.materials=hp(this.atlas,s);for(const l of[this.materials.terrain,this.materials.water,this.materials.plants])l.uniforms.uFogDistance.value=a*16;this.chunkRenderer=new qS(this.scene,t,{atlas:this.atlas,materials:this.materials}),this.streamer=new bd(t,this.chunkRenderer,{renderDistance:a}),this.streamer.loadAllNow(o.x,o.z,Nw),this.syncCamera(),this.chunkRenderer.update(this.chunkX,this.chunkZ),this.applySky()}get streamStats(){return this.streamer.stats}get atlasCanvas(){return this.atlas.image}attachIcons(e){this.blockColors=new cw(this.atlasCanvas),this.dropRenderer?.dispose(),this.dropRenderer=new ZS(this.scene,e),this.heldView=new jS(this.camera.fov,e)}snapshot(){const{position:e,yaw:t,pitch:n}=this.player.state;return{seed:this.world.seedInt,mode:this.mode,time:this.world.time,player:{x:e.x,y:e.y,z:e.z,yaw:t,pitch:n,respawn:this.respawnPoint},stats:this.stats.toJSON(),inventory:this.inventory.toJSON(),armor:this.equipment.toJSON(),containers:this.containers.toJSON(),entities:this.entities.toJSON(),chunks:this.world.modifiedChunkData()}}saveFile(){const e=this.snapshot(),t=QM(e,(n,s)=>this.chunkEncoder.encode(n,this.world.chunkRevision(n),s));return this.chunkEncoder.retain(e.chunks.keys()),t}restore(e){this.world.time=e.time,this.score.reset(this.world.time),this.inventory=Za.fromJSON(e.inventory),this.equipment=$a.fromJSON(e.armor),this.stats=Ja.fromJSON(e.stats),this.containers=Ya.fromJSON(e.containers),this.entities.load(e.entities),this.respawnPoint=e.player.respawn,this.drops.clear(),this.projectiles.clear(),this.mining.reset(),this.player.spawnAt(e.player),this.player.state.yaw=e.player.yaw,this.player.state.pitch=e.player.pitch,this.streamer.loadAllNow(e.player.x,e.player.z,1),this.syncCamera()}setRenderDistance(e){if(e!==this.streamer.renderDistance){this.streamer=new bd(this.world,this.chunkRenderer,{renderDistance:e}),this.camera.far=(e+2)*16,this.camera.updateProjectionMatrix();for(const t of[this.materials.terrain,this.materials.water,this.materials.plants])t.uniforms.uFogDistance.value=e*16}}setPixelRatioCap(e){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,e)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1)}get creative(){return this.mode==="creative"}damageScale(){return Ww(this.difficulty)}update(e){const t=this.clock(),n=Math.min(Math.max((t-this.lastFrame)/1e3,0),Uw);this.lastFrame=t,this.handInput={swinging:!!(e.active&&(e.attack||e.uses>0))},this.inventory.selectedIndex=e.hotbarSlot,e.active&&this.playerAlive&&(this.player.look(e.dyaw,e.dpitch),this.player.move(e.move,n));const{x:s,y:r,z:a}=this.player.state.position;this.streamer.update(s,a),this.syncCamera(),this.updateTarget(),e.active&&this.playerAlive?(this.tickStats(n,e.move),this.tickEntities(n),this.playerAlive&&this.interact(e,n)):this.mining.reset(),e.active&&(this.drops.tick(this.world,n,{x:s,y:r,z:a},o=>{const l=this.inventory.add(o);return(!l||l.count<o.count)&&this.sound("pickup","plant"),l}),this.tickProjectiles(n)),this.particles.step(n,this.world),e.active&&this.footsteps(n)}playerHit(e,t,n){const s=this.player.state.position;return Math.abs(e-s.x)<.45&&t>s.y-.2&&t<s.y+1.9&&Math.abs(n-s.z)<.45}tickProjectiles(e){if(this.projectiles.count===0)return;if(this.trailTimer+=e,this.trailTimer>=Bw){this.trailTimer=0;for(const n of this.projectiles.list)this.trailParticle(n.x,n.y,n.z,n.hostile)}const t=this.projectiles.tick(this.world,e,(n,s,r)=>{if(n.hostile){const o=Math.max(1,Math.ceil(r/.15));for(let l=1;l<=o;l++){const c=r*l/o;if(this.playerHit(n.x+s.x*c,n.y+s.y*c,n.z+s.z*c))return this.playerAlive&&!this.creative&&this.hurtPlayer(n.damage,"mob",null),!0}return!1}const a=this.entities.raycast(n,s,r);return a?(this.entities.damage(a.entity,n.damage,n.x,n.z),this.sound("hurt","wool"),!0):!1});for(const n of t)n.blocked&&this.particles.burst(n.x,n.y,n.z,[15262415],this.rng,3)}trailParticle(e,t,n,s=!1){const r=this.particles;r.cap<=0||r.particles.length>=r.cap||r.particles.push({x:e,y:t,z:n,vx:0,vy:0,vz:0,life:.16,maxLife:.16,color:s?16739166:15262415,size:s?.09:.06})}sound(e,t,n=1){this.events.onSound?.(e,t,n)}creatureSounds(e){const{x:t,y:n,z:s}=this.player.state.position;for(const r of this.entities.entities){const a=Math.hypot(r.x-t,r.y-n,r.z-s);if(a>18)continue;const o=Math.max(0,1-a/18),l=r.def.model??"biped",c=this.mobHurtSeen.get(r)??0;r.hurtTime>c&&this.sound("mob_hurt",l,o),this.mobHurtSeen.set(r,r.hurtTime),Math.random()<e*.07&&this.sound(`mob_${l}`,l,o*.8)}}materialOf(e){return pt(e).material}footsteps(e){const t=this.player.state;if(!t.onGround||t.flying){this.stepDistance=0;return}if(this.stepDistance+=Math.hypot(t.velocity.x,t.velocity.z)*e,this.stepDistance<Gw)return;this.stepDistance=0;const{x:n,y:s,z:r}=t.position,a=this.world.getBlock(Math.floor(n),Math.floor(s)-1,Math.floor(r));a!==C.AIR&&this.sound("step",this.materialOf(a))}setQuality(e){this.quality=e;const t=is[e];this.particles.setCap(t.particles),this.clouds?.setVisible(t.clouds)}updateTarget(){const e=this.player.eyePosition(),t=this.player.lookDirection(),n=this.creative?Uh:Nh,s=Jf(this.world,e.x,e.y,e.z,t.x,t.y,t.z,n*Math.SQRT2+.001);this.target=s&&Qb(e.x,e.y,e.z,s,n)?s:null,this.selection.visible=this.target!==null,this.target&&this.selection.position.set(this.target.x+.5,this.target.y+.5,this.target.z+.5)}tickEntities(e){if(this.difficulty==="peaceful")for(let a=this.entities.entities.length-1;a>=0;a--)this.entities.entities[a].def.category==="hostile"&&this.entities.entities.splice(a,1);const{x:t,y:n,z:s}=this.player.state.position,r=this.difficulty==="peaceful";this.entities.tick(this.world,{x:t,y:n,z:s,alive:this.playerAlive&&!this.creative&&!r,eyeHeight:this.player.eyePosition().y-n},e,{damagePlayer:(a,o,l,c)=>{const u=a*this.damageScale();if(u<=0)return;const d=this.player.state.velocity;d.x+=l*Md,d.z+=c*Md,d.y=Math.max(d.y,4),this.hurtPlayer(u,"mob",o)},dropLoot:(a,o,l,c)=>this.drops.spawn(a,o,l,c),onKill:(a,o)=>{o&&!this.creative&&this.score.kill(),o&&this.events.onKilled?.()},shootProjectile:(a,o,l,c)=>{this.difficulty!=="peaceful"&&(this.projectiles.shoot(a,o,l,c*this.damageScale(),!0),this.sound("place","wood"))}}),this.creatureSounds(e)}get playerAlive(){return!this.stats.dead}hurtPlayer(e,t,n=null){if(this.creative||this.stats.dead)return;this.syncArmor();const s=this.stats.damage(e,t);s.amount<=0||((s.absorbed??0)>0&&this.equipment.wear(),this.events.onPlayerDamaged?.(s.amount,t,n),this.sound("hurt","wool"),s.died&&this.die())}die(){const{x:e,y:t,z:n}=this.player.state.position,s=qM(this.inventory);for(const r of this.equipment.slots)r&&s.push(r);this.equipment.clear();for(const r of s)this.drops.spawn(r,e+this.rng.range(-.6,.6),t+1,n+this.rng.range(-.6,.6),this.rng.range(2,5),1.5);this.mining.reset(),this.score.update(this.world.time),this.events.onDeath?.(this.stats.lastDamage)}respawn(){const e=this.respawnPoint??this.world.findSpawn();this.player.spawnAt(e),this.stats.respawn(),this.score.reset(this.world.time),this.streamer.loadAllNow(e.x,e.z,1),this.syncCamera()}syncArmor(){this.stats.armorPoints=this.equipment.points,this.stats.armorToughness=this.equipment.toughness}tickStats(e,t){if(this.creative||this.stats.dead)return;this.difficulty==="peaceful"&&this.stats.hunger<20&&(this.stats.hunger=20),this.syncArmor();const n=this.player.state,s=this.player.eyePosition(),r=this.stats.tick(e,{y:n.position.y,onGround:n.onGround,inWater:n.inWater,headInWater:Ir(this.world.getBlock(Math.floor(s.x),Math.floor(s.y),Math.floor(s.z))),flying:n.flying,moving:t.forward!==0||t.strafe!==0,sprinting:n.sprinting});for(const a of r)(a.absorbed??0)>0&&this.equipment.wear(),this.events.onPlayerDamaged?.(a.amount,a.source,null),this.sound("hurt","wool"),a.died&&this.die()}hitEntity(){const e=this.player.eyePosition(),t=this.player.lookDirection(),n=this.creative?Uh:Nh,s=this.target?this.target.distance:n,r=this.entities.raycast(e,t,Math.min(n,s+.01));if(!r)return!1;if(this.attackCooldown>0)return!0;this.attackCooldown=Fw;const a=this.inventory.selected,o=a?gi(a.item):void 0,{x:l,z:c}=this.player.state.position;return this.entities.damage(r.entity,o?o.damage:zw,l,c),o&&!this.creative&&this.inventory.damage(this.inventory.selectedIndex,1),!0}interact(e,t){const n=this.inventory.selected?.item??null;if(this.attackCooldown=Math.max(0,this.attackCooldown-t),this.bowCooldown=Math.max(0,this.bowCooldown-t),e.attack&&this.hitEntity())this.mining.reset();else if(e.attack){const s=this.mining.tick(this.world,this.target,n,t,this.creative);s&&this.onMiningEvent(s),this.digSoundTimer-=t,!s&&this.target&&this.mining.progress>0&&this.digSoundTimer<=0&&(this.digSoundTimer=Hw,this.sound("dig",this.materialOf(this.target.id)))}else this.mining.reset();if(e.uses>0&&Ji(n??"")?.useAction==="bow")this.fireArrow();else for(let s=0;s<e.uses&&this.target;s++)this.use(this.target,e.move.sneak)}fireArrow(){if(this.bowCooldown>0)return;const e=Ji("bow")?.projectile;if(!e||!this.creative&&!this.inventory.consume("arrow",1))return;this.bowCooldown=Ow;const t=this.player.eyePosition(),n=this.player.lookDirection();this.projectiles.shoot({x:t.x+n.x*.4,y:t.y+n.y*.4,z:t.z+n.z*.4},n,e.speed,e.damage),this.sound("place","wood")}fumeBurst(e){this.particles.burst(e.x+.5,e.y+1.05,e.z+.5,[12174025],this.rng,10),this.sound("dig","stone")}seedCampChest(e){if(!this.world.isCampChest(e.x,e.y,e.z)||this.containers.get(e.x,e.y,e.z))return;const t=this.containers.open("chest",e.x,e.y,e.z);if(t.kind!=="chest")return;let n=0;for(const s of yM(this.rng)){if(n>=t.slots.length)break;t.slots[n++]=s}}onMiningEvent(e){if(this.events.onMining?.(e),e.kind==="broken"){this.creative||this.score.blockBroken(),this.sound("break",this.materialOf(e.id)),this.blockColors&&this.particles.burst(e.x+.5,e.y+.5,e.z+.5,this.blockColors.colorsFor(e.id),this.rng),e.harvest&&this.dropBlock(e.id,e);for(const t of this.containers.remove(e.x,e.y,e.z))this.drops.spawn(t,e.x+.5,e.y+.5,e.z+.5);for(const t of _M(this.world,e.x,e.y,e.z))this.creative||this.dropBlock(t.id,t);e.wear>0&&this.inventory.damage(this.inventory.selectedIndex,e.wear)}}dropBlock(e,t){for(const n of Jy(e,this.rng))this.drops.spawn(n,t.x+.5,t.y+.5,t.z+.5)}use(e,t){if(!t){this.seedCampChest(e);const o=gM(this.world,this.containers,e);if(o){o.kind==="bed"&&(this.respawnPoint=o.spawn),o.kind==="fume"&&this.fumeBurst(o.at),this.events.onInteract?.(o);return}}const n=this.inventory.selectedIndex,s=this.inventory.selected;if(!s)return;if(Va(s.item)){!this.creative&&this.stats.eat(s.item)&&(this.inventory.removeAt(n,1),this.sound("eat","plant"));return}if(Ji(s.item)?.useAction==="bone_meal"){oM(this.world,e.x,e.y,e.z,this.rng)&&!this.creative&&this.inventory.removeAt(n,1);return}const r=mM(this.world,e,s.item);if(r.ok){r.wear>0&&!this.creative&&this.inventory.damage(n,r.wear),r.consume&&!this.creative&&this.inventory.removeAt(n,1),r.give&&this.giveOrDrop(r.give);return}const a=pM(this.world,e,s.item,this.player.state.position);if(!a.ok){this.events.onPlaceFailed?.(a.reason);return}this.sound("place",this.materialOf(a.blockId)),this.events.onPlaced?.(),this.creative||(this.inventory.removeAt(n,1),a.give&&this.giveOrDrop(a.give))}giveOrDrop(e){const t=this.inventory.add(e);if(!t)return;const{x:n,y:s,z:r}=this.player.state.position;this.drops.spawn(t,n,s+1,r)}tick(){this.world.advanceTime(1),this.creative||this.score.update(this.world.time);const e=If/1e3;for(const[t,n,s,r]of this.containers.furnaces()){const a=Wy(r,e);if(!a.changed)continue;const o=this.world.getBlock(t,n,s);(o===C.FURNACE||o===C.FURNACE_LIT)&&this.world.setBlock(t,n,s,a.lit?C.FURNACE_LIT:C.FURNACE)}for(const t of this.world.chunks.values())for(let n=0;n<kw;n++){const s=t.cx*le+this.rng.nextInt(le),r=t.cz*Ee+this.rng.nextInt(Ee),a=1+this.rng.nextInt(Ye-2);lM(this.world,s,a,r,this.rng)}}render(){this.applySky(),this.chunkRenderer.update(this.chunkX,this.chunkZ),this.chunkRenderer.rebuildBudgeted(Dw),this.dropRenderer?.sync(this.drops.drops,this.clock()/1e3),this.entityRenderer.sync(this.entities.entities.concat(this.entities.corpses),this.camera.position,this.camera.far,Math.max(this.world.dayFactor,Bs),this.clock()/1e3);const e=Math.max(this.world.dayFactor,Bs);this.particleRenderer?.sync(this.particles.particles,.35+.65*e),this.clouds?.update(this.camera.position.x,this.camera.position.z,this.clock()/1e3,e),this.renderer.render(this.scene,this.camera);const t=this.heldView;if(t&&this.showHand&&this.playerAlive){const n=this.clock(),s=Math.min(Math.max((n-this.lastHandFrame)/1e3,0),.1),r=this.player.state.velocity,{x:a,y:o,z:l}=this.player.eyePosition(),c=.3+.7*Math.max(this.world.getSkyLight(Math.floor(a),Math.floor(o),Math.floor(l))/15*e,this.world.getBlockLight(Math.floor(a),Math.floor(o),Math.floor(l))/15);this.lastHandFrame=n,t.setItem(this.inventory.slots[this.inventory.selectedIndex]??null),t.update(s,{swinging:this.handInput.swinging,speed:this.player.state.onGround?Math.hypot(r.x,r.z):0,light:Math.min(1,c)}),t.render(this.renderer,this.camera.aspect)}}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1)}dispose(){this.dropRenderer?.dispose(),this.particleRenderer?.dispose(),this.clouds?.dispose(this.scene),this.entityRenderer.dispose();for(const e of this.world.chunks.values())this.chunkRenderer.dispose(e.cx,e.cz);this.materials.terrain.dispose(),this.materials.water.dispose(),this.materials.plants.dispose(),this.atlas.dispose(),this.renderer.dispose()}get chunkX(){return Math.floor(this.player.state.position.x/le)}get chunkZ(){return Math.floor(this.player.state.position.z/Ee)}syncCamera(){const{position:e,yaw:t,pitch:n}=this.player.state,s=this.player.eyePosition();this.playerPosition.set(e.x,e.y,e.z),this.camera.position.set(s.x,s.y,s.z),this.camera.rotation.set(n,t,0)}applySky(){const e=Math.max(this.world.dayFactor,Bs),t=vw(e);this.background.setRGB(t.horizon[0],t.horizon[1],t.horizon[2]),(this.sky??(this.sky=new aw(this.scene))).update(this.camera,t,this.world.dayFraction);for(const n of[this.materials.terrain,this.materials.water,this.materials.plants])n.uniforms.uDay.value=e,n.uniforms.uFogColor.value.setRGB(t.fog[0],t.fog[1],t.fog[2]),n.uniforms.uCameraPosition.value.copy(this.camera.position)}}const Kw=300,fp=.0025,qw=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","ShiftLeft","ShiftRight"]),kn={forward:"KeyW",back:"KeyS",left:"KeyA",right:"KeyD",jump:"Space",sneak:"ShiftLeft",inventory:"KeyE",fly:"KeyF"};let to=new Map,Ic=new Set;function Sd(i){to=new Map,Ic=new Set;const e=new Set(Object.values(i));for(const t of Object.keys(kn))i[t]!==kn[t]&&(to.set(i[t],kn[t]),e.has(kn[t])||Ic.add(kn[t]))}function Yw(i){return to.has(i)?to.get(i):Ic.has(i)?"Unbound":i}function $w(i){return i.replace(/^Key/,"").replace(/^Digit/,"").replace("Arrow","").replace("Left","L ").replace("Right","R ").replace("Space","Space").trim()}const li={prev:[],moving:!1,t:0};function Zw(i,e,t,n,s,r){const a=Math.min(.05,(t-(li.t||t))/1e3);li.t=t;const o=n&&navigator.getGamepads?[...navigator.getGamepads()].find(f=>f&&f.connected):null;if(!o){li.moving&&(i.analogForward=0,i.analogStrafe=0,li.moving=!1);return}const l=f=>Math.abs(f)<.2?0:f,c=f=>!!o.buttons[f]?.pressed,u=li.prev,d=f=>c(f)&&!u[f],h=l(o.axes[0]??0),p=l(o.axes[1]??0),g=l(o.axes[2]??0),_=l(o.axes[3]??0);d(9)&&i.locked&&r(),i.locked&&((h||p||li.moving)&&(i.analogStrafe=h,i.analogForward=-p,li.moving=!!(h||p)),(g||_)&&ou(i,g*a*650,_*a*650,fp),c(0)!==!!u[0]&&(c(0)?i.held.add("Space"):i.held.delete("Space")),c(1)!==!!u[1]&&(c(1)?i.held.add("ShiftLeft"):i.held.delete("ShiftLeft")),c(7)!==!!u[7]&&(i.attack=c(7)),d(6)&&i.usePresses++,d(4)&&no(i,i.hotbarSlot-1,e),d(5)&&no(i,i.hotbarSlot+1,e),d(3)&&e.onToggleInventory?.(),d(2)&&lu(i,"KeyF",!0,!1,t,e,{canFly:s}),d(10)&&(i.sprintLatched=!i.sprintLatched));for(let f=0;f<17;f++)u[f]=c(f)}function Jw(){return{held:new Set,locked:!1,flying:!1,sprintLatched:!1,lastForwardTapMs:Number.NEGATIVE_INFINITY,lookYaw:0,lookPitch:0,hotbarSlot:0,attack:!1,usePresses:0,analogForward:0,analogStrafe:0,lookScale:1,invertY:!1}}function wd(i,e,t){const n=e.some(r=>i.held.has(r))?1:0,s=t.some(r=>i.held.has(r))?1:0;return n-s}function Ed(i){return Math.max(-1,Math.min(1,i))}function Qw(i){const e=Ed(wd(i,["KeyW","ArrowUp"],["KeyS","ArrowDown"])+i.analogForward),t=Ed(wd(i,["KeyD","ArrowRight"],["KeyA","ArrowLeft"])+i.analogStrafe);return{forward:e,strafe:t,jump:i.held.has("Space"),sneak:i.held.has("ShiftLeft")||i.held.has("ShiftRight"),sprint:e>0&&i.sprintLatched,fly:i.flying}}function ou(i,e,t,n){i.locked&&(i.lookYaw-=e*n*i.lookScale,i.lookPitch-=t*n*i.lookScale*(i.invertY?-1:1))}function jw(i){const e={dyaw:i.lookYaw,dpitch:i.lookPitch};return i.lookYaw=0,i.lookPitch=0,e}function Dc(i){i.held.clear(),i.sprintLatched=!1,i.attack=!1,i.usePresses=0,i.analogForward=0,i.analogStrafe=0}function e1(i,e,t){return e===0?(i.attack=t&&i.locked,i.locked):e===2?(t&&i.locked&&i.usePresses++,i.locked):!1}function t1(i){const e=i.usePresses;return i.usePresses=0,e}function no(i,e,t){const n=(Math.floor(e)%Jt+Jt)%Jt;n!==i.hotbarSlot&&(i.hotbarSlot=n,t.onHotbarSelect?.(n))}function Nc(i,e,t){i.locked!==e&&(i.locked=e,e||Dc(i),t.onPauseChange?.(!e))}function lu(i,e,t,n,s,r,a){if(e==="F3")return t&&!n&&r.onToggleDebug?.(),!0;if(e==="KeyE")return t&&!n&&r.onToggleInventory?.(),!0;if(e.startsWith("Digit")){const o=Number(e.slice(5))-1;return Number.isInteger(o)&&o>=0&&o<Jt?(t&&!n&&(i.hotbarSlot=o,r.onHotbarSelect?.(o)),!0):!1}return i.locked?e==="KeyF"?(t&&!n&&a.canFly&&(i.flying=!i.flying,r.onFlyChange?.(i.flying)),!0):qw.has(e)?(t?(e==="KeyW"&&!n&&(s-i.lastForwardTapMs<=Kw&&(i.sprintLatched=!0),i.lastForwardTapMs=s),i.held.add(e)):(i.held.delete(e),e==="KeyW"&&(i.sprintLatched=!1)),!0):!1:(t||i.held.delete(e),!1)}function n1(i,e,t={},n={}){const s=n.sensitivity??fp,r=n.now??(()=>performance.now()),a={canFly:n.canFly??!1},o=()=>{if(document.pointerLockElement!==i){const f=i.requestPointerLock();f instanceof Promise&&f.catch(()=>{})}},l=()=>{Nc(e,document.pointerLockElement===i,t)},c=f=>{const m=f.target;m instanceof HTMLElement&&(m.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(m.tagName))||lu(e,Yw(f.code),f.type==="keydown",f.repeat,r(),t,a)&&f.preventDefault()},u=()=>document.pointerLockElement===i,d=f=>{u()&&ou(e,f.movementX,f.movementY,s)},h=f=>{u()&&e1(e,f.button,f.type==="mousedown")&&f.preventDefault()},p=f=>{!u()||!e.locked||f.deltaY===0||(f.preventDefault(),no(e,e.hotbarSlot+Math.sign(f.deltaY),t))},g=()=>{Dc(e)},_=f=>{f.preventDefault()};return i.addEventListener("click",o),i.addEventListener("contextmenu",_),document.addEventListener("pointerlockchange",l),document.addEventListener("mousemove",d),document.addEventListener("mousedown",h),document.addEventListener("mouseup",h),window.addEventListener("wheel",p,{passive:!1}),window.addEventListener("keydown",c),window.addEventListener("keyup",c),window.addEventListener("blur",g),()=>{i.removeEventListener("click",o),i.removeEventListener("contextmenu",_),document.removeEventListener("pointerlockchange",l),document.removeEventListener("mousemove",d),document.removeEventListener("mousedown",h),document.removeEventListener("mouseup",h),window.removeEventListener("wheel",p),window.removeEventListener("keydown",c),window.removeEventListener("keyup",c),window.removeEventListener("blur",g),document.pointerLockElement===i&&document.exitPointerLock(),Dc(e)}}const pp=["en","ar"],i1=new Set(["ar"]),qt=new Map,Yt=new Map;function mn(i){return i.split("_").map(e=>e.charAt(0).toUpperCase()+e.slice(1)).join(" ")}const io={wool:"White Wool",wool_red:"Red Wool",wool_blue:"Blue Wool",wool_yellow:"Yellow Wool",flower_red:"Red Flower",flower_yellow:"Yellow Flower",flower_blue:"Blue Flower",mushroom_red:"Red Mushroom",mushroom_brown:"Brown Mushroom",ferro_lantern:"Ferro Lantern",furnace_lit:"Furnace (Lit)",door_closed:"Oak Door",door_open:"Oak Door (Open)",farmland_wet:"Wet Farmland",dewberry_full:"Dewberry Bush",dewberry_empty:"Dewberry Bush (Empty)",rosestone:"Rosestone",palestone:"Palestone",straw_bale:"Straw Bale",wool_green:"Green Wool",wool_black:"Black Wool",emberlight:"Emberlight",glowshroom:"Glowshroom",understone:"Understone",understone_bricks:"Understone Bricks",permafrost:"Permafrost",frostglass:"Frostglass",ice:"Ice",cactus:"Cactus",wheat_0:"Wheat Sprout",wheat_1:"Young Wheat",wheat_2:"Growing Wheat",wheat_3:"Ripe Wheat",sapling_sable:"Sable Sapling",sapling_pine:"Pine Sapling",sapling_dune:"Dune Willow Sapling",log:"Sable Log",leaves:"Sable Leaves",log_pine:"Pine Log",leaves_pine:"Pine Leaves",log_dune:"Dune Willow Log",leaves_dune:"Dune Willow Leaves",stone_shard:"Stone Shard",cobbled_understone:"Cobbled Understone"},mp={air:"الهواء",stone:"حجر",grass:"عشب",dirt:"تراب",cobblestone:"حجر مكسر",sand:"رمل",sandstone:"حجر رملي",gravel:"حصى",water:"ماء",log:"جذع سابل",leaves:"أوراق سابل",planks:"ألواح خشبية",glass:"زجاج",coal_ore:"خام الفحم",copper_ore:"خام النحاس",ferrite_ore:"خام الفيريت",aurum_ore:"خام الأوروم",aetherite_ore:"خام الإيثريت",ember_ore:"خام الجمر",bedrock:"صخر الأساس",snow_block:"كتلة ثلج",snow_grass:"عشب ثلجي",ice:"جليد",permafrost:"أرض متجمدة",frostglass:"زجاج صقيعي",glowcrystal:"بلورة مضيئة",icicle:"دلاية جليدية",cactus:"صبار",tall_grass:"عشب طويل",flower_red:"زهرة حمراء",flower_yellow:"زهرة صفراء",flower_blue:"زهرة زرقاء",mushroom_red:"فطر أحمر",mushroom_brown:"فطر بني",dead_bush:"شجيرة يابسة",torch:"مشعل",crafting_table:"طاولة صناعة",furnace:"فرن",furnace_lit:"فرن موقَد",chest:"صندوق",bed:"سرير",door_closed:"باب خشبي",door_open:"باب خشبي (مفتوح)",bricks:"طوب",stone_bricks:"طوب حجري",mossy_stone:"حجر مطحلب",sandstone_bricks:"طوب رملي",emberstone:"حجر الجمر",emberstone_bricks:"طوب الجمر",rustrock:"صخر الصدأ",rustrock_bricks:"طوب الصدأ",emberlight:"ضوء الجمر",understone:"حجر الأعماق",understone_bricks:"طوب الأعماق",fume_vent:"فتحة أبخرة",farmland:"أرض زراعية",farmland_wet:"أرض زراعية مبللة",wheat_0:"شتلة قمح",wheat_1:"قمح صغير",wheat_2:"قمح متوسط",wheat_3:"قمح ناضج",log_pine:"جذع صنوبر",leaves_pine:"أوراق صنوبر",log_dune:"جذع صفصاف الدون",leaves_dune:"أوراق صفصاف الدون",clay:"طين",voidrock:"صخر العدم",wool:"صوف أبيض",wool_red:"صوف أحمر",wool_blue:"صوف أزرق",wool_yellow:"صوف أصفر",ferro_lantern:"فانوس فيريتي",campfire:"نار مخيم",glowshroom:"فطر مضيء",crystal_block:"كتلة بلورية",aurum_block:"كتلة أوروم",ferrite_block:"كتلة فيريت",copper_block:"كتلة نحاس",coal_block:"كتلة فحم",sapling_sable:"شتلة سابل",sapling_pine:"شتلة صنوبر",sapling_dune:"شتلة صفصاف الدون",dewberry_full:"نبتة توت الندى",dewberry_empty:"نبتة توت الندى (فارغة)",rosestone:"حجر وردي",palestone:"حجر شاحب",straw_bale:"بالة قش",wool_green:"صوف أخضر",wool_black:"صوف أسود"},s1={stick:"عصا",coal:"فحم",charcoal:"فحم نباتي",raw_ferrite:"فيريت خام",ferrite_ingot:"سبيكة فيريت",raw_copper:"نحاس خام",copper_ingot:"سبيكة نحاس",raw_aurum:"أوروم خام",aurum_ingot:"سبيكة أوروم",aetherite_gem:"جوهرة إيثريت",ember_dust:"غبار الجمر",clay_ball:"كرة طين",brick:"طوبة",stone_shard:"شظية حجر",string:"خيط",leather:"جلد",feather:"ريشة",bone:"عظم",ground_bone:"عظم مطحون",wheat:"قمح",seeds:"بذور",cobbled_understone:"حجر أعماق مكسر"},r1={apple:"تفاحة",bread:"خبز",dewberry:"توت الندى",raw_meat:"لحم نيء",cooked_meat:"لحم مشوي"},a1={pickaxe:"معول",axe:"فأس",shovel:"مجرفة",hoe:"معزقة",sword:"سيف"},o1={head:"خوذة",chest:"درع صدر",legs:"بنطال",feet:"حذاء"},l1={wood:"Wooden",stone:"Stone",ferrite:"Ferrite",aurum:"Aurum",aetherite:"Aetherite"},gp={wood:"خشبي",stone:"حجري",ferrite:"فيريتي",aurum:"أورومي",aetherite:"إيثريتي"},c1={head:"Helmet",chest:"Chestplate",legs:"Leggings",feet:"Boots"};for(const i of uo)i&&(qt.set(`block.${i.name}`,io[i.name]??mn(i.name)),Yt.set(`block.${i.name}`,mp[i.name]??io[i.name]??mn(i.name)));for(const i of uo)i&&(Qc.has(i.name)||(qt.set(`item.${i.name}`,io[i.name]??mn(i.name)),Yt.set(`item.${i.name}`,mp[i.name]??mn(i.name))));for(const i of zf)qt.set(`item.${i}`,io[i]??mn(i)),Yt.set(`item.${i}`,s1[i]??mn(i));for(const i of Gf)qt.set(`item.${i.id}`,mn(i.id)),Yt.set(`item.${i.id}`,r1[i.id]??mn(i.id));qt.set("item.bow","Shortbow");Yt.set("item.bow","قوس قصير");qt.set("item.arrow","Arrow");Yt.set("item.arrow","سهم");qt.set("item.ground_bone","Ground Bone");Yt.set("item.ground_bone","عظم مطحون");qt.set("item.name_tag","Name Tag");Yt.set("item.name_tag","بطاقة تسمية");qt.set("item.bucket","Bucket");Yt.set("item.bucket","دلو");qt.set("item.water_bucket","Water Bucket");Yt.set("item.water_bucket","دلو ماء");for(const i of Hf)for(const e of Vf)qt.set(`item.${i.name}_${e}`,`${l1[i.name]} ${mn(e)}`),Yt.set(`item.${i.name}_${e}`,`${a1[e]??mn(e)} ${gp[i.name]}`);qt.set("item.ferrite_shears","Ferrite Shears");Yt.set("item.ferrite_shears","مقص فيريتي");for(const i of Wf)for(const e of Xf)qt.set(`item.${i.name}_${e}`,`${mn(i.name)} ${c1[e]}`),Yt.set(`item.${i.name}_${e}`,`${o1[e]} ${gp[i.name]??mn(i.name)}`);const u1={bramblehog:"Bramblehog",woolback:"Woolback",cluckhen:"Cluckhen",hornbleat:"Hornbleat",mossback:"Mossback",frostfawn:"Frostfawn",dunepip:"Dunepip",cave_crawler:"Cave Crawler",shadewisp:"Shadewisp",rattler:"Rattler",rime_wisp:"Rime Wisp"},h1={bramblehog:"شوكي",woolback:"صوفان",cluckhen:"دجاجة",hornbleat:"قرنان",mossback:"طحلبي",frostfawn:"ظبي الصقيع",dunepip:"عصفور الكثبان",cave_crawler:"زاحف الكهوف",shadewisp:"وهج الظل",rattler:"قعقع",rime_wisp:"وهج الصقيع"};for(const i of Nr)qt.set(`creature.${i.id}`,u1[i.id]??mn(i.id)),Yt.set(`creature.${i.id}`,h1[i.id]??mn(i.id));const d1={ocean:"Ocean",beach:"Beach",plains:"Plains",forest:"Forest",desert:"Desert",mountains:"Mountains",snow_taiga:"Snowy Taiga"},f1={ocean:"محيط",beach:"شاطئ",plains:"سهول",forest:"غابة",desert:"صحراء",mountains:"جبال",snow_taiga:"تايغا ثلجية"};for(const[i,e]of Object.entries(d1))qt.set(`biome.${i}`,e),Yt.set(`biome.${i}`,f1[i]??e);const p1={"ui.play":"Play","ui.new_world":"New World","ui.continue":"Continue","ui.world_name":"World Name","ui.seed":"Seed","ui.seed_placeholder":"leave empty for random","ui.game_mode":"Game Mode","ui.survival":"Survival","ui.creative":"Creative","ui.create":"Create","ui.load":"Load","ui.delete":"Delete","ui.back":"Back","ui.resume":"Resume","ui.settings":"Settings","ui.save_and_quit":"Save and Quit","ui.paused":"Paused","ui.inventory":"Inventory","ui.crafting":"Crafting","ui.creative_inventory":"Creative Inventory","ui.encyclopedia":"Encyclopedia","ui.health":"Health","ui.hunger":"Hunger","ui.breath":"Breath","ui.xp":"Experience","ui.level":"Level","ui.day":"Day","ui.time":"Time","ui.death_title":"You Died!","ui.respawn":"Respawn","ui.time_survived":"Time survived","ui.drops_lost":"Your items dropped where you died","ui.language":"Language","ui.render_distance":"Render Distance","ui.fov":"Field of View","ui.mouse_sensitivity":"Mouse Sensitivity","ui.volume_master":"Master Volume","ui.volume_music":"Music Volume","ui.volume_sfx":"Effects Volume","ui.invert_y":"Invert Y Axis","ui.quality":"Graphics Quality","ui.quality_low":"Low","ui.quality_medium":"Medium","ui.quality_high":"High","ui.fullscreen":"Fullscreen","ui.vsync":"VSync","ui.on":"On","ui.off":"Off","ui.keybinds":"Controls","ui.move_forward":"Move Forward","ui.move_back":"Move Back","ui.move_left":"Move Left","ui.move_right":"Move Right","ui.jump":"Jump","ui.sneak":"Sneak","ui.sprint":"Sprint","ui.inventory_key":"Inventory","ui.drop":"Drop Item","ui.attack":"Attack / Mine","ui.use":"Use / Place","ui.pick_block":"Pick Block","ui.toggle_fly":"Toggle Flight (Creative)","ui.encyclopedia_key":"Encyclopedia","ui.recipe_hint":"Recipes you can make are highlighted","ui.smelt":"Smelting","ui.fuel":"Fuel","ui.input":"Input","ui.output":"Output","ui.empty":"Empty","ui.search":"Search","ui.all":"All","ui.blocks":"Blocks","ui.items":"Items","ui.tools":"Tools","ui.armor":"Armor","ui.food":"Food","ui.creatures":"Creatures","ui.biomes":"Biomes","ui.obtained":"Obtained","ui.not_obtained":"Not obtained","ui.how_to_craft":"How to craft","ui.drops":"Drops","ui.hp":"Health","ui.found_in":"Found in","ui.at_y":"Below y =","ui.light":"Light","ui.day_light":"Daylight","ui.night_light":"Nightlight","ui.tool_required":"Tool","ui.any_tool":"Any tool","ui.hand":"Hand","ui.respawn_set":"Respawn point set","ui.sleeping":"Sleeping...","ui.morning":"Good morning!","ui.must_be_night":"You can only sleep at night","ui.monsters_nearby":"There are monsters nearby","ui.renamed":"Renamed to","ui.tamed":"Tamed!","ui.breed_ready":"Love mode","ui.baby_born":"A baby was born!","ui.food_level":"Food","ui.saturation":"Saturation","ui.eat_hint":"Right-click to eat","ui.place_hint":"Right-click to place","ui.no_room":"Not enough room","ui.night_speed":"Sleep to skip the night","ui.saved":"World saved","ui.autosaving":"Autosaving...","ui.loading":"Generating world...","ui.loading_chunks":"Loading chunks...","ui.controls_hint":"WASD move · Space jump · Shift sneak · E inventory · Q drop · F flight (creative) · Esc pause","ui.click_to_play":"Click to Play","ui.release_mouse":"Press Esc to release the mouse","ui.hide_ui":"F1 to hide interface","ui.help":"Help","ui.enable_audio":"Sound","ui.break_blocks":"To break blocks you need","ui.creative_only":"Creative mode only","ui.copied":"Copied to clipboard","ui.unknown_recipe":"No matching recipe","ui.learned":"Learned","ui.muted":"Muted"},m1={"ui.play":"العب","ui.new_world":"عالم جديد","ui.continue":"متابعة","ui.world_name":"اسم العالم","ui.seed":"البذرة","ui.seed_placeholder":"اتركه فارغًا لعشوائية","ui.game_mode":"نمط اللعب","ui.survival":"البقاء","ui.creative":"الإبداع","ui.create":"إنشاء","ui.load":"تحميل","ui.delete":"حذف","ui.back":"رجوع","ui.resume":"استئناف","ui.settings":"الإعدادات","ui.save_and_quit":"حفظ وخروج","ui.paused":"متوقف مؤقتًا","ui.inventory":"حقيبة","ui.crafting":"صناعة","ui.creative_inventory":"حقيبة الإبداع","ui.encyclopedia":"الموسوعة","ui.health":"الصحة","ui.hunger":"الجوع","ui.breath":"النفس","ui.xp":"الخبرة","ui.level":"المستوى","ui.day":"اليوم","ui.time":"الوقت","ui.death_title":"لقد متّ!","ui.respawn":"إعادة الظهور","ui.time_survived":"مدة البقاء","ui.drops_lost":"سقطت أدواتك حيث مت","ui.language":"اللغة","ui.render_distance":"مسافة العرض","ui.fov":"مجال الرؤية","ui.mouse_sensitivity":"حساسية الفأرة","ui.volume_master":"الصوت العام","ui.volume_music":"الموسيقى","ui.volume_sfx":"المؤثرات الصوتية","ui.invert_y":"اعكس المحور Y","ui.quality":"جودة الرسوميات","ui.quality_low":"منخفضة","ui.quality_medium":"متوسطة","ui.quality_high":"عالية","ui.fullscreen":"ملء الشاشة","ui.vsync":"مزامنة عمودية","ui.on":"تشغيل","ui.off":"إيقاف","ui.keybinds":"التحكم","ui.move_forward":"تقدّم","ui.move_back":"تراجع","ui.move_left":"يسار","ui.move_right":"يمين","ui.jump":"قفز","ui.sneak":"انخفاض","ui.sprint":"عدو","ui.inventory_key":"الحقيبة","ui.drop":"إسقاط العنصر","ui.attack":"هجوم / تعدين","ui.use":"استخدام / وضع","ui.pick_block":"التقاط الكتلة","ui.toggle_fly":"تفعيل الطيران (الإبداع)","ui.encyclopedia_key":"الموسوعة","ui.recipe_hint":"الوصفات المتاحة مميزة","ui.smelt":"صهر","ui.fuel":"وقود","ui.input":"المدخل","ui.output":"المخرج","ui.empty":"فارغ","ui.search":"بحث","ui.all":"الكل","ui.blocks":"كتل","ui.items":"عناصر","ui.tools":"أدوات","ui.armor":"دروع","ui.food":"طعام","ui.creatures":"مخلوقات","ui.biomes":"بيئات","ui.obtained":"تم الحصول عليه","ui.not_obtained":"لم يتم الحصول عليه","ui.how_to_craft":"طريقة الصناعة","ui.drops":"الإسقاطات","ui.hp":"الصحة","ui.found_in":"يتواجد في","ui.at_y":"تحت مستوى","ui.light":"الضوء","ui.day_light":"ضوء النهار","ui.night_light":"ضوء الليل","ui.tool_required":"الأداة","ui.any_tool":"أي أداة","ui.hand":"اليد","ui.respawn_set":"تم تحديد نقطة الظهور","ui.sleeping":"أنت نائم...","ui.morning":"صباح الخير!","ui.must_be_night":"يمكنك النوم في الليل فقط","ui.monsters_nearby":"هناك وحوش قريبة","ui.renamed":"تم التسمية","ui.tamed":"تم الترويض!","ui.breed_ready":"جاهز للتزاوج","ui.baby_born":"وُلد صغير!","ui.food_level":"الشبع","ui.saturation":"الإشباع","ui.eat_hint":"انقر بالزر الأيمن للأكل","ui.place_hint":"انقر بالزر الأيمن للوضع","ui.no_room":"لا توجد مساحة كافية","ui.night_speed":"نم لتخطي الليل","ui.saved":"تم حفظ العالم","ui.autosaving":"جارٍ الحفظ التلقائي...","ui.loading":"جارٍ توليد العالم...","ui.loading_chunks":"جارٍ تحميل المقاطع...","ui.controls_hint":"WASD للحركة · مسافة للقفز · Shift للانخفاض · E للحقيبة · Q للإسقاط · F للطيران (الإبداع) · Esc للإيقاف","ui.click_to_play":"انقر للعب","ui.release_mouse":"اضغط Esc لتحرير الفأرة","ui.hide_ui":"F1 لإخفاء الواجهة","ui.help":"مساعدة","ui.enable_audio":"الصوت","ui.break_blocks":"لكسر هذه الكتلة تحتاج","ui.creative_only":"في نمط الإبداع فقط","ui.copied":"تم النسخ","ui.unknown_recipe":"لا توجد وصفة مطابقة","ui.learned":"مكتشفة","ui.muted":"صامت"};for(const[i,e]of Object.entries(p1))qt.set(i,e);for(const[i,e]of Object.entries(m1))Yt.set(i,e);const g1={"game.title":"King Craft","ui.game_menu":"Game Menu","ui.save_quit":"Save and Quit to Title","game.save_now":"Save now","game.new_world_confirm":"Delete this saved world and start again?","game.info_save_loaded":"save loaded","game.info_new_world":"new world","game.info_no_saving":"saving unavailable in this browser","game.controls_desktop":`Left mouse break · Right mouse place or use · Wheel or 1-9 hotbar
WASD move · Space jump · Shift sneak · double-tap W sprint
E inventory · J encyclopedia · F fly (creative) · F3 debug · Esc pause`,"game.food":"Food","game.air":"Air","game.close":"Close","game.crafting_table":"Crafting table","game.chest":"Chest","game.furnace":"Furnace","game.furnace_slots":"Input · Fuel · Output","game.all_items":"All items","game.furnace_burning":"Fuel {fuel}% · Smelting {smelt}%","game.furnace_idle":"Not burning","game.toast_stronger_tool":"This needs a stronger tool","game.toast_no_support":"Needs a solid block below","game.toast_wrong_soil":"Cannot be planted here","game.toast_hit_by":"Hit by {name} (-{amount})","game.toast_drowning":"You are drowning","game.toast_starving":"You are starving","game.toast_saved":"World saved","game.toast_saved_session":"Saved for this session only","game.toast_save_failed":"Saving failed","game.toast_load_failed":"The saved world could not be loaded. Starting fresh.","game.toast_slept":"You slept through the night. Spawn point set.","game.toast_bed_day":"Spawn point set. You can only sleep at night.","game.death_mob":"You were defeated by a creature.","game.death_fall":"You fell from a high place.","game.death_drown":"You ran out of air.","game.death_starve":"You starved.","game.death_void":"You fell out of the world.","game.death_items":"Your items were dropped where you fell.","game.view_distance":"View distance","game.look_speed":"Look speed","game.hud_size":"HUD size","game.touch_controls":"Touch controls","game.auto":"Auto","game.sound":"Sound","game.difficulty":"Difficulty","game.mode":"Game mode","ui.tab_general":"General","ui.tab_video":"Video","ui.tab_audio":"Audio","ui.tab_controls":"Controls","game.invert_y":"Invert Y axis","game.gamepad":"Gamepad","game.keybinds":"Key bindings","game.press_key":"Press a key…","game.reset_keys":"Reset keys","game.gamepad_note":"Click inside the game once, then use the controller.","act.forward":"Forward","act.back":"Back","act.left":"Left","act.right":"Right","act.jump":"Jump","act.sneak":"Sneak","act.inventory":"Inventory","act.fly":"Fly (creative)","ui.worlds":"Worlds","ui.world_word":"World","ui.world_play":"Play","ui.world_delete":"Delete","ui.world_current":"Current","ui.world_name":"World name (optional)","ui.world_none":"No saved worlds yet.","game.world_delete_confirm":"Delete this world forever?","game.world_switch_confirm":"Save this world and switch to the other one?","ui.achievements":"Achievements","ui.achievement":"Achievement","ach.mine":"First block broken","ach.place":"First block placed","ach.wood":"Gathered wood","ach.craft":"Crafted something","ach.pickaxe":"Got a pickaxe","ach.kill":"Defeated a creature","ach.deep":"Went deep underground","tut.move":"Move with W A S D and look with the mouse.","tut.move_touch":"Move with the stick on the left and drag the screen to look.","tut.break":"Hold the mouse button on a block to break it.","tut.break_touch":"Press and hold on a block to break it, tap to place.","tut.bag":"Open the bag (E) and craft planks from wood.","tut.bag_touch":"Open the bag and craft planks from wood.","ui.create_world":"Create New World","ui.create":"Create World","ui.cancel":"Cancel","game.mode_change_confirm":"Switch game mode? The other mode has its own saved world.","game.rotate_button":"Play in landscape","game.rotate_failed":"Turn on auto-rotate on your phone, then turn it sideways.","game.diff_peaceful":"Peaceful","game.diff_easy":"Easy","game.diff_normal":"Normal","game.diff_hard":"Hard","game.settings_note":"Quality sets the default view distance and pixel density. Settings are saved in this browser.","game.language_note":"The new language applies instantly, without saving and reloading.","game.touch_bag":"Bag","game.touch_pause":"Pause","game.touch_sneak":"Sneak","game.touch_break":"Break","game.touch_place":"Place","game.touch_fly":"Fly","game.touch_sprint":"Sprint","game.touch_down":"Down","game.rotate_title":"Turn your phone sideways","game.rotate_hint":"King Craft is played in landscape.","game.touch_jump":"Jump","game.recipes":"Recipes","game.search_placeholder":"Search by name","game.no_results":"Nothing found","game.entries":"{count} entries","game.fact_hardness":"Hardness {value}","game.fact_unbreakable":"Cannot be broken","game.fact_tool":"Best tool: {tool}","game.fact_tier":"Needs a tool of tier {tier} or better to drop anything","game.fact_drops":"Drops: {items}","game.fact_drops_nothing":"Drops nothing","game.fact_light":"Gives off light level {value}","game.fact_made_by_hand":"Crafted by hand","game.fact_made_at_table":"Crafted at a crafting table","game.fact_ingredients":"Ingredients: {items}","game.fact_makes":"Makes {count} × {item}","game.fact_smelts_into":"Smelts into {item} in {seconds} s","game.fact_smelted_from":"Smelted from {item}","game.fact_used_in":"Used to make: {items}","game.fact_material":"A crafting material","game.fact_fuel":"Burns as fuel for {seconds} s","game.fact_food":"Restores {hunger} food","game.fact_tool_stats":"{kind}, tier {tier}, durability {durability}, damage {damage}","game.fact_health":"Health {value}","game.fact_behaviour_passive":"Peaceful, runs away when hurt","game.fact_behaviour_neutral":"Peaceful until attacked","game.fact_behaviour_hostile":"Hostile at night and in the dark","game.fact_damage":"Attack damage {value}","game.fact_ranged":"Attacks from up to {range} blocks away","game.fact_burns":"Burns in direct sunlight","game.fact_found_in":"Found in: {places}","game.fact_underground":"underground","game.anywhere":"anywhere","game.tool_pickaxe":"Pickaxe","game.tool_axe":"Axe","game.tool_shovel":"Shovel","game.tool_hoe":"Hoe","game.tool_sword":"Sword","game.tool_shears":"Shears"},_1={"game.title":"كينغ كرافت","ui.game_menu":"قائمة اللعبة","ui.save_quit":"احفظ واخرج إلى البداية","game.save_now":"احفظ الآن","game.new_world_confirm":"هل تريد حذف هذا العالم المحفوظ والبدء من جديد؟","game.info_save_loaded":"تم تحميل الحفظ","game.info_new_world":"عالم جديد","game.info_no_saving":"الحفظ غير متاح في هذا المتصفح","game.controls_desktop":`زر الفأرة الأيسر للكسر · الأيمن للوضع أو الاستخدام · العجلة أو 1-9 للشريط
WASD للحركة · المسافة للقفز · Shift للتسلل · W مرتين للركض
E للحقيبة · J للموسوعة · F للطيران (الإبداع) · F3 للتشخيص · Esc للإيقاف`,"game.food":"الطعام","game.air":"الهواء","game.close":"إغلاق","game.crafting_table":"طاولة الصناعة","game.chest":"الصندوق","game.furnace":"الفرن","game.furnace_slots":"المادة · الوقود · الناتج","game.all_items":"كل العناصر","game.furnace_burning":"الوقود {fuel}% · الصهر {smelt}%","game.furnace_idle":"الفرن مطفأ","game.toast_stronger_tool":"تحتاج أداة أقوى","game.toast_no_support":"تحتاج كتلة صلبة تحتها","game.toast_wrong_soil":"لا يمكن زراعتها هنا","game.toast_hit_by":"أصابك {name} (-{amount})","game.toast_drowning":"أنت تغرق","game.toast_starving":"أنت تتضوّر جوعاً","game.toast_saved":"تم حفظ العالم","game.toast_saved_session":"حُفظ لهذه الجلسة فقط","game.toast_save_failed":"فشل الحفظ","game.toast_load_failed":"تعذّر تحميل العالم المحفوظ، فبدأ عالم جديد.","game.toast_slept":"نمت حتى الصباح، وحُدّدت نقطة العودة.","game.toast_bed_day":"حُدّدت نقطة العودة. لا يمكنك النوم إلا ليلاً.","game.death_mob":"هزمك أحد المخلوقات.","game.death_fall":"سقطت من مكان مرتفع.","game.death_drown":"نفد منك الهواء.","game.death_starve":"مت من الجوع.","game.death_void":"سقطت خارج العالم.","game.death_items":"سقطت أغراضك في المكان الذي مت فيه.","game.view_distance":"مدى الرؤية","game.look_speed":"سرعة الالتفات","game.hud_size":"حجم الواجهة","game.touch_controls":"أزرار اللمس","game.auto":"تلقائي","game.sound":"الصوت","game.difficulty":"الصعوبة","game.mode":"نمط اللعب","ui.tab_general":"عام","ui.tab_video":"الصورة","ui.tab_audio":"الصوت","ui.tab_controls":"التحكم","game.invert_y":"عكس المحور الرأسي","game.gamepad":"يد الألعاب","game.keybinds":"مفاتيح التحكم","game.press_key":"اضغط مفتاحاً…","game.reset_keys":"إعادة المفاتيح الافتراضية","game.gamepad_note":"اضغط داخل اللعبة مرة واحدة، ثم استخدم اليد.","act.forward":"للأمام","act.back":"للخلف","act.left":"يسار","act.right":"يمين","act.jump":"قفز","act.sneak":"تسلل","act.inventory":"الحقيبة","act.fly":"طيران (إبداعي)","ui.worlds":"العوالم","ui.world_word":"عالم","ui.world_play":"العب","ui.world_delete":"احذف","ui.world_current":"الحالي","ui.world_name":"اسم العالم (اختياري)","ui.world_none":"لا توجد عوالم محفوظة بعد.","game.world_delete_confirm":"حذف هذا العالم نهائياً؟","game.world_switch_confirm":"حفظ هذا العالم والانتقال إلى الآخر؟","ui.achievements":"الإنجازات","ui.achievement":"إنجاز","ach.mine":"أول كتلة تكسرها","ach.place":"أول كتلة تضعها","ach.wood":"جمعت خشباً","ach.craft":"صنعت شيئاً","ach.pickaxe":"حصلت على معول","ach.kill":"هزمت مخلوقاً","ach.deep":"نزلت عميقاً تحت الأرض","tut.move":"تحرّك بالأزرار W A S D وانظر بالفأرة.","tut.move_touch":"تحرّك بالعصا على اليسار واسحب الشاشة للنظر.","tut.break":"اضغط مطولاً بزر الفأرة على كتلة لكسرها.","tut.break_touch":"اضغط مطولاً على كتلة لكسرها، واضغط مرة لوضع كتلة.","tut.bag":"افتح الحقيبة (E) واصنع ألواحاً من الخشب.","tut.bag_touch":"افتح الحقيبة واصنع ألواحاً من الخشب.","ui.create_world":"إنشاء عالم جديد","ui.create":"إنشاء العالم","ui.cancel":"إلغاء","game.mode_change_confirm":"تغيير نمط اللعب؟ لكل نمط عالمه المحفوظ الخاص.","game.rotate_button":"العب بالوضع الأفقي","game.rotate_failed":"شغّل التدوير التلقائي في جوالك، ثم اقلبه على جنب.","game.diff_peaceful":"مسالم","game.diff_easy":"سهل","game.diff_normal":"عادي","game.diff_hard":"صعب","game.settings_note":"تحدد الجودة مدى الرؤية الافتراضي ودقة العرض. تُحفظ الإعدادات في هذا المتصفح.","game.language_note":"اللغة الجديدة تُطبَّق فورًا، دون حفظ الصفحة ولا إعادة تحميلها.","game.touch_bag":"الحقيبة","game.touch_pause":"إيقاف","game.touch_sneak":"تسلل","game.touch_break":"كسر","game.touch_place":"وضع","game.touch_fly":"طيران","game.touch_sprint":"ركض","game.touch_down":"نزول","game.rotate_title":"اقلب جوالك على جنب","game.rotate_hint":"كينغ كرافت تُلعب بالوضع الأفقي.","game.touch_jump":"قفز","game.recipes":"الوصفات","game.search_placeholder":"ابحث بالاسم","game.no_results":"لا توجد نتائج","game.entries":"{count} مدخلاً","game.fact_hardness":"الصلابة {value}","game.fact_unbreakable":"لا يمكن كسرها","game.fact_tool":"الأداة المناسبة: {tool}","game.fact_tier":"تحتاج أداة من المستوى {tier} أو أعلى لتسقط شيئاً","game.fact_drops":"تُسقط: {items}","game.fact_drops_nothing":"لا تُسقط شيئاً","game.fact_light":"تُصدر ضوءاً بمستوى {value}","game.fact_made_by_hand":"تُصنع باليد","game.fact_made_at_table":"تُصنع على طاولة الصناعة","game.fact_ingredients":"المكونات: {items}","game.fact_makes":"تنتج {count} × {item}","game.fact_smelts_into":"تُصهر إلى {item} في {seconds} ث","game.fact_smelted_from":"تُصهر من {item}","game.fact_used_in":"تُستخدم لصنع: {items}","game.fact_material":"مادة للصناعة","game.fact_fuel":"تشتعل وقوداً لمدة {seconds} ث","game.fact_food":"تعيد {hunger} من الطعام","game.fact_tool_stats":"{kind}، المستوى {tier}، المتانة {durability}، الضرر {damage}","game.fact_health":"الصحة {value}","game.fact_behaviour_passive":"مسالم، يهرب إذا أُصيب","game.fact_behaviour_neutral":"مسالم ما لم تهاجمه","game.fact_behaviour_hostile":"عدائي ليلاً وفي الظلام","game.fact_damage":"ضرر الهجوم {value}","game.fact_ranged":"يهاجم من مسافة تصل إلى {range} كتلة","game.fact_burns":"يحترق تحت أشعة الشمس المباشرة","game.fact_found_in":"يوجد في: {places}","game.fact_underground":"تحت الأرض","game.anywhere":"في كل مكان","game.tool_pickaxe":"معول","game.tool_axe":"فأس","game.tool_shovel":"مجرفة","game.tool_hoe":"معزقة","game.tool_sword":"سيف","game.tool_shears":"مقص"};for(const[i,e]of Object.entries(g1))qt.set(i,e);for(const[i,e]of Object.entries(_1))Yt.set(i,e);const so={en:qt,ar:Yt},x1=[{id:"en",label:"English"},{id:"ar",label:"العربية"}];function nt(i,e,t){let n=so[e]?.get(i);if(n===void 0&&(n=so.en.get(i)),n===void 0)return i;if(t)for(const[s,r]of Object.entries(t))n=n.split(`{${s}}`).join(String(r));return n}function v1(i,e){return nt(`block.${i}`,e)}function Mn(i,e){const t=so[e]?.get(`item.${i}`);if(t!==void 0)return t;const n=so.en.get(`item.${i}`);return n!==void 0?n:nt(`block.${i}`,e)}function _p(i,e){return nt(`creature.${i}`,e)}function b1(i,e){return nt(`biome.${i}`,e)}function y1(i){return i1.has(i)?"rtl":"ltr"}let xo="en";function M1(i){for(const e of i){const t=e.toLowerCase().split("-")[0];if(pp.includes(t))return t}return"en"}function S1(i){return typeof i=="string"&&pp.includes(i)}function Td(i,e=typeof document>"u"?null:document.documentElement){xo=i,e&&(e.lang=i,e.dir=y1(i))}function K(i,e){return nt(i,xo,e)}function xp(i){return Mn(i,xo)}function w1(i){return _p(i,xo)}const E1=.006,Us=56,T1=220,Ad=10,A1=350,Rd="bw-touch-styles",R1=`
.bw-touch-root{position:absolute;inset:0;z-index:1;pointer-events:none;touch-action:none;-webkit-user-select:none;user-select:none}
.bw-look{position:absolute;inset:0;pointer-events:auto}
.bw-stick{position:absolute;left:calc(18px + env(safe-area-inset-left));bottom:calc(18px + env(safe-area-inset-bottom));width:${Us*2}px;height:${Us*2}px;border-radius:50%;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);pointer-events:auto}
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
`;function cu(){if(document.getElementById(Rd))return;const i=document.createElement("style");i.id=Rd,i.textContent=R1+$1(),document.head.append(i)}let Kn=null;function C1(i){if(cu(),document.body.classList.add("bw-mobile"),!Kn){Kn=Tn("div","bw-rotate",i),Tn("i","phone",Kn),Tn("div","t",Kn),Tn("p","",Kn);const e=Tn("button","bw-btn primary",Kn);e.type="button",e.addEventListener("click",()=>{vp().then(t=>{window.setTimeout(()=>{(!t||window.matchMedia("(orientation: portrait)").matches)&&(Kn.querySelector("p").textContent=K("game.rotate_failed"))},800)})})}Kn.querySelector(".t").textContent=K("game.rotate_title"),Kn.querySelector("p").textContent=K("game.rotate_hint"),Kn.querySelector("button").textContent=K("game.rotate_button")}function L1(){document.body.classList.remove("bw-mobile")}function vp(){const i=()=>screen.orientation?.lock?screen.orientation.lock("landscape").then(()=>!0,()=>!1):Promise.resolve(!1);try{const e=document.documentElement;return!document.fullscreenElement&&e.requestFullscreen?e.requestFullscreen({navigationUI:"hide"}).then(i,i):i()}catch{return Promise.resolve(!1)}}function Tn(i,e,t,n=""){const s=document.createElement(i);return s.className=e,n&&(s.textContent=n),t.append(s),s}function Cd(i,e,t,n){cu();const s=Tn("div","bw-touch-root hidden",i),r=Tn("div","bw-look",s),a=Tn("div","bw-stick",s),o=Tn("div","bw-knob",a),l=Tn("div","bw-top",s),c=Tn("div","bw-pad",s),u=[],d=(R,D,J)=>{R.addEventListener(D,J),u.push(()=>R.removeEventListener(D,J))};let h=null;const p=(R,D)=>{const J=Math.hypot(R,D),te=J>Us?Us/J:1,G=R*te,Z=D*te;o.style.transform=`translate(${G}px,${Z}px)`,e.analogStrafe=G/Us,e.analogForward=-Z/Us},g=()=>{const R=a.getBoundingClientRect();return{x:R.left+R.width/2,y:R.top+R.height/2}};d(a,"pointerdown",R=>{R.preventDefault(),h=R.pointerId,a.setPointerCapture(R.pointerId);const D=g();p(R.clientX-D.x,R.clientY-D.y)}),d(a,"pointermove",R=>{if(R.pointerId!==h)return;const D=g();p(R.clientX-D.x,R.clientY-D.y)});const _=R=>{R.pointerId===h&&(h=null,p(0,0))};d(a,"pointerup",_),d(a,"pointercancel",_);const f=new Map;d(r,"pointerdown",R=>{R.preventDefault(),r.setPointerCapture(R.pointerId);const D={x:R.clientX,y:R.clientY,startX:R.clientX,startY:R.clientY,start:performance.now(),timer:0,holding:!1};D.timer=window.setTimeout(()=>{Math.hypot(D.x-D.startX,D.y-D.startY)<=Ad&&(D.holding=!0,e.attack=e.locked)},A1),f.set(R.pointerId,D)}),d(r,"pointermove",R=>{const D=f.get(R.pointerId);D&&(ou(e,R.clientX-D.x,R.clientY-D.y,E1),D.x=R.clientX,D.y=R.clientY)});const m=R=>{const D=f.get(R.pointerId);if(!D)return;f.delete(R.pointerId),window.clearTimeout(D.timer),D.holding&&(e.attack=!1);const J=Math.hypot(R.clientX-D.startX,R.clientY-D.startY);!D.holding&&J<=Ad&&performance.now()-D.start<=T1&&e.locked&&e.usePresses++};d(r,"pointerup",m),d(r,"pointercancel",m);const M=(R,D,J,te,G)=>{const Z=Tn("button",`bw-tbtn ${G?`ico ${G}`:""}`,R);return Z.type="button",Z.setAttribute("aria-label",D),Z.title=D,d(Z,"pointerdown",H=>{H.preventDefault(),H.stopPropagation(),Z.setPointerCapture(H.pointerId),J()}),te&&(d(Z,"pointerup",()=>te()),d(Z,"pointercancel",()=>te())),Z},w=R=>[()=>e.held.add(R),()=>e.held.delete(R)];M(l,K("game.touch_pause"),()=>n.onPause(),void 0,"pause"),M(l,K("game.touch_bag"),()=>t.onToggleInventory?.(),void 0,"bag");const[y,A]=w("Space");let E=null,P=null,v=null,T=null;const k=()=>{E?.classList.toggle("on",e.held.has("ShiftLeft")),v?.classList.toggle("on",e.sprintLatched),P?.classList.toggle("on",e.flying),T?.classList.toggle("off",!e.flying)};return n.canFly?P=M(c,K("game.touch_fly"),()=>{lu(e,"KeyF",!0,!1,performance.now(),t,{canFly:!0}),k()},void 0,"fly"):v=M(c,K("game.touch_sprint"),()=>{e.sprintLatched=!e.sprintLatched,k()},void 0,"sprint"),n.canFly&&(T=M(c,K("game.touch_down"),...w("ShiftRight"),"down")),E=M(c,K("game.touch_sneak"),()=>{e.held.has("ShiftLeft")?e.held.delete("ShiftLeft"):e.held.add("ShiftLeft"),k()},void 0,"sneak"),M(c,K("game.touch_jump"),y,A,"jump"),{root:s,setVisible(R){s.classList.toggle("hidden",!R),document.body.classList.toggle("bw-touch",R),R&&k()},detach(){for(const R of u)R();s.remove(),document.body.classList.remove("bw-touch")}}}const vn=(i,e)=>i+Math.random()*(e-i);function nn(i,e,t,n,s,r=0){return{type:"noise",filter:e,frequency:i,q:t,duration:n,gain:s,delay:r}}function kt(i,e,t,n,s,r=0){return{type:"tone",wave:i,from:e,to:t,duration:n,gain:s,delay:r}}const Ld={grass:[3400,.9],plant:[4600,.8],sand:[5200,.6],snow:[3800,.5],dirt:[1500,.7]};function gr(i,e,t){const n=[],s=e;if(Ld[i]){const[r,a]=Ld[i],o=Math.round(3+e*6);for(let l=0;l<o;l++)n.push(nn(r*t*vn(.8,1.25),"bandpass",a,vn(.015,.035),s*vn(.22,.45),vn(0,.025+e*.05)));return i==="dirt"&&n.push(nn(380*t,"lowpass",.8,.07,s*.45)),n}switch(i){case"wood":return[nn(2200*t,"bandpass",1.5,.012,s*.35),kt("sine",230*t,190*t,.09+e*.06,s*.32),kt("triangle",510*t,470*t,.06,s*.14)];case"glass":return[nn(5200*t,"highpass",.7,.02,s*.25),kt("sine",2600*t,2550*t,.12+e*.2,s*.12),kt("sine",3900*t,3850*t,.09+e*.15,s*.08)];case"metal":case"gem":return[nn(3e3*t,"bandpass",4,.015,s*.3),kt("sine",1180*t,1170*t,.14+e*.2,s*.12),kt("sine",1870*t,1860*t,.1+e*.15,s*.08)];case"wool":return[nn(420*t,"lowpass",.5,.05+e*.05,s*.35)];case"liquid":return[kt("sine",320*t,640*t,.07,s*.2),kt("sine",420*t,880*t,.05,s*.14,vn(.03,.08))];default:return[nn(2600*t,"bandpass",1.6,.012,s*.45),nn(900*t,"bandpass",1.1,.05+e*.05,s*.35),nn(240*t,"lowpass",.7,.06,s*.3)]}}function P1(i,e="stone"){const t=vn(.9,1.1);switch(i){case"dig":return gr(e,.55,t);case"break":return[...gr(e,1,t),...gr(e,.5,t*.8).map(n=>({...n,delay:n.delay+.06}))];case"place":return[...gr(e,.7,t*.85),kt("sine",150*t,95*t,.08,.22)];case"step":return gr(e,.35,t).map(n=>({...n,gain:n.gain*.9}));case"hurt":return[kt("triangle",300*t,150*t,.17,.24),kt("sine",150*t,90*t,.14,.2,.02),nn(700,"lowpass",.7,.1,.22)];case"craft":return[nn(1800,"bandpass",1.4,.03,.2),kt("triangle",660,660,.08,.16,.02),kt("triangle",990,990,.12,.14,.09)];case"eat":return[0,.14,.28].map(n=>nn(vn(1100,1700),"bandpass",1.4,vn(.05,.08),vn(.22,.32),n+vn(0,.02)));case"pickup":return[kt("sine",780*t,1500*t,.07,.16),kt("sine",1170*t,1900*t,.05,.08,.03)];case"mob_bird":return[0,vn(.09,.14),vn(.2,.28)].slice(0,Math.random()<.5?2:3).map(n=>kt("sine",2300*t,3300*t,.06,.1,n));case"mob_quadruped":return[kt("sawtooth",150*t,112*t,.38,.06),kt("triangle",300*t,230*t,.38,.08)];case"mob_crawler":return[nn(3400*t,"highpass",.6,.5,.14),nn(1200*t,"bandpass",3,.3,.06,.1)];case"mob_biped":return[0,.06,.11,.19].map(n=>nn(2600*t,"bandpass",6,.03,.42,n+vn(0,.015)));case"mob_wisp":return[kt("sine",600*t,900*t,.5,.07),kt("sine",900*t,1350*t,.45,.05,.05)];case"mob_hurt":return[kt("triangle",520*t,260*t,.14,.2),nn(1500,"bandpass",1,.08,.18)];default:return[]}}const I1=.035;class D1{constructor(){L(this,"ctx",null);L(this,"master",null);L(this,"noiseBuffer",null);L(this,"volume",.7);L(this,"lastPlayed",new Map)}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.master&&(this.master.gain.value=this.volume)}get muted(){return this.volume<=0}unlock(){if(this.volume<=0)return;const e=window.AudioContext??window.webkitAudioContext;if(e){if(!this.ctx){this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const t=Math.floor(this.ctx.sampleRate*.5);this.noiseBuffer=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const n=this.noiseBuffer.getChannelData(0);let s=38177486;for(let r=0;r<t;r++)s=s*1664525+1013904223>>>0,n[r]=s/2147483648-1}this.ctx.state==="suspended"&&this.ctx.resume()}}play(e,t="stone",n=1){const s=this.ctx,r=this.master;if(!s||!r||this.volume<=0||s.state!=="running"||n<=.01)return;const a=`${e}:${t}`,o=s.currentTime;if(!(o-(this.lastPlayed.get(a)??-1)<I1)){this.lastPlayed.set(a,o);for(const l of P1(e,t)){const c=o+l.delay,u=s.createGain();if(u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(Math.max(2e-4,l.gain*n),c+.005),u.gain.exponentialRampToValueAtTime(1e-4,c+l.duration),u.connect(r),l.type==="noise"&&this.noiseBuffer){const d=s.createBufferSource();d.buffer=this.noiseBuffer;const h=s.createBiquadFilter();h.type=l.filter,h.frequency.value=l.frequency,h.Q.value=l.q,d.connect(h),h.connect(u),d.start(c,Math.random()*.3,l.duration+.02)}else if(l.type==="tone"){const d=s.createOscillator();d.type=l.wave,d.frequency.setValueAtTime(l.from,c),d.frequency.exponentialRampToValueAtTime(Math.max(1,l.to),c+l.duration),d.connect(u),d.start(c),d.stop(c+l.duration+.02)}}}}}const N1=250,U1=500;class k1{constructor(e,t){L(this,"raf",0);L(this,"last",0);L(this,"accumulator",0);L(this,"running",!1);L(this,"frames",0);L(this,"windowStarted",0);L(this,"fpsValue",0);L(this,"tickMs");L(this,"handlers");L(this,"step",e=>{if(!this.running)return;const t=Math.min(e-this.last,N1);for(this.last=e,this.accumulator+=t;this.accumulator>=this.tickMs;)this.handlers.tick(),this.accumulator-=this.tickMs;this.handlers.render(),this.frames+=1,e-this.windowStarted>=U1&&(this.fpsValue=this.frames*1e3/(e-this.windowStarted),this.frames=0,this.windowStarted=e),this.raf=requestAnimationFrame(this.step)});this.tickMs=e,this.handlers=t}get fps(){return this.fpsValue}get isRunning(){return this.running}start(){this.running||(this.running=!0,this.last=performance.now(),this.windowStarted=this.last,this.frames=0,this.accumulator=0,this.raf=requestAnimationFrame(this.step))}stop(){this.running&&(this.running=!1,cancelAnimationFrame(this.raf))}}class F1{constructor(e=60){L(this,"samples",[]);this.window=e}add(e){!Number.isFinite(e)||e<0||(this.samples.push(e),this.samples.length>this.window&&this.samples.shift())}get average(){return this.samples.length===0?0:this.samples.reduce((e,t)=>e+t,0)/this.samples.length}get worst(){return this.samples.length===0?0:Math.max(...this.samples)}}function O1(i,e,t,n,s){return[`Frame ${i.average.toFixed(1)} ms avg  ${i.worst.toFixed(1)} ms worst`,`Draw calls ${e.calls}  triangles ${e.triangles}`,`Geometries ${e.geometries}  textures ${e.textures}`,`Chunks +${t.loadedTotal} -${t.unloadedTotal}  entities ${n}  particles ${s}`]}class Pd{constructor(){L(this,"persistent",!1);L(this,"data",new Map)}async get(e){return this.data.get(e)??null}async put(e,t){this.data.set(e,t)}async delete(e){this.data.delete(e)}async keys(){return[...this.data.keys()]}}const B1="blockworld",qn="saves";function ya(i){return new Promise((e,t)=>{i.onsuccess=()=>e(i.result),i.onerror=()=>t(i.error??new Error("IndexedDB request failed"))})}class uu{constructor(e){L(this,"persistent",!0);this.db=e}static open(e){return new Promise((t,n)=>{const s=e.open(B1,1);s.onupgradeneeded=()=>{s.result.objectStoreNames.contains(qn)||s.result.createObjectStore(qn)},s.onsuccess=()=>t(new uu(s.result)),s.onerror=()=>n(s.error??new Error("IndexedDB open failed")),s.onblocked=()=>n(new Error("IndexedDB open blocked"))})}async get(e){const t=await ya(this.db.transaction(qn,"readonly").objectStore(qn).get(e));return typeof t=="string"?t:null}async put(e,t){await ya(this.db.transaction(qn,"readwrite").objectStore(qn).put(t,e))}async delete(e){await ya(this.db.transaction(qn,"readwrite").objectStore(qn).delete(e))}async keys(){return(await ya(this.db.transaction(qn,"readonly").objectStore(qn).getAllKeys())).map(String)}}async function z1(i){if(!i)return new Pd;try{return await uu.open(i)}catch{return new Pd}}function G1(){return Kf().filter(i=>i.kind!=="block"||!pt(i.blockId).creativeHidden).map(i=>i.id)}function H1(){const i=G1(),e=()=>i.map(n=>({item:n,count:Dr(n)})),t={title:K("game.all_items"),slots:e(),accepts:()=>!1,onChange:()=>{const n=e();for(let s=0;s<n.length;s++)t.slots[s]=n[s]}};return t}const Id="bw-ui-styles",V1=1800,W1=`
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
`;function _i(){if(document.getElementById(Id))return;const i=document.createElement("style");i.id=Id,i.textContent=W1,document.head.append(i)}function $(i,e="",t){const n=document.createElement(i);return e&&(n.className=e),t?.append(n),n}function Uc(i,e,t){if(i.replaceChildren(),delete i.dataset.name,!e)return;const n=$("img","",i);n.src=t.urlFor(e.item),n.alt=e.item,n.draggable=!1,i.dataset.name=xp(e.item),e.count>1&&($("span","n",i).textContent=String(e.count));const s=Ks(e.item);if(s>0&&e.durability!==void 0&&e.durability<s){const r=e.durability/s,a=$("i","",$("span","d",i));a.style.width=`${Math.round(r*100)}%`,a.style.background=`hsl(${Math.round(r*120)},80%,50%)`}}function kc(i){return i?`${i.item}:${i.count}:${i.durability??""}`:"-"}const X1={K:"#1b1414",R:"#e0262b",D:"#8f1015",W:"#ffffff",E:"#3a3232",M:"#c4622d",N:"#7d3a17",H:"#f2a46a",O:"#e8e2cf",A:"#c9cdd2",G:"#868c94",B:"#3f8fe0",L:"#b9dcff",S:"#8b8b8b"},K1={heart:[".KK...KK.","KRRK.KRRK","KRWRKRRRK","KRRRRRRRK","KRRRRRRDK",".KRRRRDK.","..KRRDK..","...KDK...","....K...."],food:["....KKK..","...KMMMK.","..KMHMMNK","..KMMMMNK","..KMMMNNK",".KKKMNNK.","KOK.KKK..","KOOK.....",".KK......"],armor:["KK.....KK","KAK...KAK","KAAKKKAAK",".KAAAAAK.",".KAWAAAK.",".KAAAAAK.",".KAAAAGK.",".KAAAAGK.",".KKKKKKK."],air:["..KKKKK..",".KBBBBBK.","KBLLBBBBK","KBLBBBBBK","KBBBBBBBK","KBBBBBBBK","KBBBBBBBK",".KBBBBBK.","..KKKKK.."]};function q1(i,e){return i.map(t=>[...t].map((n,s)=>n==="."||n==="K"||e==="full"||e==="half"&&s<=4?n:"E").join(""))}function bp(i){const e=document.createElement("canvas");e.width=9,e.height=9;const t=e.getContext("2d");return i.forEach((n,s)=>[...n].forEach((r,a)=>{r!=="."&&(t.fillStyle=X1[r],t.fillRect(a,s,1,1))})),`url(${e.toDataURL()})`}const Y1={jump:["....K....","...KWK...","..KWWWK..",".KWWWWWK.","KKKWWWKKK","..KWWWK..","..KWWWK..","..KWWWK..","..KKKKK.."],sneak:[".........","KK.....KK","KWK...KWK",".KWK.KWK.","..KWKWK..","KK.KWK.KK","KWK.K.KWK",".KWK.KWK.","..KWKWK.."],down:["..KKKKK..","..KWWWK..","KKKWWWKKK",".KWWWWWK.","..KWWWK..","...KWK...","....K....","KKKKKKKKK","KWWWWWWWK"],sprint:[".KK..KK..",".KWK.KWK.","..KWK.KWK","...KWK.KW","...KWK.KW","..KWK.KWK",".KWK.KWK.",".KK..KK..","........."],fly:["KKKK.....","KWWWKK...",".KWWWWKK.","..KWWWWWK","KKKWWWWWK","KWWWWWWK.",".KWWWWK..","..KKKK...","........."],pause:["KKKK.KKKK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KWWK.KWWK","KKKK.KKKK"],bag:["...KKK...","..K...K..","KKKKKKKKK","KMMMMMMMK","KMMMKMMMK","KNNKWKNNK","KMMMKMMMK","KMMMMMMMK","KKKKKKKKK"],arrow:[".........","....S....","....SS...","SSSSSSS..","SSSSSSSS.","SSSSSSS..","....SS...","....S....","........."],phone:[".KKKKKKK.",".KWWWWWK.",".KWBBBWK.",".KWBBBWK.",".KWBBBWK.",".KWBBBWK.",".KWWWWWK.",".KWWKWWK.",".KKKKKKK."]};let Tl=null;function $1(){return Tl||(Tl=Object.entries(Y1).map(([i,e])=>`.bw-tbtn.${i},.bw-rotate i.${i},.bw-inv-arrow.${i}{background-image:${bp(e)}}`).join(`
`))}let Al=null;function Z1(){if(Al)return Al;const i=document.createElement("canvas");i.width=16,i.height=32;const e=i.getContext("2d"),t=(n,s,r,a,o)=>(e.fillStyle=o,e.fillRect(n,s,r,a));return t(4,0,8,8,"#d8a57a"),t(4,0,8,2,"#1d1a1a"),t(4,2,1,3,"#1d1a1a"),t(11,2,1,3,"#1d1a1a"),t(4,6,8,2,"#1d1a1a"),t(6,6,4,1,"#d8a57a"),t(6,3,1,1,"#fff"),t(7,3,1,1,"#3b2a1a"),t(9,3,1,1,"#3b2a1a"),t(10,3,1,1,"#fff"),t(4,0,8,1,"#e6b93c"),t(4,0,1,2,"#e6b93c"),t(7,0,2,2,"#e6b93c"),t(11,0,1,2,"#e6b93c"),t(7,1,1,1,"#d23b32"),t(4,8,8,12,"#a8262c"),t(7,8,2,12,"#f1e7d0"),t(0,8,4,12,"#a8262c"),t(12,8,4,12,"#a8262c"),t(0,8,4,2,"#f1e7d0"),t(12,8,4,2,"#f1e7d0"),t(0,17,4,3,"#d8a57a"),t(12,17,4,3,"#d8a57a"),t(4,18,8,2,"#e6b93c"),t(4,20,8,9,"#4a3426"),t(7,22,2,7,"#3a281c"),t(4,29,8,3,"#1f1f1f"),Al=i.toDataURL()}let Rl=null;function J1(){if(Rl)return Rl;const i=[];for(const[e,t]of Object.entries(K1))for(const n of["full","half","empty"])i.push(`.bw-icon.${e}.${n}{background-image:${bp(q1(t,n))}}`);return Rl=i.join(`
`)}class Q1{constructor(e,t){L(this,"root");L(this,"crosshair");L(this,"progress");L(this,"progressFill");L(this,"vitals");L(this,"rows");L(this,"itemName");L(this,"itemNameTimer",0);L(this,"lastSelected",-1);L(this,"lastHealth");L(this,"hurtTimer");L(this,"slots",[]);L(this,"debug");L(this,"toastEl");L(this,"hotbarKey","");L(this,"toastTimer",0);if(this.icons=t,_i(),this.root=$("div","bw-hud",e),this.crosshair=$("div","bw-crosshair hidden",this.root),this.progress=$("div","bw-progress hidden",this.root),this.progressFill=$("i","",this.progress),!document.getElementById("bw-hud-icons")){const l=document.createElement("style");l.id="bw-hud-icons",l.textContent=J1(),document.head.append(l)}const n=$("div","bw-bottom",this.root);this.itemName=$("div","bw-itemname",n),this.vitals=$("div","bw-vitals",n);const s=$("div","bw-vcol",this.vitals),r=$("div","bw-vcol right",this.vitals),a=(l,c)=>{const u=$("div",`bw-icons ${c}`,l),d=[];for(let h=0;h<10;h++)d.push($("i",`bw-icon ${c} empty`,u));return{el:u,icons:d}};this.rows={armor:a(s,"armor"),health:a(s,"heart"),air:a(r,"air"),hunger:a(r,"food")},this.lastHealth=-1,this.hurtTimer=0,this.relabel();const o=$("div","bw-hotbar",n);for(let l=0;l<Jt;l++){const c=$("div","bw-slot",o);this.slots.push(c)}this.debug=$("div","bw-panel bw-debug hidden",this.root),this.toastEl=$("div","bw-toast",this.root)}enableHotbarTaps(e){this.slots.forEach((t,n)=>{t.addEventListener("pointerdown",s=>{s.preventDefault(),e(n)})})}setPlaying(e){this.crosshair.classList.toggle("hidden",!e),e||this.setMiningProgress(0)}setHotbar(e,t){const n=`${t}|${e.slice(0,Jt).map(kc).join(",")}`;if(n!==this.hotbarKey){this.hotbarKey=n;for(let r=0;r<Jt;r++){const a=this.slots[r];Uc(a,e[r]??null,this.icons),$("span","k",a).textContent=String(r+1),a.classList.toggle("sel",r===t)}const s=e[t]??null;t!==this.lastSelected&&this.lastSelected!==-1&&s&&(this.itemName.textContent=xp(s.item),this.itemName.classList.add("show"),window.clearTimeout(this.itemNameTimer),this.itemNameTimer=window.setTimeout(()=>this.itemName.classList.remove("show"),1600)),this.lastSelected=t}}setVitals(e){if(this.vitals.classList.toggle("hidden",e===null),!e)return;const t=(n,s,r)=>{const a=Math.max(0,Math.min(20,Math.round(s/r*20)));n.icons.forEach((o,l)=>{const c=a>=l*2+2?"full":a===l*2+1?"half":"empty";o.dataset.mode!==c&&(o.dataset.mode=c,o.classList.remove("full","half","empty"),o.classList.add(c))})};t(this.rows.health,e.health,e.maxHealth),t(this.rows.hunger,e.hunger,e.maxHunger),t(this.rows.air,e.air,e.maxAir),t(this.rows.armor,e.armor??0,20),this.rows.air.el.classList.toggle("off",!e.showAir),this.rows.armor.el.classList.toggle("off",!(e.armor>0)),this.rows.health.el.classList.toggle("low",e.health<=4),this.rows.hunger.el.classList.toggle("low",e.hunger<=6),this.lastHealth>=0&&e.health<this.lastHealth&&(this.rows.health.el.classList.add("hurt"),window.clearTimeout(this.hurtTimer),this.hurtTimer=window.setTimeout(()=>this.rows.health.el.classList.remove("hurt"),350)),this.lastHealth=e.health}relabel(){this.rows.health.el.title=K("ui.health"),this.rows.hunger.el.title=K("game.food"),this.rows.air.el.title=K("game.air")}setMiningProgress(e){const t=e>0&&e<1;this.progress.classList.toggle("hidden",!t),t&&(this.progressFill.style.width=`${Math.round(e*100)}%`)}toggleDebug(){this.debug.classList.toggle("hidden")}get debugVisible(){return!this.debug.classList.contains("hidden")}setDebug(e){this.debug.textContent=e.join(`
`)}toast(e){this.toastEl.textContent=e,this.toastEl.classList.add("show"),window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>this.toastEl.classList.remove("show"),V1)}}const j1={mob:"game.death_mob",fall:"game.death_fall",drown:"game.death_drown",starve:"game.death_starve",void:"game.death_void"};class eE{constructor(e,t){L(this,"root");L(this,"cause");L(this,"titleEl");L(this,"itemsEl");L(this,"respawnBtn");_i(),this.root=$("div","bw-screen bw-death hidden",e),this.root.style.background="linear-gradient(rgba(120,10,10,.35),rgba(80,0,0,.75))";const n=$("div","bw-panel bw-menu",this.root);this.titleEl=$("h1","",n),this.titleEl.textContent=K("ui.death_title"),this.cause=$("p","",n),this.itemsEl=$("p","",n),this.itemsEl.textContent=K("game.death_items");const s=$("button","bw-btn primary",n);s.type="button",s.textContent=K("ui.respawn"),s.addEventListener("click",t),this.respawnBtn=s}relabel(){this.titleEl.textContent=K("ui.death_title"),this.itemsEl.textContent=K("game.death_items"),this.respawnBtn.textContent=K("ui.respawn")}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.cause.textContent=e?K(j1[e]):"",this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}}const Ri=32,tE={1:"#a8793f",2:"#8d8f93",3:"#cfc8bd",4:"#e6b93c",5:"#4fd2c4"},nE=[["ferrite","#cfc8bd"],["copper","#d0814a"],["aurum","#e6b93c"],["aetherite","#4fd2c4"],["ember","#e2553a"],["coal","#2c2c30"],["charcoal","#3a3330"],["clay","#a9b0bd"],["brick","#a5533a"],["bone","#e8e2cf"],["leather","#8a5a34"],["string","#eeeeee"],["feather","#f4f4f0"],["wheat","#d9bf55"],["seeds","#7aa83f"],["apple","#d23b32"],["bread","#c48a43"],["dewberry","#6a4fc2"],["meat","#c25a4f"],["stone","#8d8f93"],["stick","#8a6236"],["bucket","#b9bec6"]];function at(i,e,t,n,s,r){i.fillStyle=r,i.fillRect(e*2,t*2,n*2,s*2)}function dn(i,e){const t=Number.parseInt(i.slice(1),16),n=Math.min(255,Math.round((t>>16&255)*e)),s=Math.min(255,Math.round((t>>8&255)*e)),r=Math.min(255,Math.round((t&255)*e));return`rgb(${n},${s},${r})`}function yr(i,e){for(let t=e;t<14;t++)at(i,14-t,t+1,2,1,"#7a5430")}const iE={pickaxe:(i,e)=>{yr(i,3);for(let t=0;t<9;t++)at(i,4+t,2+Math.abs(4-t)*.5,1,2,e);at(i,9,3,3,2,dn(e,.8))},axe:(i,e)=>{yr(i,3),at(i,6,1,5,5,e),at(i,5,2,2,3,dn(e,1.15))},shovel:(i,e)=>{yr(i,5),at(i,9,1,5,5,e),at(i,10,2,3,3,dn(e,1.15))},hoe:(i,e)=>{yr(i,3),at(i,6,2,6,2,e),at(i,6,4,2,2,dn(e,.8))},sword:(i,e)=>{for(let t=0;t<10;t++)at(i,4+t,11-t,2,2,t<2?"#7a5430":e);at(i,3,9,5,2,dn(e,.7))},shears:(i,e)=>{at(i,3,3,4,8,e),at(i,9,3,4,8,dn(e,.85)),at(i,3,11,4,3,"#a03a32"),at(i,9,11,4,3,"#a03a32")}};function sE(i){for(const[e,t]of nE)if(i.includes(e))return t;return`hsl(${Dy(i.length*131+i.charCodeAt(0)*7+i.charCodeAt(i.length-1))%360},45%,55%)`}function rE(i,e){const t=sE(e),n=Ji(e);if(e==="stick"){yr(i,1);return}if(e.endsWith("bucket")){at(i,3,4,10,9,t),at(i,4,12,8,2,dn(t,.8)),e==="water_bucket"&&at(i,4,5,8,3,"#3a74d0");return}if(e.endsWith("_ingot")||e==="brick"){at(i,2,6,12,5,t),at(i,3,5,10,1,dn(t,1.2)),at(i,2,10,12,1,dn(t,.7));return}if(e.endsWith("_gem")||e.endsWith("_dust")){for(let s=0;s<6;s++)at(i,8-s,3+s,s*2,1,t);for(let s=0;s<6;s++)at(i,3+s,9+s,10-s*2,1,dn(t,.75));return}if(e==="seeds"){for(const[s,r]of[[4,5],[9,4],[6,9],[11,9],[8,12]])at(i,s,r,2,2,t);return}if(e==="wheat"){for(let s=0;s<3;s++)at(i,4+s*3,2,2,12,s===1?t:dn(t,.85));return}if(n?.kind==="food"){at(i,4,4,8,9,t),at(i,3,6,10,5,t),at(i,5,5,3,2,dn(t,1.3));return}at(i,3,4,10,9,t),at(i,4,3,8,11,t),at(i,5,5,3,2,dn(t,1.25)),at(i,4,11,8,2,dn(t,.7))}class aE{constructor(e){L(this,"canvases",new Map);L(this,"urls",new Map);this.atlas=e}canvasFor(e){const t=this.canvases.get(e);if(t)return t;const n=document.createElement("canvas");n.width=Ri,n.height=Ri;const s=n.getContext("2d");return s&&(s.imageSmoothingEnabled=!1,this.paint(s,e)),this.canvases.set(e,n),n}tileCanvas(e,t){const n=`${e}#${t}`,s=this.canvases.get(n);if(s)return s;const r=document.createElement("canvas");r.width=Ri,r.height=Ri;const a=r.getContext("2d"),o=Rr(e);if(a&&o>0){a.imageSmoothingEnabled=!1;const l=Qa(o,t);a.drawImage(this.atlas,l%Xt*hn,(Xt-1-Math.floor(l/Xt))*hn,hn,hn,0,0,Ri,Ri)}return this.canvases.set(n,r),r}urlFor(e){const t=this.urls.get(e);if(t)return t;const n=this.canvasFor(e).toDataURL();return this.urls.set(e,n),n}paint(e,t){const n=eu(t)?Rr(t):-1;if(n>0){const r=Qa(n,Qi),a=r%Xt*hn,o=(Xt-1-Math.floor(r/Xt))*hn;e.drawImage(this.atlas,a,o,hn,hn,0,0,Ri,Ri);return}const s=gi(t);if(s){const r=iE[s.kind];if(r){r(e,tE[s.tier]??"#cccccc");return}}rE(e,t)}}function Lr(i){return!!i&&i.count>0}function oE(i,e){let t=e,n=e,s=-1,r=-1;for(let c=0;c<e;c++)for(let u=0;u<e;u++)Lr(i[c*e+u])&&(u<t&&(t=u),c<n&&(n=c),u>s&&(s=u),c>r&&(r=c));if(s<0||r<0)return null;const a=s-t+1,o=r-n+1,l=[];for(let c=0;c<o;c++)for(let u=0;u<a;u++){const d=i[(c+n)*e+(u+t)];l.push(Lr(d)?d:null)}return{width:a,height:o,cells:l}}function lE(i){let e=0;for(const o of i)o.length>e&&(e=o.length);if(e===0)return null;let t=e,n=i.length,s=-1,r=-1;for(let o=0;o<i.length;o++){const l=i[o];for(let c=0;c<l.length;c++)l[c]!==" "&&(c<t&&(t=c),o<n&&(n=o),c>s&&(s=c),o>r&&(r=o))}if(s<0||r<0)return null;const a=[];for(let o=n;o<=r;o++){const l=i[o];let c="";for(let u=t;u<=s;u++)c+=u<l.length?l[u]:" ";a.push(c)}return{width:s-t+1,height:r-n+1,rows:a}}function cE(i,e){const t=lE(i.pattern);if(!t||t.width!==e.width||t.height!==e.height)return!1;for(let n=0;n<t.height;n++)for(let s=0;s<t.width;s++){const r=e.cells[n*e.width+s],a=t.rows[n][s];if(a===" "){if(Lr(r))return!1}else{const o=i.key[a];if(!o||!r||r.item!==o)return!1}}return!0}function uE(i,e){const t=new Map;let n=0;for(const s of e.cells)Lr(s)&&(n++,t.set(s.item,(t.get(s.item)??0)+1));if(n!==i.ingredients.length)return!1;for(const s of i.ingredients){const r=t.get(s)??0;if(r<=0)return!1;t.set(s,r-1)}return!0}function yp(i,e){const t=oE(i,e);if(!t)return null;for(const n of Cr)if(n.type==="shaped"&&cE(n,t))return n;for(const n of Cr)if(n.type==="shapeless"&&uE(n,t))return n;return null}function hE(i,e,t){const n=Math.max(1,Dr(e));let s=t;for(;s>0;){const r=i.length>0?i[i.length-1]:void 0;if(r&&r.item===e&&r.count<n){const a=Math.min(n-r.count,s);r.count+=a,s-=a}else{const a=Math.min(n,s);i.push({item:e,count:a}),s-=a}}}function Mp(i,e,t){const n=e*e,s=[];for(let a=0;a<n;a++){const o=i[a];s.push(Lr(o)?{item:o.item,count:o.count}:null)}const r=[];for(;;){const a=yp(s,e);if(!a)break;for(let o=0;o<n;o++){const l=s[o];l&&(l.count-=1,l.count<=0&&(s[o]=null))}hE(r,a.result.item,a.result.count);break}return{output:r,remaining:s}}function Ys(i){return gi(i)?1:Math.max(1,Dr(i))}function At(i,e){if(!i)return null;const t=e??i.count;if(t<=0)return null;const n={item:i.item,count:t};return i.durability!==void 0&&(n.durability=i.durability),n}function ro(i,e){return i.item===e.item&&i.durability===e.durability&&Ys(i.item)>1}function dE(i,e,t){if(t==="left"){if(!e)return{slot:null,cursor:At(i)};if(!i)return{slot:At(e),cursor:null};if(ro(i,e)){const n=Ys(i.item)-i.count,s=Math.min(n,e.count);return{slot:At(i,i.count+s),cursor:At(e,e.count-s)}}return{slot:At(e),cursor:At(i)}}if(!e){if(!i)return{slot:null,cursor:null};const n=Math.ceil(i.count/2);return{slot:At(i,i.count-n),cursor:At(i,n)}}return i?ro(i,e)&&i.count<Ys(i.item)?{slot:At(i,i.count+1),cursor:At(e,e.count-1)}:{slot:At(i),cursor:At(e)}:{slot:At(e,1),cursor:At(e,e.count-1)}}function $s(i,e,t,n){let s=At(e);for(let r=t;r<n&&s;r++){const a=i[r];if(a&&ro(a,s)){const o=Math.min(Ys(a.item)-a.count,s.count);if(o<=0)continue;i[r]=At(a,a.count+o),s=At(s,s.count-o)}}for(let r=t;r<n&&s;r++){if(i[r])continue;const a=Math.min(Ys(s.item),s.count);i[r]=At(s,a),s=At(s,s.count-a)}return s}function Dd(i,e){const t=i[e];if(!t)return!1;const n=e<Jt?$s(i,t,Jt,i.length):$s(i,t,0,Jt);return n&&n.count===t.count?!1:(i[e]=n,!0)}function hu(i,e){const t=yp(i,e);return!t||t.station==="table"&&e===2?null:{item:t.result.item,count:t.result.count}}function fE(i,e,t){const n=hu(i,e);if(!n||t&&(!ro(t,n)||t.count+n.count>Ys(t.item)))return null;const s=Mp(i,e),r=s.output[0];if(!r)return null;const a=t?At(t,t.count+r.count):At(r);return{grid:s.remaining,cursor:a}}function pE(i,e,t){let n=i.map(r=>At(r)),s=0;for(let r=0;r<64;r++){const a=hu(n,e);if(!a)break;const o=t.map(c=>At(c));if($s(o,a,0,o.length))break;const l=Mp(n,e);if(l.output.length===0)break;for(const c of l.output)$s(t,c,0,t.length);n=l.remaining,s+=a.count}return{grid:n,crafted:s}}const mE=4;class gE{constructor(e,t){L(this,"root");L(this,"cursorEl");L(this,"inventory",null);L(this,"grid",[]);L(this,"craftSize",2);L(this,"extra");L(this,"cursor",null);L(this,"onLeftover",()=>{});L(this,"dragFrom",null);L(this,"dragStart",{x:0,y:0});L(this,"elements",new Map);L(this,"statusEl",null);L(this,"closeHandler",()=>{});L(this,"craftHandler",()=>{});L(this,"tipEl",null);L(this,"onPointerDown",e=>{const t=this.refAt(e.target);t&&(e.preventDefault(),this.dragFrom=this.cursor?null:t,this.dragStart={x:e.clientX,y:e.clientY},this.apply(t,e.button===2?"right":"left",e.shiftKey),this.refresh(),this.moveCursor(e))});L(this,"onPointerUp",e=>{const t=this.dragFrom;if(this.dragFrom=null,!t||!this.cursor||!(Math.hypot(e.clientX-this.dragStart.x,e.clientY-this.dragStart.y)>mE))return;const n=this.refAt(document.elementFromPoint(e.clientX,e.clientY));!n||this.key(n)===this.key(t)||n.kind==="output"||(this.apply(n,"left",!1),this.refresh())});L(this,"onPointerMove",e=>{this.moveCursor(e),this.showTip(e)});this.icons=t,_i(),this.root=$("div","bw-screen hidden",e),this.cursorEl=$("div","bw-cursor hidden",e),this.root.addEventListener("pointerdown",this.onPointerDown),this.root.addEventListener("pointerup",this.onPointerUp),this.root.addEventListener("pointermove",this.onPointerMove),this.root.addEventListener("contextmenu",n=>n.preventDefault())}setCraftHandler(e){this.craftHandler=e}setCloseHandler(e){this.closeHandler=e}get isOpen(){return this.inventory!==null}open(e,t,n){this.inventory=e,this.craftSize=t.craftSize,this.grid=new Array(t.craftSize*t.craftSize).fill(null),this.extra=t.extra,this.cursor=null,this.onLeftover=n,this.build(t.title),this.root.classList.remove("hidden"),this.refresh()}close(){const e=this.inventory;if(e){for(const t of[...this.grid,this.cursor]){if(!t)continue;const n=e.add(t);n&&this.onLeftover(n)}this.grid=[],this.cursor=null,this.inventory=null,this.extra=void 0,this.root.classList.add("hidden"),this.cursorEl.classList.add("hidden"),this.cursorEl.dataset.stack="-"}}refresh(){if(!this.inventory)return;for(const[t,n]of this.elements){const s=this.stackAt(this.parseKey(t)),r=kc(s);n.dataset.stack!==r&&(n.dataset.stack=r,Uc(n,s,this.icons))}this.statusEl&&this.extra?.render&&(this.statusEl.textContent=this.extra.render());const e=kc(this.cursor);this.cursorEl.dataset.stack!==e&&(this.cursorEl.dataset.stack=e,this.cursorEl.classList.toggle("hidden",!this.cursor),Uc(this.cursorEl,this.cursor,this.icons))}build(e){cu(),this.root.replaceChildren(),this.elements.clear();const t=$("div","bw-panel bw-window bw-inv",this.root),n=$("div","bw-inv-head",t);$("h2","",n).textContent=e;const s=$("button","bw-inv-close",n);s.type="button",s.textContent="×",s.setAttribute("aria-label",K("game.close")),s.title=K("game.close"),s.addEventListener("click",()=>this.closeHandler());const r=$("div","bw-inv-top",t),a=this.extra,o=a&&this.craftSize===2&&a.slots.length===4,l=a&&a.slots.length>18;if(a&&!l){const _=$("div",`bw-inv-extra${o?" armor":""}`,r);o||($("div","bw-inv-label",_).textContent=a.title);const f=$("div","bw-grid",_);if(f.style.setProperty("--cols",String(o?1:Math.min(9,a.slots.length))),a.slots.forEach((m,M)=>this.slotEl(f,{kind:"extra",index:M})),this.statusEl=$("span","bw-inv-status",_),o){const m=$("div","bw-inv-figure",r);$("img","",m).src=Z1()}}else this.statusEl=null;const c=$("div","bw-inv-craft",r);$("div","bw-inv-label",c).textContent=K("ui.crafting");const u=$("div","bw-inv-craftrow",c),d=$("div","bw-grid",u);if(d.style.setProperty("--cols",String(this.craftSize)),this.grid.forEach((_,f)=>this.slotEl(d,{kind:"grid",index:f})),$("i","bw-inv-arrow arrow",u),this.slotEl(u,{kind:"output"}).classList.add("out"),l){const _=$("div","bw-inv-list",t);$("div","bw-inv-label",_).textContent=a.title;const f=$("div","bw-grid",_);f.style.setProperty("--cols",String(Jt)),a.slots.forEach((m,M)=>this.slotEl(f,{kind:"extra",index:M}))}$("div","bw-inv-label",t).textContent=K("ui.inventory");const h=$("div","bw-grid",t);h.style.setProperty("--cols",String(Jt));const p=this.inventory?.slots.length??0;for(let _=Jt;_<p;_++)this.slotEl(h,{kind:"inv",index:_});$("div","bw-sep",t);const g=$("div","bw-grid",t);g.style.setProperty("--cols",String(Jt));for(let _=0;_<Jt;_++)this.slotEl(g,{kind:"inv",index:_});this.tipEl=$("div","bw-tip hidden",this.root)}showTip(e){if(!this.tipEl)return;const t=e.pointerType==="mouse"&&!this.cursor&&e.target instanceof HTMLElement?e.target.closest("[data-slot]"):null,n=t?.dataset.name;this.tipEl.classList.toggle("hidden",!n),n&&(this.tipEl.textContent=n,this.tipEl.style.left=`${e.clientX+14}px`,this.tipEl.style.top=`${e.clientY-30}px`)}slotEl(e,t){const n=$("div","bw-slot",e),s=this.key(t);return n.dataset.slot=s,this.elements.set(s,n),n}key(e){return e.kind==="output"?"output":`${e.kind}:${e.index}`}parseKey(e){if(e==="output")return{kind:"output"};const[t,n]=e.split(":"),s=Number(n);return t==="grid"?{kind:"grid",index:s}:t==="extra"?{kind:"extra",index:s}:{kind:"inv",index:s}}stackAt(e){return e.kind==="inv"?this.inventory?.slots[e.index]??null:e.kind==="grid"?this.grid[e.index]??null:e.kind==="extra"?this.extra?.slots[e.index]??null:hu(this.grid,this.craftSize)}setStack(e,t){e.kind==="inv"&&this.inventory?this.inventory.slots[e.index]=t:e.kind==="grid"?this.grid[e.index]=t:e.kind==="extra"&&this.extra&&(this.extra.slots[e.index]=t,this.extra.onChange?.())}refAt(e){const t=e instanceof HTMLElement?e.closest("[data-slot]"):null;return t?.dataset.slot?this.parseKey(t.dataset.slot):null}apply(e,t,n){const s=this.inventory;if(!s)return;if(e.kind==="output"){if(n){const a=pE(this.grid,this.craftSize,s.slots);this.grid=a.grid,a.crafted>0&&this.craftHandler()}else{const a=fE(this.grid,this.craftSize,this.cursor);a&&(this.grid=a.grid,this.cursor=a.cursor,this.craftHandler())}return}if(e.kind==="extra"&&this.extra?.readOnly?.includes(e.index)&&this.cursor)return;if(n){this.shiftMove(e);return}if(e.kind==="extra"&&this.cursor&&this.extra?.accepts&&!this.extra.accepts(e.index,this.cursor))return;const r=dE(this.stackAt(e),this.cursor,t);this.setStack(e,r.slot),this.cursor=r.cursor}shiftMove(e){const t=this.inventory;if(!t)return;if(e.kind==="inv"){if(this.extra){const s=t.slots[e.index];if(!s)return;const r=this.extra.slots.findIndex((o,l)=>!this.extra?.readOnly?.includes(l)&&(this.extra?.accepts?.(l,s)??!0));if(r<0){Dd(t.slots,e.index);return}const a=$s(this.extra.slots,s,r,this.extra.accepts?r+1:this.extra.slots.length);t.slots[e.index]=a,this.extra.onChange?.();return}Dd(t.slots,e.index);return}const n=this.stackAt(e);n&&this.setStack(e,$s(t.slots,n,0,t.slots.length))}moveCursor(e){this.cursorEl.style.left=`${e.clientX}px`,this.cursorEl.style.top=`${e.clientY}px`}}const Nd={K:["X...X","X..X.","X.X..","XX...","X.X..","X..X.","X...X"],I:["XXX",".X.",".X.",".X.",".X.",".X.","XXX"],N:["X...X","XX..X","X.X.X","X..XX","X...X","X...X","X...X"],G:[".XXX.","X...X","X....","X.XXX","X...X","X...X",".XXX."],C:[".XXX.","X...X","X....","X....","X....","X...X",".XXX."],R:["XXXX.","X...X","X...X","XXXX.","X.X..","X..X.","X...X"],A:[".XXX.","X...X","X...X","XXXXX","X...X","X...X","X...X"],F:["XXXXX","X....","X....","XXXX.","X....","X....","X...."],T:["XXXXX","..X..","..X..","..X..","..X..","..X..","..X.."]},Cl=["X..X..X","XX.X.XX","XXXXXXX","XrXbXrX","XXXXXXX"];let Ll=null;function _E(){if(Ll)return Ll;const i="KING CRAFT",e=6,t=1,n=[...i].map(_=>_===" "?3:Nd[_][0].length),s=n.reduce((_,f)=>_+f+t,0)-t+2,r=Cl.length+1,a=r+7+2,o=document.createElement("canvas");o.width=s*e,o.height=a*e;const l=o.getContext("2d");let c=7;const u=()=>(c=c*16807%2147483647)/2147483647,d=(_,f,m,M=!0)=>{if(l.fillStyle=m,l.fillRect(_*e,f*e,e,e),M)for(let w=0;w<3;w++)l.fillStyle=u()<.5?"rgba(0,0,0,.18)":"rgba(255,255,255,.12)",l.fillRect(_*e+Math.floor(u()*(e-2)),f*e+Math.floor(u()*(e-2)),2,2)},h=["#d9d9d9","#cfcfcf","#c2c2c2","#b3b3b3","#a3a3a3","#949494","#848484"];for(const _ of["edge","face"]){let f=0;[...i].forEach((m,M)=>{m!==" "&&Nd[m].forEach((w,y)=>[...w].forEach((A,E)=>{A==="X"&&(_==="edge"?d(f+E+1,r+y+1,"#262626",!1):d(f+E+1,r+y,h[y]))})),f+=n[M]+t})}const p=n.slice(0,4).reduce((_,f)=>_+f+t,0)-t,g=1+Math.floor((p-Cl[0].length)/2);return Cl.forEach((_,f)=>[..._].forEach((m,M)=>{m!=="."&&d(g+M,f,m==="r"?"#d23b32":m==="b"?"#3f8fe0":f<2?"#ffd75a":"#e6b93c",m==="X")})),Ll=o.toDataURL()}class xE{constructor(e,t){L(this,"root");L(this,"menu");L(this,"heading");L(this,"infoEl");L(this,"resume");L(this,"extras");L(this,"logo");L(this,"titleMode",!0);_i(),this.root=$("div","bw-screen",e),this.menu=$("div","bw-panel bw-menu",this.root),this.logo=$("img","bw-logo",this.menu),this.logo.src=_E(),this.logo.alt=t.title,this.logo.draggable=!1,this.heading=$("h1","",this.menu),this.heading.textContent=t.title,this.resume=$("button","bw-btn primary",this.menu),this.resume.type="button",this.resume.textContent=K("ui.play"),this.resume.addEventListener("click",()=>t.onResume()),this.extras=$("div","bw-menu",this.menu),this.extras.style.padding="0",this.extras.style.minWidth="0",this.infoEl=$("p","",this.menu),this.infoEl.textContent=t.info}setTitleMode(e){this.titleMode=e,this.root.classList.toggle("bw-title",e),this.relabel()}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.resume.textContent=e??K(this.titleMode?"ui.play":"ui.resume"),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}setInfo(e){this.infoEl.textContent=e}setTitle(e){this.heading.textContent=e}relabel(){this.resume.textContent=K(this.titleMode?"ui.play":"ui.resume"),this.logo.alt=K("game.title"),this.setTitle(K(this.titleMode?"game.title":"ui.game_menu"))}setButtons(e){this.extras.replaceChildren();for(const t of e){const n=$("button","bw-btn",this.extras);n.type="button",n.textContent=t.label,n.addEventListener("click",()=>t.onClick())}}}const Sp="blockworld.settings.v1",wp=.2,Ep=3,Tp=.6,du=1.5,vE=["low","medium","high"],bE=["auto","on","off"],yE=["peaceful","easy","normal","hard"];function Mr(i,e,t){return Math.min(t,Math.max(e,i))}function Ma(i,e){return typeof i=="number"&&Number.isFinite(i)?i:e}function ME(i){const e=i.cores??4,t=i.memoryGb??4;return e<=2||t<=2?"low":i.coarsePointer?e>=8&&t>=6?"medium":"low":e>=8&&t>=8?"high":"medium"}function Fc(i){const e=ME(i);return{quality:e,renderDistance:is[e].renderDistance,sensitivity:1,hudScale:1,touch:"auto",volume:.7,language:M1(i.languages??[]),difficulty:"normal",invertY:!1,gamepad:!0,keys:{...kn}}}function SE(i){const e={...kn};if(!i||typeof i!="object")return e;for(const t of Object.keys(kn))typeof i[t]=="string"&&/^[A-Za-z0-9]{1,16}$/.test(i[t])&&(e[t]=i[t]);return new Set(Object.values(e)).size===Object.keys(e).length?e:{...kn}}function wE(i,e){const t=Fc(e);if(!i||typeof i!="object")return t;const n=i,s=vE.includes(n.quality)?n.quality:t.quality;return{quality:s,renderDistance:Math.round(Mr(Ma(n.renderDistance,is[s].renderDistance),Ff,Of)),sensitivity:Mr(Ma(n.sensitivity,t.sensitivity),wp,Ep),hudScale:Mr(Ma(n.hudScale,t.hudScale),Tp,du),touch:bE.includes(n.touch)?n.touch:t.touch,difficulty:yE.includes(n.difficulty)?n.difficulty:t.difficulty,volume:Mr(Ma(n.volume,t.volume),0,1),language:S1(n.language)?n.language:t.language,invertY:n.invertY===!0,gamepad:n.gamepad!==!1,keys:SE(n.keys)}}function EE(i,e){if(!i)return Fc(e);try{const t=i.getItem(Sp);return wE(t?JSON.parse(t):null,e)}catch{return Fc(e)}}function Ud(i,e){if(!i)return!1;try{return i.setItem(Sp,JSON.stringify(e)),!0}catch{return!1}}function TE(i,e){return{...i,quality:e,renderDistance:is[e].renderDistance}}function kd(i,e){return i.touch==="on"?!0:i.touch==="off"?!1:e.coarsePointer}function AE(i,e,t){const n=Math.min(1,(i-24)/476,(e-24)/360);return Mr(Math.max(.55,n)*t,.45,du)}function RE(){const i=navigator,e=typeof window.matchMedia=="function"?window.matchMedia("(pointer: coarse)").matches||window.matchMedia("(hover: none)").matches:"ontouchstart"in window;return{cores:typeof i.hardwareConcurrency=="number"?i.hardwareConcurrency:void 0,memoryGb:typeof i.deviceMemory=="number"?i.deviceMemory:void 0,coarsePointer:e,languages:navigator.languages?.length?navigator.languages:[navigator.language]}}function CE(){try{return window.localStorage??null}catch{return null}}function Pl(i,e){i.style.setProperty("--hud-scale",String(AE(window.innerWidth,window.innerHeight,e)))}const LE=`
.bw-settings label{display:grid;grid-template-columns:minmax(84px,120px) minmax(90px,1fr) 44px;gap:10px;align-items:center;text-align:left;font-size:14px;min-height:44px}
.bw-settings input[type=range]{width:100%;min-height:32px;accent-color:#6fbf4a}
.bw-settings select{font:inherit;font-size:16px;padding:6px 8px;background:#3a3a3a;color:#f2f2f2;border:2px solid #111;box-shadow:inset 2px 2px 0 #6b6b6b,inset -2px -2px 0 #232323;border-radius:0}
.bw-settings small{grid-column:1/-1;opacity:.65;font-size:12px}
.bw-settings .bw-tabs{display:flex;gap:4px;margin-bottom:8px}
.bw-settings .bw-tabs .bw-btn{flex:1 1 0;min-width:0;padding:8px 4px;font-size:14px}
.bw-settings .bw-key{padding:6px 8px;font-size:14px;min-width:0}
.bw-settings-body{max-height:calc(100vh - 190px);overflow-y:auto;padding-inline-end:4px}
`,Ap="kingcraft:achievements",Fd="kingcraft:tutorial",Od=["mine","place","wood","craft","pickaxe","kill","deep"];function PE(){try{return new Set(JSON.parse(window.localStorage.getItem(Ap)||"[]"))}catch{return new Set}}function IE(i){try{window.localStorage.setItem(Ap,JSON.stringify([...i]))}catch{}}class DE{constructor(e,t,n){_i(),this.root=$("div","bw-screen hidden",e),this.panel=$("div","bw-panel bw-menu bw-create",this.root),this.done=t,this.onBack=n}get isVisible(){return!this.root.classList.contains("hidden")}show(){this.render(),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}render(){const e=this.panel;e.replaceChildren(),$("h1","",e).textContent=`${K("ui.achievements")} ${this.done.size}/${Od.length}`;const t=$("div","bw-worlds",e);for(const s of Od){const r=$("div","bw-world-row",t),a=this.done.has(s);$("b","bw-ach-mark",r).textContent=a?"★":"☆",$("div","bw-world-info",r).textContent=K(`ach.${s}`),r.style.opacity=a?"1":"0.55"}const n=$("button","bw-btn",e);n.type="button",n.textContent=K("ui.back"),n.addEventListener("click",()=>this.onBack())}}const fu="kingcraft:worlds";function pu(){try{return JSON.parse(window.localStorage.getItem(fu)||"{}")||{}}catch{return{}}}function Bd(i,e){try{const t=pu();t[i]={...t[i]||{},...e?{name:e}:{},played:Date.now()},window.localStorage.setItem(fu,JSON.stringify(t))}catch{}}function NE(i){try{const e=pu();delete e[i],window.localStorage.setItem(fu,JSON.stringify(e))}catch{}}class UE{constructor(e,t){_i(),this.root=$("div","bw-screen hidden",e),this.panel=$("div","bw-panel bw-menu bw-create",this.root),this.h=t}get isVisible(){return!this.root.classList.contains("hidden")}async show(e){this.currentKey=e,this.root.classList.remove("hidden"),await this.render()}hide(){this.root.classList.add("hidden")}async render(){const e=this.panel,t=pu();e.replaceChildren(),$("h1","",e).textContent=K("ui.worlds");let n=[];try{n=(await this.h.listKeys()).filter(a=>/^world:\d+:(survival|creative)$/.test(a))}catch{}n.includes(this.currentKey)||n.push(this.currentKey),n.sort((a,o)=>(t[o]?.played??0)-(t[a]?.played??0));const s=$("div","bw-worlds",e);n.length||($("small","",s).textContent=K("ui.world_none"));for(const a of n){const[,o,l]=a.split(":"),c=$("div","bw-world-row",s),u=$("div","bw-world-info",c),d=t[a]?.name||`${K("ui.world_word")} ${o}`;$("b","",u).textContent=d;const h=t[a]?.played?` · ${new Date(t[a].played).toLocaleDateString()}`:"";$("span","",u).textContent=`${K(l==="creative"?"ui.creative":"ui.survival")} · ${K("ui.seed")} ${o}${h}`;const p=a===this.currentKey;p&&($("em","",u).textContent=K("ui.world_current"));const g=$("button","bw-btn primary",c);g.type="button",g.textContent=K("ui.world_play"),g.disabled=p,g.addEventListener("click",()=>this.h.onPlay(Number(o),l));const _=$("button","bw-btn danger",c);_.type="button",_.textContent=K("ui.world_delete"),_.disabled=p,_.addEventListener("click",async()=>{window.confirm(K("game.world_delete_confirm"))&&(await this.h.onDelete(a),NE(a),this.render())})}const r=$("button","bw-btn",e);r.type="button",r.textContent=K("ui.back"),r.addEventListener("click",()=>this.h.onBack())}}class kE{constructor(e,t,n){L(this,"mode","survival");L(this,"difficulty","normal");_i(),this.root=$("div","bw-screen hidden",e),this.panel=$("div","bw-panel bw-menu bw-create",this.root),this.onCreate=t,this.onCancel=n}get isVisible(){return!this.root.classList.contains("hidden")}show(e,t){this.mode=e,this.difficulty=t,this.render(),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}render(){const e=this.panel;e.replaceChildren(),$("h1","",e).textContent=K("ui.create_world");const t=(o,l,c,u)=>{$("div","bw-create-label",e).textContent=o;const d=$("div","bw-create-row",e);for(const[h,p]of c){const g=$("button",`bw-btn${h===l?" primary":""}`,d);g.type="button",g.textContent=p,g.setAttribute("aria-pressed",String(h===l)),g.addEventListener("click",()=>(u(h),this.render()))}};t(K("game.mode"),this.mode,[["survival",K("ui.survival")],["creative",K("ui.creative")]],o=>this.mode=o),this.mode==="survival"&&t(K("game.difficulty"),this.difficulty,[["peaceful",K("game.diff_peaceful")],["easy",K("game.diff_easy")],["normal",K("game.diff_normal")],["hard",K("game.diff_hard")]],o=>this.difficulty=o),$("div","bw-create-label",e).textContent=K("ui.seed");const n=$("input","bw-create-seed",e);n.type="text",n.inputMode="numeric",n.placeholder=K("ui.seed_placeholder"),$("div","bw-create-label",e).textContent=K("ui.world_name");const s=$("input","bw-create-seed",e);s.type="text",s.maxLength=32,s.style.direction="auto";const r=$("button","bw-btn primary",e);r.type="button",r.textContent=K("ui.create"),r.addEventListener("click",()=>{const o=Number(n.value.trim());this.onCreate({mode:this.mode,difficulty:this.difficulty,seed:n.value.trim()&&Number.isSafeInteger(o)&&o>0?o>>>0:null,name:s.value.trim().slice(0,32)})});const a=$("button","bw-btn",e);a.type="button",a.textContent=K("ui.cancel"),a.addEventListener("click",()=>this.onCancel())}}class FE{constructor(e,t,n,s){L(this,"root");L(this,"body");L(this,"heading");L(this,"backBtn");L(this,"settings");L(this,"gameMode","survival");L(this,"onModeChange",null);L(this,"tab","general");if(this.onChange=n,_i(),!document.getElementById("bw-settings-styles")){const o=document.createElement("style");o.id="bw-settings-styles",o.textContent=LE,document.head.append(o)}this.settings=t,this.root=$("div","bw-screen hidden",e);const r=$("div","bw-panel bw-menu bw-settings",this.root);this.heading=$("h1","",r),this.heading.textContent=K("ui.settings"),this.body=$("div","bw-settings-body",r);const a=$("button","bw-btn primary",r);a.type="button",a.textContent=K("ui.back"),a.addEventListener("click",s),this.backBtn=a}relabel(){this.heading.textContent=K("ui.settings"),this.backBtn.textContent=K("ui.back"),this.isVisible&&this.render()}get isVisible(){return!this.root.classList.contains("hidden")}show(e){this.settings=e,this.render(),this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}commit(e){this.settings=e,this.onChange(e),this.render()}render(){this.body.replaceChildren();const e=this.settings,t=$("div","bw-tabs",this.body);for(const o of["general","video","audio","controls"]){const l=$("button",`bw-btn${o===this.tab?" primary":""}`,t);l.type="button",l.textContent=K(`ui.tab_${o}`),l.setAttribute("aria-pressed",String(o===this.tab)),l.addEventListener("click",()=>(this.tab=o,this.render()))}const n=(o,l,c,u)=>{const d=$("label","",this.body);$("span","",d).textContent=o;const h=$("select","",d);for(const[p,g]of c){const _=$("option","",h);_.value=p,_.textContent=g,_.selected=p===l}$("span","",d),h.addEventListener("change",()=>this.commit(u(h.value)))},s=(o,l,c,u,d,h,p)=>{const g=$("label","",this.body);$("span","",g).textContent=o;const _=$("input","",g);_.type="range",_.min=String(c),_.max=String(u),_.step=String(d),_.value=String(l);const f=$("span","",g);f.textContent=h(l),_.addEventListener("input",()=>f.textContent=h(Number(_.value))),_.addEventListener("change",()=>this.commit(p(Number(_.value))))},r=(o,l,c)=>n(o,l?"on":"off",[["on",K("ui.on")],["off",K("ui.off")]],u=>c(u==="on"));if(this.tab==="general")n(K("ui.language"),e.language,x1.map(o=>[o.id,o.label]),o=>({...e,language:o})),n(K("game.mode"),this.gameMode,[["survival",K("ui.survival")],["creative",K("ui.creative")]],o=>(this.onModeChange?.(o),e)),n(K("game.difficulty"),e.difficulty,[["peaceful",K("game.diff_peaceful")],["easy",K("game.diff_easy")],["normal",K("game.diff_normal")],["hard",K("game.diff_hard")]],o=>({...e,difficulty:o}));else if(this.tab==="video")n(K("ui.quality"),e.quality,[["low",K("ui.quality_low")],["medium",K("ui.quality_medium")],["high",K("ui.quality_high")]],o=>TE(e,o)),s(K("game.view_distance"),e.renderDistance,Ff,Of,1,o=>`${o}`,o=>({...e,renderDistance:o})),s(K("game.hud_size"),e.hudScale,Tp,du,.05,o=>`${Math.round(o*100)}%`,o=>({...e,hudScale:o}));else if(this.tab==="audio")s(K("game.sound"),e.volume,0,1,.05,o=>o<=0?K("ui.off"):`${Math.round(o*100)}%`,o=>({...e,volume:o}));else{s(K("game.look_speed"),e.sensitivity,wp,Ep,.1,l=>`${l.toFixed(1)}x`,l=>({...e,sensitivity:l})),r(K("game.invert_y"),e.invertY,l=>({...e,invertY:l})),n(K("game.touch_controls"),e.touch,[["auto",K("game.auto")],["on",K("ui.on")],["off",K("ui.off")]],l=>({...e,touch:l})),r(K("game.gamepad"),e.gamepad,l=>({...e,gamepad:l})),$("div","bw-create-label",this.body).textContent=K("game.keybinds");for(const l of Object.keys(kn)){const c=$("label","",this.body);$("span","",c).textContent=K(`act.${l}`);const u=$("button","bw-btn bw-key",c);u.type="button",u.textContent=$w(e.keys[l]),$("span","",c),u.addEventListener("click",()=>{u.textContent=K("game.press_key");const d=h=>{h.preventDefault(),h.stopImmediatePropagation(),window.removeEventListener("keydown",d,!0);const p=h.code;if(p==="Escape"||p==="F3"||/^Digit\d$/.test(p)||p==="Unidentified")return this.render();const g={...e.keys},_=Object.keys(g).find(f=>f!==l&&g[f]===p);_&&(g[_]=g[l]),g[l]=p,this.commit({...e,keys:g})};window.addEventListener("keydown",d,!0)})}const o=$("button","bw-btn",this.body);o.type="button",o.textContent=K("game.reset_keys"),o.addEventListener("click",()=>this.commit({...e,keys:{...kn}})),$("small","",this.body).textContent=K("game.gamepad_note")}const a=$("small","",this.body);a.textContent=`${K("game.settings_note")} ${K("game.language_note")}`}}function Pr(i,e){return i.join(e==="ar"?"، ":", ")}function Rp(i){const e=new Map,t=n=>{e.set(n,(e.get(n)??0)+1)};if(i.type==="shaped")for(const n of i.pattern)for(const s of n){const r=i.key[s];s!==" "&&r&&t(r)}else for(const n of i.ingredients)t(n);return e}function Cp(i,e){const t=[...Rp(i)].map(([n,s])=>`${s} × ${Mn(n,e)}`);return[nt(i.station==="table"?"game.fact_made_at_table":"game.fact_made_by_hand",e),nt("game.fact_ingredients",e,{items:Pr(t,e)}),nt("game.fact_makes",e,{count:i.result.count,item:Mn(i.result.item,e)})]}function Lp(i,e){const t=[],n=gi(i);n&&t.push(nt("game.fact_tool_stats",e,{kind:nt(`game.tool_${n.kind}`,e),tier:n.tier,durability:n.durability,damage:n.damage}));const s=Va(i);s&&t.push(nt("game.fact_food",e,{hunger:s.hunger}));const r=jc(i);r>0&&t.push(nt("game.fact_fuel",e,{seconds:r}));for(const o of iu)o.input===i&&t.push(nt("game.fact_smelts_into",e,{item:Mn(o.output,e),seconds:o.seconds})),o.output===i&&t.push(nt("game.fact_smelted_from",e,{item:Mn(o.input,e)}));for(const o of Cr)if(o.result.item===i){t.push(...Cp(o,e));break}const a=[...new Set(Cr.filter(o=>Rp(o).has(i)).map(o=>Mn(o.result.item,e)))];return a.length>0&&t.push(nt("game.fact_used_in",e,{items:Pr(a.slice(0,8),e)})),t.length===0&&t.push(nt("game.fact_material",e)),t}function OE(i,e){const t=[];i.hardness<0?t.push(nt("game.fact_unbreakable",e)):t.push(nt("game.fact_hardness",e,{value:i.hardness})),i.tool&&t.push(nt("game.fact_tool",e,{tool:nt(`game.tool_${i.tool}`,e)})),i.tier>0&&t.push(nt("game.fact_tier",e,{tier:i.tier})),i.drops==="none"?t.push(nt("game.fact_drops_nothing",e)):Array.isArray(i.drops)&&i.drops.length>0&&t.push(nt("game.fact_drops",e,{items:Pr(i.drops.map(s=>Mn(s.item,e)),e)})),i.lightEmit>0&&t.push(nt("game.fact_light",e,{value:i.lightEmit}));const n=tu(i.id);return n&&t.push(...Lp(n,e).filter(s=>!t.includes(s))),t}function BE(i,e){const t=[nt("game.fact_health",e,{value:i.health}),nt(`game.fact_behaviour_${i.category}`,e)];i.damage>0&&t.push(nt("game.fact_damage",e,{value:i.damage})),i.ranged&&t.push(nt("game.fact_ranged",e,{range:i.ranged.range})),i.burnsInDaylight&&t.push(nt("game.fact_burns",e));const n=i.spawnBiome.includes("*")?[nt("game.anywhere",e)]:i.spawnBiome.map(s=>b1(s,e));return i.spawnUnderground&&n.push(nt("game.fact_underground",e)),t.push(nt("game.fact_found_in",e,{places:Pr(n,e)})),i.drops.length>0&&t.push(nt("game.fact_drops",e,{items:Pr(i.drops.map(s=>Mn(s.item,e)),e)})),t}function _r(i,e,t,n,s){return{id:i,category:e,name:t,icon:n,facts:s,search:`${t} ${i}`.toLowerCase()}}function zd(i){const e=[];for(const t of uo)!t||t.id===0||t.creativeHidden||e.push(_r(`block:${t.name}`,"blocks",v1(t.name,i),tu(t.id)??null,OE(t,i)));for(const t of Kf())t.kind!=="block"&&e.push(_r(`item:${t.id}`,"items",Mn(t.id,i),t.id,Lp(t.id,i)));for(const t of Nr)e.push(_r(`creature:${t.id}`,"creatures",_p(t.id,i),null,BE(t,i)));for(const t of Cr){const n=Ji(t.result.item)?t.result.item:null;e.push(_r(`recipe:${t.id}`,"recipes",Mn(t.result.item,i),n,Cp(t,i)))}for(const t of iu)e.push(_r(`smelt:${t.input}`,"recipes",Mn(t.output,i),t.output,[nt("game.fact_smelts_into",i,{item:Mn(t.output,i),seconds:t.seconds}),nt("game.fact_smelted_from",i,{item:Mn(t.input,i)})]));return e}function zE(i,e,t){const n=e.trim().toLowerCase();return i.filter(s=>(t==="all"||s.category===t)&&(n===""||s.search.includes(n))).sort((s,r)=>s.name.localeCompare(r.name))}const GE=`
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
`;class HE{constructor(e,t,n,s){L(this,"root");L(this,"listEl");L(this,"detailEl");L(this,"searchEl");L(this,"headingEl");L(this,"closeBtn");L(this,"tabs",new Map);L(this,"entries",[]);L(this,"category","all");L(this,"selected",null);L(this,"onListKey",e=>{if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();const t=[...this.listEl.querySelectorAll("button[data-entry]")],n=t.findIndex(r=>r.dataset.entry===this.selected),s=t[Math.max(0,Math.min(t.length-1,n+(e.key==="ArrowDown"?1:-1)))];s?.dataset.entry&&(this.select(s.dataset.entry),s.focus())});if(this.icons=t,this.locale=n,_i(),!document.getElementById("bw-ency-styles")){const d=document.createElement("style");d.id="bw-ency-styles",d.textContent=GE,document.head.append(d)}this.root=$("div","bw-screen hidden",e);const r=$("div","bw-panel bw-ency",this.root),a=$("div","bw-ency-head",r);this.headingEl=$("h2","",a),this.headingEl.textContent=K("ui.encyclopedia"),this.searchEl=$("input","",a),this.searchEl.type="search",this.searchEl.placeholder=K("game.search_placeholder"),this.searchEl.setAttribute("aria-label",K("ui.search")),this.searchEl.addEventListener("input",()=>this.renderList());const o=$("button","bw-btn",a);o.type="button",o.textContent=K("game.close"),o.addEventListener("click",s),this.closeBtn=o;const l=$("div","bw-ency-tabs",r),c=[["all",K("ui.all")],["blocks",K("ui.blocks")],["items",K("ui.items")],["creatures",K("ui.creatures")],["recipes",K("game.recipes")]];for(const[d,h]of c){const p=$("button","bw-btn",l);p.type="button",p.textContent=h,p.addEventListener("click",()=>{this.category=d,this.renderList()}),this.tabs.set(d,p)}const u=$("div","bw-ency-body",r);this.listEl=$("div","bw-ency-list",u),this.listEl.setAttribute("role","listbox"),this.listEl.addEventListener("keydown",this.onListKey),this.detailEl=$("div","bw-ency-detail",u)}get isOpen(){return!this.root.classList.contains("hidden")}setLocale(e){if(e===this.locale)return;this.locale=e,this.entries=[],this.headingEl.textContent=K("ui.encyclopedia"),this.searchEl.placeholder=K("game.search_placeholder"),this.searchEl.setAttribute("aria-label",K("ui.search")),this.closeBtn.textContent=K("game.close");const t=[["all",K("ui.all")],["blocks",K("ui.blocks")],["items",K("ui.items")],["creatures",K("ui.creatures")],["recipes",K("game.recipes")]];for(const[n,s]of t){const r=this.tabs.get(n);r&&(r.textContent=s)}this.isOpen&&(this.entries=zd(e),this.renderList())}open(){this.entries.length===0&&(this.entries=zd(this.locale)),this.root.classList.remove("hidden"),this.renderList(),this.searchEl.focus()}close(){this.root.classList.add("hidden")}renderList(){for(const[t,n]of this.tabs)n.classList.toggle("on",t===this.category);const e=zE(this.entries,this.searchEl.value,this.category);if(this.listEl.replaceChildren(),e.length===0){$("p","",this.listEl).textContent=K("game.no_results"),this.detailEl.replaceChildren();return}(!this.selected||!e.some(t=>t.id===this.selected))&&(this.selected=e[0].id);for(const t of e.slice(0,400)){const n=$("button",t.id===this.selected?"on":"",this.listEl);if(n.type="button",n.dataset.entry=t.id,n.setAttribute("role","option"),t.icon){const s=$("img","",n);s.src=this.icons.urlFor(t.icon),s.alt=""}$("span","",n).textContent=t.name,$("small","bw-ency-cat",n).textContent=this.categoryLabel(t.category),n.addEventListener("click",()=>this.select(t.id))}this.renderDetail()}categoryLabel(e){return K(e==="recipes"?"game.recipes":`ui.${e}`)}select(e){this.selected=e;for(const t of this.listEl.querySelectorAll("button[data-entry]"))t.classList.toggle("on",t.dataset.entry===e);this.renderDetail()}renderDetail(){const e=this.entries.find(s=>s.id===this.selected);if(this.detailEl.replaceChildren(),!e)return;const t=$("h3","",this.detailEl);if(e.icon){const s=$("img","",t);s.src=this.icons.urlFor(e.icon),s.alt=""}$("span","",t).textContent=e.name;const n=$("ul","",this.detailEl);for(const s of e.facts)$("li","",n).textContent=s}}const Gd=271828,VE=250,Pp="kingcraft:seed";function WE(){try{const i=Number(window.localStorage.getItem(Pp));return Number.isSafeInteger(i)&&i>0?i>>>0:null}catch{return null}}function Hd(i){try{window.localStorage.setItem(Pp,String(i>>>0))}catch{}}const Ip="kingcraft:mode";function XE(){try{return window.localStorage.getItem(Ip)}catch{return null}}function Il(i){try{window.localStorage.setItem(Ip,i)}catch{}}function Dl(){const i=new URL(window.location.href);i.searchParams.delete("seed"),i.searchParams.delete("mode"),i.searchParams.delete("difficulty"),window.location.replace(i.toString())}function KE(){const i=new Uint32Array(1);return crypto.getRandomValues(i),i[0]||1}function qE(i){const e=new URLSearchParams(i).get("seed");if(e===null)return WE()??Gd;const t=Number(e);return Number.isSafeInteger(t)?t>>>0:Gd}function YE(i){const e=Math.floor((i+.25)%1*24*60);return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}async function $E(){const i=document.querySelector("#game-canvas"),e=document.querySelector("#ui-root");if(!i||!e)throw new Error("Block World requires #game-canvas and #ui-root in index.html");const t=new URLSearchParams(window.location.search),n=new Lw(qE(window.location.search)),s=(t.get("mode")??XE())==="creative"?"creative":"survival",r=t.get("difficulty"),a=r==="peaceful"||r==="easy"||r==="hard"?r:"normal",o=t.has("difficulty"),l=await z1(typeof indexedDB>"u"?void 0:indexedDB),c=ad(n.seedInt,s);Bd(c);let u=null,d="";try{if(u=await iS(l,c),u)for(const[I,q]of tS(u))n.storedChunks.set(I,q)}catch(I){u=null,n.storedChunks.clear(),d=I instanceof Error?I.message:String(I),console.warn("Save could not be loaded, starting a new world:",d)}const h=RE(),p=CE();let g=EE(p,h);Td(g.language);let _=kd(g,h);const f=new Xw(i,n,{mode:s,quality:g.quality,renderDistance:g.renderDistance,difficulty:o?a:g.difficulty});u&&f.restore(u);const m=Number(t.get("time"));t.has("time")&&Number.isFinite(m)&&m>=0&&m<1&&n.setTimeOfDay(m);const M=new aE(f.atlasCanvas);f.attachIcons(M);const w=new Q1(e,M),y=new gE(e,M),A=Jw();A.lookScale=g.sensitivity,A.invertY=g.invertY,Sd(g.keys);const E=new D1;E.setVolume(g.volume),f.events.onSound=(I,q,oe)=>E.play(I,q,oe);const P=new F1;Pl(w.root,g.hudScale);let v="paused",T=!0,k=0,R=0;const D={};let J=0,te=performance.now();const G=()=>{document.pointerLockElement!==i&&(y.isOpen||Et.isOpen||ht.isVisible||ue.isVisible||(j.isVisible||j.show(),w.setPlaying(!1),v="paused"))},Z=()=>{if(E.unlock(),S(),_){vp(),Nc(A,!0,D);return}const I=i.requestPointerLock();I instanceof Promise&&I.catch(()=>G())},H=()=>{_?Nc(A,!1,D):document.pointerLockElement===i&&document.exitPointerLock()},ie=()=>`${K(f.mode==="creative"?"ui.creative":"ui.survival")} · ${K("ui.seed")} ${n.seedInt} · ${K(l.persistent?u?"game.info_save_loaded":"game.info_new_world":"game.info_no_saving")}${_||T?"":`

${K("game.controls_desktop")}`}`,j=new xE(e,{title:K("game.title"),info:ie(),onResume:Z});j.show(K("ui.play"));const ge=I=>{const{x:q,y:oe,z:Se}=f.player.state.position;f.drops.spawn(I,q,oe+1.2,Se)},xe=()=>({title:K("ui.armor"),slots:f.equipment.slots,accepts:(I,q)=>f.equipment.accepts(I,q)}),we=(I,q,oe)=>{v="inventory",y.open(f.inventory,{craftSize:I,title:q,extra:oe},ge),w.setPlaying(!1),H()},je=()=>{y.close(),v="paused",Z()};f.events.onMining=I=>{I.kind==="broken"&&Ge("mine"),I.kind==="blocked"&&w.toast(K("game.toast_stronger_tool"))},f.events.onPlaced=()=>Ge("place"),f.events.onKilled=()=>Ge("kill"),f.events.onInteract=I=>{if(I.kind==="crafting")we(3,K("game.crafting_table"));else if(I.kind==="bed")w.toast(K(I.slept?"game.toast_slept":"game.toast_bed_day"));else if(I.kind==="container"&&I.state.kind==="chest")we(2,K("game.chest"),{title:K("game.chest"),slots:I.state.slots});else if(I.kind==="container"&&I.state.kind==="furnace"){const q=I.state;we(2,K("game.furnace"),{title:K("game.furnace_slots"),slots:q.slots,accepts:Xy,render:()=>{const oe=Ky(q);return oe.lit?K("game.furnace_burning",{fuel:oe.fuel,smelt:oe.smelt}):K("game.furnace_idle")}})}};const ht=new eE(e,()=>{ht.hide(),f.respawn(),Z()});f.events.onPlayerDamaged=(I,q,oe)=>{oe?w.toast(K("game.toast_hit_by",{name:w1(oe.def.id),amount:I})):q==="drown"?w.toast(K("game.toast_drowning")):q==="starve"&&w.toast(K("game.toast_starving"))},f.events.onDeath=I=>{y.isOpen&&y.close(),v="paused",ht.show(I);const q=f.score.value;q>0&&window.parent!==window&&window.parent.postMessage({source:"kingcraft",channel:"king",type:"gameover",score:q},"*"),j.hide(),H()},f.events.onPlaceFailed=I=>{I==="no-support"?w.toast(K("game.toast_no_support")):I==="wrong-soil"&&w.toast(K("game.toast_wrong_soil"))};let Ze=Cd(e,A,D,{canFly:f.player.canFly,onPause:H});const ee=()=>(j.setInfo(ie()),_?C1(e):L1());ee(),window.matchMedia("(orientation: portrait)").addEventListener("change",I=>{I.matches&&_&&v==="playing"&&H()});const ue=new FE(e,g,I=>{const q=I.language!==g.language;if(g=I,Ud(p,g),q){Td(g.language),j.relabel(),j.setInfo(ie()),j.setButtons(U()),w.relabel(),ht.relabel(),ue.relabel(),Et.setLocale(g.language),Ze.detach(),Ze=Cd(e,A,D,{canFly:f.player.canFly,onPause:H}),Ze.setVisible(_&&v==="playing"),ee();return}f.difficulty=g.difficulty,f.setRenderDistance(g.renderDistance),f.setPixelRatioCap(is[g.quality].pixelRatioCap),f.setQuality(g.quality),E.setVolume(g.volume),A.lookScale=g.sensitivity,A.invertY=g.invertY,Sd(g.keys),Pl(w.root,g.hudScale),_=kd(g,h),ee()},()=>{ue.hide(),j.show()}),ae=new sS(Sb,()=>nS(l,c,f.saveFile())),Fe=new kE(e,I=>{V.stop(),g={...g,difficulty:I.difficulty},Ud(p,g),Il(I.mode);const q=I.seed??KE();Hd(q),Bd(ad(q,I.mode),I.name),ae.now().catch(()=>{}).finally(Dl)},()=>(Fe.hide(),j.show())),ze=new UE(e,{listKeys:()=>l.keys(),onPlay:(I,q)=>window.confirm(K("game.world_switch_confirm"))&&(V.stop(),Il(q),Hd(I),ae.now().catch(()=>{}).finally(Dl)),onDelete:I=>l.delete(I),onBack:()=>(ze.hide(),j.show())}),Ie=PE(),St=new DE(e,Ie,()=>(St.hide(),j.show())),Ge=I=>{Ie.has(I)||(Ie.add(I),IE(Ie),w.toast(`★ ${K("ui.achievement")}: ${K(`ach.${I}`)}`))};let Je=0,it=0,Qe=0,wt=0;try{window.localStorage.getItem(Fd)==="done"&&(Je=9)}catch{}const It=(I,q)=>{if(v!=="playing"||T)return;if(wt+=q*1e3,I-Qe>500){Qe=I;const Se=f.inventory.slots;for(const ce of Se)ce&&((ce.item==="log"||ce.item==="log_pine"||ce.item==="log_dune")&&Ge("wood"),gi(ce.item)?.kind==="pickaxe"&&Ge("pickaxe"));f.player.state.position.y<24&&Ge("deep")}const oe=Se=>w.toast(K(_?`${Se}_touch`:Se));if(Je===0&&wt>1500)oe("tut.move"),Je=1,it=wt;else if(Je===1&&wt-it>5e3)oe("tut.break"),Je=2;else if(Je===2&&Ie.has("mine"))oe("tut.bag"),Je=3;else if(Je===3&&Ie.has("craft")){Je=9;try{window.localStorage.setItem(Fd,"done")}catch{}}};ue.gameMode=s,ue.onModeChange=I=>{I===s||(window.confirm(K("game.mode_change_confirm"))?(V.stop(),Il(I),ae.now().catch(()=>{}).finally(Dl)):ue.render())};let Dt=!1;const Et=new HE(e,M,g.language,()=>Tt()),xt=I=>{Dt=I,v="book",j.hide(),w.setPlaying(!1),Et.open(),H()},Tt=()=>{Et.close(),v="paused",Dt?j.show():Z()},U=()=>T?[{label:K("ui.encyclopedia"),onClick:()=>xt(!0)},{label:K("ui.settings"),onClick:()=>{j.hide(),ue.show(g)}},{label:K("ui.new_world"),onClick:()=>(j.hide(),Fe.show(s,g.difficulty))},{label:K("ui.worlds"),onClick:()=>(j.hide(),ze.show(c))},{label:K("ui.achievements"),onClick:()=>(j.hide(),St.show())}]:[{label:K("ui.encyclopedia"),onClick:()=>xt(!0)},{label:K("ui.settings"),onClick:()=>{j.hide(),ue.show(g)}},{label:K("ui.achievements"),onClick:()=>(j.hide(),St.show())},{label:K("ui.save_quit"),onClick:()=>{ae.now().catch(()=>w.toast(K("game.toast_save_failed"))),ot()}}],Vt=()=>(j.setTitleMode(T),j.setButtons(U()),j.setInfo(ie()),w.root.classList.toggle("hidden",T),f.showHand=!T),ot=()=>{T=!0,k=f.player.state.yaw,Vt(),j.show()},S=()=>{T&&(T=!1,f.player.state.yaw=k,Vt())};k=f.player.state.yaw,Vt(),j.setButtons(U()),d&&w.toast(K("game.toast_load_failed")),y.setCloseHandler(()=>je()),y.setCraftHandler(()=>(E.play("craft","wood"),Ge("craft"))),w.enableHotbarTaps(I=>no(A,I,D)),D.onToggleDebug=()=>w.toggleDebug(),D.onToggleInventory=()=>{y.isOpen?je():v==="playing"&&we(2,K("ui.inventory"),f.creative?H1():xe())},D.onPauseChange=I=>{if(Ze.setVisible(_&&!I),!I){y.isOpen&&y.close(),Et.isOpen&&Et.close(),v="playing",j.hide(),w.setPlaying(!0);return}w.setPlaying(!1),!(v==="inventory"||v==="book"||ht.isVisible)&&(v="paused",j.show())};const x=n1(i,A,D,{canFly:f.player.canFly}),z=I=>{I.code!=="Escape"&&I.target instanceof HTMLInputElement||(I.code==="Escape"&&y.isOpen?(I.preventDefault(),je()):I.code==="Escape"&&Et.isOpen?(I.preventDefault(),Tt()):I.code==="KeyJ"&&v==="playing"&&!I.repeat&&(I.preventDefault(),xt(!1)))},V=new k1(If,{tick:()=>{v==="playing"&&f.tick()},render:()=>{const I=performance.now();P.add(I-te),A.locked&&ae.tick((I-te)/1e3),te=I,T&&j.isVisible&&f.player.look(Math.min(.05,(I-R)/1e3)*.08,0),R=I,Zw(A,D,I,g.gamepad,f.player.canFly,H),It(I,Math.min(.1,(I-(li.ach??I))/1e3)),li.ach=I;const q=jw(A);f.update({move:Qw(A),dyaw:q.dyaw,dpitch:q.dpitch,attack:A.attack,uses:t1(A),hotbarSlot:A.hotbarSlot,active:A.locked&&v==="playing"}),f.render(),w.setHotbar(f.inventory.slots,f.inventory.selectedIndex),w.setMiningProgress(f.mining.progress),w.setVitals(f.creative?null:{health:f.stats.health,maxHealth:Wi,hunger:f.stats.hunger,maxHunger:Xi,air:f.stats.air,maxAir:Yi,showAir:f.stats.air<Yi,armor:f.stats.armorPoints}),y.isOpen&&y.refresh();const oe=performance.now();if(w.debugVisible&&oe-J>=VE){J=oe;const Se=f.player.state,ce=Se.position,fe=Math.floor(ce.x),De=Math.floor(ce.y),ke=Math.floor(ce.z),Be=f.streamStats,N=Se.flying?"fly":Se.inWater?"swim":Se.onGround?"ground":"air",pe=f.target?`${f.target.x} ${f.target.y} ${f.target.z} ${pt(n.getBlock(f.target.x,f.target.y,f.target.z)).name}`:"none";w.setDebug([`FPS ${V.fps.toFixed(0)}  ${f.mode}`,`XYZ ${ce.x.toFixed(2)} ${ce.y.toFixed(2)} ${ce.z.toFixed(2)}  ${N}`,`Biome ${Xa[n.getBiome(fe,ke)]?.name??"unknown"}`,`Light sky ${n.getSkyLight(fe,De,ke)} block ${n.getBlockLight(fe,De,ke)}`,`Time ${YE(n.dayFraction)}  day ${(n.dayFactor*100).toFixed(0)}%`,`Chunks ${Be.loaded} loaded  ${Be.pending} pending`,`Creatures ${f.entities.entities.length}  night ${n.isNight?"yes":"no"}`,`Facing yaw ${(Se.yaw*180/Math.PI).toFixed(0)} pitch ${(Se.pitch*180/Math.PI).toFixed(0)}  target ${pe}`,...O1(P,{calls:f.renderer.info.render.calls,triangles:f.renderer.info.render.triangles,geometries:f.renderer.info.memory.geometries,textures:f.renderer.info.memory.textures},Be,f.entities.entities.length,f.particles.particles.length),`Sound ${E.muted?"off":"on"}  quality ${f.quality}`])}}}),Q=()=>{f.resize(Math.max(1,window.innerWidth),Math.max(1,window.innerHeight)),Pl(w.root,g.hudScale)},he=()=>{document.visibilityState==="hidden"&&ae.now()},me=()=>{ae.now(),V.stop(),x(),Ze.detach(),f.dispose()};window.addEventListener("resize",Q),window.addEventListener("keydown",z),document.addEventListener("pointerlockerror",G),window.addEventListener("pagehide",me,{once:!0}),document.addEventListener("visibilitychange",he),Q(),V.start(),window.parent!==window&&window.parent.postMessage({source:"kingcraft",type:"ready"},"*")}function Vd(){$E().catch(i=>{console.error("Block World failed to start:",i),window.parent!==window&&window.parent.postMessage({source:"kingcraft",type:"error"},"*")})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Vd,{once:!0}):Vd();
