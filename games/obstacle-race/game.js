var Yx=Object.defineProperty;var Kx=(rs,_i,Ks)=>_i in rs?Yx(rs,_i,{enumerable:!0,configurable:!0,writable:!0,value:Ks}):rs[_i]=Ks;var Le=(rs,_i,Ks)=>Kx(rs,typeof _i!="symbol"?_i+"":_i,Ks);(function(){"use strict";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zl="attached",Ou="detached",St="srgb",sn="srgb-linear",Fr="linear",vt="srgb",Hl="300 es";class Di{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gl=1234567;const Qs=Math.PI/180,as=180/Math.PI;function wn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function Ja(i,e){return(i%e+e)%e}function ku(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zu(i,e,t){return i!==e?(t-i)/(e-i):0}function Js(i,e,t){return(1-t)*i+t*e}function Hu(i,e,t,n){return Js(i,e,1-Math.exp(-t*n))}function Gu(i,e=1){return e-Math.abs(Ja(i,e*2)-e)}function Vu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qu(i,e){return i+Math.random()*(e-i)}function ju(i){return i*(.5-Math.random())}function Zu(i){i!==void 0&&(Gl=i);let e=Gl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $u(i){return i*Qs}function Yu(i){return i*as}function Ku(i){return(i&i-1)===0&&i!==0}function Qu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ju(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function eh(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*h,l*u,o*c);break;case"YZY":i.set(l*u,o*d,l*h,o*c);break;case"ZXZ":i.set(l*h,l*u,o*d,o*c);break;case"XZX":i.set(o*d,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*d,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function An(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const lt={DEG2RAD:Qs,RAD2DEG:as,generateUUID:wn,clamp:Je,euclideanModulo:Ja,mapLinear:ku,inverseLerp:zu,lerp:Js,damp:Hu,pingpong:Gu,smoothstep:Vu,smootherstep:Wu,randInt:Xu,randFloat:qu,randFloatSpread:ju,seededRandom:Zu,degToRad:$u,radToDeg:Yu,isPowerOfTwo:Ku,ceilPowerOfTwo:Qu,floorPowerOfTwo:Ju,setQuaternionFromProperEuler:eh,normalize:yt,denormalize:An};class Ne{constructor(e=0,t=0){Ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,t,n,s,r,a,o,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],m=n[8],_=s[0],g=s[3],p=s[6],x=s[1],y=s[4],v=s[7],w=s[2],A=s[5],R=s[8];return r[0]=a*_+o*x+l*w,r[3]=a*g+o*y+l*A,r[6]=a*p+o*v+l*R,r[1]=c*_+d*x+h*w,r[4]=c*g+d*y+h*A,r[7]=c*p+d*v+h*R,r[2]=u*_+f*x+m*w,r[5]=u*g+f*y+m*A,r[8]=u*p+f*v+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,u=o*l-d*r,f=c*r-a*l,m=t*h+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=h*_,e[1]=(s*c-d*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(eo.makeScale(e,t)),this}rotate(e){return this.premultiply(eo.makeRotation(-e)),this}translate(e,t){return this.premultiply(eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new Ze;function Vl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function th(){const i=er("canvas");return i.style.display="block",i}const Wl={};function os(i){i in Wl||(Wl[i]=!0,console.warn(i))}function nh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ih(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sh(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Xl=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rh(){const i={enabled:!0,workingColorSpace:sn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?Fr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sn]:{primaries:e,whitePoint:n,transfer:Fr,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),i}const rt=rh();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let cs;class ah{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cs===void 0&&(cs=er("canvas")),cs.width=e.width,cs.height=e.height;const n=cs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=er("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Qn(t[n]/255)*255):t[n]=Qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let oh=0;class jl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oh++}),this.uuid=wn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(to(s[a].image)):r.push(to(s[a]))}else r=to(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function to(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ah.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lh=0;class Vt extends Di{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=Vt.DEFAULT_ANISOTROPY,d=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=wn(),this.name="",this.source=new jl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null,Vt.DEFAULT_MAPPING=300,Vt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,n=0,s=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,v=(f+1)/2,w=(p+1)/2,A=(d+u)/4,R=(h+_)/4,L=(m+g)/4;return y>v&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=A/s,r=L/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=R/r,s=L/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-_)/x,this.z=(u-d)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ch extends Di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new jl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends ch{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Zl extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dh extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3];const u=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(h!==_||l!==u||c!==f||d!==m){let g=1-o;const p=l*u+c*f+d*m+h*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const w=Math.sqrt(y),A=Math.atan2(w,p*x);g=Math.sin(g*A)/w,o=Math.sin(o*A)/w}const v=o*x;if(l=l*g+u*v,c=c*g+f*v,d=d*g+m*v,h=h*g+_*v,g===1-o){const w=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=w,c*=w,d*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+d*h+l*f-c*u,e[t+1]=l*m+d*u+c*h-o*f,e[t+2]=c*m+d*f+o*u-l*h,e[t+3]=d*m-o*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),h=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h+u*f*m;break;case"YZX":this._x=u*d*h+c*f*m,this._y=c*f*h+u*d*m,this._z=c*d*m-u*f*h,this._w=c*d*h-u*f*m;break;case"XZY":this._x=u*d*h-c*f*m,this._y=c*f*h-u*d*m,this._z=c*d*m+u*f*h,this._w=c*d*h+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-t)*d)/c,u=Math.sin(t*d)/c;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($l.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*d,this.y=n+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return no.copy(this).projectOnVector(e),this.sub(no)}reflect(e){return this.sub(no.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const no=new P,$l=new Yt;class Jn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(e.matrixWorld),this.union(Br)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),Or.subVectors(this.max,tr),ds.subVectors(e.a,tr),us.subVectors(e.b,tr),hs.subVectors(e.c,tr),xi.subVectors(us,ds),vi.subVectors(hs,us),Ni.subVectors(ds,hs);let t=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-Ni.z,Ni.y,xi.z,0,-xi.x,vi.z,0,-vi.x,Ni.z,0,-Ni.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-Ni.y,Ni.x,0];return!io(t,ds,us,hs,Or)||(t=[1,0,0,0,1,0,0,0,1],!io(t,ds,us,hs,Or))?!1:(kr.crossVectors(xi,vi),t=[kr.x,kr.y,kr.z],io(t,ds,us,hs,Or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ei=[new P,new P,new P,new P,new P,new P,new P,new P],Cn=new P,Br=new Jn,ds=new P,us=new P,hs=new P,xi=new P,vi=new P,Ni=new P,tr=new P,Or=new P,kr=new P,Ui=new P;function io(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);const o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=e.dot(Ui),c=t.dot(Ui),d=n.dot(Ui);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const uh=new Jn,nr=new P,so=new P;class Fn{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):uh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);const t=nr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(nr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(so)),this.expandByPoint(nr.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ti=new P,ro=new P,zr=new P,yi=new P,ao=new P,Hr=new P,oo=new P;class Gr{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ro.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(ro);const r=e.distanceTo(t)*.5,a=-this.direction.dot(zr),o=yi.dot(this.direction),l=-yi.dot(zr),c=yi.lengthSq(),d=Math.abs(1-a*a);let h,u,f,m;if(d>0)if(h=a*l-o,u=a*o-l,m=r*d,h>=0)if(u>=-m)if(u<=m){const _=1/d;h*=_,u*=_,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=m?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ro).addScaledVector(zr,u),f}intersectSphere(e,t){ti.subVectors(e.center,this.origin);const n=ti.dot(this.direction),s=ti.dot(ti)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,s,r){ao.subVectors(t,e),Hr.subVectors(n,e),oo.crossVectors(ao,Hr);let a=this.direction.dot(oo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,e);const l=o*this.direction.dot(Hr.crossVectors(yi,Hr));if(l<0)return null;const c=o*this.direction.dot(ao.cross(yi));if(c<0||l+c>a)return null;const d=-o*yi.dot(oo);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Be{constructor(e,t,n,s,r,a,o,l,c,d,h,u,f,m,_,g){Be.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,h,u,f,m,_,g)}set(e,t,n,s,r,a,o,l,c,d,h,u,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Be().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/fs.setFromMatrixColumn(e,0).length(),r=1/fs.setFromMatrixColumn(e,1).length(),a=1/fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=a*d,f=a*h,m=o*d,_=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*d,f=l*h,m=c*d,_=c*h;t[0]=u+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-m,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*d,f=l*h,m=c*d,_=c*h;t[0]=u-_*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*d,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*d,f=a*h,m=o*d,_=o*h;t[0]=l*d,t[4]=m*c-f,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*d,t[4]=_-u*h,t[8]=m*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*h+m,t[10]=u-_*h}else if(e.order==="XZY"){const u=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+_,t[5]=a*d,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*d,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hh,e,fh)}lookAt(e,t,n){const s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Mi.crossVectors(n,mn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Mi.crossVectors(n,mn)),Mi.normalize(),Vr.crossVectors(mn,Mi),s[0]=Mi.x,s[4]=Vr.x,s[8]=mn.x,s[1]=Mi.y,s[5]=Vr.y,s[9]=mn.y,s[2]=Mi.z,s[6]=Vr.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],y=n[7],v=n[11],w=n[15],A=s[0],R=s[4],L=s[8],T=s[12],b=s[1],I=s[5],O=s[9],D=s[13],Z=s[2],Y=s[6],H=s[10],te=s[14],q=s[3],k=s[7],z=s[11],X=s[15];return r[0]=a*A+o*b+l*Z+c*q,r[4]=a*R+o*I+l*Y+c*k,r[8]=a*L+o*O+l*H+c*z,r[12]=a*T+o*D+l*te+c*X,r[1]=d*A+h*b+u*Z+f*q,r[5]=d*R+h*I+u*Y+f*k,r[9]=d*L+h*O+u*H+f*z,r[13]=d*T+h*D+u*te+f*X,r[2]=m*A+_*b+g*Z+p*q,r[6]=m*R+_*I+g*Y+p*k,r[10]=m*L+_*O+g*H+p*z,r[14]=m*T+_*D+g*te+p*X,r[3]=x*A+y*b+v*Z+w*q,r[7]=x*R+y*I+v*Y+w*k,r[11]=x*L+y*O+v*H+w*z,r[15]=x*T+y*D+v*te+w*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*l*h-s*c*h-r*o*u+n*c*u+s*o*f-n*l*f)+_*(+t*l*f-t*c*u+r*a*u-s*a*f+s*c*d-r*l*d)+g*(+t*c*h-t*o*f-r*a*h+n*a*f+r*o*d-n*c*d)+p*(-s*o*d-t*l*h+t*o*u+s*a*h-n*a*u+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],x=h*g*c-_*u*c+_*l*f-o*g*f-h*l*p+o*u*p,y=m*u*c-d*g*c-m*l*f+a*g*f+d*l*p-a*u*p,v=d*_*c-m*h*c+m*o*f-a*_*f-d*o*p+a*h*p,w=m*h*l-d*_*l-m*o*u+a*_*u+d*o*g-a*h*g,A=t*x+n*y+s*v+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=x*R,e[1]=(_*u*r-h*g*r-_*s*f+n*g*f+h*s*p-n*u*p)*R,e[2]=(o*g*r-_*l*r+_*s*c-n*g*c-o*s*p+n*l*p)*R,e[3]=(h*l*r-o*u*r-h*s*c+n*u*c+o*s*f-n*l*f)*R,e[4]=y*R,e[5]=(d*g*r-m*u*r+m*s*f-t*g*f-d*s*p+t*u*p)*R,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*p-t*l*p)*R,e[7]=(a*u*r-d*l*r+d*s*c-t*u*c-a*s*f+t*l*f)*R,e[8]=v*R,e[9]=(m*h*r-d*_*r-m*n*f+t*_*f+d*n*p-t*h*p)*R,e[10]=(a*_*r-m*o*r+m*n*c-t*_*c-a*n*p+t*o*p)*R,e[11]=(d*o*r-a*h*r-d*n*c+t*h*c+a*n*f-t*o*f)*R,e[12]=w*R,e[13]=(d*_*s-m*h*s+m*n*u-t*_*u-d*n*g+t*h*g)*R,e[14]=(m*o*s-a*_*s-m*n*l+t*_*l+a*n*g-t*o*g)*R,e[15]=(a*h*s-d*o*s+d*n*l-t*h*l-a*n*u+t*o*u)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,h=o+o,u=r*c,f=r*d,m=r*h,_=a*d,g=a*h,p=o*h,x=l*c,y=l*d,v=l*h,w=n.x,A=n.y,R=n.z;return s[0]=(1-(_+p))*w,s[1]=(f+v)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(f-v)*A,s[5]=(1-(u+p))*A,s[6]=(g+x)*A,s[7]=0,s[8]=(m+y)*R,s[9]=(g-x)*R,s[10]=(1-(u+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=fs.set(s[0],s[1],s[2]).length();const a=fs.set(s[4],s[5],s[6]).length(),o=fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],In.copy(this);const c=1/r,d=1/a,h=1/o;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=d,In.elements[5]*=d,In.elements[6]*=d,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,t.setFromRotationMatrix(In),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=2e3){const l=this.elements,c=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),u=(n+s)/(n-s);let f,m;if(o===2e3)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===2001)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=2e3){const l=this.elements,c=1/(t-e),d=1/(n-s),h=1/(a-r),u=(t+e)*c,f=(n+s)*d;let m,_;if(o===2e3)m=(a+r)*h,_=-2*h;else if(o===2001)m=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const fs=new P,In=new Be,hh=new P(0,0,0),fh=new P(1,1,1),Mi=new P,Vr=new P,mn=new P,Yl=new Be,Kl=new Yt;class Bn{constructor(e=0,t=0,n=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kl.setFromEuler(this),this.setFromQuaternion(Kl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Ql{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ph=0;const Jl=new P,ps=new Yt,ni=new Be,Wr=new P,ir=new P,mh=new P,gh=new Yt,ec=new P(1,0,0),tc=new P(0,1,0),nc=new P(0,0,1),ic={type:"added"},_h={type:"removed"},ms={type:"childadded",child:null},lo={type:"childremoved",child:null};class Et extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new P,t=new Bn,n=new Yt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ze}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(ec,e)}rotateY(e){return this.rotateOnAxis(tc,e)}rotateZ(e){return this.rotateOnAxis(nc,e)}translateOnAxis(e,t){return Jl.copy(e).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ec,e)}translateY(e){return this.translateOnAxis(tc,e)}translateZ(e){return this.translateOnAxis(nc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ir,Wr,this.up):ni.lookAt(Wr,ir,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ni),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ic),ms.child=e,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_h),lo.child=e,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ic),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,mh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Et.DEFAULT_UP=new P(0,1,0),Et.DEFAULT_MATRIX_AUTO_UPDATE=!0,Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new P,ii=new P,co=new P,si=new P,gs=new P,_s=new P,sc=new P,uo=new P,ho=new P,fo=new P,po=new ft,mo=new ft,go=new ft;class xn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),ii.subVectors(n,t),co.subVectors(e,t);const a=Pn.dot(Pn),o=Pn.dot(ii),l=Pn.dot(co),c=ii.dot(ii),d=ii.dot(co),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(c*l-o*d)*u,m=(a*d-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(e,t),mo.fromBufferAttribute(e,n),go.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(po,r.x),a.addScaledVector(mo,r.y),a.addScaledVector(go,r.z),a}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),ii.subVectors(e,t),Pn.cross(ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Pn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;gs.subVectors(s,n),_s.subVectors(r,n),uo.subVectors(e,n);const l=gs.dot(uo),c=_s.dot(uo);if(l<=0&&c<=0)return t.copy(n);ho.subVectors(e,s);const d=gs.dot(ho),h=_s.dot(ho);if(d>=0&&h<=d)return t.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(n).addScaledVector(gs,a);fo.subVectors(e,r);const f=gs.dot(fo),m=_s.dot(fo);if(m>=0&&f<=m)return t.copy(r);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(_s,o);const g=d*m-f*h;if(g<=0&&h-d>=0&&f-m>=0)return sc.subVectors(r,s),o=(h-d)/(h-d+(f-m)),t.copy(s).addScaledVector(sc,o);const p=1/(g+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(gs,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function _o(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Ja(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=_o(a,r,e+1/3),this.g=_o(a,r,e),this.b=_o(a,r,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const n=rc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qn(e.r),this.g=Qn(e.g),this.b=Qn(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return rt.fromWorkingColorSpace(en.copy(this),e),Math.round(Je(en.r*255,0,255))*65536+Math.round(Je(en.g*255,0,255))*256+Math.round(Je(en.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(en.copy(this),t);const n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=St){rt.fromWorkingColorSpace(en.copy(this),e);const t=en.r,n=en.g,s=en.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(Xr);const n=Js(Si.h,Xr.h,t),s=Js(Si.s,Xr.s,t),r=Js(Si.l,Xr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Me;Me.NAMES=rc;let xh=0;class Ln extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xh++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ri extends Ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ot=new P,qr=new Ne;class Wt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class ac extends Wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class oc extends Wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class un extends Wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let vh=0;const vn=new Be,xo=new Et,xs=new P,gn=new Jn,sr=new Jn,jt=new P;class hn extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vh++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vl(e)?oc:ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new un(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(gn.min,sr.min),gn.expandByPoint(jt),jt.addVectors(gn.max,sr.max),gn.expandByPoint(jt)):(gn.expandByPoint(sr.min),gn.expandByPoint(sr.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)jt.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(e,c),jt.add(xs)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Wt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new P,l[L]=new P;const c=new P,d=new P,h=new P,u=new Ne,f=new Ne,m=new Ne,_=new P,g=new P;function p(L,T,b){c.fromBufferAttribute(n,L),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,b),u.fromBufferAttribute(r,L),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,b),d.sub(c),h.sub(c),f.sub(u),m.sub(u);const I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(I),g.copy(h).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(I),o[L].add(_),o[T].add(_),o[b].add(_),l[L].add(g),l[T].add(g),l[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let L=0,T=x.length;L<T;++L){const b=x[L],I=b.start,O=b.count;for(let D=I,Z=I+O;D<Z;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const y=new P,v=new P,w=new P,A=new P;function R(L){w.fromBufferAttribute(s,L),A.copy(w);const T=o[L];y.copy(T),y.sub(w.multiplyScalar(w.dot(T))).normalize(),v.crossVectors(A,T);const I=v.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,I)}for(let L=0,T=x.length;L<T;++L){const b=x[L],I=b.start,O=b.count;for(let D=I,Z=I+O;D<Z;D+=3)R(e.getX(D+0)),R(e.getX(D+1)),R(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,d=new P,h=new P;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*d;for(let p=0;p<d;p++)u[m++]=c[f++]}return new Wt(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new hn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lc=new Be,Fi=new Gr,jr=new Fn,cc=new P,Zr=new P,$r=new P,Yr=new P,vo=new P,Kr=new P,dc=new P,Qr=new P;class Lt extends Et{constructor(e=new hn,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],h=r[l];d!==0&&(vo.fromBufferAttribute(h,e),a?Kr.addScaledVector(vo,d):Kr.addScaledVector(vo.sub(t),d))}t.add(Kr)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Fi.copy(e.ray).recast(e.near),!(jr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(jr,cc)===null||Fi.origin.distanceToSquared(cc)>(e.far-e.near)**2))&&(lc.copy(r).invert(),Fi.copy(e.ray).applyMatrix4(lc),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Fi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,w=y;v<w;v+=3){const A=o.getX(v),R=o.getX(v+1),L=o.getX(v+2);s=Jr(this,p,e,n,c,d,h,A,R,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);s=Jr(this,a,e,n,c,d,h,x,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=u.length;m<_;m++){const g=u[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,w=y;v<w;v+=3){const A=v,R=v+1,L=v+2;s=Jr(this,p,e,n,c,d,h,A,R,L),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=g,y=g+1,v=g+2;s=Jr(this,a,e,n,c,d,h,x,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function yh(i,e,t,n,s,r,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===0,o),l===null)return null;Qr.copy(o),Qr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Qr);return c<t.near||c>t.far?null:{distance:c,point:Qr.clone(),object:i}}function Jr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Zr),i.getVertexPosition(l,$r),i.getVertexPosition(c,Yr);const d=yh(i,e,t,n,Zr,$r,Yr,dc);if(d){const h=new P;xn.getBarycoord(dc,Zr,$r,Yr,h),s&&(d.uv=xn.getInterpolatedAttribute(s,o,l,c,h,new Ne)),r&&(d.uv1=xn.getInterpolatedAttribute(r,o,l,c,h,new Ne)),a&&(d.normal=xn.getInterpolatedAttribute(a,o,l,c,h,new P),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new P,materialIndex:0};xn.getNormal(Zr,$r,Yr,u.normal),d.face=u,d.barycoord=h}return d}class Bi extends hn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],h=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new un(c,3)),this.setAttribute("normal",new un(d,3)),this.setAttribute("uv",new un(h,2));function m(_,g,p,x,y,v,w,A,R,L,T){const b=v/R,I=w/L,O=v/2,D=w/2,Z=A/2,Y=R+1,H=L+1;let te=0,q=0;const k=new P;for(let z=0;z<H;z++){const X=z*I-D;for(let Q=0;Q<Y;Q++){const re=Q*b-O;k[_]=re*x,k[g]=X*y,k[p]=Z,c.push(k.x,k.y,k.z),k[_]=0,k[g]=0,k[p]=A>0?1:-1,d.push(k.x,k.y,k.z),h.push(Q/R),h.push(1-z/L),te+=1}}for(let z=0;z<L;z++)for(let X=0;X<R;X++){const Q=u+X+Y*z,re=u+X+Y*(z+1),N=u+(X+1)+Y*(z+1),V=u+(X+1)+Y*z;l.push(Q,re,V),l.push(re,N,V),q+=6}o.addGroup(f,q,T),f+=q,u+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){const e={};for(let t=0;t<i.length;t++){const n=vs(i[t]);for(const s in n)e[s]=n[s]}return e}function Mh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}const rr={clone:vs,merge:rn};var Sh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sh,this.fragmentShader=bh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=Mh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class hc extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=2e3}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new P,fc=new Ne,pc=new Ne;class on extends hc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,fc,pc),t.subVectors(pc,fc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ys=-90,Ms=1;class Th extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new on(ys,Ms,e,t);s.layers=this.layers,this.add(s);const r=new on(ys,Ms,e,t);r.layers=this.layers,this.add(r);const a=new on(ys,Ms,e,t);a.layers=this.layers,this.add(a);const o=new on(ys,Ms,e,t);o.layers=this.layers,this.add(o);const l=new on(ys,Ms,e,t);l.layers=this.layers,this.add(l);const c=new on(ys,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class mc extends Vt{constructor(e,t,n,s,r,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:301,super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Eh extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new mc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bi(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const a=new Lt(s,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class ea{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Me(e),this.near=t,this.far=n}clone(){return new ea(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class wh extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class gc{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new P;class ar{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=An(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=An(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=An(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=An(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=An(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ar(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _c extends Ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ss;const or=new P,bs=new P,Ts=new P,Es=new Ne,lr=new Ne,xc=new Be,ta=new P,cr=new P,na=new P,vc=new Ne,yo=new Ne,yc=new Ne;class Ah extends Et{constructor(e=new _c){if(super(),this.isSprite=!0,this.type="Sprite",Ss===void 0){Ss=new hn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gc(t,5);Ss.setIndex([0,1,2,0,2,3]),Ss.setAttribute("position",new ar(n,3,0,!1)),Ss.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=Ss,this.material=e,this.center=new Ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),xc.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Ts.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ia(ta.set(-.5,-.5,0),Ts,a,bs,s,r),ia(cr.set(.5,-.5,0),Ts,a,bs,s,r),ia(na.set(.5,.5,0),Ts,a,bs,s,r),vc.set(0,0),yo.set(1,0),yc.set(1,1);let o=e.ray.intersectTriangle(ta,cr,na,!1,or);if(o===null&&(ia(cr.set(-.5,.5,0),Ts,a,bs,s,r),yo.set(0,1),o=e.ray.intersectTriangle(ta,na,cr,!1,or),o===null))return;const l=e.ray.origin.distanceTo(or);l<e.near||l>e.far||t.push({distance:l,point:or.clone(),uv:xn.getInterpolation(or,ta,cr,na,vc,yo,yc,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ia(i,e,t,n,s,r){Es.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(lr.x=r*Es.x-s*Es.y,lr.y=s*Es.x+r*Es.y):lr.copy(Es),i.copy(e),i.x+=lr.x,i.y+=lr.y,i.applyMatrix4(xc)}const Mc=new P,Sc=new ft,bc=new ft,Rh=new P,Tc=new Be,sa=new P,Mo=new Fn,Ec=new Be,So=new Gr;class Ch extends Lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zl,this.bindMatrix=new Be,this.bindMatrixInverse=new Be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingBox.expandByPoint(sa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sa),this.boundingSphere.expandByPoint(sa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(s),e.ray.intersectsSphere(Mo)!==!1&&(Ec.copy(s).invert(),So.copy(e.ray).applyMatrix4(Ec),!(this.boundingBox!==null&&So.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,So)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ou?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Sc.fromBufferAttribute(s.attributes.skinIndex,e),bc.fromBufferAttribute(s.attributes.skinWeight,e),Mc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=bc.getComponent(r);if(a!==0){const o=Sc.getComponent(r);Tc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Rh.copy(Mc).applyMatrix4(Tc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class wc extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ac extends Vt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=1003,d=1003,h,u){super(null,a,o,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rc=new Be,Ih=new Be;class bo{constructor(e=[],t=[]){this.uuid=wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Be;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Ih;Rc.multiplyMatrices(o,t[r]),Rc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new bo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ac(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new wc),this.bones.push(a),this.boneInverses.push(new Be().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class To extends Wt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ws=new Be,Cc=new Be,ra=[],Ic=new Jn,Ph=new Be,dr=new Lt,ur=new Fn;class Eo extends Lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new To(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ph)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),Ic.copy(e.boundingBox).applyMatrix4(ws),this.boundingBox.union(Ic)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ws),ur.copy(e.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(ur)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ur.copy(this.boundingSphere),ur.applyMatrix4(n),e.ray.intersectsSphere(ur)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Cc.multiplyMatrices(n,ws),dr.matrixWorld=Cc,dr.raycast(e,ra);for(let a=0,o=ra.length;a<o;a++){const l=ra[a];l.instanceId=r,l.object=this,t.push(l)}ra.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new To(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ac(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const wo=new P,Lh=new P,Dh=new Ze;class Oi{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=wo.subVectors(n,t).cross(Lh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(wo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Dh.getNormalMatrix(e),s=this.coplanarPoint(wo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ki=new Fn,aa=new P;class Ao{constructor(e=new Oi,t=new Oi,n=new Oi,s=new Oi,r=new Oi,a=new Oi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],d=s[5],h=s[6],u=s[7],f=s[8],m=s[9],_=s[10],g=s[11],p=s[12],x=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-r,u-c,g-f,v-p).normalize(),n[1].setComponents(l+r,u+c,g+f,v+p).normalize(),n[2].setComponents(l+a,u+d,g+m,v+x).normalize(),n[3].setComponents(l-a,u-d,g-m,v-x).normalize(),n[4].setComponents(l-o,u-h,g-_,v-y).normalize(),t===2e3)n[5].setComponents(l+o,u+h,g+_,v+y).normalize();else if(t===2001)n[5].setComponents(o,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(e){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(aa.x=s.normal.x>0?e.max.x:e.min.x,aa.y=s.normal.y>0?e.max.y:e.min.y,aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Pc extends Ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const oa=new P,la=new P,Lc=new Be,hr=new Gr,ca=new Fn,Ro=new P,Dc=new P;class Co extends Et{constructor(e=new hn,t=new Pc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)oa.fromBufferAttribute(t,s-1),la.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=oa.distanceTo(la);e.setAttribute("lineDistance",new un(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;Lc.copy(s).invert(),hr.copy(e.ray).applyMatrix4(Lc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=d.getX(_),x=d.getX(_+1),y=da(this,e,hr,l,p,x);y&&t.push(y)}if(this.isLineLoop){const _=d.getX(m-1),g=d.getX(f),p=da(this,e,hr,l,_,g);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=c){const p=da(this,e,hr,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){const _=da(this,e,hr,l,m-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function da(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(oa.fromBufferAttribute(a,s),la.fromBufferAttribute(a,r),t.distanceSqToSegment(oa,la,Ro,Dc)>n)return;Ro.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ro);if(!(l<e.near||l>e.far))return{distance:l,point:Dc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Nc=new P,Uc=new P;class Nh extends Co{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Nc.fromBufferAttribute(t,s),Uc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nc.distanceTo(Uc);e.setAttribute("lineDistance",new un(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Uh extends Co{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Fc extends Ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Bc=new Be,Io=new Gr,ua=new Fn,ha=new P;class Fh extends Et{constructor(e=new hn,t=new Fc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,e.ray.intersectsSphere(ua)===!1)return;Bc.copy(s).invert(),Io.copy(e.ray).applyMatrix4(Bc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,_=f;m<_;m++){const g=c.getX(m);ha.fromBufferAttribute(h,g),Oc(ha,g,l,s,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=u,_=f;m<_;m++)ha.fromBufferAttribute(h,m),Oc(ha,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Oc(i,e,t,n,s,r,a){const o=Io.distanceSqToPoint(i);if(o<t){const l=new P;Io.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class kt extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}class zi extends Vt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kc extends Vt{constructor(e,t,n,s,r,a,o,l,c,d=1026){if(d!==1026&&d!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===1026&&(n=1014),n===void 0&&d===1027&&(n=1020),super(null,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Po extends hn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new P,d=new Ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new un(a,3)),this.setAttribute("normal",new un(o,3)),this.setAttribute("uv",new un(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Po(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Hi extends hn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=e/o,u=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<d;p++){const x=p*u-a;for(let y=0;y<c;y++){const v=y*h-r;m.push(v,-x,0),_.push(0,0,1),g.push(y/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const y=x+c*p,v=x+c*(p+1),w=x+1+c*(p+1),A=x+1+c*p;f.push(y,v,A),f.push(v,w,A)}this.setIndex(f),this.setAttribute("position",new un(m,3)),this.setAttribute("normal",new un(_,3)),this.setAttribute("uv",new un(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bh extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fn extends Ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class On extends fn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Oh extends Ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kh extends Ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function fa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function zh(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hh(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function zc(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Hc(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class fr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Gh extends fr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,l=2*n-t;break;case 2402:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,x=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,y=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let w=0;w!==o;++w)r[w]=p*a[d+w]+x*a[c+w]+y*a[l+w]+v*a[h+w];return r}}class Gc extends fr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*d;return r}}class Vh extends fr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class kn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&zh(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,u=h-n,f=h+n;for(let m=0;m!==n;++m){const _=t[h+m];if(_!==t[u+m]||_!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}kn.prototype.TimeBufferType=Float32Array,kn.prototype.ValueBufferType=Float32Array,kn.prototype.DefaultInterpolation=2301;class As extends kn{constructor(e,t,n){super(e,t,n)}}As.prototype.ValueTypeName="bool",As.prototype.ValueBufferType=Array,As.prototype.DefaultInterpolation=2300,As.prototype.InterpolantFactoryMethodLinear=void 0,As.prototype.InterpolantFactoryMethodSmooth=void 0;class Vc extends kn{}Vc.prototype.ValueTypeName="color";class Rs extends kn{}Rs.prototype.ValueTypeName="number";class Wh extends fr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let d=c+o;c!==d;c+=4)Yt.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Cs extends kn{InterpolantFactoryMethodLinear(e){return new Wh(this.times,this.values,this.getValueSize(),e)}}Cs.prototype.ValueTypeName="quaternion",Cs.prototype.InterpolantFactoryMethodSmooth=void 0;class Is extends kn{constructor(e,t,n){super(e,t,n)}}Is.prototype.ValueTypeName="string",Is.prototype.ValueBufferType=Array,Is.prototype.DefaultInterpolation=2300,Is.prototype.InterpolantFactoryMethodLinear=void 0,Is.prototype.InterpolantFactoryMethodSmooth=void 0;class Ps extends kn{}Ps.prototype.ValueTypeName="vector";class Lo{constructor(e="",t=-1,n=[],s=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=wn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(qh(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const d=Hh(l);l=zc(l,1,d),c=zc(c,1,d),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Rs(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],d=c.name.match(r);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,m,_){if(f.length!==0){const g=[],p=[];Hc(f,g,p,m),g.length!==0&&_.push(new h(u,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const u=c[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let _=0;_<u[m].morphTargets.length;_++)f[u[m].morphTargets[_]]=-1;for(const _ in f){const g=[],p=[];for(let x=0;x!==u[m].morphTargets.length;++x){const y=u[m];g.push(y.time),p.push(y.morphTarget===_?1:0)}s.push(new Rs(".morphTargetInfluence["+_+"]",g,p))}l=f.length*a}else{const f=".bones["+t[h].name+"]";n(Ps,f+".position",u,"pos",s),n(Cs,f+".quaternion",u,"rot",s),n(Ps,f+".scale",u,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Xh(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Rs;case"vector":case"vector2":case"vector3":case"vector4":return Ps;case"color":return Vc;case"quaternion":return Cs;case"bool":case"boolean":return As;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function qh(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Xh(i.type);if(i.times===void 0){const t=[],n=[];Hc(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ti={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class jh{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],m=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null}}}const Zh=new jh;class Ls{constructor(e){this.manager=e!==void 0?e:Zh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";const ai={};class $h extends Error{constructor(e,t){super(e),this.response=t}}class Wc extends Ls{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ti.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ai[e]!==void 0){ai[e].push({onLoad:t,onProgress:n,onError:s});return}ai[e]=[],ai[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=ai[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){x();function x(){h.read().then(({done:y,value:v})=>{if(y)p.close();else{_+=v.byteLength;const w=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let A=0,R=d.length;A<R;A++){const L=d[A];L.onProgress&&L.onProgress(w)}p.enqueue(v),x()}},y=>{p.error(y)})}}});return new Response(g)}else throw new $h(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{Ti.add(e,c);const d=ai[e];delete ai[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const d=ai[e];if(d===void 0)throw this.manager.itemError(e),c;delete ai[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Yh extends Ls{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ti.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=er("img");function l(){d(),Ti.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){d(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Xc extends Ls{constructor(e){super(e)}load(e,t,n,s){const r=new Vt,a=new Yh(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class pa extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Kh extends pa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Do=new Be,qc=new P,jc=new P;class No{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;qc.setFromMatrixPosition(e.matrixWorld),t.position.copy(qc),jc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jc),t.updateMatrixWorld(),Do.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Qh extends No{constructor(){super(new on(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=as*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Jh extends pa{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Zc=new Be,pr=new P,Uo=new P;class ef extends No{constructor(){super(new on(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),pr.setFromMatrixPosition(e.matrixWorld),n.position.copy(pr),Uo.copy(n.position),Uo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uo),n.updateMatrixWorld(),s.makeTranslation(-pr.x,-pr.y,-pr.z),Zc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc)}}class tf extends pa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ef}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ma extends hc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class nf extends No{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $c extends pa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new nf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class mr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class sf extends Ls{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ti.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ti.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ti.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ti.add(e,l),r.manager.itemStart(e)}}class rf extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class af{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Yc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Yc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Yc(){return performance.now()}class of{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Yt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;Yt.multiplyQuaternionsFlat(e,a,e,t,e,n),Yt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const Fo="\\[\\]\\.:\\/",lf=new RegExp("["+Fo+"]","g"),Bo="[^"+Fo+"]",cf="[^"+Fo.replace("\\.","")+"]",df=/((?:WC+[\/:])*)/.source.replace("WC",Bo),uf=/(WCOD+)?/.source.replace("WCOD",cf),hf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bo),ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bo),pf=new RegExp("^"+df+uf+hf+ff+"$"),mf=["material","materials","bones","map"];class gf{constructor(e,t,n){const s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,n):new mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lf,"")}static parseTrackName(e){const t=pf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);mf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=gf,mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class _f{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:2400,endingEnd:2400};for(let c=0;c!==a;++c){const d=r[c].createInterpolant(null);o[c]=d,d.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case 2501:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(a),c[d].accumulateAdditive(o);break;case 2500:default:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(a),c[d].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===2202;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===2200){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=2401,s.endingEnd=2401):(e?s.endingStart=this.zeroSlopeAtStart?2401:2400:s.endingStart=2402,t?s.endingEnd=this.zeroSlopeAtEnd?2401:2400:s.endingEnd=2402)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const xf=new Float32Array(1);class vf extends Di{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let d=c[l];d===void 0&&(d={},c[l]=d);for(let h=0;h!==r;++h){const u=s[h],f=u.name;let m=d[f];if(m!==void 0)++m.referenceCount,a[h]=m;else{if(m=a[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,f));continue}const _=t&&t._propertyBindings[h].binding.parsedPath;m=new of(mt.create(n,f,_),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,f),a[h]=m}o[h].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],d=e._byClipCacheIndex;c._byClipCacheIndex=d,l[d]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete h[u],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Gc(new Float32Array(2),new Float32Array(2),1,xf),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Lo.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=2500),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const d=new _f(this,a,t,n);return this._bindAction(d,c),this._addInactiveAction(d,o,r),d}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Lo.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const d=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=d,t[d]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function Kc(i,e,t,n){const s=yf(n);switch(t){case 1021:return i*e;case 1024:return i*e;case 1025:return i*e*2;case 1028:return i*e/s.components*s.byteLength;case 1029:return i*e/s.components*s.byteLength;case 1030:return i*e*2/s.components*s.byteLength;case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:return i*e*4/s.components*s.byteLength;case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yf(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mf(i){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){const m=h[u],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,h[u]=_)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ef=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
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
#endif`,Cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Xf=`#define PI 3.141592653589793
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
} // validated`,qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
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
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vp=`PhysicalMaterial material;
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
#endif`,yp=`struct PhysicalMaterial {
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
}`,Mp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ke={alphahash_fragment:Sf,alphahash_pars_fragment:bf,alphamap_fragment:Tf,alphamap_pars_fragment:Ef,alphatest_fragment:wf,alphatest_pars_fragment:Af,aomap_fragment:Rf,aomap_pars_fragment:Cf,batching_pars_vertex:If,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:Df,bsdfs:Nf,iridescence_fragment:Uf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Bf,clipping_planes_pars_fragment:Of,clipping_planes_pars_vertex:kf,clipping_planes_vertex:zf,color_fragment:Hf,color_pars_fragment:Gf,color_pars_vertex:Vf,color_vertex:Wf,common:Xf,cube_uv_reflection_fragment:qf,defaultnormal_vertex:jf,displacementmap_pars_vertex:Zf,displacementmap_vertex:$f,emissivemap_fragment:Yf,emissivemap_pars_fragment:Kf,colorspace_fragment:Qf,colorspace_pars_fragment:Jf,envmap_fragment:ep,envmap_common_pars_fragment:tp,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:sp,fog_vertex:rp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:dp,lights_lambert_fragment:up,lights_lambert_pars_fragment:hp,lights_pars_begin:fp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:_p,lights_phong_pars_fragment:xp,lights_physical_fragment:vp,lights_physical_pars_fragment:yp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:bp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Ap,map_fragment:Rp,map_pars_fragment:Cp,map_particle_fragment:Ip,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Np,morphcolor_vertex:Up,morphnormal_vertex:Fp,morphtarget_pars_vertex:Bp,morphtarget_vertex:Op,normal_fragment_begin:kp,normal_fragment_maps:zp,normal_pars_fragment:Hp,normal_pars_vertex:Gp,normal_vertex:Vp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Zp,opaque_fragment:$p,packing:Yp,premultiplied_alpha_fragment:Kp,project_vertex:Qp,dithering_fragment:Jp,dithering_pars_fragment:em,roughnessmap_fragment:tm,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:im,shadowmap_pars_vertex:sm,shadowmap_vertex:rm,shadowmask_pars_fragment:am,skinbase_vertex:om,skinning_pars_vertex:lm,skinning_vertex:cm,skinnormal_vertex:dm,specularmap_fragment:um,specularmap_pars_fragment:hm,tonemapping_fragment:fm,tonemapping_pars_fragment:pm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:_m,uv_pars_vertex:xm,uv_vertex:vm,worldpos_vertex:ym,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},fe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},zn={basic:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:rn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:rn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:rn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Me(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:rn([fe.points,fe.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:rn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:rn([fe.common,fe.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:rn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:rn([fe.sprite,fe.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:rn([fe.common,fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:rn([fe.lights,fe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};zn.physical={uniforms:rn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const ga={r:0,b:0,g:0},Gi=new Bn,Mm=new Be;function Sm(i,e,t,n,s,r,a){const o=new Me(0);let l=r===!0?0:1,c,d,h=null,u=0,f=null;function m(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function _(y){let v=!1;const w=m(y);w===null?p(o,l):w&&w.isColor&&(p(w,1),v=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,v){const w=m(v);w&&(w.isCubeTexture||w.mapping===306)?(d===void 0&&(d=new Lt(new Bi(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:vs(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Gi.copy(v.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),d.material.uniforms.envMap.value=w,d.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(Gi)),d.material.toneMapped=rt.getTransfer(w.colorSpace)!==vt,(h!==w||u!==w.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=w,u=w.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Lt(new Hi(2,2),new an({name:"BackgroundMaterial",uniforms:vs(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=rt.getTransfer(w.colorSpace)!==vt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||u!==w.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,u=w.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(ga,uc(i)),n.buffers.color.setClear(ga.r,ga.g,ga.b,v,a)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:_,addToRenderList:g,dispose:x}}function bm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(b,I,O,D,Z){let Y=!1;const H=h(D,O,I);r!==H&&(r=H,c(r.object)),Y=f(b,D,O,Z),Y&&m(b,D,O,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(b,I,O,D),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function d(b){return i.deleteVertexArray(b)}function h(b,I,O){const D=O.wireframe===!0;let Z=n[b.id];Z===void 0&&(Z={},n[b.id]=Z);let Y=Z[I.id];Y===void 0&&(Y={},Z[I.id]=Y);let H=Y[D];return H===void 0&&(H=u(l()),Y[D]=H),H}function u(b){const I=[],O=[],D=[];for(let Z=0;Z<t;Z++)I[Z]=0,O[Z]=0,D[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:D,object:b,attributes:{},index:null}}function f(b,I,O,D){const Z=r.attributes,Y=I.attributes;let H=0;const te=O.getAttributes();for(const q in te)if(te[q].location>=0){const z=Z[q];let X=Y[q];if(X===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),z===void 0||z.attribute!==X||X&&z.data!==X.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function m(b,I,O,D){const Z={},Y=I.attributes;let H=0;const te=O.getAttributes();for(const q in te)if(te[q].location>=0){let z=Y[q];z===void 0&&(q==="instanceMatrix"&&b.instanceMatrix&&(z=b.instanceMatrix),q==="instanceColor"&&b.instanceColor&&(z=b.instanceColor));const X={};X.attribute=z,z&&z.data&&(X.data=z.data),Z[q]=X,H++}r.attributes=Z,r.attributesNum=H,r.index=D}function _(){const b=r.newAttributes;for(let I=0,O=b.length;I<O;I++)b[I]=0}function g(b){p(b,0)}function p(b,I){const O=r.newAttributes,D=r.enabledAttributes,Z=r.attributeDivisors;O[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),Z[b]!==I&&(i.vertexAttribDivisor(b,I),Z[b]=I)}function x(){const b=r.newAttributes,I=r.enabledAttributes;for(let O=0,D=I.length;O<D;O++)I[O]!==b[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function y(b,I,O,D,Z,Y,H){H===!0?i.vertexAttribIPointer(b,I,O,Z,Y):i.vertexAttribPointer(b,I,O,D,Z,Y)}function v(b,I,O,D){_();const Z=D.attributes,Y=O.getAttributes(),H=I.defaultAttributeValues;for(const te in Y){const q=Y[te];if(q.location>=0){let k=Z[te];if(k===void 0&&(te==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),te==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),k!==void 0){const z=k.normalized,X=k.itemSize,Q=e.get(k);if(Q===void 0)continue;const re=Q.buffer,N=Q.type,V=Q.bytesPerElement,$=N===i.INT||N===i.UNSIGNED_INT||k.gpuType===1013;if(k.isInterleavedBufferAttribute){const ee=k.data,he=ee.stride,Ce=k.offset;if(ee.isInstancedInterleavedBuffer){for(let Xe=0;Xe<q.locationSize;Xe++)p(q.location+Xe,ee.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Xe=0;Xe<q.locationSize;Xe++)g(q.location+Xe);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Xe=0;Xe<q.locationSize;Xe++)y(q.location+Xe,X/q.locationSize,N,z,he*V,(Ce+X/q.locationSize*Xe)*V,$)}else{if(k.isInstancedBufferAttribute){for(let ee=0;ee<q.locationSize;ee++)p(q.location+ee,k.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ee=0;ee<q.locationSize;ee++)g(q.location+ee);i.bindBuffer(i.ARRAY_BUFFER,re);for(let ee=0;ee<q.locationSize;ee++)y(q.location+ee,X/q.locationSize,N,z,X*V,X/q.locationSize*ee*V,$)}}else if(H!==void 0){const z=H[te];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(q.location,z);break;case 3:i.vertexAttrib3fv(q.location,z);break;case 4:i.vertexAttrib4fv(q.location,z);break;default:i.vertexAttrib1fv(q.location,z)}}}}x()}function w(){L();for(const b in n){const I=n[b];for(const O in I){const D=I[O];for(const Z in D)d(D[Z].object),delete D[Z];delete I[O]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const I=n[b.id];for(const O in I){const D=I[O];for(const Z in D)d(D[Z].object),delete D[Z];delete I[O]}delete n[b.id]}function R(b){for(const I in n){const O=n[I];if(O[b.id]===void 0)continue;const D=O[b.id];for(const Z in D)d(D[Z].object),delete D[Z];delete O[b.id]}}function L(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function Tm(i,e,t){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function a(c,d,h){h!==0&&(i.drawArraysInstanced(n,c,d,h),t.update(d,n,h))}function o(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,h);let f=0;for(let m=0;m<h;m++)f+=d[m];t.update(f,n,1)}function l(c,d,h,u){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],d[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=d[_]*u[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Em(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==1023&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==1009&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==1015&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:w,maxSamples:A}}function wm(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Oi,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!g)r?d(null):c();else{const x=r?0:n,y=x*4;let v=p.clippingState||null;l.value=v,v=d(m,u,y,f);for(let w=0;w!==y;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==_;++y,v+=4)a.copy(h[y]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Am(i){let e=new WeakMap;function t(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Eh(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ds=4,Jc=[.125,.215,.35,.446,.526,.582],Vi=20,Oo=new ma,ed=new Me;let ko=null,zo=0,Ho=0,Go=!1;const Wi=(1+Math.sqrt(5))/2,Ns=1/Wi,td=[new P(-Wi,Ns,0),new P(Wi,Ns,0),new P(-Ns,0,Wi),new P(Ns,0,Wi),new P(0,Wi,-Ns),new P(0,Wi,Ns),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class _a{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ko=this._renderer.getRenderTarget(),zo=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ko,zo,Ho),this._renderer.xr.enabled=Go,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ko=this._renderer.getRenderTarget(),zo=this._renderer.getActiveCubeFace(),Ho=this._renderer.getActiveMipmapLevel(),Go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:sn,depthBuffer:!1},s=nd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rm(r)),this._blurMaterial=Cm(r,e,t)}return s}_compileMaterial(e){const t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,Oo)}_sceneToCubeUV(e,t,n,s){const o=new on(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(ed),d.toneMapping=0,d.autoClear=!1;const f=new ri({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),m=new Lt(new Bi,f);let _=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(ed),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const y=this._cubeSize;xa(s,x*y,p>2?y:0,y,y),d.setRenderTarget(s),_&&d.render(m,o),d.render(e,o)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=h,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===301||e.mapping===302;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=id());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Lt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;xa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Oo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=td[(s-r-1)%td.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Lt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),_=r/m,g=isFinite(r)?1+Math.floor(d*_):Vi;g>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vi}`);const p=[];let x=0;for(let R=0;R<Vi;++R){const L=R/_,T=Math.exp(-L*L/2);p.push(T),R===0?x+=T:R<g&&(x+=2*T)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-n;const v=this._sizeLods[s],w=3*v*(s>y-Ds?s-y+Ds:0),A=4*(this._cubeSize-v);xa(t,w,A,3*v,2*v),l.setRenderTarget(t),l.render(h,Oo)}}function Rm(i){const e=[],t=[],n=[];let s=i;const r=i-Ds+1+Jc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ds?l=Jc[a-i+Ds-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),d=-c,h=1+c,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,L=A>2?0:-1,T=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];x.set(T,_*m*A),y.set(u,g*m*A);const b=[A,A,A,A,A,A];v.set(b,p*m*A)}const w=new hn;w.setAttribute("position",new Wt(x,_)),w.setAttribute("uv",new Wt(y,g)),w.setAttribute("faceIndex",new Wt(v,p)),e.push(w),s>Ds&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function nd(i,e,t){const n=new Rn(i,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Cm(i,e,t){const n=new Float32Array(Vi),s=new P(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function id(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function sd(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Vo(){return`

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
	`}function Im(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===303||l===304,d=l===301||l===302;if(c||d){let h=e.get(o);const u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new _a(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new _a(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Pm(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&os("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lm(i,e,t,n){const s={},r=new WeakMap;function a(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const f in u)e.update(u[f],i.ARRAY_BUFFER)}function c(h){const u=[],f=h.index,m=h.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let y=0,v=x.length;y<v;y+=3){const w=x[y+0],A=x[y+1],R=x[y+2];u.push(w,A,A,R,R,w)}}else if(m!==void 0){const x=m.array;_=m.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const w=y+0,A=y+1,R=y+2;u.push(w,A,A,R,R,w)}}else return;const g=new(Vl(u)?oc:ac)(u,1);g.version=_;const p=r.get(h);p&&e.remove(p),r.set(h,g)}function d(h){const u=r.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Dm(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*a,m),t.update(f,n,m))}function d(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function h(u,f,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*_[x];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Nm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Um(i,e,t){const n=new WeakMap,s=new ft;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let T=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",T)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let v=o.attributes.position.count*y,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const A=new Float32Array(v*w*4*h),R=new Zl(A,v,w,h);R.type=1015,R.needsUpdate=!0;const L=y*4;for(let b=0;b<h;b++){const I=g[b],O=p[b],D=x[b],Z=v*w*4*b;for(let Y=0;Y<I.count;Y++){const H=Y*L;f===!0&&(s.fromBufferAttribute(I,Y),A[Z+H+0]=s.x,A[Z+H+1]=s.y,A[Z+H+2]=s.z,A[Z+H+3]=0),m===!0&&(s.fromBufferAttribute(O,Y),A[Z+H+4]=s.x,A[Z+H+5]=s.y,A[Z+H+6]=s.z,A[Z+H+7]=0),_===!0&&(s.fromBufferAttribute(D,Y),A[Z+H+8]=s.x,A[Z+H+9]=s.y,A[Z+H+10]=s.z,A[Z+H+11]=D.itemSize===4?s.w:1)}}u={count:h,texture:R,size:new Ne(v,w)},n.set(o,u),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Fm(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,h=e.get(l,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return h}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const rd=new Vt,ad=new kc(1,1),od=new Zl,ld=new dh,cd=new mc,dd=[],ud=[],hd=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function Us(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function va(i,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Bm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function Hm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),qt(t,n)}}function Gm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;fd.set(n),i.uniformMatrix3fv(this.addr,!1,fd),qt(t,n)}}function Vm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;hd.set(n),i.uniformMatrix4fv(this.addr,!1,hd),qt(t,n)}}function Wm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Zm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Qm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ad.compareFunction=515,r=ad):r=rd,t.setTexture2D(e||r,s)}function Jm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ld,s)}function eg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||cd,s)}function tg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||od,s)}function ng(i){switch(i){case 5126:return Bm;case 35664:return Om;case 35665:return km;case 35666:return zm;case 35674:return Hm;case 35675:return Gm;case 35676:return Vm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return qm;case 35669:case 35673:return jm;case 5125:return Zm;case 36294:return $m;case 36295:return Ym;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return tg}}function ig(i,e){i.uniform1fv(this.addr,e)}function sg(i,e){const t=Us(e,this.size,2);i.uniform2fv(this.addr,t)}function rg(i,e){const t=Us(e,this.size,3);i.uniform3fv(this.addr,t)}function ag(i,e){const t=Us(e,this.size,4);i.uniform4fv(this.addr,t)}function og(i,e){const t=Us(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lg(i,e){const t=Us(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cg(i,e){const t=Us(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dg(i,e){i.uniform1iv(this.addr,e)}function ug(i,e){i.uniform2iv(this.addr,e)}function hg(i,e){i.uniform3iv(this.addr,e)}function fg(i,e){i.uniform4iv(this.addr,e)}function pg(i,e){i.uniform1uiv(this.addr,e)}function mg(i,e){i.uniform2uiv(this.addr,e)}function gg(i,e){i.uniform3uiv(this.addr,e)}function _g(i,e){i.uniform4uiv(this.addr,e)}function xg(i,e,t){const n=this.cache,s=e.length,r=va(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||rd,r[a])}function vg(i,e,t){const n=this.cache,s=e.length,r=va(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ld,r[a])}function yg(i,e,t){const n=this.cache,s=e.length,r=va(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||cd,r[a])}function Mg(i,e,t){const n=this.cache,s=e.length,r=va(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||od,r[a])}function Sg(i){switch(i){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return dg;case 35667:case 35671:return ug;case 35668:case 35672:return hg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return xg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}class bg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ng(t.type)}}class Tg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sg(t.type)}}class Eg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Wo=/(\w+)(\])?(\[|\.)?/g;function md(i,e){i.seq.push(e),i.map[e.id]=e}function wg(i,e,t){const n=i.name,s=n.length;for(Wo.lastIndex=0;;){const r=Wo.exec(n),a=Wo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){md(t,c===void 0?new bg(o,i,e):new Tg(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Eg(o),md(t,h)),t=h}}}class ya{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);wg(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function gd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Ag=37297;let Rg=0;function Cg(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const _d=new Ze;function Ig(i){rt._getMatrix(_d,rt.workingColorSpace,i);const e=`mat3( ${_d.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Fr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Cg(i.getShaderSource(e),a)}else return s}function Pg(i,e){const t=Ig(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Lg(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ma=new P;function Dg(){rt.getLuminanceCoefficients(Ma);const i=Ma.x.toFixed(4),e=Ma.y.toFixed(4),t=Ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function Ug(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function gr(i){return i!==""}function vd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xo(i){return i.replace(Bg,kg)}const Og=new Map;function kg(i,e){let t=Ke[e];if(t===void 0){const n=Og.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xo(t)}const zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(i){return i.replace(zg,Hg)}function Hg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Gg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function Vg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case 302:e="ENVMAP_MODE_REFRACTION";break}return e}function Xg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function qg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function jg(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Gg(t),c=Vg(t),d=Wg(t),h=Xg(t),u=qg(t),f=Ng(t),m=Ug(r),_=s.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(g=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ke.tonemapping_pars_fragment:"",t.toneMapping!==0?Lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Pg("linearToOutputTexel",t.outputColorSpace),Dg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),a=Xo(a),a=vd(a,t),a=yd(a,t),o=Xo(o),o=vd(o,t),o=yd(o,t),a=Md(a),o=Md(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+g+a,v=x+p+o,w=gd(s,s.VERTEX_SHADER,y),A=gd(s,s.FRAGMENT_SHADER,v);s.attachShader(_,w),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_).trim(),D=s.getShaderInfoLog(w).trim(),Z=s.getShaderInfoLog(A).trim();let Y=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,A);else{const te=xd(s,w,"vertex"),q=xd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+te+`
`+q)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(D===""||Z==="")&&(H=!1);H&&(I.diagnostics={runnable:Y,programLog:O,vertexShader:{log:D,prefix:g},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(w),s.deleteShader(A),L=new ya(s,_),T=Fg(s,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Ag)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}let Zg=0;class $g{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Yg(e),t.set(e,n)),n}}class Yg{constructor(e){this.id=Zg++,this.code=e,this.usedTimes=0}}function Kg(i,e,t,n,s,r,a){const o=new Ql,l=new $g,c=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,b,I,O,D){const Z=O.fog,Y=D.geometry,H=T.isMeshStandardMaterial?O.environment:null,te=(T.isMeshStandardMaterial?t:e).get(T.envMap||H),q=te&&te.mapping===306?te.image.height:null,k=m[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const z=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,X=z!==void 0?z.length:0;let Q=0;Y.morphAttributes.position!==void 0&&(Q=1),Y.morphAttributes.normal!==void 0&&(Q=2),Y.morphAttributes.color!==void 0&&(Q=3);let re,N,V,$;if(k){const Mt=zn[k];re=Mt.vertexShader,N=Mt.fragmentShader}else re=T.vertexShader,N=T.fragmentShader,l.update(T),V=l.getVertexShaderID(T),$=l.getFragmentShaderID(T);const ee=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Ce=D.isInstancedMesh===!0,Xe=D.isBatchedMesh===!0,st=!!T.map,Pe=!!T.matcap,At=!!te,C=!!T.aoMap,$t=!!T.lightMap,Oe=!!T.bumpMap,je=!!T.normalMap,Ae=!!T.displacementMap,at=!!T.emissiveMap,Ie=!!T.metalnessMap,E=!!T.roughnessMap,M=T.anisotropy>0,G=T.clearcoat>0,ne=T.dispersion>0,se=T.iridescence>0,J=T.sheen>0,De=T.transmission>0,_e=M&&!!T.anisotropyMap,be=G&&!!T.clearcoatMap,dt=G&&!!T.clearcoatNormalMap,le=G&&!!T.clearcoatRoughnessMap,Te=se&&!!T.iridescenceMap,ke=se&&!!T.iridescenceThicknessMap,Ve=J&&!!T.sheenColorMap,Ee=J&&!!T.sheenRoughnessMap,ot=!!T.specularMap,Qe=!!T.specularColorMap,Rt=!!T.specularIntensityMap,U=De&&!!T.transmissionMap,me=De&&!!T.thicknessMap,K=!!T.gradientMap,ie=!!T.alphaMap,ve=T.alphaTest>0,xe=!!T.alphaHash,Ye=!!T.extensions;let Ft=0;T.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ft=i.toneMapping);const nn={shaderID:k,shaderType:T.type,shaderName:T.name,vertexShader:re,fragmentShader:N,defines:T.defines,customVertexShaderID:V,customFragmentShaderID:$,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:Xe,batchingColor:Xe&&D._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&D.instanceColor!==null,instancingMorph:Ce&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:sn,alphaToCoverage:!!T.alphaToCoverage,map:st,matcap:Pe,envMap:At,envMapMode:At&&te.mapping,envMapCubeUVHeight:q,aoMap:C,lightMap:$t,bumpMap:Oe,normalMap:je,displacementMap:u&&Ae,emissiveMap:at,normalMapObjectSpace:je&&T.normalMapType===1,normalMapTangentSpace:je&&T.normalMapType===0,metalnessMap:Ie,roughnessMap:E,anisotropy:M,anisotropyMap:_e,clearcoat:G,clearcoatMap:be,clearcoatNormalMap:dt,clearcoatRoughnessMap:le,dispersion:ne,iridescence:se,iridescenceMap:Te,iridescenceThicknessMap:ke,sheen:J,sheenColorMap:Ve,sheenRoughnessMap:Ee,specularMap:ot,specularColorMap:Qe,specularIntensityMap:Rt,transmission:De,transmissionMap:U,thicknessMap:me,gradientMap:K,opaque:T.transparent===!1&&T.blending===1&&T.alphaToCoverage===!1,alphaMap:ie,alphaTest:ve,alphaHash:xe,combine:T.combine,mapUv:st&&_(T.map.channel),aoMapUv:C&&_(T.aoMap.channel),lightMapUv:$t&&_(T.lightMap.channel),bumpMapUv:Oe&&_(T.bumpMap.channel),normalMapUv:je&&_(T.normalMap.channel),displacementMapUv:Ae&&_(T.displacementMap.channel),emissiveMapUv:at&&_(T.emissiveMap.channel),metalnessMapUv:Ie&&_(T.metalnessMap.channel),roughnessMapUv:E&&_(T.roughnessMap.channel),anisotropyMapUv:_e&&_(T.anisotropyMap.channel),clearcoatMapUv:be&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:dt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&_(T.sheenRoughnessMap.channel),specularMapUv:ot&&_(T.specularMap.channel),specularColorMapUv:Qe&&_(T.specularColorMap.channel),specularIntensityMapUv:Rt&&_(T.specularIntensityMap.channel),transmissionMapUv:U&&_(T.transmissionMap.channel),thicknessMapUv:me&&_(T.thicknessMap.channel),alphaMapUv:ie&&_(T.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(je||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Y.attributes.uv&&(st||ie),fog:!!Z,useFog:T.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:he,skinning:D.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:st&&T.map.isVideoTexture===!0&&rt.getTransfer(T.map.colorSpace)===vt,decodeVideoTextureEmissive:at&&T.emissiveMap.isVideoTexture===!0&&rt.getTransfer(T.emissiveMap.colorSpace)===vt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===2,flipSided:T.side===1,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ye&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&T.extensions.multiDraw===!0||Xe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return nn.vertexUv1s=c.has(1),nn.vertexUv2s=c.has(2),nn.vertexUv3s=c.has(3),c.clear(),nn}function p(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const I in T.defines)b.push(I),b.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(x(b,T),y(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function x(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function y(T,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),T.push(o.mask)}function v(T){const b=m[T.type];let I;if(b){const O=zn[b];I=rr.clone(O.uniforms)}else I=T.uniforms;return I}function w(T,b){let I;for(let O=0,D=d.length;O<D;O++){const Z=d[O];if(Z.cacheKey===b){I=Z,++I.usedTimes;break}}return I===void 0&&(I=new jg(i,b,T,r),d.push(I)),I}function A(T){if(--T.usedTimes===0){const b=d.indexOf(T);d[b]=d[d.length-1],d.pop(),T.destroy()}}function R(T){l.remove(T)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:A,releaseShaderCache:R,programs:d,dispose:L}}function Qg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Td(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,u,f,m,_,g){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},i[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),e++,p}function o(h,u,f,m,_,g){const p=a(h,u,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(h,u,f,m,_,g){const p=a(h,u,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,u){t.length>1&&t.sort(h||Jg),n.length>1&&n.sort(u||bd),s.length>1&&s.sort(u||bd)}function d(){for(let h=e,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:c}}function e_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Td,i.set(n,[a])):s>=r.length?(a=new Td,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function t_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Me};break;case"SpotLight":t={position:new P,direction:new P,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function n_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let i_=0;function s_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function r_(i){const e=new t_,t=n_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const s=new P,r=new Be,a=new Be;function o(c){let d=0,h=0,u=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,x=0,y=0,v=0,w=0,A=0,R=0;c.sort(s_);for(let T=0,b=c.length;T<b;T++){const I=c[T],O=I.color,D=I.intensity,Z=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=O.r*D,h+=O.g*D,u+=O.b*D;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],D);R++}else if(I.isDirectionalLight){const H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const te=I.shadow,q=t.get(I);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,n.directionalShadow[f]=q,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=I.shadow.matrix,x++}n.directional[f]=H,f++}else if(I.isSpotLight){const H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(O).multiplyScalar(D),H.distance=Z,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[_]=H;const te=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,te.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[_]=te.matrix,I.castShadow){const q=t.get(I);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=Y,v++}_++}else if(I.isRectAreaLight){const H=e.get(I);H.color.copy(O).multiplyScalar(D),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=H,g++}else if(I.isPointLight){const H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){const te=I.shadow,q=t.get(I);q.shadowIntensity=te.intensity,q.shadowBias=te.bias,q.shadowNormalBias=te.normalBias,q.shadowRadius=te.radius,q.shadowMapSize=te.mapSize,q.shadowCameraNear=te.camera.near,q.shadowCameraFar=te.camera.far,n.pointShadow[m]=q,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=I.shadow.matrix,y++}n.point[m]=H,m++}else if(I.isHemisphereLight){const H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(D),H.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[p]=H,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==x||L.numPointShadows!==y||L.numSpotShadows!==v||L.numSpotMaps!==w||L.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=f,L.pointLength=m,L.spotLength=_,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=x,L.numPointShadows=y,L.numSpotShadows=v,L.numSpotMaps=w,L.numLightProbes=R,n.version=i_++)}function l(c,d){let h=0,u=0,f=0,m=0,_=0;const g=d.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Ed(i){const e=new r_(i),t=[],n=[];function s(d){c.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function a_(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ed(i),e.set(s,[o])):r>=a.length?(o=new Ed(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
}`;function c_(i,e,t){let n=new Ao;const s=new Ne,r=new Ne,a=new ft,o=new Oh({depthPacking:3201}),l=new kh,c={},d=t.maxTextureSize,h={0:1,1:0,2:2},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:o_,fragmentShader:l_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new hn;m.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Lt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(A,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const T=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(0),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const D=p!==3&&this.type===3,Z=p===3&&this.type!==3;for(let Y=0,H=A.length;Y<H;Y++){const te=A[Y],q=te.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);const k=q.getFrameExtents();if(s.multiply(k),r.copy(q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/k.x),s.x=r.x*k.x,q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/k.y),s.y=r.y*k.y,q.mapSize.y=r.y)),q.map===null||D===!0||Z===!0){const X=this.type!==3?{minFilter:1003,magFilter:1003}:{};q.map!==null&&q.map.dispose(),q.map=new Rn(s.x,s.y,X),q.map.texture.name=te.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const z=q.getViewportCount();for(let X=0;X<z;X++){const Q=q.getViewport(X);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),O.viewport(a),q.updateMatrices(te,X),n=q.getFrustum(),v(R,L,q.camera,te,this.type)}q.isPointLightShadow!==!0&&this.type===3&&x(q,L),q.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(T,b,I)};function x(A,R){const L=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Rn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,f,_,null)}function y(A,R,L,T){let b=null;const I=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const O=b.uuid,D=R.uuid;let Z=c[O];Z===void 0&&(Z={},c[O]=Z);let Y=Z[D];Y===void 0&&(Y=b.clone(),Z[D]=Y,R.addEventListener("dispose",w)),b=Y}if(b.visible=R.visible,b.wireframe=R.wireframe,T===3?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:h[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const O=i.properties.get(b);O.light=L}return b}function v(A,R,L,T,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const D=e.update(A),Z=A.material;if(Array.isArray(Z)){const Y=D.groups;for(let H=0,te=Y.length;H<te;H++){const q=Y[H],k=Z[q.materialIndex];if(k&&k.visible){const z=y(A,k,T,b);A.onBeforeShadow(i,A,R,L,D,z,q),i.renderBufferDirect(L,null,D,z,A,q),A.onAfterShadow(i,A,R,L,D,z,q)}}}else if(Z.visible){const Y=y(A,Z,T,b);A.onBeforeShadow(i,A,R,L,D,Y,null),i.renderBufferDirect(L,null,D,Y,A,null),A.onAfterShadow(i,A,R,L,D,Y,null)}}const O=A.children;for(let D=0,Z=O.length;D<Z;D++)v(O[D],R,L,T,b)}function w(A){A.target.removeEventListener("dispose",w);for(const L in c){const T=c[L],b=A.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const d_={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function u_(i,e){function t(){let U=!1;const me=new ft;let K=null;const ie=new ft(0,0,0,0);return{setMask:function(ve){K!==ve&&!U&&(i.colorMask(ve,ve,ve,ve),K=ve)},setLocked:function(ve){U=ve},setClear:function(ve,xe,Ye,Ft,nn){nn===!0&&(ve*=Ft,xe*=Ft,Ye*=Ft),me.set(ve,xe,Ye,Ft),ie.equals(me)===!1&&(i.clearColor(ve,xe,Ye,Ft),ie.copy(me))},reset:function(){U=!1,K=null,ie.set(-1,0,0,0)}}}function n(){let U=!1,me=!1,K=null,ie=null,ve=null;return{setReversed:function(xe){if(me!==xe){const Ye=e.get("EXT_clip_control");me?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const Ft=ve;ve=null,this.setClear(Ft)}me=xe},getReversed:function(){return me},setTest:function(xe){xe?ee(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(xe){K!==xe&&!U&&(i.depthMask(xe),K=xe)},setFunc:function(xe){if(me&&(xe=d_[xe]),ie!==xe){switch(xe){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ie=xe}},setLocked:function(xe){U=xe},setClear:function(xe){ve!==xe&&(me&&(xe=1-xe),i.clearDepth(xe),ve=xe)},reset:function(){U=!1,K=null,ie=null,ve=null,me=!1}}}function s(){let U=!1,me=null,K=null,ie=null,ve=null,xe=null,Ye=null,Ft=null,nn=null;return{setTest:function(Mt){U||(Mt?ee(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(Mt){me!==Mt&&!U&&(i.stencilMask(Mt),me=Mt)},setFunc:function(Mt,Nn,gi){(K!==Mt||ie!==Nn||ve!==gi)&&(i.stencilFunc(Mt,Nn,gi),K=Mt,ie=Nn,ve=gi)},setOp:function(Mt,Nn,gi){(xe!==Mt||Ye!==Nn||Ft!==gi)&&(i.stencilOp(Mt,Nn,gi),xe=Mt,Ye=Nn,Ft=gi)},setLocked:function(Mt){U=Mt},setClear:function(Mt){nn!==Mt&&(i.clearStencil(Mt),nn=Mt)},reset:function(){U=!1,me=null,K=null,ie=null,ve=null,xe=null,Ye=null,Ft=null,nn=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let d={},h={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,y=null,v=null,w=null,A=null,R=new Me(0,0,0),L=0,T=!1,b=null,I=null,O=null,D=null,Z=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,te=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=te>=1):q.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=te>=2);let k=null,z={};const X=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),re=new ft().fromArray(X),N=new ft().fromArray(Q);function V(U,me,K,ie){const ve=new Uint8Array(4),xe=i.createTexture();i.bindTexture(U,xe),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ye=0;Ye<K;Ye++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,ie,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(me+Ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return xe}const $={};$[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ee(i.DEPTH_TEST),a.setFunc(3),Oe(!1),je(1),ee(i.CULL_FACE),C(0);function ee(U){d[U]!==!0&&(i.enable(U),d[U]=!0)}function he(U){d[U]!==!1&&(i.disable(U),d[U]=!1)}function Ce(U,me){return h[U]!==me?(i.bindFramebuffer(U,me),h[U]=me,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=me),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Xe(U,me){let K=f,ie=!1;if(U){K=u.get(me),K===void 0&&(K=[],u.set(me,K));const ve=U.textures;if(K.length!==ve.length||K[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,Ye=ve.length;xe<Ye;xe++)K[xe]=i.COLOR_ATTACHMENT0+xe;K.length=ve.length,ie=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ie=!0);ie&&i.drawBuffers(K)}function st(U){return m!==U?(i.useProgram(U),m=U,!0):!1}const Pe={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};Pe[103]=i.MIN,Pe[104]=i.MAX;const At={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function C(U,me,K,ie,ve,xe,Ye,Ft,nn,Mt){if(U===0){_===!0&&(he(i.BLEND),_=!1);return}if(_===!1&&(ee(i.BLEND),_=!0),U!==5){if(U!==g||Mt!==T){if((p!==100||v!==100)&&(i.blendEquation(i.FUNC_ADD),p=100,v=100),Mt)switch(U){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,y=null,w=null,A=null,R.set(0,0,0),L=0,g=U,T=Mt}return}ve=ve||me,xe=xe||K,Ye=Ye||ie,(me!==p||ve!==v)&&(i.blendEquationSeparate(Pe[me],Pe[ve]),p=me,v=ve),(K!==x||ie!==y||xe!==w||Ye!==A)&&(i.blendFuncSeparate(At[K],At[ie],At[xe],At[Ye]),x=K,y=ie,w=xe,A=Ye),(Ft.equals(R)===!1||nn!==L)&&(i.blendColor(Ft.r,Ft.g,Ft.b,nn),R.copy(Ft),L=nn),g=U,T=!1}function $t(U,me){U.side===2?he(i.CULL_FACE):ee(i.CULL_FACE);let K=U.side===1;me&&(K=!K),Oe(K),U.blending===1&&U.transparent===!1?C(0):C(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const ie=U.stencilWrite;o.setTest(ie),ie&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),at(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function je(U){U!==0?(ee(i.CULL_FACE),U!==I&&(U===1?i.cullFace(i.BACK):U===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),I=U}function Ae(U){U!==O&&(H&&i.lineWidth(U),O=U)}function at(U,me,K){U?(ee(i.POLYGON_OFFSET_FILL),(D!==me||Z!==K)&&(i.polygonOffset(me,K),D=me,Z=K)):he(i.POLYGON_OFFSET_FILL)}function Ie(U){U?ee(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function E(U){U===void 0&&(U=i.TEXTURE0+Y-1),k!==U&&(i.activeTexture(U),k=U)}function M(U,me,K){K===void 0&&(k===null?K=i.TEXTURE0+Y-1:K=k);let ie=z[K];ie===void 0&&(ie={type:void 0,texture:void 0},z[K]=ie),(ie.type!==U||ie.texture!==me)&&(k!==K&&(i.activeTexture(K),k=K),i.bindTexture(U,me||$[U]),ie.type=U,ie.texture=me)}function G(){const U=z[k];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ne(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function le(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ve(U){re.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),re.copy(U))}function Ee(U){N.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),N.copy(U))}function ot(U,me){let K=c.get(me);K===void 0&&(K=new WeakMap,c.set(me,K));let ie=K.get(U);ie===void 0&&(ie=i.getUniformBlockIndex(me,U.name),K.set(U,ie))}function Qe(U,me){const ie=c.get(me).get(U);l.get(me)!==ie&&(i.uniformBlockBinding(me,ie,U.__bindingPointIndex),l.set(me,ie))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},k=null,z={},h={},u=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,y=null,v=null,w=null,A=null,R=new Me(0,0,0),L=0,T=!1,b=null,I=null,O=null,D=null,Z=null,re.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ee,disable:he,bindFramebuffer:Ce,drawBuffers:Xe,useProgram:st,setBlending:C,setMaterial:$t,setFlipSided:Oe,setCullFace:je,setLineWidth:Ae,setPolygonOffset:at,setScissorTest:Ie,activeTexture:E,bindTexture:M,unbindTexture:G,compressedTexImage2D:ne,compressedTexImage3D:se,texImage2D:Te,texImage3D:ke,updateUBOMapping:ot,uniformBlockBinding:Qe,texStorage2D:dt,texStorage3D:le,texSubImage2D:J,texSubImage3D:De,compressedTexSubImage2D:_e,compressedTexSubImage3D:be,scissor:Ve,viewport:Ee,reset:Rt}}function h_(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,M){return f?new OffscreenCanvas(E,M):er("canvas")}function _(E,M,G){let ne=1;const se=Ie(E);if((se.width>G||se.height>G)&&(ne=G/Math.max(se.width,se.height)),ne<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const J=Math.floor(ne*se.width),De=Math.floor(ne*se.height);h===void 0&&(h=m(J,De));const _e=M?m(J,De):h;return _e.width=J,_e.height=De,_e.getContext("2d").drawImage(E,0,0,J,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+J+"x"+De+")."),_e}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),E;return E}function g(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function x(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(E,M,G,ne,se=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let J=M;if(M===i.RED&&(G===i.FLOAT&&(J=i.R32F),G===i.HALF_FLOAT&&(J=i.R16F),G===i.UNSIGNED_BYTE&&(J=i.R8)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.R8UI),G===i.UNSIGNED_SHORT&&(J=i.R16UI),G===i.UNSIGNED_INT&&(J=i.R32UI),G===i.BYTE&&(J=i.R8I),G===i.SHORT&&(J=i.R16I),G===i.INT&&(J=i.R32I)),M===i.RG&&(G===i.FLOAT&&(J=i.RG32F),G===i.HALF_FLOAT&&(J=i.RG16F),G===i.UNSIGNED_BYTE&&(J=i.RG8)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RG8UI),G===i.UNSIGNED_SHORT&&(J=i.RG16UI),G===i.UNSIGNED_INT&&(J=i.RG32UI),G===i.BYTE&&(J=i.RG8I),G===i.SHORT&&(J=i.RG16I),G===i.INT&&(J=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGB8UI),G===i.UNSIGNED_SHORT&&(J=i.RGB16UI),G===i.UNSIGNED_INT&&(J=i.RGB32UI),G===i.BYTE&&(J=i.RGB8I),G===i.SHORT&&(J=i.RGB16I),G===i.INT&&(J=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),G===i.UNSIGNED_INT&&(J=i.RGBA32UI),G===i.BYTE&&(J=i.RGBA8I),G===i.SHORT&&(J=i.RGBA16I),G===i.INT&&(J=i.RGBA32I)),M===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),M===i.RGBA){const De=se?Fr:rt.getTransfer(ne);G===i.FLOAT&&(J=i.RGBA32F),G===i.HALF_FLOAT&&(J=i.RGBA16F),G===i.UNSIGNED_BYTE&&(J=De===vt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(E,M){let G;return E?M===null||M===1014||M===1020?G=i.DEPTH24_STENCIL8:M===1015?G=i.DEPTH32F_STENCIL8:M===1012&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===1014||M===1020?G=i.DEPTH_COMPONENT24:M===1015?G=i.DEPTH_COMPONENT32F:M===1012&&(G=i.DEPTH_COMPONENT16),G}function w(E,M){return g(E)===!0||E.isFramebufferTexture&&E.minFilter!==1003&&E.minFilter!==1006?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function A(E){const M=E.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&d.delete(M)}function R(E){const M=E.target;M.removeEventListener("dispose",R),b(M)}function L(E){const M=n.get(E);if(M.__webglInit===void 0)return;const G=E.source,ne=u.get(G);if(ne){const se=ne[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(E),Object.keys(ne).length===0&&u.delete(G)}n.remove(E)}function T(E){const M=n.get(E);i.deleteTexture(M.__webglTexture);const G=E.source,ne=u.get(G);delete ne[M.__cacheKey],a.memory.textures--}function b(E){const M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(M.__webglFramebuffer[ne]))for(let se=0;se<M.__webglFramebuffer[ne].length;se++)i.deleteFramebuffer(M.__webglFramebuffer[ne][se]);else i.deleteFramebuffer(M.__webglFramebuffer[ne]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ne])}else{if(Array.isArray(M.__webglFramebuffer))for(let ne=0;ne<M.__webglFramebuffer.length;ne++)i.deleteFramebuffer(M.__webglFramebuffer[ne]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ne=0;ne<M.__webglColorRenderbuffer.length;ne++)M.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ne]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const G=E.textures;for(let ne=0,se=G.length;ne<se;ne++){const J=n.get(G[ne]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(G[ne])}n.remove(E)}let I=0;function O(){I=0}function D(){const E=I;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),I+=1,E}function Z(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function Y(E,M){const G=n.get(E);if(E.isVideoTexture&&Ae(E),E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){const ne=E.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(G,E,M);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function H(E,M){const G=n.get(E);if(E.version>0&&G.__version!==E.version){N(G,E,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function te(E,M){const G=n.get(E);if(E.version>0&&G.__version!==E.version){N(G,E,M);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function q(E,M){const G=n.get(E);if(E.version>0&&G.__version!==E.version){V(G,E,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}const k={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},z={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},X={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function Q(E,M){if(M.type===1015&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===1006||M.magFilter===1007||M.magFilter===1005||M.magFilter===1008||M.minFilter===1006||M.minFilter===1007||M.minFilter===1005||M.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,k[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,k[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,k[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,z[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,z[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,X[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===1003||M.minFilter!==1005&&M.minFilter!==1008||M.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function re(E,M){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",A));const ne=M.source;let se=u.get(ne);se===void 0&&(se={},u.set(ne,se));const J=Z(M);if(J!==E.__cacheKey){se[J]===void 0&&(se[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),se[J].usedTimes++;const De=se[E.__cacheKey];De!==void 0&&(se[E.__cacheKey].usedTimes--,De.usedTimes===0&&T(M)),E.__cacheKey=J,E.__webglTexture=se[J].texture}return G}function N(E,M,G){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);const se=re(E,M),J=M.source;t.bindTexture(ne,E.__webglTexture,i.TEXTURE0+G);const De=n.get(J);if(J.version!==De.__version||se===!0){t.activeTexture(i.TEXTURE0+G);const _e=rt.getPrimaries(rt.workingColorSpace),be=M.colorSpace===""?null:rt.getPrimaries(M.colorSpace),dt=M.colorSpace===""||_e===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let le=_(M.image,!1,s.maxTextureSize);le=at(M,le);const Te=r.convert(M.format,M.colorSpace),ke=r.convert(M.type);let Ve=y(M.internalFormat,Te,ke,M.colorSpace,M.isVideoTexture);Q(ne,M);let Ee;const ot=M.mipmaps,Qe=M.isVideoTexture!==!0,Rt=De.__version===void 0||se===!0,U=J.dataReady,me=w(M,le);if(M.isDepthTexture)Ve=v(M.format===1027,M.type),Rt&&(Qe?t.texStorage2D(i.TEXTURE_2D,1,Ve,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Ve,le.width,le.height,0,Te,ke,null));else if(M.isDataTexture)if(ot.length>0){Qe&&Rt&&t.texStorage2D(i.TEXTURE_2D,me,Ve,ot[0].width,ot[0].height);for(let K=0,ie=ot.length;K<ie;K++)Ee=ot[K],Qe?U&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Ee.width,Ee.height,Te,ke,Ee.data):t.texImage2D(i.TEXTURE_2D,K,Ve,Ee.width,Ee.height,0,Te,ke,Ee.data);M.generateMipmaps=!1}else Qe?(Rt&&t.texStorage2D(i.TEXTURE_2D,me,Ve,le.width,le.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le.width,le.height,Te,ke,le.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,le.width,le.height,0,Te,ke,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Qe&&Rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Ve,ot[0].width,ot[0].height,le.depth);for(let K=0,ie=ot.length;K<ie;K++)if(Ee=ot[K],M.format!==1023)if(Te!==null)if(Qe){if(U)if(M.layerUpdates.size>0){const ve=Kc(Ee.width,Ee.height,M.format,M.type);for(const xe of M.layerUpdates){const Ye=Ee.data.subarray(xe*ve/Ee.data.BYTES_PER_ELEMENT,(xe+1)*ve/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,xe,Ee.width,Ee.height,1,Te,Ye)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ee.width,Ee.height,le.depth,Te,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Ve,Ee.width,Ee.height,le.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Ee.width,Ee.height,le.depth,Te,ke,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,Ve,Ee.width,Ee.height,le.depth,0,Te,ke,Ee.data)}else{Qe&&Rt&&t.texStorage2D(i.TEXTURE_2D,me,Ve,ot[0].width,ot[0].height);for(let K=0,ie=ot.length;K<ie;K++)Ee=ot[K],M.format!==1023?Te!==null?Qe?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Ee.width,Ee.height,Te,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,K,Ve,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?U&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Ee.width,Ee.height,Te,ke,Ee.data):t.texImage2D(i.TEXTURE_2D,K,Ve,Ee.width,Ee.height,0,Te,ke,Ee.data)}else if(M.isDataArrayTexture)if(Qe){if(Rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,Ve,le.width,le.height,le.depth),U)if(M.layerUpdates.size>0){const K=Kc(le.width,le.height,M.format,M.type);for(const ie of M.layerUpdates){const ve=le.data.subarray(ie*K/le.data.BYTES_PER_ELEMENT,(ie+1)*K/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,le.width,le.height,1,Te,ke,ve)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Te,ke,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,le.width,le.height,le.depth,0,Te,ke,le.data);else if(M.isData3DTexture)Qe?(Rt&&t.texStorage3D(i.TEXTURE_3D,me,Ve,le.width,le.height,le.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Te,ke,le.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,le.width,le.height,le.depth,0,Te,ke,le.data);else if(M.isFramebufferTexture){if(Rt)if(Qe)t.texStorage2D(i.TEXTURE_2D,me,Ve,le.width,le.height);else{let K=le.width,ie=le.height;for(let ve=0;ve<me;ve++)t.texImage2D(i.TEXTURE_2D,ve,Ve,K,ie,0,Te,ke,null),K>>=1,ie>>=1}}else if(ot.length>0){if(Qe&&Rt){const K=Ie(ot[0]);t.texStorage2D(i.TEXTURE_2D,me,Ve,K.width,K.height)}for(let K=0,ie=ot.length;K<ie;K++)Ee=ot[K],Qe?U&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Te,ke,Ee):t.texImage2D(i.TEXTURE_2D,K,Ve,Te,ke,Ee);M.generateMipmaps=!1}else if(Qe){if(Rt){const K=Ie(le);t.texStorage2D(i.TEXTURE_2D,me,Ve,K.width,K.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,ke,le)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Te,ke,le);g(M)&&p(ne),De.__version=J.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function V(E,M,G){if(M.image.length!==6)return;const ne=re(E,M),se=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);const J=n.get(se);if(se.version!==J.__version||ne===!0){t.activeTexture(i.TEXTURE0+G);const De=rt.getPrimaries(rt.workingColorSpace),_e=M.colorSpace===""?null:rt.getPrimaries(M.colorSpace),be=M.colorSpace===""||De===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const dt=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,Te=[];for(let ie=0;ie<6;ie++)!dt&&!le?Te[ie]=_(M.image[ie],!0,s.maxCubemapSize):Te[ie]=le?M.image[ie].image:M.image[ie],Te[ie]=at(M,Te[ie]);const ke=Te[0],Ve=r.convert(M.format,M.colorSpace),Ee=r.convert(M.type),ot=y(M.internalFormat,Ve,Ee,M.colorSpace),Qe=M.isVideoTexture!==!0,Rt=J.__version===void 0||ne===!0,U=se.dataReady;let me=w(M,ke);Q(i.TEXTURE_CUBE_MAP,M);let K;if(dt){Qe&&Rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,ot,ke.width,ke.height);for(let ie=0;ie<6;ie++){K=Te[ie].mipmaps;for(let ve=0;ve<K.length;ve++){const xe=K[ve];M.format!==1023?Ve!==null?Qe?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,0,0,xe.width,xe.height,Ve,xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,ot,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,0,0,xe.width,xe.height,Ve,Ee,xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve,ot,xe.width,xe.height,0,Ve,Ee,xe.data)}}}else{if(K=M.mipmaps,Qe&&Rt){K.length>0&&me++;const ie=Ie(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,ot,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(le){Qe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Te[ie].width,Te[ie].height,Ve,Ee,Te[ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ot,Te[ie].width,Te[ie].height,0,Ve,Ee,Te[ie].data);for(let ve=0;ve<K.length;ve++){const Ye=K[ve].image[ie].image;Qe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,0,0,Ye.width,Ye.height,Ve,Ee,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,ot,Ye.width,Ye.height,0,Ve,Ee,Ye.data)}}else{Qe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,Ve,Ee,Te[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ot,Ve,Ee,Te[ie]);for(let ve=0;ve<K.length;ve++){const xe=K[ve];Qe?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,0,0,Ve,Ee,xe.image[ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ve+1,ot,Ve,Ee,xe.image[ie])}}}g(M)&&p(i.TEXTURE_CUBE_MAP),J.__version=se.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function $(E,M,G,ne,se,J){const De=r.convert(G.format,G.colorSpace),_e=r.convert(G.type),be=y(G.internalFormat,De,_e,G.colorSpace),dt=n.get(M),le=n.get(G);if(le.__renderTarget=M,!dt.__hasExternalTextures){const Te=Math.max(1,M.width>>J),ke=Math.max(1,M.height>>J);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,J,be,Te,ke,M.depth,0,De,_e,null):t.texImage2D(se,J,be,Te,ke,0,De,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),je(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,se,le.__webglTexture,0,Oe(M)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,se,le.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(E,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){const ne=M.depthTexture,se=ne&&ne.isDepthTexture?ne.type:null,J=v(M.stencilBuffer,se),De=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=Oe(M);je(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,J,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,J,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,J,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,De,i.RENDERBUFFER,E)}else{const ne=M.textures;for(let se=0;se<ne.length;se++){const J=ne[se],De=r.convert(J.format,J.colorSpace),_e=r.convert(J.type),be=y(J.internalFormat,De,_e,J.colorSpace),dt=Oe(M);G&&je(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,be,M.width,M.height):je(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ne=n.get(M.depthTexture);ne.__renderTarget=M,(!ne.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);const se=ne.__webglTexture,J=Oe(M);if(M.depthTexture.format===1026)je(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(M.depthTexture.format===1027)je(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ce(E){const M=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const ne=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){const se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",se)};ne.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=ne}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");he(M.__webglFramebuffer,E)}else if(G){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),ee(M.__webglDepthbuffer[ne],E,!1);else{const se=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ee(M.__webglDepthbuffer,E,!1);else{const ne=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xe(E,M,G){const ne=n.get(E);M!==void 0&&$(ne.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ce(E)}function st(E){const M=E.texture,G=n.get(E),ne=n.get(M);E.addEventListener("dispose",R);const se=E.textures,J=E.isWebGLCubeRenderTarget===!0,De=se.length>1;if(De||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,a.memory.textures++),J){G.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[_e]=[];for(let be=0;be<M.mipmaps.length;be++)G.__webglFramebuffer[_e][be]=i.createFramebuffer()}else G.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let _e=0;_e<M.mipmaps.length;_e++)G.__webglFramebuffer[_e]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(De)for(let _e=0,be=se.length;_e<be;_e++){const dt=n.get(se[_e]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&je(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let _e=0;_e<se.length;_e++){const be=se[_e];G.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[_e]);const dt=r.convert(be.format,be.colorSpace),le=r.convert(be.type),Te=y(be.internalFormat,dt,le,be.colorSpace,E.isXRRenderTarget===!0),ke=Oe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Te,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,G.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(G.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),Q(i.TEXTURE_CUBE_MAP,M);for(let _e=0;_e<6;_e++)if(M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)$(G.__webglFramebuffer[_e][be],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,be);else $(G.__webglFramebuffer[_e],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let _e=0,be=se.length;_e<be;_e++){const dt=se[_e],le=n.get(dt);t.bindTexture(i.TEXTURE_2D,le.__webglTexture),Q(i.TEXTURE_2D,dt),$(G.__webglFramebuffer,E,dt,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,0),g(dt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(_e=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,ne.__webglTexture),Q(_e,M),M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)$(G.__webglFramebuffer[be],E,M,i.COLOR_ATTACHMENT0,_e,be);else $(G.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,_e,0);g(M)&&p(_e),t.unbindTexture()}E.depthBuffer&&Ce(E)}function Pe(E){const M=E.textures;for(let G=0,ne=M.length;G<ne;G++){const se=M[G];if(g(se)){const J=x(E),De=n.get(se).__webglTexture;t.bindTexture(J,De),p(J),t.unbindTexture()}}}const At=[],C=[];function $t(E){if(E.samples>0){if(je(E)===!1){const M=E.textures,G=E.width,ne=E.height;let se=i.COLOR_BUFFER_BIT;const J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,De=n.get(E),_e=M.length>1;if(_e)for(let be=0;be<M.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let be=0;be<M.length;be++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,De.__webglColorRenderbuffer[be]);const dt=n.get(M[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,G,ne,0,0,G,ne,se,i.NEAREST),l===!0&&(At.length=0,C.length=0,At.push(i.COLOR_ATTACHMENT0+be),E.depthBuffer&&E.resolveDepthBuffer===!1&&(At.push(J),C.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let be=0;be<M.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,De.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,De.__webglColorRenderbuffer[be]);const dt=n.get(M[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,De.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,dt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Oe(E){return Math.min(s.maxSamples,E.samples)}function je(E){const M=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ae(E){const M=a.render.frame;d.get(E)!==M&&(d.set(E,M),E.update())}function at(E,M){const G=E.colorSpace,ne=E.format,se=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==sn&&G!==""&&(rt.getTransfer(G)===vt?(ne!==1023||se!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function Ie(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=q,this.rebindTextures=Xe,this.setupRenderTarget=st,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=$,this.useMultisampledRTT=je}function f_(i,e){function t(n,s=""){let r;const a=rt.getTransfer(s);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1024)return i.LUMINANCE;if(n===1025)return i.LUMINANCE_ALPHA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const p_={type:"move"};class qo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(p_)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`;class __{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Vt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new an({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new Hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class x_ extends Di{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,m=null;const _=new __,g=t.getContextAttributes();let p=null,x=null;const y=[],v=[],w=new Ne;let A=null;const R=new on;R.viewport=new ft;const L=new on;L.viewport=new ft;const T=[R,L],b=new rf;let I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let V=y[N];return V===void 0&&(V=new qo,y[N]=V),V.getTargetRaySpace()},this.getControllerGrip=function(N){let V=y[N];return V===void 0&&(V=new qo,y[N]=V),V.getGripSpace()},this.getHand=function(N){let V=y[N];return V===void 0&&(V=new qo,y[N]=V),V.getHandSpace()};function D(N){const V=v.indexOf(N.inputSource);if(V===-1)return;const $=y[V];$!==void 0&&($.update(N.inputSource,N.frame,c||a),$.dispatchEvent({type:N.type,data:N.inputSource}))}function Z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",Y);for(let N=0;N<y.length;N++){const V=v[N];V!==null&&(v[N]=null,y[N].disconnect(V))}I=null,O=null,_.reset(),e.setRenderTarget(p),f=null,u=null,h=null,s=null,x=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(w),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let $=null,ee=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=g.stencil?1027:1026,ee=g.stencil?1020:1014);const Ce={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=new XRWebGLBinding(s,t),u=h.createProjectionLayer(Ce),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Rn(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new kc(u.textureWidth,u.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const $={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,$),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Rn(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Y(N){for(let V=0;V<N.removed.length;V++){const $=N.removed[V],ee=v.indexOf($);ee>=0&&(v[ee]=null,y[ee].disconnect($))}for(let V=0;V<N.added.length;V++){const $=N.added[V];let ee=v.indexOf($);if(ee===-1){for(let Ce=0;Ce<y.length;Ce++)if(Ce>=v.length){v.push($),ee=Ce;break}else if(v[Ce]===null){v[Ce]=$,ee=Ce;break}if(ee===-1)break}const he=y[ee];he&&he.connect($)}}const H=new P,te=new P;function q(N,V,$){H.setFromMatrixPosition(V.matrixWorld),te.setFromMatrixPosition($.matrixWorld);const ee=H.distanceTo(te),he=V.projectionMatrix.elements,Ce=$.projectionMatrix.elements,Xe=he[14]/(he[10]-1),st=he[14]/(he[10]+1),Pe=(he[9]+1)/he[5],At=(he[9]-1)/he[5],C=(he[8]-1)/he[0],$t=(Ce[8]+1)/Ce[0],Oe=Xe*C,je=Xe*$t,Ae=ee/(-C+$t),at=Ae*-C;if(V.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(at),N.translateZ(Ae),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),he[10]===-1)N.projectionMatrix.copy(V.projectionMatrix),N.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const Ie=Xe+Ae,E=st+Ae,M=Oe-at,G=je+(ee-at),ne=Pe*st/E*Ie,se=At*st/E*Ie;N.projectionMatrix.makePerspective(M,G,ne,se,Ie,E),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function k(N,V){V===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(V.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let V=N.near,$=N.far;_.texture!==null&&(_.depthNear>0&&(V=_.depthNear),_.depthFar>0&&($=_.depthFar)),b.near=L.near=R.near=V,b.far=L.far=R.far=$,(I!==b.near||O!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,O=b.far),R.layers.mask=N.layers.mask|2,L.layers.mask=N.layers.mask|4,b.layers.mask=R.layers.mask|L.layers.mask;const ee=N.parent,he=b.cameras;k(b,ee);for(let Ce=0;Ce<he.length;Ce++)k(he[Ce],ee);he.length===2?q(b,R,L):b.projectionMatrix.copy(R.projectionMatrix),z(N,b,ee)};function z(N,V,$){$===null?N.matrix.copy(V.matrixWorld):(N.matrix.copy($.matrixWorld),N.matrix.invert(),N.matrix.multiply(V.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(V.projectionMatrix),N.projectionMatrixInverse.copy(V.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=as*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(N){l=N,u!==null&&(u.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let X=null;function Q(N,V){if(d=V.getViewerPose(c||a),m=V,d!==null){const $=d.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let ee=!1;$.length!==b.cameras.length&&(b.cameras.length=0,ee=!0);for(let Ce=0;Ce<$.length;Ce++){const Xe=$[Ce];let st=null;if(f!==null)st=f.getViewport(Xe);else{const At=h.getViewSubImage(u,Xe);st=At.viewport,Ce===0&&(e.setRenderTargetTextures(x,At.colorTexture,u.ignoreDepthValues?void 0:At.depthStencilTexture),e.setRenderTarget(x))}let Pe=T[Ce];Pe===void 0&&(Pe=new on,Pe.layers.enable(Ce),Pe.viewport=new ft,T[Ce]=Pe),Pe.matrix.fromArray(Xe.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Xe.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(st.x,st.y,st.width,st.height),Ce===0&&(b.matrix.copy(Pe.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ee===!0&&b.cameras.push(Pe)}const he=s.enabledFeatures;if(he&&he.includes("depth-sensing")){const Ce=h.getDepthInformation($[0]);Ce&&Ce.isValid&&Ce.texture&&_.init(e,Ce,s.renderState)}}for(let $=0;$<y.length;$++){const ee=v[$],he=y[$];ee!==null&&he!==void 0&&he.update(ee,V,c||a)}X&&X(N,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),m=null}const re=new Qc;re.setAnimationLoop(Q),this.setAnimationLoop=function(N){X=N},this.dispose=function(){}}}const Xi=new Bn,v_=new Be;function y_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,uc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===1&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===1&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,Xi.copy(v),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),g.envMapRotation.value.setFromMatrix4(v_.makeRotationFromEuler(Xi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function M_(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,y){const v=y.program;n.uniformBlockBinding(x,v)}function c(x,y){let v=s[x.id];v===void 0&&(m(x),v=d(x),s[x.id]=v,x.addEventListener("dispose",g));const w=y.program;n.updateUBOMapping(x,w);const A=e.render.frame;r[x.id]!==A&&(u(x),r[x.id]=A)}function d(x){const y=h();x.__bindingPointIndex=y;const v=i.createBuffer(),w=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const y=s[x.id],v=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=v.length;A<R;A++){const L=Array.isArray(v[A])?v[A]:[v[A]];for(let T=0,b=L.length;T<b;T++){const I=L[T];if(f(I,A,T,w)===!0){const O=I.__offset,D=Array.isArray(I.value)?I.value:[I.value];let Z=0;for(let Y=0;Y<D.length;Y++){const H=D[Y],te=_(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,O+Z,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,Z),Z+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,y,v,w){const A=x.value,R=y+"_"+v;if(w[R]===void 0)return typeof A=="number"||typeof A=="boolean"?w[R]=A:w[R]=A.clone(),!0;{const L=w[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return w[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(x){const y=x.uniforms;let v=0;const w=16;for(let R=0,L=y.length;R<L;R++){const T=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,I=T.length;b<I;b++){const O=T[b],D=Array.isArray(O.value)?O.value:[O.value];for(let Z=0,Y=D.length;Z<Y;Z++){const H=D[Z],te=_(H),q=v%w,k=q%te.boundary,z=q+k;v+=k,z!==0&&w-z<te.storage&&(v+=w-z),O.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=te.storage}}}const A=v%w;return A>0&&(v+=w-A),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class S_{constructor(e={}){const{canvas:t=th(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this.toneMapping=0,this.toneMappingExposure=1;const v=this;let w=!1,A=0,R=0,L=null,T=-1,b=null;const I=new ft,O=new ft;let D=null;const Z=new Me(0);let Y=0,H=t.width,te=t.height,q=1,k=null,z=null;const X=new ft(0,0,H,te),Q=new ft(0,0,H,te);let re=!1;const N=new Ao;let V=!1,$=!1;this.transmissionResolutionScale=1;const ee=new Be,he=new Be,Ce=new P,Xe=new ft,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function At(){return L===null?q:1}let C=n;function $t(S,F){return t.getContext(S,F)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r172"),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",xe,!1),C===null){const F="webgl2";if(C=$t(F,S),C===null)throw $t(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Oe,je,Ae,at,Ie,E,M,G,ne,se,J,De,_e,be,dt,le,Te,ke,Ve,Ee,ot,Qe,Rt,U;function me(){Oe=new Pm(C),Oe.init(),Qe=new f_(C,Oe),je=new Em(C,Oe,e,Qe),Ae=new u_(C,Oe),je.reverseDepthBuffer&&u&&Ae.buffers.depth.setReversed(!0),at=new Nm(C),Ie=new Qg,E=new h_(C,Oe,Ae,Ie,je,Qe,at),M=new Am(v),G=new Im(v),ne=new Mf(C),Rt=new bm(C,ne),se=new Lm(C,ne,at,Rt),J=new Fm(C,se,ne,at),Ve=new Um(C,je,E),le=new wm(Ie),De=new Kg(v,M,G,Oe,je,Rt,le),_e=new y_(v,Ie),be=new e_,dt=new a_(Oe),ke=new Sm(v,M,G,Ae,J,f,l),Te=new c_(v,J,je),U=new M_(C,at,je,Ae),Ee=new Tm(C,Oe,at),ot=new Dm(C,Oe,at),at.programs=De.programs,v.capabilities=je,v.extensions=Oe,v.properties=Ie,v.renderLists=be,v.shadowMap=Te,v.state=Ae,v.info=at}me();const K=new x_(v,C);this.xr=K,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const S=Oe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=Oe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(H,te,!1))},this.getSize=function(S){return S.set(H,te)},this.setSize=function(S,F,W=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,te=F,t.width=Math.floor(S*q),t.height=Math.floor(F*q),W===!0&&(t.style.width=S+"px",t.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(H*q,te*q).floor()},this.setDrawingBufferSize=function(S,F,W){H=S,te=F,q=W,t.width=Math.floor(S*W),t.height=Math.floor(F*W),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(X)},this.setViewport=function(S,F,W,j){S.isVector4?X.set(S.x,S.y,S.z,S.w):X.set(S,F,W,j),Ae.viewport(I.copy(X).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(Q)},this.setScissor=function(S,F,W,j){S.isVector4?Q.set(S.x,S.y,S.z,S.w):Q.set(S,F,W,j),Ae.scissor(O.copy(Q).multiplyScalar(q).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(S){Ae.setScissorTest(re=S)},this.setOpaqueSort=function(S){k=S},this.setTransparentSort=function(S){z=S},this.getClearColor=function(S){return S.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(S=!0,F=!0,W=!0){let j=0;if(S){let B=!1;if(L!==null){const oe=L.texture.format;B=oe===1033||oe===1031||oe===1029}if(B){const oe=L.texture.type,ge=oe===1009||oe===1014||oe===1012||oe===1020||oe===1017||oe===1018,Se=ke.getClearColor(),we=ke.getClearAlpha(),We=Se.r,qe=Se.g,Ue=Se.b;ge?(m[0]=We,m[1]=qe,m[2]=Ue,m[3]=we,C.clearBufferuiv(C.COLOR,0,m)):(_[0]=We,_[1]=qe,_[2]=Ue,_[3]=we,C.clearBufferiv(C.COLOR,0,_))}else j|=C.COLOR_BUFFER_BIT}F&&(j|=C.DEPTH_BUFFER_BIT),W&&(j|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ke.dispose(),be.dispose(),dt.dispose(),Ie.dispose(),M.dispose(),G.dispose(),J.dispose(),Rt.dispose(),U.dispose(),De.dispose(),K.dispose(),K.removeEventListener("sessionstart",Pu),K.removeEventListener("sessionend",Lu),is.stop()};function ie(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const S=at.autoReset,F=Te.enabled,W=Te.autoUpdate,j=Te.needsUpdate,B=Te.type;me(),at.autoReset=S,Te.enabled=F,Te.autoUpdate=W,Te.needsUpdate=j,Te.type=B}function xe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ye(S){const F=S.target;F.removeEventListener("dispose",Ye),Ft(F)}function Ft(S){nn(S),Ie.remove(S)}function nn(S){const F=Ie.get(S).programs;F!==void 0&&(F.forEach(function(W){De.releaseProgram(W)}),S.isShaderMaterial&&De.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,W,j,B,oe){F===null&&(F=st);const ge=B.isMesh&&B.matrixWorld.determinant()<0,Se=Wx(S,F,W,j,B);Ae.setMaterial(j,ge);let we=W.index,We=1;if(j.wireframe===!0){if(we=se.getWireframeAttribute(W),we===void 0)return;We=2}const qe=W.drawRange,Ue=W.attributes.position;let ut=qe.start*We,_t=(qe.start+qe.count)*We;oe!==null&&(ut=Math.max(ut,oe.start*We),_t=Math.min(_t,(oe.start+oe.count)*We)),we!==null?(ut=Math.max(ut,0),_t=Math.min(_t,we.count)):Ue!=null&&(ut=Math.max(ut,0),_t=Math.min(_t,Ue.count));const Gt=_t-ut;if(Gt<0||Gt===1/0)return;Rt.setup(B,j,Se,W,we);let Bt,ht=Ee;if(we!==null&&(Bt=ne.get(we),ht=ot,ht.setIndex(Bt)),B.isMesh)j.wireframe===!0?(Ae.setLineWidth(j.wireframeLinewidth*At()),ht.setMode(C.LINES)):ht.setMode(C.TRIANGLES);else if(B.isLine){let Fe=j.linewidth;Fe===void 0&&(Fe=1),Ae.setLineWidth(Fe*At()),B.isLineSegments?ht.setMode(C.LINES):B.isLineLoop?ht.setMode(C.LINE_LOOP):ht.setMode(C.LINE_STRIP)}else B.isPoints?ht.setMode(C.POINTS):B.isSprite&&ht.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ht.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Oe.get("WEBGL_multi_draw"))ht.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Fe=B._multiDrawStarts,Qt=B._multiDrawCounts,xt=B._multiDrawCount,Un=we?ne.get(we).bytesPerElement:1,Ys=Ie.get(j).currentProgram.getUniforms();for(let _n=0;_n<xt;_n++)Ys.setValue(C,"_gl_DrawID",_n),ht.render(Fe[_n]/Un,Qt[_n])}else if(B.isInstancedMesh)ht.renderInstances(ut,Gt,B.count);else if(W.isInstancedBufferGeometry){const Fe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Qt=Math.min(W.instanceCount,Fe);ht.renderInstances(ut,Gt,Qt)}else ht.render(ut,Gt)};function Mt(S,F,W){S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=1,S.needsUpdate=!0,Qa(S,F,W),S.side=0,S.needsUpdate=!0,Qa(S,F,W),S.side=2):Qa(S,F,W)}this.compile=function(S,F,W=null){W===null&&(W=S),p=dt.get(W),p.init(F),y.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),S!==W&&S.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const j=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const oe=B.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){const Se=oe[ge];Mt(Se,W,B),j.add(Se)}else Mt(oe,W,B),j.add(oe)}),y.pop(),p=null,j},this.compileAsync=function(S,F,W=null){const j=this.compile(S,F,W);return new Promise(B=>{function oe(){if(j.forEach(function(ge){Ie.get(ge).currentProgram.isReady()&&j.delete(ge)}),j.size===0){B(S);return}setTimeout(oe,10)}Oe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Nn=null;function gi(S){Nn&&Nn(S)}function Pu(){is.stop()}function Lu(){is.start()}const is=new Qc;is.setAnimationLoop(gi),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(S){Nn=S,K.setAnimationLoop(S),S===null?is.stop():is.start()},K.addEventListener("sessionstart",Pu),K.addEventListener("sessionend",Lu),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,F,L),p=dt.get(S,y.length),p.init(F),y.push(p),he.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),N.setFromProjectionMatrix(he),$=this.localClippingEnabled,V=le.init(this.clippingPlanes,$),g=be.get(S,x.length),g.init(),x.push(g),K.enabled===!0&&K.isPresenting===!0){const oe=v.xr.getDepthSensingMesh();oe!==null&&Ol(oe,F,-1/0,v.sortObjects)}Ol(S,F,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(k,z),Pe=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Pe&&ke.addToRenderList(g,S),this.info.render.frame++,V===!0&&le.beginShadows();const W=p.state.shadowsArray;Te.render(W,S,F),V===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=g.opaque,B=g.transmissive;if(p.setupLights(),F.isArrayCamera){const oe=F.cameras;if(B.length>0)for(let ge=0,Se=oe.length;ge<Se;ge++){const we=oe[ge];Nu(j,B,S,we)}Pe&&ke.render(S);for(let ge=0,Se=oe.length;ge<Se;ge++){const we=oe[ge];Du(g,S,we,we.viewport)}}else B.length>0&&Nu(j,B,S,F),Pe&&ke.render(S),Du(g,S,F);L!==null&&R===0&&(E.updateMultisampleRenderTarget(L),E.updateRenderTargetMipmap(L)),S.isScene===!0&&S.onAfterRender(v,S,F),Rt.resetDefaultState(),T=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],V===!0&&le.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Ol(S,F,W,j){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||N.intersectsSprite(S)){j&&Xe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(he);const ge=J.update(S),Se=S.material;Se.visible&&g.push(S,ge,Se,W,Xe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||N.intersectsObject(S))){const ge=J.update(S),Se=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xe.copy(S.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Xe.copy(ge.boundingSphere.center)),Xe.applyMatrix4(S.matrixWorld).applyMatrix4(he)),Array.isArray(Se)){const we=ge.groups;for(let We=0,qe=we.length;We<qe;We++){const Ue=we[We],ut=Se[Ue.materialIndex];ut&&ut.visible&&g.push(S,ge,ut,W,Xe.z,Ue)}}else Se.visible&&g.push(S,ge,Se,W,Xe.z,null)}}const oe=S.children;for(let ge=0,Se=oe.length;ge<Se;ge++)Ol(oe[ge],F,W,j)}function Du(S,F,W,j){const B=S.opaque,oe=S.transmissive,ge=S.transparent;p.setupLightsView(W),V===!0&&le.setGlobalState(v.clippingPlanes,W),j&&Ae.viewport(I.copy(j)),B.length>0&&Ka(B,F,W),oe.length>0&&Ka(oe,F,W),ge.length>0&&Ka(ge,F,W),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Nu(S,F,W,j){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Rn(1,1,{generateMipmaps:!0,type:Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));const oe=p.state.transmissionRenderTarget[j.id],ge=j.viewport||I;oe.setSize(ge.z*v.transmissionResolutionScale,ge.w*v.transmissionResolutionScale);const Se=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(Z),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Pe&&ke.render(W);const we=v.toneMapping;v.toneMapping=0;const We=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),V===!0&&le.setGlobalState(v.clippingPlanes,j),Ka(S,W,j),E.updateMultisampleRenderTarget(oe),E.updateRenderTargetMipmap(oe),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ue=0,ut=F.length;Ue<ut;Ue++){const _t=F[Ue],Gt=_t.object,Bt=_t.geometry,ht=_t.material,Fe=_t.group;if(ht.side===2&&Gt.layers.test(j.layers)){const Qt=ht.side;ht.side=1,ht.needsUpdate=!0,Uu(Gt,W,j,Bt,ht,Fe),ht.side=Qt,ht.needsUpdate=!0,qe=!0}}qe===!0&&(E.updateMultisampleRenderTarget(oe),E.updateRenderTargetMipmap(oe))}v.setRenderTarget(Se),v.setClearColor(Z,Y),We!==void 0&&(j.viewport=We),v.toneMapping=we}function Ka(S,F,W){const j=F.isScene===!0?F.overrideMaterial:null;for(let B=0,oe=S.length;B<oe;B++){const ge=S[B],Se=ge.object,we=ge.geometry,We=j===null?ge.material:j,qe=ge.group;Se.layers.test(W.layers)&&Uu(Se,F,W,we,We,qe)}}function Uu(S,F,W,j,B,oe){S.onBeforeRender(v,F,W,j,B,oe),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(v,F,W,j,S,oe),B.transparent===!0&&B.side===2&&B.forceSinglePass===!1?(B.side=1,B.needsUpdate=!0,v.renderBufferDirect(W,F,j,B,S,oe),B.side=0,B.needsUpdate=!0,v.renderBufferDirect(W,F,j,B,S,oe),B.side=2):v.renderBufferDirect(W,F,j,B,S,oe),S.onAfterRender(v,F,W,j,B,oe)}function Qa(S,F,W){F.isScene!==!0&&(F=st);const j=Ie.get(S),B=p.state.lights,oe=p.state.shadowsArray,ge=B.state.version,Se=De.getParameters(S,B.state,oe,F,W),we=De.getProgramCacheKey(Se);let We=j.programs;j.environment=S.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(S.isMeshStandardMaterial?G:M).get(S.envMap||j.environment),j.envMapRotation=j.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,We===void 0&&(S.addEventListener("dispose",Ye),We=new Map,j.programs=We);let qe=We.get(we);if(qe!==void 0){if(j.currentProgram===qe&&j.lightsStateVersion===ge)return Bu(S,Se),qe}else Se.uniforms=De.getUniforms(S),S.onBeforeCompile(Se,v),qe=De.acquireProgram(Se,we),We.set(we,qe),j.uniforms=Se.uniforms;const Ue=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ue.clippingPlanes=le.uniform),Bu(S,Se),j.needsLights=qx(S),j.lightsStateVersion=ge,j.needsLights&&(Ue.ambientLightColor.value=B.state.ambient,Ue.lightProbe.value=B.state.probe,Ue.directionalLights.value=B.state.directional,Ue.directionalLightShadows.value=B.state.directionalShadow,Ue.spotLights.value=B.state.spot,Ue.spotLightShadows.value=B.state.spotShadow,Ue.rectAreaLights.value=B.state.rectArea,Ue.ltc_1.value=B.state.rectAreaLTC1,Ue.ltc_2.value=B.state.rectAreaLTC2,Ue.pointLights.value=B.state.point,Ue.pointLightShadows.value=B.state.pointShadow,Ue.hemisphereLights.value=B.state.hemi,Ue.directionalShadowMap.value=B.state.directionalShadowMap,Ue.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ue.spotShadowMap.value=B.state.spotShadowMap,Ue.spotLightMatrix.value=B.state.spotLightMatrix,Ue.spotLightMap.value=B.state.spotLightMap,Ue.pointShadowMap.value=B.state.pointShadowMap,Ue.pointShadowMatrix.value=B.state.pointShadowMatrix),j.currentProgram=qe,j.uniformsList=null,qe}function Fu(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=ya.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function Bu(S,F){const W=Ie.get(S);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function Wx(S,F,W,j,B){F.isScene!==!0&&(F=st),E.resetTextureUnits();const oe=F.fog,ge=j.isMeshStandardMaterial?F.environment:null,Se=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:sn,we=(j.isMeshStandardMaterial?G:M).get(j.envMap||ge),We=j.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qe=!!W.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ue=!!W.morphAttributes.position,ut=!!W.morphAttributes.normal,_t=!!W.morphAttributes.color;let Gt=0;j.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Gt=v.toneMapping);const Bt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=Bt!==void 0?Bt.length:0,Fe=Ie.get(j),Qt=p.state.lights;if(V===!0&&($===!0||S!==b)){const dn=S===b&&j.id===T;le.setState(j,S,dn)}let xt=!1;j.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Qt.state.version||Fe.outputColorSpace!==Se||B.isBatchedMesh&&Fe.batching===!1||!B.isBatchedMesh&&Fe.batching===!0||B.isBatchedMesh&&Fe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Fe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Fe.instancing===!1||!B.isInstancedMesh&&Fe.instancing===!0||B.isSkinnedMesh&&Fe.skinning===!1||!B.isSkinnedMesh&&Fe.skinning===!0||B.isInstancedMesh&&Fe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Fe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Fe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Fe.instancingMorph===!1&&B.morphTexture!==null||Fe.envMap!==we||j.fog===!0&&Fe.fog!==oe||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==le.numPlanes||Fe.numIntersection!==le.numIntersection)||Fe.vertexAlphas!==We||Fe.vertexTangents!==qe||Fe.morphTargets!==Ue||Fe.morphNormals!==ut||Fe.morphColors!==_t||Fe.toneMapping!==Gt||Fe.morphTargetsCount!==ht)&&(xt=!0):(xt=!0,Fe.__version=j.version);let Un=Fe.currentProgram;xt===!0&&(Un=Qa(j,F,B));let Ys=!1,_n=!1,Ur=!1;const Pt=Un.getUniforms(),Tn=Fe.uniforms;if(Ae.useProgram(Un.program)&&(Ys=!0,_n=!0,Ur=!0),j.id!==T&&(T=j.id,_n=!0),Ys||b!==S){Ae.buffers.depth.getReversed()?(ee.copy(S.projectionMatrix),ih(ee),sh(ee),Pt.setValue(C,"projectionMatrix",ee)):Pt.setValue(C,"projectionMatrix",S.projectionMatrix),Pt.setValue(C,"viewMatrix",S.matrixWorldInverse);const pn=Pt.map.cameraPosition;pn!==void 0&&pn.setValue(C,Ce.setFromMatrixPosition(S.matrixWorld)),je.logarithmicDepthBuffer&&Pt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Pt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,_n=!0,Ur=!0)}if(B.isSkinnedMesh){Pt.setOptional(C,B,"bindMatrix"),Pt.setOptional(C,B,"bindMatrixInverse");const dn=B.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Pt.setValue(C,"boneTexture",dn.boneTexture,E))}B.isBatchedMesh&&(Pt.setOptional(C,B,"batchingTexture"),Pt.setValue(C,"batchingTexture",B._matricesTexture,E),Pt.setOptional(C,B,"batchingIdTexture"),Pt.setValue(C,"batchingIdTexture",B._indirectTexture,E),Pt.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&Pt.setValue(C,"batchingColorTexture",B._colorsTexture,E));const En=W.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&Ve.update(B,W,Un),(_n||Fe.receiveShadow!==B.receiveShadow)&&(Fe.receiveShadow=B.receiveShadow,Pt.setValue(C,"receiveShadow",B.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Tn.envMap.value=we,Tn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(Tn.envMapIntensity.value=F.environmentIntensity),_n&&(Pt.setValue(C,"toneMappingExposure",v.toneMappingExposure),Fe.needsLights&&Xx(Tn,Ur),oe&&j.fog===!0&&_e.refreshFogUniforms(Tn,oe),_e.refreshMaterialUniforms(Tn,j,q,te,p.state.transmissionRenderTarget[S.id]),ya.upload(C,Fu(Fe),Tn,E)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ya.upload(C,Fu(Fe),Tn,E),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Pt.setValue(C,"center",B.center),Pt.setValue(C,"modelViewMatrix",B.modelViewMatrix),Pt.setValue(C,"normalMatrix",B.normalMatrix),Pt.setValue(C,"modelMatrix",B.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const dn=j.uniformsGroups;for(let pn=0,kl=dn.length;pn<kl;pn++){const ss=dn[pn];U.update(ss,Un),U.bind(ss,Un)}}return Un}function Xx(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function qx(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(S,F,W){Ie.get(S.texture).__webglTexture=F,Ie.get(S.depthTexture).__webglTexture=W;const j=Ie.get(S);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=W===void 0,j.__autoAllocateDepthBuffer||Oe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){const W=Ie.get(S);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const jx=C.createFramebuffer();this.setRenderTarget=function(S,F=0,W=0){L=S,A=F,R=W;let j=!0,B=null,oe=!1,ge=!1;if(S){const we=Ie.get(S);if(we.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(C.FRAMEBUFFER,null),j=!1;else if(we.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(we.__hasExternalTextures)E.rebindTextures(S,Ie.get(S.texture).__webglTexture,Ie.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ue=S.depthTexture;if(we.__boundDepthTexture!==Ue){if(Ue!==null&&Ie.has(Ue)&&(S.width!==Ue.image.width||S.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}const We=S.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(ge=!0);const qe=Ie.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qe[F])?B=qe[F][W]:B=qe[F],oe=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?B=Ie.get(S).__webglMultisampledFramebuffer:Array.isArray(qe)?B=qe[W]:B=qe,I.copy(S.viewport),O.copy(S.scissor),D=S.scissorTest}else I.copy(X).multiplyScalar(q).floor(),O.copy(Q).multiplyScalar(q).floor(),D=re;if(W!==0&&(B=jx),Ae.bindFramebuffer(C.FRAMEBUFFER,B)&&j&&Ae.drawBuffers(S,B),Ae.viewport(I),Ae.scissor(O),Ae.setScissorTest(D),oe){const we=Ie.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,W)}else if(ge){const we=Ie.get(S.texture),We=F;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,we.__webglTexture,W,We)}else if(S!==null&&W!==0){const we=Ie.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,we.__webglTexture,W)}T=-1},this.readRenderTargetPixels=function(S,F,W,j,B,oe,ge){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge]),Se){Ae.bindFramebuffer(C.FRAMEBUFFER,Se);try{const we=S.texture,We=we.format,qe=we.type;if(!je.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-j&&W>=0&&W<=S.height-B&&C.readPixels(F,W,j,B,Qe.convert(We),Qe.convert(qe),oe)}finally{const we=L!==null?Ie.get(L).__webglFramebuffer:null;Ae.bindFramebuffer(C.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(S,F,W,j,B,oe,ge){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ge!==void 0&&(Se=Se[ge]),Se){const we=S.texture,We=we.format,qe=we.type;if(!je.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-j&&W>=0&&W<=S.height-B){Ae.bindFramebuffer(C.FRAMEBUFFER,Se);const Ue=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ue),C.bufferData(C.PIXEL_PACK_BUFFER,oe.byteLength,C.STREAM_READ),C.readPixels(F,W,j,B,Qe.convert(We),Qe.convert(qe),0);const ut=L!==null?Ie.get(L).__webglFramebuffer:null;Ae.bindFramebuffer(C.FRAMEBUFFER,ut);const _t=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await nh(C,_t,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ue),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,oe),C.deleteBuffer(Ue),C.deleteSync(_t),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,W=0){S.isTexture!==!0&&(os("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);const j=Math.pow(2,-W),B=Math.floor(S.image.width*j),oe=Math.floor(S.image.height*j),ge=F!==null?F.x:0,Se=F!==null?F.y:0;E.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,ge,Se,B,oe),Ae.unbindTexture()};const Zx=C.createFramebuffer(),$x=C.createFramebuffer();this.copyTextureToTexture=function(S,F,W=null,j=null,B=0,oe=null){S.isTexture!==!0&&(os("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,S=arguments[1],F=arguments[2],oe=arguments[3]||0,W=null),oe===null&&(B!==0?(os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=B,B=0):oe=0);let ge,Se,we,We,qe,Ue,ut,_t,Gt;const Bt=S.isCompressedTexture?S.mipmaps[oe]:S.image;if(W!==null)ge=W.max.x-W.min.x,Se=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,We=W.min.x,qe=W.min.y,Ue=W.isBox3?W.min.z:0;else{const En=Math.pow(2,-B);ge=Math.floor(Bt.width*En),Se=Math.floor(Bt.height*En),S.isDataArrayTexture?we=Bt.depth:S.isData3DTexture?we=Math.floor(Bt.depth*En):we=1,We=0,qe=0,Ue=0}j!==null?(ut=j.x,_t=j.y,Gt=j.z):(ut=0,_t=0,Gt=0);const ht=Qe.convert(F.format),Fe=Qe.convert(F.type);let Qt;F.isData3DTexture?(E.setTexture3D(F,0),Qt=C.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(E.setTexture2DArray(F,0),Qt=C.TEXTURE_2D_ARRAY):(E.setTexture2D(F,0),Qt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,F.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,F.unpackAlignment);const xt=C.getParameter(C.UNPACK_ROW_LENGTH),Un=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ys=C.getParameter(C.UNPACK_SKIP_PIXELS),_n=C.getParameter(C.UNPACK_SKIP_ROWS),Ur=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Bt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Bt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,We),C.pixelStorei(C.UNPACK_SKIP_ROWS,qe),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ue);const Pt=S.isDataArrayTexture||S.isData3DTexture,Tn=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const En=Ie.get(S),dn=Ie.get(F),pn=Ie.get(En.__renderTarget),kl=Ie.get(dn.__renderTarget);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,pn.__webglFramebuffer),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,kl.__webglFramebuffer);for(let ss=0;ss<we;ss++)Pt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ie.get(S).__webglTexture,B,Ue+ss),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ie.get(F).__webglTexture,oe,Gt+ss)),C.blitFramebuffer(We,qe,ge,Se,ut,_t,ge,Se,C.DEPTH_BUFFER_BIT,C.NEAREST);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Ie.has(S)){const En=Ie.get(S),dn=Ie.get(F);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,Zx),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,$x);for(let pn=0;pn<we;pn++)Pt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,En.__webglTexture,B,Ue+pn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,En.__webglTexture,B),Tn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,dn.__webglTexture,oe,Gt+pn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,dn.__webglTexture,oe),B!==0?C.blitFramebuffer(We,qe,ge,Se,ut,_t,ge,Se,C.COLOR_BUFFER_BIT,C.NEAREST):Tn?C.copyTexSubImage3D(Qt,oe,ut,_t,Gt+pn,We,qe,ge,Se):C.copyTexSubImage2D(Qt,oe,ut,_t,We,qe,ge,Se);Ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Tn?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Qt,oe,ut,_t,Gt,ge,Se,we,ht,Fe,Bt.data):F.isCompressedArrayTexture?C.compressedTexSubImage3D(Qt,oe,ut,_t,Gt,ge,Se,we,ht,Bt.data):C.texSubImage3D(Qt,oe,ut,_t,Gt,ge,Se,we,ht,Fe,Bt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,oe,ut,_t,ge,Se,ht,Fe,Bt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,oe,ut,_t,Bt.width,Bt.height,ht,Bt.data):C.texSubImage2D(C.TEXTURE_2D,oe,ut,_t,ge,Se,ht,Fe,Bt);C.pixelStorei(C.UNPACK_ROW_LENGTH,xt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Un),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ys),C.pixelStorei(C.UNPACK_SKIP_ROWS,_n),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ur),oe===0&&F.generateMipmaps&&C.generateMipmap(Qt),Ae.unbindTexture()},this.copyTextureToTexture3D=function(S,F,W=null,j=null,B=0){return S.isTexture!==!0&&(os("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,j=arguments[1]||null,S=arguments[2],F=arguments[3],B=arguments[4]||0),os('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,W,j,B)},this.initRenderTarget=function(S){Ie.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),Ae.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,Ae.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}class b_{constructor(e=window){Le(this,"target");Le(this,"state",{left:!1,right:!1,up:!1,down:!1,primary:!1,secondary:!1,dodge:!1,pointerX:0,pointerY:0,pointerDown:!1});Le(this,"buffers",new Map);Le(this,"coyoteUntil",0);Le(this,"onKeyDown",e=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault(),this.setKey(e.code,!0)});Le(this,"onKeyUp",e=>{this.setKey(e.code,!1)});Le(this,"onBlur",()=>{this.state.left=!1,this.state.right=!1,this.state.up=!1,this.state.down=!1,this.state.primary=!1,this.state.secondary=!1,this.state.dodge=!1,this.state.pointerDown=!1});Le(this,"onPointerMove",e=>{if(!(this.target instanceof HTMLElement))return;const t=this.target.getBoundingClientRect();this.state.pointerX=e.clientX-t.left,this.state.pointerY=e.clientY-t.top});Le(this,"onPointerDown",e=>{this.onPointerMove(e),this.state.pointerDown=!0,this.bufferAction("primary",140)});Le(this,"onPointerUp",()=>{this.state.pointerDown=!1});this.target=e,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),e instanceof HTMLElement&&(e.addEventListener("pointermove",this.onPointerMove),e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointerup",this.onPointerUp))}setKey(e,t){(e==="ArrowLeft"||e==="KeyA")&&(this.state.left=t),(e==="ArrowRight"||e==="KeyD")&&(this.state.right=t),(e==="ArrowUp"||e==="KeyW")&&(this.state.up=t,t&&this.bufferAction("jump",140)),(e==="ArrowDown"||e==="KeyS")&&(this.state.down=t),(e==="Space"||e==="KeyJ")&&(this.state.primary=t,t&&(this.bufferAction("primary",140),this.bufferAction("jump",140))),(e==="KeyK"||e==="KeyE")&&(this.state.secondary=t,t&&this.bufferAction("secondary",140)),(e==="ShiftLeft"||e==="ShiftRight"||e==="KeyL")&&(this.state.dodge=t,t&&this.bufferAction("dodge",140))}pollGamepad(){if(typeof navigator>"u"||!navigator.getGamepads)return;const e=navigator.getGamepads()[0];if(!e)return;const t=e.axes[0]??0,n=e.axes[1]??0;Math.abs(t)>.25&&(this.state.left=t<-.25,this.state.right=t>.25),Math.abs(n)>.25&&(this.state.up=n<-.25,this.state.down=n>.25),e.buttons[0]?.pressed&&this.bufferAction("jump",120),e.buttons[2]?.pressed&&this.bufferAction("primary",120)}bufferAction(e,t=140){this.buffers.set(e,performance.now()+t)}consumeBuffered(e){const t=this.buffers.get(e)??0;return performance.now()<=t?(this.buffers.delete(e),!0):!1}markGrounded(e=110){this.coyoteUntil=performance.now()+e}canCoyoteJump(){return performance.now()<=this.coyoteUntil}destroy(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),this.target instanceof HTMLElement&&(this.target.removeEventListener("pointermove",this.onPointerMove),this.target.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointerup",this.onPointerUp))}}class wd{constructor(e){Le(this,"onChange");Le(this,"tier","high");Le(this,"dpr",Math.min(typeof window<"u"&&window.devicePixelRatio||1,1.5));Le(this,"samples",[]);Le(this,"lastAdjustAt",0);this.onChange=e}recordFrame(e){if(!Number.isFinite(e)||e<=0||e>250)return;this.samples.push(e),this.samples.length>180&&this.samples.shift();const t=performance.now();if(this.samples.length>=45&&t-this.lastAdjustAt>2500){const n=this.getStats(),s=Math.min(window.devicePixelRatio||1,1.5);let r=this.tier,a=this.dpr;n.p95Ms>20.5?(this.lastAdjustAt=t,this.tier==="high"?(r="medium",a=Math.min(s,1)):this.tier==="medium"&&(r="low",a=.75)):n.p95Ms<13&&this.tier!=="high"&&t-this.lastAdjustAt>6e3&&(this.lastAdjustAt=t,this.tier==="low"?(r="medium",a=Math.min(s,1)):(r="high",a=s)),(r!==this.tier||a!==this.dpr)&&(this.tier=r,this.dpr=a,this.onChange?.(this.tier,this.dpr))}}getStats(){if(this.samples.length===0)return{tier:this.tier,dpr:this.dpr,p50Ms:16.7,p95Ms:16.7,p99Ms:16.7,samples:0};const e=[...this.samples].sort((n,s)=>n-s),t=n=>Math.round((e[Math.min(e.length-1,Math.floor(e.length*n))]??16.7)*10)/10;return{tier:this.tier,dpr:this.dpr,p50Ms:t(.5),p95Ms:t(.95),p99Ms:t(.99),samples:e.length}}}class T_{constructor(e,t,n,s=new wd){Le(this,"stepSec");Le(this,"onStep");Le(this,"onRender");Le(this,"quality");Le(this,"rafId",null);Le(this,"lastTime",0);Le(this,"accum",0);Le(this,"hitStopSec",0);Le(this,"running",!1);this.stepSec=e,this.onStep=t,this.onRender=n,this.quality=s}triggerHitStop(e){this.hitStopSec=Math.max(this.hitStopSec,e/1e3)}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now();const e=t=>{if(!this.running)return;this.rafId=requestAnimationFrame(e);const n=Math.max(0,t-this.lastTime);if(this.lastTime=t,document.hidden)return;this.quality.recordFrame(n);const s=Math.min(.08,n/1e3);if(this.hitStopSec>0){this.hitStopSec=Math.max(0,this.hitStopSec-s),this.onRender(0,n);return}this.accum+=s;let r=0;for(;this.accum>=this.stepSec&&r<4;)this.onStep(this.stepSec),this.accum-=this.stepSec,r++;this.onRender(this.accum/this.stepSec,n)};this.rafId=requestAnimationFrame(e)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}}const E_=[{id:"gg",label:"Good game!"},{id:"nice",label:"Nice move!"},{id:"close",label:"So close!"},{id:"go",label:"Let’s go!"},{id:"oops",label:"Whoops!"},{id:"wave",label:"Hi team!"}];class w_{constructor(e,t,n="#2563eb"){Le(this,"root");Le(this,"loaderEl");Le(this,"loaderBar");Le(this,"loaderText");Le(this,"qBannerEl");Le(this,"qPromptEl");Le(this,"qChoicesEl");Le(this,"tutorialEl");Le(this,"emoteBarEl");Le(this,"toastEl");Le(this,"toastTimer",null);Le(this,"onChoiceClick",null);const s=document.createElement("style");s.textContent=`
      .gk-root { position: fixed; inset: 0; pointer-events: none; z-index: 40; font-family: 'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif; color: #f8fafc; }
      .gk-loader { position: fixed; inset: 0; background: #0b1224; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; z-index: 90; pointer-events: auto; transition: opacity 240ms ease; }
      .gk-loader.done { opacity: 0; pointer-events: none; }
      .gk-ltitle { font-size: 26px; font-weight: 900; letter-spacing: -0.02em; }
      .gk-ltrack { width: 260px; height: 10px; border-radius: 99px; background: rgba(255,255,255,0.14); overflow: hidden; }
      .gk-lfill { height: 100%; width: 12%; background: ${n}; transition: width 160ms ease; }
      .gk-lsub { font-size: 13px; color: #94a3b8; font-weight: 600; }
      .gk-qwrap { position: fixed; top: 56px; left: 50%; transform: translateX(-50%); width: min(680px, calc(100% - 28px)); background: rgba(11, 18, 36, 0.92); border: 2px solid ${n}; border-radius: 16px; padding: 12px 16px; box-shadow: 0 12px 32px rgba(0,0,0,0.45); display: none; pointer-events: auto; }
      .gk-qwrap.open { display: block; }
      .gk-qprompt { font-size: 17px; font-weight: 800; line-height: 1.3; color: #ffffff; text-align: center; }
      .gk-qchoices { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-top: 10px; }
      .gk-qbtn { cursor: pointer; background: rgba(255,255,255,0.1); border: 1.5px solid rgba(255,255,255,0.22); color: #ffffff; border-radius: 10px; padding: 8px 10px; font-size: 14px; font-weight: 700; text-align: left; display: flex; align-items: center; gap: 8px; transition: background 120ms ease, transform 100ms ease; }
      .gk-qbtn:hover { background: rgba(255,255,255,0.2); transform: translateY(-1px); }
      .gk-qkey { display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 6px; background: ${n}; color: #fff; font-size: 12px; font-weight: 900; flex-shrink: 0; }
      .gk-tut { position: fixed; bottom: 20%; left: 50%; transform: translateX(-50%); background: rgba(15, 23, 42, 0.9); border: 1.5px solid rgba(255,255,255,0.24); border-radius: 12px; padding: 8px 16px; font-size: 13.5px; font-weight: 700; color: #f8fafc; box-shadow: 0 6px 20px rgba(0,0,0,0.35); display: none; max-width: 92%; text-align: center; }
      .gk-tut.open { display: block; }
      .gk-emotes { position: fixed; bottom: 14px; left: 50%; transform: translateX(-50%); display: none; gap: 6px; pointer-events: auto; background: rgba(15,23,42,0.86); padding: 6px 10px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.18); }
      .gk-emotes.open { display: flex; }
      .gk-ebtn { cursor: pointer; border: none; background: rgba(255,255,255,0.12); color: #fff; font-size: 11.5px; font-weight: 800; padding: 5px 10px; border-radius: 999px; }
      .gk-ebtn:hover { background: ${n}; }
      .gk-toast { position: fixed; top: 14px; left: 50%; transform: translate(-50%, -10px); opacity: 0; background: #16a34a; color: #fff; font-weight: 800; font-size: 13.5px; padding: 7px 16px; border-radius: 999px; box-shadow: 0 6px 20px rgba(0,0,0,0.35); transition: opacity 150ms ease, transform 150ms ease; }
      .gk-toast.show { opacity: 1; transform: translate(-50%, 0); }
    `,document.head.appendChild(s),this.root=document.createElement("div"),this.root.className="gk-root",this.loaderEl=document.createElement("div"),this.loaderEl.className="gk-loader",this.loaderEl.innerHTML=`<div class="gk-ltitle">${t}</div><div class="gk-ltrack"><div class="gk-lfill"></div></div><div class="gk-lsub">Loading assets...</div>`,this.loaderBar=this.loaderEl.querySelector(".gk-lfill"),this.loaderText=this.loaderEl.querySelector(".gk-lsub"),this.qBannerEl=document.createElement("div"),this.qBannerEl.className="gk-qwrap",this.qPromptEl=document.createElement("div"),this.qPromptEl.className="gk-qprompt",this.qChoicesEl=document.createElement("div"),this.qChoicesEl.className="gk-qchoices",this.qBannerEl.append(this.qPromptEl,this.qChoicesEl),this.tutorialEl=document.createElement("div"),this.tutorialEl.className="gk-tut",this.emoteBarEl=document.createElement("div"),this.emoteBarEl.className="gk-emotes",this.toastEl=document.createElement("div"),this.toastEl.className="gk-toast",this.root.append(this.loaderEl,this.qBannerEl,this.tutorialEl,this.emoteBarEl,this.toastEl),e.appendChild(this.root),window.addEventListener("keydown",r=>{if(!(!this.onChoiceClick||!this.qBannerEl.classList.contains("open"))&&r.key>="1"&&r.key<="4"){const a=Number(r.key)-1;this.onChoiceClick(a)}})}setLoadProgress(e,t="Loading..."){this.loaderBar.style.width=`${Math.max(5,Math.min(100,e))}%`,this.loaderText.textContent=t,e>=100&&this.loaderEl.classList.add("done")}showInlineQuestion(e,t,n){if(this.hideTutorial(),this.onChoiceClick=t,this.qPromptEl.textContent=n?.hint?`${e.prompt} — ${n.hint}`:e.prompt,this.qChoicesEl.innerHTML="",n?.showChoiceButtons!==!1){const s=["A","B","C","D"];e.choices.forEach((r,a)=>{const o=document.createElement("button");o.type="button",o.className="gk-qbtn",o.innerHTML=`<span class="gk-qkey">${s[a]??a+1}</span><span></span>`,o.querySelector("span:last-child").textContent=r,o.addEventListener("click",()=>t(a)),this.qChoicesEl.appendChild(o)})}this.qBannerEl.classList.add("open")}hideInlineQuestion(){this.onChoiceClick=null,this.qBannerEl.classList.remove("open")}showTutorial(e,t=e){this.tutorialEl.textContent=window.matchMedia("(pointer: coarse)").matches?t:e,this.tutorialEl.classList.add("open")}hideTutorial(){this.tutorialEl.classList.remove("open")}enableEmoteWheel(e){this.emoteBarEl.innerHTML="";for(const t of E_){const n=document.createElement("button");n.type="button",n.className="gk-ebtn",n.textContent=t.label,n.addEventListener("click",()=>e(t.id,t.label)),this.emoteBarEl.appendChild(n)}this.emoteBarEl.classList.add("open")}toast(e,t="#16a34a",n=1700){this.toastEl.textContent=e,this.toastEl.style.background=t,this.toastEl.classList.add("show"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("show")},n)}}var ct;(function(i){i.assertEqual=s=>{};function e(s){}i.assertIs=e;function t(s){throw new Error}i.assertNever=t,i.arrayToEnum=s=>{const r={};for(const a of s)r[a]=a;return r},i.getValidEnumValues=s=>{const r=i.objectKeys(s).filter(o=>typeof s[s[o]]!="number"),a={};for(const o of r)a[o]=s[o];return i.objectValues(a)},i.objectValues=s=>i.objectKeys(s).map(function(r){return s[r]}),i.objectKeys=typeof Object.keys=="function"?s=>Object.keys(s):s=>{const r=[];for(const a in s)Object.prototype.hasOwnProperty.call(s,a)&&r.push(a);return r},i.find=(s,r)=>{for(const a of s)if(r(a))return a},i.isInteger=typeof Number.isInteger=="function"?s=>Number.isInteger(s):s=>typeof s=="number"&&Number.isFinite(s)&&Math.floor(s)===s;function n(s,r=" | "){return s.map(a=>typeof a=="string"?`'${a}'`:a).join(r)}i.joinValues=n,i.jsonStringifyReplacer=(s,r)=>typeof r=="bigint"?r.toString():r})(ct||(ct={}));var Ad;(function(i){i.mergeShapes=(e,t)=>({...e,...t})})(Ad||(Ad={}));const ye=ct.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),Ei=i=>{switch(typeof i){case"undefined":return ye.undefined;case"string":return ye.string;case"number":return Number.isNaN(i)?ye.nan:ye.number;case"boolean":return ye.boolean;case"function":return ye.function;case"bigint":return ye.bigint;case"symbol":return ye.symbol;case"object":return Array.isArray(i)?ye.array:i===null?ye.null:i.then&&typeof i.then=="function"&&i.catch&&typeof i.catch=="function"?ye.promise:typeof Map<"u"&&i instanceof Map?ye.map:typeof Set<"u"&&i instanceof Set?ye.set:typeof Date<"u"&&i instanceof Date?ye.date:ye.object;default:return ye.unknown}},ae=ct.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class oi extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=n=>{this.issues=[...this.issues,n]},this.addIssues=(n=[])=>{this.issues=[...this.issues,...n]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(r){return r.message},n={_errors:[]},s=r=>{for(const a of r.issues)if(a.code==="invalid_union")a.unionErrors.map(s);else if(a.code==="invalid_return_type")s(a.returnTypeError);else if(a.code==="invalid_arguments")s(a.argumentsError);else if(a.path.length===0)n._errors.push(t(a));else{let o=n,l=0;for(;l<a.path.length;){const c=a.path[l];l===a.path.length-1?(o[c]=o[c]||{_errors:[]},o[c]._errors.push(t(a))):o[c]=o[c]||{_errors:[]},o=o[c],l++}}};return s(this),n}static assert(e){if(!(e instanceof oi))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,ct.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},n=[];for(const s of this.issues)if(s.path.length>0){const r=s.path[0];t[r]=t[r]||[],t[r].push(e(s))}else n.push(e(s));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}}oi.create=i=>new oi(i);const jo=(i,e)=>{let t;switch(i.code){case ae.invalid_type:i.received===ye.undefined?t="Required":t=`Expected ${i.expected}, received ${i.received}`;break;case ae.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(i.expected,ct.jsonStringifyReplacer)}`;break;case ae.unrecognized_keys:t=`Unrecognized key(s) in object: ${ct.joinValues(i.keys,", ")}`;break;case ae.invalid_union:t="Invalid input";break;case ae.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${ct.joinValues(i.options)}`;break;case ae.invalid_enum_value:t=`Invalid enum value. Expected ${ct.joinValues(i.options)}, received '${i.received}'`;break;case ae.invalid_arguments:t="Invalid function arguments";break;case ae.invalid_return_type:t="Invalid function return type";break;case ae.invalid_date:t="Invalid date";break;case ae.invalid_string:typeof i.validation=="object"?"includes"in i.validation?(t=`Invalid input: must include "${i.validation.includes}"`,typeof i.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${i.validation.position}`)):"startsWith"in i.validation?t=`Invalid input: must start with "${i.validation.startsWith}"`:"endsWith"in i.validation?t=`Invalid input: must end with "${i.validation.endsWith}"`:ct.assertNever(i.validation):i.validation!=="regex"?t=`Invalid ${i.validation}`:t="Invalid";break;case ae.too_small:i.type==="array"?t=`Array must contain ${i.exact?"exactly":i.inclusive?"at least":"more than"} ${i.minimum} element(s)`:i.type==="string"?t=`String must contain ${i.exact?"exactly":i.inclusive?"at least":"over"} ${i.minimum} character(s)`:i.type==="number"?t=`Number must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${i.minimum}`:i.type==="bigint"?t=`Number must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${i.minimum}`:i.type==="date"?t=`Date must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(i.minimum))}`:t="Invalid input";break;case ae.too_big:i.type==="array"?t=`Array must contain ${i.exact?"exactly":i.inclusive?"at most":"less than"} ${i.maximum} element(s)`:i.type==="string"?t=`String must contain ${i.exact?"exactly":i.inclusive?"at most":"under"} ${i.maximum} character(s)`:i.type==="number"?t=`Number must be ${i.exact?"exactly":i.inclusive?"less than or equal to":"less than"} ${i.maximum}`:i.type==="bigint"?t=`BigInt must be ${i.exact?"exactly":i.inclusive?"less than or equal to":"less than"} ${i.maximum}`:i.type==="date"?t=`Date must be ${i.exact?"exactly":i.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(i.maximum))}`:t="Invalid input";break;case ae.custom:t="Invalid input";break;case ae.invalid_intersection_types:t="Intersection results could not be merged";break;case ae.not_multiple_of:t=`Number must be a multiple of ${i.multipleOf}`;break;case ae.not_finite:t="Number must be finite";break;default:t=e.defaultError,ct.assertNever(i)}return{message:t}};let A_=jo;function R_(){return A_}const C_=i=>{const{data:e,path:t,errorMaps:n,issueData:s}=i,r=[...t,...s.path||[]],a={...s,path:r};if(s.message!==void 0)return{...s,path:r,message:s.message};let o="";const l=n.filter(c=>!!c).slice().reverse();for(const c of l)o=c(a,{data:e,defaultError:o}).message;return{...s,path:r,message:o}};function pe(i,e){const t=R_(),n=C_({issueData:e,data:i.data,path:i.path,errorMaps:[i.common.contextualErrorMap,i.schemaErrorMap,t,t===jo?void 0:jo].filter(s=>!!s)});i.common.issues.push(n)}class cn{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const n=[];for(const s of t){if(s.status==="aborted")return ze;s.status==="dirty"&&e.dirty(),n.push(s.value)}return{status:e.value,value:n}}static async mergeObjectAsync(e,t){const n=[];for(const s of t){const r=await s.key,a=await s.value;n.push({key:r,value:a})}return cn.mergeObjectSync(e,n)}static mergeObjectSync(e,t){const n={};for(const s of t){const{key:r,value:a}=s;if(r.status==="aborted"||a.status==="aborted")return ze;r.status==="dirty"&&e.dirty(),a.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof a.value<"u"||s.alwaysSet)&&(n[r.value]=a.value)}return{status:e.value,value:n}}}const ze=Object.freeze({status:"aborted"}),_r=i=>({status:"dirty",value:i}),yn=i=>({status:"valid",value:i}),Rd=i=>i.status==="aborted",Cd=i=>i.status==="dirty",Fs=i=>i.status==="valid",Sa=i=>typeof Promise<"u"&&i instanceof Promise;var Re;(function(i){i.errToObj=e=>typeof e=="string"?{message:e}:e||{},i.toString=e=>typeof e=="string"?e:e?.message})(Re||(Re={}));class Hn{constructor(e,t,n,s){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=s}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const Id=(i,e)=>{if(Fs(e))return{success:!0,data:e.value};if(!i.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new oi(i.common.issues);return this._error=t,this._error}}};function $e(i){if(!i)return{};const{errorMap:e,invalid_type_error:t,required_error:n,description:s}=i;if(e&&(t||n))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:s}:{errorMap:(a,o)=>{const{message:l}=i;return a.code==="invalid_enum_value"?{message:l??o.defaultError}:typeof o.data>"u"?{message:l??n??o.defaultError}:a.code!=="invalid_type"?{message:o.defaultError}:{message:l??t??o.defaultError}},description:s}}class it{get description(){return this._def.description}_getType(e){return Ei(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Ei(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new cn,ctx:{common:e.parent.common,data:e.data,parsedType:Ei(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(Sa(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){const n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ei(e)},s=this._parseSync({data:e,path:n.path,parent:n});return Id(n,s)}"~validate"(e){const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ei(e)};if(!this["~standard"].async)try{const n=this._parseSync({data:e,path:[],parent:t});return Fs(n)?{value:n.value}:{issues:t.common.issues}}catch(n){n?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(n=>Fs(n)?{value:n.value}:{issues:t.common.issues})}async parseAsync(e,t){const n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){const n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ei(e)},s=this._parse({data:e,path:n.path,parent:n}),r=await(Sa(s)?s:Promise.resolve(s));return Id(n,r)}refine(e,t){const n=s=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(s):t;return this._refinement((s,r)=>{const a=e(s),o=()=>r.addIssue({code:ae.custom,...n(s)});return typeof Promise<"u"&&a instanceof Promise?a.then(l=>l?!0:(o(),!1)):a?!0:(o(),!1)})}refinement(e,t){return this._refinement((n,s)=>e(n)?!0:(s.addIssue(typeof t=="function"?t(n,s):t),!1))}_refinement(e){return new Zi({schema:this,typeName:He.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return di.create(this,this._def)}nullable(){return $i.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Gn.create(this)}promise(){return Ra.create(this,this._def)}or(e){return Ta.create([this,e],this._def)}and(e){return Ea.create(this,e,this._def)}transform(e){return new Zi({...$e(this._def),schema:this,typeName:He.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Ca({...$e(this._def),innerType:this,defaultValue:t,typeName:He.ZodDefault})}brand(){return new zd({typeName:He.ZodBranded,type:this,...$e(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new Ia({...$e(this._def),innerType:this,catchValue:t,typeName:He.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return nl.create(this,e)}readonly(){return Pa.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const I_=/^c[^\s-]{8,}$/i,P_=/^[0-9a-z]+$/,L_=/^[0-9A-HJKMNP-TV-Z]{26}$/i,D_=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,N_=/^[a-z0-9_-]{21}$/i,U_=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,F_=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,B_=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,O_="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let Zo;const k_=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,z_=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,H_=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,G_=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,V_=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,W_=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,Pd="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",X_=new RegExp(`^${Pd}$`);function Ld(i){let e="[0-5]\\d";i.precision?e=`${e}\\.\\d{${i.precision}}`:i.precision==null&&(e=`${e}(\\.\\d+)?`);const t=i.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function q_(i){return new RegExp(`^${Ld(i)}$`)}function j_(i){let e=`${Pd}T${Ld(i)}`;const t=[];return t.push(i.local?"Z?":"Z"),i.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function Z_(i,e){return!!((e==="v4"||!e)&&k_.test(i)||(e==="v6"||!e)&&H_.test(i))}function $_(i,e){if(!U_.test(i))return!1;try{const[t]=i.split(".");if(!t)return!1;const n=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),s=JSON.parse(atob(n));return!(typeof s!="object"||s===null||"typ"in s&&s?.typ!=="JWT"||!s.alg||e&&s.alg!==e)}catch{return!1}}function Y_(i,e){return!!((e==="v4"||!e)&&z_.test(i)||(e==="v6"||!e)&&G_.test(i))}class li extends it{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==ye.string){const r=this._getOrReturnCtx(e);return pe(r,{code:ae.invalid_type,expected:ye.string,received:r.parsedType}),ze}const n=new cn;let s;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(s=this._getOrReturnCtx(e,s),pe(s,{code:ae.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="max")e.data.length>r.value&&(s=this._getOrReturnCtx(e,s),pe(s,{code:ae.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="length"){const a=e.data.length>r.value,o=e.data.length<r.value;(a||o)&&(s=this._getOrReturnCtx(e,s),a?pe(s,{code:ae.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):o&&pe(s,{code:ae.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),n.dirty())}else if(r.kind==="email")B_.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"email",code:ae.invalid_string,message:r.message}),n.dirty());else if(r.kind==="emoji")Zo||(Zo=new RegExp(O_,"u")),Zo.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"emoji",code:ae.invalid_string,message:r.message}),n.dirty());else if(r.kind==="uuid")D_.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"uuid",code:ae.invalid_string,message:r.message}),n.dirty());else if(r.kind==="nanoid")N_.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"nanoid",code:ae.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid")I_.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"cuid",code:ae.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid2")P_.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"cuid2",code:ae.invalid_string,message:r.message}),n.dirty());else if(r.kind==="ulid")L_.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"ulid",code:ae.invalid_string,message:r.message}),n.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{s=this._getOrReturnCtx(e,s),pe(s,{validation:"url",code:ae.invalid_string,message:r.message}),n.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"regex",code:ae.invalid_string,message:r.message}),n.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(s=this._getOrReturnCtx(e,s),pe(s,{code:ae.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),n.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(s=this._getOrReturnCtx(e,s),pe(s,{code:ae.invalid_string,validation:{startsWith:r.value},message:r.message}),n.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(s=this._getOrReturnCtx(e,s),pe(s,{code:ae.invalid_string,validation:{endsWith:r.value},message:r.message}),n.dirty()):r.kind==="datetime"?j_(r).test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{code:ae.invalid_string,validation:"datetime",message:r.message}),n.dirty()):r.kind==="date"?X_.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{code:ae.invalid_string,validation:"date",message:r.message}),n.dirty()):r.kind==="time"?q_(r).test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{code:ae.invalid_string,validation:"time",message:r.message}),n.dirty()):r.kind==="duration"?F_.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"duration",code:ae.invalid_string,message:r.message}),n.dirty()):r.kind==="ip"?Z_(e.data,r.version)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"ip",code:ae.invalid_string,message:r.message}),n.dirty()):r.kind==="jwt"?$_(e.data,r.alg)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"jwt",code:ae.invalid_string,message:r.message}),n.dirty()):r.kind==="cidr"?Y_(e.data,r.version)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"cidr",code:ae.invalid_string,message:r.message}),n.dirty()):r.kind==="base64"?V_.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"base64",code:ae.invalid_string,message:r.message}),n.dirty()):r.kind==="base64url"?W_.test(e.data)||(s=this._getOrReturnCtx(e,s),pe(s,{validation:"base64url",code:ae.invalid_string,message:r.message}),n.dirty()):ct.assertNever(r);return{status:n.value,value:e.data}}_regex(e,t,n){return this.refinement(s=>e.test(s),{validation:t,code:ae.invalid_string,...Re.errToObj(n)})}_addCheck(e){return new li({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...Re.errToObj(e)})}url(e){return this._addCheck({kind:"url",...Re.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...Re.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...Re.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...Re.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...Re.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...Re.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...Re.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...Re.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...Re.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...Re.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...Re.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...Re.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...Re.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...Re.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...Re.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...Re.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...Re.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...Re.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...Re.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...Re.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...Re.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...Re.errToObj(t)})}nonempty(e){return this.min(1,Re.errToObj(e))}trim(){return new li({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new li({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new li({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}li.create=i=>new li({checks:[],typeName:He.ZodString,coerce:i?.coerce??!1,...$e(i)});function K_(i,e){const t=(i.toString().split(".")[1]||"").length,n=(e.toString().split(".")[1]||"").length,s=t>n?t:n,r=Number.parseInt(i.toFixed(s).replace(".","")),a=Number.parseInt(e.toFixed(s).replace(".",""));return r%a/10**s}class Bs extends it{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==ye.number){const r=this._getOrReturnCtx(e);return pe(r,{code:ae.invalid_type,expected:ye.number,received:r.parsedType}),ze}let n;const s=new cn;for(const r of this._def.checks)r.kind==="int"?ct.isInteger(e.data)||(n=this._getOrReturnCtx(e,n),pe(n,{code:ae.invalid_type,expected:"integer",received:"float",message:r.message}),s.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),pe(n,{code:ae.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),s.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),pe(n,{code:ae.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),s.dirty()):r.kind==="multipleOf"?K_(e.data,r.value)!==0&&(n=this._getOrReturnCtx(e,n),pe(n,{code:ae.not_multiple_of,multipleOf:r.value,message:r.message}),s.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(n=this._getOrReturnCtx(e,n),pe(n,{code:ae.not_finite,message:r.message}),s.dirty()):ct.assertNever(r);return{status:s.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,Re.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Re.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Re.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Re.toString(t))}setLimit(e,t,n,s){return new Bs({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:Re.toString(s)}]})}_addCheck(e){return new Bs({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:Re.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:Re.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:Re.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:Re.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:Re.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Re.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:Re.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:Re.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:Re.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&ct.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const n of this._def.checks){if(n.kind==="finite"||n.kind==="int"||n.kind==="multipleOf")return!0;n.kind==="min"?(t===null||n.value>t)&&(t=n.value):n.kind==="max"&&(e===null||n.value<e)&&(e=n.value)}return Number.isFinite(t)&&Number.isFinite(e)}}Bs.create=i=>new Bs({checks:[],typeName:He.ZodNumber,coerce:i?.coerce||!1,...$e(i)});class xr extends it{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==ye.bigint)return this._getInvalidInput(e);let n;const s=new cn;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),pe(n,{code:ae.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),s.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),pe(n,{code:ae.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),s.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(n=this._getOrReturnCtx(e,n),pe(n,{code:ae.not_multiple_of,multipleOf:r.value,message:r.message}),s.dirty()):ct.assertNever(r);return{status:s.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return pe(t,{code:ae.invalid_type,expected:ye.bigint,received:t.parsedType}),ze}gte(e,t){return this.setLimit("min",e,!0,Re.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Re.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Re.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Re.toString(t))}setLimit(e,t,n,s){return new xr({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:Re.toString(s)}]})}_addCheck(e){return new xr({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:Re.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:Re.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:Re.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:Re.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Re.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}xr.create=i=>new xr({checks:[],typeName:He.ZodBigInt,coerce:i?.coerce??!1,...$e(i)});class $o extends it{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==ye.boolean){const n=this._getOrReturnCtx(e);return pe(n,{code:ae.invalid_type,expected:ye.boolean,received:n.parsedType}),ze}return yn(e.data)}}$o.create=i=>new $o({typeName:He.ZodBoolean,coerce:i?.coerce||!1,...$e(i)});class ba extends it{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==ye.date){const r=this._getOrReturnCtx(e);return pe(r,{code:ae.invalid_type,expected:ye.date,received:r.parsedType}),ze}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return pe(r,{code:ae.invalid_date}),ze}const n=new cn;let s;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(s=this._getOrReturnCtx(e,s),pe(s,{code:ae.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),n.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(s=this._getOrReturnCtx(e,s),pe(s,{code:ae.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),n.dirty()):ct.assertNever(r);return{status:n.value,value:new Date(e.data.getTime())}}_addCheck(e){return new ba({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:Re.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:Re.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}ba.create=i=>new ba({checks:[],coerce:i?.coerce||!1,typeName:He.ZodDate,...$e(i)});class Dd extends it{_parse(e){if(this._getType(e)!==ye.symbol){const n=this._getOrReturnCtx(e);return pe(n,{code:ae.invalid_type,expected:ye.symbol,received:n.parsedType}),ze}return yn(e.data)}}Dd.create=i=>new Dd({typeName:He.ZodSymbol,...$e(i)});class Yo extends it{_parse(e){if(this._getType(e)!==ye.undefined){const n=this._getOrReturnCtx(e);return pe(n,{code:ae.invalid_type,expected:ye.undefined,received:n.parsedType}),ze}return yn(e.data)}}Yo.create=i=>new Yo({typeName:He.ZodUndefined,...$e(i)});class Ko extends it{_parse(e){if(this._getType(e)!==ye.null){const n=this._getOrReturnCtx(e);return pe(n,{code:ae.invalid_type,expected:ye.null,received:n.parsedType}),ze}return yn(e.data)}}Ko.create=i=>new Ko({typeName:He.ZodNull,...$e(i)});class Nd extends it{constructor(){super(...arguments),this._any=!0}_parse(e){return yn(e.data)}}Nd.create=i=>new Nd({typeName:He.ZodAny,...$e(i)});class Ud extends it{constructor(){super(...arguments),this._unknown=!0}_parse(e){return yn(e.data)}}Ud.create=i=>new Ud({typeName:He.ZodUnknown,...$e(i)});class wi extends it{_parse(e){const t=this._getOrReturnCtx(e);return pe(t,{code:ae.invalid_type,expected:ye.never,received:t.parsedType}),ze}}wi.create=i=>new wi({typeName:He.ZodNever,...$e(i)});class Fd extends it{_parse(e){if(this._getType(e)!==ye.undefined){const n=this._getOrReturnCtx(e);return pe(n,{code:ae.invalid_type,expected:ye.void,received:n.parsedType}),ze}return yn(e.data)}}Fd.create=i=>new Fd({typeName:He.ZodVoid,...$e(i)});class Gn extends it{_parse(e){const{ctx:t,status:n}=this._processInputParams(e),s=this._def;if(t.parsedType!==ye.array)return pe(t,{code:ae.invalid_type,expected:ye.array,received:t.parsedType}),ze;if(s.exactLength!==null){const a=t.data.length>s.exactLength.value,o=t.data.length<s.exactLength.value;(a||o)&&(pe(t,{code:a?ae.too_big:ae.too_small,minimum:o?s.exactLength.value:void 0,maximum:a?s.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:s.exactLength.message}),n.dirty())}if(s.minLength!==null&&t.data.length<s.minLength.value&&(pe(t,{code:ae.too_small,minimum:s.minLength.value,type:"array",inclusive:!0,exact:!1,message:s.minLength.message}),n.dirty()),s.maxLength!==null&&t.data.length>s.maxLength.value&&(pe(t,{code:ae.too_big,maximum:s.maxLength.value,type:"array",inclusive:!0,exact:!1,message:s.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((a,o)=>s.type._parseAsync(new Hn(t,a,t.path,o)))).then(a=>cn.mergeArray(n,a));const r=[...t.data].map((a,o)=>s.type._parseSync(new Hn(t,a,t.path,o)));return cn.mergeArray(n,r)}get element(){return this._def.type}min(e,t){return new Gn({...this._def,minLength:{value:e,message:Re.toString(t)}})}max(e,t){return new Gn({...this._def,maxLength:{value:e,message:Re.toString(t)}})}length(e,t){return new Gn({...this._def,exactLength:{value:e,message:Re.toString(t)}})}nonempty(e){return this.min(1,e)}}Gn.create=(i,e)=>new Gn({type:i,minLength:null,maxLength:null,exactLength:null,typeName:He.ZodArray,...$e(e)});function Os(i){if(i instanceof zt){const e={};for(const t in i.shape){const n=i.shape[t];e[t]=di.create(Os(n))}return new zt({...i._def,shape:()=>e})}else return i instanceof Gn?new Gn({...i._def,type:Os(i.element)}):i instanceof di?di.create(Os(i.unwrap())):i instanceof $i?$i.create(Os(i.unwrap())):i instanceof qi?qi.create(i.items.map(e=>Os(e))):i}class zt extends it{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=ct.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==ye.object){const c=this._getOrReturnCtx(e);return pe(c,{code:ae.invalid_type,expected:ye.object,received:c.parsedType}),ze}const{status:n,ctx:s}=this._processInputParams(e),{shape:r,keys:a}=this._getCached(),o=[];if(!(this._def.catchall instanceof wi&&this._def.unknownKeys==="strip"))for(const c in s.data)a.includes(c)||o.push(c);const l=[];for(const c of a){const d=r[c],h=s.data[c];l.push({key:{status:"valid",value:c},value:d._parse(new Hn(s,h,s.path,c)),alwaysSet:c in s.data})}if(this._def.catchall instanceof wi){const c=this._def.unknownKeys;if(c==="passthrough")for(const d of o)l.push({key:{status:"valid",value:d},value:{status:"valid",value:s.data[d]}});else if(c==="strict")o.length>0&&(pe(s,{code:ae.unrecognized_keys,keys:o}),n.dirty());else if(c!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const c=this._def.catchall;for(const d of o){const h=s.data[d];l.push({key:{status:"valid",value:d},value:c._parse(new Hn(s,h,s.path,d)),alwaysSet:d in s.data})}}return s.common.async?Promise.resolve().then(async()=>{const c=[];for(const d of l){const h=await d.key,u=await d.value;c.push({key:h,value:u,alwaysSet:d.alwaysSet})}return c}).then(c=>cn.mergeObjectSync(n,c)):cn.mergeObjectSync(n,l)}get shape(){return this._def.shape()}strict(e){return Re.errToObj,new zt({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,n)=>{const s=this._def.errorMap?.(t,n).message??n.defaultError;return t.code==="unrecognized_keys"?{message:Re.errToObj(e).message??s}:{message:s}}}:{}})}strip(){return new zt({...this._def,unknownKeys:"strip"})}passthrough(){return new zt({...this._def,unknownKeys:"passthrough"})}extend(e){return new zt({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new zt({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:He.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new zt({...this._def,catchall:e})}pick(e){const t={};for(const n of ct.objectKeys(e))e[n]&&this.shape[n]&&(t[n]=this.shape[n]);return new zt({...this._def,shape:()=>t})}omit(e){const t={};for(const n of ct.objectKeys(this.shape))e[n]||(t[n]=this.shape[n]);return new zt({...this._def,shape:()=>t})}deepPartial(){return Os(this)}partial(e){const t={};for(const n of ct.objectKeys(this.shape)){const s=this.shape[n];e&&!e[n]?t[n]=s:t[n]=s.optional()}return new zt({...this._def,shape:()=>t})}required(e){const t={};for(const n of ct.objectKeys(this.shape))if(e&&!e[n])t[n]=this.shape[n];else{let r=this.shape[n];for(;r instanceof di;)r=r._def.innerType;t[n]=r}return new zt({...this._def,shape:()=>t})}keyof(){return Od(ct.objectKeys(this.shape))}}zt.create=(i,e)=>new zt({shape:()=>i,unknownKeys:"strip",catchall:wi.create(),typeName:He.ZodObject,...$e(e)}),zt.strictCreate=(i,e)=>new zt({shape:()=>i,unknownKeys:"strict",catchall:wi.create(),typeName:He.ZodObject,...$e(e)}),zt.lazycreate=(i,e)=>new zt({shape:i,unknownKeys:"strip",catchall:wi.create(),typeName:He.ZodObject,...$e(e)});class Ta extends it{_parse(e){const{ctx:t}=this._processInputParams(e),n=this._def.options;function s(r){for(const o of r)if(o.result.status==="valid")return o.result;for(const o of r)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;const a=r.map(o=>new oi(o.ctx.common.issues));return pe(t,{code:ae.invalid_union,unionErrors:a}),ze}if(t.common.async)return Promise.all(n.map(async r=>{const a={...t,common:{...t.common,issues:[]},parent:null};return{result:await r._parseAsync({data:t.data,path:t.path,parent:a}),ctx:a}})).then(s);{let r;const a=[];for(const l of n){const c={...t,common:{...t.common,issues:[]},parent:null},d=l._parseSync({data:t.data,path:t.path,parent:c});if(d.status==="valid")return d;d.status==="dirty"&&!r&&(r={result:d,ctx:c}),c.common.issues.length&&a.push(c.common.issues)}if(r)return t.common.issues.push(...r.ctx.common.issues),r.result;const o=a.map(l=>new oi(l));return pe(t,{code:ae.invalid_union,unionErrors:o}),ze}}get options(){return this._def.options}}Ta.create=(i,e)=>new Ta({options:i,typeName:He.ZodUnion,...$e(e)});const ci=i=>i instanceof el?ci(i.schema):i instanceof Zi?ci(i.innerType()):i instanceof Aa?[i.value]:i instanceof ji?i.options:i instanceof tl?ct.objectValues(i.enum):i instanceof Ca?ci(i._def.innerType):i instanceof Yo?[void 0]:i instanceof Ko?[null]:i instanceof di?[void 0,...ci(i.unwrap())]:i instanceof $i?[null,...ci(i.unwrap())]:i instanceof zd||i instanceof Pa?ci(i.unwrap()):i instanceof Ia?ci(i._def.innerType):[];class Qo extends it{_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==ye.object)return pe(t,{code:ae.invalid_type,expected:ye.object,received:t.parsedType}),ze;const n=this.discriminator,s=t.data[n],r=this.optionsMap.get(s);return r?t.common.async?r._parseAsync({data:t.data,path:t.path,parent:t}):r._parseSync({data:t.data,path:t.path,parent:t}):(pe(t,{code:ae.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[n]}),ze)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,t,n){const s=new Map;for(const r of t){const a=ci(r.shape[e]);if(!a.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(const o of a){if(s.has(o))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(o)}`);s.set(o,r)}}return new Qo({typeName:He.ZodDiscriminatedUnion,discriminator:e,options:t,optionsMap:s,...$e(n)})}}function Jo(i,e){const t=Ei(i),n=Ei(e);if(i===e)return{valid:!0,data:i};if(t===ye.object&&n===ye.object){const s=ct.objectKeys(e),r=ct.objectKeys(i).filter(o=>s.indexOf(o)!==-1),a={...i,...e};for(const o of r){const l=Jo(i[o],e[o]);if(!l.valid)return{valid:!1};a[o]=l.data}return{valid:!0,data:a}}else if(t===ye.array&&n===ye.array){if(i.length!==e.length)return{valid:!1};const s=[];for(let r=0;r<i.length;r++){const a=i[r],o=e[r],l=Jo(a,o);if(!l.valid)return{valid:!1};s.push(l.data)}return{valid:!0,data:s}}else return t===ye.date&&n===ye.date&&+i==+e?{valid:!0,data:i}:{valid:!1}}class Ea extends it{_parse(e){const{status:t,ctx:n}=this._processInputParams(e),s=(r,a)=>{if(Rd(r)||Rd(a))return ze;const o=Jo(r.value,a.value);return o.valid?((Cd(r)||Cd(a))&&t.dirty(),{status:t.value,value:o.data}):(pe(n,{code:ae.invalid_intersection_types}),ze)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([r,a])=>s(r,a)):s(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}}Ea.create=(i,e,t)=>new Ea({left:i,right:e,typeName:He.ZodIntersection,...$e(t)});class qi extends it{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==ye.array)return pe(n,{code:ae.invalid_type,expected:ye.array,received:n.parsedType}),ze;if(n.data.length<this._def.items.length)return pe(n,{code:ae.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),ze;!this._def.rest&&n.data.length>this._def.items.length&&(pe(n,{code:ae.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const r=[...n.data].map((a,o)=>{const l=this._def.items[o]||this._def.rest;return l?l._parse(new Hn(n,a,n.path,o)):null}).filter(a=>!!a);return n.common.async?Promise.all(r).then(a=>cn.mergeArray(t,a)):cn.mergeArray(t,r)}get items(){return this._def.items}rest(e){return new qi({...this._def,rest:e})}}qi.create=(i,e)=>{if(!Array.isArray(i))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new qi({items:i,typeName:He.ZodTuple,rest:null,...$e(e)})};class wa extends it{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==ye.object)return pe(n,{code:ae.invalid_type,expected:ye.object,received:n.parsedType}),ze;const s=[],r=this._def.keyType,a=this._def.valueType;for(const o in n.data)s.push({key:r._parse(new Hn(n,o,n.path,o)),value:a._parse(new Hn(n,n.data[o],n.path,o)),alwaysSet:o in n.data});return n.common.async?cn.mergeObjectAsync(t,s):cn.mergeObjectSync(t,s)}get element(){return this._def.valueType}static create(e,t,n){return t instanceof it?new wa({keyType:e,valueType:t,typeName:He.ZodRecord,...$e(n)}):new wa({keyType:li.create(),valueType:e,typeName:He.ZodRecord,...$e(t)})}}class Bd extends it{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==ye.map)return pe(n,{code:ae.invalid_type,expected:ye.map,received:n.parsedType}),ze;const s=this._def.keyType,r=this._def.valueType,a=[...n.data.entries()].map(([o,l],c)=>({key:s._parse(new Hn(n,o,n.path,[c,"key"])),value:r._parse(new Hn(n,l,n.path,[c,"value"]))}));if(n.common.async){const o=new Map;return Promise.resolve().then(async()=>{for(const l of a){const c=await l.key,d=await l.value;if(c.status==="aborted"||d.status==="aborted")return ze;(c.status==="dirty"||d.status==="dirty")&&t.dirty(),o.set(c.value,d.value)}return{status:t.value,value:o}})}else{const o=new Map;for(const l of a){const c=l.key,d=l.value;if(c.status==="aborted"||d.status==="aborted")return ze;(c.status==="dirty"||d.status==="dirty")&&t.dirty(),o.set(c.value,d.value)}return{status:t.value,value:o}}}}Bd.create=(i,e,t)=>new Bd({valueType:e,keyType:i,typeName:He.ZodMap,...$e(t)});class vr extends it{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==ye.set)return pe(n,{code:ae.invalid_type,expected:ye.set,received:n.parsedType}),ze;const s=this._def;s.minSize!==null&&n.data.size<s.minSize.value&&(pe(n,{code:ae.too_small,minimum:s.minSize.value,type:"set",inclusive:!0,exact:!1,message:s.minSize.message}),t.dirty()),s.maxSize!==null&&n.data.size>s.maxSize.value&&(pe(n,{code:ae.too_big,maximum:s.maxSize.value,type:"set",inclusive:!0,exact:!1,message:s.maxSize.message}),t.dirty());const r=this._def.valueType;function a(l){const c=new Set;for(const d of l){if(d.status==="aborted")return ze;d.status==="dirty"&&t.dirty(),c.add(d.value)}return{status:t.value,value:c}}const o=[...n.data.values()].map((l,c)=>r._parse(new Hn(n,l,n.path,c)));return n.common.async?Promise.all(o).then(l=>a(l)):a(o)}min(e,t){return new vr({...this._def,minSize:{value:e,message:Re.toString(t)}})}max(e,t){return new vr({...this._def,maxSize:{value:e,message:Re.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}vr.create=(i,e)=>new vr({valueType:i,minSize:null,maxSize:null,typeName:He.ZodSet,...$e(e)});class el extends it{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}el.create=(i,e)=>new el({getter:i,typeName:He.ZodLazy,...$e(e)});class Aa extends it{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return pe(t,{received:t.data,code:ae.invalid_literal,expected:this._def.value}),ze}return{status:"valid",value:e.data}}get value(){return this._def.value}}Aa.create=(i,e)=>new Aa({value:i,typeName:He.ZodLiteral,...$e(e)});function Od(i,e){return new ji({values:i,typeName:He.ZodEnum,...$e(e)})}class ji extends it{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),n=this._def.values;return pe(t,{expected:ct.joinValues(n),received:t.parsedType,code:ae.invalid_type}),ze}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),n=this._def.values;return pe(t,{received:t.data,code:ae.invalid_enum_value,options:n}),ze}return yn(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return ji.create(e,{...this._def,...t})}exclude(e,t=this._def){return ji.create(this.options.filter(n=>!e.includes(n)),{...this._def,...t})}}ji.create=Od;class tl extends it{_parse(e){const t=ct.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==ye.string&&n.parsedType!==ye.number){const s=ct.objectValues(t);return pe(n,{expected:ct.joinValues(s),received:n.parsedType,code:ae.invalid_type}),ze}if(this._cache||(this._cache=new Set(ct.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const s=ct.objectValues(t);return pe(n,{received:n.data,code:ae.invalid_enum_value,options:s}),ze}return yn(e.data)}get enum(){return this._def.values}}tl.create=(i,e)=>new tl({values:i,typeName:He.ZodNativeEnum,...$e(e)});class Ra extends it{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==ye.promise&&t.common.async===!1)return pe(t,{code:ae.invalid_type,expected:ye.promise,received:t.parsedType}),ze;const n=t.parsedType===ye.promise?t.data:Promise.resolve(t.data);return yn(n.then(s=>this._def.type.parseAsync(s,{path:t.path,errorMap:t.common.contextualErrorMap})))}}Ra.create=(i,e)=>new Ra({type:i,typeName:He.ZodPromise,...$e(e)});class Zi extends it{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===He.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:n}=this._processInputParams(e),s=this._def.effect||null,r={addIssue:a=>{pe(n,a),a.fatal?t.abort():t.dirty()},get path(){return n.path}};if(r.addIssue=r.addIssue.bind(r),s.type==="preprocess"){const a=s.transform(n.data,r);if(n.common.async)return Promise.resolve(a).then(async o=>{if(t.value==="aborted")return ze;const l=await this._def.schema._parseAsync({data:o,path:n.path,parent:n});return l.status==="aborted"?ze:l.status==="dirty"||t.value==="dirty"?_r(l.value):l});{if(t.value==="aborted")return ze;const o=this._def.schema._parseSync({data:a,path:n.path,parent:n});return o.status==="aborted"?ze:o.status==="dirty"||t.value==="dirty"?_r(o.value):o}}if(s.type==="refinement"){const a=o=>{const l=s.refinement(o,r);if(n.common.async)return Promise.resolve(l);if(l instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(n.common.async===!1){const o=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return o.status==="aborted"?ze:(o.status==="dirty"&&t.dirty(),a(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(o=>o.status==="aborted"?ze:(o.status==="dirty"&&t.dirty(),a(o.value).then(()=>({status:t.value,value:o.value}))))}if(s.type==="transform")if(n.common.async===!1){const a=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!Fs(a))return ze;const o=s.transform(a.value,r);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(a=>Fs(a)?Promise.resolve(s.transform(a.value,r)).then(o=>({status:t.value,value:o})):ze);ct.assertNever(s)}}Zi.create=(i,e,t)=>new Zi({schema:i,typeName:He.ZodEffects,effect:e,...$e(t)}),Zi.createWithPreprocess=(i,e,t)=>new Zi({schema:e,effect:{type:"preprocess",transform:i},typeName:He.ZodEffects,...$e(t)});class di extends it{_parse(e){return this._getType(e)===ye.undefined?yn(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}di.create=(i,e)=>new di({innerType:i,typeName:He.ZodOptional,...$e(e)});class $i extends it{_parse(e){return this._getType(e)===ye.null?yn(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}$i.create=(i,e)=>new $i({innerType:i,typeName:He.ZodNullable,...$e(e)});class Ca extends it{_parse(e){const{ctx:t}=this._processInputParams(e);let n=t.data;return t.parsedType===ye.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Ca.create=(i,e)=>new Ca({innerType:i,typeName:He.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...$e(e)});class Ia extends it{_parse(e){const{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},s=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return Sa(s)?s.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new oi(n.common.issues)},input:n.data})})):{status:"valid",value:s.status==="valid"?s.value:this._def.catchValue({get error(){return new oi(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}}Ia.create=(i,e)=>new Ia({innerType:i,typeName:He.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...$e(e)});class kd extends it{_parse(e){if(this._getType(e)!==ye.nan){const n=this._getOrReturnCtx(e);return pe(n,{code:ae.invalid_type,expected:ye.nan,received:n.parsedType}),ze}return{status:"valid",value:e.data}}}kd.create=i=>new kd({typeName:He.ZodNaN,...$e(i)});class zd extends it{_parse(e){const{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}}class nl extends it{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return r.status==="aborted"?ze:r.status==="dirty"?(t.dirty(),_r(r.value)):this._def.out._parseAsync({data:r.value,path:n.path,parent:n})})();{const s=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return s.status==="aborted"?ze:s.status==="dirty"?(t.dirty(),{status:"dirty",value:s.value}):this._def.out._parseSync({data:s.value,path:n.path,parent:n})}}static create(e,t){return new nl({in:e,out:t,typeName:He.ZodPipeline})}}class Pa extends it{_parse(e){const t=this._def.innerType._parse(e),n=s=>(Fs(s)&&(s.value=Object.freeze(s.value)),s);return Sa(t)?t.then(s=>n(s)):n(t)}unwrap(){return this._def.innerType}}Pa.create=(i,e)=>new Pa({innerType:i,typeName:He.ZodReadonly,...$e(e)});var He;(function(i){i.ZodString="ZodString",i.ZodNumber="ZodNumber",i.ZodNaN="ZodNaN",i.ZodBigInt="ZodBigInt",i.ZodBoolean="ZodBoolean",i.ZodDate="ZodDate",i.ZodSymbol="ZodSymbol",i.ZodUndefined="ZodUndefined",i.ZodNull="ZodNull",i.ZodAny="ZodAny",i.ZodUnknown="ZodUnknown",i.ZodNever="ZodNever",i.ZodVoid="ZodVoid",i.ZodArray="ZodArray",i.ZodObject="ZodObject",i.ZodUnion="ZodUnion",i.ZodDiscriminatedUnion="ZodDiscriminatedUnion",i.ZodIntersection="ZodIntersection",i.ZodTuple="ZodTuple",i.ZodRecord="ZodRecord",i.ZodMap="ZodMap",i.ZodSet="ZodSet",i.ZodFunction="ZodFunction",i.ZodLazy="ZodLazy",i.ZodLiteral="ZodLiteral",i.ZodEnum="ZodEnum",i.ZodEffects="ZodEffects",i.ZodNativeEnum="ZodNativeEnum",i.ZodOptional="ZodOptional",i.ZodNullable="ZodNullable",i.ZodDefault="ZodDefault",i.ZodCatch="ZodCatch",i.ZodPromise="ZodPromise",i.ZodBranded="ZodBranded",i.ZodPipeline="ZodPipeline",i.ZodReadonly="ZodReadonly"})(He||(He={}));const gt=li.create,wt=Bs.create,Ai=$o.create;wi.create;const ks=Gn.create,Ct=zt.create,Hd=Ta.create,Gd=Qo.create;Ea.create,qi.create;const Q_=wa.create,Ge=Aa.create,Vd=ji.create;Ra.create,di.create,$i.create;const Vn=2,pt="playedu-game-sdk",Dt=Hd([Ge(1),Ge(2)]),J_=Hd([wt().finite(),gt().max(64),Ai()]),La=Q_(J_);Gd("type",[Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("ready"),gameId:gt().min(2).max(40),gameVersion:gt().min(1).max(32)}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("requestQuestion"),mode:Vd(["inline","overlay"]).optional(),maxChoices:wt().int().min(2).max(4).optional(),context:gt().max(48).optional(),reason:gt().max(40).optional()}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("submitAnswer"),token:gt().min(4).max(40),choiceIndex:wt().int().min(-1).max(3),responseMs:wt().int().min(0).max(12e4)}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("reportPerformance"),value:wt().finite().min(0).max(1e7),difficulty:gt().min(1).max(24),crashes:wt().int().min(0).max(500).optional(),matchResult:Ct({placement:wt().int().min(1).max(16),totalPlayers:wt().int().min(2).max(16),margin:wt().min(0).max(1).default(.5),opponentIds:ks(gt().max(48)).max(15).default([]),vsBotsOnly:Ai().default(!1)}).optional(),final:Ai().optional()}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("presenceJoin"),roomKey:gt().min(1).max(48),maxPlayers:wt().int().min(2).max(12).optional()}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("presenceUpdate"),state:La}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("presenceEvent"),eventType:gt().min(1).max(32),payload:La.optional()}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("saveGhost"),durationMs:wt().int().min(1e3).max(6e5),frames:ks(wt().finite()).max(600)})]);const e0=Gd("type",[Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("init"),difficulty:gt().min(1).max(24),roundLengthSec:wt().int().min(15).max(600),reducedMotion:Ai(),perfIntervalMs:wt().int().min(5e3).max(3e4),presenceHz:wt().min(1).max(6).optional(),muted:Ai().optional(),volume:wt().min(0).max(1).optional(),playerId:gt().max(64).optional(),playerName:gt().max(40).optional(),packId:gt().max(40).optional()}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("roundStart"),round:wt().int().min(1),difficulty:gt().min(1).max(24),roundEndsAt:wt()}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("roundEnd"),round:wt().int().min(1)}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("pause")}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("resume")}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("questionStart")}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("inlineQuestion"),token:gt().min(4).max(40),prompt:gt().max(500),choices:ks(gt().max(500)).min(2).max(4),imageUrl:gt().max(500).nullable().optional(),timeLimitSec:wt().int().min(5).max(60),context:gt().max(48).optional()}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("questionResult"),token:gt().max(40).optional(),correct:Ai(),streak:wt().int().min(0),pointsDelta:wt().int(),correctAnswer:gt().max(500).optional()}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("penaltyStart"),durationMs:wt().int().min(0).max(15e3),reason:Vd(["wrong_answer","timeout"])}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("penaltyEnd")}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("presencePeers"),roomKey:gt(),peers:ks(Ct({id:gt(),name:gt(),avatar:gt().nullable().optional(),bot:Ai().optional(),state:La.optional()}))}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("presenceEvent"),fromId:gt(),eventType:gt(),payload:La.optional()}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("ghostsLoaded"),ghosts:ks(Ct({id:gt(),name:gt(),durationMs:wt().int(),frames:ks(wt())}))}),Ct({channel:Ge(pt),protocolVersion:Dt,type:Ge("audioSettings"),muted:Ai(),volume:wt().min(0).max(1)})]);function t0(i,e="*"){let t=12e3,n=0,s=333,r=0,a={};const o=new Set,l=new Set,c=u=>{const f=e0.safeParse(u.data);if(!f.success)return;const m=f.data;switch(m.type){case"init":t=m.perfIntervalMs,m.presenceHz&&(s=Math.max(200,Math.round(1e3/Math.min(4,m.presenceHz)))),i.onInit?.(m);break;case"roundStart":i.onRoundStart?.(m);break;case"roundEnd":i.onRoundEnd?.(m);break;case"pause":i.onPause?.();break;case"resume":i.onResume?.();break;case"questionStart":i.onQuestionStart?.();break;case"inlineQuestion":i.onInlineQuestion?.(m);break;case"questionResult":i.onQuestionResult?.(m);break;case"penaltyStart":i.onPenaltyStart?.(m);break;case"penaltyEnd":i.onPenaltyEnd?.();break;case"presencePeers":for(const _ of o)_(m.peers,m.roomKey);break;case"presenceEvent":for(const _ of l)_(m.fromId,m.eventType,m.payload);break;case"ghostsLoaded":i.onGhostsLoaded?.(m.ghosts);break;case"audioSettings":i.onAudioSettings?.(m.muted,m.volume);break}};typeof window<"u"&&window.addEventListener("message",c);const d=u=>{typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.postMessage(u,e)};return{protocolVersion:Vn,ready(u,f){d({channel:pt,protocolVersion:Vn,type:"ready",gameId:u,gameVersion:f})},requestQuestion(u){d(typeof u=="string"||!u?{channel:pt,protocolVersion:Vn,type:"requestQuestion",mode:"overlay",reason:u}:{channel:pt,protocolVersion:Vn,type:"requestQuestion",mode:u.mode??"inline",maxChoices:u.maxChoices,context:u.context,reason:u.reason})},submitAnswer(u,f,m){d({channel:pt,protocolVersion:Vn,type:"submitAnswer",token:u,choiceIndex:f,responseMs:Math.max(0,Math.round(m))})},reportPerformance(u){const f=Date.now();!u.final&&f-n<t*.85||(n=f,d({channel:pt,protocolVersion:Vn,type:"reportPerformance",value:Math.max(0,Math.round(u.value)),difficulty:u.difficulty,crashes:u.crashes,matchResult:u.matchResult?{placement:u.matchResult.placement,totalPlayers:u.matchResult.totalPlayers,margin:u.matchResult.margin??.5,opponentIds:u.matchResult.opponentIds??[],vsBotsOnly:u.matchResult.vsBotsOnly??!1}:void 0,final:u.final}))},saveGhost(u,f){d({channel:pt,protocolVersion:Vn,type:"saveGhost",durationMs:Math.max(1e3,Math.round(u)),frames:f.slice(0,600)})},presence:{join(u,f=8){a={},d({channel:pt,protocolVersion:Vn,type:"presenceJoin",roomKey:u,maxPlayers:f})},update(u){const f=Date.now();if(f-r<s)return;const m={};let _=0;for(const[g,p]of Object.entries(u))a[g]!==p&&(m[g]=p,a[g]=p,_++);_!==0&&(r=f,d({channel:pt,protocolVersion:Vn,type:"presenceUpdate",state:m}))},event(u,f){d({channel:pt,protocolVersion:Vn,type:"presenceEvent",eventType:u,payload:f})},onPeers(u){return o.add(u),()=>o.delete(u)},onEvent(u){return l.add(u),()=>l.delete(u)}},destroy(){typeof window<"u"&&window.removeEventListener("message",c),o.clear(),l.clear()}}}class n0{constructor(e,t){Le(this,"deps");Le(this,"ready",null);Le(this,"wanted",!1);Le(this,"lastReq");Le(this,"polling",!1);Le(this,"round",0);Le(this,"timedOut",new Set);this.deps=e,this.lastReq=t}want(e){if(this.lastReq=e,this.ready){const t=this.ready;this.ready=null,queueMicrotask(()=>this.deps.deliver(t));return}this.wanted=!0,this.poll()}cancel(){this.wanted=!1}giveBack(e){this.ready??(this.ready=e)}receive(e){this.wanted?(this.wanted=!1,this.deps.deliver(e)):this.ready=e}startRound(e){e!==this.round&&(this.round=e,this.ready=null,this.poll())}prefetch(){this.poll()}markTimedOut(e){this.timedOut.add(e)}consumeTimeout(e){return e!==void 0&&this.timedOut.delete(e)}get hasReady(){return this.ready!==null}poll(){if(this.polling)return;this.polling=!0;const e=this.deps.setTimer??((n,s)=>setTimeout(n,s)),t=()=>{if(this.ready){this.polling=!1;return}this.deps.request(this.lastReq),e(t,this.deps.retryMs??700)};t()}}const i0=["#2f6bff","#e6246f","#12a150","#f59e0b"],s0=["A","B","C","D"],r0=['<circle cx="8" cy="8" r="6"/>','<path d="M8 1l7 7-7 7-7-7z"/>','<path d="M8 2l7 12H1z"/>','<rect x="2.5" y="2.5" width="11" height="11" rx="2"/>'],Wd=113.1,a0=`
.qr{position:absolute;top:14px;left:50%;transform:translateX(-50%);width:min(900px,calc(100% - 28px));z-index:26;display:none;flex-direction:column;gap:10px;padding:12px 14px;pointer-events:none;color:#fff;font-family:'Fredoka','Plus Jakarta Sans','Segoe UI',system-ui,sans-serif;background:linear-gradient(170deg,#1c2650 0%,#0e1430 100%);border:3px solid #0b0f19;border-top:5px solid var(--qr-accent);border-radius:18px;box-shadow:0 5px 0 #0b0f19}
.qr.on{display:flex}
.qr-head{display:flex;align-items:center;gap:12px}
.qr-img{height:84px;max-width:32%;object-fit:contain;border-radius:10px;background:#fff;flex:0 0 auto}
.qr-text{flex:1;min-width:0}
.qr-tag{display:block;font-size:13px;font-weight:700;color:var(--qr-accent);line-height:1.2}
.qr-prompt{font-size:clamp(18px,2.5vw,28px);font-weight:700;line-height:1.2;overflow-wrap:anywhere;max-height:3.6em;overflow:hidden}
.qr-ring{position:relative;width:46px;height:46px;flex:0 0 46px;display:grid;place-items:center;font-size:15px;font-weight:700;font-variant-numeric:tabular-nums}
.qr-ring svg{position:absolute;inset:0;transform:rotate(-90deg)}
.qr-grid{display:grid;gap:8px;grid-template-columns:repeat(var(--qr-n),minmax(0,1fr))}
.qr-chip{display:flex;align-items:center;gap:8px;min-height:46px;padding:7px 10px;border:3px solid var(--c);border-radius:12px;background:#1b2440;color:#fff;font:700 clamp(13px,1.45vw,17px)/1.18 inherit;font-family:inherit;text-align:left;overflow-wrap:anywhere}
.qr-chip.long{font-size:clamp(12px,1.25vw,14.5px)}
.qr-chip b{display:inline-flex;align-items:center;gap:5px;flex:0 0 auto;font-size:16px}
.qr-chip svg{width:14px;height:14px;fill:var(--c)}
.qr-chip.lit{background:var(--c);border-color:#fff;box-shadow:0 0 0 2px #0b0f19;color:var(--t)}
.qr-chip.lit svg{fill:var(--t)}
.qr.pick .qr-chip{pointer-events:auto;cursor:pointer}
.qr.pick .qr-chip:hover,.qr.pick .qr-chip:focus-visible{background:var(--c);color:var(--t);outline:none}
@media (max-width:760px){.qr{top:8px;gap:7px;padding:9px 10px}.qr-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.qr-chip{min-height:38px;padding:5px 8px}.qr-img{height:56px}}
@media (max-width:1500px){.qr-open .qr-yield{visibility:hidden}}
`;let yr=null;function o0(i){yr=i&&/^https:\/\//.test(i)?i:null}class l0{constructor(e,t){Le(this,"hudRoot");Le(this,"opts");Le(this,"el");Le(this,"prompt");Le(this,"tag");Le(this,"img");Le(this,"grid");Le(this,"ring");Le(this,"secs");Le(this,"chips",[]);Le(this,"lit",-1);if(this.hudRoot=e,this.opts=t,!document.getElementById("qr-css")){const s=document.createElement("style");s.id="qr-css",s.textContent=a0,document.head.appendChild(s)}this.el=document.createElement("div"),this.el.className="qr",this.el.dataset.testid="question-ribbon",this.el.setAttribute("role","group"),this.el.setAttribute("aria-label","Question"),this.el.style.setProperty("--qr-accent",t.accent),this.el.innerHTML=`<div class="qr-head"><img class="qr-img" alt="Picture for this question" hidden><div class="qr-text"><span class="qr-tag"></span><div class="qr-prompt" data-testid="question-prompt" aria-live="polite"></div></div><div class="qr-ring"><svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="18" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="5"/><circle class="qr-prog" cx="23" cy="23" r="18" fill="none" stroke-width="5" stroke-linecap="round" stroke-dasharray="${Wd}"/></svg><span></span></div></div><div class="qr-grid"></div>`;const n=s=>this.el.querySelector(s);this.prompt=n(".qr-prompt"),this.tag=n(".qr-tag"),this.img=n(".qr-img"),this.grid=n(".qr-grid"),this.ring=n(".qr-prog"),this.secs=n(".qr-ring span"),e.appendChild(this.el)}get isOpen(){return this.el.classList.contains("on")}show(e,t,n={}){this.prompt.textContent=e,this.tag.textContent=n.tag??"",this.tag.hidden=!n.tag,this.img.hidden=yr===null,yr?this.img.src=yr:this.img.removeAttribute("src"),yr=null,this.lit=-1,this.grid.style.setProperty("--qr-n",String(t.length)),this.grid.replaceChildren(),this.chips=t.map((s,r)=>{const a=document.createElement("button");return a.type="button",a.className=`qr-chip${s.label.length>34?" long":""}`,a.dataset.laneIdx=String(r),a.tabIndex=n.pickable?0:-1,a.style.setProperty("--c",i0[r%4]),a.style.setProperty("--t",r%4===3?"#0b0f19":"#fff"),a.innerHTML=`<b>${s0[r]??r+1}<svg viewBox="0 0 16 16" aria-hidden="true">${r0[r%4]}</svg></b><span></span>`,a.querySelector("span").textContent=s.label,n.pickable&&a.addEventListener("click",()=>this.opts.onPick?.(r)),this.grid.appendChild(a),a}),this.el.classList.toggle("pick",!!n.pickable),this.el.classList.add("on"),this.hudRoot.classList.add("qr-open")}hide(){this.el.classList.remove("on"),this.hudRoot.classList.remove("qr-open"),this.chips=[],this.lit=-1}setLit(e){e!==this.lit&&(this.lit=e,this.chips.forEach((t,n)=>{t.classList.toggle("lit",n===e),t.dataset.lit=String(n===e)}))}get litIndex(){return this.lit}setTime(e,t){const n=Math.max(0,e);this.secs.textContent=String(Math.ceil(n)),this.ring.setAttribute("stroke-dashoffset",(Wd*(1-Math.min(1,n/Math.max(1,t)))).toFixed(1)),this.ring.setAttribute("stroke",n<=3?"#ff4d6d":"#fde047")}get promptFontPx(){return this.isOpen&&parseFloat(getComputedStyle(this.prompt).fontSize)||0}}function il(i,e,t,n){const s=e.trim().split(/\s+/);for(let r=n.max;;r-=2){i.font=`${n.weight} ${r}px ${n.family}`;const a=[];let o="";for(const u of s){const f=o?`${o} ${u}`:u;o&&i.measureText(f).width>t.w?(a.push(o),o=u):o=f}o&&a.push(o);const l=r*1.12;if(!(a.length*l<=t.h&&a.every(u=>i.measureText(u).width<=t.w))&&r>n.min)continue;const d=a.slice(0,Math.max(1,Math.floor(t.h/l)));d.length<a.length&&(d[d.length-1]=`${d[d.length-1].slice(0,-1)}…`),i.textAlign="center",i.textBaseline="middle";const h=t.y+t.h/2-(d.length-1)*l/2;d.forEach((u,f)=>i.fillText(u,t.x+t.w/2,h+f*l,t.w));return}}const Xd=[{prompt:"What is 8 × 7?",choices:["56","54","63","48"],correctIndex:0},{prompt:"Which planet is closest to the Sun?",choices:["Mercury","Venus","Mars","Earth"],correctIndex:0},{prompt:"What is the capital of Japan?",choices:["Tokyo","Kyoto","Osaka","Sapporo"],correctIndex:0},{prompt:"Water boils at what temperature (°C)?",choices:["100°C","90°C","80°C","120°C"],correctIndex:0},{prompt:"How many continents are on Earth?",choices:["7","6","5","8"],correctIndex:0},{prompt:"Which gas do plants absorb for photosynthesis?",choices:["Carbon dioxide","Oxygen","Helium","Neon"],correctIndex:0}];function c0(i){const e=typeof window<"u"&&window.parent===window;let t=0,n=0;const s=new Map;let r=0;const a=i.handlers,o=t0({...a,onRoundStart:c=>{l.startRound(c.round),a.onRoundStart?.(c)},onInlineQuestion:c=>l.receive(c),onQuestionResult:c=>{if(l.consumeTimeout(c.token)){r=Date.now()+1e3;return}a.onQuestionResult?.(c)},onPenaltyStart:c=>{Date.now()<r||a.onPenaltyStart?.(c)}}),l=new n0({request:c=>o.requestQuestion({mode:"inline",...c}),deliver:c=>{o0(c.imageUrl),a.onInlineQuestion?.(c)}},{maxChoices:4});return queueMicrotask(()=>o.ready(i.gameId,i.gameVersion)),e&&window.setTimeout(()=>{i.handlers.onInit?.({channel:"playedu-game-sdk",protocolVersion:2,type:"init",difficulty:"normal",roundLengthSec:90,reducedMotion:!1,perfIntervalMs:1e4,presenceHz:3,muted:!1,volume:.7,playerId:"local_player",playerName:"Player"}),i.handlers.onRoundStart?.({channel:"playedu-game-sdk",protocolVersion:2,type:"roundStart",round:1,difficulty:"normal",roundEndsAt:Date.now()+9e4})},150),{client:o,isStandalone:e,requestInlineQuestion(c){if(e){const d=Xd[t%Xd.length];t++;const h=c?.maxChoices??4,u=Array.from({length:Math.min(h,d.choices.length)},(x,y)=>y),f=t%u.length,m=u.map((x,y)=>u[(y+f)%u.length]),_=m.map(x=>d.choices[x]),g=m.indexOf(d.correctIndex),p=`demo_${t}`;s.set(p,{idx:g,text:d.choices[d.correctIndex]}),i.handlers.onInlineQuestion?.({channel:"playedu-game-sdk",protocolVersion:2,type:"inlineQuestion",token:p,prompt:d.prompt,choices:_,timeLimitSec:15,context:c?.context});return}l.want(c??{maxChoices:4})},cancelInlineQuestion:()=>l.cancel(),returnInlineQuestion:c=>l.giveBack(c),submitTimeout(c,d){return e?!1:(l.markTimedOut(c),o.submitAnswer(c,-1,d),l.prefetch(),!0)},submitInlineAnswer(c,d,h){if(e&&s.has(c)){const u=s.get(c);s.delete(c);const f=d===u.idx;n=f?n+1:0,i.handlers.onQuestionResult?.({channel:"playedu-game-sdk",protocolVersion:2,type:"questionResult",token:c,correct:f,streak:n,pointsDelta:f?120:-25,correctAnswer:u.text}),f||(i.handlers.onPenaltyStart?.({channel:"playedu-game-sdk",protocolVersion:2,type:"penaltyStart",durationMs:2500,reason:"wrong_answer"}),window.setTimeout(()=>i.handlers.onPenaltyEnd?.(),2500));return}o.submitAnswer(c,d,h),l.prefetch()},onPeers:c=>o.presence.onPeers(c),onEvent:c=>o.presence.onEvent(c)}}class d0{constructor(e){Le(this,"apply");Le(this,"reasons",new Set);this.apply=e,document.addEventListener("visibilitychange",()=>this.set("hidden",document.hidden))}set(e,t){const n=this.reasons.size>0;t?this.reasons.add(e):this.reasons.delete(e);const s=this.reasons.size>0;n!==s&&this.apply(s)}has(e){return this.reasons.has(e)}}function u0(i,e){if(!window.matchMedia?.("(pointer: coarse)").matches)return;const t=document.createElement("div");t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;left:18px;bottom:78px;width:124px;height:124px;border-radius:50%;background:rgba(11,15,25,.42);border:3px solid rgba(255,255,255,.55);z-index:27;touch-action:none;pointer-events:auto;";const n=document.createElement("div");n.style.cssText="position:absolute;left:35px;top:35px;width:54px;height:54px;border-radius:50%;background:#fff;opacity:.92;box-shadow:0 3px 0 rgba(0,0,0,.4);pointer-events:none;",t.appendChild(n),i.appendChild(t);let s=null;const r=(l,c)=>{e.state.left=l<-14,e.state.right=l>14,e.state.up=c<-14,e.state.down=c>14,n.style.transform=`translate(${l}px,${c}px)`},a=l=>{if(l.pointerId!==s)return;const c=t.getBoundingClientRect();let d=l.clientX-(c.left+c.width/2),h=l.clientY-(c.top+c.height/2);const u=Math.hypot(d,h);u>38&&(d=d/u*38,h=h/u*38),r(d,h)},o=l=>{l.pointerId===s&&(s=null,r(0,0))};t.addEventListener("pointerdown",l=>{l.stopPropagation(),s=l.pointerId,t.setPointerCapture(s),a(l)}),t.addEventListener("pointermove",a),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o)}function qd(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new hn;let c=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,d),c+=f}}if(t){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+d);d+=i[u].attributes.position.count}l.setIndex(h)}for(const d in r){const h=jd(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(const d in a){const h=a[d][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let _=0;_<a[d].length;++_)f.push(a[d][_][u]);const m=jd(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(m)}}return l}function jd(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}const a=new e(r),o=new Wt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const d=i[c];if(d.isInterleavedBufferAttribute){const h=l/t;for(let u=0,f=d.count;u<f;u++)for(let m=0;m<t;m++){const _=d.getComponent(u,m);o.setComponent(u+h,m,_)}}else a.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}function Zd(i,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===2||e===1){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===2)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class h0 extends Ls{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new _0(t)}),this.register(function(t){return new x0(t)}),this.register(function(t){return new A0(t)}),this.register(function(t){return new R0(t)}),this.register(function(t){return new C0(t)}),this.register(function(t){return new y0(t)}),this.register(function(t){return new M0(t)}),this.register(function(t){return new S0(t)}),this.register(function(t){return new b0(t)}),this.register(function(t){return new g0(t)}),this.register(function(t){return new T0(t)}),this.register(function(t){return new v0(t)}),this.register(function(t){return new w0(t)}),this.register(function(t){return new E0(t)}),this.register(function(t){return new p0(t)}),this.register(function(t){return new I0(t)}),this.register(function(t){return new P0(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=mr.extractUrlBase(e);a=mr.resolveURL(c,this.path)}else a=mr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Wc(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===$d){try{a[et.KHR_BINARY_GLTF]=new L0(e)}catch(h){s&&s(h);return}r=JSON.parse(a[et.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new X0(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(h){case et.KHR_MATERIALS_UNLIT:a[h]=new m0;break;case et.KHR_DRACO_MESH_COMPRESSION:a[h]=new D0(r,this.dracoLoader);break;case et.KHR_TEXTURE_TRANSFORM:a[h]=new N0;break;case et.KHR_MESH_QUANTIZATION:a[h]=new U0;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function f0(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const et={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class p0{constructor(e){this.parser=e,this.name=et.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const d=new Me(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],sn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new $c(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new tf(d),c.distance=h;break;case"spot":c=new Jh(d),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ui(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class m0{constructor(){this.name=et.KHR_MATERIALS_UNLIT}getMaterialType(){return ri}extendParams(e,t,n){const s=[];e.color=new Me(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],sn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(s)}}class g0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class _0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(o,o)}return Promise.all(r)}}class x0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class v0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class y0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Me(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],sn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,St)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class M0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class S0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Me().setRGB(o[0],o[1],o[2],sn),Promise.all(r)}}class b0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class T0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Me().setRGB(o[0],o[1],o[2],sn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,St)),Promise.all(r)}}class E0{constructor(e){this.parser=e,this.name=et.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class w0{constructor(e){this.parser=e,this.name=et.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class A0{constructor(e){this.parser=e,this.name=et.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class R0{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class C0{constructor(e){this.parser=e,this.name=et.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class I0{constructor(e){this.name=et.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,d=s.count,h=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,h,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(d*h);return a.decodeGltfBuffer(new Uint8Array(f),d,h,u,s.mode,s.filter),f})})}else return null}}class P0{constructor(e){this.name=et.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Mn.TRIANGLES&&c.mode!==Mn.TRIANGLE_STRIP&&c.mode!==Mn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(d=>(l[c]=d,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const d=c.pop(),h=d.isGroup?d.children:[d],u=c[0].count,f=[];for(const m of h){const _=new Be,g=new P,p=new Yt,x=new P(1,1,1),y=new Eo(m.geometry,m.material,u);for(let v=0;v<u;v++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&x.fromBufferAttribute(l.SCALE,v),y.setMatrixAt(v,_.compose(g,p,x));for(const v in l)if(v==="_COLOR_0"){const w=l[v];y.instanceColor=new To(w.array,w.itemSize,w.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,l[v]);Et.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const $d="glTF",Mr=12,Yd={JSON:1313821514,BIN:5130562};class L0{constructor(e){this.name=et.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Mr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==$d)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Mr,r=new DataView(e,Mr);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Yd.JSON){const c=new Uint8Array(e,Mr+a,o);this.content=n.decode(c)}else if(l===Yd.BIN){const c=Mr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class D0{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=et.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const d in a){const h=rl[d]||d.toLowerCase();o[h]=a[d]}for(const d in e.attributes){const h=rl[d]||d.toLowerCase();if(a[d]!==void 0){const u=n.accessors[e.attributes[d]],f=zs[u.componentType];c[h]=f.name,l[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,u){s.decodeDracoFile(d,function(f){for(const m in f.attributes){const _=f.attributes[m],g=l[m];g!==void 0&&(_.normalized=g)}h(f)},o,c,sn,u)})})}}class N0{constructor(){this.name=et.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class U0{constructor(){this.name=et.KHR_MESH_QUANTIZATION}}class Kd extends fr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,d=s-t,h=(n-t)/d,u=h*h,f=u*h,m=e*c,_=m-c,g=-2*f+3*u,p=f-u,x=1-g,y=p-u+h;for(let v=0;v!==o;v++){const w=a[_+v+o],A=a[_+v+l]*d,R=a[m+v+o],L=a[m+v]*d;r[v]=x*w+y*A+g*R+p*L}return r}}const F0=new Yt;class B0 extends Kd{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return F0.fromArray(r).normalize().toArray(r),r}}const Mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},zs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qd={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},Jd={33071:1001,33648:1002,10497:1e3},sl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},rl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},O0={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},al={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function k0(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new fn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),i.DefaultMaterial}function Yi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ui(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function z0(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,d=e.length;c<d;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,d=e.length;c<d;c++){const h=e[c];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(u)}if(s){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(u)}if(r){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const d=c[0],h=c[1],u=c[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function H0(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function G0(i){let e;const t=i.extensions&&i.extensions[et.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ol(t.attributes):e=i.indices+":"+ol(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ol(i.targets[n]);return e}function ol(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ll(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function V0(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const W0=new Be;class X0{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new f0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Xc(this.options.manager):this.textureLoader=new sf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Yi(r,o,s),ui(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,d]of a.children.entries())r(d,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[et.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(mr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=sl[s.type],o=zs[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Wt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=sl[s.type],c=zs[s.componentType],d=c.BYTES_PER_ELEMENT,h=d*l,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let _,g;if(f&&f!==h){const p=Math.floor(u/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count;let y=t.cache.get(x);y||(_=new c(o,p*f,s.count*f/d),y=new gc(_,f/d),t.cache.add(x,y)),g=new ar(y,l,u%f/d,m)}else o===null?_=new c(s.count*l):_=new c(o,u,s.count*l),g=new Wt(_,l,m);if(s.sparse!==void 0){const p=sl.SCALAR,x=zs[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new x(a[1],y,s.sparse.count*p),A=new c(a[2],v,s.sparse.count*l);o!==null&&(g=new Wt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let R=0,L=w.length;R<L;R++){const T=w[R];if(g.setX(T,A[R*l]),l>=2&&g.setY(T,A[R*l+1]),l>=3&&g.setZ(T,A[R*l+2]),l>=4&&g.setW(T,A[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return d.magFilter=Qd[u.magFilter]||1006,d.minFilter=Qd[u.minFilter]||1008,d.wrapS=Jd[u.wrapS]||1e3,d.wrapT=Jd[u.wrapT]||1e3,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==1003&&d.minFilter!==1006,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(h){c=!0;const u=new Blob([h],{type:a.mimeType});return l=o.createObjectURL(u),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const d=Promise.resolve(l).then(function(h){return new Promise(function(u,f){let m=u;t.isImageBitmapLoader===!0&&(m=function(_){const g=new Vt(_);g.needsUpdate=!0,u(g)}),t.load(mr.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return c===!0&&o.revokeObjectURL(l),ui(h,a),h.userData.mimeType=a.mimeType||V0(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[et.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[et.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[et.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Fc,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Pc,Ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return fn}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[et.KHR_MATERIALS_UNLIT]){const h=s[et.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Me(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],sn),o.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,St)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=2);const d=r.alphaMode||al.OPAQUE;if(d===al.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===al.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ri&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==ri&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ri){const h=r.emissiveFactor;o.emissive=new Me().setRGB(h[0],h[1],h[2],sn)}return r.emissiveTexture!==void 0&&a!==ri&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,St)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),ui(h,r),t.associations.set(h,{materials:e}),r.extensions&&Yi(s,h,r),h})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[et.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return eu(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],d=G0(c),h=s[d];if(h)a.push(h.promise);else{let u;c.extensions&&c.extensions[et.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=eu(new hn,c,t),s[d]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const d=a[l].material===void 0?k0(this.cache):this.getDependency("material",a[l].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],h=[];for(let f=0,m=d.length;f<m;f++){const _=d[f],g=a[f];let p;const x=c[f];if(g.mode===Mn.TRIANGLES||g.mode===Mn.TRIANGLE_STRIP||g.mode===Mn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Ch(_,x):new Lt(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Mn.TRIANGLE_STRIP?p.geometry=Zd(p.geometry,1):g.mode===Mn.TRIANGLE_FAN&&(p.geometry=Zd(p.geometry,2));else if(g.mode===Mn.LINES)p=new Nh(_,x);else if(g.mode===Mn.LINE_STRIP)p=new Co(_,x);else if(g.mode===Mn.LINE_LOOP)p=new Uh(_,x);else if(g.mode===Mn.POINTS)p=new Fh(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&H0(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ui(p,r),g.extensions&&Yi(s,p,g),t.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Yi(s,h[0],r),h[0];const u=new kt;r.extensions&&Yi(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new on(lt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ma(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ui(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,d=a.length;c<d;c++){const h=a[c];if(h){o.push(h);const u=new Be;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new bo(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],d=[];for(let h=0,u=s.channels.length;h<u;h++){const f=s.channels[h],m=s.samplers[f.sampler],_=f.target,g=_.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,x=s.parameters!==void 0?s.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(m),d.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],m=h[2],_=h[3],g=h[4],p=[];for(let x=0,y=u.length;x<y;x++){const v=u[x],w=f[x],A=m[x],R=_[x],L=g[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const T=n._createAnimationTracks(v,w,A,R,L);if(T)for(let b=0;b<T.length;b++)p.push(T[b])}return new Lo(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,d=o.length;c<d;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const d=c[0],h=c[1],u=c[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,W0)});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let d;if(r.isBone===!0?d=new wc:c.length>1?d=new kt:c.length===1?d=c[0]:d=new Et,d!==c[0])for(let h=0,u=c.length;h<u;h++)d.add(c[h]);if(r.name&&(d.userData.name=r.name,d.name=a),ui(d,r),r.extensions&&Yi(n,d,r),r.matrix!==void 0){const h=new Be;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);return s.associations.has(d)||s.associations.set(d,{}),s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new kt;n.name&&(r.name=s.createUniqueName(n.name)),ui(r,n),n.extensions&&Yi(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let d=0,h=l.length;d<h;d++)r.add(l[d]);const c=d=>{const h=new Map;for(const[u,f]of s.associations)(u instanceof Ln||u instanceof Vt)&&h.set(u,f);return d.traverse(u=>{const f=s.associations.get(u);f!=null&&h.set(u,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];Ri[r.path]===Ri.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(o);let c;switch(Ri[r.path]){case Ri.weights:c=Rs;break;case Ri.rotation:c=Cs;break;case Ri.position:case Ri.scale:c=Ps;break;default:switch(n.itemSize){case 1:c=Rs;break;case 2:case 3:default:c=Ps;break}break}const d=s.interpolation!==void 0?O0[s.interpolation]:2301,h=this._getArrayFromAccessor(n);for(let u=0,f=l.length;u<f;u++){const m=new c(l[u]+"."+Ri[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ll(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Cs?B0:Kd;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function q0(i,e,t){const n=e.attributes,s=new Jn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){const d=ll(zs[o.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new P,l=new P;for(let c=0,d=r.length;c<d;c++){const h=r[c];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const _=ll(zs[u.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new Fn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function eu(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=rl[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return rt.workingColorSpace!==sn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),ui(i,e),q0(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?z0(i,e.targets,t):i})}function j0(i){const e=new Map,t=new Map,n=i.clone();return tu(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function tu(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)tu(i.children[n],e.children[n],t)}const nu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Hs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Z0=new ma(-1,1,1,-1,0,1);class $0 extends hn{constructor(){super(),this.setAttribute("position",new un([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new un([0,2,0,0,2,0],2))}}const Y0=new $0;class cl{constructor(e){this._mesh=new Lt(Y0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Z0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class iu extends Hs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=rr.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new cl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class su extends Hs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class K0 extends Hs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Q0{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ne);this._width=n.width,this._height=n.height,t=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new iu(nu),this.copyPass.material.blending=0,this.clock=new af}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}su!==void 0&&(a instanceof su?n=!0:a instanceof K0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class J0 extends Hs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Me}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const ex={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Gs extends Hs{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new Me(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,a,{type:1016}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Rn(r,a,{type:1016});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Rn(r,a,{type:1016});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=ex;this.highPassUniforms=rr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=nu;this.copyUniforms=rr.clone(d.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Me,this.oldClearAlpha=1,this.basic=new ri,this.fsQuad=new cl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ne(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Gs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Gs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new an({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Gs.BlurDirectionX=new Ne(1,0),Gs.BlurDirectionY=new Ne(0,1);const tx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class nx extends Hs{constructor(){super();const e=tx;this.uniforms=rr.clone(e.uniforms),this.material=new Bh({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new cl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ix={uniforms:{tDiffuse:{value:null},uVignette:{value:.28},uSaturation:{value:1.08},uWarmth:{value:.02},uSpeedBlur:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uVignette;
    uniform float uSaturation;
    uniform float uWarmth;
    uniform float uSpeedBlur;
    varying vec2 vUv;
    void main() {
      vec2 dir = vUv - vec2(0.5);
      float dist = length(dir);
      vec4 col = texture2D(tDiffuse, vUv);
      if (uSpeedBlur > 0.01 && dist > 0.24) {
        float edgeMask = smoothstep(0.24, 0.72, dist) * uSpeedBlur;
        vec2 stepUv = dir * edgeMask * 0.032;
        vec4 accum = col * 0.42;
        accum += texture2D(tDiffuse, vUv - stepUv) * 0.24;
        accum += texture2D(tDiffuse, vUv - stepUv * 2.0) * 0.18;
        accum += texture2D(tDiffuse, vUv - stepUv * 3.0) * 0.16;
        col = accum;
      }
      float luma = dot(col.rgb, vec3(0.299, 0.587, 0.114));
      col.rgb = mix(vec3(luma), col.rgb, uSaturation);
      col.r += uWarmth;
      col.b -= uWarmth * 0.5;
      col.rgb *= smoothstep(0.92, 0.92 - uVignette, dist * 0.95);
      gl_FragColor = col;
    }
  `};class sx{constructor(e,t,n=110){this.scene=e,this.pool=[],this.active=[],this.textures=new Map,this.firedEffectTypes=new Set;const s={smoke:"../../assets/vendor/kenney-particles/PNG (Black background)/Rotated/flame_06_rotated.png",spark:"../../assets/vendor/kenney-particles/PNG (Black background)/Rotated/spark_05_rotated.png",star:"../../assets/vendor/kenney-particles/PNG (Black background)/Rotated/spark_06_rotated.png",ring:"../../assets/vendor/kenney-particles/PNG (Black background)/Rotated/muzzle_01_rotated.png",flame:"../../assets/vendor/kenney-particles/PNG (Black background)/Rotated/flame_05_rotated.png"};for(const[r,a]of Object.entries(s)){const o=t.load(a);o.colorSpace=St,this.textures.set(r,o)}for(let r=0;r<n;r++){const a=new _c({map:this.textures.get("spark")??null,color:16777215,transparent:!0,depthWrite:!1,blending:2}),o=new Ah(a);o.visible=!1,o.userData.isVfx=!0,this.scene.add(o),this.pool.push(o)}}emit(e,t,n,s,r,a=14,o=7,l=.9){this.firedEffectTypes.add(e);const c=e==="boost"?"flame":e==="confetti"?"star":e==="dust"||e==="slime"?"smoke":e==="impact"?"ring":"spark",d=this.textures.get(c)??null;for(let h=0;h<a;h++){const u=this.pool.pop();if(!u)break;const f=u.material;f.map=d,f.color.setHex(r[h%r.length]),f.opacity=.95,u.position.set(t,n,s);const m=l*(.7+Math.random()*.65);u.scale.set(m,m,1),u.visible=!0;const _=Math.random()*Math.PI*2,g=2+Math.random()*o*.85,p=(.3+Math.random()*.8)*o;this.active.push({sprite:u,vx:Math.cos(_)*p,vy:g,vz:Math.sin(_)*p,life:0,maxLife:.4+Math.random()*.35,startScale:m})}}update(e,t=14){for(let n=this.active.length-1;n>=0;n--){const s=this.active[n];if(s.life+=e,s.life>=s.maxLife){s.sprite.visible=!1,this.pool.push(s.sprite),this.active.splice(n,1);continue}s.vy-=t*e,s.sprite.position.x+=s.vx*e,s.sprite.position.y+=s.vy*e,s.sprite.position.z+=s.vz*e;const r=1-s.life/s.maxLife;s.sprite.material.opacity=Math.max(0,r);const a=s.startScale*(.5+r*.7);s.sprite.scale.set(a,a,1)}}}function ru(i,e=!0,t=!0){i.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)})}function dl(i,e){i.userData.gltfModel=e,i.traverse(t=>{t.userData.gltfModel=e})}function rx(i){const e=Math.max(320,i.container.clientWidth||window.innerWidth),t=Math.max(240,i.container.clientHeight||window.innerHeight),n=new wh;n.background=new Me(i.skyColor),n.fog=new ea(i.fogColor,i.fogNear,i.fogFar);const s=new on(i.fov??60,e/t,.2,i.fogFar+180),r=new S_({antialias:!0,powerPreference:"high-performance"});r.info.autoReset=!1,r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),r.setSize(e,t),r.outputColorSpace=St,r.toneMapping=4,r.toneMappingExposure=1.08;const a=i.shadows!==!1;a&&(r.shadowMap.enabled=!0,r.shadowMap.type=2),i.container.appendChild(r.domElement);const o=new Kh(15660799,4939076,.9);o.position.set(0,50,0),n.add(o);const l=new $c(16774628,2.25);if(l.position.set(36,52,28),a){const O=i.shadowExtent??48;l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.camera.near=2,l.shadow.camera.far=170,l.shadow.camera.left=-O,l.shadow.camera.right=O,l.shadow.camera.top=O,l.shadow.camera.bottom=-O,l.shadow.bias=-5e-4}n.add(l),n.add(l.target);const c=new Q0(r),d=new J0(n,s),h=new Gs(new Ne(e,t),.35,.35,.92),u=new iu(ix),f=new nx;c.addPass(d),c.addPass(h),c.addPass(u),c.addPass(f);let m="high";const _=new Xc;_.setCrossOrigin("anonymous");const g=new h0;g.setCrossOrigin("anonymous");const p=Math.min(8,r.capabilities.getMaxAnisotropy()),x=new Map,y=new Map,v=new Set,w=[],A=new Set,R={loadedUrls:v,loadGLB(O){v.add(O);let D=x.get(O);return D||(D=new Promise((Z,Y)=>{g.load(O,H=>{ru(H.scene,!0,!0),dl(H.scene,O),Z(H)},void 0,H=>Y(H))}),x.set(O,D)),D.then(Z=>{const Y=Z.scene.clone(!0);return dl(Y,O),{...Z,scene:Y}})},async loadSkinnedCharacter(O){v.add(O);const D=await new Promise((Y,H)=>{g.load(O,Y,void 0,H)}),Z=D.animations||[];return{clips:Z,instantiate(Y,H=[1,1,1]){const te=j0(D.scene);if(te.scale.set(H[0],H[1],H[2]),ru(te,!0,!0),dl(te,O),Y!==void 0){const X=new fn({color:new Me(Y),roughness:.55,metalness:.08});te.traverse(Q=>{const re=Q;re.isMesh&&(re.material=X)})}const q=new vf(te),k=new Map;for(const X of Z)k.set(X.name,q.clipAction(X));const z={root:te,mixer:q,actions:k,currentClip:"",play(X,Q=.16,re=!1){if(z.currentClip===X)return;const N=k.get(X)??k.get("Idle_Loop")??k.values().next().value;if(!N)return;const V=k.get(z.currentClip);V&&V!==N&&V.fadeOut(Q),N.reset(),re&&(N.clampWhenFinished=!0),N.fadeIn(Q).play(),z.currentClip=X}};return z.play("Idle_Loop",0),w.push(z),z}}},loadTexture(O,D=1,Z=1,Y=!0){v.add(O),A.add(O);const H=_.load(O);return H.wrapS=1e3,H.wrapT=1e3,H.repeat.set(D,Z),H.anisotropy=p,Y&&(H.colorSpace=St),H},loadSkyEnvironment(O="../../assets/textures/sky_day.jpg"){v.add(O),A.add(O);const D=y.get(O);return D?(n.background=D.bg,n.environment=D.env,Promise.resolve()):new Promise(Z=>{_.load(O,Y=>{Y.mapping=303,Y.colorSpace=St,n.background=Y;const H=new _a(r);H.compileEquirectangularShader();const te=H.fromEquirectangular(Y);n.environment=te.texture,y.set(O,{bg:Y,env:te.texture}),H.dispose(),Z()},void 0,()=>Z())})}},L=new sx(n,_,110);let T=0;const b=()=>{const O=Math.max(320,i.container.clientWidth||window.innerWidth),D=Math.max(240,i.container.clientHeight||window.innerHeight);s.aspect=O/D,s.updateProjectionMatrix(),r.setSize(O,D),c.setSize(O,D),h.setSize(O,D)};return window.addEventListener("resize",b),{scene:n,camera:s,renderer:r,composer:c,sunLight:l,particles:L,assets:R,setQualityTier(O,D){m=O;const Z=O==="low"?Math.min(D,.72):O==="medium"?Math.min(D,1):Math.min(D,1.5);r.setPixelRatio(Z);const Y=O!=="low";if(r.shadowMap.enabled=Y,l.castShadow=Y,Y){const H=O==="high"?1024:512;l.shadow.mapSize.x!==H&&(l.shadow.mapSize.set(H,H),l.shadow.map?.dispose(),l.shadow.map=null)}h.enabled=O==="high"},setSpeedBlur(O){u.uniforms.uSpeedBlur.value=Math.max(0,Math.min(1,O))},renderFrame(){r.info.reset(),m==="low"?r.render(n,s):c.render()},shake(O){T=Math.min(1.1,Math.max(T,O))},getSceneStats(){let O=0,D=0,Z=0;const Y=new Set;let H=0;n.traverse(k=>{if(!k.visible)return;const z=k;if(z.isMesh&&z.geometry){O++;const X=z.geometry.getIndex(),Q=z.geometry.getAttribute("position"),re=X?X.count/3:Q?Q.count/3:0,N=z.isInstancedMesh?Math.max(1,z.count):1,V=re*N;k.userData.gltfModel?(D+=V,Y.add(String(k.userData.gltfModel))):k.userData.isVfx||(Z+=V),k.isSkinnedMesh&&H++}});const te=Math.max(1,D+Z),q=w.filter(k=>k.currentClip.length>0).length;return{visibleMeshes:O,gltfTriangles:Math.round(D),primitiveTriangles:Math.round(Z),primitiveTriangleShare:Number((Z/te).toFixed(4)),uniqueGltfModels:Y.size,skinnedAnimatedCharacters:H,animationClipsPlaying:q,textureCount:A.size+5,shadowsEnabled:r.shadowMap.enabled,postPasses:c.passes.filter(k=>k.enabled).length,activeParticleSystems:1,distinctParticleEffectsFired:L.firedEffectTypes.size,drawCalls:r.info.render.calls,triangles:r.info.render.triangles}},dispose(){window.removeEventListener("resize",b),c.dispose(),r.dispose()},get _shake(){if(T<=.001)return 0;const O=T;return T=Math.max(0,T-.045),O}}}function ax(i,e){const t=e._shake||0;t>.001&&(i.position.x+=(Math.random()-.5)*t,i.position.y+=(Math.random()-.5)*t*.7)}function ox(i){const e=i.index?i.toNonIndexed():i.clone();e.getAttribute("normal")||e.computeVertexNormals();for(const t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function Sr(i,e){i.updateMatrixWorld(!0);const t=i.matrixWorld.clone().invert(),n=[],s=new Me;let r=null,a=!0,o=!1;i.traverse(f=>{const m=f;if(!m.isMesh||!m.geometry)return;const _=Array.isArray(m.material)?m.material[0]:m.material;_?.map?(o=!0,r?r!==_.map&&(a=!1):r=_.map):o&&(a=!1)});const l=!!(o&&r&&a);if(i.traverse(f=>{const m=f;if(!m.isMesh||!m.geometry)return;const _=Array.isArray(m.material)?m.material[0]:m.material,g=ox(m.geometry);if(!l&&g.getAttribute("uv")&&g.deleteAttribute("uv"),l&&!g.getAttribute("uv")){const x=g.getAttribute("position").count;g.setAttribute("uv",new Wt(new Float32Array(x*2),2))}const p=t.clone().multiply(m.matrixWorld);if(g.applyMatrix4(p),!l){const x=g.getAttribute("position"),y=new Float32Array(x.count*3);if(_&&_.color){const v=(_.name||"").toLowerCase();!!(e&&e.includes("kenney-nature"))?v.includes("leaf")||v.includes("foliage")||v.includes("pine")?e?.includes("dark")?s.setHex(1458728):e?.includes("palm")?s.setHex(3111480):s.setHex(1989681):v.includes("wood")||v.includes("bark")||v.includes("trunk")?s.setHex(4927003):v.includes("grass")?s.setHex(2973239):v.includes("dirt")||v.includes("rock")||v.includes("stone")?s.setHex(5397094):s.copy(_.color):s.copy(_.color)}else s.setHex(9741240);for(let v=0;v<x.count;v++)y[v*3]=s.r,y[v*3+1]=s.g,y[v*3+2]=s.b;g.setAttribute("color",new Wt(y,3))}n.push(g)}),n.length===0)return null;const c=n.length===1?n[0]:qd(n,!1);if(!c)return null;const d=!!(e&&(e.includes("kenney-nature")||e.includes("kenney-racing")||e.includes("decoration-"))),h=l?new fn({map:r,roughness:.72,metalness:.08}):new fn({vertexColors:!0,roughness:d?.84:.44,metalness:d?.04:.34}),u=new Lt(c,h);return u.castShadow=!1,u.receiveShadow=!0,e&&(u.userData.gltfModel=e),u}function au(i,e,t=!1){const n=new Set;for(const s of e)s&&n.add(s);i.updateMatrixWorld(!0),ou(i,n,t);for(const s of n)ou(s,new Set([...n].filter(r=>r!==s)),t)}function ou(i,e,t){const n=new Map,s=o=>{if(e.has(o)||!o.visible)return;const l=o;if(l.isMesh&&o!==i&&!l.isInstancedMesh&&!l.isSkinnedMesh&&l.children.length===0){const c=lx(l,t);if(c){const d=n.get(c);d?d.push(l):n.set(c,[l])}}for(const c of o.children)s(c)};s(i);const r=i.matrixWorld.clone().invert(),a=new Me;for(const o of n.values()){if(o.length<2)continue;const l=m=>m.geometry.getAttribute("position").count,c=o.reduce((m,_)=>l(_)>l(m)?_:m).material,d=o.map(m=>{const _=m.material,g=m.geometry.getAttribute("color"),p=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();p.getAttribute("normal")||p.computeVertexNormals();const x=_.vertexColors&&g?p.getAttribute("color"):null,y=p.getAttribute("position").count,v=new Float32Array(y*3);for(let w=0;w<y;w++)a.copy(_.color),x&&a.setRGB(a.r*x.getX(w),a.g*x.getY(w),a.b*x.getZ(w)),a.toArray(v,w*3);for(const w of Object.keys(p.attributes))w!=="position"&&w!=="normal"&&!(w==="uv"&&_.map)&&p.deleteAttribute(w);return p.setAttribute("color",new Wt(v,3)),p.applyMatrix4(r.clone().multiply(m.matrixWorld)),p}),h=qd(d,!1);if(!h)continue;const u=c.clone();u.color.setHex(16777215),u.vertexColors=!0;const f=new Lt(h,u);f.name="static_batch",f.castShadow=o[0].castShadow,f.receiveShadow=o[0].receiveShadow,f.userData.gltfModel=o.find(m=>m.userData.gltfModel)?.userData.gltfModel;for(const m of o)m.removeFromParent();i.add(f)}}function lx(i,e){const t=i.material;if(Array.isArray(i.material)||!t.isMeshStandardMaterial||t.type!=="MeshStandardMaterial"||t.transparent||t.emissive.getHex()!==0||t.normalMap||t.roughnessMap||t.alphaMap||t.map&&!i.geometry.getAttribute("uv")||i.matrixWorld.determinant()<0)return null;if(e)return[t.map?.uuid??"-",t.metalness>.6,t.side,i.castShadow,i.receiveShadow].join("|");const n=s=>Math.round(s*5)/5;return[t.map?.uuid??"-",n(t.roughness),n(t.metalness),t.side,i.castShadow,i.receiveShadow].join("|")}class cx{constructor(){this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.muted=!1,this.volume=.7,this.ducked=!1,this.musicTimer=null,this.stepIdx=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes(),this.startMusicLoop())}setMuted(e){this.muted=e,this.applyVolumes()}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.applyVolumes()}setDucked(e){this.ducked=e,this.applyVolumes()}applyVolumes(){if(!this.ctx||!this.masterGain||!this.musicGain||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.muted?0:this.volume;this.masterGain.gain.setTargetAtTime(t,e,.04),this.musicGain.gain.setTargetAtTime(this.ducked?.08:.22,e,.08),this.sfxGain.gain.setTargetAtTime(.65,e,.04)}startMusicLoop(){if(this.musicTimer!==null)return;const e=[130.81,130.81,164.81,196,220,196,164.81,146.83],t=[523.25,0,659.25,587.33,783.99,0,659.25,880,783.99,659.25,587.33,0,523.25,659.25,783.99,1046.5];this.musicTimer=window.setInterval(()=>{if(!this.ctx||!this.musicGain||this.ctx.state!=="running"||this.muted)return;const n=this.ctx.currentTime,s=this.stepIdx++;if(s%2===0){const a=e[s/2%e.length],o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(a,n),l.gain.setValueAtTime(.24,n),l.gain.exponentialRampToValueAtTime(.001,n+.19),o.connect(l),l.connect(this.musicGain),o.start(n),o.stop(n+.2)}const r=t[s%t.length];if(r>0){const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(r,n),o.gain.setValueAtTime(.14,n),o.gain.exponentialRampToValueAtTime(.001,n+.16),a.connect(o),o.connect(this.musicGain),a.start(n),a.stop(n+.17)}},225)}playTone(e,t,n,s="sine",r=.28,a=0){if(!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(e,o),t!==e&&l.frequency.exponentialRampToValueAtTime(Math.max(30,t),o+n),c.gain.setValueAtTime(r,o),c.gain.exponentialRampToValueAtTime(.001,o+n),l.connect(c),c.connect(this.sfxGain),l.start(o),l.stop(o+n+.01)}playJump(){this.playTone(280,640,.15,"triangle",.26)}playDive(){this.playTone(460,210,.16,"sawtooth",.16),this.playTone(620,880,.09,"sine",.14,.04)}playPush(e){e?(this.playTone(180,520,.14,"square",.22),this.playTone(540,320,.12,"triangle",.24,.05)):this.playTone(300,190,.1,"triangle",.14)}playBounce(){this.playTone(220,920,.24,"sine",.34),this.playTone(340,1180,.18,"triangle",.22,.04)}playBonk(){this.playTone(165,72,.22,"sawtooth",.32),this.playTone(280,120,.16,"square",.16,.02)}playDoorBreak(){this.playTone(190,65,.18,"square",.26),this.playTone(520,1040,.2,"triangle",.28,.05)}playHexCrack(){this.playTone(680,320,.1,"triangle",.14)}playQuestionChime(){this.playTone(523.25,523.25,.11,"sine",.22,0),this.playTone(659.25,659.25,.11,"sine",.22,.08),this.playTone(783.99,783.99,.18,"triangle",.26,.16)}playCorrect(){this.playTone(523.25,659.25,.12,"triangle",.28,0),this.playTone(659.25,783.99,.12,"triangle",.28,.09),this.playTone(783.99,1046.5,.24,"sine",.32,.18)}playWrong(){this.playTone(240,175,.18,"sawtooth",.24,0),this.playTone(175,110,.28,"sawtooth",.24,.14)}playCountdown(e){e?this.playTone(880,1320,.32,"triangle",.34):this.playTone(440,440,.14,"triangle",.26)}playQualified(){[523.25,659.25,783.99,1046.5].forEach((t,n)=>this.playTone(t,t,.22,"triangle",.3,n*.09))}playUiTick(){this.playTone(640,760,.045,"sine",.14)}playUiConfirm(){this.playTone(520,880,.1,"triangle",.22)}playStarPickup(){this.playTone(880,1174.66,.08,"sine",.22,0),this.playTone(1174.66,1567.98,.14,"triangle",.24,.06)}}const Wn=[{id:"door-dash",name:"Door Dash Gauntlet",shortName:"Door Dash",kind:"race",objective:"Smash through the right answer doors, dodge sweepers, and reach the Finish Arch!",questionRule:"RIGHT DOOR SHATTERS + TURBO LAUNCH · WRONG DOOR BOUNCES YOU BACK!",durationSec:90,qualifyTarget:16,accentHex:"#ff2a85"},{id:"hexa-drop",name:"Hexa-Drop Arena",shortName:"Hexa-Drop",kind:"survival",objective:"Stay off the pink slime across 3 shrinking hex floors — tiles vanish as you run!",questionRule:"STAND ON THE RIGHT COLOR BEFORE 0s — WRONG QUADRANTS DROP AWAY!",durationSec:75,qualifyTarget:10,accentHex:"#00e5ff"},{id:"jump-showdown",name:"Jump Showdown",shortName:"Jump Showdown",kind:"survival",objective:"Leap over the accelerating spinning sweeper beam while wedges collapse around you!",questionRule:"STAND ON THE RIGHT WEDGE BEFORE 0s — WRONG WEDGES DROP INTO SLIME!",durationSec:75,qualifyTarget:10,accentHex:"#f59e0b"},{id:"perfect-match",name:"Perfect Match Arena",shortName:"Perfect Match",kind:"survival",objective:"Read the Giant Jumbotron, sprint to the matching tile, and shove rivals off!",questionRule:"GET TO THE RIGHT TILE. WRONG ONES DROP INTO THE SLIME!",durationSec:75,qualifyTarget:12,accentHex:"#ec4899"},{id:"tilt-tumble",name:"Tilt & Tumble",shortName:"Tilt & Tumble",kind:"race",objective:"Balance on live weight-tilting see-saws and dash across the right answer bridge!",questionRule:"RIGHT BRIDGE TURBO-BOOSTS · WRONG BRIDGES FLIP OPEN LIKE TRAPDOORS!",durationSec:90,qualifyTarget:12,accentHex:"#a3e635"},{id:"fruit-chute",name:"Fruit Chute Cannon Run",shortName:"Fruit Chute",kind:"race",objective:"Charge up the reverse conveyor dodging giant donuts, watermelons & star cannonballs!",questionRule:"PASS THE RIGHT GATE FOR AN INVINCIBLE ROCKET SHIELD!",durationSec:85,qualifyTarget:14,accentHex:"#fb923c"},{id:"slime-ascent",name:"Slime Ascent",shortName:"Slime Ascent",kind:"survival",objective:"Outclimb the rising neon pink slime past sliding pistons & rolling boulders!",questionRule:"STEP ON THE RIGHT SPRING PAD TO SKY-LAUNCH OVER OBSTACLES!",durationSec:95,qualifyTarget:12,accentHex:"#f472b6"},{id:"crown-summit",name:"Crown Summit Finale",shortName:"Crown Finale",kind:"finale",objective:"Dodge cannon boulders, smash the express gate, and jump to grab the Golden Crown!",questionRule:"RIGHT EXPRESS GATE LAUNCHES YOU TOWARD THE CROWN!",durationSec:80,qualifyTarget:1,accentHex:"#facc15"}],Xn=[{id:"berry",label:"Berry Pop",color:16722565,hex:"#ff2a85"},{id:"cyber",label:"Cyber Splash",color:58879,hex:"#00e5ff"},{id:"sunburst",label:"Sunburst",color:16436245,hex:"#facc15"},{id:"lime",label:"Neon Lime",color:8702998,hex:"#84cc16"},{id:"grape",label:"Grape Fizz",color:9133302,hex:"#8b5cf6"},{id:"tangerine",label:"Tangerine",color:16347926,hex:"#f97316"},{id:"cobalt",label:"Cobalt Bolt",color:2450411,hex:"#2563eb"},{id:"crimson",label:"Crimson Jet",color:14753096,hex:"#e11d48"},{id:"emerald",label:"Mint Dash",color:1096065,hex:"#10b981"},{id:"bubblegum",label:"Bubblegum",color:16020150,hex:"#f472b6"},{id:"pearl",label:"Cloud Pearl",color:16317180,hex:"#f8fafc"},{id:"midnight",label:"Midnight",color:3359061,hex:"#334155"}],hi=[{id:"hat-crown",label:"Royal Crown"},{id:"hat-wizard",label:"Wizard Hat"},{id:"hat-viking",label:"Viking Helm"},{id:"hat-chef",label:"Chef Toque"},{id:"hat-propeller",label:"Propeller Cap"},{id:"hat-halo",label:"Golden Halo"},{id:"hat-ears",label:"Cat Ears"},{id:"hat-visor",label:"Space Visor"}];function qn(i,e=18){const t=`width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" aria-hidden="true" style="flex:0 0 auto;display:inline-block;vertical-align:middle;"`;switch(i){case"crown":return`<svg ${t}><path d="M3 18L4.5 7.5L9.5 11.5L12 5L14.5 11.5L19.5 7.5L21 18H3Z" fill="#fde047" stroke="#0b0f19" stroke-width="2.2" stroke-linejoin="round"/><rect x="3" y="18" width="18" height="3" rx="1.2" fill="#f59e0b" stroke="#0b0f19" stroke-width="2"/></svg>`;case"flag":return`<svg ${t}><path d="M5 3V21" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/><path d="M6 4H19L16.5 8.5L19 13H6V4Z" fill="#ff2a85" stroke="#0b0f19" stroke-width="2" stroke-linejoin="round"/></svg>`;case"jump":return`<svg ${t}><path d="M12 4L19 11H14.5V20H9.5V11H5L12 4Z" fill="#a3e635" stroke="#0b0f19" stroke-width="2.2" stroke-linejoin="round"/></svg>`;case"dive":return`<svg ${t}><path d="M4 13L13 5L20 12L15 19H7L4 13Z" fill="#00e5ff" stroke="#0b0f19" stroke-width="2.2" stroke-linejoin="round"/><path d="M9 12H15" stroke="#0b0f19" stroke-width="2.2" stroke-linecap="round"/></svg>`;case"push":return`<svg ${t}><circle cx="12" cy="12" r="8.5" fill="#ff2a85" stroke="#0b0f19" stroke-width="2.2"/><path d="M8 12H16M13 8.5L16.5 12L13 15.5" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;case"bolt":return`<svg ${t}><path d="M13 2L4 14H11L10 22L20 10H13L13 2Z" fill="#fde047" stroke="#0b0f19" stroke-width="2" stroke-linejoin="round"/></svg>`;case"trophy":return`<svg ${t}><path d="M6 4H18V10C18 13.3 15.3 16 12 16C8.7 16 6 13.3 6 10V4Z" fill="#fde047" stroke="#0b0f19" stroke-width="2.2"/><path d="M9 20H15M12 16V20" stroke="#f59e0b" stroke-width="2.4" stroke-linecap="round"/></svg>`;case"shirt":return`<svg ${t}><path d="M8 4L12 6L16 4L20 8L17.5 11L16 10V20H8V10L6.5 11L4 8L8 4Z" fill="#00e5ff" stroke="#0b0f19" stroke-width="2" stroke-linejoin="round"/></svg>`;case"sound":return`<svg ${t}><path d="M4 9H8L13 5V19L8 15H4V9Z" fill="#fde047" stroke="#0b0f19" stroke-width="2" stroke-linejoin="round"/><path d="M16.5 8.5C18 10 18 14 16.5 15.5" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"/></svg>`;case"mute":return`<svg ${t}><path d="M4 9H8L13 5V19L8 15H4V9Z" fill="#94a3b8" stroke="#0b0f19" stroke-width="2" stroke-linejoin="round"/><path d="M16 9L21 15M21 9L16 15" stroke="#ff2a85" stroke-width="2.4" stroke-linecap="round"/></svg>`;case"check":return`<svg ${t}><circle cx="12" cy="12" r="9" fill="#22c55e" stroke="#0b0f19" stroke-width="2.2"/><path d="M8 12.5L10.8 15.2L16.5 9.2" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;case"star":return`<svg ${t}><path d="M12 2.5L14.9 8.4L21.4 9.3L16.7 13.9L17.8 20.4L12 17.3L6.2 20.4L7.3 13.9L2.6 9.3L9.1 8.4L12 2.5Z" fill="#fde047" stroke="#0b0f19" stroke-width="2.1" stroke-linejoin="round"/></svg>`}}class dx{constructor(e,t){this.menuOpen=!1,this.toastTimer=null,this.muted=!1,this.volume=.7,this.roundBtns=new Map,this.costumeBtns=new Map,this.hatBtns=new Map,this.selectedRound=t.initialRound,this.selectedCostume=t.initialCostumeId,this.selectedHat=t.initialHatId;const n=document.createElement("style");n.textContent=`
      .fg-hud { position:absolute; inset:0; pointer-events:none; z-index:20; font-family:'Fredoka','Plus Jakarta Sans','Segoe UI',system-ui,sans-serif; color:#ffffff; overflow:hidden; }
      .fg-card {
        background: linear-gradient(175deg, #212c56 0%, #111834 100%);
        border: 3.5px solid #0b0f19;
        border-radius: 18px;
        box-shadow: 0 5px 0 #0b0f19, inset 0 2px 0 rgba(255,255,255,0.22);
      }
      .fg-btn {
        pointer-events: auto;
        cursor: pointer;
        border: 3px solid #0b0f19;
        border-radius: 14px;
        font-family: inherit;
        font-weight: 800;
        box-shadow: 0 4px 0 #0b0f19, inset 0 2px 0 rgba(255,255,255,0.3);
        transition: transform 0.1s cubic-bezier(.34,1.56,.64,1), box-shadow 0.1s;
      }
      .fg-btn:hover { transform: translateY(-2px) scale(1.03); }
      .fg-btn:active { transform: translateY(2px) scale(0.96); box-shadow: 0 1px 0 #0b0f19; }
      @keyframes fgStampPop { 0% { transform: scale(2.1) rotate(-10deg); opacity: 0; } 55% { transform: scale(0.95) rotate(2deg); opacity: 1; } 100% { transform: scale(1) rotate(-2deg); opacity: 1; } }
      .fg-stamp-pop { animation: fgStampPop 0.34s cubic-bezier(.22,1.4,.36,1) forwards; }
      .fg-top-left { position:absolute; top:18px; left:18px; display:flex; align-items:flex-start; gap:10px; }
      .fg-top-right { position:absolute; top:18px; right:18px; display:flex; gap:8px; align-items:center; pointer-events:auto; }
      .fg-toast { position:absolute; bottom:104px; left:50%; transform:translateX(-50%); padding:7px 20px; border-radius:999px; font-size:15px; font-weight:900; opacity:0; transition:opacity 0.16s; z-index:28; white-space:nowrap; }
      @media (max-width: 960px) {
        .fg-top-left { top:10px; left:10px; gap:6px; transform:scale(0.84); transform-origin:top left; }
        .fg-top-right { top:10px; right:10px; gap:6px; transform:scale(0.86); transform-origin:top right; }
        .fg-toast { font-size:13px; padding:5px 14px; }
        .fg-bottom-bar { transform:scale(0.86); transform-origin:bottom right; bottom:10px !important; right:10px !important; }
        .fg-emote-bar { transform:scale(0.86); transform-origin:bottom left; bottom:10px !important; left:10px !important; }
      }
      @media (max-width: 560px) {
        .fg-emote-bar { display:none !important; }
        .fg-top-left { transform:scale(0.7); }
        .fg-top-right { transform:scale(0.78); }
        .fg-top-right span { display:none; }
        .fg-bottom-bar { left:10px; justify-content:flex-end; transform:scale(0.8); }
        .fg-toast { max-width:92%; overflow:hidden; text-overflow:ellipsis; }
      }
      @media (prefers-reduced-motion: reduce) {
        .fg-btn, .fg-stamp-pop { animation: none !important; transition: none !important; }
      }
    `,document.head.appendChild(n),this.root=document.createElement("div"),this.root.className="fg-hud",e.appendChild(this.root);const s=document.createElement("div");s.className="fg-top-left qr-yield";const r=document.createElement("div");r.className="fg-card",r.style.cssText="padding:8px 14px;background:linear-gradient(160deg,#ff2a85 0%,#be185d 100%);border-bottom:5px solid #0b0f19;min-width:132px;";const a=document.createElement("div");a.style.cssText="font-size:10px;font-weight:900;letter-spacing:0.08em;color:#fde047;text-transform:uppercase;",a.textContent="QUALIFIED",this.qualVal=document.createElement("div"),this.qualVal.style.cssText="font-size:24px;font-weight:900;line-height:1.08;color:#ffffff;text-shadow:2px 2px 0 #0b0f19;",this.qualVal.textContent="0 / 16",r.append(a,this.qualVal);const o=document.createElement("div");o.className="fg-card",o.style.cssText="padding:8px 14px;border-bottom:5px solid #00e5ff;max-width:215px;",this.roundTitleEl=document.createElement("div"),this.roundTitleEl.style.cssText="font-size:14px;font-weight:900;color:#ffffff;display:flex;align-items:center;gap:5px;white-space:nowrap;text-shadow:2px 2px 0 #0b0f19;",this.roundTitleEl.innerHTML=`${qn("flag",15)}<span>Door Dash</span>`,this.timerVal=document.createElement("div"),this.timerVal.style.cssText="font-size:13px;font-weight:900;color:#a3e635;font-variant-numeric:tabular-nums;",this.timerVal.textContent="1:25 LEFT",this.livePill=document.createElement("div"),this.livePill.style.cssText="font-size:11px;font-weight:800;color:#38bdf8;margin-top:1px;",this.livePill.textContent="24 Runners · Solo + Bots",o.append(this.roundTitleEl,this.timerVal,this.livePill),s.append(r,o),this.starPill=document.createElement("div"),this.starPill.className="fg-card",this.starPill.style.cssText="padding:8px 12px;background:linear-gradient(160deg,#f59e0b,#d97706);display:flex;align-items:center;gap:5px;font-size:17px;font-weight:900;color:#ffffff;text-shadow:2px 2px 0 #0b0f19;",this.starPill.innerHTML=`${qn("star",18)}<span>0</span>`,s.appendChild(this.starPill),this.root.appendChild(s),this.penaltyPill=document.createElement("div"),this.penaltyPill.className="fg-card qr-yield",this.penaltyPill.style.cssText="position:absolute;top:94px;left:18px;display:none;align-items:center;gap:6px;padding:6px 14px;background:linear-gradient(90deg,#ff2a85,#dc2626);font-size:12px;font-weight:900;",this.root.appendChild(this.penaltyPill);const l=document.createElement("div");l.className="fg-top-right qr-yield";const c=document.createElement("button");c.type="button",c.className="fg-btn",c.setAttribute("aria-label","Toggle sound mute"),c.style.cssText="background:#1e293b;color:#ffffff;padding:8px 11px;font-size:13px;display:inline-flex;align-items:center;",c.innerHTML=qn("sound",18),c.addEventListener("click",()=>{this.muted=!this.muted,c.innerHTML=qn(this.muted?"mute":"sound",18),t.onAudioChange(this.muted,this.volume)});const d=document.createElement("button");d.type="button",d.className="fg-btn",d.setAttribute("aria-label","Open rounds and wardrobe menu"),d.style.cssText="background:linear-gradient(160deg,#00e5ff,#0284c7);color:#0b0f19;padding:8px 14px;font-size:13px;display:inline-flex;align-items:center;gap:6px;",d.innerHTML=`${qn("shirt",16)}<span>Rounds &amp; Locker [Esc]</span>`,d.addEventListener("click",()=>{t.onUiSound("confirm"),this.toggleMenu(t.onTogglePause)}),l.append(c,d),this.root.appendChild(l),this.ribbon=new l0(this.root,{accent:"#ff7ab8"}),this.introBanner=document.createElement("div"),this.introBanner.className="fg-card",this.introBanner.style.cssText="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);padding:18px 30px;text-align:center;border-top:6px solid #fde047;display:none;z-index:30;max-width:520px;",this.root.appendChild(this.introBanner),this.stampEl=document.createElement("div"),this.stampEl.style.cssText="position:absolute;inset:0;display:none;align-items:center;justify-content:center;pointer-events:none;z-index:34;",this.root.appendChild(this.stampEl),this.toastEl=document.createElement("div"),this.toastEl.className="fg-card fg-toast",this.root.appendChild(this.toastEl);const h=document.createElement("div");h.className="fg-emote-bar",h.style.cssText="position:absolute;bottom:18px;left:18px;display:flex;gap:6px;pointer-events:auto;";const u=[{id:"wave",label:"Wave! [1]",bg:"#38bdf8"},{id:"cheer",label:"Woohoo! [2]",bg:"#a3e635"},{id:"gg",label:"GG! [3]",bg:"#fde047"}];for(const x of u){const y=document.createElement("button");y.type="button",y.className="fg-btn",y.textContent=x.label,y.style.cssText=`background:${x.bg};color:#0b0f19;padding:6px 11px;font-size:12px;`,y.addEventListener("click",()=>{t.onUiSound("tick"),t.onEmote(x.id)}),h.appendChild(y)}this.root.appendChild(h);const f=document.createElement("div");f.className="fg-bottom-bar",f.style.cssText="position:absolute;bottom:18px;right:18px;display:flex;gap:8px;pointer-events:auto;";const m=(x,y,v,w,A)=>{const R=document.createElement("button");R.type="button",R.className="fg-btn",R.setAttribute("aria-label",`${y} (${v})`),R.style.cssText=`position:relative;overflow:hidden;background:${w};color:#0b0f19;padding:9px 14px;min-width:86px;display:flex;flex-direction:column;align-items:center;gap:2px;`;const L=document.createElement("div");L.style.cssText="position:absolute;inset:0;background:rgba(11,15,25,0.52);transform-origin:bottom;transform:scaleY(0);pointer-events:none;";const T=document.createElement("div");T.style.cssText="position:relative;z-index:1;display:flex;align-items:center;gap:4px;font-size:13px;font-weight:900;",T.innerHTML=`${qn(A,16)}<span>${y}</span>`;const b=document.createElement("div");return b.style.cssText="position:relative;z-index:1;font-size:10px;font-weight:800;opacity:0.85;",b.textContent=v,R.append(L,T,b),R.addEventListener("pointerdown",I=>{I.preventDefault(),t.onActionPress(x)}),{btn:R,fill:L}},_=m("jump","JUMP","SPACE","#a3e635","jump"),g=m("dive","DIVE","SHIFT","#00e5ff","dive"),p=m("push","PUSH","E / CLICK","#ff2a85","push");p.btn.style.color="#ffffff",this.diveBtnFill=g.fill,this.pushBtnFill=p.fill,f.append(_.btn,g.btn,p.btn),this.root.appendChild(f),this.menuBackdrop=document.createElement("div"),this.menuBackdrop.style.cssText="position:absolute;inset:0;background:rgba(9,13,26,0.78);display:none;align-items:center;justify-content:center;pointer-events:auto;z-index:40;padding:16px;",this.buildMenuDom(t),this.root.appendChild(this.menuBackdrop),window.addEventListener("keydown",x=>{x.code==="Escape"&&(t.onUiSound("tick"),this.toggleMenu(t.onTogglePause))})}buildMenuDom(e){const t=document.createElement("div");t.className="fg-card",t.style.cssText="width:min(720px, 94vw);max-height:88vh;overflow-y:auto;padding:20px;display:flex;flex-direction:column;gap:16px;border-top:6px solid #ff2a85;";const n=document.createElement("div");n.style.cssText="display:flex;align-items:center;justify-content:space-between;",n.innerHTML=`<div style="display:flex;align-items:center;gap:8px;font-size:20px;font-weight:900;">${qn("crown",24)}<span>BLUNDERDOME SHOW &amp; LOCKER</span></div>`;const s=document.createElement("button");s.type="button",s.className="fg-btn",s.textContent="Resume [Esc]",s.style.cssText="background:#a3e635;color:#0b0f19;padding:7px 14px;font-size:13px;",s.addEventListener("click",()=>{e.onUiSound("confirm"),this.toggleMenu(e.onTogglePause)}),n.appendChild(s),t.appendChild(n);const r=document.createElement("div");r.innerHTML='<div style="font-size:13px;font-weight:900;color:#fde047;margin-bottom:8px;letter-spacing:0.06em;">PLAY ANY MINIGAME ROUND</div>';const a=document.createElement("div");a.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;";for(const _ of Wn){const g=document.createElement("button");g.type="button",g.className="fg-btn",g.style.cssText=`background:#1e293b;color:#ffffff;padding:10px;text-align:left;border-top:4px solid ${_.accentHex};display:flex;flex-direction:column;gap:3px;`,g.innerHTML=`<span style="font-size:13px;font-weight:900;">${_.shortName}</span><span style="font-size:10px;color:#cbd5e1;font-weight:700;text-transform:uppercase;">${_.kind}</span>`,g.addEventListener("click",()=>{this.selectedRound=_.id,this.syncLockerSelection(),e.onUiSound("confirm"),e.onSelectRound(_.id),this.toggleMenu(e.onTogglePause,!1)}),this.roundBtns.set(_.id,g),a.appendChild(g)}r.appendChild(a),t.appendChild(r);const o=document.createElement("div"),l=document.createElement("div");l.style.cssText="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;",l.innerHTML='<div style="font-size:13px;font-weight:900;color:#00e5ff;letter-spacing:0.06em;">BEAN COSTUME (12 CANDY COLORS)</div>';const c=document.createElement("button");c.type="button",c.className="fg-btn",c.style.cssText="background:linear-gradient(135deg,#ff2a85,#f59e0b);color:#ffffff;padding:4px 10px;font-size:11px;display:inline-flex;align-items:center;gap:4px;",c.innerHTML=`${qn("star",13)}<span>Surprise Me!</span>`,c.addEventListener("click",()=>{this.selectedCostume=Xn[Math.floor(Math.random()*Xn.length)].id,this.selectedHat=hi[Math.floor(Math.random()*hi.length)].id,this.syncLockerSelection(),e.onUiSound("confirm"),e.onSelectWardrobe(this.selectedCostume,this.selectedHat)}),l.appendChild(c),o.appendChild(l);const d=document.createElement("div");d.style.cssText="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;";for(const _ of Xn){const g=document.createElement("button");g.type="button",g.className="fg-btn",g.style.cssText=`background:${_.hex};color:#0b0f19;padding:8px 4px;font-size:11px;font-weight:900;`,g.textContent=_.label.split(" ")[0],g.addEventListener("click",()=>{this.selectedCostume=_.id,this.syncLockerSelection(),e.onUiSound("tick"),e.onSelectWardrobe(this.selectedCostume,this.selectedHat)}),this.costumeBtns.set(_.id,g),d.appendChild(g)}o.appendChild(d),t.appendChild(o);const h=document.createElement("div");h.innerHTML='<div style="font-size:13px;font-weight:900;color:#a3e635;margin-bottom:8px;letter-spacing:0.06em;">3D HAT ACCESSORY (8 SCULPTED HATS)</div>';const u=document.createElement("div");u.style.cssText="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;";for(const _ of hi){const g=document.createElement("button");g.type="button",g.className="fg-btn",g.style.cssText="background:#1e293b;color:#ffffff;padding:8px 6px;font-size:12px;",g.textContent=_.label,g.addEventListener("click",()=>{this.selectedHat=_.id,this.syncLockerSelection(),e.onUiSound("tick"),e.onSelectWardrobe(this.selectedCostume,this.selectedHat)}),this.hatBtns.set(_.id,g),u.appendChild(g)}this.syncLockerSelection(),h.appendChild(u),t.appendChild(h);const f=document.createElement("label");f.style.cssText="display:flex;align-items:center;gap:12px;font-size:13px;font-weight:800;color:#e2e8f0;",f.innerHTML="<span>Sound Volume</span>";const m=document.createElement("input");m.type="range",m.min="0",m.max="100",m.value=String(Math.round(this.volume*100)),m.style.cssText="flex:1;accent-color:#ff2a85;",m.addEventListener("input",()=>{this.volume=Number(m.value)/100,e.onAudioChange(this.muted,this.volume)}),f.appendChild(m),t.appendChild(f),this.menuBackdrop.appendChild(t)}toggleMenu(e,t){this.menuOpen=t!==void 0?t:!this.menuOpen,this.menuBackdrop.style.display=this.menuOpen?"flex":"none",e(this.menuOpen)}showRoundIntro(e,t){const n=Wn.find(s=>s.id===e)??Wn[0];this.introBanner.style.borderTopColor=n.accentHex,this.introBanner.innerHTML=`
      <div style="font-size:12px;font-weight:900;color:${n.accentHex};letter-spacing:0.12em;">ROUND ${t} · ${n.kind.toUpperCase()}</div>
      <div style="font-size:28px;font-weight:900;color:#ffffff;margin:4px 0;text-shadow:3px 3px 0 #0b0f19;">${n.name}</div>
      <div style="font-size:14px;font-weight:700;color:#e2e8f0;">${n.objective}</div>
      <div style="margin-top:8px;padding:6px 12px;background:#0b0f19;border-radius:10px;font-size:12px;font-weight:800;color:#fde047;">${n.questionRule}</div>
    `,this.introBanner.style.display="block"}hideRoundIntro(){this.introBanner.style.display="none"}syncLockerSelection(){for(const[e,t]of this.roundBtns.entries()){const n=e===this.selectedRound;t.style.outline=n?"3px solid #fde047":"none",t.style.outlineOffset="2px",t.style.background=n?"#312e81":"#1e293b"}for(const[e,t]of this.costumeBtns.entries()){const n=e===this.selectedCostume;t.style.outline=n?"3px solid #ffffff":"none",t.style.outlineOffset="2px"}for(const[e,t]of this.hatBtns.entries()){const n=e===this.selectedHat;t.style.outline=n?"3px solid #a3e635":"none",t.style.outlineOffset="2px",t.style.background=n?"#1e3a5f":"#1e293b"}}showStamp(e,t="#fde047",n="center"){if(!e){this.stampEl.style.display="none",this.stampEl.innerHTML="";return}this.stampEl.style.display="flex",this.stampEl.style.alignItems=n==="bottom"?"flex-end":"center",this.stampEl.style.paddingBottom=n==="bottom"?"92px":"0px";const s=n==="bottom"?"clamp(36px,5.2vw,64px)":"clamp(54px,8vw,96px)";this.stampEl.innerHTML=`<div class="fg-stamp-pop" style="font-size:${s};font-weight:900;color:${t};-webkit-text-stroke:4px #0b0f19;text-shadow:0 7px 0 #0b0f19, 0 14px 28px rgba(0,0,0,0.45);letter-spacing:0.03em;text-align:center;">${e}</div>`}flashToast(e,t="#00e5ff"){this.toastEl.textContent=e,this.toastEl.style.background=t,this.toastEl.style.color=t==="#fde047"||t==="#a3e635"||t==="#00e5ff"?"#0b0f19":"#ffffff",this.toastEl.style.opacity="1",this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.style.opacity="0"},1850)}showQuestionRibbon(e,t,n){this.ribbon.show(e,t,{tag:n})}hideQuestionRibbon(){this.ribbon.hide()}update(e){const t=Wn.find(o=>o.id===e.roundId)??Wn[0],n=t.kind==="survival";this.qualVal.textContent=n?`${e.aliveCount} / ${e.totalRunners}`:`${e.qualifiedCount} / ${e.qualifyTarget}`;const s=this.qualVal.previousElementSibling;s&&(s.textContent=n?"ALIVE":t.kind==="finale"?"CROWN":"QUALIFIED"),this.roundTitleEl.innerHTML=`${qn(t.kind==="finale"?"crown":"flag",15)}<span>R${e.roundNumber} · ${t.shortName}</span>`;const r=Math.floor(Math.max(0,e.remainingSec)/60),a=Math.floor(Math.max(0,e.remainingSec)%60);this.timerVal.textContent=`${r}:${a.toString().padStart(2,"0")} LEFT`,this.livePill.textContent=e.livePeerCount>0?`${e.livePeerCount+1} Live Classmates · ${e.totalRunners} Total`:`${e.totalRunners} Runners · Blunderdome`,this.starPill.innerHTML=`${qn("star",18)}<span>${e.starsCollected}</span>`,e.penaltySec>.05?(this.penaltyPill.style.display="inline-flex",this.penaltyPill.textContent=`SLIME STALL · ${e.penaltySec.toFixed(1)}s`):this.penaltyPill.style.display="none",this.diveBtnFill.style.transform=`scaleY(${Math.max(0,Math.min(1,e.diveCooldownFrac)).toFixed(3)})`,this.pushBtnFill.style.transform=`scaleY(${Math.max(0,Math.min(1,e.pushCooldownFrac)).toFixed(3)})`,e.questionRemainingSec!==null&&this.ribbon.isOpen&&(this.ribbon.setTime(e.questionRemainingSec,e.questionTotalSec),e.litLaneIdx>=0&&this.ribbon.setLit(e.litLaneIdx))}}const lu=new Po(.68,16);lu.rotateX(-Math.PI/2);const ux=new ri({color:724761,transparent:!0,opacity:.34,depthWrite:!1}),hx={berry:{secondary:16773618,accent:16638023},cyber:{secondary:15792639,accent:16722565},sunburst:{secondary:16776171,accent:8141549},lime:{secondary:16252647,accent:959977},grape:{secondary:16446975,accent:58879},tangerine:{secondary:16775149,accent:3900150},cobalt:{secondary:15726335,accent:16436245},crimson:{secondary:16773618,accent:16638023},emerald:{secondary:15531509,accent:16020150},bubblegum:{secondary:16774647,accent:3718648},pearl:{secondary:14742270,accent:16722565},midnight:{secondary:14870768,accent:58879}};let br=null;function fx(i,e,t,n,s){const r=i.clone(!0);r.position.set(0,0,0),r.rotation.set(0,0,0),r.scale.set(1,1,1),r.traverse(o=>{const l=o;if(!l.isMesh||!l.material)return;const c=Array.isArray(l.material)?l.material[0]:l.material,d=(c.name||"").toLowerCase(),h=c.clone();d.includes("mascot_primary")?h.color=new Me(e):d.includes("mascot_secondary")?h.color=new Me(t):d.includes("mascot_accent")&&(h.color=new Me(n)),l.material=h});const a=Sr(r,"../../assets/vendor/playedu-party/party-mascot.glb");return a?(a.castShadow=s,a.receiveShadow=!0,br||(br=a.material,br.roughness=.28,br.metalness=.08),a.material=br,a):(r.traverse(o=>{o.isMesh&&(o.castShadow=s,o.receiveShadow=!0,o.userData.gltfModel="../../assets/vendor/playedu-party/party-mascot.glb")}),r)}function px(i,e,t){const n=new kt;n.name="party_mascot_root";const s=i.getObjectByName("body_pivot"),r=i.getObjectByName("arm_L"),a=i.getObjectByName("arm_R"),o=i.getObjectByName("leg_L"),l=i.getObjectByName("leg_R"),c=new kt;for(const v of s.children)v.name==="arm_L"||v.name==="arm_R"||v.name==="hat_mount"||c.add(v.clone(!0));const d=new kt;d.name="body_pivot",d.position.copy(s.position),n.add(d);const h=new kt;d.add(h);const u=new kt;u.position.copy(r.position),d.add(u);const f=new kt;f.position.copy(a.position),d.add(f);const m=new kt;m.name="hat_holder",m.position.set(0,.7,0),d.add(m);const _=new kt;_.position.copy(o.position),n.add(_);const g=new kt;g.position.copy(l.position),n.add(g);const p=new Lt(lu,ux);p.position.set(0,.04,0),p.userData.isVfx=!0,n.add(p);const x=v=>{const w=Xn.find(L=>L.id===v)??Xn[0],A=hx[w.id]??{secondary:16775149,accent:16638023},R=(L,T)=>{for(;L.children.length>0;)L.remove(L.children[0]);L.add(fx(T,w.color,A.secondary,A.accent,t))};R(h,c),R(u,r),R(f,a),R(_,o),R(g,l)};x(e);const y={root:n,bodyPivot:d,armL:u,armR:f,legL:_,legR:g,hatHolder:m,shadowDisc:p,phase:Math.random()*Math.PI*2,blinkTimer:2+Math.random()*3,squashVel:0,squash:1,wasGrounded:!0,currentAnim:"idle",setPalette:x,setHat(v,w,A){for(;m.children.length>0;)m.remove(m.children[0]);const R=w.get(v);if(!R)return;const L=R.clone(!0);L.scale.setScalar(1.55),L.position.set(0,-.02,0),L.traverse(T=>{T.isMesh&&(T.castShadow=A,T.receiveShadow=!0,T.userData.gltfModel=`../../assets/vendor/playedu-party/${v}.glb`)}),m.add(L),au(m,[])},updateAnim(v,w,A,R,L){y.currentAnim=w;const T=w==="sprint"?14.5:w==="run"?11.2:w==="dance"?9.5:3.2;y.phase+=v*T,R&&!y.wasGrounded?(y.squash=.72,y.squashVel=2.8):!R&&y.wasGrounded&&w==="jump"&&(y.squash=1.26,y.squashVel=-1.6),y.wasGrounded=R;const b=(1-y.squash)*42-y.squashVel*7.5;y.squashVel+=b*v,y.squash=lt.clamp(y.squash+y.squashVel*v,.68,1.32);const I=y.squash,O=1/Math.sqrt(I);d.scale.set(O,I,O);const D=Math.sin(y.phase),Z=Math.cos(y.phase);let Y=.86,H=0,te=0,q=0,k=0,z=.14,X=-.14,Q=0,re=0;if(w==="idle")Y=.86+Math.sin(y.phase)*.03,te=Math.sin(y.phase*.5)*.04,q=Math.sin(y.phase)*.12,k=-q;else if(w==="run"||w==="sprint"){const V=Math.min(1.15,Math.max(.45,A/11));Y=.86+Math.abs(D)*.12*V,H=(w==="sprint"?.24:.15)*V,te=D*.18*V,Q=D*.92*V,re=-D*.92*V,q=-D*.85*V,k=D*.85*V,z=.34,X=-.34}else w==="jump"||w==="fall"?(H=w==="jump"?-.12:.14,te=Math.sin(y.phase*1.4)*.12,q=-2.35+D*.45,k=-2.35-D*.45,z=.45,X=-.45,Q=.45+Z*.38,re=.45-Z*.38):w==="dive"?(Y=.62,H=1.25,q=-2.7,k=-2.7,z=.22,X=-.22,Q=-.65+D*.25,re=-.65-D*.25):w==="push"?(Y=.82,H=.36,q=-1.55,k=-1.55,z=-.18,X=.18,Q=.45,re=-.45):w==="stumble"?(Y=.8,H=-.42+D*.18,te=Z*.42,q=-1.6+D*.8,k=-1.6-D*.8,z=.95,X=-.95,Q=-.3+D*.5,re=-.3-D*.5):w==="dance"&&(Y=.86+Math.abs(D)*.22,te=Z*.24,q=-2.4+Math.max(0,D)*.7,k=-2.4+Math.max(0,-D)*.7,z=.55,X=-.55,Q=D*.45,re=-D*.45);const N=Math.min(1,v*16);if(d.position.y=lt.lerp(d.position.y,Y,N),d.rotation.x=lt.lerp(d.rotation.x,H,N),d.rotation.z=lt.lerp(d.rotation.z,te,N),u.rotation.x=lt.lerp(u.rotation.x,q,N),f.rotation.x=lt.lerp(f.rotation.x,k,N),u.rotation.z=lt.lerp(u.rotation.z,z,N),f.rotation.z=lt.lerp(f.rotation.z,X,N),_.rotation.x=lt.lerp(_.rotation.x,Q,N),g.rotation.x=lt.lerp(g.rotation.x,re,N),L!==null&&n.position.y-L<14){const V=Math.max(0,n.position.y-L);p.visible=!0,p.position.y=L-n.position.y+.05;const $=lt.clamp(1-V*.055,.35,1.05);p.scale.setScalar($)}else p.visible=!1}};return y}const Ci=[2450411,16722565,1483594,16096779],ul=["#2563eb","#ff2a85","#16a34a","#f59e0b"],Vs=["A","B","C","D"],Ws={courseDeck:"../../assets/vendor/playedu-party/course-deck.glb",courseRamp:"../../assets/vendor/playedu-party/course-ramp.glb",sweeperBar:"../../assets/vendor/playedu-party/sweeper-bar.glb",pendulumHammer:"../../assets/vendor/playedu-party/pendulum-hammer.glb",seesawPlank:"../../assets/vendor/playedu-party/seesaw-plank.glb",hexTile:"../../assets/vendor/playedu-party/hex-tile.glb",bouncePad:"../../assets/vendor/playedu-party/bounce-pad.glb",bumperPillar:"../../assets/vendor/playedu-party/bumper-pillar.glb",doorFrame:"../../assets/vendor/playedu-party/door-frame.glb",doorPanel:"../../assets/vendor/playedu-party/door-panel.glb",conveyorDeck:"../../assets/vendor/playedu-party/conveyor-deck.glb",rollingBoulder:"../../assets/vendor/playedu-party/rolling-boulder.glb",pistonPusher:"../../assets/vendor/playedu-party/piston-pusher.glb",goldenCrown:"../../assets/vendor/playedu-party/golden-crown.glb",finishArch:"../../assets/vendor/playedu-party/finish-arch.glb",hotAirBalloon:"../../assets/vendor/playedu-party/hot-air-balloon.glb",stadiumRing:"../../assets/vendor/playedu-party/stadium-ring.glb",stylizedCloud:"../../assets/vendor/playedu-party/stylized-cloud.glb",podiumStage:"../../assets/vendor/playedu-party/podium-stage.glb",giantDonut:"../../assets/vendor/playedu-party/giant-donut.glb",giantWatermelon:"../../assets/vendor/playedu-party/giant-watermelon.glb",giantStarBall:"../../assets/vendor/playedu-party/giant-star-ball.glb",cannonLauncher:"../../assets/vendor/playedu-party/cannon-launcher.glb",pieWedge:"../../assets/vendor/playedu-party/pie-wedge.glb",matchTile:"../../assets/vendor/playedu-party/match-tile.glb",jumbotronScreen:"../../assets/vendor/playedu-party/jumbotron-screen.glb",stadiumArch:"../../assets/vendor/playedu-party/stadium-arch.glb",inflatableWall:"../../assets/vendor/playedu-party/inflatable-wall.glb",turnstileGate:"../../assets/vendor/playedu-party/turnstile-gate.glb",triangularBumper:"../../assets/vendor/playedu-party/triangular-bumper.glb",collectibleStar:"../../assets/vendor/playedu-party/collectible-star.glb",flagCheckers:"../../assets/vendor/kenney-racing/flagCheckers.glb"};let hl=null;function cu(){if(hl)return hl;const i=document.createElement("canvas");i.width=512,i.height=512;const e=i.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,512,512),e.strokeStyle="rgba(15, 23, 42, 0.14)",e.lineWidth=6;const t=128;for(let s=0;s<512;s+=t)for(let r=0;r<512;r+=t)e.fillStyle=(s/t+r/t)%2===0?"rgba(255,255,255,0.08)":"rgba(15,23,42,0.06)",e.fillRect(s+4,r+4,t-8,t-8),e.strokeRect(s+3,r+3,t-6,t-6);const n=new zi(i);return n.colorSpace=St,n.wrapS=1e3,n.wrapT=1e3,n.repeat.set(3,5),hl=n,n}function du(i,e,t,n,s,r){const o=Math.min(2048,Math.max(256,Math.round(i/e*128))),l=document.createElement("canvas");l.width=o,l.height=128;const c=l.getContext("2d");c.fillStyle=s,c.fillRect(0,0,o,128),c.fillStyle=r,c.fillRect(0,0,o,10),c.fillRect(0,118,o,10),c.fillStyle="#ffffff",c.font='900 58px "Trebuchet MS", system-ui, sans-serif',c.textAlign="center",c.textBaseline="middle",c.fillText(t,o/2,n?128*.44:128*.52),n&&(c.fillStyle="#fde047",c.font='800 22px "Trebuchet MS", system-ui, sans-serif',c.fillText(n,o/2,128*.8));const d=new zi(l);d.colorSpace=St,d.anisotropy=4;const h=new Bi(i,e,.35);h.clearGroups(),h.addGroup(0,24,1),h.addGroup(24,12,0);const u=new fn({map:d,roughness:.32,metalness:.14}),f=new fn({color:988970,roughness:.48,metalness:.42}),m=new Lt(h,[u,f]);return m.userData.isVfx=!0,m}function uu(i,e,t,n,s="normal"){const a=Math.min(1024,Math.max(320,Math.round(t/n*192))),o=document.createElement("canvas");o.width=a,o.height=192;const l=o.getContext("2d"),c=s==="correct"?"#16a34a":s==="wrong"?"#dc2626":ul[i]??"#2563eb";l.fillStyle=c,l.fillRect(0,0,a,192),l.strokeStyle=s==="correct"?"#fde047":"#0b0f19",l.lineWidth=14,l.strokeRect(7,7,a-14,178),l.fillStyle="#0b0f19",l.fillRect(18,22,92,148),l.fillStyle="#fde047",l.font='900 84px "Trebuchet MS", system-ui, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(Vs[i]??"A",64,192/2+4),l.fillStyle="#ffffff",il(l,e.trim()||`Choice ${Vs[i]??""}`,{x:122,y:20,w:a-144,h:152},{family:'"Trebuchet MS", system-ui, sans-serif',weight:900,max:62,min:22});const d=new zi(o);return d.colorSpace=St,d.anisotropy=4,d}function hu(i,e){const t=document.createElement("canvas");t.width=1024,t.height=416;const n=t.getContext("2d");n.fillStyle="#0f172a",n.fillRect(0,0,1024,416),n.fillStyle="#ff2a85",n.fillRect(0,0,1024,52),n.fillStyle="#fde047",n.font='900 28px "Trebuchet MS", system-ui, sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("STAND ON THE RIGHT TILE",512,27),n.fillStyle="#ffffff";const s='"Trebuchet MS", system-ui, sans-serif';il(n,i,{x:32,y:60,w:960,h:128},{family:s,weight:900,max:52,min:24});for(let a=0;a<Math.min(4,e.length);a++){const o=a%2,l=Math.floor(a/2),c=32+o*488,d=196+l*102;n.fillStyle=ul[a],n.fillRect(c,d,472,86),n.strokeStyle="#ffffff",n.lineWidth=4,n.strokeRect(c+2,d+2,468,82),n.fillStyle="#0b0f19",n.fillRect(c+10,d+10,64,66),n.fillStyle="#fde047",n.font='900 44px "Trebuchet MS", system-ui, sans-serif',n.textAlign="center",n.fillText(Vs[a],c+42,d+45),n.fillStyle="#ffffff",il(n,e[a].label,{x:c+84,y:d+6,w:376,h:74},{family:s,weight:900,max:34,min:16})}const r=new zi(t);return r.colorSpace=St,r.anisotropy=4,r}function Tr(i,e,t,n,s){const r=uu(t,Vs[t]??"A",n,s),a=new Bi(n,s,.28);a.clearGroups(),a.addGroup(0,24,1),a.addGroup(24,12,0);const o=new fn({map:r,roughness:.26,metalness:.08}),l=new fn({color:724761,roughness:.45}),c=new Lt(a,[o,l]);return c.userData.isVfx=!0,i.push({rowId:e,laneIdx:t,mesh:c,aspectW:n,aspectH:s}),c}function fu(i,e,t,n,s=null){for(const r of i.worldSigns){if(r.rowId!==e&&r.rowId!=="global")continue;const o=(Array.isArray(r.mesh.material)?r.mesh.material:[r.mesh.material])[0];if(o){if(o.map&&o.map.dispose(),r.laneIdx===-1)o.map=hu(t,n);else{const l=n[r.laneIdx],c=s===null?"normal":r.laneIdx===s?"correct":"wrong";o.map=uu(r.laneIdx,l?l.label:Vs[r.laneIdx]??"A",r.aspectW,r.aspectH,c)}o.needsUpdate=!0}}}function Da(i,e){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d"),s=n.createRadialGradient(256,256,20,256,256,360);s.addColorStop(0,"#ff4da6"),s.addColorStop(.55,"#ec4899"),s.addColorStop(1,"#be185d"),n.fillStyle=s,n.fillRect(0,0,512,512),n.strokeStyle="rgba(255,255,255,0.26)",n.lineWidth=6;for(let l=0;l<16;l++){const c=(l*97+41)%440+36,d=(l*131+29)%440+36,h=18+l%4*12;n.beginPath(),n.arc(c,d,h,0,Math.PI*2),n.stroke()}const r=new zi(t);r.colorSpace=St,r.wrapS=1e3,r.wrapT=1e3,r.repeat.set(8,12);const a=new fn({map:r,emissive:15485081,emissiveIntensity:.34,roughness:.16,metalness:.12,transparent:!0,opacity:.94,side:2}),o=new Lt(new Hi(i,e),a);return o.rotation.x=-Math.PI/2,o.userData.isVfx=!0,o}function mx(i){const e=document.createElement("canvas");e.width=1024,e.height=512;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,512);i==="sunset"?(n.addColorStop(0,"#4c1d95"),n.addColorStop(.28,"#db2777"),n.addColorStop(.5,"#fb923c"),n.addColorStop(.65,"#fde047"),n.addColorStop(1,"#7c3aed")):i==="neon"?(n.addColorStop(0,"#1e1b4b"),n.addColorStop(.32,"#4338ca"),n.addColorStop(.54,"#ec4899"),n.addColorStop(.7,"#38bdf8"),n.addColorStop(1,"#1e1b4b")):(n.addColorStop(0,"#0369a1"),n.addColorStop(.26,"#0ea5e9"),n.addColorStop(.48,"#38bdf8"),n.addColorStop(.62,"#7dd3fc"),n.addColorStop(1,"#0284c7")),t.fillStyle=n,t.fillRect(0,0,1024,512),t.save(),t.globalAlpha=.16,t.fillStyle="#ffffff";for(let r=0;r<12;r++){const a=r/12*1024;t.beginPath(),t.moveTo(a,265),t.lineTo(a+36,0),t.lineTo(a+76,0),t.closePath(),t.fill()}t.restore(),t.save(),t.globalAlpha=i==="neon"?.28:.62,t.fillStyle=i==="sunset"?"#fef08a":"#ffffff";for(let r=0;r<28;r++){const a=r*73%1024,o=226+r%4*16,l=44+r%3*24,c=18+r%2*10;t.beginPath(),t.ellipse(a,o,l,c,0,0,Math.PI*2),t.fill()}t.restore();const s=new zi(e);return s.colorSpace=St,s.mapping=303,s}const gx=new Set(["courseDeck","doorPanel","hexTile","pieWedge","matchTile"]);async function _x(i){const e=new Map,t=Object.entries(Ws),n=await Promise.allSettled(t.map(async([s,r])=>{const a=await i.loadGLB(r);if(!gx.has(s)){const o=Sr(a.scene,r);if(o)return{key:s,url:r,scene:o}}return{key:s,url:r,scene:a.scene}}));for(const s of n)s.status==="fulfilled"&&e.set(s.value.key,s.value.scene);return e}function Tt(i,e,t=!0){const n=i.get(e);if(!n)return new kt;const s=n.clone(!0);return s.traverse(r=>{r.isMesh&&(r.castShadow=t,r.receiveShadow=!0,r.userData.gltfModel=Ws[e])}),s}function Na(i,e,t,n){const s=e.get(t);if(!s||n.length===0)return;const r=s.isMesh&&s.geometry?s:Sr(s,Ws[t]);if(!r)return;const a=new Eo(r.geometry,r.material,n.length);for(let o=0;o<n.length;o++)a.setMatrixAt(o,n[o]);a.instanceMatrix.needsUpdate=!0,a.castShadow=!1,a.receiveShadow=!0,a.userData.gltfModel=Ws[t],i.add(a)}function Ii(i,e,t,n,s,r=!0){for(let u=0;u<2;u++){const f=Tt(e,"stadiumRing",!1);f.position.set(0,n+12+u*24,t),f.scale.setScalar(1.38+u*.26),f.rotation.x=u===0?.06:-.05,i.add(f),s.push({obj:f,baseY:f.position.y,phase:u*1.9,speed:.45,spinY:u===0?.04:-.03})}[[-44,n+24,t+60],[46,n+30,t+36],[-48,n+34,t-10],[50,n+22,t-38],[-42,n+28,t-76],[44,n+36,t-95],[-30,n+40,t-128],[32,n+32,t-134],[-22,n+14,t+8],[26,n+16,t-58]].forEach(([u,f,m],_)=>{const g=Tt(e,"hotAirBalloon",!1);g.position.set(u,f,m),g.scale.setScalar(1.35+_%3*.24),i.add(g),s.push({obj:g,baseY:f,phase:_*.95,speed:.75,spinY:.14})});const o=[],l=new P,c=new Yt,d=new P,h=new P(0,1,0);for(let u=0;u<18;u++){const f=u/18*Math.PI*2,m=72+u%3*28;l.set(Math.cos(f)*m,n+18+u%4*11,t+Math.sin(f)*(m*1.25)),c.setFromAxisAngle(h,u*.8),d.setScalar(2.4+u%3*.75),o.push(new Be().compose(l,c,d))}if(r)for(let u=0;u<16;u++){const f=u%4-1.5,m=Math.floor(u/4)-1.5;l.set(f*36+m%2*12,n-22-u%3*3,t+m*58),c.setFromAxisAngle(h,u*1.1),d.set(5.2,2.2,4.6),o.push(new Be().compose(l,c,d))}Na(i,e,"stylizedCloud",o)}function fl(i,e,t,n,s,r,a=44){const o=[],l=new P,c=new Yt,d=new P(1,1,1);for(let f=t;f>=n;f-=11.5){const m=r(f);for(const _ of[-1,1])l.set(_*(s+.65),m,f),o.push(new Be().compose(l,c,d))}Na(i,e,"inflatableWall",o);const h=[],u=new P(s/11.2,1,1);for(let f=t-22;f>=n+14;f-=a)l.set(0,r(f),f),h.push(new Be().compose(l,c,u));Na(i,e,"stadiumArch",h)}function bt(i,e,t,n){const s=n.kind??(n.conveyorZ?"conveyor":n.isSlimeSlick?"ramp":"deck"),r=s==="conveyor"?"conveyorDeck":s==="ramp"?"courseRamp":"courseDeck",a=s==="conveyor"?12:s==="ramp"?14:10,o=Tt(e,r,!1);if(o.position.set(n.x,n.y,n.z),o.scale.set(n.width/10,1,n.depth/a),n.slopeZ&&(o.rotation.x=-Math.atan(n.slopeZ)),s==="deck"){const c=cu();o.traverse(d=>{const h=d;if(h.isMesh&&h.material){const u=h.material;if((u.name||"").includes("deck_top")){const f=u.clone();n.tintHex!==void 0&&(f.color=new Me(n.tintHex)),f.map=c,f.roughness=.3,h.material=f}}})}i.add(o);const l={id:n.id,x:n.x,y:n.y,z:n.z,hx:n.width/2,hz:n.depth/2,slopeZ:n.slopeZ,conveyorZ:n.conveyorZ,isSlimeSlick:n.isSlimeSlick,isBridgeLane:n.isBridgeLane,bridgeRowId:n.bridgeRowId,mesh:o};return t.push(l),l}function xx(i,e,t){const n=yx(i,e,t),s=[n.sweepers,n.hammers,n.seesaws,n.pieWedges,n.matchTiles,n.answerPads,n.bouncePads,n.bumpers,n.pistons,n.boulders,n.stars,n.worldSigns,n.platforms.filter(r=>r.isBridgeLane!==void 0),n.hexTiles].flatMap(r=>r.map(a=>a.mesh));return s.push(...n.doorRows.flatMap(r=>r.doors.map(a=>a.panelMesh))),s.push(...n.animatedDecor.map(r=>r.obj),n.crownMesh),au(n.group,s),n}function vx(i){i.group.traverse(e=>{const t=e;if(!t.isMesh)return;const n=t.name==="static_batch";if(!(!n&&t.userData.gltfModel)){t.geometry.dispose();for(const s of[t.material].flat())n||s.map?.dispose(),s.dispose()}})}function yx(i,e,t){const n=new kt;n.name=`course_${i}`;const s=[],r=[],a=[],o=[],l=[],c=[],d=[],h=[],u=[],f=[],m=[],_=[],g=[],p=[],x=[],y=[],v=[],w=[],A=(k,z,X,Q)=>{const re=Tt(e,"collectibleStar",!1);re.position.set(z,X+1.35,Q),re.scale.setScalar(1.25),n.add(re),p.push({id:k,x:z,y:X+1.35,z:Q,collected:!1,mesh:re})},R=(k,z,X,Q,re,N=1,V=1.15,$=0)=>{const ee=Tt(e,"sweeperBar",!0);ee.position.set(z,X,Q),ee.scale.set(N,1,N),n.add(ee),r.push({id:k,x:z,y:X,z:Q,radius:5.9*N,barHeight:V,angle:Math.random()*Math.PI*2,angularSpeed:re*t,accelPerSec:$,knockback:13.8,mesh:ee})},L=(k,z,X,Q,re)=>{const N=Tt(e,"turnstileGate",!0);N.position.set(z,X,Q),n.add(N),r.push({id:k,x:z,y:X,z:Q,radius:3.9,barHeight:2.6,angle:Math.random()*Math.PI*2,angularSpeed:re*t,knockback:12.2,mesh:N})},T=(k,z,X,Q,re,N,V="x")=>{const $=Tt(e,"pendulumHammer",!0);$.position.set(z,X,Q),V==="z"&&($.rotation.y=Math.PI/2),n.add($),a.push({id:k,pivotX:z,pivotY:X,pivotZ:Q,length:6.4,maxSwing:.78,speed:re*t,phase:N,swingAxis:V,angle:0,mesh:$})},b=(k,z,X,Q,re=20,N=-14)=>{const V=Tt(e,"bouncePad",!0);V.position.set(z,X,Q),n.add(V),u.push({id:k,x:z,y:X,z:Q,radius:1.75,launchVy:re,launchVz:N,mesh:V,pulseTimer:0})},I=(k,z,X,Q,re=!1)=>{const N=Tt(e,re?"triangularBumper":"bumperPillar",!0);N.position.set(z,X,Q),n.add(N),f.push({id:k,x:z,y:X,z:Q,radius:re?1.65:1.18,height:3.1,bounceSpeed:14,mesh:N,pulseTimer:0})},O=(k,z,X,Q,re,N,V)=>{const $=Tt(e,"pistonPusher",!0);$.position.set(z,X,Q),re<0&&($.rotation.y=Math.PI),n.add($),_.push({id:k,baseX:z,y:X,z:Q,dir:re,stroke:4.4,speed:N*t,phase:V,currentExt:0,mesh:$})},D=(k,z,X,Q="doors")=>{const re=[],N=[-7.8,-2.6,2.6,7.8];for(let V=0;V<4;V++){const $=Tt(e,"doorFrame",!0);$.position.set(N[V],X,z),n.add($);const ee=Tt(e,"doorPanel",!0);ee.position.set(N[V],X,z);let he=null;ee.traverse(Xe=>{const st=Xe;if(st.isMesh&&st.name==="door_surface"){const Pe=st.material.clone();Pe.color=new Me(Ci[V]),Q==="shield-gates"&&(Pe.transparent=!0,Pe.opacity=.55,Pe.emissive=new Me(Ci[V]),Pe.emissiveIntensity=.45),st.material=Pe,he=Pe}}),n.add(ee);const Ce=Tr(y,k,V,4.6,1.55);Ce.position.set(N[V],X+5.75,z),n.add(Ce),re.push({laneIdx:V,x:N[V],width:4.5,broken:!1,panelMesh:ee,panelMat:he})}m.push({id:k,z,y:X,kind:Q,doors:re}),x.push({id:`qz_${k}`,zMin:z-2,zMax:z+30,kind:Q,rowId:k,triggered:!1})},Z=(k,z,X,Q,re)=>{const N=[-7.2,-2.4,2.4,7.2];for(let V=0;V<4;V++){const $=Tt(e,"bouncePad",!0);$.position.set(N[V],X,z),$.scale.setScalar(1.15),n.add($);const ee=Tr(y,k,V,4.2,1.45);ee.position.set(N[V],X+3.8,z-1.5),n.add(ee),h.push({id:`${k}_pad_${V}`,rowId:k,laneIdx:V,x:N[V],y:X,z,radius:1.9,launchVy:Q,launchVz:re,used:!1,mesh:$})}x.push({id:`qz_${k}`,zMin:z-2,zMax:z+26,kind:"pads",rowId:k,triggered:!1})},Y=(k,z,X)=>{const Q=Tt(e,"finishArch",!0);Q.position.set(0,z,k),n.add(Q);const re=du(18,2,X,"PLAYEDU BLUNDERDOME","#0f172a","#ff2a85");re.position.set(0,z+12.6,k),n.add(re);for(const N of[-11.5,11.5]){const V=Tt(e,"flagCheckers",!1);V.position.set(N,z,k),V.scale.setScalar(3.2),n.add(V)}};if(i==="door-dash"){Ii(n,e,-100,4,w,!0),fl(n,e,4,-212,11.2,k=>k>-89?0:k<-115?-6:-6*((k+89)/-26),48),bt(n,e,s,{id:"dd_start",x:0,y:0,z:-12,width:22,depth:34,tintHex:3718648}),v.push({x:0,y:0,z:0}),bt(n,e,s,{id:"dd_gate1",x:0,y:0,z:-42,width:22,depth:28,tintHex:8490232}),D("door_row_1",-36,0),bt(n,e,s,{id:"dd_sweep",x:0,y:0,z:-72,width:22,depth:34,tintHex:2282478}),R("dd_sw1",-4.5,0,-64,1.55,.95),R("dd_sw2",4.5,0,-78,-1.75,.95),I("dd_bm1",0,0,-71,!0),v.push({x:0,y:0,z:-56}),bt(n,e,s,{id:"dd_slime",x:0,y:-3,z:-102,width:21,depth:26,slopeZ:6/26,isSlimeSlick:!0,kind:"ramp"}),I("dd_bm2",-4.5,-2.5,-99),I("dd_bm3",4.5,-3.6,-106),bt(n,e,s,{id:"dd_gate2",x:0,y:-6,z:-130,width:22,depth:30,tintHex:10980346}),v.push({x:0,y:-6,z:-116}),D("door_row_2",-128,-6),T("dd_hm1",0,2.2,-140,1.6,0,"x"),bt(n,e,s,{id:"dd_conv",x:0,y:-6,z:-158,width:21,depth:26,conveyorZ:-5.8,kind:"conveyor"}),O("dd_ps1",-11.5,-6,-153,1,1.8,0),O("dd_ps2",11.5,-6,-163,-1,1.8,Math.PI),bt(n,e,s,{id:"dd_final",x:0,y:-6,z:-194,width:22,depth:46,tintHex:3718648}),v.push({x:0,y:-6,z:-172}),D("door_row_3",-184,-6),b("dd_bp1",-4.5,-6,-196,17,-15),b("dd_bp2",4.5,-6,-196,17,-15),Y(-210,-6,"QUALIFY FINISH!");for(const[k,z,X]of[[-4,0,-18],[4,0,-24],[0,0,-54],[-5,0,-76],[5,-3,-104],[0,-6,-156],[-4,-6,-176],[4,-6,-194]])A(`dd_st_${X}`,k,z,X);return{roundId:i,group:n,platforms:s,sweepers:r,hammers:a,seesaws:o,hexTiles:l,pieWedges:c,matchTiles:d,answerPads:h,bouncePads:u,bumpers:f,doorRows:m,pistons:_,boulders:g,stars:p,questionZones:x,worldSigns:y,spawnPos:{x:0,y:0,z:1.5},finishZ:-210,slimeY:-22,slimeRiseRate:0,respawnFloorY:-19,checkpoints:v,animatedDecor:w}}if(i==="hexa-drop"){Ii(n,e,0,14,w,!1);const k=[4,14,24],z=2.08,X=z*1.82,Q=z*1.58,re=e.get("hexTile"),N=re?Sr(re,Ws.hexTile):null,V=111;let $;const ee=new Be,he=new P,Ce=new Yt,Xe=new P(1,1,1),st=new Me;if(N){const Oe=new fn({color:16777215,roughness:.26,metalness:.08,vertexColors:!1});$=new Eo(N.geometry,Oe,V),$.castShadow=!1,$.receiveShadow=!0,$.userData.gltfModel=Ws.hexTile,n.add($)}let Pe=0;const At=new Et;for(let Oe=0;Oe<3;Oe++){const je=k[Oe];for(let Ae=-3;Ae<=3;Ae++)for(let at=-3;at<=3;at++){if(Math.abs(Ae+at)>3)continue;const Ie=(Ae+at*.5)*X,E=at*Q,M=(Ie>=0?1:0)+(E>=0?2:0);$&&(he.set(Ie,je,E),ee.compose(he,Ce,Xe),$.setMatrixAt(Pe,ee),st.setHex(Ci[M]),$.setColorAt(Pe,st)),l.push({id:`hex_${Oe}_${Ae}_${at}`,layer:Oe,x:Ie,y:je,z:E,radius:z,colorZone:M,state:"solid",timer:0,mesh:At,surfaceMat:null,hexInstanceIndex:Pe}),Pe++}}$&&($.count=Pe,$.instanceMatrix.needsUpdate=!0,$.instanceColor&&($.instanceColor.needsUpdate=!0)),[[-9.5,28.6,-11.5,0],[9.5,28.6,-11.5,0],[-13,27.6,2,.5],[13,27.6,2,-.5]].forEach(([Oe,je,Ae,at],Ie)=>{const E=Tr(y,"global",Ie,5.4,1.8);E.position.set(Oe,je,Ae),E.rotation.y=at,n.add(E)});const $t=Da(120,120);return $t.position.set(0,-6,0),n.add($t),{roundId:i,group:n,platforms:s,sweepers:r,hammers:a,seesaws:o,hexTiles:l,hexInstanced:$,pieWedges:c,matchTiles:d,answerPads:h,bouncePads:u,bumpers:f,doorRows:m,pistons:_,boulders:g,stars:p,questionZones:x,worldSigns:y,spawnPos:{x:0,y:24,z:0},finishZ:-999,slimeMesh:$t,slimeY:-6,slimeRiseRate:0,respawnFloorY:-5.5,checkpoints:[{x:0,y:24.5,z:0}],animatedDecor:w}}if(i==="jump-showdown"){Ii(n,e,0,8,w,!1);for(let Q=0;Q<8;Q++){const re=Q/8*Math.PI*2,N=Math.floor(Q/2)%4,V=Tt(e,"pieWedge",!1);V.position.set(0,6,0),V.rotation.y=re;let $=null;V.traverse(ee=>{const he=ee;if(he.isMesh&&he.name==="wedge_surface"){const Ce=he.material.clone();Ce.color=new Me(Ci[N]),Ce.map=cu(),he.material=Ce,$=Ce}}),n.add(V),c.push({id:`wedge_${Q}`,index:Q,angleCenter:re,halfArc:Math.PI/8-.025,rIn:4,rOut:13.6,y:6,colorZone:N,state:"solid",timer:0,mesh:V,surfaceMat:$})}const k=Tt(e,"bumperPillar",!0);k.position.set(0,5.2,0),k.scale.set(2.8,2.2,2.8),n.add(k),R("js_low_beam",0,6,0,1.35,2.25,1.05,.045),R("js_high_beam",0,8.6,0,-.58,2.25,1.5,.01),[[-12.5,12.6,-12.5,.45],[12.5,12.6,-12.5,-.45],[-15.5,11.4,3,.95],[15.5,11.4,3,-.95]].forEach(([Q,re,N,V],$)=>{const ee=Tr(y,"global",$,5.8,1.9);ee.position.set(Q,re,N),ee.rotation.y=V,n.add(ee)});const X=Da(120,120);X.position.set(0,-6,0),n.add(X);for(let Q=0;Q<4;Q++){const re=Q/4*Math.PI*2+.4;A(`js_st_${Q}`,Math.cos(re)*8.8,6.2,Math.sin(re)*8.8)}return{roundId:i,group:n,platforms:s,sweepers:r,hammers:a,seesaws:o,hexTiles:l,pieWedges:c,matchTiles:d,answerPads:h,bouncePads:u,bumpers:f,doorRows:m,pistons:_,boulders:g,stars:p,questionZones:x,worldSigns:y,spawnPos:{x:0,y:6,z:9.2},finishZ:-999,slimeMesh:X,slimeY:-6,slimeRiseRate:0,respawnFloorY:-5.5,checkpoints:[{x:0,y:6.2,z:9.2}],animatedDecor:w}}if(i==="perfect-match"){Ii(n,e,0,8,w,!1);const k=[0,1,2,3,2,3,0,1,1,0,3,2,3,2,1,0];for(let re=0;re<4;re++)for(let N=0;N<4;N++){const V=re*4+N,$=k[V],ee=(N-1.5)*5,he=(re-1.5)*5,Ce=Tt(e,"matchTile",!1);Ce.position.set(ee,6,he);let Xe=null;Ce.traverse($t=>{const Oe=$t;if(Oe.isMesh&&Oe.name==="match_surface"){const je=Oe.material.clone();je.color=new Me(Ci[$]),Oe.material=je,Xe=je}});const st=document.createElement("canvas");st.width=128,st.height=128;const Pe=st.getContext("2d");Pe.fillStyle=ul[$],Pe.fillRect(0,0,128,128),Pe.strokeStyle="rgba(255,255,255,0.65)",Pe.lineWidth=8,Pe.strokeRect(6,6,116,116),Pe.fillStyle="#ffffff",Pe.font='900 76px "Trebuchet MS", system-ui, sans-serif',Pe.textAlign="center",Pe.textBaseline="middle",Pe.fillText(Vs[$],64,68);const At=new zi(st);At.colorSpace=St;const C=new Lt(new Hi(2.8,2.8),new fn({map:At,roughness:.22,metalness:.08}));C.rotation.x=-Math.PI/2,C.position.set(0,.14,0),C.userData.isVfx=!0,Ce.add(C),n.add(Ce),d.push({id:`mt_${re}_${N}`,x:ee,y:6.12,z:he,hx:2.35,hz:2.35,colorZone:$,state:"solid",timer:0,mesh:Ce,surfaceMat:Xe,labelMesh:C})}const z=Tt(e,"jumbotronScreen",!1);z.position.set(0,12.2,-19.5),n.add(z);const X=new Lt(new Hi(22.4,8.8),new fn({map:hu("FIRST QUESTION SOON",[{label:"Choice A"},{label:"Choice B"},{label:"Choice C"},{label:"Choice D"}]),roughness:.2}));X.position.set(0,12.2,-18.4),X.userData.isVfx=!0,n.add(X),y.push({rowId:"global",laneIdx:-1,mesh:X,aspectW:22.4,aspectH:8.8}),R("pm_sw",0,6.12,0,1.05,1.85,1.05);for(const[re,N]of[[-5,-5],[5,-5],[-5,5],[5,5]])A(`pm_st_${re}_${N}`,re,6.2,N);const Q=Da(120,120);return Q.position.set(0,-6,0),n.add(Q),{roundId:i,group:n,platforms:s,sweepers:r,hammers:a,seesaws:o,hexTiles:l,pieWedges:c,matchTiles:d,answerPads:h,bouncePads:u,bumpers:f,doorRows:m,pistons:_,boulders:g,stars:p,questionZones:x,worldSigns:y,spawnPos:{x:0,y:6.15,z:7.5},finishZ:-999,slimeMesh:Q,slimeY:-6,slimeRiseRate:0,respawnFloorY:-5.5,checkpoints:[{x:0,y:6.3,z:7.5}],animatedDecor:w}}if(i==="tilt-tumble"){Ii(n,e,-100,4,w,!0);const k=[],z=new P,X=new Yt,Q=new P(1.55,1.15,1);for(const $ of[-18,-56,-98,-142,-182])z.set(0,.5,$),k.push(new Be().compose(z,X,Q));Na(n,e,"stadiumArch",k),bt(n,e,s,{id:"tt_start",x:0,y:0,z:-4,width:28,depth:20,tintHex:3718648}),v.push({x:0,y:0,z:0}),[{x:-7.6,y:0,z:-22},{x:7.6,y:0,z:-22},{x:0,y:.4,z:-36},{x:-7.8,y:.8,z:-50},{x:7.8,y:.8,z:-50}].forEach(($,ee)=>{const he=Tt(e,"seesawPlank",!0);he.position.set($.x,$.y,$.z),n.add(he),o.push({id:`tt_ss_${ee}`,x:$.x,y:$.y,z:$.z,hx:6.8,hz:2.7,tiltAngle:ee%2===0?.08:-.08,tiltVel:0,maxTilt:.48,mesh:he})}),bt(n,e,s,{id:"tt_mid1",x:0,y:1.2,z:-74,width:28,depth:26,tintHex:10980346}),v.push({x:0,y:1.2,z:-64}),L("tt_ts1",-6.2,1.2,-74,1.45),L("tt_ts2",6.2,1.2,-74,-1.45),I("tt_bm1",0,1.2,-74,!0),[{x:-7.6,y:1.4,z:-96},{x:7.6,y:1.4,z:-96},{x:0,y:1.8,z:-110}].forEach(($,ee)=>{const he=Tt(e,"seesawPlank",!0);he.position.set($.x,$.y,$.z),n.add(he),o.push({id:`tt_ss2_${ee}`,x:$.x,y:$.y,z:$.z,hx:6.8,hz:2.7,tiltAngle:ee%2===0?-.08:.08,tiltVel:0,maxTilt:.48,mesh:he})}),bt(n,e,s,{id:"tt_mid2",x:0,y:2,z:-126,width:24,depth:16,tintHex:959977}),v.push({x:0,y:2,z:-122});const V=[-8.1,-2.7,2.7,8.1];for(let $=0;$<4;$++){bt(n,e,s,{id:`tt_bridge_${$}`,x:V[$],y:2,z:-152,width:4.6,depth:34,tintHex:Ci[$],isBridgeLane:$,bridgeRowId:"tt_bridge_row"});const ee=Tr(y,"tt_bridge_row",$,4.5,1.55);ee.position.set(V[$],6.4,-140),n.add(ee)}x.push({id:"qz_tt_bridges",zMin:-168,zMax:-126,kind:"bridges",rowId:"tt_bridge_row",triggered:!1}),bt(n,e,s,{id:"tt_end",x:0,y:2,z:-186,width:24,depth:32,tintHex:3718648}),v.push({x:0,y:2,z:-172}),b("tt_bp1",-4.5,2,-182,18,-14),b("tt_bp2",4.5,2,-182,18,-14),Y(-196,2,"QUALIFY FINISH!");for(const[$,ee,he]of[[-7.6,.5,-22],[7.6,.5,-22],[0,.8,-36],[0,1.4,-74],[-7.6,1.8,-96],[7.6,1.8,-96],[0,2.2,-182]])A(`tt_st_${$}_${he}`,$,ee,he);return{roundId:i,group:n,platforms:s,sweepers:r,hammers:a,seesaws:o,hexTiles:l,pieWedges:c,matchTiles:d,answerPads:h,bouncePads:u,bumpers:f,doorRows:m,pistons:_,boulders:g,stars:p,questionZones:x,worldSigns:y,spawnPos:{x:0,y:0,z:1.5},finishZ:-196,slimeY:-22,slimeRiseRate:0,respawnFloorY:-15,checkpoints:v,animatedDecor:w}}if(i==="fruit-chute"){Ii(n,e,-82,12,w,!0),fl(n,e,4,-162,11.2,X=>X>-12?0:Math.min(20,(-X-12)/138*20),42),bt(n,e,s,{id:"fc_start",x:0,y:0,z:-2,width:22,depth:20,tintHex:16020150}),v.push({x:0,y:0,z:0}),bt(n,e,s,{id:"fc_ramp1",x:0,y:5,z:-46,width:22,depth:68,slopeZ:-10/68,conveyorZ:3.4,kind:"conveyor"}),I("fc_tb1",-8.8,3,-32,!0),I("fc_tb2",8.8,5.5,-50,!0),I("fc_tb3",-8.8,8.2,-68,!0),bt(n,e,s,{id:"fc_mid",x:0,y:10,z:-84,width:22,depth:16,tintHex:3718648}),v.push({x:0,y:10,z:-80}),D("fc_shield_1",-84,10,"shield-gates"),bt(n,e,s,{id:"fc_ramp2",x:0,y:15,z:-121,width:22,depth:58,slopeZ:-10/58,conveyorZ:3.8,kind:"conveyor"}),I("fc_tb4",8.8,13,-110,!0),I("fc_tb5",-8.8,16.5,-132,!0),bt(n,e,s,{id:"fc_top",x:0,y:20,z:-162,width:24,depth:28,tintHex:16436245}),D("fc_shield_2",-154,20,"shield-gates"),Y(-170,20,"FRUIT CHUTE FINISH!");const k=[-7.5,-2.5,2.5,7.5],z=["giantDonut","giantWatermelon","giantStarBall"];k.forEach((X,Q)=>{const re=Tt(e,"cannonLauncher",!0);re.position.set(X,20,-158),n.add(re);for(let N=0;N<2;N++){const V=z[(Q+N)%z.length],$=Tt(e,V,!0),ee=-152+Q*14+N*64,he=21-Math.max(0,(ee+152)/140)*18+2.5;$.position.set(X,he,ee),n.add($),g.push({id:`fc_fruit_${Q}_${N}`,spawnX:X,spawnY:22.8,spawnZ:-154,x:X,y:he,z:ee,vx:Q%2===0?.5:-.5,vy:4,vz:(13.5+Q%3*1.6)*t,radius:1.55,minZ:-158,maxZ:-8,bouncy:!0,mesh:$})}});for(const[X,Q,re]of[[-4,3,-32],[4,6.2,-54],[0,10.2,-84],[-4,13.5,-112],[4,17.5,-138]])A(`fc_st_${re}`,X,Q,re);return{roundId:i,group:n,platforms:s,sweepers:r,hammers:a,seesaws:o,hexTiles:l,pieWedges:c,matchTiles:d,answerPads:h,bouncePads:u,bumpers:f,doorRows:m,pistons:_,boulders:g,stars:p,questionZones:x,worldSigns:y,spawnPos:{x:0,y:0,z:2},finishZ:-170,slimeY:-22,slimeRiseRate:0,respawnFloorY:-16,checkpoints:v,animatedDecor:w}}if(i==="slime-ascent"){Ii(n,e,-85,16,w,!1),bt(n,e,s,{id:"sa_t1",x:0,y:0,z:-8,width:22,depth:24,tintHex:3718648}),v.push({x:0,y:0,z:0}),Z("sa_pads_1",-14,0,23.5,-18.5),bt(n,e,s,{id:"sa_r1",x:0,y:4.5,z:-35,width:20,depth:30,slopeZ:-9/30,tintHex:8490232}),O("sa_p1",-11,2.5,-28,1,2,0),O("sa_p2",11,5.5,-38,-1,2.1,Math.PI),O("sa_p3",-11,7.5,-46,1,2.2,1.5),bt(n,e,s,{id:"sa_t2",x:0,y:9,z:-64,width:22,depth:28,tintHex:2282478}),v.push({x:0,y:9,z:-53}),I("sa_tb1",-6.8,9,-60,!0),I("sa_tb2",6.8,9,-60,!0),Z("sa_pads_2",-70,9,24.5,-19),bt(n,e,s,{id:"sa_r2",x:0,y:14,z:-95,width:20,depth:34,slopeZ:-10/34,conveyorZ:3.2,kind:"conveyor"});for(let z=0;z<3;z++){const X=Tt(e,"rollingBoulder",!0),Q=-5.5+z*5.5;X.position.set(Q,20.8,-110+z*10),n.add(X),g.push({id:`sa_bd_${z}`,spawnX:Q,spawnY:20.8,spawnZ:-110,x:Q,y:20.8,z:-110+z*10,vx:0,vy:0,vz:11.5*t,radius:1.62,minZ:-114,maxZ:-74,mesh:X})}bt(n,e,s,{id:"sa_t3",x:0,y:19,z:-130,width:22,depth:36,tintHex:10980346}),v.push({x:0,y:19,z:-114}),T("sa_hm1",-3.5,27.2,-124,1.85,0,"x"),T("sa_hm2",3.5,27.2,-134,1.85,Math.PI,"x"),D("sa_door_2",-144,19),bt(n,e,s,{id:"sa_top",x:0,y:21,z:-164,width:22,depth:32,tintHex:1096065}),b("sa_bp_up",0,19,-148,17,-12),Y(-174,21,"SLIME SUMMIT!");const k=Da(140,240);k.position.set(0,-3.2,-90),n.add(k);for(const[z,X,Q]of[[0,4.5,-35],[0,9.2,-62],[-4,14.2,-95],[4,19.2,-130],[0,21.2,-162]])A(`sa_st_${Q}`,z,X,Q);return{roundId:i,group:n,platforms:s,sweepers:r,hammers:a,seesaws:o,hexTiles:l,pieWedges:c,matchTiles:d,answerPads:h,bouncePads:u,bumpers:f,doorRows:m,pistons:_,boulders:g,stars:p,questionZones:x,worldSigns:y,spawnPos:{x:0,y:0,z:1.5},finishZ:-174,slimeMesh:k,slimeY:-3.2,slimeRiseRate:.34,respawnFloorY:-12,checkpoints:v,animatedDecor:w}}Ii(n,e,-88,16,w,!0),fl(n,e,4,-182,11.4,k=>k>-16?0:k>-76?(-k-16)/60*12:k>-112?12:Math.min(22,12+(-k-112)/48*10),44),bt(n,e,s,{id:"cs_start",x:0,y:0,z:-6,width:22,depth:20,tintHex:16096779}),v.push({x:0,y:0,z:0}),bt(n,e,s,{id:"cs_slope1",x:0,y:6,z:-46,width:22,depth:60,slopeZ:-12/60,tintHex:3718648}),I("cs_bm1",-5.2,2.8,-30,!0),I("cs_bm2",5.2,3.6,-34,!0),L("cs_ts1",0,6.2,-47,1.5),I("cs_bm4",-6,8.2,-57),I("cs_bm5",6,9.4,-63),bt(n,e,s,{id:"cs_mid",x:0,y:12,z:-94,width:22,depth:36,tintHex:9133302}),v.push({x:0,y:12,z:-78}),D("cs_door_1",-92,12),L("cs_ts2",-4.8,12,-104,1.7),L("cs_ts3",4.8,12,-104,-1.7),bt(n,e,s,{id:"cs_slope2",x:0,y:17,z:-136,width:22,depth:48,slopeZ:-10/48,tintHex:15485081}),T("cs_hm1",0,24.5,-132,1.9,.5,"x"),b("cs_bp_express",0,12.2,-110,21,-16);for(const k of[-6.8,6.8]){const z=Tt(e,"cannonLauncher",!0);z.position.set(k,22,-162),n.add(z)}for(let k=0;k<4;k++){const z=Tt(e,"rollingBoulder",!0),X=-6.8+k*4.5,Q=-156+k*28;z.position.set(X,23,Q),n.add(z),g.push({id:`cs_bd_${k}`,spawnX:X,spawnY:23.6,spawnZ:-158,x:X,y:23.6,z:Q,vx:0,vy:0,vz:14*t,radius:1.62,minZ:-162,maxZ:-14,mesh:z})}bt(n,e,s,{id:"cs_crown_pad",x:0,y:22,z:-172,width:20,depth:24,tintHex:16436245});const H={x:0,y:25,z:-176},te=Tt(e,"goldenCrown",!0);te.position.set(H.x,H.y,H.z),te.scale.setScalar(1.45),n.add(te);const q=du(16,2,"GRAB THE CROWN!","JUMP TO WIN THE SHOW","#422006","#fde047");q.position.set(0,31.8,-181),n.add(q);for(const[k,z,X]of[[-4,3,-32],[4,7,-52],[0,12.2,-84],[-4,16.5,-132],[4,20,-150]])A(`cs_st_${X}`,k,z,X);return{roundId:"crown-summit",group:n,platforms:s,sweepers:r,hammers:a,seesaws:o,hexTiles:l,pieWedges:c,matchTiles:d,answerPads:h,bouncePads:u,bumpers:f,doorRows:m,pistons:_,boulders:g,stars:p,questionZones:x,worldSigns:y,spawnPos:{x:0,y:0,z:1.5},finishZ:-182,crownPos:H,crownMesh:te,slimeY:-22,slimeRiseRate:0,respawnFloorY:-15,checkpoints:v,animatedDecor:w}}const Nt={gravity:34,jumpSpeed:13.8,diveHorizBoost:11.6,diveUpBoost:5.6,diveDurationSec:.42,diveCooldownSec:1,pushRangeM:2.45,pushImpulse:13.2,pushUpImpulse:5,pushDurationSec:.24,pushCooldownSec:1.1,pushStumbleSec:.65,pushGraceSec:1.55,coyoteSec:.14,jumpBufferSec:.14,runnerRadius:.58,wrongPenaltySpeedFrac:.42,wrongPenaltyDurationByDiff:{easy:2.8,normal:3.6,hard:4.4,extreme:5.4}};function Mx(i,e,t){return{x:i,y:e,z:t,vx:0,vy:0,vz:0,yaw:Math.PI,grounded:!0,coyoteTimer:0,jumpBufferTimer:0,diveTimer:0,diveCooldown:0,pushTimer:0,pushCooldown:0,stumbleTimer:0,pushGraceTimer:0,boostTimer:0,shieldTimer:0,slowTimer:0,checkpointX:i,checkpointY:e,checkpointZ:t,qualified:!1,eliminated:!1,finishTimeSec:null,crownGrabbed:!1}}function Xs(i,e,t,n){let s=-1e9,r=!1,a=0,o=0,l=!1,c=0,d=-1,h=-1,u=-1,f=null;for(let m=0;m<i.platforms.length;m++){const _=i.platforms[m];if(!_.broken&&Math.abs(e-_.x)<=_.hx+.35&&Math.abs(n-_.z)<=_.hz+.35){const g=_.y+(_.slopeZ?(n-_.z)*_.slopeZ:0);g<=t+1.45&&g>s&&(s=g,r=!0,a=_.conveyorX??0,o=_.conveyorZ??0,l=!!_.isSlimeSlick,c=0,d=-1,h=-1,u=_.isBridgeLane??-1,f=_.bridgeRowId??null)}}for(let m=0;m<i.seesaws.length;m++){const _=i.seesaws[m];if(Math.abs(e-_.x)<=_.hx+.35&&Math.abs(n-_.z)<=_.hz+.35){const g=e-_.x,p=_.y+Math.sin(_.tiltAngle)*g+.35;p<=t+1.5&&p>s&&(s=p,r=!0,a=0,o=0,l=!1,c=Math.sin(_.tiltAngle),d=m,h=-1,u=-1,f=null)}}for(let m=0;m<i.hexTiles.length;m++){const _=i.hexTiles[m];if(_.state==="gone")continue;const g=e-_.x,p=n-_.z;g*g+p*p<=(_.radius+.25)*(_.radius+.25)&&_.y<=t+1.1&&_.y>s&&(s=_.y,r=!0,a=0,o=0,l=!1,c=0,d=-1,h=m,u=_.colorZone,f=null)}if(i.pieWedges.length>0){const m=Math.hypot(e,n),_=Math.atan2(-n,e);for(let g=0;g<i.pieWedges.length;g++){const p=i.pieWedges[g];if(p.state!=="gone"&&m>=p.rIn-.35&&m<=p.rOut+.35){let x=_-p.angleCenter;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;Math.abs(x)<=p.halfArc+.04&&p.y<=t+1.2&&p.y>s&&(s=p.y,r=!0,a=0,o=0,l=!1,c=0,d=-1,h=-1,u=p.colorZone,f=null)}}}for(let m=0;m<i.matchTiles.length;m++){const _=i.matchTiles[m];_.state!=="gone"&&Math.abs(e-_.x)<=_.hx+.28&&Math.abs(n-_.z)<=_.hz+.28&&_.y<=t+1.2&&_.y>s&&(s=_.y,r=!0,a=0,o=0,l=!1,c=0,d=-1,h=-1,u=_.colorZone,f=null)}return{found:r,floorY:s,convX:a,convZ:o,isSlime:l,tiltSlopeX:c,seesawIdx:d,hexIdx:h,bridgeLane:u,bridgeRowId:f}}function Sx(i,e,t,n,s,r,a,o=!0){const l={jumped:!1,dived:!1,bounced:!1,bonked:!1,shieldSmashed:!1,respawned:!1,qualifiedNow:!1,eliminatedNow:!1,crownGrabbedNow:!1,brokenDoorLane:null,hitSolidDoor:null,hitShieldGate:null,hitAnswerPad:null,committedBridge:null,droppedHexId:null,standingLaneOrZone:-1,floorY:null};if(i.qualified||i.eliminated)return l;i.coyoteTimer>0&&(i.coyoteTimer=Math.max(0,i.coyoteTimer-s)),i.jumpBufferTimer>0&&(i.jumpBufferTimer=Math.max(0,i.jumpBufferTimer-s)),i.diveTimer>0&&(i.diveTimer=Math.max(0,i.diveTimer-s)),i.diveCooldown>0&&(i.diveCooldown=Math.max(0,i.diveCooldown-s)),i.pushTimer>0&&(i.pushTimer=Math.max(0,i.pushTimer-s)),i.pushCooldown>0&&(i.pushCooldown=Math.max(0,i.pushCooldown-s)),i.stumbleTimer>0&&(i.stumbleTimer=Math.max(0,i.stumbleTimer-s)),i.pushGraceTimer>0&&(i.pushGraceTimer=Math.max(0,i.pushGraceTimer-s)),i.boostTimer>0&&(i.boostTimer=Math.max(0,i.boostTimer-s)),i.shieldTimer>0&&(i.shieldTimer=Math.max(0,i.shieldTimer-s)),i.slowTimer>0&&(i.slowTimer=Math.max(0,i.slowTimer-s)),e.jumpPressed&&(i.jumpBufferTimer=Nt.jumpBufferSec);const c=Xs(t,i.x,i.y,i.z);l.standingLaneOrZone=c.bridgeLane,l.floorY=c.found?c.floorY:null;let d=n;(i.boostTimer>0||i.shieldTimer>0)&&i.slowTimer<=0&&(d*=1.38),i.slowTimer>0&&(d*=Nt.wrongPenaltySpeedFrac);const h=Math.hypot(e.moveX,e.moveZ),u=h>.05?e.moveX/Math.max(1,h):0,f=h>.05?e.moveZ/Math.max(1,h):0;if(i.stumbleTimer<=0&&i.diveTimer<=0){const p=i.grounded?c.isSlime?12:44:19,x=i.grounded?c.isSlime?1.8:11.5:1.4,y=Math.hypot(i.vx,i.vz);if(h>.05){i.vx+=u*p*s,i.vz+=f*p*s;let A=Math.atan2(u,f)-i.yaw;for(;A>Math.PI;)A-=Math.PI*2;for(;A<-Math.PI;)A+=Math.PI*2;i.yaw+=A*Math.min(1,s*15)}else{const w=Math.max(0,1-x*s);i.vx*=w,i.vz*=w}const v=Math.hypot(i.vx,i.vz);if(v>d){const w=i.grounded?Math.min(1,s*10):Math.min(1,s*2.5),A=i.slowTimer>0?d:Math.max(d,lt.lerp(y,d,w)),R=Math.min(v,A);i.vx=i.vx/v*R,i.vz=i.vz/v*R}}else i.stumbleTimer>0&&(i.vx*=Math.max(0,1-3.2*s),i.vz*=Math.max(0,1-3.2*s));if(i.grounded&&(i.x+=c.convX*s,i.z+=c.convZ*s,Math.abs(c.tiltSlopeX)>.14&&(i.vx-=c.tiltSlopeX*20.5*s)),i.jumpBufferTimer>0&&(i.grounded||i.coyoteTimer>0)&&i.stumbleTimer<=0&&(i.vy=Nt.jumpSpeed*(i.boostTimer>0?1.12:1),i.grounded=!1,i.coyoteTimer=0,i.jumpBufferTimer=0,l.jumped=!0),e.divePressed&&i.diveCooldown<=0&&i.stumbleTimer<=0){i.diveTimer=Nt.diveDurationSec,i.diveCooldown=Nt.diveCooldownSec;const p=Math.sin(i.yaw),x=Math.cos(i.yaw);i.vx=p*Math.max(d*1.18,Nt.diveHorizBoost),i.vz=x*Math.max(d*1.18,Nt.diveHorizBoost),i.vy=Math.max(i.vy,Nt.diveUpBoost),i.grounded=!1,l.dived=!0}i.vy-=Nt.gravity*s,i.x+=i.vx*s,i.y+=i.vy*s,i.z+=i.vz*s;const m=Xs(t,i.x,i.y,i.z);if(m.found&&(l.floorY=m.floorY),m.found&&i.y<=m.floorY+.08&&i.vy<=.6){if(i.y=m.floorY,i.vy=0,i.grounded=!0,i.coyoteTimer=Nt.coyoteSec,m.bridgeLane>=0&&(l.standingLaneOrZone=m.bridgeLane),m.bridgeLane>=0&&m.bridgeRowId&&o&&(l.committedBridge={rowId:m.bridgeRowId,laneIdx:m.bridgeLane}),m.hexIdx>=0){const p=t.hexTiles[m.hexIdx];p.state==="solid"&&r>=bx&&(p.state="shaking",p.timer=pl,l.droppedHexId=p.id)}}else i.grounded&&(i.grounded=!1,i.coyoteTimer=Nt.coyoteSec);for(let p=0;p<t.checkpoints.length;p++){const x=t.checkpoints[p];i.z<=x.z+2.8&&x.z<i.checkpointZ&&(i.checkpointX=x.x,i.checkpointY=x.y+1,i.checkpointZ=x.z)}for(let p=0;p<t.answerPads.length;p++){const x=t.answerPads[p];(i.x-x.x)*(i.x-x.x)+(i.z-x.z)*(i.z-x.z)<=(x.radius+.55)*(x.radius+.55)&&Math.abs(i.y-x.y)<2.2&&(l.standingLaneOrZone=x.laneIdx,o?l.hitAnswerPad={rowId:x.rowId,laneIdx:x.laneIdx,padId:x.id}:(a===null||x.laneIdx===a)&&(i.vy=x.launchVy,i.vz=Math.min(i.vz,x.launchVz),i.grounded=!1))}for(let p=0;p<t.bouncePads.length;p++){const x=t.bouncePads[p];(i.x-x.x)*(i.x-x.x)+(i.z-x.z)*(i.z-x.z)<=(x.radius+.45)*(x.radius+.45)&&Math.abs(i.y-x.y)<2.2&&(i.vy=x.launchVy,i.vz=Math.min(i.vz,x.launchVz),i.grounded=!1,x.pulseTimer=.35,l.bounced=!0)}for(let p=0;p<t.bumpers.length;p++){const x=t.bumpers[p],y=i.x-x.x,v=i.z-x.z,w=x.radius+Nt.runnerRadius,A=y*y+v*v;if(A<w*w&&i.y<x.y+x.height&&i.y+1.5>x.y){const R=Math.max(.01,Math.sqrt(A)),L=y/R,T=v/R;i.x=x.x+L*(w+.06),i.z=x.z+T*(w+.06),i.vx=L*x.bounceSpeed,i.vz=T*x.bounceSpeed,i.vy=Math.max(i.vy,5.4),x.pulseTimer=.28,l.bounced=!0}}for(let p=0;p<t.sweepers.length;p++){const x=t.sweepers[p];if(i.y>x.y+x.barHeight+.65||i.y+1.45<x.y)continue;const y=i.x-x.x,v=i.z-x.z,w=Math.cos(-x.angle),A=Math.sin(-x.angle),R=y*w-v*A,L=y*A+v*w;if(Math.abs(R)<=x.radius&&Math.abs(L)<=.92)if(i.shieldTimer>0)l.shieldSmashed=!0;else{const T=x.angularSpeed>=0?1:-1,b=R>=0?1:-1,I=-Math.sin(x.angle)*T*b,O=Math.cos(x.angle)*T*b;i.vx=I*x.knockback,i.vz=O*x.knockback,i.vy=Math.max(i.vy,6.4),i.stumbleTimer=Math.max(i.stumbleTimer,.55),i.grounded=!1,l.bonked=!0}}for(let p=0;p<t.hammers.length;p++){const x=t.hammers[p],y=x.pivotX+(x.swingAxis==="x"?Math.sin(x.angle)*x.length:0),v=x.pivotZ+(x.swingAxis==="z"?Math.sin(x.angle)*x.length:0),w=x.pivotY-Math.cos(x.angle)*x.length,A=i.x-y,R=i.y+.8-w,L=i.z-v;if(A*A+R*R+L*L<2.25*2.25&&i.shieldTimer<=0){const T=Math.cos(r*x.speed+x.phase)>=0?1:-1;x.swingAxis==="x"?i.vx=T*14.5:i.vz=T*14.5,i.vy=6.5,i.stumbleTimer=Math.max(i.stumbleTimer,.65),i.grounded=!1,l.bonked=!0}}for(let p=0;p<t.pistons.length;p++){const x=t.pistons[p],y=x.baseX+x.dir*(2.6+x.currentExt);Math.abs(i.z-x.z)<2.1&&Math.abs(i.y-x.y)<2.4&&Math.abs(i.x-y)<1.35&&(i.x=y+x.dir*1.45,i.shieldTimer<=0&&(i.vx=x.dir*13.5,i.vy=Math.max(i.vy,4.5),i.stumbleTimer=Math.max(i.stumbleTimer,.45),l.bonked=!0))}for(let p=0;p<t.boulders.length;p++){const x=t.boulders[p],y=i.x-x.x,v=i.y+.8-x.y,w=i.z-x.z,A=x.radius+Nt.runnerRadius;if(y*y+v*v+w*w<A*A)if(i.shieldTimer>0)x.x=x.spawnX,x.y=x.spawnY,x.z=x.spawnZ,l.shieldSmashed=!0;else{const R=Math.max(.01,Math.hypot(y,w));i.vx=y/R*12.8,i.vz=Math.max(6.8,w/R*12.8),i.vy=6.4,i.stumbleTimer=Math.max(i.stumbleTimer,.65),i.grounded=!1,l.bonked=!0}}for(let p=0;p<t.doorRows.length;p++){const x=t.doorRows[p];if(i.z>x.z-2&&i.z<x.z+28){let y=0,v=1/0;for(const w of x.doors){const A=Math.abs(i.x-w.x);A<v&&(v=A,y=w.laneIdx)}l.standingLaneOrZone=y}if(Math.abs(i.z-x.z)<1.25&&Math.abs(i.y-x.y)<3.8){for(const y of x.doors)if(Math.abs(i.x-y.x)<=y.width*.54){if(x.kind==="shield-gates"){!y.broken&&o&&(y.broken=!0,y.panelMesh.visible=!1,l.hitShieldGate={rowId:x.id,laneIdx:y.laneIdx});continue}if(y.broken||!o&&a===null)continue;a===null||y.laneIdx===a?(y.broken=!0,y.panelMesh.visible=!1,l.brokenDoorLane={rowId:x.id,laneIdx:y.laneIdx}):(i.z=x.z+1.5,i.vz=10.2,i.vy=4.6,i.stumbleTimer=Math.max(i.stumbleTimer,.55),l.hitSolidDoor={rowId:x.id,laneIdx:y.laneIdx},l.bonked=!0)}}}if(t.roundId==="crown-summit"&&t.crownPos){const p=t.crownPos;if(Math.hypot(i.x-p.x,i.y+1-p.y,i.z-p.z)<2.8)return i.crownGrabbed=!0,i.qualified=!0,i.finishTimeSec=r,l.crownGrabbedNow=!0,l.qualifiedNow=!0,l}if(!(t.roundId==="hexa-drop"||t.roundId==="jump-showdown"||t.roundId==="perfect-match"||t.roundId==="crown-summit")&&i.z<=t.finishZ)return i.qualified=!0,i.finishTimeSec=r,l.qualifiedNow=!0,l;const g=t.slimeRiseRate>0&&i.y<t.slimeY+.25;return(i.y<t.respawnFloorY||g)&&(t.roundId==="hexa-drop"||t.roundId==="jump-showdown"||t.roundId==="perfect-match"||t.roundId==="slime-ascent"&&g?(i.eliminated=!0,l.eliminatedNow=!0):(i.x=i.checkpointX,i.y=t.slimeRiseRate>0?Math.max(i.checkpointY,t.slimeY+3.5):i.checkpointY,i.z=i.checkpointZ,i.vx=0,i.vy=0,i.vz=0,i.stumbleTimer=.4,l.respawned=!0)),l}const bx=3,pl=1.2,Tx=[2450411,16722565,1483594,16096779];function Ex(i){const e=[],t=Nt;for(let r=0;r<i.length;r++){const a=i[r];if(!(a.phys.qualified||a.phys.eliminated)&&a.pushPressed&&a.phys.pushCooldown<=0&&a.phys.stumbleTimer<=0){a.phys.pushTimer=t.pushDurationSec,a.phys.pushCooldown=t.pushCooldownSec;const o=Math.sin(a.phys.yaw),l=Math.cos(a.phys.yaw);let c=null,d=t.pushRangeM;for(let h=0;h<i.length;h++){if(r===h)continue;const u=i[h];if(u.phys.qualified||u.phys.eliminated||u.phys.pushGraceTimer>0)continue;const f=u.phys.x-a.phys.x,m=u.phys.y-a.phys.y,_=u.phys.z-a.phys.z;if(Math.abs(m)>1.8)continue;const g=Math.hypot(f,_);g<d&&g>.01&&(f*o+_*l)/g>-.15&&(d=g,c=u)}if(c){const h=c.phys.x-a.phys.x,u=c.phys.z-a.phys.z,f=Math.max(.01,Math.hypot(h,u));c.phys.vx=h/f*t.pushImpulse,c.phys.vz=u/f*t.pushImpulse,c.phys.vy=Math.max(c.phys.vy,t.pushUpImpulse),c.phys.stumbleTimer=t.pushStumbleSec,c.phys.pushGraceTimer=t.pushGraceSec,c.phys.grounded=!1,e.push({pusherId:a.id,victimId:c.id})}}}const n=t.runnerRadius*1.9,s=n*n;for(let r=0;r<i.length;r++){const a=i[r].phys;if(!(a.qualified||a.eliminated))for(let o=r+1;o<i.length;o++){const l=i[o].phys;if(l.qualified||l.eliminated||Math.abs(a.y-l.y)>1.6)continue;const c=a.x-l.x,d=a.z-l.z,h=c*c+d*d;if(h>1e-4&&h<s){const u=Math.sqrt(h),f=(n-u)*.45,m=c/u,_=d/u;a.x+=m*f,a.z+=_*f,l.x-=m*f,l.z-=_*f}}}return e}const Er=new Be,qs=new P,ml=new Yt,js=new P,gl=new Me;function wx(i,e,t,n){for(let r=0;r<i.sweepers.length;r++){const a=i.sweepers[r];if(a.accelPerSec){const o=a.angularSpeed>=0?1:-1,l=Math.min(3.8,Math.abs(a.angularSpeed)+a.accelPerSec*t);a.angularSpeed=o*l}a.angle+=a.angularSpeed*t,a.mesh.rotation.y=a.angle}for(let r=0;r<i.hammers.length;r++){const a=i.hammers[r];a.angle=Math.sin(n*a.speed+a.phase)*a.maxSwing,a.swingAxis==="x"?a.mesh.rotation.z=a.angle:a.mesh.rotation.x=a.angle}for(let r=0;r<i.seesaws.length;r++){const a=i.seesaws[r];let o=-a.tiltAngle*2.5;for(let l=0;l<e.length;l++){const c=e[l].phys;c.qualified||c.eliminated||!c.grounded||Math.abs(c.x-a.x)<=a.hx&&Math.abs(c.z-a.z)<=a.hz&&Math.abs(c.y-a.y)<3&&(o-=(c.x-a.x)/a.hx*1.55)}a.tiltVel=(a.tiltVel+o*t)*Math.max(0,1-2.6*t),a.tiltAngle=lt.clamp(a.tiltAngle+a.tiltVel*t,-a.maxTilt,a.maxTilt),a.mesh.rotation.z=a.tiltAngle}for(let r=0;r<i.pistons.length;r++){const a=i.pistons[r];a.currentExt=(.5+.5*Math.sin(n*a.speed+a.phase))*a.stroke,a.mesh.position.x=a.baseX+a.dir*a.currentExt}for(let r=0;r<i.boulders.length;r++){const a=i.boulders[r];a.x+=a.vx*t,a.z+=a.vz*t;const o=Xs(i,a.x,a.y+3,a.z);a.bouncy?(a.vy-=26*t,a.y+=a.vy*t,o.found&&a.y<=o.floorY+a.radius&&(a.y=o.floorY+a.radius,a.vy=9.5+r%3*2.2)):o.found?a.y=o.floorY+a.radius:a.y-=14*t,a.mesh.position.set(a.x,a.y,a.z),a.mesh.rotation.x+=a.vz/a.radius*t,a.mesh.rotation.z-=a.vx/a.radius*t,(a.z>a.maxZ||a.y<i.respawnFloorY-8)&&(a.x=a.spawnX,a.y=a.spawnY,a.z=a.spawnZ,a.vy=a.bouncy?5:0)}let s=!1;for(let r=0;r<i.hexTiles.length;r++){const a=i.hexTiles[r];if(a.state==="gone"){if(a.timer-=t,a.timer>-9)continue;a.state="solid",a.timer=0,i.hexInstanced&&a.hexInstanceIndex!==void 0?(qs.set(a.x,a.y,a.z),js.set(1,1,1),i.hexInstanced.setMatrixAt(a.hexInstanceIndex,Er.compose(qs,ml,js)),i.hexInstanced.setColorAt(a.hexInstanceIndex,gl.setHex(Tx[a.colorZone]??16777215)),i.hexInstanced.instanceColor&&(i.hexInstanced.instanceColor.needsUpdate=!0),s=!0):(a.mesh.visible=!0,a.mesh.position.y=a.y);continue}if(a.state==="shaking"){a.timer-=t;const o=a.y-(1-Math.max(0,Math.min(1,a.timer/pl)))*.3;i.hexInstanced&&a.hexInstanceIndex!==void 0?(a.timer<=0?(a.state="gone",qs.set(a.x,-999,a.z),js.set(.001,.001,.001),Er.compose(qs,ml,js),i.hexInstanced.setMatrixAt(a.hexInstanceIndex,Er)):(qs.set(a.x,o,a.z),js.set(1,1,1),Er.compose(qs,ml,js),i.hexInstanced.setMatrixAt(a.hexInstanceIndex,Er),gl.setHex(Math.sin(n*36)>0?16707722:15680580),i.hexInstanced.setColorAt(a.hexInstanceIndex,gl),i.hexInstanced.instanceColor&&(i.hexInstanced.instanceColor.needsUpdate=!0)),s=!0):(a.mesh.position.y=o,a.surfaceMat&&(a.surfaceMat.emissive.setHex(16638023),a.surfaceMat.emissiveIntensity=.6+Math.sin(n*36)*.35),a.timer<=0&&(a.state="gone",a.mesh.visible=!1))}}s&&i.hexInstanced&&(i.hexInstanced.instanceMatrix.needsUpdate=!0);for(let r=0;r<i.pieWedges.length;r++){const a=i.pieWedges[r];a.state==="shaking"&&(a.timer-=t,a.mesh.position.y=a.y+Math.sin(n*45+r)*.16,a.mesh.rotation.x=Math.sin(n*30+r)*.04,a.timer<=0&&(a.state="gone",a.mesh.visible=!1))}for(let r=0;r<i.matchTiles.length;r++){const a=i.matchTiles[r];a.state==="shaking"?(a.timer-=t,a.mesh.position.y=a.y+Math.sin(n*48+r)*.14,a.timer<=0&&(a.state="gone",a.timer=2.6,a.mesh.visible=!1)):a.state==="gone"&&(a.timer-=t,a.timer<=0&&(a.state="solid",a.mesh.visible=!0,a.mesh.position.y=a.y))}i.slimeRiseRate>0&&i.slimeMesh&&(i.slimeY+=i.slimeRiseRate*t,i.slimeMesh.position.y=i.slimeY),i.crownMesh&&i.crownPos&&(i.crownMesh.rotation.y+=t*1.9,i.crownMesh.position.y=i.crownPos.y+Math.sin(n*3)*.55);for(const r of i.bouncePads)if(r.pulseTimer>0){r.pulseTimer=Math.max(0,r.pulseTimer-t);const a=1+Math.sin(r.pulseTimer/.35*Math.PI)*.22;r.mesh.scale.set(a,1/a,a)}else r.mesh.scale.x!==1&&r.mesh.scale.set(1,1,1);for(const r of i.bumpers)if(r.pulseTimer>0){r.pulseTimer=Math.max(0,r.pulseTimer-t);const a=1+Math.sin(r.pulseTimer/.28*Math.PI)*.18;r.mesh.scale.set(a,1,a)}else r.mesh.scale.x!==1&&r.mesh.scale.set(1,1,1);for(const r of i.animatedDecor)r.obj.position.y=r.baseY+Math.sin(n*r.speed+r.phase)*1.8,r.spinY&&(r.obj.rotation.y+=r.spinY*t)}function pu(i,e,t,n,s,r){const a={moveX:0,moveZ:-1,jumpPressed:!1,divePressed:!1,pushPressed:!1};if(i.qualified||i.eliminated)return a.moveZ=0,a;if(r&&i.pushCooldown<=0&&(Math.floor(n*3)+e*7)%17===0&&Math.hypot(r.x-i.x,r.z-i.z)<2.15&&Math.abs(r.y-i.y)<1.2&&(a.pushPressed=!0),t.roundId==="hexa-drop"){const m=t.hexTiles.find(p=>p.state!=="gone"&&Math.abs(p.y-i.y)<1.2&&Math.hypot(p.x-i.x,p.z-i.z)<p.radius),_=s===null||e%4===0||m?.colorZone===s;if(m&&i.grounded&&_&&(m.state==="solid"||m.timer>.4))return a.moveX=lt.clamp((m.x-i.x)*.6-i.vx*.25,-1,1),a.moveZ=lt.clamp((m.z-i.z)*.6-i.vz*.25,-1,1),a;let g=null;for(let p=0;p<t.hexTiles.length;p++){const x=t.hexTiles[p];if(x.state==="gone"||Math.abs(x.y-i.y)>4.5||i.grounded&&x.y<i.y-1.2||x===m)continue;let v=-Math.hypot(x.x-i.x,x.z-i.z)+(x.state==="solid"?6:-4)-Math.hypot(x.x,x.z)*.3;s!==null&&x.colorZone===s&&e%4!==0&&(v+=14),(!g||v>g.score)&&(g={x:x.x,z:x.z,score:v})}if(g){const p=g.x-i.x,x=g.z-i.z,y=Math.hypot(p,x);if(y>.6){const v=p/y*Math.min(10.5,y*3.4)-i.vx,w=x/y*Math.min(10.5,y*3.4)-i.vz,A=Math.hypot(v,w)||1,R=Math.min(1,A/2.5);a.moveX=v/A*R,a.moveZ=w/A*R,y>4.6&&i.grounded&&(a.jumpPressed=!0)}else a.moveX=Math.sin(n*2+e)*.4,a.moveZ=Math.cos(n*2+e)*.4}return a}if(t.roundId==="jump-showdown"){let m=t.pieWedges.find(_=>_.state==="solid"&&s!==null&&_.colorZone===s&&e%3!==0);if(m||(m=t.pieWedges.find(_=>_.state==="solid")),m){const _=(m.rIn+m.rOut)*.52+Math.sin(e*1.9)*1.6,g=m.angleCenter+Math.cos(e*2.3)*.14,p=Math.cos(g)*_,x=-Math.sin(g)*_,y=p-i.x,v=x-i.z,w=Math.hypot(y,v);a.moveX=w>.8?y/w:0,a.moveZ=w>.8?v/w:0}for(const _ of t.sweepers)if(_.barHeight<1.8){const g=i.x-_.x,p=i.z-_.z,x=Math.cos(-_.angle),y=Math.sin(-_.angle),v=g*y+p*x;Math.abs(v)<2.6&&i.grounded&&(a.jumpPressed=!0)}return a}if(t.roundId==="perfect-match"){const m=s!==null&&e%4!==0?s:(e+Math.floor(n/6))%4;let _=null;for(const g of t.matchTiles){if(g.state==="gone"||s!==null&&g.colorZone!==m)continue;const p=Math.hypot(g.x-i.x,g.z-i.z);(!_||p<_.d)&&(_={x:g.x,z:g.z,d:p})}if(_){const g=_.x+Math.sin(e*3)*.9-i.x,p=_.z+Math.cos(e*2)*.9-i.z,x=Math.hypot(g,p);a.moveX=x>.6?g/x:0,a.moveZ=x>.6?p/x:0}for(const g of t.sweepers)if(Math.hypot(i.x-g.x,i.z-g.z)<g.radius&&i.grounded){const p=i.x-g.x,x=i.z-g.z,y=p*Math.sin(-g.angle)+x*Math.cos(-g.angle);Math.abs(y)<2.4&&(a.jumpPressed=!0)}return a}let o=Math.sin(n*.7+e*1.9)*4.5,l=t.finishZ-6;t.roundId==="crown-summit"&&t.crownPos&&(o=i.z<t.crownPos.z+24?t.crownPos.x:Math.sin(n*.8+e)*4.5,l=t.crownPos.z,Math.hypot(i.x-t.crownPos.x,i.z-t.crownPos.z)<4.5&&i.grounded&&(a.jumpPressed=!0));for(const m of t.doorRows)if(i.z>m.z&&i.z<m.z+22){const g=m.doors.find(p=>p.broken)??(s!==null&&e%3!==0?m.doors[s]:m.doors[e%m.doors.length]);g&&(o=g.x);break}let c=null;for(const m of t.seesaws)if(m.z<i.z+4&&m.z>i.z-16){const _=Math.hypot(m.x-i.x,m.z-i.z);(!c||_<c.d)&&(c={x:m.x,z:m.z,d:_})}if(c&&(o=c.x+Math.sin(e*1.7)*1.8),t.roundId==="fruit-chute"){for(const m of t.boulders)if(m.z<i.z&&m.z>i.z-12&&Math.abs(m.x-i.x)<2.6){o=i.x+(i.x>=m.x?4.2:-4.2);break}o=lt.clamp(o,-8.5,8.5)}const d=o-i.x,h=l-i.z,u=Math.max(.1,Math.hypot(d,h));a.moveX=lt.clamp(d*.45,-1,1),a.moveZ=h/u,!Xs(t,i.x+a.moveX*2.1,i.y+.4,i.z-2.4).found&&i.grounded&&(a.jumpPressed=!0);for(const m of t.sweepers)if(Math.hypot(i.x-m.x,i.z-m.z)<m.radius+1&&i.grounded&&Math.abs(i.y-m.y)<1.2){a.jumpPressed=!0;break}return a}const Ua={easy:{moveSpeed:11.4,hazardSpeed:.78},normal:{moveSpeed:12.6,hazardSpeed:1},hard:{moveSpeed:13.8,hazardSpeed:1.24},extreme:{moveSpeed:15,hazardSpeed:1.48}},_l=[{prompt:"Which planet is known as the Red Planet?",correct:"Mars",distractors:["Venus","Saturn","Neptune"]},{prompt:"What is 8 × 7?",correct:"56",distractors:["54","63","48"]},{prompt:"Which gas do plants absorb for photosynthesis?",correct:"CO2",distractors:["Oxygen","Helium","Argon"]},{prompt:"How many degrees are in a triangle?",correct:"180°",distractors:["90°","270°","360°"]},{prompt:"What is the largest ocean on Earth?",correct:"Pacific",distractors:["Atlantic","Indian","Arctic"]},{prompt:"Which element has the symbol Au?",correct:"Gold",distractors:["Silver","Argon","Copper"]},{prompt:"What is 144 ÷ 12?",correct:"12",distractors:["11","14","16"]},{prompt:"What is the powerhouse of the cell?",correct:"Mitochondria",distractors:["Nucleus","Ribosome","Vacuole"]},{prompt:"Which continent is Brazil located in?",correct:"South America",distractors:["Africa","Europe","Asia"]},{prompt:"What is the boiling point of water in °C?",correct:"100°C",distractors:["90°C","80°C","120°C"]},{prompt:"How many sides does a hexagon have?",correct:"6",distractors:["5","7","8"]},{prompt:"Which organ pumps blood through the body?",correct:"Heart",distractors:["Lungs","Liver","Brain"]}];let mu=Math.floor(Math.random()*_l.length);function gu(){const i=_l[mu%_l.length];mu++;const e=[{label:i.correct,ok:!0},{label:i.distractors[0],ok:!1},{label:i.distractors[1],ok:!1},{label:i.distractors[2],ok:!1}];for(let n=e.length-1;n>0;n--){const s=Math.floor(Math.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}const t=e.findIndex(n=>n.ok);return{prompt:i.prompt,choices:e.map((n,s)=>({id:String(s),label:n.label})),correctIdx:t}}const Pi=new URLSearchParams(window.location.search),_u=Pi.get("skipTutorial")==="1",xl=Pi.get("botDrive")==="1",Zs=Pi.get("tier"),Ki=Zs==="low",vl=Zs==="mid"||Zs==="medium",yl=Wn.some(i=>i.id===Pi.get("round"))?Pi.get("round"):"door-dash",Ax=Ki?9:vl?13:21,Rx=Math.max(4,Math.min(24,Number(Pi.get("bots")??String(Ax))+1)),xu=["Turbo Panda","Bouncy Fox","Neon Otter","Fizzy Crab","Comet Hare","Spark Owl","Gummy Bear","Pixel Duck","Rocket Koala","Berry Frog","Sunny Lynx","Mochi Cat","Zesty Seal","Mango Wolf","Pebble Pup","Disco Bee","Waffle Pug","Starry Jay","Chili Goat","Taco Sloth","Kiwi Newt","Pogo Mole","Astro Yak","Noodle Deer"],Fa=["door-dash","tilt-tumble","perfect-match","fruit-chute","jump-showdown","hexa-drop","slime-ascent","crown-summit"],jn=document.getElementById("stage"),Qi=new w_(jn,"Obstacle Race","#ff2a85");Qi.setLoadProgress(10,"Loading Blunderdome 3D arenas & chunky mascots...");const tt=new cx,wr=new b_(jn),Kt=rx({container:jn,skyColor:959977,fogColor:8246268,fogNear:155,fogFar:420,fov:58,shadows:!Ki,shadowExtent:46}),{scene:Ba,camera:Ht,sunLight:Ji,particles:tn,assets:Ml}=Kt,vu=new _a(Kt.renderer);vu.compileEquirectangularShader();const yu=new Map;function Cx(i){let e=yu.get(i);if(!e){const t=mx(i),n=vu.fromEquirectangular(t);e={bg:t,env:n},yu.set(i,e)}Ba.background=e.bg,Ba.environment=e.env.texture}Ht.near=.35,Ht.far=540,Ht.updateProjectionMatrix(),Ji.shadow.bias=-7e-4,Ji.shadow.normalBias=.04,Ki?Kt.setQualityTier("low",.8):vl?Kt.setQualityTier("medium",Math.min(1,window.devicePixelRatio||1)):Zs==="high"&&Kt.setQualityTier("high",Math.min(1.4,window.devicePixelRatio||1));const Ix=new wd((i,e)=>{Ki||vl||Zs==="high"||Kt.setQualityTier(i,e)}),fi=new kt;Ba.add(fi);const Sl=document.createElement("div");Sl.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:12;overflow:hidden;",jn.appendChild(Sl);function Px(i,e){const t=document.createElement("div");return t.textContent=e?`LIVE · ${i}`:i,t.style.cssText=e?"position:absolute;transform:translate(-50%,-100%);padding:3px 9px;border-radius:999px;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fde047;font:900 11px/1.15 system-ui,sans-serif;white-space:nowrap;border:2px solid #0b0f19;box-shadow:0 3px 0 #0b0f19;display:none;":"position:absolute;transform:translate(-50%,-100%);padding:2px 7px;border-radius:8px;background:rgba(15,23,42,0.74);color:#f8fafc;font:800 10px/1.2 system-ui,sans-serif;white-space:nowrap;border:1.5px solid rgba(255,255,255,0.22);display:none;",Sl.appendChild(t),t}let Oa=new Map,bl=null;const ka=new Map;let de=null,Sn=null;const Lx=8;let Tl=1/0;const El=new P;let Dn=yl,wl=1,es="normal",za=Xn[0].id,Ha="hat-crown",Zt="INTRO",Ar=!1,Mu=!1,bn=0,Rr=90,Su=0,Ga=0,Cr=null,Va="",Wa=0,bu=0,Tu=0,Eu=0,Al=5.5;const Dx=10,Nx=18,Ux={easy:110,normal:100,hard:92,extreme:84},Fx=62;let Li={sum:0,rounds:0};function Rl(){if(!de||!ue)return 1;const i=Math.min(.3,Pl*.03)+Math.min(.2,qa*.02);if(Xa())return Math.min(1.6,.5+bn/60)+i;const e=lt.clamp(ue.phys.z/de.finishZ,0,1);return Math.min(1.7,e/(Math.max(8,bn)/Fx))+i}function wu(){const i=(Li.sum+Rl())/(Li.rounds+1);return lt.clamp(Ux[es]*i,0,220)}function Xa(){return Dn==="hexa-drop"||Dn==="jump-showdown"||Dn==="perfect-match"}function Cl(i,e,t){Zt==="PLAYING"&&(Zt="ROUND_END",Li={sum:Li.sum+Rl(),rounds:Li.rounds+1},nt.showStamp(i,e),window.setTimeout(()=>{const n=Fa[(Fa.indexOf(Dn)+1)%Fa.length];Nr(t?n:Dn,wl+(t?1:0))},2400))}let Il=null,Pl=0,qa=0,Ir=0,Pr="local_player",Zn="You",ja=0,$s=!1,Lr=!1,Dr=!1,pi=!1,$n=0,Za=!1,Ll=0;const It=[];let ue;const Yn=new Map;let ce=null;const Kn=new P,Au=new P,mi=new P,$a=[],nt=new dx(jn,{initialRound:yl,initialCostumeId:za,initialHatId:Ha,onSelectRound:i=>{Nr(i,1)},onSelectWardrobe:(i,e)=>{za=i,Ha=e,ue&&(ue.costumeId=i,ue.hatId=e,ue.rig.setPalette(i),ue.rig.setHat(e,ka,!0))},onTogglePause:i=>Nl.set("menu",i),onAudioChange:(i,e)=>{tt.setMuted(i),tt.setVolume(e)},onUiSound:i=>{tt.start(),i==="tick"?tt.playUiTick():tt.playUiConfirm()},onActionPress:i=>{tt.start(),i==="jump"?Lr=!0:i==="dive"?Dr=!0:i==="push"&&(pi=!0)},onEmote:i=>{const e=i==="wave"?"HI EVERYONE!":i==="cheer"?"WOOHOO!":"GG CLASS!";nt.flashToast(`${Zn}: ${e}`,"#fde047"),Ir=.75,ue&&ue.phys.grounded&&(ue.phys.vy=7.2,ue.phys.grounded=!1,tn.emit("confetti",ue.phys.x,ue.phys.y+2,ue.phys.z,[16722565,58879,16638023],14,6,.55)),Ut.isStandalone||Ut.client.presence.event("emote",{emoteId:i,fromName:Zn})}}),Bx={doors:"Smash through the right door","shield-gates":"Run through the right gate for a shield",pads:"Jump on the right pad",bridges:"Cross the right bridge",hex:"Stand on the right colour before time runs out",wedges:"Stand on the right wedge before time runs out",match:"Stand on the right tile before time runs out"};let Ru=0,Cu=0,Ya={kind:"doors",rowId:"global"};const Ut=c0({gameId:"obstacle-race",gameVersion:"2.2.0",handlers:{onInit:i=>{es=i.difficulty in Ua?i.difficulty:"normal",i.playerId&&(Pr=i.playerId),i.playerName&&(Zn=i.playerName),tt.setMuted(!!i.muted),typeof i.volume=="number"&&tt.setVolume(i.volume),Dl()},onRoundStart:i=>{i.difficulty&&i.difficulty in Ua&&(es=i.difficulty),Dl()},onPause:()=>Nl.set("teacher",!0),onResume:()=>Nl.set("teacher",!1),onInlineQuestion:i=>{const e=de?.questionZones.find(n=>n.rowId===Ya.rowId),t=e!==void 0&&ue.phys.z<e.zMin;if(!de||Zt!=="PLAYING"||ce||t){Ut.returnInlineQuestion(i);return}Fl(i.token,i.prompt,i.choices.map((n,s)=>({id:String(s),label:n})),i.timeLimitSec||10,Ya.kind,Ya.rowId,null,null)},onQuestionResult:i=>{const e=ce?.choices.findIndex(t=>t.label===i.correctAnswer)??-1;ns(i.correct?"correct":"wrong",ce?.submittedLaneIdx??null,void 0,void 0,e>=0?e:null),ce=null},onPenaltyStart:()=>{performance.now()-Eu>600&&ns("wrong",null)},onPenaltyEnd:()=>{ue&&(ue.phys.slowTimer=0)},onAudioSettings:(i,e)=>{tt.setMuted(i),tt.setVolume(e)}}});function Dl(){Ut.isStandalone||Ut.client.presence.join(`obstacle-race:${Dn}`,8)}function Ox(i){if(Ar===i)return;Ar=i;const e=performance.now();Ar?(Zt==="COUNTDOWN"&&Cr===null&&(Cr=Math.max(0,Ga-e)),ce&&!ce.resolved&&ce.pausedRemMs===null&&(ce.pausedRemMs=Math.max(0,ce.deadlineMs-e))):(Zt==="COUNTDOWN"&&Cr!==null&&(Ga=e+Cr,Cr=null),ce&&!ce.resolved&&ce.pausedRemMs!==null&&(ce.deadlineMs=e+ce.pausedRemMs,ce.pausedRemMs=null))}const Nl=new d0(Ox);u0(jn,wr),window.addEventListener("keydown",i=>{tt.start(),i.code==="Space"?(i.preventDefault(),Lr=!0):i.code==="ShiftLeft"||i.code==="ShiftRight"||i.code==="KeyF"?Dr=!0:i.code==="KeyE"||i.code==="KeyG"?pi=!0:i.code==="Digit1"?nt.flashToast(`${Zn}: WAVING!`,"#38bdf8"):i.code==="Digit2"?nt.flashToast(`${Zn}: NICE ONE!`,"#a3e635"):i.code==="Digit3"&&nt.flashToast(`${Zn}: GG CLASS!`,"#fde047")}),jn.addEventListener("pointerdown",i=>{if(tt.start(),!i.target?.closest("button, input")){if(i.button===2){pi=!0;return}Za=!0,Ll=i.clientX}}),window.addEventListener("pointermove",i=>{if(!Za)return;const e=i.clientX-Ll;Ll=i.clientX,$n=lt.clamp($n-e*.0055,-1.5,1.5)}),window.addEventListener("pointerup",()=>{Za=!1}),jn.addEventListener("contextmenu",i=>i.preventDefault());function Ul(i){const e=!i.isBot||Zs==="high",t=px(bl,i.costumeId,e);t.root.position.set(i.x,i.y,i.z),t.root.rotation.y=Math.PI,t.setHat(i.hatId,ka,!i.isBot),fi.add(t.root);const n=Mx(i.x,i.y,i.z),s=i.id==="player"?null:Px(i.name,!!i.isRemotePeer);return{id:i.id,name:i.name,isBot:i.isBot,isRemotePeer:i.isRemotePeer,costumeId:i.costumeId,hatId:i.hatId,rig:t,phys:n,nameplateEl:s}}function kx(){const i=It.filter(t=>t.isBot),e=Math.min(i.length,Yn.size);for(let t=0;t<i.length;t++){const n=t>=i.length-e;i[t].rig.root.visible=!n,n&&i[t].nameplateEl&&(i[t].nameplateEl.style.display="none")}}Ut.onPeers(i=>{if(!de||!ue||!bl)return;const e=new Set;for(let t=0;t<i.length;t++){const n=i[t];if(!n||n.id===Pr||n.id==="player")continue;e.add(n.id);const s=n.state??{},r=typeof s.x=="number"?s.x:de.spawnPos.x+(t%2===0?1:-1)*2.2,a=typeof s.y=="number"?s.y:de.spawnPos.y,o=typeof s.z=="number"?s.z:de.spawnPos.z+1.5,l=typeof s.yaw=="number"?s.yaw:Math.PI,c=typeof s.anim=="string"?s.anim:"run",d=typeof s.col=="string"?s.col:Xn[(t+1)%Xn.length].id,h=typeof s.hat=="string"&&ka.has(s.hat)?s.hat:hi[(t+1)%hi.length].id;let u=Yn.get(n.id);u||(u=Ul({id:n.id,name:n.name||"Classmate",isBot:!1,isRemotePeer:!0,costumeId:d,hatId:h,x:r,y:a,z:o}),Yn.set(n.id,u),It.push(u)),u.remoteX=r,u.remoteY=a,u.remoteZ=o,u.remoteYaw=l,u.remoteAnim=c,s.q===!0&&(u.phys.qualified=!0)}for(const[t,n]of Yn.entries())if(!e.has(t)){fi.remove(n.rig.root),n.nameplateEl?.remove(),Yn.delete(t);const s=It.indexOf(n);s>=0&&It.splice(s,1)}kx()}),Ut.onEvent((i,e,t)=>{if(!de||!ue||i===Pr||!t)return;const n=String(t.fromName??Yn.get(i)?.name??"Classmate");if(e==="push"&&(t.victimId===Pr||t.victimId==="player")){if(ue.phys.pushGraceTimer>0)return;Cu++;const s=Number(t.dx??0),r=Number(t.dz??1),a=Math.max(.01,Math.hypot(s,r));ue.phys.vx=s/a*Nt.pushImpulse,ue.phys.vz=r/a*Nt.pushImpulse,ue.phys.vy=Math.max(ue.phys.vy,Nt.pushUpImpulse),ue.phys.stumbleTimer=Nt.pushStumbleSec,ue.phys.pushGraceTimer=Nt.pushGraceSec,ue.phys.grounded=!1,Kt.shake(.6),tt.playPush(!0),tn.emit("impact",ue.phys.x,ue.phys.y+1,ue.phys.z,[16722565,16638023],12,6,.45),nt.flashToast(`SHOVED BY ${n.toUpperCase()}!`,"#ff2a85")}else if(e==="hexDrop"&&typeof t.tileId=="string"){const s=de.hexTiles.find(r=>r.id===t.tileId);s&&s.state==="solid"&&(s.state="shaking",s.timer=pl)}else if(e==="doorBreak"&&typeof t.rowId=="string"){const r=de.doorRows.find(a=>a.id===t.rowId)?.doors[Number(t.laneIdx??0)];r&&!r.broken&&(r.broken=!0,r.panelMesh.visible=!1)}else if(e==="emote"){const s=String(t.emoteId??"wave");nt.flashToast(`${n}: ${s==="gg"?"GG!":s==="cheer"?"NICE!":"HI!"}`,"#38bdf8")}});function zx(){for(const i of It)fi.remove(i.rig.root),i.nameplateEl?.remove();It.length=0,Yn.clear(),de&&(fi.remove(de.group),vx(de),de=null),Sn&&(fi.remove(Sn),Sn=null),ce=null,Ut.cancelInlineQuestion(),$s=!1,nt.hideQuestionRibbon(),nt.showStamp(null),nt.hideRoundIntro(),tt.setDucked(!1)}function Fl(i,e,t,n,s,r,a=null,o=null){if(ce)return;const l=performance.now(),d=s==="hex"||s==="wedges"||s==="match"?Math.min(Dx,n):Math.max(8,Math.min(16,n));ce={token:i,prompt:e,choices:t,deadlineMs:l+d*1e3,pausedRemMs:null,timeLimitSec:d,announcedAtMs:l,kind:s,rowId:r,resolved:!1,forcedOutcome:a,localCorrectIdx:o,submittedLaneIdx:null},Qi.hideTutorial(),tt.setDucked(!0),tt.playQuestionChime(),nt.showQuestionRibbon(e,t,Bx[s]),de&&fu(de,r,e,t,null)}function Bl(i,e,t=null){if(!ce){if(Ya={kind:i,rowId:e},t){const n=gu();Fl(`forced_${Date.now()}`,n.prompt,n.choices,9,i,e,t,n.correctIdx);return}if(!Ut.isStandalone){Ut.requestInlineQuestion({maxChoices:4,context:`${Dn}:${e}`});return}window.setTimeout(()=>{if(ce||!de)return;const n=gu();Fl(`local_${Date.now()}`,n.prompt,n.choices,10,i,e,null,n.correctIdx)},20)}}function ts(i,e){if(!ce||ce.resolved||!de)return;const t=ce;t.resolved=!0,t.submittedLaneIdx=i,nt.hideQuestionRibbon();const n=Math.round(performance.now()-t.announcedAtMs);if(t.forcedOutcome){ns(t.forcedOutcome,i,e??t.kind,t.rowId,t.localCorrectIdx),ce=null;return}if(!Ut.isStandalone){Ut.submitInlineAnswer(t.token,i,n),window.setTimeout(()=>{ce===t&&(ce=null)},4e3);return}const s=t.localCorrectIdx!==null?i===t.localCorrectIdx:i===0;ns(s?"correct":"wrong",i,e??t.kind,t.rowId,t.localCorrectIdx),ce=null}function ns(i,e,t,n,s=null){if(!ue||!de)return;const r=performance.now(),a=ue.phys,o=t??ce?.kind??"doors",l=n??ce?.rowId??"global";tt.setDucked(!1),s!==null&&ce&&fu(de,l,ce.prompt,ce.choices,s);const c=i==="correct"&&e!==null?e:s!==null?s:e!==null?(e+1)%4:0;if(de.roundId==="perfect-match")for(const d of de.matchTiles)d.colorZone!==c&&d.state==="solid"&&(d.state="shaking",d.timer=.45);else if(de.roundId==="jump-showdown"){const d=de.pieWedges.filter(u=>u.state==="solid");let h=Math.min(2,Math.max(0,d.length-2));for(const u of d){if(h<=0)break;u.colorZone!==c&&(u.state="shaking",u.timer=.75,h--)}}else if(de.roundId==="hexa-drop")for(const d of de.hexTiles)d.state==="solid"&&d.colorZone!==c&&Math.abs(d.y-a.y)<4&&(d.state="shaking",d.timer=.55);if(i==="correct"){if(a.boostTimer=3.4,a.slowTimer=0,a.stumbleTimer=0,tt.playCorrect(),tn.emit("confetti",a.x,a.y+1.5,a.z,[10741301,58879,16638023],20,8.5,.65),o==="shield-gates"||de.roundId==="fruit-chute")a.shieldTimer=5.5,a.vz=Math.min(a.vz,-16.5),nt.flashToast("RIGHT! 5s INVINCIBLE ROCKET SHIELD!","#fde047");else if(o==="pads"||de.roundId==="slime-ascent")a.vy=23.5,a.vz=-18.5,a.grounded=!1,nt.flashToast("RIGHT! MEGA SKY-SHORTCUT LAUNCH!","#a3e635");else if(o==="bridges"||de.roundId==="tilt-tumble")a.vz=Math.min(a.vz,-17.5),nt.flashToast("RIGHT BRIDGE! TURBO LAUNCH!","#a3e635");else if(de.roundId==="hexa-drop"){let d=0;const h=new Be,u=new P,f=new Yt,m=new P(1,1,1),_=new Me;for(const g of de.hexTiles)g.state==="gone"&&Math.abs(g.y-a.y)<3.5&&Math.hypot(g.x-a.x,g.z-a.z)<9.5&&(g.state="solid",g.timer=0,de.hexInstanced&&g.hexInstanceIndex!==void 0&&(u.set(g.x,g.y,g.z),h.compose(u,f,m),de.hexInstanced.setMatrixAt(g.hexInstanceIndex,h),_.setHex(Ci[g.colorZone]),de.hexInstanced.setColorAt(g.hexInstanceIndex,_)),d++);d>0&&de.hexInstanced&&(de.hexInstanced.instanceMatrix.needsUpdate=!0,de.hexInstanced.instanceColor&&(de.hexInstanced.instanceColor.needsUpdate=!0)),nt.flashToast(d>0?`SAFE! +${d} HEX TILES REBUILT!`:"SAFE ZONE! SUPER JUMP BOOST!","#a3e635")}else de.roundId==="perfect-match"||de.roundId==="jump-showdown"?(a.shieldTimer=3.5,nt.flashToast("SAFE! WRONG TILES DROPPING!","#a3e635")):(a.vz=Math.min(a.vz,-17),nt.flashToast("SMASHED! TURBO DOOR BOOST!","#a3e635"));Il={outcome:"correct",atMs:r,detail:"boost-applied"}}else{Eu=r;const d=Nt.wrongPenaltyDurationByDiff[es];if(a.slowTimer=Math.min(6.5,Math.max(a.slowTimer,d)),a.boostTimer=0,a.shieldTimer=0,a.stumbleTimer=Math.max(a.stumbleTimer,.55),a.vx*=.45,a.vz*=.45,tt.playWrong(),Kt.shake(.75),tn.emit("impact",a.x,a.y+1.2,a.z,[16722565,16347926],16,6.5,.55),o==="bridges"&&e!==null){const h=de.platforms.find(u=>u.bridgeRowId===l&&u.isBridgeLane===e);h&&(h.broken=!0,h.mesh&&(h.mesh.visible=!1)),nt.flashToast("WRONG BRIDGE! SPLASH INTO THE CLOUDS!","#ff2a85")}else o==="pads"?nt.flashToast("OOPS! SLIME SPLAT — SHAKE IT OFF!","#ff2a85"):nt.flashToast(i==="timeout"?"TIME UP — SHAKE OFF THE SLIME!":"BOING! OOPS — SHAKE OFF THE SLIME!","#ff2a85");Il={outcome:i,atMs:r,detail:`slime-stall-${d}s`}}}async function Nr(i,e=1){zx(),Dn=i,wl=e;const t=Wn.find(d=>d.id===i)??Wn[0];bn=0,Rr=t.durationSec,Al=4,$n=0;const n=i==="crown-summit"||i==="fruit-chute",s=i==="slime-ascent"||i==="hexa-drop"||i==="perfect-match";Cx(n?"sunset":s?"neon":"sunny"),Ba.fog=new ea(n?16701354:s?12891645:8246268,165,440),Ji.color.setHex(n?16772565:16776171),Ji.intensity=2.1,de=xx(i,Oa,Ua[es].hazardSpeed),fi.add(de.group);const r=de.spawnPos;ue=Ul({id:"player",name:Zn,isBot:!1,costumeId:za,hatId:Ha,x:r.x,y:r.y,z:r.z}),It.push(ue);const a=Math.max(0,Rx-1);for(let d=0;d<a;d++){let h,u,f;if(i==="hexa-drop"){const _=d/Math.max(1,a)*Math.PI*2,g=3.2+d%3*2.6;h=Math.cos(_)*g,u=r.y,f=Math.sin(_)*g}else if(i==="jump-showdown"){const _=d/Math.max(1,a)*Math.PI*2,g=7.4+d%3*1.6;h=Math.cos(_)*g,u=r.y,f=Math.sin(_)*g}else if(i==="perfect-match"){const _=d%4-1.5,g=Math.floor(d/4)-1.5;h=_*4.8+(d%2?.6:-.6),u=r.y,f=lt.clamp(g*4.2,-6.5,6.5)}else{const _=d%6,g=Math.floor(d/6);h=-7.5+_*3,u=r.y,f=r.z-2.6-g*2.3}const m=Ul({id:`bot_${d+1}`,name:xu[d%xu.length],isBot:!0,costumeId:Xn[(d+1)%Xn.length].id,hatId:hi[(d+1)%hi.length].id,x:h,y:u,z:f});It.push(m)}const o=i==="hexa-drop"||i==="jump-showdown"||i==="perfect-match",l=i==="perfect-match"?11.2:o?10.2:6.2,c=i==="perfect-match"?15.5:o?13.5:11;Kn.set(r.x,r.y+l,r.z+c),Ht.position.copy(Kn),Ht.lookAt(r.x,r.y+1.8,r.z-8),Dl(),_u||xl?(Zt="PLAYING",nt.hideRoundIntro(),nt.showStamp(null)):(Zt="INTRO",Su=performance.now()+1800,nt.showRoundIntro(i,e))}function Iu(i){if(Zt==="PODIUM")return;Zt="PODIUM",Li={sum:Li.sum+Rl(),rounds:Li.rounds+1},Tl=performance.now()+Lx*1e3,nt.hideQuestionRibbon(),nt.showStamp(`CROWN WINNER: ${i.toUpperCase()}!`,"#fde047","bottom"),tt.playQualified(),Sn&&fi.remove(Sn),Sn=new kt;const e=new P(0,60,0);Sn.position.copy(e);const t=Oa.get("podiumStage");t&&Sn.add(t.clone(!0));const n=Oa.get("goldenCrown");if(n){const a=n.clone(!0);a.position.set(0,5.2,0),a.scale.setScalar(.82),Sn.add(a)}fi.add(Sn);const s=[...It].sort((a,o)=>(o.phys.crownGrabbed?1:0)-(a.phys.crownGrabbed?1:0)||a.phys.z-o.phys.z).slice(0,3),r=[[0,2.45,0],[-3.2,1.75,0],[3.2,1.35,0]];s.forEach((a,o)=>{const[l,c,d]=r[o];a.rig.root.visible=!0,a.rig.root.position.set(e.x+l,e.y+c,e.z+d),a.rig.root.rotation.set(0,0,0)}),Ht.position.set(e.x,e.y+4.3,e.z+10.2),Ht.lookAt(e.x,e.y+2.5,e.z),tn.emit("confetti",e.x,e.y+5.5,e.z,[16722565,58879,16638023,10741301],45,11,1.4)}function Hx(i){const e=Math.hypot(i.vx,i.vz);return i.stumbleTimer>0?"stumble":i.pushTimer>0?"push":i.diveTimer>0?"dive":i.grounded?i.qualified?"dance":e>8.5?"sprint":e>1?"run":"idle":i.vy>1.2?"jump":"fall"}function Gx(){const i=jn.clientWidth||1280,e=jn.clientHeight||720;$a.length=0;for(let t=0;t<It.length;t++){const n=It[t];if(!n.nameplateEl)continue;if(!n.rig.root.visible||n.phys.eliminated||Zt==="PODIUM"||$s){n.nameplateEl.style.display="none";continue}const s=n.rig.root.position.distanceTo(Ht.position),r=n.isRemotePeer?75:32;if(s>r||s<2.2){n.nameplateEl.style.display="none";continue}if(mi.copy(n.rig.root.position),mi.y+=2.15,mi.project(Ht),mi.z>1||Math.abs(mi.x)>.9||mi.y<-.78||mi.y>.85){n.nameplateEl.style.display="none";continue}const a=lt.clamp((mi.x*.5+.5)*i,64,i-64);let o=lt.clamp((-mi.y*.5+.5)*e,44,e-56);for(const l of $a)Math.abs(a-l.x)<92&&Math.abs(o-l.y)<22&&(o=l.y-23);if($a.length>=6&&!n.isRemotePeer){n.nameplateEl.style.display="none";continue}$a.push({x:a,y:o}),n.nameplateEl.style.display="block",n.nameplateEl.style.left=`${a.toFixed(0)}px`,n.nameplateEl.style.top=`${o.toFixed(0)}px`}}window.__playedu={bootComplete:()=>Mu,sceneStats:()=>Kt.getSceneStats(),get lastEffect(){return Il},state:()=>{const i=ue?.phys,e=It.filter(n=>n.rig.root.visible&&n.phys.qualified).length,t=It.filter(n=>n.rig.root.visible&&!n.phys.eliminated).length;return{roundId:Dn,gameState:Zt,roundElapsed:Number(bn.toFixed(2)),playerX:i?Number(i.x.toFixed(2)):0,playerY:i?Number(i.y.toFixed(2)):0,playerZ:i?Number(i.z.toFixed(2)):0,speed:i?Number(Math.hypot(i.vx,i.vz).toFixed(2)):0,grounded:!!i?.grounded,qualified:!!i?.qualified,eliminated:!!i?.eliminated,crownGrabbed:!!i?.crownGrabbed,penaltyActive:!!(i&&i.slowTimer>0),boostActive:!!(i&&i.boostTimer>0),shieldActive:!!(i&&i.shieldTimer>0),questionActive:!!(ce&&!ce.resolved),livePeerCount:Yn.size,totalRunners:It.filter(n=>n.rig.root.visible).length,qualifiedCount:e,aliveCount:t,totalPushesLanded:Pl,livePushesLanded:Ru,livePushesTaken:Cu,paused:Ar,performance:Math.round(wu()),peers:[...Yn.values()].map(n=>({id:n.id,x:n.phys.x,y:n.phys.y,z:n.phys.z})),myPlayerId:Pr}},facePlayerForTest:i=>{ue.phys.yaw=i},question:()=>ce&&!ce.resolved?{prompt:ce.prompt,choices:ce.choices.map(i=>i.label)}:null,answerForTest:i=>ts(i),expireQuestionForTest:()=>{ce&&(ce.deadlineMs=performance.now())},loadRound:i=>Nr(i,1),triggerQuestionNow:i=>{if(i)ns(i,0);else if(de){const e=de.roundId==="hexa-drop"?"hex":de.roundId==="jump-showdown"?"wedges":de.roundId==="perfect-match"?"match":de.roundId==="tilt-tumble"?"bridges":de.roundId==="slime-ascent"?"pads":de.roundId==="fruit-chute"?"shield-gates":"doors",t=de.questionZones[0]?.rowId??"global";Bl(e,t,null)}},triggerPushForTest:()=>{pi=!0},triggerPodiumForTest:()=>{Iu(Zn)},showCloseUpForTest:()=>{ue&&($s=!0,ue.phys.x=0,ue.phys.y=0,ue.phys.z=2,ue.phys.yaw=0,ue.rig.root.position.set(0,0,2),ue.rig.root.rotation.set(0,0,0),Ht.position.set(1.1,1.65,5.2),Ht.lookAt(0,.95,2))},teleportPlayerForTest:(i,e,t)=>{ue&&($s=!1,ue.phys.x=i,ue.phys.y=e,ue.phys.z=t,ue.phys.vx=ue.phys.vy=ue.phys.vz=0,ue.rig.root.position.set(i,e,t),Ht.position.set(i,e+6.2,t+11),Ht.lookAt(i,e+1.8,t-8))}};async function Vx(){Qi.setLoadProgress(22,"Inflating the obstacles");const[i,e,...t]=await Promise.all([_x(Ml),Ml.loadGLB("../../assets/vendor/playedu-party/party-mascot.glb"),...hi.map(s=>Ml.loadGLB(`../../assets/vendor/playedu-party/${s.id}.glb`).catch(()=>null))]);if(Oa=i,bl=e.scene,hi.forEach((s,r)=>{const a=t[r];if(a){const o=Sr(a.scene,`../../assets/vendor/playedu-party/${s.id}.glb`);ka.set(s.id,o??a.scene)}}),Qi.setLoadProgress(78,"Opening the arena"),await Nr(yl,1),Kt.renderFrame(),Qi.setLoadProgress(100,"Ready!"),Mu=!0,!_u&&!xl&&(Qi.showTutorial("WASD to move · Space to jump · Shift to dive · E to push","Drag on the left to move · Buttons on the right to jump, dive and push"),window.setTimeout(()=>Qi.hideTutorial(),6e3)),Pi.get("question")==="now"){const s=Pi.get("force");s==="correct"||s==="wrong"||s==="timeout"?window.setTimeout(()=>ns(s,0),260):window.setTimeout(()=>window.__playedu.triggerQuestionNow(),260)}new T_(1/60,s=>{if(!de||!ue||Ar)return;const r=performance.now();if(Zt==="INTRO"){for(let u=0;u<It.length;u++){const f=It[u];f.rig.updateAnim(s,u%3===0?"dance":"idle",0,!0,f.phys.y)}r>=Su&&(nt.hideRoundIntro(),Zt="COUNTDOWN",Ga=r+2250,Va="3",nt.showStamp("3","#fde047"),tt.playCountdown(!1));return}if(Zt==="COUNTDOWN"){for(let f=0;f<It.length;f++){const m=It[f];m.rig.updateAnim(s,"idle",0,!0,m.phys.y)}const u=Ga-r;if(u<=0)Zt="PLAYING",Va="GO!",nt.showStamp("GO!","#a3e635"),tt.playCountdown(!0),Wa=r+750,Lr=Dr=pi=!1;else{const f=u>1500?"3":u>750?"2":"1";f!==Va&&(Va=f,nt.showStamp(f,f==="1"?"#ff2a85":"#fde047"),tt.playCountdown(!1))}return}if(Wa>0&&r>=Wa&&(Wa=0,nt.showStamp(null)),Zt==="PODIUM"){if(r>=Tl){Tl=1/0,Nr(Fa[0],1);return}if(Sn){const u=Sn.children[1];u&&(u.rotation.y+=s*1.8,u.position.y=5.2+Math.sin(r*.003)*.32)}for(const u of It)u.rig.root.position.y>50&&u.rig.updateAnim(s,"dance",0,!0,u.rig.root.position.y);tn.update(s);return}if(Zt==="ROUND_END"){tn.update(s);return}if($s){ue.rig.updateAnim(s,"dance",0,!0,0);return}if(bn+=s,Rr=Math.max(0,Rr-s),Ir>0&&(Ir=Math.max(0,Ir-s)),Rr<=0){Xa()&&tt.playQualified(),Cl(Xa()?"SURVIVED!":"TIME'S UP!",Xa()?"#a3e635":"#fde047",!0);return}wx(de,It,s,bn);for(let u=0;u<de.stars.length;u++){const f=de.stars[u];if(f.collected)continue;f.mesh.rotation.y+=s*2.6,f.mesh.position.y=f.y+Math.sin(bn*3.5+u)*.28,(ue.phys.x-f.x)*(ue.phys.x-f.x)+(ue.phys.z-f.z)*(ue.phys.z-f.z)<2.1*2.1&&Math.abs(ue.phys.y+.8-f.y)<2.2&&(f.collected=!0,f.mesh.visible=!1,qa++,ue.phys.boostTimer=Math.max(ue.phys.boostTimer,.75),tt.playStarPickup(),tn.emit("confetti",f.x,f.y,f.z,[16638023,16722565,58879],14,7.5,.55),nt.flashToast(`STAR COLLECTED! (${qa})`,"#fde047"))}const a=Ua[es],o=ce&&!ce.resolved?ce.localCorrectIdx:null,l=[];let c=-1;for(let u=0;u<It.length;u++){const f=It[u];if(!f.rig.root.visible)continue;if(f.isRemotePeer){f.phys.pushGraceTimer=Math.max(0,f.phys.pushGraceTimer-s),f.phys.stumbleTimer=Math.max(0,f.phys.stumbleTimer-s);const g=Math.min(1,s*12);f.remoteX!==void 0&&(f.phys.x=lt.lerp(f.phys.x,f.remoteX,g)),f.remoteY!==void 0&&(f.phys.y=lt.lerp(f.phys.y,f.remoteY,g)),f.remoteZ!==void 0&&(f.phys.z=lt.lerp(f.phys.z,f.remoteZ,g));let p=(f.remoteYaw??Math.PI)-f.phys.yaw;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;f.phys.yaw+=p*g,f.rig.root.position.set(f.phys.x,f.phys.y,f.phys.z),f.rig.root.rotation.y=f.phys.yaw,f.rig.updateAnim(s,f.remoteAnim??"run",8,!0,f.phys.y),l.push({id:f.id,phys:f.phys,pushPressed:!1});continue}let m;if(f.isBot){let g=null;Math.hypot(ue.phys.x-f.phys.x,ue.phys.z-f.phys.z)<2.2&&(g=ue.phys),m=pu(f.phys,u,de,bn,o,g)}else if(xl)m=pu(f.phys,0,de,bn,o,null),pi&&(m.pushPressed=!0,pi=!1);else{const g=(wr.state.right?1:0)-(wr.state.left?1:0),p=(wr.state.down?1:0)-(wr.state.up?1:0),x=Math.cos($n),y=Math.sin($n);m={moveX:g*x+p*y,moveZ:-g*y+p*x,jumpPressed:Lr,divePressed:Dr,pushPressed:pi},Lr=Dr=pi=!1}l.push({id:f.id,phys:f.phys,pushPressed:m.pushPressed});const _=Sx(f.phys,m,de,f.isBot?a.moveSpeed*(.86+u%5*.04):a.moveSpeed,s,bn,o,!f.isBot);if(!f.isBot){if(c=_.standingLaneOrZone,_.jumped&&tt.playJump(),_.dived&&(tt.playDive(),tn.emit("dust",f.phys.x,f.phys.y+.3,f.phys.z,[58879,16317180],7,4.5,.35)),_.bounced&&(tt.playBounce(),Kt.shake(.35),tn.emit("spark",f.phys.x,f.phys.y+.4,f.phys.z,[16722565,16638023],10,6,.4)),_.shieldSmashed&&(tt.playDoorBreak(),Kt.shake(.28),tn.emit("confetti",f.phys.x,f.phys.y+1.2,f.phys.z,[16638023,58879],12,8,.45)),_.bonked&&(tt.playBonk(),Kt.shake(.65),tn.emit("impact",f.phys.x,f.phys.y+.9,f.phys.z,[16638023,16722565],10,6,.45)),_.respawned&&(tt.playWrong(),nt.flashToast("SLIMED! BACK TO CHECKPOINT","#f472b6")),_.droppedHexId&&(tt.playHexCrack(),Ut.isStandalone||Ut.client.presence.event("hexDrop",{tileId:_.droppedHexId})),_.brokenDoorLane&&(tt.playDoorBreak(),tn.emit("confetti",f.phys.x,f.phys.y+1.5,f.phys.z,[Ci[_.brokenDoorLane.laneIdx],16638023],18,9,.6),Ut.isStandalone||Ut.client.presence.event("doorBreak",{rowId:_.brokenDoorLane.rowId,laneIdx:_.brokenDoorLane.laneIdx}),ce&&!ce.resolved&&ce.kind==="doors"&&ts(_.brokenDoorLane.laneIdx,"doors")),_.hitSolidDoor&&ce&&!ce.resolved&&ce.kind==="doors"&&ts(_.hitSolidDoor.laneIdx,"doors"),_.hitShieldGate&&ce&&!ce.resolved&&ce.kind==="shield-gates"&&ts(_.hitShieldGate.laneIdx,"shield-gates"),_.hitAnswerPad&&ce&&!ce.resolved&&ce.kind==="pads"&&ts(_.hitAnswerPad.laneIdx,"pads"),_.committedBridge&&ce&&!ce.resolved&&ce.kind==="bridges"&&ts(_.committedBridge.laneIdx,"bridges"),_.crownGrabbedNow){Iu(Zn);return}_.qualifiedNow?(tt.playQualified(),tn.emit("confetti",f.phys.x,f.phys.y+2,f.phys.z,[10741301,58879,16638023],28,9,.85),Cl("QUALIFIED!","#a3e635",!0)):_.eliminatedNow&&(tt.playWrong(),Cl("KNOCKED OUT!","#ff2a85",!1))}if(f.rig.root.position.set(f.phys.x,f.phys.y,f.phys.z),f.rig.root.rotation.y=f.phys.yaw,!f.isBot||!Ki||(ja+u)%2===0){const g=!f.isBot&&Ir>0?"dance":Hx(f.phys);f.rig.updateAnim(f.isBot&&Ki?s*2:s,g,Math.hypot(f.phys.vx,f.phys.vz),f.phys.grounded,_.floorY)}}const d=Ex(l);for(const u of d)if(u.pusherId==="player"){Pl++,tt.playPush(!0),Kt.shake(.32);const f=It.find(m=>m.id===u.victimId);f&&(tn.emit("spark",f.phys.x,f.phys.y+1,f.phys.z,[16722565,16638023],12,6.5,.4),nt.flashToast(`SHOVED ${f.name.toUpperCase()}!`,"#fde047"),f.isRemotePeer&&!Ut.isStandalone&&(Ru++,Ut.client.presence.event("push",{victimId:f.id,fromName:Zn,dx:f.phys.x-ue.phys.x,dz:f.phys.z-ue.phys.z})))}else if(u.victimId==="player"){tt.playPush(!0),Kt.shake(.55);const f=It.find(m=>m.id===u.pusherId);nt.flashToast(`SHOVED BY ${(f?.name??"RIVAL").toUpperCase()}!`,"#ff2a85")}for(const u of de.questionZones)!u.triggered&&ue.phys.z<=u.zMax&&ue.phys.z>=u.zMin&&(u.triggered=!0,Bl(u.kind,u.rowId));if((de.roundId==="hexa-drop"||de.roundId==="jump-showdown"||de.roundId==="perfect-match")&&bn>=Al&&!ce){Al=bn+Nx;const u=de.roundId==="hexa-drop"?"hex":de.roundId==="jump-showdown"?"wedges":"match";Bl(u,"global")}if(ce&&!ce.resolved&&ce.deadlineMs-r<=0)if(ce.kind==="hex"||ce.kind==="wedges"||ce.kind==="match"){const m=Xs(de,ue.phys.x,ue.phys.y+.5,ue.phys.z),_=m.bridgeLane>=0?m.bridgeLane:c>=0?c:(ue.phys.x>=0?1:0)+(ue.phys.z>=0?2:0);ts(_,ce.kind)}else ce.resolved=!0,nt.hideQuestionRibbon(),Ut.submitTimeout(ce.token,Math.round(r-ce.announcedAtMs)),ns("timeout",null,ce.kind,ce.rowId,ce.localCorrectIdx),ce=null;if(!Ut.isStandalone&&r-bu>=333){bu=r;const u=ue.phys;Ut.client.presence.update({x:Number(u.x.toFixed(2)),y:Number(u.y.toFixed(2)),z:Number(u.z.toFixed(2)),yaw:Number(u.yaw.toFixed(2)),anim:ue.rig.currentAnim,col:za,hat:Ha,q:u.qualified})}r-Tu>=9500&&(Tu=r,Ut.client.reportPerformance({value:Math.round(wu()),difficulty:es})),tn.update(s)},s=>{if(ja++,de&&ue){const r=ue.phys;if(Zt!=="PODIUM"&&!$s){const a=de.roundId==="hexa-drop"||de.roundId==="jump-showdown"||de.roundId==="perfect-match",o=de.roundId==="perfect-match"?16.5:a?14.5:10.6,l=de.roundId==="perfect-match"?11.4:a?9.8:5.8,c=r.x+Math.sin($n)*o,d=r.y+l,h=r.z+Math.cos($n)*o,u=1-Math.exp(-7.5*s);if(Kn.x=lt.lerp(Kn.x,c,u),Kn.y=lt.lerp(Kn.y,d,u),Kn.z=lt.lerp(Kn.z,h,u),Ht.position.copy(Kn),!a)for(const _ of de.worldSigns)_.laneIdx<0||(_.mesh.getWorldPosition(El),_.mesh.visible=El.z<r.z+.4||El.z>Kn.z+1);const f=de.roundId==="perfect-match"?-4.5:a?-1.5:-5.5;Au.set(r.x,r.y+1.8,r.z+f),Ht.lookAt(Au),ax(Ht,Kt);const m=r.boostTimer>0||r.shieldTimer>0?64:58;Math.abs(Ht.fov-m)>.1&&(Ht.fov=lt.lerp(Ht.fov,m,Math.min(1,s*6)),Ht.updateProjectionMatrix()),!Za&&Math.abs($n)>.01&&($n=lt.lerp($n,0,s*1.4)),Ji.target.position.set(r.x,r.y,r.z),Ji.position.set(r.x+28,r.y+52,r.z+24),Ji.target.updateMatrixWorld()}if(ja%2===0&&Gx(),!Ki||ja%4===0){const a=Wn.find(d=>d.id===Dn)??Wn[0],o=It.filter(d=>d.rig.root.visible),l=ce&&!ce.resolved?Math.max(0,ce.pausedRemMs!==null?ce.pausedRemMs:ce.deadlineMs-performance.now()):null;let c=-1;if(ce&&!ce.resolved){const d=Xs(de,r.x,r.y+.5,r.z);d.bridgeLane>=0?c=d.bridgeLane:de.roundId==="hexa-drop"?c=(r.x>=0?1:0)+(r.z>=0?2:0):c=lt.clamp(Math.floor((r.x+10.4)/5.2),0,3)}nt.update({roundId:Dn,roundNumber:wl,totalRounds:3,qualifiedCount:o.filter(d=>d.phys.qualified).length,qualifyTarget:a.qualifyTarget,aliveCount:o.filter(d=>!d.phys.eliminated).length,totalRunners:o.length,remainingSec:Rr,livePeerCount:Yn.size,diveCooldownFrac:r.diveCooldown/Nt.diveCooldownSec,pushCooldownFrac:r.pushCooldown/Nt.pushCooldownSec,penaltySec:r.slowTimer,starsCollected:qa,litLaneIdx:c,questionRemainingSec:l!==null?l/1e3:null,questionTotalSec:ce?.timeLimitSec??10})}}Kt.renderFrame()},Ix).start()}Vx()})();
