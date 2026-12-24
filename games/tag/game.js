var Mv=Object.defineProperty;var bv=(ss,vi,Ks)=>vi in ss?Mv(ss,vi,{enumerable:!0,configurable:!0,writable:!0,value:Ks}):ss[vi]=Ks;var be=(ss,vi,Ks)=>bv(ss,typeof vi!="symbol"?vi+"":vi,Ks);(function(){"use strict";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zl="attached",Hu="detached",Lt="srgb",an="srgb-linear",Dr="linear",vt="srgb",Gl="300 es";class Ni{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vl=1234567;const Qs=Math.PI/180,rs=180/Math.PI;function In(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Ze(s,e,t){return Math.max(e,Math.min(t,s))}function Ka(s,e){return(s%e+e)%e}function Wu(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Xu(s,e,t){return s!==e?(t-s)/(e-s):0}function Js(s,e,t){return(1-t)*s+t*e}function qu(s,e,t,n){return Js(s,e,1-Math.exp(-t*n))}function ju(s,e=1){return e-Math.abs(Ka(s,e*2)-e)}function $u(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Yu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Zu(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ku(s,e){return s+Math.random()*(e-s)}function Qu(s){return s*(.5-Math.random())}function Ju(s){s!==void 0&&(Vl=s);let e=Vl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ed(s){return s*Qs}function td(s){return s*rs}function nd(s){return(s&s-1)===0&&s!==0}function id(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function sd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function rd(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ln(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const as={DEG2RAD:Qs,RAD2DEG:rs,generateUUID:In,clamp:Ze,euclideanModulo:Ka,mapLinear:Wu,inverseLerp:Xu,lerp:Js,damp:qu,pingpong:ju,smoothstep:$u,smootherstep:Yu,randInt:Zu,randFloat:Ku,randFloatSpread:Qu,seededRandom:Ju,degToRad:ed,radToDeg:td,isPowerOfTwo:nd,ceilPowerOfTwo:id,floorPowerOfTwo:sd,setQuaternionFromProperEuler:rd,normalize:yt,denormalize:Ln};class Ne{constructor(e=0,t=0){Ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,n,i,r,a,o,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=i[0],g=i[3],m=i[6],b=i[1],T=i[4],y=i[7],R=i[2],E=i[5],A=i[8];return r[0]=a*_+o*b+l*R,r[3]=a*g+o*T+l*E,r[6]=a*m+o*y+l*A,r[1]=c*_+h*b+u*R,r[4]=c*g+h*T+u*E,r[7]=c*m+h*y+u*A,r[2]=d*_+f*b+p*R,r[5]=d*g+f*T+p*E,r[8]=d*m+f*y+p*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(o*n-i*a)*_,e[3]=d*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Qa.makeScale(e,t)),this}rotate(e){return this.premultiply(Qa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qa=new We;function Hl(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ad(){const s=er("canvas");return s.style.display="block",s}const Wl={};function os(s){s in Wl||(Wl[s]=!0,console.warn(s))}function od(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ld(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function cd(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Xl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){const s={enabled:!0,workingColorSpace:an,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Dr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[an]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Xl,fromXYZ:ql,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),s}const tt=hd();function si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let cs;class ud{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{cs===void 0&&(cs=er("canvas")),cs.width=e.width,cs.height=e.height;const n=cs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=er("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dd=0;class jl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=In(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ja(i[a].image)):r.push(Ja(i[a]))}else r=Ja(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ja(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ud.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fd=0;class Gt extends Ni{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=1001,i=1001,r=1006,a=1008,o=1023,l=1009,c=Gt.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=In(),this.name="",this.source=new jl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null,Gt.DEFAULT_MAPPING=300,Gt.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,n=0,i=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,y=(f+1)/2,R=(m+1)/2,E=(h+d)/4,A=(u+_)/4,U=(p+g)/4;return T>y&&T>R?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=E/n,r=A/n):y>R?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=E/i,r=U/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=A/r,i=U/r),this.set(n,i,r,t),this}let b=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pd extends Ni{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Gt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new jl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends pd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class $l extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class md extends Gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class on{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==p){let g=1-o;const m=l*d+c*f+h*p+u*_,b=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){const R=Math.sqrt(T),E=Math.atan2(R,m*b);g=Math.sin(g*E)/R,o=Math.sin(o*E)/R}const y=o*b;if(l=l*g+d*y,c=c*g+f*y,h=h*g+p*y,u=u*g+_*y,g===1-o){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eo.copy(this).projectOnVector(e),this.sub(eo)}reflect(e){return this.sub(eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new P,Yl=new on;class Xn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),Ur.subVectors(this.max,tr),hs.subVectors(e.a,tr),us.subVectors(e.b,tr),ds.subVectors(e.c,tr),yi.subVectors(us,hs),Mi.subVectors(ds,us),Ui.subVectors(hs,ds);let t=[0,-yi.z,yi.y,0,-Mi.z,Mi.y,0,-Ui.z,Ui.y,yi.z,0,-yi.x,Mi.z,0,-Mi.x,Ui.z,0,-Ui.x,-yi.y,yi.x,0,-Mi.y,Mi.x,0,-Ui.y,Ui.x,0];return!to(t,hs,us,ds,Ur)||(t=[1,0,0,0,1,0,0,0,1],!to(t,hs,us,ds,Ur))?!1:(Fr.crossVectors(yi,Mi),t=[Fr.x,Fr.y,Fr.z],to(t,hs,us,ds,Ur))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ri=[new P,new P,new P,new P,new P,new P,new P,new P],Nn=new P,Nr=new Xn,hs=new P,us=new P,ds=new P,yi=new P,Mi=new P,Ui=new P,tr=new P,Ur=new P,Fr=new P,Fi=new P;function to(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Fi.fromArray(s,r);const o=i.x*Math.abs(Fi.x)+i.y*Math.abs(Fi.y)+i.z*Math.abs(Fi.z),l=e.dot(Fi),c=t.dot(Fi),h=n.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const gd=new Xn,nr=new P,no=new P;class qn{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):gd.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);const t=nr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(nr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(no.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(no)),this.expandByPoint(nr.copy(e.center).sub(no))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new P,io=new P,kr=new P,bi=new P,so=new P,Br=new P,ro=new P;class Or{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){io.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),bi.copy(this.origin).sub(io);const r=e.distanceTo(t)*.5,a=-this.direction.dot(kr),o=bi.dot(this.direction),l=-bi.dot(kr),c=bi.lengthSq(),h=Math.abs(1-a*a);let u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(io).addScaledVector(kr,d),f}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,i,r){so.subVectors(t,e),Br.subVectors(n,e),ro.crossVectors(so,Br);let a=this.direction.dot(ro),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,e);const l=o*this.direction.dot(Br.crossVectors(bi,Br));if(l<0)return null;const c=o*this.direction.dot(so.cross(bi));if(c<0||l+c>a)return null;const h=-o*bi.dot(ro);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,p,_,g){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,_,g)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,_,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/fs.setFromMatrixColumn(e,0).length(),r=1/fs.setFromMatrixColumn(e,1).length(),a=1/fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_d,e,xd)}lookAt(e,t,n){const i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Si.crossVectors(n,_n),Si.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Si.crossVectors(n,_n)),Si.normalize(),zr.crossVectors(_n,Si),i[0]=Si.x,i[4]=zr.x,i[8]=_n.x,i[1]=Si.y,i[5]=zr.y,i[9]=_n.y,i[2]=Si.z,i[6]=zr.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],b=n[3],T=n[7],y=n[11],R=n[15],E=i[0],A=i[4],U=i[8],S=i[12],M=i[1],I=i[5],q=i[9],V=i[13],F=i[2],W=i[6],G=i[10],$=i[14],k=i[3],ne=i[7],de=i[11],le=i[15];return r[0]=a*E+o*M+l*F+c*k,r[4]=a*A+o*I+l*W+c*ne,r[8]=a*U+o*q+l*G+c*de,r[12]=a*S+o*V+l*$+c*le,r[1]=h*E+u*M+d*F+f*k,r[5]=h*A+u*I+d*W+f*ne,r[9]=h*U+u*q+d*G+f*de,r[13]=h*S+u*V+d*$+f*le,r[2]=p*E+_*M+g*F+m*k,r[6]=p*A+_*I+g*W+m*ne,r[10]=p*U+_*q+g*G+m*de,r[14]=p*S+_*V+g*$+m*le,r[3]=b*E+T*M+y*F+R*k,r[7]=b*A+T*I+y*W+R*ne,r[11]=b*U+T*q+y*G+R*de,r[15]=b*S+T*V+y*$+R*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15];return p*(+r*l*u-i*c*u-r*o*d+n*c*d+i*o*f-n*l*f)+_*(+t*l*f-t*c*d+r*a*d-i*a*f+i*c*h-r*l*h)+g*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+m*(-i*o*h-t*l*u+t*o*d+i*a*u-n*a*d+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],b=u*g*c-_*d*c+_*l*f-o*g*f-u*l*m+o*d*m,T=p*d*c-h*g*c-p*l*f+a*g*f+h*l*m-a*d*m,y=h*_*c-p*u*c+p*o*f-a*_*f-h*o*m+a*u*m,R=p*u*l-h*_*l-p*o*d+a*_*d+h*o*g-a*u*g,E=t*b+n*T+i*y+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=b*A,e[1]=(_*d*r-u*g*r-_*i*f+n*g*f+u*i*m-n*d*m)*A,e[2]=(o*g*r-_*l*r+_*i*c-n*g*c-o*i*m+n*l*m)*A,e[3]=(u*l*r-o*d*r-u*i*c+n*d*c+o*i*f-n*l*f)*A,e[4]=T*A,e[5]=(h*g*r-p*d*r+p*i*f-t*g*f-h*i*m+t*d*m)*A,e[6]=(p*l*r-a*g*r-p*i*c+t*g*c+a*i*m-t*l*m)*A,e[7]=(a*d*r-h*l*r+h*i*c-t*d*c-a*i*f+t*l*f)*A,e[8]=y*A,e[9]=(p*u*r-h*_*r-p*n*f+t*_*f+h*n*m-t*u*m)*A,e[10]=(a*_*r-p*o*r+p*n*c-t*_*c-a*n*m+t*o*m)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*A,e[12]=R*A,e[13]=(h*_*i-p*u*i+p*n*d-t*_*d-h*n*g+t*u*g)*A,e[14]=(p*o*i-a*_*i-p*n*l+t*_*l+a*n*g-t*o*g)*A,e[15]=(a*u*i-h*o*i+h*n*l-t*u*l-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,b=l*c,T=l*h,y=l*u,R=n.x,E=n.y,A=n.z;return i[0]=(1-(_+m))*R,i[1]=(f+y)*R,i[2]=(p-T)*R,i[3]=0,i[4]=(f-y)*E,i[5]=(1-(d+m))*E,i[6]=(g+b)*E,i[7]=0,i[8]=(p+T)*A,i[9]=(g-b)*A,i[10]=(1-(d+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=fs.set(i[0],i[1],i[2]).length();const a=fs.set(i[4],i[5],i[6]).length(),o=fs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Un.copy(this);const c=1/r,h=1/a,u=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=2e3){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,p;if(o===2e3)f=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===2001)f=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=2e3){const l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(a-r),d=(t+e)*c,f=(n+i)*h;let p,_;if(o===2e3)p=(a+r)*u,_=-2*u;else if(o===2001)p=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const fs=new P,Un=new Ue,_d=new P(0,0,0),xd=new P(1,1,1),Si=new P,zr=new P,_n=new P,Zl=new Ue,Kl=new on;class jn{constructor(e=0,t=0,n=0,i=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kl.setFromEuler(this),this.setFromQuaternion(Kl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class Ql{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vd=0;const Jl=new P,ps=new on,oi=new Ue,Gr=new P,ir=new P,yd=new P,Md=new on,ec=new P(1,0,0),tc=new P(0,1,0),nc=new P(0,0,1),ic={type:"added"},bd={type:"removed"},ms={type:"childadded",child:null},ao={type:"childremoved",child:null};class Ct extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=In(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new P,t=new jn,n=new on,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new We}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(ec,e)}rotateY(e){return this.rotateOnAxis(tc,e)}rotateZ(e){return this.rotateOnAxis(nc,e)}translateOnAxis(e,t){return Jl.copy(e).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ec,e)}translateY(e){return this.translateOnAxis(tc,e)}translateZ(e){return this.translateOnAxis(nc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(ir,Gr,this.up):oi.lookAt(Gr,ir,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),ps.setFromRotationMatrix(oi),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ic),ms.child=e,this.dispatchEvent(ms),ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bd),ao.child=e,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ic),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,e,yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Md,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Ct.DEFAULT_UP=new P(0,1,0),Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new P,li=new P,oo=new P,ci=new P,gs=new P,_s=new P,sc=new P,lo=new P,co=new P,ho=new P,uo=new ft,fo=new ft,po=new ft;class kn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fn.subVectors(i,t),li.subVectors(n,t),oo.subVectors(e,t);const a=Fn.dot(Fn),o=Fn.dot(li),l=Fn.dot(oo),c=li.dot(li),h=li.dot(oo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(a,ci.y),l.addScaledVector(o,ci.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return uo.setScalar(0),fo.setScalar(0),po.setScalar(0),uo.fromBufferAttribute(e,t),fo.fromBufferAttribute(e,n),po.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(uo,r.x),a.addScaledVector(fo,r.y),a.addScaledVector(po,r.z),a}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),li.subVectors(e,t),Fn.cross(li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Fn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return kn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;gs.subVectors(i,n),_s.subVectors(r,n),lo.subVectors(e,n);const l=gs.dot(lo),c=_s.dot(lo);if(l<=0&&c<=0)return t.copy(n);co.subVectors(e,i);const h=gs.dot(co),u=_s.dot(co);if(h>=0&&u<=h)return t.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(gs,a);ho.subVectors(e,r);const f=gs.dot(ho),p=_s.dot(ho);if(p>=0&&f<=p)return t.copy(r);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_s,o);const g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return sc.subVectors(r,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(sc,o);const m=1/(g+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(gs,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function mo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class we{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=Ka(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=mo(a,r,e+1/3),this.g=mo(a,r,e),this.b=mo(a,r,e-1/3)}return tt.toWorkingColorSpace(this,i),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=rc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return tt.fromWorkingColorSpace(sn.copy(this),e),Math.round(Ze(sn.r*255,0,255))*65536+Math.round(Ze(sn.g*255,0,255))*256+Math.round(Ze(sn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(sn.copy(this),t);const n=sn.r,i=sn.g,r=sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Lt){tt.fromWorkingColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,i=sn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Vr);const n=Js(Ti.h,Vr.h,t),i=Js(Ti.s,Vr.s,t),r=Js(Ti.l,Vr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new we;we.NAMES=rc;let Sd=0;class $n extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=In(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bn extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const kt=new P,Hr=new Ne;class Tt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class ac extends Tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class oc extends Tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Qt extends Tt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Td=0;const Sn=new Ue,go=new Ct,xs=new P,xn=new Xn,sr=new Xn,Zt=new P;class Vt extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=In(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hl(e)?oc:ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];sr.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(xn.min,sr.min),xn.expandByPoint(Zt),Zt.addVectors(xn.max,sr.max),xn.expandByPoint(Zt)):(xn.expandByPoint(sr.min),xn.expandByPoint(sr.max))}xn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zt.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(e,c),Zt.add(xs)),i=Math.max(i,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new P,l[U]=new P;const c=new P,h=new P,u=new P,d=new Ne,f=new Ne,p=new Ne,_=new P,g=new P;function m(U,S,M){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),p.sub(d);const I=1/(f.x*p.y-p.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(I),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(I),o[U].add(_),o[S].add(_),o[M].add(_),l[U].add(g),l[S].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let U=0,S=b.length;U<S;++U){const M=b[U],I=M.start,q=M.count;for(let V=I,F=I+q;V<F;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const T=new P,y=new P,R=new P,E=new P;function A(U){R.fromBufferAttribute(i,U),E.copy(R);const S=o[U];T.copy(S),T.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(E,S);const I=y.dot(l[U])<0?-1:1;a.setXYZW(U,T.x,T.y,T.z,I)}for(let U=0,S=b.length;U<S;++U){const M=b[U],I=M.start,q=M.count;for(let V=I,F=I+q;V<F;V+=3)A(e.getX(V+0)),A(e.getX(V+1)),A(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Tt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const lc=new Ue,ki=new Or,Wr=new qn,cc=new P,Xr=new P,qr=new P,jr=new P,_o=new P,$r=new P,hc=new P,Yr=new P;class Pt extends Ct{constructor(e=new Vt,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){$r.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(_o.fromBufferAttribute(u,e),a?$r.addScaledVector(_o,h):$r.addScaledVector(_o.sub(t),h))}t.add($r)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(Wr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(Wr,cc)===null||ki.origin.distanceToSquared(cc)>(e.far-e.near)**2))&&(lc.copy(r).invert(),ki.copy(e.ray).applyMatrix4(lc),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,R=T;y<R;y+=3){const E=o.getX(y),A=o.getX(y+1),U=o.getX(y+2);i=Zr(this,m,e,n,c,h,u,E,A,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const b=o.getX(g),T=o.getX(g+1),y=o.getX(g+2);i=Zr(this,a,e,n,c,h,u,b,T,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const g=d[p],m=a[g.materialIndex],b=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,R=T;y<R;y+=3){const E=y,A=y+1,U=y+2;i=Zr(this,m,e,n,c,h,u,E,A,U),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){const b=g,T=g+1,y=g+2;i=Zr(this,a,e,n,c,h,u,b,T,y),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function wd(s,e,t,n,i,r,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===0,o),l===null)return null;Yr.copy(o),Yr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:s}}function Zr(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Xr),s.getVertexPosition(l,qr),s.getVertexPosition(c,jr);const h=wd(s,e,t,n,Xr,qr,jr,hc);if(h){const u=new P;kn.getBarycoord(hc,Xr,qr,jr,u),i&&(h.uv=kn.getInterpolatedAttribute(i,o,l,c,u,new Ne)),r&&(h.uv1=kn.getInterpolatedAttribute(r,o,l,c,u,new Ne)),a&&(h.normal=kn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new P,materialIndex:0};kn.getNormal(Xr,qr,jr,d.normal),h.face=d,h.barycoord=u}return h}class rr extends Vt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function p(_,g,m,b,T,y,R,E,A,U,S){const M=y/A,I=R/U,q=y/2,V=R/2,F=E/2,W=A+1,G=U+1;let $=0,k=0;const ne=new P;for(let de=0;de<G;de++){const le=de*I-V;for(let Ie=0;Ie<W;Ie++){const Ye=Ie*M-q;ne[_]=Ye*b,ne[g]=le*T,ne[m]=F,c.push(ne.x,ne.y,ne.z),ne[_]=0,ne[g]=0,ne[m]=E>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(Ie/A),u.push(1-de/U),$+=1}}for(let de=0;de<U;de++)for(let le=0;le<A;le++){const Ie=d+le+W*de,Ye=d+le+W*(de+1),X=d+(le+1)+W*(de+1),ee=d+(le+1)+W*de;l.push(Ie,Ye,ee),l.push(Ye,X,ee),k+=6}o.addGroup(f,k,S),f+=k,d+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ln(s){const e={};for(let t=0;t<s.length;t++){const n=vs(s[t]);for(const i in n)e[i]=n[i]}return e}function Ed(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function uc(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const ar={clone:vs,merge:ln};var Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Kt extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=Ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class dc extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=2e3}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wi=new P,fc=new Ne,pc=new Ne;class cn extends dc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rs*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,fc,pc),t.subVectors(pc,fc)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ys=-90,Ms=1;class Cd extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new cn(ys,Ms,e,t);i.layers=this.layers,this.add(i);const r=new cn(ys,Ms,e,t);r.layers=this.layers,this.add(r);const a=new cn(ys,Ms,e,t);a.layers=this.layers,this.add(a);const o=new cn(ys,Ms,e,t);o.layers=this.layers,this.add(o);const l=new cn(ys,Ms,e,t);l.layers=this.layers,this.add(l);const c=new cn(ys,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class mc extends Gt{constructor(e,t,n,i,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:301,super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pd extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new mc(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new rr(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const a=new Pt(i,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Cd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class Kr{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new we(e),this.near=t,this.far=n}clone(){return new Kr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Id extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ld{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=In()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=In()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new P;class xo{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new xo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const gc=new P,_c=new ft,xc=new ft,Dd=new P,vc=new Ue,Qr=new P,vo=new qn,yc=new Ue,yo=new Or;class Nd extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zl,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qr),this.boundingBox.expandByPoint(Qr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Qr),this.boundingSphere.expandByPoint(Qr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vo.copy(this.boundingSphere),vo.applyMatrix4(i),e.ray.intersectsSphere(vo)!==!1&&(yc.copy(i).invert(),yo.copy(e.ray).applyMatrix4(yc),!(this.boundingBox!==null&&yo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;_c.fromBufferAttribute(i.attributes.skinIndex,e),xc.fromBufferAttribute(i.attributes.skinWeight,e),gc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=xc.getComponent(r);if(a!==0){const o=_c.getComponent(r);vc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Dd.copy(gc).applyMatrix4(vc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Mc extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}}class bc extends Gt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Sc=new Ue,Ud=new Ue;class Mo{constructor(e=[],t=[]){this.uuid=In(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Ud;Sc.multiplyMatrices(o,t[r]),Sc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Mo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new bc(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Mc),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class bo extends Tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const bs=new Ue,Tc=new Ue,Jr=[],wc=new Xn,Fd=new Ue,or=new Pt,lr=new qn;class cr extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Fd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),wc.copy(e.boundingBox).applyMatrix4(bs),this.boundingBox.union(wc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bs),lr.copy(e.boundingSphere).applyMatrix4(bs),this.boundingSphere.union(lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),e.ray.intersectsSphere(lr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,bs),Tc.multiplyMatrices(n,bs),or.matrixWorld=Tc,or.raycast(e,Jr);for(let a=0,o=Jr.length;a<o;a++){const l=Jr[a];l.instanceId=r,l.object=this,t.push(l)}Jr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bc(new Float32Array(i*this.count),i,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const So=new P,kd=new P,Bd=new We;class Bi{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=So.subVectors(n,t).cross(kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(So),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Bd.getNormalMatrix(e),i=this.coplanarPoint(So).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Oi=new qn,ea=new P;class To{constructor(e=new Bi,t=new Bi,n=new Bi,i=new Bi,r=new Bi,a=new Bi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],p=i[9],_=i[10],g=i[11],m=i[12],b=i[13],T=i[14],y=i[15];if(n[0].setComponents(l-r,d-c,g-f,y-m).normalize(),n[1].setComponents(l+r,d+c,g+f,y+m).normalize(),n[2].setComponents(l+a,d+h,g+p,y+b).normalize(),n[3].setComponents(l-a,d-h,g-p,y-b).normalize(),n[4].setComponents(l-o,d-u,g-_,y-T).normalize(),t===2e3)n[5].setComponents(l+o,d+u,g+_,y+T).normalize();else if(t===2001)n[5].setComponents(o,u,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(ea.x=i.normal.x>0?e.max.x:e.min.x,ea.y=i.normal.y>0?e.max.y:e.min.y,ea.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ec extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ta=new P,na=new P,Ac=new Ue,hr=new Or,ia=new qn,wo=new P,Rc=new P;class Eo extends Ct{constructor(e=new Vt,t=new Ec){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ta.fromBufferAttribute(t,i-1),na.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ta.distanceTo(na);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=r,e.ray.intersectsSphere(ia)===!1)return;Ac.copy(i).invert(),hr.copy(e.ray).applyMatrix4(Ac);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){const m=h.getX(_),b=h.getX(_+1),T=sa(this,e,hr,l,m,b);T&&t.push(T)}if(this.isLineLoop){const _=h.getX(p-1),g=h.getX(f),m=sa(this,e,hr,l,_,g);m&&t.push(m)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){const m=sa(this,e,hr,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){const _=sa(this,e,hr,l,p-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function sa(s,e,t,n,i,r){const a=s.geometry.attributes.position;if(ta.fromBufferAttribute(a,i),na.fromBufferAttribute(a,r),t.distanceSqToSegment(ta,na,wo,Rc)>n)return;wo.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(wo);if(!(l<e.near||l>e.far))return{distance:l,point:Rc.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Cc=new P,Pc=new P;class Od extends Eo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Cc.fromBufferAttribute(t,i),Pc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Cc.distanceTo(Pc);e.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class zd extends Eo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Ic extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lc=new Ue,Ao=new Or,ra=new qn,aa=new P;class oa extends Ct{constructor(e=new Vt,t=new Ic){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(i),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;Lc.copy(i).invert(),Ao.copy(e.ray).applyMatrix4(Lc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){const g=c.getX(p);aa.fromBufferAttribute(u,g),Dc(aa,g,l,i,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)aa.fromBufferAttribute(u,p),Dc(aa,p,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Dc(s,e,t,n,i,r,a){const o=Ao.distanceSqToPoint(s);if(o<t){const l=new P;Ao.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class vn extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ur extends Gt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nc extends Gt{constructor(e,t,n,i,r,a,o,l,c,h=1026){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===1026&&(n=1014),n===void 0&&h===1027&&(n=1020),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ro extends Vt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new P,h=new Ne;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ei extends Vt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){const b=m*d-a;for(let T=0;T<c;T++){const y=T*u-r;p.push(y,-b,0),_.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){const T=b+c*m,y=b+c*(m+1),R=b+1+c*(m+1),E=b+1+c*m;f.push(T,y,E),f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.width,e.height,e.widthSegments,e.heightSegments)}}class Co extends Vt{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/i,f=new P,p=new Ne;for(let _=0;_<=i;_++){for(let g=0;g<=n;g++){const m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<i;_++){const g=_*(n+1);for(let m=0;m<n;m++){const b=m+g,T=b,y=b+n+1,R=b+n+2,E=b+1;o.push(T,y,E),o.push(y,R,E)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Co(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Gd extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Yn extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zn extends Yn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Vd extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hd extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function la(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Wd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Xd(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Uc(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Fc(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class dr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class qd extends dr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,l=2*n-t;break;case 2402:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,b=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,T=(-1-f)*g+(1.5+f)*_+.5*p,y=f*g-f*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+b*a[c+R]+T*a[l+R]+y*a[u+R];return r}}class kc extends dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}}class jd extends dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Kn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(t,this.TimeBufferType),this.values=la(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new qd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&Wd(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Kn.prototype.TimeBufferType=Float32Array,Kn.prototype.ValueBufferType=Float32Array,Kn.prototype.DefaultInterpolation=2301;class Ss extends Kn{constructor(e,t,n){super(e,t,n)}}Ss.prototype.ValueTypeName="bool",Ss.prototype.ValueBufferType=Array,Ss.prototype.DefaultInterpolation=2300,Ss.prototype.InterpolantFactoryMethodLinear=void 0,Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class Bc extends Kn{}Bc.prototype.ValueTypeName="color";class Ts extends Kn{}Ts.prototype.ValueTypeName="number";class $d extends dr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t);let c=e*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(r,0,a,c-o,a,c,l);return r}}class ws extends Kn{InterpolantFactoryMethodLinear(e){return new $d(this.times,this.values,this.getValueSize(),e)}}ws.prototype.ValueTypeName="quaternion",ws.prototype.InterpolantFactoryMethodSmooth=void 0;class Es extends Kn{constructor(e,t,n){super(e,t,n)}}Es.prototype.ValueTypeName="string",Es.prototype.ValueBufferType=Array,Es.prototype.DefaultInterpolation=2300,Es.prototype.InterpolantFactoryMethodLinear=void 0,Es.prototype.InterpolantFactoryMethodSmooth=void 0;class As extends Kn{}As.prototype.ValueTypeName="vector";class Po{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=In(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Zd(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Kn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=Xd(l);l=Uc(l,1,h),c=Uc(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Ts(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,p,_){if(f.length!==0){const g=[],m=[];Fc(f,g,m,p),g.length!==0&&_.push(new u(d,g,m))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let _=0;_<d[p].morphTargets.length;_++)f[d[p].morphTargets[_]]=-1;for(const _ in f){const g=[],m=[];for(let b=0;b!==d[p].morphTargets.length;++b){const T=d[p];g.push(T.time),m.push(T.morphTarget===_?1:0)}i.push(new Ts(".morphTargetInfluence["+_+"]",g,m))}l=f.length*a}else{const f=".bones["+t[u].name+"]";n(As,f+".position",d,"pos",i),n(ws,f+".quaternion",d,"rot",i),n(As,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Yd(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ts;case"vector":case"vector2":case"vector3":case"vector4":return As;case"color":return Bc;case"quaternion":return ws;case"bool":case"boolean":return Ss;case"string":return Es}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Zd(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Yd(s.type);if(s.times===void 0){const t=[],n=[];Fc(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Ai={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Kd{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}}const Qd=new Kd;class Rs{constructor(e){this.manager=e!==void 0?e:Qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";const hi={};class Jd extends Error{constructor(e,t){super(e),this.response=t}}class Oc extends Rs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ai.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(hi[e]!==void 0){hi[e].push({onLoad:t,onProgress:n,onError:i});return}hi[e]=[],hi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=hi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let _=0;const g=new ReadableStream({start(m){b();function b(){u.read().then(({done:T,value:y})=>{if(T)m.close();else{_+=y.byteLength;const R=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let E=0,A=h.length;E<A;E++){const U=h[E];U.onProgress&&U.onProgress(R)}m.enqueue(y),b()}},T=>{m.error(T)})}}});return new Response(g)}else throw new Jd(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Ai.add(e,c);const h=hi[e];delete hi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=hi[e];if(h===void 0)throw this.manager.itemError(e),c;delete hi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class ef extends Rs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ai.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=er("img");function l(){h(),Ai.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class zc extends Rs{constructor(e){super(e)}load(e,t,n,i){const r=new Gt,a=new ef(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ca extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class tf extends ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Io=new Ue,Gc=new P,Vc=new P;class Lo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new To,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),Io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class nf extends Lo{constructor(){super(new cn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=rs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class sf extends ca{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new nf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Hc=new Ue,fr=new P,Do=new P;class rf extends Lo{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fr.setFromMatrixPosition(e.matrixWorld),n.position.copy(fr),Do.copy(n.position),Do.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Do),n.updateMatrixWorld(),i.makeTranslation(-fr.x,-fr.y,-fr.z),Hc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc)}}class af extends ca{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ha extends dc{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class of extends Lo{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wc extends ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new of}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class pr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class lf extends Rs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ai.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ai.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ai.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ai.add(e,l),r.manager.itemStart(e)}}class cf extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class hf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Xc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Xc(){return performance.now()}class uf{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){on.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const a=this._workIndex*r;on.multiplyQuaternionsFlat(e,a,e,t,e,n),on.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){const a=1-i;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*i}}}const No="\\[\\]\\.:\\/",df=new RegExp("["+No+"]","g"),Uo="[^"+No+"]",ff="[^"+No.replace("\\.","")+"]",pf=/((?:WC+[\/:])*)/.source.replace("WC",Uo),mf=/(WCOD+)?/.source.replace("WCOD",ff),gf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uo),_f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uo),xf=new RegExp("^"+pf+mf+gf+_f+"$"),vf=["material","materials","bones","map"];class yf{constructor(e,t,n){const i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pt{constructor(e,t,n){this.path=t,this.parsedPath=n||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new pt.Composite(e,t,n):new pt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(df,"")}static parseTrackName(e){const t=xf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);vf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[i];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=yf,pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray],pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Mf{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:2400,endingEnd:2400};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case 2501:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case 2500:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const a=n===2202;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===2200){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=2401,i.endingEnd=2401):(e?i.endingStart=this.zeroSlopeAtStart?2401:2400:i.endingStart=2402,t?i.endingEnd=this.zeroSlopeAtEnd?2401:2400:i.endingEnd=2402)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const bf=new Float32Array(1);class Sf extends Ni{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const d=i[u],f=d.name;let p=h[f];if(p!==void 0)++p.referenceCount,a[u]=p;else{if(p=a[u],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;p=new uf(pt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[u]=p}o[u].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;const u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new kc(new Float32Array(2),new Float32Array(2),1,bf),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let a=typeof e=="string"?Po.findByName(i,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=2500),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new Mf(this,a,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?Po.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function qc(s,e,t,n){const i=Tf(n);switch(t){case 1021:return s*e;case 1024:return s*e;case 1025:return s*e*2;case 1028:return s*e/i.components*i.byteLength;case 1029:return s*e/i.components*i.byteLength;case 1030:return s*e*2/i.components*i.byteLength;case 1031:return s*e*2/i.components*i.byteLength;case 1022:return s*e*3/i.components*i.byteLength;case 1023:return s*e*4/i.components*i.byteLength;case 1033:return s*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tf(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jc(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function wf(s){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const _=u[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Af=`#ifdef USE_ALPHAHASH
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
#endif`,Rf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,If=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,Df=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Uf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Of=`#ifdef USE_IRIDESCENCE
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
#endif`,zf=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yf=`#define PI 3.141592653589793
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
} // validated`,Zf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kf=`vec3 transformedNormal = objectNormal;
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
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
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
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,Tp=`struct PhysicalMaterial {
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
}`,wp=`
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hm=`float getShadowMask() {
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
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const je={alphahash_fragment:Ef,alphahash_pars_fragment:Af,alphamap_fragment:Rf,alphamap_pars_fragment:Cf,alphatest_fragment:Pf,alphatest_pars_fragment:If,aomap_fragment:Lf,aomap_pars_fragment:Df,batching_pars_vertex:Nf,batching_vertex:Uf,begin_vertex:Ff,beginnormal_vertex:kf,bsdfs:Bf,iridescence_fragment:Of,bumpmap_pars_fragment:zf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Wf,color_fragment:Xf,color_pars_fragment:qf,color_pars_vertex:jf,color_vertex:$f,common:Yf,cube_uv_reflection_fragment:Zf,defaultnormal_vertex:Kf,displacementmap_pars_vertex:Qf,displacementmap_vertex:Jf,emissivemap_fragment:ep,emissivemap_pars_fragment:tp,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:ap,envmap_pars_vertex:op,envmap_physical_pars_fragment:xp,envmap_vertex:lp,fog_vertex:cp,fog_pars_vertex:hp,fog_fragment:up,fog_pars_fragment:dp,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:_p,lights_toon_fragment:vp,lights_toon_pars_fragment:yp,lights_phong_fragment:Mp,lights_phong_pars_fragment:bp,lights_physical_fragment:Sp,lights_physical_pars_fragment:Tp,lights_fragment_begin:wp,lights_fragment_maps:Ep,lights_fragment_end:Ap,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Ip,map_fragment:Lp,map_pars_fragment:Dp,map_particle_fragment:Np,map_particle_pars_fragment:Up,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:kp,morphinstance_vertex:Bp,morphcolor_vertex:Op,morphnormal_vertex:zp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Vp,normal_fragment_begin:Hp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:jp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:Qp,opaque_fragment:Jp,packing:em,premultiplied_alpha_fragment:tm,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:om,shadowmap_pars_vertex:lm,shadowmap_vertex:cm,shadowmask_pars_fragment:hm,skinbase_vertex:um,skinning_pars_vertex:dm,skinning_vertex:fm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:_m,tonemapping_pars_fragment:xm,transmission_fragment:vm,transmission_pars_fragment:ym,uv_pars_fragment:Mm,uv_pars_vertex:bm,uv_vertex:Sm,worldpos_vertex:Tm,background_vert:`varying vec2 vUv;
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
}`},se={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Qn={basic:{uniforms:ln([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:ln([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new we(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:ln([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:ln([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:ln([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new we(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:ln([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:ln([se.points,se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:ln([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:ln([se.common,se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:ln([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:ln([se.sprite,se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:ln([se.common,se.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:ln([se.lights,se.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Qn.physical={uniforms:ln([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const ua={r:0,b:0,g:0},zi=new jn,wm=new Ue;function Em(s,e,t,n,i,r,a){const o=new we(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(T){let y=T.isScene===!0?T.background:null;return y&&y.isTexture&&(y=(T.backgroundBlurriness>0?t:e).get(y)),y}function _(T){let y=!1;const R=p(T);R===null?m(o,l):R&&R.isColor&&(m(R,1),y=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(T,y){const R=p(y);R&&(R.isCubeTexture||R.mapping===306)?(h===void 0&&(h=new Pt(new rr(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:vs(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),zi.copy(y.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(zi)),h.material.toneMapped=tt.getTransfer(R.colorSpace)!==vt,(u!==R||d!==R.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Pt(new Ei(2,2),new Kt({name:"BackgroundMaterial",uniforms:vs(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=tt.getTransfer(R.colorSpace)!==vt,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function m(T,y){T.getRGB(ua,uc(s)),n.buffers.color.setClear(ua.r,ua.g,ua.b,y,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(T,y=1){o.set(T),l=y,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,m(o,l)},render:_,addToRenderList:g,dispose:b}}function Am(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(M,I,q,V,F){let W=!1;const G=u(V,q,I);r!==G&&(r=G,c(r.object)),W=f(M,V,q,F),W&&p(M,V,q,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(M,I,q,V),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,I,q){const V=q.wireframe===!0;let F=n[M.id];F===void 0&&(F={},n[M.id]=F);let W=F[I.id];W===void 0&&(W={},F[I.id]=W);let G=W[V];return G===void 0&&(G=d(l()),W[V]=G),G}function d(M){const I=[],q=[],V=[];for(let F=0;F<t;F++)I[F]=0,q[F]=0,V[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:q,attributeDivisors:V,object:M,attributes:{},index:null}}function f(M,I,q,V){const F=r.attributes,W=I.attributes;let G=0;const $=q.getAttributes();for(const k in $)if($[k].location>=0){const de=F[k];let le=W[k];if(le===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),de===void 0||de.attribute!==le||le&&de.data!==le.data)return!0;G++}return r.attributesNum!==G||r.index!==V}function p(M,I,q,V){const F={},W=I.attributes;let G=0;const $=q.getAttributes();for(const k in $)if($[k].location>=0){let de=W[k];de===void 0&&(k==="instanceMatrix"&&M.instanceMatrix&&(de=M.instanceMatrix),k==="instanceColor"&&M.instanceColor&&(de=M.instanceColor));const le={};le.attribute=de,de&&de.data&&(le.data=de.data),F[k]=le,G++}r.attributes=F,r.attributesNum=G,r.index=V}function _(){const M=r.newAttributes;for(let I=0,q=M.length;I<q;I++)M[I]=0}function g(M){m(M,0)}function m(M,I){const q=r.newAttributes,V=r.enabledAttributes,F=r.attributeDivisors;q[M]=1,V[M]===0&&(s.enableVertexAttribArray(M),V[M]=1),F[M]!==I&&(s.vertexAttribDivisor(M,I),F[M]=I)}function b(){const M=r.newAttributes,I=r.enabledAttributes;for(let q=0,V=I.length;q<V;q++)I[q]!==M[q]&&(s.disableVertexAttribArray(q),I[q]=0)}function T(M,I,q,V,F,W,G){G===!0?s.vertexAttribIPointer(M,I,q,F,W):s.vertexAttribPointer(M,I,q,V,F,W)}function y(M,I,q,V){_();const F=V.attributes,W=q.getAttributes(),G=I.defaultAttributeValues;for(const $ in W){const k=W[$];if(k.location>=0){let ne=F[$];if(ne===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),ne!==void 0){const de=ne.normalized,le=ne.itemSize,Ie=e.get(ne);if(Ie===void 0)continue;const Ye=Ie.buffer,X=Ie.type,ee=Ie.bytesPerElement,pe=X===s.INT||X===s.UNSIGNED_INT||ne.gpuType===1013;if(ne.isInterleavedBufferAttribute){const ie=ne.data,Fe=ie.stride,Ve=ne.offset;if(ie.isInstancedInterleavedBuffer){for(let Qe=0;Qe<k.locationSize;Qe++)m(k.location+Qe,ie.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Qe=0;Qe<k.locationSize;Qe++)g(k.location+Qe);s.bindBuffer(s.ARRAY_BUFFER,Ye);for(let Qe=0;Qe<k.locationSize;Qe++)T(k.location+Qe,le/k.locationSize,X,de,Fe*ee,(Ve+le/k.locationSize*Qe)*ee,pe)}else{if(ne.isInstancedBufferAttribute){for(let ie=0;ie<k.locationSize;ie++)m(k.location+ie,ne.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ie=0;ie<k.locationSize;ie++)g(k.location+ie);s.bindBuffer(s.ARRAY_BUFFER,Ye);for(let ie=0;ie<k.locationSize;ie++)T(k.location+ie,le/k.locationSize,X,de,le*ee,le/k.locationSize*ie*ee,pe)}}else if(G!==void 0){const de=G[$];if(de!==void 0)switch(de.length){case 2:s.vertexAttrib2fv(k.location,de);break;case 3:s.vertexAttrib3fv(k.location,de);break;case 4:s.vertexAttrib4fv(k.location,de);break;default:s.vertexAttrib1fv(k.location,de)}}}}b()}function R(){U();for(const M in n){const I=n[M];for(const q in I){const V=I[q];for(const F in V)h(V[F].object),delete V[F];delete I[q]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const q in I){const V=I[q];for(const F in V)h(V[F].object),delete V[F];delete I[q]}delete n[M.id]}function A(M){for(const I in n){const q=n[I];if(q[M.id]===void 0)continue;const V=q[M.id];for(const F in V)h(V[F].object),delete V[F];delete q[M.id]}}function U(){S(),a=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Rm(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*d[_];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Cm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==1023&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const U=A===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==1009&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==1015&&!U)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=p>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:R,maxSamples:E}}function Pm(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Bi,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!i||p===null||p.length===0||r&&!g)r?h(null):c();else{const b=r?0:n,T=b*4;let y=m.clippingState||null;l.value=y,y=h(p,d,T,f);for(let R=0;R!==T;++R)y[R]=t[R];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=l.value,p!==!0||g===null){const m=f+_*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,y=f;T!==_;++T,y+=4)a.copy(u[T]).applyMatrix4(b,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Im(s){let e=new WeakMap;function t(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Pd(l.height);return c.fromEquirectangularTexture(s,a),e.set(a,c),a.addEventListener("dispose",i),t(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Cs=4,$c=[.125,.215,.35,.446,.526,.582],Gi=20,Fo=new ha,Yc=new we;let ko=null,Bo=0,Oo=0,zo=!1;const Vi=(1+Math.sqrt(5))/2,Ps=1/Vi,Zc=[new P(-Vi,Ps,0),new P(Vi,Ps,0),new P(-Ps,0,Vi),new P(Ps,0,Vi),new P(0,Vi,-Ps),new P(0,Vi,Ps),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class da{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ko=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ko,Bo,Oo),this._renderer.xr.enabled=zo,e.scissorTest=!1,fa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ko=this._renderer.getRenderTarget(),Bo=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:an,depthBuffer:!1},i=Kc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lm(r)),this._blurMaterial=Dm(r,e,t)}return i}_compileMaterial(e){const t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,Fo)}_sceneToCubeUV(e,t,n,i){const o=new cn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Yc),h.toneMapping=0,h.autoClear=!1;const f=new Bn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),p=new Pt(new rr,f);let _=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(Yc),_=!0);for(let m=0;m<6;m++){const b=m%3;b===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):b===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const T=this._cubeSize;fa(i,b*T,m>2?T:0,T,T),h.setRenderTarget(i),_&&h.render(p,o),h.render(e,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===301||e.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;fa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Fo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zc[(i-r-1)%Zc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Pt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Gi-1),_=r/p,g=isFinite(r)?1+Math.floor(h*_):Gi;g>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gi}`);const m=[];let b=0;for(let A=0;A<Gi;++A){const U=A/_,S=Math.exp(-U*U/2);m.push(S),A===0?b+=S:A<g&&(b+=2*S)}for(let A=0;A<m.length;A++)m[A]=m[A]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:T}=this;d.dTheta.value=p,d.mipInt.value=T-n;const y=this._sizeLods[i],R=3*y*(i>T-Cs?i-T+Cs:0),E=4*(this._cubeSize-y);fa(t,R,E,3*y,2*y),l.setRenderTarget(t),l.render(u,Fo)}}function Lm(s){const e=[],t=[],n=[];let i=s;const r=s-Cs+1+$c.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let l=1/o;a>s-Cs?l=$c[a-s+Cs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,_=3,g=2,m=1,b=new Float32Array(_*p*f),T=new Float32Array(g*p*f),y=new Float32Array(m*p*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,U=E>2?0:-1,S=[A,U,0,A+2/3,U,0,A+2/3,U+1,0,A,U,0,A+2/3,U+1,0,A,U+1,0];b.set(S,_*p*E),T.set(d,g*p*E);const M=[E,E,E,E,E,E];y.set(M,m*p*E)}const R=new Vt;R.setAttribute("position",new Tt(b,_)),R.setAttribute("uv",new Tt(T,g)),R.setAttribute("faceIndex",new Tt(y,m)),e.push(R),i>Cs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Kc(s,e,t){const n=new Dn(s,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fa(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Dm(s,e,t){const n=new Float32Array(Gi),i=new P(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Go(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Qc(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Go(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Jc(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Go(){return`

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
	`}function Nm(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===303||l===304,h=l===301||l===302;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new da(s)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new da(s)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Um(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&os("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fm(s,e,t,n){const i={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,p=u.attributes.position;let _=0;if(f!==null){const b=f.array;_=f.version;for(let T=0,y=b.length;T<y;T+=3){const R=b[T+0],E=b[T+1],A=b[T+2];d.push(R,E,E,A,A,R)}}else if(p!==void 0){const b=p.array;_=p.version;for(let T=0,y=b.length/3-1;T<y;T+=3){const R=T+0,E=T+1,A=T+2;d.push(R,E,E,A,A,R)}}else return;const g=new(Hl(d)?oc:ac)(d,1);g.version=_;const m=r.get(u);m&&e.remove(m),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function km(s,e,t){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*a,p),t.update(f,n,p))}function h(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function u(d,f,p,_){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,f[m],_[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,p);let m=0;for(let b=0;b<p;b++)m+=f[b]*_[b];t.update(m,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bm(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Om(s,e,t){const n=new WeakMap,i=new ft;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let T=0;f===!0&&(T=1),p===!0&&(T=2),_===!0&&(T=3);let y=o.attributes.position.count*T,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*R*4*u),A=new $l(E,y,R,u);A.type=1015,A.needsUpdate=!0;const U=T*4;for(let M=0;M<u;M++){const I=g[M],q=m[M],V=b[M],F=y*R*4*M;for(let W=0;W<I.count;W++){const G=W*U;f===!0&&(i.fromBufferAttribute(I,W),E[F+G+0]=i.x,E[F+G+1]=i.y,E[F+G+2]=i.z,E[F+G+3]=0),p===!0&&(i.fromBufferAttribute(q,W),E[F+G+4]=i.x,E[F+G+5]=i.y,E[F+G+6]=i.z,E[F+G+7]=0),_===!0&&(i.fromBufferAttribute(V,W),E[F+G+8]=i.x,E[F+G+9]=i.y,E[F+G+10]=i.z,E[F+G+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:A,size:new Ne(y,R)},n.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function zm(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const eh=new Gt,th=new Nc(1,1),nh=new $l,ih=new md,sh=new mc,rh=[],ah=[],oh=new Float32Array(16),lh=new Float32Array(9),ch=new Float32Array(4);function Is(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=rh[i];if(r===void 0&&(r=new Float32Array(i),rh[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ht(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function pa(s,e){let t=ah[e];t===void 0&&(t=new Int32Array(e),ah[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Gm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Vm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2fv(this.addr,e),Wt(t,e)}}function Hm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;s.uniform3fv(this.addr,e),Wt(t,e)}}function Wm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4fv(this.addr,e),Wt(t,e)}}function Xm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;ch.set(n),s.uniformMatrix2fv(this.addr,!1,ch),Wt(t,n)}}function qm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;lh.set(n),s.uniformMatrix3fv(this.addr,!1,lh),Wt(t,n)}}function jm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;oh.set(n),s.uniformMatrix4fv(this.addr,!1,oh),Wt(t,n)}}function $m(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ym(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2iv(this.addr,e),Wt(t,e)}}function Zm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3iv(this.addr,e),Wt(t,e)}}function Km(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4iv(this.addr,e),Wt(t,e)}}function Qm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Jm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;s.uniform2uiv(this.addr,e),Wt(t,e)}}function eg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;s.uniform3uiv(this.addr,e),Wt(t,e)}}function tg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;s.uniform4uiv(this.addr,e),Wt(t,e)}}function ng(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(th.compareFunction=515,r=th):r=eh,t.setTexture2D(e||r,i)}function ig(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ih,i)}function sg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||sh,i)}function rg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||nh,i)}function ag(s){switch(s){case 5126:return Gm;case 35664:return Vm;case 35665:return Hm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return jm;case 5124:case 35670:return $m;case 35667:case 35671:return Ym;case 35668:case 35672:return Zm;case 35669:case 35673:return Km;case 5125:return Qm;case 36294:return Jm;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(s,e){s.uniform1fv(this.addr,e)}function lg(s,e){const t=Is(e,this.size,2);s.uniform2fv(this.addr,t)}function cg(s,e){const t=Is(e,this.size,3);s.uniform3fv(this.addr,t)}function hg(s,e){const t=Is(e,this.size,4);s.uniform4fv(this.addr,t)}function ug(s,e){const t=Is(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function dg(s,e){const t=Is(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function fg(s,e){const t=Is(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function pg(s,e){s.uniform1iv(this.addr,e)}function mg(s,e){s.uniform2iv(this.addr,e)}function gg(s,e){s.uniform3iv(this.addr,e)}function _g(s,e){s.uniform4iv(this.addr,e)}function xg(s,e){s.uniform1uiv(this.addr,e)}function vg(s,e){s.uniform2uiv(this.addr,e)}function yg(s,e){s.uniform3uiv(this.addr,e)}function Mg(s,e){s.uniform4uiv(this.addr,e)}function bg(s,e,t){const n=this.cache,i=e.length,r=pa(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||eh,r[a])}function Sg(s,e,t){const n=this.cache,i=e.length,r=pa(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ih,r[a])}function Tg(s,e,t){const n=this.cache,i=e.length,r=pa(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||sh,r[a])}function wg(s,e,t){const n=this.cache,i=e.length,r=pa(t,i);Ht(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||nh,r[a])}function Eg(s){switch(s){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return wg}}class Ag{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}}class Rg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Eg(t.type)}}class Cg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Vo=/(\w+)(\])?(\[|\.)?/g;function hh(s,e){s.seq.push(e),s.map[e.id]=e}function Pg(s,e,t){const n=s.name,i=n.length;for(Vo.lastIndex=0;;){const r=Vo.exec(n),a=Vo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){hh(t,c===void 0?new Ag(o,s,e):new Rg(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Cg(o),hh(t,u)),t=u}}}class ma{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Pg(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function uh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Ig=37297;let Lg=0;function Dg(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const dh=new We;function Ng(s){tt._getMatrix(dh,tt.workingColorSpace,s);const e=`mat3( ${dh.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(s)){case Dr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function fh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Dg(s.getShaderSource(e),a)}else return i}function Ug(s,e){const t=Ng(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fg(s,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ga=new P;function kg(){tt.getLuminanceCoefficients(ga);const s=ga.x.toFixed(4),e=ga.y.toFixed(4),t=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function Og(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function mr(s){return s!==""}function ph(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function mh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ho(s){return s.replace(Gg,Hg)}const Vg=new Map;function Hg(s,e){let t=je[e];if(t===void 0){const n=Vg.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ho(t)}const Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gh(s){return s.replace(Wg,Xg)}function Xg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function _h(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function qg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function jg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $g(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case 302:e="ENVMAP_MODE_REFRACTION";break}return e}function Yg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function Zg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Kg(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=qg(t),c=jg(t),h=$g(t),u=Yg(t),d=Zg(t),f=Bg(t),p=Og(r),_=i.createProgram();let g,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(mr).join(`
`),m.length>0&&(m+=`
`)):(g=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),m=[_h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?je.tonemapping_pars_fragment:"",t.toneMapping!==0?Fg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Ug("linearToOutputTexel",t.outputColorSpace),kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),a=Ho(a),a=ph(a,t),a=mh(a,t),o=Ho(o),o=ph(o,t),o=mh(o,t),a=gh(a),o=gh(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Gl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=b+g+a,y=b+m+o,R=uh(i,i.VERTEX_SHADER,T),E=uh(i,i.FRAGMENT_SHADER,y);i.attachShader(_,R),i.attachShader(_,E),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(I){if(s.debug.checkShaderErrors){const q=i.getProgramInfoLog(_).trim(),V=i.getShaderInfoLog(R).trim(),F=i.getShaderInfoLog(E).trim();let W=!0,G=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,E);else{const $=fh(i,R,"vertex"),k=fh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+q+`
`+$+`
`+k)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(V===""||F==="")&&(G=!1);G&&(I.diagnostics={runnable:W,programLog:q,vertexShader:{log:V,prefix:g},fragmentShader:{log:F,prefix:m}})}i.deleteShader(R),i.deleteShader(E),U=new ma(i,_),S=zg(i,_)}let U;this.getUniforms=function(){return U===void 0&&A(this),U};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Ig)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}let Qg=0;class Jg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new e0(e),t.set(e,n)),n}}class e0{constructor(e){this.id=Qg++,this.code=e,this.usedTimes=0}}function t0(s,e,t,n,i,r,a){const o=new Ql,l=new Jg,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,I,q,V){const F=q.fog,W=V.geometry,G=S.isMeshStandardMaterial?q.environment:null,$=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),k=$&&$.mapping===306?$.image.height:null,ne=p[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const de=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,le=de!==void 0?de.length:0;let Ie=0;W.morphAttributes.position!==void 0&&(Ie=1),W.morphAttributes.normal!==void 0&&(Ie=2),W.morphAttributes.color!==void 0&&(Ie=3);let Ye,X,ee,pe;if(ne){const St=Qn[ne];Ye=St.vertexShader,X=St.fragmentShader}else Ye=S.vertexShader,X=S.fragmentShader,l.update(S),ee=l.getVertexShaderID(S),pe=l.getFragmentShaderID(S);const ie=s.getRenderTarget(),Fe=s.state.buffers.depth.getReversed(),Ve=V.isInstancedMesh===!0,Qe=V.isBatchedMesh===!0,Dt=!!S.map,lt=!!S.matcap,Ft=!!$,C=!!S.aoMap,Rn=!!S.lightMap,nt=!!S.bumpMap,it=!!S.normalMap,Ce=!!S.displacementMap,Rt=!!S.emissiveMap,Re=!!S.metalnessMap,w=!!S.roughnessMap,x=S.anisotropy>0,B=S.clearcoat>0,Y=S.dispersion>0,K=S.iridescence>0,j=S.sheen>0,Ee=S.transmission>0,ce=x&&!!S.anisotropyMap,xe=B&&!!S.clearcoatMap,ct=B&&!!S.clearcoatNormalMap,te=B&&!!S.clearcoatRoughnessMap,ve=K&&!!S.iridescenceMap,De=K&&!!S.iridescenceThicknessMap,Oe=j&&!!S.sheenColorMap,ye=j&&!!S.sheenRoughnessMap,st=!!S.specularMap,$e=!!S.specularColorMap,Et=!!S.specularIntensityMap,L=Ee&&!!S.transmissionMap,ae=Ee&&!!S.thicknessMap,H=!!S.gradientMap,Z=!!S.alphaMap,fe=S.alphaTest>0,ue=!!S.alphaHash,qe=!!S.extensions;let Nt=0;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Nt=s.toneMapping);const rn={shaderID:ne,shaderType:S.type,shaderName:S.name,vertexShader:Ye,fragmentShader:X,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:pe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Qe,batchingColor:Qe&&V._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&V.instanceColor!==null,instancingMorph:Ve&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?s.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:an,alphaToCoverage:!!S.alphaToCoverage,map:Dt,matcap:lt,envMap:Ft,envMapMode:Ft&&$.mapping,envMapCubeUVHeight:k,aoMap:C,lightMap:Rn,bumpMap:nt,normalMap:it,displacementMap:d&&Ce,emissiveMap:Rt,normalMapObjectSpace:it&&S.normalMapType===1,normalMapTangentSpace:it&&S.normalMapType===0,metalnessMap:Re,roughnessMap:w,anisotropy:x,anisotropyMap:ce,clearcoat:B,clearcoatMap:xe,clearcoatNormalMap:ct,clearcoatRoughnessMap:te,dispersion:Y,iridescence:K,iridescenceMap:ve,iridescenceThicknessMap:De,sheen:j,sheenColorMap:Oe,sheenRoughnessMap:ye,specularMap:st,specularColorMap:$e,specularIntensityMap:Et,transmission:Ee,transmissionMap:L,thicknessMap:ae,gradientMap:H,opaque:S.transparent===!1&&S.blending===1&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:fe,alphaHash:ue,combine:S.combine,mapUv:Dt&&_(S.map.channel),aoMapUv:C&&_(S.aoMap.channel),lightMapUv:Rn&&_(S.lightMap.channel),bumpMapUv:nt&&_(S.bumpMap.channel),normalMapUv:it&&_(S.normalMap.channel),displacementMapUv:Ce&&_(S.displacementMap.channel),emissiveMapUv:Rt&&_(S.emissiveMap.channel),metalnessMapUv:Re&&_(S.metalnessMap.channel),roughnessMapUv:w&&_(S.roughnessMap.channel),anisotropyMapUv:ce&&_(S.anisotropyMap.channel),clearcoatMapUv:xe&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:De&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:ye&&_(S.sheenRoughnessMap.channel),specularMapUv:st&&_(S.specularMap.channel),specularColorMapUv:$e&&_(S.specularColorMap.channel),specularIntensityMapUv:Et&&_(S.specularIntensityMap.channel),transmissionMapUv:L&&_(S.transmissionMap.channel),thicknessMapUv:ae&&_(S.thicknessMap.channel),alphaMapUv:Z&&_(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(it||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!W.attributes.uv&&(Dt||Z),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Fe,skinning:V.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Nt,decodeVideoTexture:Dt&&S.map.isVideoTexture===!0&&tt.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:Rt&&S.emissiveMap.isVideoTexture===!0&&tt.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===2,flipSided:S.side===1,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qe&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&S.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return rn.vertexUv1s=c.has(1),rn.vertexUv2s=c.has(2),rn.vertexUv3s=c.has(3),c.clear(),rn}function m(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(M,S),T(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function T(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const M=p[S.type];let I;if(M){const q=Qn[M];I=ar.clone(q.uniforms)}else I=S.uniforms;return I}function R(S,M){let I;for(let q=0,V=h.length;q<V;q++){const F=h[q];if(F.cacheKey===M){I=F,++I.usedTimes;break}}return I===void 0&&(I=new Kg(s,M,S,r),h.push(I)),I}function E(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:U}}function n0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function i0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function xh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(u,d,f,p,_,g){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:_,group:g},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=_,m.group=g),e++,m}function o(u,d,f,p,_,g){const m=a(u,d,f,p,_,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function l(u,d,f,p,_,g){const m=a(u,d,f,p,_,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function c(u,d){t.length>1&&t.sort(u||i0),n.length>1&&n.sort(d||xh),i.length>1&&i.sort(d||xh)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function s0(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new vh,s.set(n,[a])):i>=r.length?(a=new vh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function r0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new we};break;case"SpotLight":t={position:new P,direction:new P,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function a0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let o0=0;function l0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function c0(s){const e=new r0,t=a0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const i=new P,r=new Ue,a=new Ue;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,p=0,_=0,g=0,m=0,b=0,T=0,y=0,R=0,E=0,A=0;c.sort(l0);for(let S=0,M=c.length;S<M;S++){const I=c[S],q=I.color,V=I.intensity,F=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=q.r*V,u+=q.g*V,d+=q.b*V;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],V);A++}else if(I.isDirectionalLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const $=I.shadow,k=t.get(I);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=I.shadow.matrix,b++}n.directional[f]=G,f++}else if(I.isSpotLight){const G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(q).multiplyScalar(V),G.distance=F,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;const $=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,$.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=$.matrix,I.castShadow){const k=t.get(I);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=W,y++}_++}else if(I.isRectAreaLight){const G=e.get(I);G.color.copy(q).multiplyScalar(V),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=G,g++}else if(I.isPointLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){const $=I.shadow,k=t.get(I);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=W,n.pointShadowMatrix[p]=I.shadow.matrix,T++}n.point[p]=G,p++}else if(I.isHemisphereLight){const G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(V),G.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[m]=G,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const U=n.hash;(U.directionalLength!==f||U.pointLength!==p||U.spotLength!==_||U.rectAreaLength!==g||U.hemiLength!==m||U.numDirectionalShadows!==b||U.numPointShadows!==T||U.numSpotShadows!==y||U.numSpotMaps!==R||U.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=y+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,U.directionalLength=f,U.pointLength=p,U.spotLength=_,U.rectAreaLength=g,U.hemiLength=m,U.numDirectionalShadows=b,U.numPointShadows=T,U.numSpotShadows=y,U.numSpotMaps=R,U.numLightProbes=A,n.version=o0++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0;const g=h.matrixWorldInverse;for(let m=0,b=c.length;m<b;m++){const T=c[m];if(T.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),u++}else if(T.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),f++}else if(T.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(T.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function yh(s){const e=new c0(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function h0(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new yh(s),e.set(i,[o])):r>=a.length?(o=new yh(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
}`;function f0(s,e,t){let n=new To;const i=new Ne,r=new Ne,a=new ft,o=new Vd({depthPacking:3201}),l=new Hd,c={},h=t.maxTextureSize,u={0:1,1:0,2:2},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Vt;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Pt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(E,A,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),q=s.state;q.setBlending(0),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const V=m!==3&&this.type===3,F=m===3&&this.type!==3;for(let W=0,G=E.length;W<G;W++){const $=E[W],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const ne=k.getFrameExtents();if(i.multiply(ne),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ne.x),i.x=r.x*ne.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ne.y),i.y=r.y*ne.y,k.mapSize.y=r.y)),k.map===null||V===!0||F===!0){const le=this.type!==3?{minFilter:1003,magFilter:1003}:{};k.map!==null&&k.map.dispose(),k.map=new Dn(i.x,i.y,le),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const de=k.getViewportCount();for(let le=0;le<de;le++){const Ie=k.getViewport(le);a.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),q.viewport(a),k.updateMatrices($,le),n=k.getFrustum(),y(A,U,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===3&&b(k,U),k.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(S,M,I)};function b(E,A){const U=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Dn(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,U,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,U,f,_,null)}function T(E,A,U,S){let M=null;const I=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)M=I;else if(M=U.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const q=M.uuid,V=A.uuid;let F=c[q];F===void 0&&(F={},c[q]=F);let W=F[V];W===void 0&&(W=M.clone(),F[V]=W,A.addEventListener("dispose",R)),M=W}if(M.visible=A.visible,M.wireframe=A.wireframe,S===3?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const q=s.properties.get(M);q.light=U}return M}function y(E,A,U,S,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===3)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);const V=e.update(E),F=E.material;if(Array.isArray(F)){const W=V.groups;for(let G=0,$=W.length;G<$;G++){const k=W[G],ne=F[k.materialIndex];if(ne&&ne.visible){const de=T(E,ne,S,M);E.onBeforeShadow(s,E,A,U,V,de,k),s.renderBufferDirect(U,null,V,de,E,k),E.onAfterShadow(s,E,A,U,V,de,k)}}}else if(F.visible){const W=T(E,F,S,M);E.onBeforeShadow(s,E,A,U,V,W,null),s.renderBufferDirect(U,null,V,W,E,null),E.onAfterShadow(s,E,A,U,V,W,null)}}const q=E.children;for(let V=0,F=q.length;V<F;V++)y(q[V],A,U,S,M)}function R(E){E.target.removeEventListener("dispose",R);for(const U in c){const S=c[U],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const p0={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function m0(s,e){function t(){let L=!1;const ae=new ft;let H=null;const Z=new ft(0,0,0,0);return{setMask:function(fe){H!==fe&&!L&&(s.colorMask(fe,fe,fe,fe),H=fe)},setLocked:function(fe){L=fe},setClear:function(fe,ue,qe,Nt,rn){rn===!0&&(fe*=Nt,ue*=Nt,qe*=Nt),ae.set(fe,ue,qe,Nt),Z.equals(ae)===!1&&(s.clearColor(fe,ue,qe,Nt),Z.copy(ae))},reset:function(){L=!1,H=null,Z.set(-1,0,0,0)}}}function n(){let L=!1,ae=!1,H=null,Z=null,fe=null;return{setReversed:function(ue){if(ae!==ue){const qe=e.get("EXT_clip_control");ae?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT);const Nt=fe;fe=null,this.setClear(Nt)}ae=ue},getReversed:function(){return ae},setTest:function(ue){ue?ie(s.DEPTH_TEST):Fe(s.DEPTH_TEST)},setMask:function(ue){H!==ue&&!L&&(s.depthMask(ue),H=ue)},setFunc:function(ue){if(ae&&(ue=p0[ue]),Z!==ue){switch(ue){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=ue}},setLocked:function(ue){L=ue},setClear:function(ue){fe!==ue&&(ae&&(ue=1-ue),s.clearDepth(ue),fe=ue)},reset:function(){L=!1,H=null,Z=null,fe=null,ae=!1}}}function i(){let L=!1,ae=null,H=null,Z=null,fe=null,ue=null,qe=null,Nt=null,rn=null;return{setTest:function(St){L||(St?ie(s.STENCIL_TEST):Fe(s.STENCIL_TEST))},setMask:function(St){ae!==St&&!L&&(s.stencilMask(St),ae=St)},setFunc:function(St,Hn,xi){(H!==St||Z!==Hn||fe!==xi)&&(s.stencilFunc(St,Hn,xi),H=St,Z=Hn,fe=xi)},setOp:function(St,Hn,xi){(ue!==St||qe!==Hn||Nt!==xi)&&(s.stencilOp(St,Hn,xi),ue=St,qe=Hn,Nt=xi)},setLocked:function(St){L=St},setClear:function(St){rn!==St&&(s.clearStencil(St),rn=St)},reset:function(){L=!1,ae=null,H=null,Z=null,fe=null,ue=null,qe=null,Nt=null,rn=null}}}const r=new t,a=new n,o=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,b=null,T=null,y=null,R=null,E=null,A=new we(0,0,0),U=0,S=!1,M=null,I=null,q=null,V=null,F=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,$=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=$>=2);let ne=null,de={};const le=s.getParameter(s.SCISSOR_BOX),Ie=s.getParameter(s.VIEWPORT),Ye=new ft().fromArray(le),X=new ft().fromArray(Ie);function ee(L,ae,H,Z){const fe=new Uint8Array(4),ue=s.createTexture();s.bindTexture(L,ue),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qe=0;qe<H;qe++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(ae,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(ae+qe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return ue}const pe={};pe[s.TEXTURE_2D]=ee(s.TEXTURE_2D,s.TEXTURE_2D,1),pe[s.TEXTURE_CUBE_MAP]=ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[s.TEXTURE_2D_ARRAY]=ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pe[s.TEXTURE_3D]=ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(s.DEPTH_TEST),a.setFunc(3),nt(!1),it(1),ie(s.CULL_FACE),C(0);function ie(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Fe(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Ve(L,ae){return u[L]!==ae?(s.bindFramebuffer(L,ae),u[L]=ae,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ae),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ae),!0):!1}function Qe(L,ae){let H=f,Z=!1;if(L){H=d.get(ae),H===void 0&&(H=[],d.set(ae,H));const fe=L.textures;if(H.length!==fe.length||H[0]!==s.COLOR_ATTACHMENT0){for(let ue=0,qe=fe.length;ue<qe;ue++)H[ue]=s.COLOR_ATTACHMENT0+ue;H.length=fe.length,Z=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,Z=!0);Z&&s.drawBuffers(H)}function Dt(L){return p!==L?(s.useProgram(L),p=L,!0):!1}const lt={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};lt[103]=s.MIN,lt[104]=s.MAX;const Ft={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function C(L,ae,H,Z,fe,ue,qe,Nt,rn,St){if(L===0){_===!0&&(Fe(s.BLEND),_=!1);return}if(_===!1&&(ie(s.BLEND),_=!0),L!==5){if(L!==g||St!==S){if((m!==100||y!==100)&&(s.blendEquation(s.FUNC_ADD),m=100,y=100),St)switch(L){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}b=null,T=null,R=null,E=null,A.set(0,0,0),U=0,g=L,S=St}return}fe=fe||ae,ue=ue||H,qe=qe||Z,(ae!==m||fe!==y)&&(s.blendEquationSeparate(lt[ae],lt[fe]),m=ae,y=fe),(H!==b||Z!==T||ue!==R||qe!==E)&&(s.blendFuncSeparate(Ft[H],Ft[Z],Ft[ue],Ft[qe]),b=H,T=Z,R=ue,E=qe),(Nt.equals(A)===!1||rn!==U)&&(s.blendColor(Nt.r,Nt.g,Nt.b,rn),A.copy(Nt),U=rn),g=L,S=!1}function Rn(L,ae){L.side===2?Fe(s.CULL_FACE):ie(s.CULL_FACE);let H=L.side===1;ae&&(H=!H),nt(H),L.blending===1&&L.transparent===!1?C(0):C(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const Z=L.stencilWrite;o.setTest(Z),Z&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Rt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):Fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function nt(L){M!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),M=L)}function it(L){L!==0?(ie(s.CULL_FACE),L!==I&&(L===1?s.cullFace(s.BACK):L===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Fe(s.CULL_FACE),I=L}function Ce(L){L!==q&&(G&&s.lineWidth(L),q=L)}function Rt(L,ae,H){L?(ie(s.POLYGON_OFFSET_FILL),(V!==ae||F!==H)&&(s.polygonOffset(ae,H),V=ae,F=H)):Fe(s.POLYGON_OFFSET_FILL)}function Re(L){L?ie(s.SCISSOR_TEST):Fe(s.SCISSOR_TEST)}function w(L){L===void 0&&(L=s.TEXTURE0+W-1),ne!==L&&(s.activeTexture(L),ne=L)}function x(L,ae,H){H===void 0&&(ne===null?H=s.TEXTURE0+W-1:H=ne);let Z=de[H];Z===void 0&&(Z={type:void 0,texture:void 0},de[H]=Z),(Z.type!==L||Z.texture!==ae)&&(ne!==H&&(s.activeTexture(H),ne=H),s.bindTexture(L,ae||pe[L]),Z.type=L,Z.texture=ae)}function B(){const L=de[ne];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ce(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ct(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function De(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Oe(L){Ye.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Ye.copy(L))}function ye(L){X.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function st(L,ae){let H=c.get(ae);H===void 0&&(H=new WeakMap,c.set(ae,H));let Z=H.get(L);Z===void 0&&(Z=s.getUniformBlockIndex(ae,L.name),H.set(L,Z))}function $e(L,ae){const Z=c.get(ae).get(L);l.get(ae)!==Z&&(s.uniformBlockBinding(ae,Z,L.__bindingPointIndex),l.set(ae,Z))}function Et(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ne=null,de={},u={},d=new WeakMap,f=[],p=null,_=!1,g=null,m=null,b=null,T=null,y=null,R=null,E=null,A=new we(0,0,0),U=0,S=!1,M=null,I=null,q=null,V=null,F=null,Ye.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Fe,bindFramebuffer:Ve,drawBuffers:Qe,useProgram:Dt,setBlending:C,setMaterial:Rn,setFlipSided:nt,setCullFace:it,setLineWidth:Ce,setPolygonOffset:Rt,setScissorTest:Re,activeTexture:w,bindTexture:x,unbindTexture:B,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:ve,texImage3D:De,updateUBOMapping:st,uniformBlockBinding:$e,texStorage2D:ct,texStorage3D:te,texSubImage2D:j,texSubImage3D:Ee,compressedTexSubImage2D:ce,compressedTexSubImage3D:xe,scissor:Oe,viewport:ye,reset:Et}}function g0(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,x){return f?new OffscreenCanvas(w,x):er("canvas")}function _(w,x,B){let Y=1;const K=Re(w);if((K.width>B||K.height>B)&&(Y=B/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const j=Math.floor(Y*K.width),Ee=Math.floor(Y*K.height);u===void 0&&(u=p(j,Ee));const ce=x?p(j,Ee):u;return ce.width=j,ce.height=Ee,ce.getContext("2d").drawImage(w,0,0,j,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+j+"x"+Ee+")."),ce}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),w;return w}function g(w){return w.generateMipmaps}function m(w){s.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(w,x,B,Y,K=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let j=x;if(x===s.RED&&(B===s.FLOAT&&(j=s.R32F),B===s.HALF_FLOAT&&(j=s.R16F),B===s.UNSIGNED_BYTE&&(j=s.R8)),x===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.R8UI),B===s.UNSIGNED_SHORT&&(j=s.R16UI),B===s.UNSIGNED_INT&&(j=s.R32UI),B===s.BYTE&&(j=s.R8I),B===s.SHORT&&(j=s.R16I),B===s.INT&&(j=s.R32I)),x===s.RG&&(B===s.FLOAT&&(j=s.RG32F),B===s.HALF_FLOAT&&(j=s.RG16F),B===s.UNSIGNED_BYTE&&(j=s.RG8)),x===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RG8UI),B===s.UNSIGNED_SHORT&&(j=s.RG16UI),B===s.UNSIGNED_INT&&(j=s.RG32UI),B===s.BYTE&&(j=s.RG8I),B===s.SHORT&&(j=s.RG16I),B===s.INT&&(j=s.RG32I)),x===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGB8UI),B===s.UNSIGNED_SHORT&&(j=s.RGB16UI),B===s.UNSIGNED_INT&&(j=s.RGB32UI),B===s.BYTE&&(j=s.RGB8I),B===s.SHORT&&(j=s.RGB16I),B===s.INT&&(j=s.RGB32I)),x===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),B===s.UNSIGNED_INT&&(j=s.RGBA32UI),B===s.BYTE&&(j=s.RGBA8I),B===s.SHORT&&(j=s.RGBA16I),B===s.INT&&(j=s.RGBA32I)),x===s.RGB&&B===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),x===s.RGBA){const Ee=K?Dr:tt.getTransfer(Y);B===s.FLOAT&&(j=s.RGBA32F),B===s.HALF_FLOAT&&(j=s.RGBA16F),B===s.UNSIGNED_BYTE&&(j=Ee===vt?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function y(w,x){let B;return w?x===null||x===1014||x===1020?B=s.DEPTH24_STENCIL8:x===1015?B=s.DEPTH32F_STENCIL8:x===1012&&(B=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===1014||x===1020?B=s.DEPTH_COMPONENT24:x===1015?B=s.DEPTH_COMPONENT32F:x===1012&&(B=s.DEPTH_COMPONENT16),B}function R(w,x){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==1003&&w.minFilter!==1006?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function E(w){const x=w.target;x.removeEventListener("dispose",E),U(x),x.isVideoTexture&&h.delete(x)}function A(w){const x=w.target;x.removeEventListener("dispose",A),M(x)}function U(w){const x=n.get(w);if(x.__webglInit===void 0)return;const B=w.source,Y=d.get(B);if(Y){const K=Y[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&S(w),Object.keys(Y).length===0&&d.delete(B)}n.remove(w)}function S(w){const x=n.get(w);s.deleteTexture(x.__webglTexture);const B=w.source,Y=d.get(B);delete Y[x.__cacheKey],a.memory.textures--}function M(w){const x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let K=0;K<x.__webglFramebuffer[Y].length;K++)s.deleteFramebuffer(x.__webglFramebuffer[Y][K]);else s.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)s.deleteFramebuffer(x.__webglFramebuffer[Y]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const B=w.textures;for(let Y=0,K=B.length;Y<K;Y++){const j=n.get(B[Y]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(B[Y])}n.remove(w)}let I=0;function q(){I=0}function V(){const w=I;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),I+=1,w}function F(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function W(w,x){const B=n.get(w);if(w.isVideoTexture&&Ce(w),w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){const Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,w,x);return}}t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+x)}function G(w,x){const B=n.get(w);if(w.version>0&&B.__version!==w.version){X(B,w,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+x)}function $(w,x){const B=n.get(w);if(w.version>0&&B.__version!==w.version){X(B,w,x);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+x)}function k(w,x){const B=n.get(w);if(w.version>0&&B.__version!==w.version){ee(B,w,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+x)}const ne={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},de={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},le={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function Ie(w,x){if(x.type===1015&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===1006||x.magFilter===1007||x.magFilter===1005||x.magFilter===1008||x.minFilter===1006||x.minFilter===1007||x.minFilter===1005||x.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,ne[x.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,ne[x.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,ne[x.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,de[x.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,de[x.minFilter]),x.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,le[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===1003||x.minFilter!==1005&&x.minFilter!==1008||x.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");s.texParameterf(w,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ye(w,x){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",E));const Y=x.source;let K=d.get(Y);K===void 0&&(K={},d.set(Y,K));const j=F(x);if(j!==w.__cacheKey){K[j]===void 0&&(K[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[j].usedTimes++;const Ee=K[w.__cacheKey];Ee!==void 0&&(K[w.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(x)),w.__cacheKey=j,w.__webglTexture=K[j].texture}return B}function X(w,x,B){let Y=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=s.TEXTURE_3D);const K=Ye(w,x),j=x.source;t.bindTexture(Y,w.__webglTexture,s.TEXTURE0+B);const Ee=n.get(j);if(j.version!==Ee.__version||K===!0){t.activeTexture(s.TEXTURE0+B);const ce=tt.getPrimaries(tt.workingColorSpace),xe=x.colorSpace===""?null:tt.getPrimaries(x.colorSpace),ct=x.colorSpace===""||ce===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let te=_(x.image,!1,i.maxTextureSize);te=Rt(x,te);const ve=r.convert(x.format,x.colorSpace),De=r.convert(x.type);let Oe=T(x.internalFormat,ve,De,x.colorSpace,x.isVideoTexture);Ie(Y,x);let ye;const st=x.mipmaps,$e=x.isVideoTexture!==!0,Et=Ee.__version===void 0||K===!0,L=j.dataReady,ae=R(x,te);if(x.isDepthTexture)Oe=y(x.format===1027,x.type),Et&&($e?t.texStorage2D(s.TEXTURE_2D,1,Oe,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,Oe,te.width,te.height,0,ve,De,null));else if(x.isDataTexture)if(st.length>0){$e&&Et&&t.texStorage2D(s.TEXTURE_2D,ae,Oe,st[0].width,st[0].height);for(let H=0,Z=st.length;H<Z;H++)ye=st[H],$e?L&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,ye.width,ye.height,ve,De,ye.data):t.texImage2D(s.TEXTURE_2D,H,Oe,ye.width,ye.height,0,ve,De,ye.data);x.generateMipmaps=!1}else $e?(Et&&t.texStorage2D(s.TEXTURE_2D,ae,Oe,te.width,te.height),L&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,te.width,te.height,ve,De,te.data)):t.texImage2D(s.TEXTURE_2D,0,Oe,te.width,te.height,0,ve,De,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){$e&&Et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,Oe,st[0].width,st[0].height,te.depth);for(let H=0,Z=st.length;H<Z;H++)if(ye=st[H],x.format!==1023)if(ve!==null)if($e){if(L)if(x.layerUpdates.size>0){const fe=qc(ye.width,ye.height,x.format,x.type);for(const ue of x.layerUpdates){const qe=ye.data.subarray(ue*fe/ye.data.BYTES_PER_ELEMENT,(ue+1)*fe/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,ue,ye.width,ye.height,1,ve,qe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ye.width,ye.height,te.depth,ve,ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,H,Oe,ye.width,ye.height,te.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?L&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ye.width,ye.height,te.depth,ve,De,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,H,Oe,ye.width,ye.height,te.depth,0,ve,De,ye.data)}else{$e&&Et&&t.texStorage2D(s.TEXTURE_2D,ae,Oe,st[0].width,st[0].height);for(let H=0,Z=st.length;H<Z;H++)ye=st[H],x.format!==1023?ve!==null?$e?L&&t.compressedTexSubImage2D(s.TEXTURE_2D,H,0,0,ye.width,ye.height,ve,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,H,Oe,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?L&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,ye.width,ye.height,ve,De,ye.data):t.texImage2D(s.TEXTURE_2D,H,Oe,ye.width,ye.height,0,ve,De,ye.data)}else if(x.isDataArrayTexture)if($e){if(Et&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ae,Oe,te.width,te.height,te.depth),L)if(x.layerUpdates.size>0){const H=qc(te.width,te.height,x.format,x.type);for(const Z of x.layerUpdates){const fe=te.data.subarray(Z*H/te.data.BYTES_PER_ELEMENT,(Z+1)*H/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,te.width,te.height,1,ve,De,fe)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ve,De,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,te.width,te.height,te.depth,0,ve,De,te.data);else if(x.isData3DTexture)$e?(Et&&t.texStorage3D(s.TEXTURE_3D,ae,Oe,te.width,te.height,te.depth),L&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ve,De,te.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,te.width,te.height,te.depth,0,ve,De,te.data);else if(x.isFramebufferTexture){if(Et)if($e)t.texStorage2D(s.TEXTURE_2D,ae,Oe,te.width,te.height);else{let H=te.width,Z=te.height;for(let fe=0;fe<ae;fe++)t.texImage2D(s.TEXTURE_2D,fe,Oe,H,Z,0,ve,De,null),H>>=1,Z>>=1}}else if(st.length>0){if($e&&Et){const H=Re(st[0]);t.texStorage2D(s.TEXTURE_2D,ae,Oe,H.width,H.height)}for(let H=0,Z=st.length;H<Z;H++)ye=st[H],$e?L&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,ve,De,ye):t.texImage2D(s.TEXTURE_2D,H,Oe,ve,De,ye);x.generateMipmaps=!1}else if($e){if(Et){const H=Re(te);t.texStorage2D(s.TEXTURE_2D,ae,Oe,H.width,H.height)}L&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ve,De,te)}else t.texImage2D(s.TEXTURE_2D,0,Oe,ve,De,te);g(x)&&m(Y),Ee.__version=j.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ee(w,x,B){if(x.image.length!==6)return;const Y=Ye(w,x),K=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+B);const j=n.get(K);if(K.version!==j.__version||Y===!0){t.activeTexture(s.TEXTURE0+B);const Ee=tt.getPrimaries(tt.workingColorSpace),ce=x.colorSpace===""?null:tt.getPrimaries(x.colorSpace),xe=x.colorSpace===""||Ee===ce?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);const ct=x.isCompressedTexture||x.image[0].isCompressedTexture,te=x.image[0]&&x.image[0].isDataTexture,ve=[];for(let Z=0;Z<6;Z++)!ct&&!te?ve[Z]=_(x.image[Z],!0,i.maxCubemapSize):ve[Z]=te?x.image[Z].image:x.image[Z],ve[Z]=Rt(x,ve[Z]);const De=ve[0],Oe=r.convert(x.format,x.colorSpace),ye=r.convert(x.type),st=T(x.internalFormat,Oe,ye,x.colorSpace),$e=x.isVideoTexture!==!0,Et=j.__version===void 0||Y===!0,L=K.dataReady;let ae=R(x,De);Ie(s.TEXTURE_CUBE_MAP,x);let H;if(ct){$e&&Et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,st,De.width,De.height);for(let Z=0;Z<6;Z++){H=ve[Z].mipmaps;for(let fe=0;fe<H.length;fe++){const ue=H[fe];x.format!==1023?Oe!==null?$e?L&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,0,0,ue.width,ue.height,Oe,ue.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,st,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,0,0,ue.width,ue.height,Oe,ye,ue.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe,st,ue.width,ue.height,0,Oe,ye,ue.data)}}}else{if(H=x.mipmaps,$e&&Et){H.length>0&&ae++;const Z=Re(ve[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,st,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(te){$e?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ve[Z].width,ve[Z].height,Oe,ye,ve[Z].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,st,ve[Z].width,ve[Z].height,0,Oe,ye,ve[Z].data);for(let fe=0;fe<H.length;fe++){const qe=H[fe].image[Z].image;$e?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,0,0,qe.width,qe.height,Oe,ye,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,st,qe.width,qe.height,0,Oe,ye,qe.data)}}else{$e?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Oe,ye,ve[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,st,Oe,ye,ve[Z]);for(let fe=0;fe<H.length;fe++){const ue=H[fe];$e?L&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,0,0,Oe,ye,ue.image[Z]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,fe+1,st,Oe,ye,ue.image[Z])}}}g(x)&&m(s.TEXTURE_CUBE_MAP),j.__version=K.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function pe(w,x,B,Y,K,j){const Ee=r.convert(B.format,B.colorSpace),ce=r.convert(B.type),xe=T(B.internalFormat,Ee,ce,B.colorSpace),ct=n.get(x),te=n.get(B);if(te.__renderTarget=x,!ct.__hasExternalTextures){const ve=Math.max(1,x.width>>j),De=Math.max(1,x.height>>j);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?t.texImage3D(K,j,xe,ve,De,x.depth,0,Ee,ce,null):t.texImage2D(K,j,xe,ve,De,0,Ee,ce,null)}t.bindFramebuffer(s.FRAMEBUFFER,w),it(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,K,te.__webglTexture,0,nt(x)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,K,te.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(w,x,B){if(s.bindRenderbuffer(s.RENDERBUFFER,w),x.depthBuffer){const Y=x.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,j=y(x.stencilBuffer,K),Ee=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=nt(x);it(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ce,j,x.width,x.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,j,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,j,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,w)}else{const Y=x.textures;for(let K=0;K<Y.length;K++){const j=Y[K],Ee=r.convert(j.format,j.colorSpace),ce=r.convert(j.type),xe=T(j.internalFormat,Ee,ce,j.colorSpace),ct=nt(x);B&&it(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,xe,x.width,x.height):it(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,xe,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,xe,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Fe(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W(x.depthTexture,0);const K=Y.__webglTexture,j=nt(x);if(x.depthTexture.format===1026)it(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(x.depthTexture.format===1027)it(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ve(w){const x=n.get(w),B=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const Y=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Y}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Fe(x.__webglFramebuffer,w)}else if(B){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=s.createRenderbuffer(),ie(x.__webglDepthbuffer[Y],w,!1);else{const K=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,j)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),ie(x.__webglDepthbuffer,w,!1);else{const Y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,K)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(w,x,B){const Y=n.get(w);x!==void 0&&pe(Y.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Ve(w)}function Dt(w){const x=w.texture,B=n.get(w),Y=n.get(x);w.addEventListener("dispose",A);const K=w.textures,j=w.isWebGLCubeRenderTarget===!0,Ee=K.length>1;if(Ee||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=x.version,a.memory.textures++),j){B.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[ce]=[];for(let xe=0;xe<x.mipmaps.length;xe++)B.__webglFramebuffer[ce][xe]=s.createFramebuffer()}else B.__webglFramebuffer[ce]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let ce=0;ce<x.mipmaps.length;ce++)B.__webglFramebuffer[ce]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let ce=0,xe=K.length;ce<xe;ce++){const ct=n.get(K[ce]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&it(w)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ce=0;ce<K.length;ce++){const xe=K[ce];B.__webglColorRenderbuffer[ce]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[ce]);const ct=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),ve=T(xe.internalFormat,ct,te,xe.colorSpace,w.isXRRenderTarget===!0),De=nt(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,De,ve,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ce,s.RENDERBUFFER,B.__webglColorRenderbuffer[ce])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),ie(B.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,x);for(let ce=0;ce<6;ce++)if(x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)pe(B.__webglFramebuffer[ce][xe],w,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,xe);else pe(B.__webglFramebuffer[ce],w,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(x)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ce=0,xe=K.length;ce<xe;ce++){const ct=K[ce],te=n.get(ct);t.bindTexture(s.TEXTURE_2D,te.__webglTexture),Ie(s.TEXTURE_2D,ct),pe(B.__webglFramebuffer,w,ct,s.COLOR_ATTACHMENT0+ce,s.TEXTURE_2D,0),g(ct)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let ce=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ce=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ce,Y.__webglTexture),Ie(ce,x),x.mipmaps&&x.mipmaps.length>0)for(let xe=0;xe<x.mipmaps.length;xe++)pe(B.__webglFramebuffer[xe],w,x,s.COLOR_ATTACHMENT0,ce,xe);else pe(B.__webglFramebuffer,w,x,s.COLOR_ATTACHMENT0,ce,0);g(x)&&m(ce),t.unbindTexture()}w.depthBuffer&&Ve(w)}function lt(w){const x=w.textures;for(let B=0,Y=x.length;B<Y;B++){const K=x[B];if(g(K)){const j=b(w),Ee=n.get(K).__webglTexture;t.bindTexture(j,Ee),m(j),t.unbindTexture()}}}const Ft=[],C=[];function Rn(w){if(w.samples>0){if(it(w)===!1){const x=w.textures,B=w.width,Y=w.height;let K=s.COLOR_BUFFER_BIT;const j=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(w),ce=x.length>1;if(ce)for(let xe=0;xe<x.length;xe++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let xe=0;xe<x.length;xe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),ce){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[xe]);const ct=n.get(x[xe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ct,0)}s.blitFramebuffer(0,0,B,Y,0,0,B,Y,K,s.NEAREST),l===!0&&(Ft.length=0,C.length=0,Ft.push(s.COLOR_ATTACHMENT0+xe),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ft.push(j),C.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,C)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ft))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ce)for(let xe=0;xe<x.length;xe++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[xe]);const ct=n.get(x[xe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xe,s.TEXTURE_2D,ct,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function nt(w){return Math.min(i.maxSamples,w.samples)}function it(w){const x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ce(w){const x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Rt(w,x){const B=w.colorSpace,Y=w.format,K=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==an&&B!==""&&(tt.getTransfer(B)===vt?(Y!==1023||K!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function Re(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=q,this.setTexture2D=W,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=Qe,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=Rn,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=it}function _0(s,e){function t(n,i=""){let r;const a=tt.getTransfer(i);if(n===1009)return s.UNSIGNED_BYTE;if(n===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return s.BYTE;if(n===1011)return s.SHORT;if(n===1012)return s.UNSIGNED_SHORT;if(n===1013)return s.INT;if(n===1014)return s.UNSIGNED_INT;if(n===1015)return s.FLOAT;if(n===1016)return s.HALF_FLOAT;if(n===1021)return s.ALPHA;if(n===1022)return s.RGB;if(n===1023)return s.RGBA;if(n===1024)return s.LUMINANCE;if(n===1025)return s.LUMINANCE_ALPHA;if(n===1026)return s.DEPTH_COMPONENT;if(n===1027)return s.DEPTH_STENCIL;if(n===1028)return s.RED;if(n===1029)return s.RED_INTEGER;if(n===1030)return s.RG;if(n===1031)return s.RG_INTEGER;if(n===1033)return s.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const x0={type:"move"};class Wo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const v0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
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

}`;class M0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Gt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Kt({vertexShader:v0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b0 extends Ni{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const _=new M0,g=t.getContextAttributes();let m=null,b=null;const T=[],y=[],R=new Ne;let E=null;const A=new cn;A.viewport=new ft;const U=new cn;U.viewport=new ft;const S=[A,U],M=new cf;let I=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ee=T[X];return ee===void 0&&(ee=new Wo,T[X]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(X){let ee=T[X];return ee===void 0&&(ee=new Wo,T[X]=ee),ee.getGripSpace()},this.getHand=function(X){let ee=T[X];return ee===void 0&&(ee=new Wo,T[X]=ee),ee.getHandSpace()};function V(X){const ee=y.indexOf(X.inputSource);if(ee===-1)return;const pe=T[ee];pe!==void 0&&(pe.update(X.inputSource,X.frame,c||a),pe.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",W);for(let X=0;X<T.length;X++){const ee=y[X];ee!==null&&(y[X]=null,T[X].disconnect(ee))}I=null,q=null,_.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,b=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",F),i.addEventListener("inputsourceschange",W),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let pe=null,ie=null,Fe=null;g.depth&&(Fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=g.stencil?1027:1026,ie=g.stencil?1020:1014);const Ve={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Ve),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Dn(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Nc(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,pe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Dn(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ye.setContext(i),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(X){for(let ee=0;ee<X.removed.length;ee++){const pe=X.removed[ee],ie=y.indexOf(pe);ie>=0&&(y[ie]=null,T[ie].disconnect(pe))}for(let ee=0;ee<X.added.length;ee++){const pe=X.added[ee];let ie=y.indexOf(pe);if(ie===-1){for(let Ve=0;Ve<T.length;Ve++)if(Ve>=y.length){y.push(pe),ie=Ve;break}else if(y[Ve]===null){y[Ve]=pe,ie=Ve;break}if(ie===-1)break}const Fe=T[ie];Fe&&Fe.connect(pe)}}const G=new P,$=new P;function k(X,ee,pe){G.setFromMatrixPosition(ee.matrixWorld),$.setFromMatrixPosition(pe.matrixWorld);const ie=G.distanceTo($),Fe=ee.projectionMatrix.elements,Ve=pe.projectionMatrix.elements,Qe=Fe[14]/(Fe[10]-1),Dt=Fe[14]/(Fe[10]+1),lt=(Fe[9]+1)/Fe[5],Ft=(Fe[9]-1)/Fe[5],C=(Fe[8]-1)/Fe[0],Rn=(Ve[8]+1)/Ve[0],nt=Qe*C,it=Qe*Rn,Ce=ie/(-C+Rn),Rt=Ce*-C;if(ee.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Rt),X.translateZ(Ce),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Fe[10]===-1)X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Re=Qe+Ce,w=Dt+Ce,x=nt-Rt,B=it+(ie-Rt),Y=lt*Dt/w*Re,K=Ft*Dt/w*Re;X.projectionMatrix.makePerspective(x,B,Y,K,Re,w),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ne(X,ee){ee===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ee.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ee=X.near,pe=X.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(pe=_.depthFar)),M.near=U.near=A.near=ee,M.far=U.far=A.far=pe,(I!==M.near||q!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,q=M.far),A.layers.mask=X.layers.mask|2,U.layers.mask=X.layers.mask|4,M.layers.mask=A.layers.mask|U.layers.mask;const ie=X.parent,Fe=M.cameras;ne(M,ie);for(let Ve=0;Ve<Fe.length;Ve++)ne(Fe[Ve],ie);Fe.length===2?k(M,A,U):M.projectionMatrix.copy(A.projectionMatrix),de(X,M,ie)};function de(X,ee,pe){pe===null?X.matrix.copy(ee.matrixWorld):(X.matrix.copy(pe.matrixWorld),X.matrix.invert(),X.matrix.multiply(ee.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ee.projectionMatrix),X.projectionMatrixInverse.copy(ee.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=rs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let le=null;function Ie(X,ee){if(h=ee.getViewerPose(c||a),p=ee,h!==null){const pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let ie=!1;pe.length!==M.cameras.length&&(M.cameras.length=0,ie=!0);for(let Ve=0;Ve<pe.length;Ve++){const Qe=pe[Ve];let Dt=null;if(f!==null)Dt=f.getViewport(Qe);else{const Ft=u.getViewSubImage(d,Qe);Dt=Ft.viewport,Ve===0&&(e.setRenderTargetTextures(b,Ft.colorTexture,d.ignoreDepthValues?void 0:Ft.depthStencilTexture),e.setRenderTarget(b))}let lt=S[Ve];lt===void 0&&(lt=new cn,lt.layers.enable(Ve),lt.viewport=new ft,S[Ve]=lt),lt.matrix.fromArray(Qe.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Qe.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),Ve===0&&(M.matrix.copy(lt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ie===!0&&M.cameras.push(lt)}const Fe=i.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){const Ve=u.getDepthInformation(pe[0]);Ve&&Ve.isValid&&Ve.texture&&_.init(e,Ve,i.renderState)}}for(let pe=0;pe<T.length;pe++){const ie=y[pe],Fe=T[pe];ie!==null&&Fe!==void 0&&Fe.update(ie,ee,c||a)}le&&le(X,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}const Ye=new jc;Ye.setAnimationLoop(Ie),this.setAnimationLoop=function(X){le=X},this.dispose=function(){}}}const Hi=new jn,S0=new Ue;function T0(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,uc(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,b,T,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===1&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===1&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const b=e.get(m),T=b.envMap,y=b.envMapRotation;T&&(g.envMap.value=T,Hi.copy(y),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),g.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(Hi)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){const b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function w0(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){const y=T.program;n.uniformBlockBinding(b,y)}function c(b,T){let y=i[b.id];y===void 0&&(p(b),y=h(b),i[b.id]=y,b.addEventListener("dispose",g));const R=T.program;n.updateUBOMapping(b,R);const E=e.render.frame;r[b.id]!==E&&(d(b),r[b.id]=E)}function h(b){const T=u();b.__bindingPointIndex=T;const y=s.createBuffer(),R=b.__size,E=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,R,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const T=i[b.id],y=b.uniforms,R=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let E=0,A=y.length;E<A;E++){const U=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,M=U.length;S<M;S++){const I=U[S];if(f(I,E,S,R)===!0){const q=I.__offset,V=Array.isArray(I.value)?I.value:[I.value];let F=0;for(let W=0;W<V.length;W++){const G=V[W],$=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,q+F,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,F),F+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,q,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,T,y,R){const E=b.value,A=T+"_"+y;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{const U=R[A];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return R[A]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function p(b){const T=b.uniforms;let y=0;const R=16;for(let A=0,U=T.length;A<U;A++){const S=Array.isArray(T[A])?T[A]:[T[A]];for(let M=0,I=S.length;M<I;M++){const q=S[M],V=Array.isArray(q.value)?q.value:[q.value];for(let F=0,W=V.length;F<W;F++){const G=V[F],$=_(G),k=y%R,ne=k%$.boundary,de=k+ne;y+=ne,de!==0&&R-de<$.storage&&(y+=R-de),q.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=y,y+=$.storage}}}const E=y%R;return E>0&&(y+=R-E),b.__size=y,b.__cache={},this}function _(b){const T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function g(b){const T=b.target;T.removeEventListener("dispose",g);const y=a.indexOf(T.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function m(){for(const b in i)s.deleteBuffer(i[b]);a=[],i={},r={}}return{bind:l,update:c,dispose:m}}class E0{constructor(e={}){const{canvas:t=ad(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,m=null;const b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=0,this.toneMappingExposure=1;const y=this;let R=!1,E=0,A=0,U=null,S=-1,M=null;const I=new ft,q=new ft;let V=null;const F=new we(0);let W=0,G=t.width,$=t.height,k=1,ne=null,de=null;const le=new ft(0,0,G,$),Ie=new ft(0,0,G,$);let Ye=!1;const X=new To;let ee=!1,pe=!1;this.transmissionResolutionScale=1;const ie=new Ue,Fe=new Ue,Ve=new P,Qe=new ft,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function Ft(){return U===null?k:1}let C=n;function Rn(v,D){return t.getContext(v,D)}try{const v={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r172"),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",ue,!1),C===null){const D="webgl2";if(C=Rn(D,v),C===null)throw Rn(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let nt,it,Ce,Rt,Re,w,x,B,Y,K,j,Ee,ce,xe,ct,te,ve,De,Oe,ye,st,$e,Et,L;function ae(){nt=new Um(C),nt.init(),$e=new _0(C,nt),it=new Cm(C,nt,e,$e),Ce=new m0(C,nt),it.reverseDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),Rt=new Bm(C),Re=new n0,w=new g0(C,nt,Ce,Re,it,$e,Rt),x=new Im(y),B=new Nm(y),Y=new wf(C),Et=new Am(C,Y),K=new Fm(C,Y,Rt,Et),j=new zm(C,K,Y,Rt),Oe=new Om(C,it,w),te=new Pm(Re),Ee=new t0(y,x,B,nt,it,Et,te),ce=new T0(y,Re),xe=new s0,ct=new h0(nt),De=new Em(y,x,B,Ce,j,f,l),ve=new f0(y,j,it),L=new w0(C,Rt,it,Ce),ye=new Rm(C,nt,Rt),st=new km(C,nt,Rt),Rt.programs=Ee.programs,y.capabilities=it,y.extensions=nt,y.properties=Re,y.renderLists=xe,y.shadowMap=ve,y.state=Ce,y.info=Rt}ae();const H=new b0(y,C);this.xr=H,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const v=nt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){const v=nt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(v){v!==void 0&&(k=v,this.setSize(G,$,!1))},this.getSize=function(v){return v.set(G,$)},this.setSize=function(v,D,O=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=v,$=D,t.width=Math.floor(v*k),t.height=Math.floor(D*k),O===!0&&(t.style.width=v+"px",t.style.height=D+"px"),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(G*k,$*k).floor()},this.setDrawingBufferSize=function(v,D,O){G=v,$=D,k=O,t.width=Math.floor(v*O),t.height=Math.floor(D*O),this.setViewport(0,0,v,D)},this.getCurrentViewport=function(v){return v.copy(I)},this.getViewport=function(v){return v.copy(le)},this.setViewport=function(v,D,O,z){v.isVector4?le.set(v.x,v.y,v.z,v.w):le.set(v,D,O,z),Ce.viewport(I.copy(le).multiplyScalar(k).round())},this.getScissor=function(v){return v.copy(Ie)},this.setScissor=function(v,D,O,z){v.isVector4?Ie.set(v.x,v.y,v.z,v.w):Ie.set(v,D,O,z),Ce.scissor(q.copy(Ie).multiplyScalar(k).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(v){Ce.setScissorTest(Ye=v)},this.setOpaqueSort=function(v){ne=v},this.setTransparentSort=function(v){de=v},this.getClearColor=function(v){return v.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(v=!0,D=!0,O=!0){let z=0;if(v){let N=!1;if(U!==null){const J=U.texture.format;N=J===1033||J===1031||J===1029}if(N){const J=U.texture.type,oe=J===1009||J===1014||J===1012||J===1020||J===1017||J===1018,_e=De.getClearColor(),Me=De.getClearAlpha(),ze=_e.r,He=_e.g,Pe=_e.b;oe?(p[0]=ze,p[1]=He,p[2]=Pe,p[3]=Me,C.clearBufferuiv(C.COLOR,0,p)):(_[0]=ze,_[1]=He,_[2]=Pe,_[3]=Me,C.clearBufferiv(C.COLOR,0,_))}else z|=C.COLOR_BUFFER_BIT}D&&(z|=C.DEPTH_BUFFER_BIT),O&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),De.dispose(),xe.dispose(),ct.dispose(),Re.dispose(),x.dispose(),B.dispose(),j.dispose(),Et.dispose(),L.dispose(),Ee.dispose(),H.dispose(),H.removeEventListener("sessionstart",Fu),H.removeEventListener("sessionend",ku),ns.stop()};function Z(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const v=Rt.autoReset,D=ve.enabled,O=ve.autoUpdate,z=ve.needsUpdate,N=ve.type;ae(),Rt.autoReset=v,ve.enabled=D,ve.autoUpdate=O,ve.needsUpdate=z,ve.type=N}function ue(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function qe(v){const D=v.target;D.removeEventListener("dispose",qe),Nt(D)}function Nt(v){rn(v),Re.remove(v)}function rn(v){const D=Re.get(v).programs;D!==void 0&&(D.forEach(function(O){Ee.releaseProgram(O)}),v.isShaderMaterial&&Ee.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,O,z,N,J){D===null&&(D=Dt);const oe=N.isMesh&&N.matrixWorld.determinant()<0,_e=mv(v,D,O,z,N);Ce.setMaterial(z,oe);let Me=O.index,ze=1;if(z.wireframe===!0){if(Me=K.getWireframeAttribute(O),Me===void 0)return;ze=2}const He=O.drawRange,Pe=O.attributes.position;let ht=He.start*ze,_t=(He.start+He.count)*ze;J!==null&&(ht=Math.max(ht,J.start*ze),_t=Math.min(_t,(J.start+J.count)*ze)),Me!==null?(ht=Math.max(ht,0),_t=Math.min(_t,Me.count)):Pe!=null&&(ht=Math.max(ht,0),_t=Math.min(_t,Pe.count));const zt=_t-ht;if(zt<0||zt===1/0)return;Et.setup(N,z,_e,O,Me);let Ut,dt=ye;if(Me!==null&&(Ut=Y.get(Me),dt=st,dt.setIndex(Ut)),N.isMesh)z.wireframe===!0?(Ce.setLineWidth(z.wireframeLinewidth*Ft()),dt.setMode(C.LINES)):dt.setMode(C.TRIANGLES);else if(N.isLine){let Le=z.linewidth;Le===void 0&&(Le=1),Ce.setLineWidth(Le*Ft()),N.isLineSegments?dt.setMode(C.LINES):N.isLineLoop?dt.setMode(C.LINE_LOOP):dt.setMode(C.LINE_STRIP)}else N.isPoints?dt.setMode(C.POINTS):N.isSprite&&dt.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)dt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))dt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Le=N._multiDrawStarts,tn=N._multiDrawCounts,xt=N._multiDrawCount,Wn=Me?Y.get(Me).bytesPerElement:1,Zs=Re.get(z).currentProgram.getUniforms();for(let bn=0;bn<xt;bn++)Zs.setValue(C,"_gl_DrawID",bn),dt.render(Le[bn]/Wn,tn[bn])}else if(N.isInstancedMesh)dt.renderInstances(ht,zt,N.count);else if(O.isInstancedBufferGeometry){const Le=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,tn=Math.min(O.instanceCount,Le);dt.renderInstances(ht,zt,tn)}else dt.render(ht,zt)};function St(v,D,O){v.transparent===!0&&v.side===2&&v.forceSinglePass===!1?(v.side=1,v.needsUpdate=!0,Za(v,D,O),v.side=0,v.needsUpdate=!0,Za(v,D,O),v.side=2):Za(v,D,O)}this.compile=function(v,D,O=null){O===null&&(O=v),m=ct.get(O),m.init(D),T.push(m),O.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),v!==O&&v.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();const z=new Set;return v.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const J=N.material;if(J)if(Array.isArray(J))for(let oe=0;oe<J.length;oe++){const _e=J[oe];St(_e,O,N),z.add(_e)}else St(J,O,N),z.add(J)}),T.pop(),m=null,z},this.compileAsync=function(v,D,O=null){const z=this.compile(v,D,O);return new Promise(N=>{function J(){if(z.forEach(function(oe){Re.get(oe).currentProgram.isReady()&&z.delete(oe)}),z.size===0){N(v);return}setTimeout(J,10)}nt.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Hn=null;function xi(v){Hn&&Hn(v)}function Fu(){ns.stop()}function ku(){ns.start()}const ns=new jc;ns.setAnimationLoop(xi),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function(v){Hn=v,H.setAnimationLoop(v),v===null?ns.stop():ns.start()},H.addEventListener("sessionstart",Fu),H.addEventListener("sessionend",ku),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(D),D=H.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,D,U),m=ct.get(v,T.length),m.init(D),T.push(m),Fe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),X.setFromProjectionMatrix(Fe),pe=this.localClippingEnabled,ee=te.init(this.clippingPlanes,pe),g=xe.get(v,b.length),g.init(),b.push(g),H.enabled===!0&&H.isPresenting===!0){const J=y.xr.getDepthSensingMesh();J!==null&&Bl(J,D,-1/0,y.sortObjects)}Bl(v,D,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ne,de),lt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,lt&&De.addToRenderList(g,v),this.info.render.frame++,ee===!0&&te.beginShadows();const O=m.state.shadowsArray;ve.render(O,v,D),ee===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=g.opaque,N=g.transmissive;if(m.setupLights(),D.isArrayCamera){const J=D.cameras;if(N.length>0)for(let oe=0,_e=J.length;oe<_e;oe++){const Me=J[oe];Ou(z,N,v,Me)}lt&&De.render(v);for(let oe=0,_e=J.length;oe<_e;oe++){const Me=J[oe];Bu(g,v,Me,Me.viewport)}}else N.length>0&&Ou(z,N,v,D),lt&&De.render(v),Bu(g,v,D);U!==null&&A===0&&(w.updateMultisampleRenderTarget(U),w.updateRenderTargetMipmap(U)),v.isScene===!0&&v.onAfterRender(y,v,D),Et.resetDefaultState(),S=-1,M=null,T.pop(),T.length>0?(m=T[T.length-1],ee===!0&&te.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Bl(v,D,O,z){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)O=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)m.pushLight(v),v.castShadow&&m.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||X.intersectsSprite(v)){z&&Qe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Fe);const oe=j.update(v),_e=v.material;_e.visible&&g.push(v,oe,_e,O,Qe.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||X.intersectsObject(v))){const oe=j.update(v),_e=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Qe.copy(v.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Qe.copy(oe.boundingSphere.center)),Qe.applyMatrix4(v.matrixWorld).applyMatrix4(Fe)),Array.isArray(_e)){const Me=oe.groups;for(let ze=0,He=Me.length;ze<He;ze++){const Pe=Me[ze],ht=_e[Pe.materialIndex];ht&&ht.visible&&g.push(v,oe,ht,O,Qe.z,Pe)}}else _e.visible&&g.push(v,oe,_e,O,Qe.z,null)}}const J=v.children;for(let oe=0,_e=J.length;oe<_e;oe++)Bl(J[oe],D,O,z)}function Bu(v,D,O,z){const N=v.opaque,J=v.transmissive,oe=v.transparent;m.setupLightsView(O),ee===!0&&te.setGlobalState(y.clippingPlanes,O),z&&Ce.viewport(I.copy(z)),N.length>0&&Ya(N,D,O),J.length>0&&Ya(J,D,O),oe.length>0&&Ya(oe,D,O),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Ou(v,D,O,z){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[z.id]===void 0&&(m.state.transmissionRenderTarget[z.id]=new Dn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const J=m.state.transmissionRenderTarget[z.id],oe=z.viewport||I;J.setSize(oe.z*y.transmissionResolutionScale,oe.w*y.transmissionResolutionScale);const _e=y.getRenderTarget();y.setRenderTarget(J),y.getClearColor(F),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),lt&&De.render(O);const Me=y.toneMapping;y.toneMapping=0;const ze=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),m.setupLightsView(z),ee===!0&&te.setGlobalState(y.clippingPlanes,z),Ya(v,O,z),w.updateMultisampleRenderTarget(J),w.updateRenderTargetMipmap(J),nt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Pe=0,ht=D.length;Pe<ht;Pe++){const _t=D[Pe],zt=_t.object,Ut=_t.geometry,dt=_t.material,Le=_t.group;if(dt.side===2&&zt.layers.test(z.layers)){const tn=dt.side;dt.side=1,dt.needsUpdate=!0,zu(zt,O,z,Ut,dt,Le),dt.side=tn,dt.needsUpdate=!0,He=!0}}He===!0&&(w.updateMultisampleRenderTarget(J),w.updateRenderTargetMipmap(J))}y.setRenderTarget(_e),y.setClearColor(F,W),ze!==void 0&&(z.viewport=ze),y.toneMapping=Me}function Ya(v,D,O){const z=D.isScene===!0?D.overrideMaterial:null;for(let N=0,J=v.length;N<J;N++){const oe=v[N],_e=oe.object,Me=oe.geometry,ze=z===null?oe.material:z,He=oe.group;_e.layers.test(O.layers)&&zu(_e,D,O,Me,ze,He)}}function zu(v,D,O,z,N,J){v.onBeforeRender(y,D,O,z,N,J),v.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),N.onBeforeRender(y,D,O,z,v,J),N.transparent===!0&&N.side===2&&N.forceSinglePass===!1?(N.side=1,N.needsUpdate=!0,y.renderBufferDirect(O,D,z,N,v,J),N.side=0,N.needsUpdate=!0,y.renderBufferDirect(O,D,z,N,v,J),N.side=2):y.renderBufferDirect(O,D,z,N,v,J),v.onAfterRender(y,D,O,z,N,J)}function Za(v,D,O){D.isScene!==!0&&(D=Dt);const z=Re.get(v),N=m.state.lights,J=m.state.shadowsArray,oe=N.state.version,_e=Ee.getParameters(v,N.state,J,D,O),Me=Ee.getProgramCacheKey(_e);let ze=z.programs;z.environment=v.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(v.isMeshStandardMaterial?B:x).get(v.envMap||z.environment),z.envMapRotation=z.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,ze===void 0&&(v.addEventListener("dispose",qe),ze=new Map,z.programs=ze);let He=ze.get(Me);if(He!==void 0){if(z.currentProgram===He&&z.lightsStateVersion===oe)return Vu(v,_e),He}else _e.uniforms=Ee.getUniforms(v),v.onBeforeCompile(_e,y),He=Ee.acquireProgram(_e,Me),ze.set(Me,He),z.uniforms=_e.uniforms;const Pe=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Pe.clippingPlanes=te.uniform),Vu(v,_e),z.needsLights=_v(v),z.lightsStateVersion=oe,z.needsLights&&(Pe.ambientLightColor.value=N.state.ambient,Pe.lightProbe.value=N.state.probe,Pe.directionalLights.value=N.state.directional,Pe.directionalLightShadows.value=N.state.directionalShadow,Pe.spotLights.value=N.state.spot,Pe.spotLightShadows.value=N.state.spotShadow,Pe.rectAreaLights.value=N.state.rectArea,Pe.ltc_1.value=N.state.rectAreaLTC1,Pe.ltc_2.value=N.state.rectAreaLTC2,Pe.pointLights.value=N.state.point,Pe.pointLightShadows.value=N.state.pointShadow,Pe.hemisphereLights.value=N.state.hemi,Pe.directionalShadowMap.value=N.state.directionalShadowMap,Pe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Pe.spotShadowMap.value=N.state.spotShadowMap,Pe.spotLightMatrix.value=N.state.spotLightMatrix,Pe.spotLightMap.value=N.state.spotLightMap,Pe.pointShadowMap.value=N.state.pointShadowMap,Pe.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=He,z.uniformsList=null,He}function Gu(v){if(v.uniformsList===null){const D=v.currentProgram.getUniforms();v.uniformsList=ma.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function Vu(v,D){const O=Re.get(v);O.outputColorSpace=D.outputColorSpace,O.batching=D.batching,O.batchingColor=D.batchingColor,O.instancing=D.instancing,O.instancingColor=D.instancingColor,O.instancingMorph=D.instancingMorph,O.skinning=D.skinning,O.morphTargets=D.morphTargets,O.morphNormals=D.morphNormals,O.morphColors=D.morphColors,O.morphTargetsCount=D.morphTargetsCount,O.numClippingPlanes=D.numClippingPlanes,O.numIntersection=D.numClipIntersection,O.vertexAlphas=D.vertexAlphas,O.vertexTangents=D.vertexTangents,O.toneMapping=D.toneMapping}function mv(v,D,O,z,N){D.isScene!==!0&&(D=Dt),w.resetTextureUnits();const J=D.fog,oe=z.isMeshStandardMaterial?D.environment:null,_e=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:an,Me=(z.isMeshStandardMaterial?B:x).get(z.envMap||oe),ze=z.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,He=!!O.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Pe=!!O.morphAttributes.position,ht=!!O.morphAttributes.normal,_t=!!O.morphAttributes.color;let zt=0;z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(zt=y.toneMapping);const Ut=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,dt=Ut!==void 0?Ut.length:0,Le=Re.get(z),tn=m.state.lights;if(ee===!0&&(pe===!0||v!==M)){const pn=v===M&&z.id===S;te.setState(z,v,pn)}let xt=!1;z.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==tn.state.version||Le.outputColorSpace!==_e||N.isBatchedMesh&&Le.batching===!1||!N.isBatchedMesh&&Le.batching===!0||N.isBatchedMesh&&Le.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Le.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Le.instancing===!1||!N.isInstancedMesh&&Le.instancing===!0||N.isSkinnedMesh&&Le.skinning===!1||!N.isSkinnedMesh&&Le.skinning===!0||N.isInstancedMesh&&Le.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Le.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Le.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Le.instancingMorph===!1&&N.morphTexture!==null||Le.envMap!==Me||z.fog===!0&&Le.fog!==J||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==te.numPlanes||Le.numIntersection!==te.numIntersection)||Le.vertexAlphas!==ze||Le.vertexTangents!==He||Le.morphTargets!==Pe||Le.morphNormals!==ht||Le.morphColors!==_t||Le.toneMapping!==zt||Le.morphTargetsCount!==dt)&&(xt=!0):(xt=!0,Le.__version=z.version);let Wn=Le.currentProgram;xt===!0&&(Wn=Za(z,D,N));let Zs=!1,bn=!1,Lr=!1;const It=Wn.getUniforms(),Cn=Le.uniforms;if(Ce.useProgram(Wn.program)&&(Zs=!0,bn=!0,Lr=!0),z.id!==S&&(S=z.id,bn=!0),Zs||M!==v){Ce.buffers.depth.getReversed()?(ie.copy(v.projectionMatrix),ld(ie),cd(ie),It.setValue(C,"projectionMatrix",ie)):It.setValue(C,"projectionMatrix",v.projectionMatrix),It.setValue(C,"viewMatrix",v.matrixWorldInverse);const gn=It.map.cameraPosition;gn!==void 0&&gn.setValue(C,Ve.setFromMatrixPosition(v.matrixWorld)),it.logarithmicDepthBuffer&&It.setValue(C,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&It.setValue(C,"isOrthographic",v.isOrthographicCamera===!0),M!==v&&(M=v,bn=!0,Lr=!0)}if(N.isSkinnedMesh){It.setOptional(C,N,"bindMatrix"),It.setOptional(C,N,"bindMatrixInverse");const pn=N.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),It.setValue(C,"boneTexture",pn.boneTexture,w))}N.isBatchedMesh&&(It.setOptional(C,N,"batchingTexture"),It.setValue(C,"batchingTexture",N._matricesTexture,w),It.setOptional(C,N,"batchingIdTexture"),It.setValue(C,"batchingIdTexture",N._indirectTexture,w),It.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&It.setValue(C,"batchingColorTexture",N._colorsTexture,w));const Pn=O.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&Oe.update(N,O,Wn),(bn||Le.receiveShadow!==N.receiveShadow)&&(Le.receiveShadow=N.receiveShadow,It.setValue(C,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Cn.envMap.value=Me,Cn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(Cn.envMapIntensity.value=D.environmentIntensity),bn&&(It.setValue(C,"toneMappingExposure",y.toneMappingExposure),Le.needsLights&&gv(Cn,Lr),J&&z.fog===!0&&ce.refreshFogUniforms(Cn,J),ce.refreshMaterialUniforms(Cn,z,k,$,m.state.transmissionRenderTarget[v.id]),ma.upload(C,Gu(Le),Cn,w)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ma.upload(C,Gu(Le),Cn,w),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&It.setValue(C,"center",N.center),It.setValue(C,"modelViewMatrix",N.modelViewMatrix),It.setValue(C,"normalMatrix",N.normalMatrix),It.setValue(C,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const pn=z.uniformsGroups;for(let gn=0,Ol=pn.length;gn<Ol;gn++){const is=pn[gn];L.update(is,Wn),L.bind(is,Wn)}}return Wn}function gv(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function _v(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(v,D,O){Re.get(v.texture).__webglTexture=D,Re.get(v.depthTexture).__webglTexture=O;const z=Re.get(v);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=O===void 0,z.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,D){const O=Re.get(v);O.__webglFramebuffer=D,O.__useDefaultFramebuffer=D===void 0};const xv=C.createFramebuffer();this.setRenderTarget=function(v,D=0,O=0){U=v,E=D,A=O;let z=!0,N=null,J=!1,oe=!1;if(v){const Me=Re.get(v);if(Me.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(C.FRAMEBUFFER,null),z=!1;else if(Me.__webglFramebuffer===void 0)w.setupRenderTarget(v);else if(Me.__hasExternalTextures)w.rebindTextures(v,Re.get(v.texture).__webglTexture,Re.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){const Pe=v.depthTexture;if(Me.__boundDepthTexture!==Pe){if(Pe!==null&&Re.has(Pe)&&(v.width!==Pe.image.width||v.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(v)}}const ze=v.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(oe=!0);const He=Re.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(He[D])?N=He[D][O]:N=He[D],J=!0):v.samples>0&&w.useMultisampledRTT(v)===!1?N=Re.get(v).__webglMultisampledFramebuffer:Array.isArray(He)?N=He[O]:N=He,I.copy(v.viewport),q.copy(v.scissor),V=v.scissorTest}else I.copy(le).multiplyScalar(k).floor(),q.copy(Ie).multiplyScalar(k).floor(),V=Ye;if(O!==0&&(N=xv),Ce.bindFramebuffer(C.FRAMEBUFFER,N)&&z&&Ce.drawBuffers(v,N),Ce.viewport(I),Ce.scissor(q),Ce.setScissorTest(V),J){const Me=Re.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,Me.__webglTexture,O)}else if(oe){const Me=Re.get(v.texture),ze=D;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Me.__webglTexture,O,ze)}else if(v!==null&&O!==0){const Me=Re.get(v.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Me.__webglTexture,O)}S=-1},this.readRenderTargetPixels=function(v,D,O,z,N,J,oe){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Re.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&oe!==void 0&&(_e=_e[oe]),_e){Ce.bindFramebuffer(C.FRAMEBUFFER,_e);try{const Me=v.texture,ze=Me.format,He=Me.type;if(!it.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-z&&O>=0&&O<=v.height-N&&C.readPixels(D,O,z,N,$e.convert(ze),$e.convert(He),J)}finally{const Me=U!==null?Re.get(U).__webglFramebuffer:null;Ce.bindFramebuffer(C.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(v,D,O,z,N,J,oe){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Re.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&oe!==void 0&&(_e=_e[oe]),_e){const Me=v.texture,ze=Me.format,He=Me.type;if(!it.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=v.width-z&&O>=0&&O<=v.height-N){Ce.bindFramebuffer(C.FRAMEBUFFER,_e);const Pe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Pe),C.bufferData(C.PIXEL_PACK_BUFFER,J.byteLength,C.STREAM_READ),C.readPixels(D,O,z,N,$e.convert(ze),$e.convert(He),0);const ht=U!==null?Re.get(U).__webglFramebuffer:null;Ce.bindFramebuffer(C.FRAMEBUFFER,ht);const _t=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await od(C,_t,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Pe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,J),C.deleteBuffer(Pe),C.deleteSync(_t),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,D=null,O=0){v.isTexture!==!0&&(os("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,v=arguments[1]);const z=Math.pow(2,-O),N=Math.floor(v.image.width*z),J=Math.floor(v.image.height*z),oe=D!==null?D.x:0,_e=D!==null?D.y:0;w.setTexture2D(v,0),C.copyTexSubImage2D(C.TEXTURE_2D,O,0,0,oe,_e,N,J),Ce.unbindTexture()};const vv=C.createFramebuffer(),yv=C.createFramebuffer();this.copyTextureToTexture=function(v,D,O=null,z=null,N=0,J=null){v.isTexture!==!0&&(os("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,v=arguments[1],D=arguments[2],J=arguments[3]||0,O=null),J===null&&(N!==0?(os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=N,N=0):J=0);let oe,_e,Me,ze,He,Pe,ht,_t,zt;const Ut=v.isCompressedTexture?v.mipmaps[J]:v.image;if(O!==null)oe=O.max.x-O.min.x,_e=O.max.y-O.min.y,Me=O.isBox3?O.max.z-O.min.z:1,ze=O.min.x,He=O.min.y,Pe=O.isBox3?O.min.z:0;else{const Pn=Math.pow(2,-N);oe=Math.floor(Ut.width*Pn),_e=Math.floor(Ut.height*Pn),v.isDataArrayTexture?Me=Ut.depth:v.isData3DTexture?Me=Math.floor(Ut.depth*Pn):Me=1,ze=0,He=0,Pe=0}z!==null?(ht=z.x,_t=z.y,zt=z.z):(ht=0,_t=0,zt=0);const dt=$e.convert(D.format),Le=$e.convert(D.type);let tn;D.isData3DTexture?(w.setTexture3D(D,0),tn=C.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(w.setTexture2DArray(D,0),tn=C.TEXTURE_2D_ARRAY):(w.setTexture2D(D,0),tn=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);const xt=C.getParameter(C.UNPACK_ROW_LENGTH),Wn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Zs=C.getParameter(C.UNPACK_SKIP_PIXELS),bn=C.getParameter(C.UNPACK_SKIP_ROWS),Lr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ut.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ut.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ze),C.pixelStorei(C.UNPACK_SKIP_ROWS,He),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Pe);const It=v.isDataArrayTexture||v.isData3DTexture,Cn=D.isDataArrayTexture||D.isData3DTexture;if(v.isDepthTexture){const Pn=Re.get(v),pn=Re.get(D),gn=Re.get(Pn.__renderTarget),Ol=Re.get(pn.__renderTarget);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,gn.__webglFramebuffer),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,Ol.__webglFramebuffer);for(let is=0;is<Me;is++)It&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(v).__webglTexture,N,Pe+is),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(D).__webglTexture,J,zt+is)),C.blitFramebuffer(ze,He,oe,_e,ht,_t,oe,_e,C.DEPTH_BUFFER_BIT,C.NEAREST);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||v.isRenderTargetTexture||Re.has(v)){const Pn=Re.get(v),pn=Re.get(D);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,vv),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,yv);for(let gn=0;gn<Me;gn++)It?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Pn.__webglTexture,N,Pe+gn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Pn.__webglTexture,N),Cn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,pn.__webglTexture,J,zt+gn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,pn.__webglTexture,J),N!==0?C.blitFramebuffer(ze,He,oe,_e,ht,_t,oe,_e,C.COLOR_BUFFER_BIT,C.NEAREST):Cn?C.copyTexSubImage3D(tn,J,ht,_t,zt+gn,ze,He,oe,_e):C.copyTexSubImage2D(tn,J,ht,_t,ze,He,oe,_e);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Cn?v.isDataTexture||v.isData3DTexture?C.texSubImage3D(tn,J,ht,_t,zt,oe,_e,Me,dt,Le,Ut.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(tn,J,ht,_t,zt,oe,_e,Me,dt,Ut.data):C.texSubImage3D(tn,J,ht,_t,zt,oe,_e,Me,dt,Le,Ut):v.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,J,ht,_t,oe,_e,dt,Le,Ut.data):v.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,J,ht,_t,Ut.width,Ut.height,dt,Ut.data):C.texSubImage2D(C.TEXTURE_2D,J,ht,_t,oe,_e,dt,Le,Ut);C.pixelStorei(C.UNPACK_ROW_LENGTH,xt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Wn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Zs),C.pixelStorei(C.UNPACK_SKIP_ROWS,bn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Lr),J===0&&D.generateMipmaps&&C.generateMipmap(tn),Ce.unbindTexture()},this.copyTextureToTexture3D=function(v,D,O=null,z=null,N=0){return v.isTexture!==!0&&(os("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,z=arguments[1]||null,v=arguments[2],D=arguments[3],N=arguments[4]||0),os('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,D,O,z,N)},this.initRenderTarget=function(v){Re.get(v).__webglFramebuffer===void 0&&w.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?w.setTextureCube(v,0):v.isData3DTexture?w.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?w.setTexture2DArray(v,0):w.setTexture2D(v,0),Ce.unbindTexture()},this.resetState=function(){E=0,A=0,U=null,Ce.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class A0{constructor(e=window){be(this,"target");be(this,"state",{left:!1,right:!1,up:!1,down:!1,axisX:0,axisY:0,primary:!1,secondary:!1,dodge:!1,pointerX:0,pointerY:0,pointerDown:!1});be(this,"buffers",new Map);be(this,"coyoteUntil",0);be(this,"onKeyDown",e=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault(),this.setKey(e.code,!0)});be(this,"onKeyUp",e=>{this.setKey(e.code,!1)});be(this,"onBlur",()=>{this.state.left=!1,this.state.right=!1,this.state.up=!1,this.state.down=!1,this.state.axisX=0,this.state.axisY=0,this.state.primary=!1,this.state.secondary=!1,this.state.dodge=!1,this.state.pointerDown=!1});be(this,"onPointerMove",e=>{if(!(this.target instanceof HTMLElement))return;const t=this.target.getBoundingClientRect();this.state.pointerX=e.clientX-t.left,this.state.pointerY=e.clientY-t.top});be(this,"onPointerDown",e=>{this.onPointerMove(e),this.state.pointerDown=!0,this.bufferAction("primary",140)});be(this,"onPointerUp",()=>{this.state.pointerDown=!1});this.target=e,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),e instanceof HTMLElement&&(e.addEventListener("pointermove",this.onPointerMove),e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp))}setKey(e,t){(e==="ArrowLeft"||e==="KeyA")&&(this.state.left=t),(e==="ArrowRight"||e==="KeyD")&&(this.state.right=t),(e==="ArrowUp"||e==="KeyW")&&(this.state.up=t,t&&this.bufferAction("jump",140)),(e==="ArrowDown"||e==="KeyS")&&(this.state.down=t),(e==="Space"||e==="KeyJ")&&(this.state.primary=t,t&&(this.bufferAction("primary",140),this.bufferAction("jump",140))),(e==="KeyK"||e==="KeyE")&&(this.state.secondary=t,t&&this.bufferAction("secondary",140)),(e==="ShiftLeft"||e==="ShiftRight"||e==="KeyL")&&(this.state.dodge=t,t&&this.bufferAction("dodge",140))}pollGamepad(){if(typeof navigator>"u"||!navigator.getGamepads)return;const e=navigator.getGamepads()[0];if(!e)return;const t=e.axes[0]??0,n=e.axes[1]??0;Math.abs(t)>.25&&(this.state.left=t<-.25,this.state.right=t>.25),Math.abs(n)>.25&&(this.state.up=n<-.25,this.state.down=n>.25),e.buttons[0]?.pressed&&this.bufferAction("jump",120),e.buttons[2]?.pressed&&this.bufferAction("primary",120)}bufferAction(e,t=140){this.buffers.set(e,performance.now()+t)}consumeBuffered(e){const t=this.buffers.get(e)??0;return performance.now()<=t?(this.buffers.delete(e),!0):!1}markGrounded(e=110){this.coyoteUntil=performance.now()+e}canCoyoteJump(){return performance.now()<=this.coyoteUntil}destroy(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),this.target instanceof HTMLElement&&(this.target.removeEventListener("pointermove",this.onPointerMove),this.target.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp))}}const R0=/swiftshader|llvmpipe|softpipe|software|basic render/i;function C0(s,e,t){return R0.test(s)||e<=2||t<=2}function P0(){try{const s=document.createElement("canvas").getContext("webgl"),e=s?.getExtension("WEBGL_debug_renderer_info"),t=s?String(s.getParameter(e?e.UNMASKED_RENDERER_WEBGL:s.RENDERER)):"software";s?.getExtension("WEBGL_lose_context")?.loseContext();const n=navigator.deviceMemory??8;return C0(t,navigator.hardwareConcurrency||4,n)?"low":null}catch{return null}}function I0(s,e){return Math.min(1.8,Math.max(1,Math.sqrt(1366*690/Math.max(1,s*e))))}const Ls=[.75,.55,.4];class Mh{constructor(e,t="high"){be(this,"onChange");be(this,"tier");be(this,"dpr",Math.min(typeof window<"u"&&window.devicePixelRatio||1,1.5));be(this,"samples",[]);be(this,"spent",0);be(this,"lastAdjustAt",0);be(this,"tooHeavy",{low:0,medium:0,high:0});be(this,"probe",null);be(this,"capped",!1);this.onChange=e,this.tier=t,t==="low"&&(this.dpr=Math.min(this.dpr,Ls[0]))}recordFrame(e,t=performance.now()){if(!Number.isFinite(e)||e<=0||e>1e3||(this.samples.push(e),this.spent+=e,this.samples.length>180&&(this.spent-=this.samples.shift()),this.samples.length<45&&(this.samples.length<8||this.spent<2e3))||t-this.lastAdjustAt<=2500)return;const{p50Ms:n,p95Ms:i}=this.getStats(),r=Math.min(window.devicePixelRatio||1,1.5),a=this.probe;if(this.probe=null,a&&n>a.p50*.93){this.capped=!0,this.set(a.tier,a.dpr,t);return}if(!(this.capped&&n<40)){if(!this.capped&&n>31.5&&n<35.5&&(this.tier!=="low"||this.dpr>Ls[2])){this.probe={tier:this.tier,dpr:this.dpr,p50:n},this.tooHeavy[this.tier]++;const o=this.tier==="low"?Ls.find(l=>l<this.dpr-.01):Ls[0];this.set("low",Math.min(r,o),t)}else if(this.tier!=="low"&&i>20.5)this.tooHeavy[this.tier]++,this.tier==="high"&&n<40?this.set("medium",Math.min(r,1),t):this.set("low",Math.min(r,Ls[0]),t);else if(this.tier==="low"&&n>28){const o=Ls.find(l=>l<this.dpr-.01);o&&this.set("low",o,t)}else if(this.tier!=="high"&&this.samples.length>=180&&i<17.6&&t-this.lastAdjustAt>6e3){const o=this.tier==="low"?"medium":"high";this.tooHeavy[o]<2&&this.set(o,o==="medium"?Math.min(r,1):r,t)}}}set(e,t,n){this.tier=e,this.dpr=t,this.lastAdjustAt=n,this.samples.length=0,this.spent=0,this.onChange?.(e,t)}getStats(){if(this.samples.length===0)return{tier:this.tier,dpr:this.dpr,p50Ms:16.7,p95Ms:16.7,p99Ms:16.7,samples:0};const e=[...this.samples].sort((n,i)=>n-i),t=n=>Math.round((e[Math.min(e.length-1,Math.floor(e.length*n))]??16.7)*10)/10;return{tier:this.tier,dpr:this.dpr,p50Ms:t(.5),p95Ms:t(.95),p99Ms:t(.99),samples:e.length}}}class L0{constructor(e,t,n,i=new Mh){be(this,"stepSec");be(this,"onStep");be(this,"onRender");be(this,"quality");be(this,"rafId",null);be(this,"lastTime",0);be(this,"accum",0);be(this,"hitStopSec",0);be(this,"running",!1);this.stepSec=e,this.onStep=t,this.onRender=n,this.quality=i}triggerHitStop(e){this.hitStopSec=Math.max(this.hitStopSec,e/1e3)}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now();const e=t=>{if(!this.running)return;this.rafId=requestAnimationFrame(e);const n=Math.max(0,t-this.lastTime);if(this.lastTime=t,document.hidden)return;this.quality.recordFrame(n);const i=Math.min(.25,n/1e3);if(this.hitStopSec>0){this.hitStopSec=Math.max(0,this.hitStopSec-i),this.onRender(0,n);return}this.accum+=i;const r=performance.now()+50;for(;this.accum>=this.stepSec;)if(this.onStep(this.stepSec),this.accum-=this.stepSec,performance.now()>r&&(this.accum=Math.min(this.accum,this.stepSec)),!this.running)return;this.onRender(this.accum/this.stepSec,n)};this.rafId=requestAnimationFrame(e)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}}const D0=[{id:"gg",label:"Good game!"},{id:"nice",label:"Nice move!"},{id:"close",label:"So close!"},{id:"go",label:"Let’s go!"},{id:"oops",label:"Whoops!"},{id:"wave",label:"Hi team!"}];class N0{constructor(e,t,n="#2563eb"){be(this,"root");be(this,"loaderEl");be(this,"loaderBar");be(this,"loaderText");be(this,"qBannerEl");be(this,"qPromptEl");be(this,"qChoicesEl");be(this,"tutorialEl");be(this,"emoteBarEl");be(this,"toastEl");be(this,"toastTimer",null);be(this,"onChoiceClick",null);const i=document.createElement("style");i.textContent=`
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
    `,document.head.appendChild(i),this.root=document.createElement("div"),this.root.className="gk-root",this.loaderEl=document.createElement("div"),this.loaderEl.className="gk-loader",this.loaderEl.innerHTML=`<div class="gk-ltitle">${t}</div><div class="gk-ltrack"><div class="gk-lfill"></div></div><div class="gk-lsub">Loading assets...</div>`,this.loaderBar=this.loaderEl.querySelector(".gk-lfill"),this.loaderText=this.loaderEl.querySelector(".gk-lsub"),this.qBannerEl=document.createElement("div"),this.qBannerEl.className="gk-qwrap",this.qPromptEl=document.createElement("div"),this.qPromptEl.className="gk-qprompt",this.qChoicesEl=document.createElement("div"),this.qChoicesEl.className="gk-qchoices",this.qBannerEl.append(this.qPromptEl,this.qChoicesEl),this.tutorialEl=document.createElement("div"),this.tutorialEl.className="gk-tut",this.emoteBarEl=document.createElement("div"),this.emoteBarEl.className="gk-emotes",this.toastEl=document.createElement("div"),this.toastEl.className="gk-toast",this.root.append(this.loaderEl,this.qBannerEl,this.tutorialEl,this.emoteBarEl,this.toastEl),e.appendChild(this.root),window.addEventListener("keydown",r=>{if(!(!this.onChoiceClick||!this.qBannerEl.classList.contains("open"))&&r.key>="1"&&r.key<="4"){const a=Number(r.key)-1;this.onChoiceClick(a)}})}setLoadProgress(e,t="Loading..."){if(window.parent!==window){this.loaderEl.style.display="none",window.parent.postMessage({channel:"playedu-game-sdk",protocolVersion:2,type:"loading",pct:Math.max(0,Math.min(100,Math.round(e)))},"*");return}this.loaderBar.style.width=`${Math.max(5,Math.min(100,e))}%`,this.loaderText.textContent=t,e>=100&&this.loaderEl.classList.add("done")}showInlineQuestion(e,t,n){if(this.hideTutorial(),this.onChoiceClick=t,this.qPromptEl.textContent=n?.hint?`${e.prompt} — ${n.hint}`:e.prompt,this.qChoicesEl.innerHTML="",n?.showChoiceButtons!==!1){const i=["A","B","C","D"];e.choices.forEach((r,a)=>{const o=document.createElement("button");o.type="button",o.className="gk-qbtn",o.innerHTML=`<span class="gk-qkey">${i[a]??a+1}</span><span></span>`,o.querySelector("span:last-child").textContent=r,o.addEventListener("click",()=>t(a)),this.qChoicesEl.appendChild(o)})}this.qBannerEl.classList.add("open")}hideInlineQuestion(){this.onChoiceClick=null,this.qBannerEl.classList.remove("open")}showTutorial(e,t=e){this.tutorialEl.textContent=window.matchMedia("(pointer: coarse)").matches?t:e,this.tutorialEl.classList.add("open")}hideTutorial(){this.tutorialEl.classList.remove("open")}enableEmoteWheel(e){this.emoteBarEl.innerHTML="";for(const t of D0){const n=document.createElement("button");n.type="button",n.className="gk-ebtn",n.textContent=t.label,n.addEventListener("click",()=>e(t.id,t.label)),this.emoteBarEl.appendChild(n)}this.emoteBarEl.classList.add("open")}toast(e,t="#16a34a",n=1700){this.toastEl.textContent=e,this.toastEl.style.background=t,this.toastEl.classList.add("show"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("show")},n)}}var rt;(function(s){s.assertEqual=i=>{};function e(i){}s.assertIs=e;function t(i){throw new Error}s.assertNever=t,s.arrayToEnum=i=>{const r={};for(const a of i)r[a]=a;return r},s.getValidEnumValues=i=>{const r=s.objectKeys(i).filter(o=>typeof i[i[o]]!="number"),a={};for(const o of r)a[o]=i[o];return s.objectValues(a)},s.objectValues=i=>s.objectKeys(i).map(function(r){return i[r]}),s.objectKeys=typeof Object.keys=="function"?i=>Object.keys(i):i=>{const r=[];for(const a in i)Object.prototype.hasOwnProperty.call(i,a)&&r.push(a);return r},s.find=(i,r)=>{for(const a of i)if(r(a))return a},s.isInteger=typeof Number.isInteger=="function"?i=>Number.isInteger(i):i=>typeof i=="number"&&Number.isFinite(i)&&Math.floor(i)===i;function n(i,r=" | "){return i.map(a=>typeof a=="string"?`'${a}'`:a).join(r)}s.joinValues=n,s.jsonStringifyReplacer=(i,r)=>typeof r=="bigint"?r.toString():r})(rt||(rt={}));var bh;(function(s){s.mergeShapes=(e,t)=>({...e,...t})})(bh||(bh={}));const me=rt.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),Ri=s=>{switch(typeof s){case"undefined":return me.undefined;case"string":return me.string;case"number":return Number.isNaN(s)?me.nan:me.number;case"boolean":return me.boolean;case"function":return me.function;case"bigint":return me.bigint;case"symbol":return me.symbol;case"object":return Array.isArray(s)?me.array:s===null?me.null:s.then&&typeof s.then=="function"&&s.catch&&typeof s.catch=="function"?me.promise:typeof Map<"u"&&s instanceof Map?me.map:typeof Set<"u"&&s instanceof Set?me.set:typeof Date<"u"&&s instanceof Date?me.date:me.object;default:return me.unknown}},Q=rt.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class ui extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=n=>{this.issues=[...this.issues,n]},this.addIssues=(n=[])=>{this.issues=[...this.issues,...n]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(r){return r.message},n={_errors:[]},i=r=>{for(const a of r.issues)if(a.code==="invalid_union")a.unionErrors.map(i);else if(a.code==="invalid_return_type")i(a.returnTypeError);else if(a.code==="invalid_arguments")i(a.argumentsError);else if(a.path.length===0)n._errors.push(t(a));else{let o=n,l=0;for(;l<a.path.length;){const c=a.path[l];l===a.path.length-1?(o[c]=o[c]||{_errors:[]},o[c]._errors.push(t(a))):o[c]=o[c]||{_errors:[]},o=o[c],l++}}};return i(this),n}static assert(e){if(!(e instanceof ui))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,rt.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},n=[];for(const i of this.issues)if(i.path.length>0){const r=i.path[0];t[r]=t[r]||[],t[r].push(e(i))}else n.push(e(i));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}}ui.create=s=>new ui(s);const Xo=(s,e)=>{let t;switch(s.code){case Q.invalid_type:s.received===me.undefined?t="Required":t=`Expected ${s.expected}, received ${s.received}`;break;case Q.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(s.expected,rt.jsonStringifyReplacer)}`;break;case Q.unrecognized_keys:t=`Unrecognized key(s) in object: ${rt.joinValues(s.keys,", ")}`;break;case Q.invalid_union:t="Invalid input";break;case Q.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${rt.joinValues(s.options)}`;break;case Q.invalid_enum_value:t=`Invalid enum value. Expected ${rt.joinValues(s.options)}, received '${s.received}'`;break;case Q.invalid_arguments:t="Invalid function arguments";break;case Q.invalid_return_type:t="Invalid function return type";break;case Q.invalid_date:t="Invalid date";break;case Q.invalid_string:typeof s.validation=="object"?"includes"in s.validation?(t=`Invalid input: must include "${s.validation.includes}"`,typeof s.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${s.validation.position}`)):"startsWith"in s.validation?t=`Invalid input: must start with "${s.validation.startsWith}"`:"endsWith"in s.validation?t=`Invalid input: must end with "${s.validation.endsWith}"`:rt.assertNever(s.validation):s.validation!=="regex"?t=`Invalid ${s.validation}`:t="Invalid";break;case Q.too_small:s.type==="array"?t=`Array must contain ${s.exact?"exactly":s.inclusive?"at least":"more than"} ${s.minimum} element(s)`:s.type==="string"?t=`String must contain ${s.exact?"exactly":s.inclusive?"at least":"over"} ${s.minimum} character(s)`:s.type==="number"?t=`Number must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${s.minimum}`:s.type==="bigint"?t=`Number must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${s.minimum}`:s.type==="date"?t=`Date must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(s.minimum))}`:t="Invalid input";break;case Q.too_big:s.type==="array"?t=`Array must contain ${s.exact?"exactly":s.inclusive?"at most":"less than"} ${s.maximum} element(s)`:s.type==="string"?t=`String must contain ${s.exact?"exactly":s.inclusive?"at most":"under"} ${s.maximum} character(s)`:s.type==="number"?t=`Number must be ${s.exact?"exactly":s.inclusive?"less than or equal to":"less than"} ${s.maximum}`:s.type==="bigint"?t=`BigInt must be ${s.exact?"exactly":s.inclusive?"less than or equal to":"less than"} ${s.maximum}`:s.type==="date"?t=`Date must be ${s.exact?"exactly":s.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(s.maximum))}`:t="Invalid input";break;case Q.custom:t="Invalid input";break;case Q.invalid_intersection_types:t="Intersection results could not be merged";break;case Q.not_multiple_of:t=`Number must be a multiple of ${s.multipleOf}`;break;case Q.not_finite:t="Number must be finite";break;default:t=e.defaultError,rt.assertNever(s)}return{message:t}};let U0=Xo;function F0(){return U0}const k0=s=>{const{data:e,path:t,errorMaps:n,issueData:i}=s,r=[...t,...i.path||[]],a={...i,path:r};if(i.message!==void 0)return{...i,path:r,message:i.message};let o="";const l=n.filter(c=>!!c).slice().reverse();for(const c of l)o=c(a,{data:e,defaultError:o}).message;return{...i,path:r,message:o}};function re(s,e){const t=F0(),n=k0({issueData:e,data:s.data,path:s.path,errorMaps:[s.common.contextualErrorMap,s.schemaErrorMap,t,t===Xo?void 0:Xo].filter(i=>!!i)});s.common.issues.push(n)}class un{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const n=[];for(const i of t){if(i.status==="aborted")return ke;i.status==="dirty"&&e.dirty(),n.push(i.value)}return{status:e.value,value:n}}static async mergeObjectAsync(e,t){const n=[];for(const i of t){const r=await i.key,a=await i.value;n.push({key:r,value:a})}return un.mergeObjectSync(e,n)}static mergeObjectSync(e,t){const n={};for(const i of t){const{key:r,value:a}=i;if(r.status==="aborted"||a.status==="aborted")return ke;r.status==="dirty"&&e.dirty(),a.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof a.value<"u"||i.alwaysSet)&&(n[r.value]=a.value)}return{status:e.value,value:n}}}const ke=Object.freeze({status:"aborted"}),gr=s=>({status:"dirty",value:s}),Tn=s=>({status:"valid",value:s}),Sh=s=>s.status==="aborted",Th=s=>s.status==="dirty",Ds=s=>s.status==="valid",_a=s=>typeof Promise<"u"&&s instanceof Promise;var Se;(function(s){s.errToObj=e=>typeof e=="string"?{message:e}:e||{},s.toString=e=>typeof e=="string"?e:e?.message})(Se||(Se={}));class Jn{constructor(e,t,n,i){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=i}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const wh=(s,e)=>{if(Ds(e))return{success:!0,data:e.value};if(!s.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new ui(s.common.issues);return this._error=t,this._error}}};function Xe(s){if(!s)return{};const{errorMap:e,invalid_type_error:t,required_error:n,description:i}=s;if(e&&(t||n))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:i}:{errorMap:(a,o)=>{const{message:l}=s;return a.code==="invalid_enum_value"?{message:l??o.defaultError}:typeof o.data>"u"?{message:l??n??o.defaultError}:a.code!=="invalid_type"?{message:o.defaultError}:{message:l??t??o.defaultError}},description:i}}class Je{get description(){return this._def.description}_getType(e){return Ri(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Ri(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new un,ctx:{common:e.parent.common,data:e.data,parsedType:Ri(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(_a(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){const n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ri(e)},i=this._parseSync({data:e,path:n.path,parent:n});return wh(n,i)}"~validate"(e){const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ri(e)};if(!this["~standard"].async)try{const n=this._parseSync({data:e,path:[],parent:t});return Ds(n)?{value:n.value}:{issues:t.common.issues}}catch(n){n?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(n=>Ds(n)?{value:n.value}:{issues:t.common.issues})}async parseAsync(e,t){const n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){const n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ri(e)},i=this._parse({data:e,path:n.path,parent:n}),r=await(_a(i)?i:Promise.resolve(i));return wh(n,r)}refine(e,t){const n=i=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(i):t;return this._refinement((i,r)=>{const a=e(i),o=()=>r.addIssue({code:Q.custom,...n(i)});return typeof Promise<"u"&&a instanceof Promise?a.then(l=>l?!0:(o(),!1)):a?!0:(o(),!1)})}refinement(e,t){return this._refinement((n,i)=>e(n)?!0:(i.addIssue(typeof t=="function"?t(n,i):t),!1))}_refinement(e){return new qi({schema:this,typeName:Be.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return pi.create(this,this._def)}nullable(){return ji.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return ei.create(this)}promise(){return Sa.create(this,this._def)}or(e){return va.create([this,e],this._def)}and(e){return ya.create(this,e,this._def)}transform(e){return new qi({...Xe(this._def),schema:this,typeName:Be.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Ta({...Xe(this._def),innerType:this,defaultValue:t,typeName:Be.ZodDefault})}brand(){return new Nh({typeName:Be.ZodBranded,type:this,...Xe(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new wa({...Xe(this._def),innerType:this,catchValue:t,typeName:Be.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return tl.create(this,e)}readonly(){return Ea.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const B0=/^c[^\s-]{8,}$/i,O0=/^[0-9a-z]+$/,z0=/^[0-9A-HJKMNP-TV-Z]{26}$/i,G0=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,V0=/^[a-z0-9_-]{21}$/i,H0=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,W0=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,X0=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,q0="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let qo;const j0=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,$0=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,Y0=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Z0=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,K0=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,Q0=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,Eh="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",J0=new RegExp(`^${Eh}$`);function Ah(s){let e="[0-5]\\d";s.precision?e=`${e}\\.\\d{${s.precision}}`:s.precision==null&&(e=`${e}(\\.\\d+)?`);const t=s.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function e_(s){return new RegExp(`^${Ah(s)}$`)}function t_(s){let e=`${Eh}T${Ah(s)}`;const t=[];return t.push(s.local?"Z?":"Z"),s.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function n_(s,e){return!!((e==="v4"||!e)&&j0.test(s)||(e==="v6"||!e)&&Y0.test(s))}function i_(s,e){if(!H0.test(s))return!1;try{const[t]=s.split(".");if(!t)return!1;const n=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),i=JSON.parse(atob(n));return!(typeof i!="object"||i===null||"typ"in i&&i?.typ!=="JWT"||!i.alg||e&&i.alg!==e)}catch{return!1}}function s_(s,e){return!!((e==="v4"||!e)&&$0.test(s)||(e==="v6"||!e)&&Z0.test(s))}class di extends Je{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==me.string){const r=this._getOrReturnCtx(e);return re(r,{code:Q.invalid_type,expected:me.string,received:r.parsedType}),ke}const n=new un;let i;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(i=this._getOrReturnCtx(e,i),re(i,{code:Q.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="max")e.data.length>r.value&&(i=this._getOrReturnCtx(e,i),re(i,{code:Q.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="length"){const a=e.data.length>r.value,o=e.data.length<r.value;(a||o)&&(i=this._getOrReturnCtx(e,i),a?re(i,{code:Q.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):o&&re(i,{code:Q.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),n.dirty())}else if(r.kind==="email")X0.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"email",code:Q.invalid_string,message:r.message}),n.dirty());else if(r.kind==="emoji")qo||(qo=new RegExp(q0,"u")),qo.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"emoji",code:Q.invalid_string,message:r.message}),n.dirty());else if(r.kind==="uuid")G0.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"uuid",code:Q.invalid_string,message:r.message}),n.dirty());else if(r.kind==="nanoid")V0.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"nanoid",code:Q.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid")B0.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"cuid",code:Q.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid2")O0.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"cuid2",code:Q.invalid_string,message:r.message}),n.dirty());else if(r.kind==="ulid")z0.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"ulid",code:Q.invalid_string,message:r.message}),n.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{i=this._getOrReturnCtx(e,i),re(i,{validation:"url",code:Q.invalid_string,message:r.message}),n.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"regex",code:Q.invalid_string,message:r.message}),n.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(i=this._getOrReturnCtx(e,i),re(i,{code:Q.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),n.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(i=this._getOrReturnCtx(e,i),re(i,{code:Q.invalid_string,validation:{startsWith:r.value},message:r.message}),n.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(i=this._getOrReturnCtx(e,i),re(i,{code:Q.invalid_string,validation:{endsWith:r.value},message:r.message}),n.dirty()):r.kind==="datetime"?t_(r).test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{code:Q.invalid_string,validation:"datetime",message:r.message}),n.dirty()):r.kind==="date"?J0.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{code:Q.invalid_string,validation:"date",message:r.message}),n.dirty()):r.kind==="time"?e_(r).test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{code:Q.invalid_string,validation:"time",message:r.message}),n.dirty()):r.kind==="duration"?W0.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"duration",code:Q.invalid_string,message:r.message}),n.dirty()):r.kind==="ip"?n_(e.data,r.version)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"ip",code:Q.invalid_string,message:r.message}),n.dirty()):r.kind==="jwt"?i_(e.data,r.alg)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"jwt",code:Q.invalid_string,message:r.message}),n.dirty()):r.kind==="cidr"?s_(e.data,r.version)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"cidr",code:Q.invalid_string,message:r.message}),n.dirty()):r.kind==="base64"?K0.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"base64",code:Q.invalid_string,message:r.message}),n.dirty()):r.kind==="base64url"?Q0.test(e.data)||(i=this._getOrReturnCtx(e,i),re(i,{validation:"base64url",code:Q.invalid_string,message:r.message}),n.dirty()):rt.assertNever(r);return{status:n.value,value:e.data}}_regex(e,t,n){return this.refinement(i=>e.test(i),{validation:t,code:Q.invalid_string,...Se.errToObj(n)})}_addCheck(e){return new di({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...Se.errToObj(e)})}url(e){return this._addCheck({kind:"url",...Se.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...Se.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...Se.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...Se.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...Se.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...Se.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...Se.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...Se.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...Se.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...Se.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...Se.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...Se.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...Se.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...Se.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...Se.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...Se.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...Se.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...Se.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...Se.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...Se.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...Se.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...Se.errToObj(t)})}nonempty(e){return this.min(1,Se.errToObj(e))}trim(){return new di({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new di({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new di({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}di.create=s=>new di({checks:[],typeName:Be.ZodString,coerce:s?.coerce??!1,...Xe(s)});function r_(s,e){const t=(s.toString().split(".")[1]||"").length,n=(e.toString().split(".")[1]||"").length,i=t>n?t:n,r=Number.parseInt(s.toFixed(i).replace(".","")),a=Number.parseInt(e.toFixed(i).replace(".",""));return r%a/10**i}class Ns extends Je{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==me.number){const r=this._getOrReturnCtx(e);return re(r,{code:Q.invalid_type,expected:me.number,received:r.parsedType}),ke}let n;const i=new un;for(const r of this._def.checks)r.kind==="int"?rt.isInteger(e.data)||(n=this._getOrReturnCtx(e,n),re(n,{code:Q.invalid_type,expected:"integer",received:"float",message:r.message}),i.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),re(n,{code:Q.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),i.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),re(n,{code:Q.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),i.dirty()):r.kind==="multipleOf"?r_(e.data,r.value)!==0&&(n=this._getOrReturnCtx(e,n),re(n,{code:Q.not_multiple_of,multipleOf:r.value,message:r.message}),i.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(n=this._getOrReturnCtx(e,n),re(n,{code:Q.not_finite,message:r.message}),i.dirty()):rt.assertNever(r);return{status:i.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,Se.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Se.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Se.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Se.toString(t))}setLimit(e,t,n,i){return new Ns({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:Se.toString(i)}]})}_addCheck(e){return new Ns({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:Se.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:Se.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:Se.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:Se.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:Se.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Se.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:Se.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:Se.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:Se.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&rt.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const n of this._def.checks){if(n.kind==="finite"||n.kind==="int"||n.kind==="multipleOf")return!0;n.kind==="min"?(t===null||n.value>t)&&(t=n.value):n.kind==="max"&&(e===null||n.value<e)&&(e=n.value)}return Number.isFinite(t)&&Number.isFinite(e)}}Ns.create=s=>new Ns({checks:[],typeName:Be.ZodNumber,coerce:s?.coerce||!1,...Xe(s)});class _r extends Je{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==me.bigint)return this._getInvalidInput(e);let n;const i=new un;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),re(n,{code:Q.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),i.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),re(n,{code:Q.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),i.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(n=this._getOrReturnCtx(e,n),re(n,{code:Q.not_multiple_of,multipleOf:r.value,message:r.message}),i.dirty()):rt.assertNever(r);return{status:i.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return re(t,{code:Q.invalid_type,expected:me.bigint,received:t.parsedType}),ke}gte(e,t){return this.setLimit("min",e,!0,Se.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Se.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Se.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Se.toString(t))}setLimit(e,t,n,i){return new _r({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:Se.toString(i)}]})}_addCheck(e){return new _r({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:Se.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:Se.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:Se.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:Se.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Se.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}_r.create=s=>new _r({checks:[],typeName:Be.ZodBigInt,coerce:s?.coerce??!1,...Xe(s)});class jo extends Je{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==me.boolean){const n=this._getOrReturnCtx(e);return re(n,{code:Q.invalid_type,expected:me.boolean,received:n.parsedType}),ke}return Tn(e.data)}}jo.create=s=>new jo({typeName:Be.ZodBoolean,coerce:s?.coerce||!1,...Xe(s)});class xa extends Je{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==me.date){const r=this._getOrReturnCtx(e);return re(r,{code:Q.invalid_type,expected:me.date,received:r.parsedType}),ke}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return re(r,{code:Q.invalid_date}),ke}const n=new un;let i;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(i=this._getOrReturnCtx(e,i),re(i,{code:Q.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),n.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(i=this._getOrReturnCtx(e,i),re(i,{code:Q.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),n.dirty()):rt.assertNever(r);return{status:n.value,value:new Date(e.data.getTime())}}_addCheck(e){return new xa({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:Se.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:Se.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}xa.create=s=>new xa({checks:[],coerce:s?.coerce||!1,typeName:Be.ZodDate,...Xe(s)});class Rh extends Je{_parse(e){if(this._getType(e)!==me.symbol){const n=this._getOrReturnCtx(e);return re(n,{code:Q.invalid_type,expected:me.symbol,received:n.parsedType}),ke}return Tn(e.data)}}Rh.create=s=>new Rh({typeName:Be.ZodSymbol,...Xe(s)});class $o extends Je{_parse(e){if(this._getType(e)!==me.undefined){const n=this._getOrReturnCtx(e);return re(n,{code:Q.invalid_type,expected:me.undefined,received:n.parsedType}),ke}return Tn(e.data)}}$o.create=s=>new $o({typeName:Be.ZodUndefined,...Xe(s)});class Yo extends Je{_parse(e){if(this._getType(e)!==me.null){const n=this._getOrReturnCtx(e);return re(n,{code:Q.invalid_type,expected:me.null,received:n.parsedType}),ke}return Tn(e.data)}}Yo.create=s=>new Yo({typeName:Be.ZodNull,...Xe(s)});class Ch extends Je{constructor(){super(...arguments),this._any=!0}_parse(e){return Tn(e.data)}}Ch.create=s=>new Ch({typeName:Be.ZodAny,...Xe(s)});class Zo extends Je{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Tn(e.data)}}Zo.create=s=>new Zo({typeName:Be.ZodUnknown,...Xe(s)});class Ci extends Je{_parse(e){const t=this._getOrReturnCtx(e);return re(t,{code:Q.invalid_type,expected:me.never,received:t.parsedType}),ke}}Ci.create=s=>new Ci({typeName:Be.ZodNever,...Xe(s)});class Ph extends Je{_parse(e){if(this._getType(e)!==me.undefined){const n=this._getOrReturnCtx(e);return re(n,{code:Q.invalid_type,expected:me.void,received:n.parsedType}),ke}return Tn(e.data)}}Ph.create=s=>new Ph({typeName:Be.ZodVoid,...Xe(s)});class ei extends Je{_parse(e){const{ctx:t,status:n}=this._processInputParams(e),i=this._def;if(t.parsedType!==me.array)return re(t,{code:Q.invalid_type,expected:me.array,received:t.parsedType}),ke;if(i.exactLength!==null){const a=t.data.length>i.exactLength.value,o=t.data.length<i.exactLength.value;(a||o)&&(re(t,{code:a?Q.too_big:Q.too_small,minimum:o?i.exactLength.value:void 0,maximum:a?i.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:i.exactLength.message}),n.dirty())}if(i.minLength!==null&&t.data.length<i.minLength.value&&(re(t,{code:Q.too_small,minimum:i.minLength.value,type:"array",inclusive:!0,exact:!1,message:i.minLength.message}),n.dirty()),i.maxLength!==null&&t.data.length>i.maxLength.value&&(re(t,{code:Q.too_big,maximum:i.maxLength.value,type:"array",inclusive:!0,exact:!1,message:i.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((a,o)=>i.type._parseAsync(new Jn(t,a,t.path,o)))).then(a=>un.mergeArray(n,a));const r=[...t.data].map((a,o)=>i.type._parseSync(new Jn(t,a,t.path,o)));return un.mergeArray(n,r)}get element(){return this._def.type}min(e,t){return new ei({...this._def,minLength:{value:e,message:Se.toString(t)}})}max(e,t){return new ei({...this._def,maxLength:{value:e,message:Se.toString(t)}})}length(e,t){return new ei({...this._def,exactLength:{value:e,message:Se.toString(t)}})}nonempty(e){return this.min(1,e)}}ei.create=(s,e)=>new ei({type:s,minLength:null,maxLength:null,exactLength:null,typeName:Be.ZodArray,...Xe(e)});function Us(s){if(s instanceof Bt){const e={};for(const t in s.shape){const n=s.shape[t];e[t]=pi.create(Us(n))}return new Bt({...s._def,shape:()=>e})}else return s instanceof ei?new ei({...s._def,type:Us(s.element)}):s instanceof pi?pi.create(Us(s.unwrap())):s instanceof ji?ji.create(Us(s.unwrap())):s instanceof Wi?Wi.create(s.items.map(e=>Us(e))):s}class Bt extends Je{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=rt.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==me.object){const c=this._getOrReturnCtx(e);return re(c,{code:Q.invalid_type,expected:me.object,received:c.parsedType}),ke}const{status:n,ctx:i}=this._processInputParams(e),{shape:r,keys:a}=this._getCached(),o=[];if(!(this._def.catchall instanceof Ci&&this._def.unknownKeys==="strip"))for(const c in i.data)a.includes(c)||o.push(c);const l=[];for(const c of a){const h=r[c],u=i.data[c];l.push({key:{status:"valid",value:c},value:h._parse(new Jn(i,u,i.path,c)),alwaysSet:c in i.data})}if(this._def.catchall instanceof Ci){const c=this._def.unknownKeys;if(c==="passthrough")for(const h of o)l.push({key:{status:"valid",value:h},value:{status:"valid",value:i.data[h]}});else if(c==="strict")o.length>0&&(re(i,{code:Q.unrecognized_keys,keys:o}),n.dirty());else if(c!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const c=this._def.catchall;for(const h of o){const u=i.data[h];l.push({key:{status:"valid",value:h},value:c._parse(new Jn(i,u,i.path,h)),alwaysSet:h in i.data})}}return i.common.async?Promise.resolve().then(async()=>{const c=[];for(const h of l){const u=await h.key,d=await h.value;c.push({key:u,value:d,alwaysSet:h.alwaysSet})}return c}).then(c=>un.mergeObjectSync(n,c)):un.mergeObjectSync(n,l)}get shape(){return this._def.shape()}strict(e){return Se.errToObj,new Bt({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,n)=>{const i=this._def.errorMap?.(t,n).message??n.defaultError;return t.code==="unrecognized_keys"?{message:Se.errToObj(e).message??i}:{message:i}}}:{}})}strip(){return new Bt({...this._def,unknownKeys:"strip"})}passthrough(){return new Bt({...this._def,unknownKeys:"passthrough"})}extend(e){return new Bt({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new Bt({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:Be.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new Bt({...this._def,catchall:e})}pick(e){const t={};for(const n of rt.objectKeys(e))e[n]&&this.shape[n]&&(t[n]=this.shape[n]);return new Bt({...this._def,shape:()=>t})}omit(e){const t={};for(const n of rt.objectKeys(this.shape))e[n]||(t[n]=this.shape[n]);return new Bt({...this._def,shape:()=>t})}deepPartial(){return Us(this)}partial(e){const t={};for(const n of rt.objectKeys(this.shape)){const i=this.shape[n];e&&!e[n]?t[n]=i:t[n]=i.optional()}return new Bt({...this._def,shape:()=>t})}required(e){const t={};for(const n of rt.objectKeys(this.shape))if(e&&!e[n])t[n]=this.shape[n];else{let r=this.shape[n];for(;r instanceof pi;)r=r._def.innerType;t[n]=r}return new Bt({...this._def,shape:()=>t})}keyof(){return Lh(rt.objectKeys(this.shape))}}Bt.create=(s,e)=>new Bt({shape:()=>s,unknownKeys:"strip",catchall:Ci.create(),typeName:Be.ZodObject,...Xe(e)}),Bt.strictCreate=(s,e)=>new Bt({shape:()=>s,unknownKeys:"strict",catchall:Ci.create(),typeName:Be.ZodObject,...Xe(e)}),Bt.lazycreate=(s,e)=>new Bt({shape:s,unknownKeys:"strip",catchall:Ci.create(),typeName:Be.ZodObject,...Xe(e)});class va extends Je{_parse(e){const{ctx:t}=this._processInputParams(e),n=this._def.options;function i(r){for(const o of r)if(o.result.status==="valid")return o.result;for(const o of r)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;const a=r.map(o=>new ui(o.ctx.common.issues));return re(t,{code:Q.invalid_union,unionErrors:a}),ke}if(t.common.async)return Promise.all(n.map(async r=>{const a={...t,common:{...t.common,issues:[]},parent:null};return{result:await r._parseAsync({data:t.data,path:t.path,parent:a}),ctx:a}})).then(i);{let r;const a=[];for(const l of n){const c={...t,common:{...t.common,issues:[]},parent:null},h=l._parseSync({data:t.data,path:t.path,parent:c});if(h.status==="valid")return h;h.status==="dirty"&&!r&&(r={result:h,ctx:c}),c.common.issues.length&&a.push(c.common.issues)}if(r)return t.common.issues.push(...r.ctx.common.issues),r.result;const o=a.map(l=>new ui(l));return re(t,{code:Q.invalid_union,unionErrors:o}),ke}}get options(){return this._def.options}}va.create=(s,e)=>new va({options:s,typeName:Be.ZodUnion,...Xe(e)});const fi=s=>s instanceof Jo?fi(s.schema):s instanceof qi?fi(s.innerType()):s instanceof ba?[s.value]:s instanceof Xi?s.options:s instanceof el?rt.objectValues(s.enum):s instanceof Ta?fi(s._def.innerType):s instanceof $o?[void 0]:s instanceof Yo?[null]:s instanceof pi?[void 0,...fi(s.unwrap())]:s instanceof ji?[null,...fi(s.unwrap())]:s instanceof Nh||s instanceof Ea?fi(s.unwrap()):s instanceof wa?fi(s._def.innerType):[];class Ko extends Je{_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==me.object)return re(t,{code:Q.invalid_type,expected:me.object,received:t.parsedType}),ke;const n=this.discriminator,i=t.data[n],r=this.optionsMap.get(i);return r?t.common.async?r._parseAsync({data:t.data,path:t.path,parent:t}):r._parseSync({data:t.data,path:t.path,parent:t}):(re(t,{code:Q.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[n]}),ke)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,t,n){const i=new Map;for(const r of t){const a=fi(r.shape[e]);if(!a.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(const o of a){if(i.has(o))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(o)}`);i.set(o,r)}}return new Ko({typeName:Be.ZodDiscriminatedUnion,discriminator:e,options:t,optionsMap:i,...Xe(n)})}}function Qo(s,e){const t=Ri(s),n=Ri(e);if(s===e)return{valid:!0,data:s};if(t===me.object&&n===me.object){const i=rt.objectKeys(e),r=rt.objectKeys(s).filter(o=>i.indexOf(o)!==-1),a={...s,...e};for(const o of r){const l=Qo(s[o],e[o]);if(!l.valid)return{valid:!1};a[o]=l.data}return{valid:!0,data:a}}else if(t===me.array&&n===me.array){if(s.length!==e.length)return{valid:!1};const i=[];for(let r=0;r<s.length;r++){const a=s[r],o=e[r],l=Qo(a,o);if(!l.valid)return{valid:!1};i.push(l.data)}return{valid:!0,data:i}}else return t===me.date&&n===me.date&&+s==+e?{valid:!0,data:s}:{valid:!1}}class ya extends Je{_parse(e){const{status:t,ctx:n}=this._processInputParams(e),i=(r,a)=>{if(Sh(r)||Sh(a))return ke;const o=Qo(r.value,a.value);return o.valid?((Th(r)||Th(a))&&t.dirty(),{status:t.value,value:o.data}):(re(n,{code:Q.invalid_intersection_types}),ke)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([r,a])=>i(r,a)):i(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}}ya.create=(s,e,t)=>new ya({left:s,right:e,typeName:Be.ZodIntersection,...Xe(t)});class Wi extends Je{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==me.array)return re(n,{code:Q.invalid_type,expected:me.array,received:n.parsedType}),ke;if(n.data.length<this._def.items.length)return re(n,{code:Q.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),ke;!this._def.rest&&n.data.length>this._def.items.length&&(re(n,{code:Q.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const r=[...n.data].map((a,o)=>{const l=this._def.items[o]||this._def.rest;return l?l._parse(new Jn(n,a,n.path,o)):null}).filter(a=>!!a);return n.common.async?Promise.all(r).then(a=>un.mergeArray(t,a)):un.mergeArray(t,r)}get items(){return this._def.items}rest(e){return new Wi({...this._def,rest:e})}}Wi.create=(s,e)=>{if(!Array.isArray(s))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new Wi({items:s,typeName:Be.ZodTuple,rest:null,...Xe(e)})};class Ma extends Je{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==me.object)return re(n,{code:Q.invalid_type,expected:me.object,received:n.parsedType}),ke;const i=[],r=this._def.keyType,a=this._def.valueType;for(const o in n.data)i.push({key:r._parse(new Jn(n,o,n.path,o)),value:a._parse(new Jn(n,n.data[o],n.path,o)),alwaysSet:o in n.data});return n.common.async?un.mergeObjectAsync(t,i):un.mergeObjectSync(t,i)}get element(){return this._def.valueType}static create(e,t,n){return t instanceof Je?new Ma({keyType:e,valueType:t,typeName:Be.ZodRecord,...Xe(n)}):new Ma({keyType:di.create(),valueType:e,typeName:Be.ZodRecord,...Xe(t)})}}class Ih extends Je{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==me.map)return re(n,{code:Q.invalid_type,expected:me.map,received:n.parsedType}),ke;const i=this._def.keyType,r=this._def.valueType,a=[...n.data.entries()].map(([o,l],c)=>({key:i._parse(new Jn(n,o,n.path,[c,"key"])),value:r._parse(new Jn(n,l,n.path,[c,"value"]))}));if(n.common.async){const o=new Map;return Promise.resolve().then(async()=>{for(const l of a){const c=await l.key,h=await l.value;if(c.status==="aborted"||h.status==="aborted")return ke;(c.status==="dirty"||h.status==="dirty")&&t.dirty(),o.set(c.value,h.value)}return{status:t.value,value:o}})}else{const o=new Map;for(const l of a){const c=l.key,h=l.value;if(c.status==="aborted"||h.status==="aborted")return ke;(c.status==="dirty"||h.status==="dirty")&&t.dirty(),o.set(c.value,h.value)}return{status:t.value,value:o}}}}Ih.create=(s,e,t)=>new Ih({valueType:e,keyType:s,typeName:Be.ZodMap,...Xe(t)});class xr extends Je{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==me.set)return re(n,{code:Q.invalid_type,expected:me.set,received:n.parsedType}),ke;const i=this._def;i.minSize!==null&&n.data.size<i.minSize.value&&(re(n,{code:Q.too_small,minimum:i.minSize.value,type:"set",inclusive:!0,exact:!1,message:i.minSize.message}),t.dirty()),i.maxSize!==null&&n.data.size>i.maxSize.value&&(re(n,{code:Q.too_big,maximum:i.maxSize.value,type:"set",inclusive:!0,exact:!1,message:i.maxSize.message}),t.dirty());const r=this._def.valueType;function a(l){const c=new Set;for(const h of l){if(h.status==="aborted")return ke;h.status==="dirty"&&t.dirty(),c.add(h.value)}return{status:t.value,value:c}}const o=[...n.data.values()].map((l,c)=>r._parse(new Jn(n,l,n.path,c)));return n.common.async?Promise.all(o).then(l=>a(l)):a(o)}min(e,t){return new xr({...this._def,minSize:{value:e,message:Se.toString(t)}})}max(e,t){return new xr({...this._def,maxSize:{value:e,message:Se.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}xr.create=(s,e)=>new xr({valueType:s,minSize:null,maxSize:null,typeName:Be.ZodSet,...Xe(e)});class Jo extends Je{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}Jo.create=(s,e)=>new Jo({getter:s,typeName:Be.ZodLazy,...Xe(e)});class ba extends Je{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return re(t,{received:t.data,code:Q.invalid_literal,expected:this._def.value}),ke}return{status:"valid",value:e.data}}get value(){return this._def.value}}ba.create=(s,e)=>new ba({value:s,typeName:Be.ZodLiteral,...Xe(e)});function Lh(s,e){return new Xi({values:s,typeName:Be.ZodEnum,...Xe(e)})}class Xi extends Je{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),n=this._def.values;return re(t,{expected:rt.joinValues(n),received:t.parsedType,code:Q.invalid_type}),ke}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),n=this._def.values;return re(t,{received:t.data,code:Q.invalid_enum_value,options:n}),ke}return Tn(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return Xi.create(e,{...this._def,...t})}exclude(e,t=this._def){return Xi.create(this.options.filter(n=>!e.includes(n)),{...this._def,...t})}}Xi.create=Lh;class el extends Je{_parse(e){const t=rt.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==me.string&&n.parsedType!==me.number){const i=rt.objectValues(t);return re(n,{expected:rt.joinValues(i),received:n.parsedType,code:Q.invalid_type}),ke}if(this._cache||(this._cache=new Set(rt.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const i=rt.objectValues(t);return re(n,{received:n.data,code:Q.invalid_enum_value,options:i}),ke}return Tn(e.data)}get enum(){return this._def.values}}el.create=(s,e)=>new el({values:s,typeName:Be.ZodNativeEnum,...Xe(e)});class Sa extends Je{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==me.promise&&t.common.async===!1)return re(t,{code:Q.invalid_type,expected:me.promise,received:t.parsedType}),ke;const n=t.parsedType===me.promise?t.data:Promise.resolve(t.data);return Tn(n.then(i=>this._def.type.parseAsync(i,{path:t.path,errorMap:t.common.contextualErrorMap})))}}Sa.create=(s,e)=>new Sa({type:s,typeName:Be.ZodPromise,...Xe(e)});class qi extends Je{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===Be.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:n}=this._processInputParams(e),i=this._def.effect||null,r={addIssue:a=>{re(n,a),a.fatal?t.abort():t.dirty()},get path(){return n.path}};if(r.addIssue=r.addIssue.bind(r),i.type==="preprocess"){const a=i.transform(n.data,r);if(n.common.async)return Promise.resolve(a).then(async o=>{if(t.value==="aborted")return ke;const l=await this._def.schema._parseAsync({data:o,path:n.path,parent:n});return l.status==="aborted"?ke:l.status==="dirty"||t.value==="dirty"?gr(l.value):l});{if(t.value==="aborted")return ke;const o=this._def.schema._parseSync({data:a,path:n.path,parent:n});return o.status==="aborted"?ke:o.status==="dirty"||t.value==="dirty"?gr(o.value):o}}if(i.type==="refinement"){const a=o=>{const l=i.refinement(o,r);if(n.common.async)return Promise.resolve(l);if(l instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(n.common.async===!1){const o=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return o.status==="aborted"?ke:(o.status==="dirty"&&t.dirty(),a(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(o=>o.status==="aborted"?ke:(o.status==="dirty"&&t.dirty(),a(o.value).then(()=>({status:t.value,value:o.value}))))}if(i.type==="transform")if(n.common.async===!1){const a=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!Ds(a))return ke;const o=i.transform(a.value,r);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(a=>Ds(a)?Promise.resolve(i.transform(a.value,r)).then(o=>({status:t.value,value:o})):ke);rt.assertNever(i)}}qi.create=(s,e,t)=>new qi({schema:s,typeName:Be.ZodEffects,effect:e,...Xe(t)}),qi.createWithPreprocess=(s,e,t)=>new qi({schema:e,effect:{type:"preprocess",transform:s},typeName:Be.ZodEffects,...Xe(t)});class pi extends Je{_parse(e){return this._getType(e)===me.undefined?Tn(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}pi.create=(s,e)=>new pi({innerType:s,typeName:Be.ZodOptional,...Xe(e)});class ji extends Je{_parse(e){return this._getType(e)===me.null?Tn(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}ji.create=(s,e)=>new ji({innerType:s,typeName:Be.ZodNullable,...Xe(e)});class Ta extends Je{_parse(e){const{ctx:t}=this._processInputParams(e);let n=t.data;return t.parsedType===me.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Ta.create=(s,e)=>new Ta({innerType:s,typeName:Be.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...Xe(e)});class wa extends Je{_parse(e){const{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},i=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return _a(i)?i.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new ui(n.common.issues)},input:n.data})})):{status:"valid",value:i.status==="valid"?i.value:this._def.catchValue({get error(){return new ui(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}}wa.create=(s,e)=>new wa({innerType:s,typeName:Be.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...Xe(e)});class Dh extends Je{_parse(e){if(this._getType(e)!==me.nan){const n=this._getOrReturnCtx(e);return re(n,{code:Q.invalid_type,expected:me.nan,received:n.parsedType}),ke}return{status:"valid",value:e.data}}}Dh.create=s=>new Dh({typeName:Be.ZodNaN,...Xe(s)});class Nh extends Je{_parse(e){const{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}}class tl extends Je{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return r.status==="aborted"?ke:r.status==="dirty"?(t.dirty(),gr(r.value)):this._def.out._parseAsync({data:r.value,path:n.path,parent:n})})();{const i=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return i.status==="aborted"?ke:i.status==="dirty"?(t.dirty(),{status:"dirty",value:i.value}):this._def.out._parseSync({data:i.value,path:n.path,parent:n})}}static create(e,t){return new tl({in:e,out:t,typeName:Be.ZodPipeline})}}class Ea extends Je{_parse(e){const t=this._def.innerType._parse(e),n=i=>(Ds(i)&&(i.value=Object.freeze(i.value)),i);return _a(t)?t.then(i=>n(i)):n(t)}unwrap(){return this._def.innerType}}Ea.create=(s,e)=>new Ea({innerType:s,typeName:Be.ZodReadonly,...Xe(e)});var Be;(function(s){s.ZodString="ZodString",s.ZodNumber="ZodNumber",s.ZodNaN="ZodNaN",s.ZodBigInt="ZodBigInt",s.ZodBoolean="ZodBoolean",s.ZodDate="ZodDate",s.ZodSymbol="ZodSymbol",s.ZodUndefined="ZodUndefined",s.ZodNull="ZodNull",s.ZodAny="ZodAny",s.ZodUnknown="ZodUnknown",s.ZodNever="ZodNever",s.ZodVoid="ZodVoid",s.ZodArray="ZodArray",s.ZodObject="ZodObject",s.ZodUnion="ZodUnion",s.ZodDiscriminatedUnion="ZodDiscriminatedUnion",s.ZodIntersection="ZodIntersection",s.ZodTuple="ZodTuple",s.ZodRecord="ZodRecord",s.ZodMap="ZodMap",s.ZodSet="ZodSet",s.ZodFunction="ZodFunction",s.ZodLazy="ZodLazy",s.ZodLiteral="ZodLiteral",s.ZodEnum="ZodEnum",s.ZodEffects="ZodEffects",s.ZodNativeEnum="ZodNativeEnum",s.ZodOptional="ZodOptional",s.ZodNullable="ZodNullable",s.ZodDefault="ZodDefault",s.ZodCatch="ZodCatch",s.ZodPromise="ZodPromise",s.ZodBranded="ZodBranded",s.ZodPipeline="ZodPipeline",s.ZodReadonly="ZodReadonly"})(Be||(Be={}));const ut=di.create,mt=Ns.create,Pi=jo.create,Uh=Zo.create;Ci.create;const Fs=ei.create,Mt=Bt.create,Fh=va.create,kh=Ko.create;ya.create,Wi.create;const nl=Ma.create,Ae=ba.create,il=Xi.create;Sa.create,pi.create,ji.create;const On=2,et="playedu-game-sdk",wt=Fh([Ae(1),Ae(2)]),a_=Fh([mt().finite(),ut().max(64),Pi()]),Aa=nl(a_);kh("type",[Mt({channel:Ae(et),protocolVersion:wt,type:Ae("ready"),gameId:ut().min(2).max(40),gameVersion:ut().min(1).max(32)}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("requestQuestion"),mode:il(["inline","overlay"]).optional(),maxChoices:mt().int().min(2).max(4).optional(),context:ut().max(48).optional(),reason:ut().max(40).optional()}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("submitAnswer"),token:ut().min(4).max(40),choiceIndex:mt().int().min(-1).max(3),responseMs:mt().int().min(0).max(12e4)}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("reportPerformance"),value:mt().finite().min(0).max(1e7),difficulty:ut().min(1).max(24),crashes:mt().int().min(0).max(500).optional(),matchResult:Mt({placement:mt().int().min(1).max(16),totalPlayers:mt().int().min(2).max(16),margin:mt().min(0).max(1).default(.5),opponentIds:Fs(ut().max(48)).max(15).default([]),vsBotsOnly:Pi().default(!1)}).optional(),final:Pi().optional()}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("room"),data:nl(Uh())}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("hostKey"),key:il(["r","t"])}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("loading"),pct:mt().min(0).max(100)}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("presenceJoin"),roomKey:ut().min(1).max(48),maxPlayers:mt().int().min(2).max(12).optional()}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("presenceUpdate"),state:Aa}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("presenceEvent"),eventType:ut().min(1).max(32),payload:Aa.optional()}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("saveGhost"),durationMs:mt().int().min(1e3).max(6e5),frames:Fs(mt().finite()).max(600)})]);const o_=kh("type",[Mt({channel:Ae(et),protocolVersion:wt,type:Ae("init"),difficulty:ut().min(1).max(24),roundLengthSec:mt().int().min(15).max(3600),reducedMotion:Pi(),perfIntervalMs:mt().int().min(5e3).max(3e4),presenceHz:mt().min(1).max(6).optional(),muted:Pi().optional(),volume:mt().min(0).max(1).optional(),playerId:ut().max(64).optional(),playerName:ut().max(40).optional(),packId:ut().max(40).optional(),seed:mt().int().min(0).optional(),variant:ut().max(40).optional()}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("roundStart"),round:mt().int().min(1),difficulty:ut().min(1).max(24),roundEndsAt:mt(),seed:mt().int().min(0).optional(),variant:ut().max(40).optional(),roundLengthSec:mt().int().min(15).max(3600).optional()}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("roundEnd"),round:mt().int().min(1)}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("pause")}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("resume")}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("questionStart")}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("inlineQuestion"),token:ut().min(4).max(40),prompt:ut().max(500),choices:Fs(ut().max(500)).min(2).max(4),imageUrl:ut().max(500).nullable().optional(),timeLimitSec:mt().int().min(5).max(60),context:ut().max(48).optional()}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("questionResult"),token:ut().max(40).optional(),correct:Pi(),streak:mt().int().min(0),pointsDelta:mt().int(),correctAnswer:ut().max(500).optional()}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("penaltyStart"),durationMs:mt().int().min(0).max(15e3),reason:il(["wrong_answer","timeout"])}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("penaltyEnd")}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("presencePeers"),roomKey:ut(),peers:Fs(Mt({id:ut(),name:ut(),avatar:ut().nullable().optional(),bot:Pi().optional(),state:Aa.optional()}))}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("presenceEvent"),fromId:ut(),eventType:ut(),payload:Aa.optional()}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("ghostsLoaded"),ghosts:Fs(Mt({id:ut(),name:ut(),durationMs:mt().int(),frames:Fs(mt())}))}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("room"),data:nl(Uh())}),Mt({channel:Ae(et),protocolVersion:wt,type:Ae("audioSettings"),muted:Pi(),volume:mt().min(0).max(1)})]);function l_(s,e="*"){let t=12e3,n=0,i=333,r=0,a={};const o=new Set,l=new Set,c=d=>{const f=o_.safeParse(d.data);if(!f.success)return;const p=f.data;switch(p.type){case"init":t=p.perfIntervalMs,p.presenceHz&&(i=Math.max(200,Math.round(1e3/Math.min(4,p.presenceHz)))),s.onInit?.(p);break;case"roundStart":s.onRoundStart?.(p);break;case"roundEnd":s.onRoundEnd?.(p);break;case"pause":s.onPause?.();break;case"resume":s.onResume?.();break;case"questionStart":s.onQuestionStart?.();break;case"inlineQuestion":s.onInlineQuestion?.(p);break;case"questionResult":s.onQuestionResult?.(p);break;case"penaltyStart":s.onPenaltyStart?.(p);break;case"penaltyEnd":s.onPenaltyEnd?.();break;case"presencePeers":for(const _ of o)_(p.peers,p.roomKey);break;case"presenceEvent":for(const _ of l)_(p.fromId,p.eventType,p.payload);break;case"ghostsLoaded":s.onGhostsLoaded?.(p.ghosts);break;case"room":s.onRoom?.(p.data);break;case"audioSettings":s.onAudioSettings?.(p.muted,p.volume);break}};typeof window<"u"&&window.addEventListener("message",c);const h=d=>{typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.postMessage(d,e)};return{protocolVersion:On,ready(d,f){h({channel:et,protocolVersion:On,type:"ready",gameId:d,gameVersion:f})},requestQuestion(d){h(typeof d=="string"||!d?{channel:et,protocolVersion:On,type:"requestQuestion",mode:"overlay",reason:d}:{channel:et,protocolVersion:On,type:"requestQuestion",mode:d.mode??"inline",maxChoices:d.maxChoices,context:d.context,reason:d.reason})},submitAnswer(d,f,p){h({channel:et,protocolVersion:On,type:"submitAnswer",token:d,choiceIndex:f,responseMs:Math.max(0,Math.round(p))})},reportPerformance(d){const f=Date.now();!d.final&&f-n<t*.85||(n=f,h({channel:et,protocolVersion:On,type:"reportPerformance",value:Math.max(0,Math.round(d.value)),difficulty:d.difficulty,crashes:d.crashes,matchResult:d.matchResult?{placement:d.matchResult.placement,totalPlayers:d.matchResult.totalPlayers,margin:d.matchResult.margin??.5,opponentIds:d.matchResult.opponentIds??[],vsBotsOnly:d.matchResult.vsBotsOnly??!1}:void 0,final:d.final}))},saveGhost(d,f){h({channel:et,protocolVersion:On,type:"saveGhost",durationMs:Math.max(1e3,Math.round(d)),frames:f.slice(0,600)})},presence:{join(d,f=8){a={},h({channel:et,protocolVersion:On,type:"presenceJoin",roomKey:d,maxPlayers:f})},update(d){const f=Date.now();if(f-r<i)return;const p={};let _=0;for(const[g,m]of Object.entries(d))a[g]!==m&&(p[g]=m,a[g]=m,_++);_!==0&&(r=f,h({channel:et,protocolVersion:On,type:"presenceUpdate",state:p}))},event(d,f){h({channel:et,protocolVersion:On,type:"presenceEvent",eventType:d,payload:f})},onPeers(d){return o.add(d),()=>o.delete(d)},onEvent(d){return l.add(d),()=>l.delete(d)}},sendRoom(d){h({channel:et,protocolVersion:On,type:"room",data:d})},destroy(){typeof window<"u"&&window.removeEventListener("message",c),o.clear(),l.clear()}}}class c_{constructor(e,t){be(this,"deps");be(this,"ready",null);be(this,"wanted",!1);be(this,"lastReq");be(this,"polling",!1);be(this,"round",0);be(this,"timedOut",new Set);this.deps=e,this.lastReq=t}want(e){if(this.lastReq=e,this.ready){const t=this.ready;this.ready=null,queueMicrotask(()=>this.deps.deliver(t));return}this.wanted=!0,this.poll()}cancel(){this.wanted=!1}giveBack(e){this.ready??(this.ready=e)}receive(e){this.wanted?(this.wanted=!1,this.deps.deliver(e)):this.ready=e}startRound(e){e!==this.round&&(this.round=e,this.ready=null,this.poll())}prefetch(){this.poll()}markTimedOut(e){this.timedOut.add(e)}consumeTimeout(e){return e!==void 0&&this.timedOut.delete(e)}get hasReady(){return this.ready!==null}poll(){if(this.polling)return;this.polling=!0;const e=this.deps.setTimer??((n,i)=>setTimeout(n,i)),t=()=>{if(this.ready){this.polling=!1;return}this.deps.request(this.lastReq),e(t,this.deps.retryMs??700)};t()}}const h_=["#2f6bff","#e6246f","#12a150","#f59e0b"],u_=["A","B","C","D"],d_=['<circle cx="8" cy="8" r="6"/>','<path d="M8 1l7 7-7 7-7-7z"/>','<path d="M8 2l7 12H1z"/>','<rect x="2.5" y="2.5" width="11" height="11" rx="2"/>'],Bh=113.1,f_=`
.qr{position:absolute;top:12px;left:50%;transform:translateX(-50%);width:min(920px,calc(100% - 24px));z-index:26;display:none;flex-direction:column;gap:10px;padding:12px 14px 14px;pointer-events:none;color:#1b1f4a;font-family:'Fredoka','Baloo 2','Trebuchet MS',system-ui,sans-serif;background:#fff;border:4px solid #1b1f4a;border-radius:26px;box-shadow:0 7px 0 #1b1f4a}
.qr.on{display:flex;animation:qr-in .42s cubic-bezier(.25,1.5,.5,1) both}
.qr-head{display:flex;align-items:center;gap:12px}
.qr-img{height:84px;max-width:32%;object-fit:contain;border-radius:12px;background:#fff;border:3px solid #1b1f4a;flex:0 0 auto}
.qr-text{flex:1;min-width:0}
.qr-tag{display:inline-block;margin-bottom:4px;padding:1px 10px;border-radius:999px;background:var(--qr-accent);color:#1b1f4a;font-size:13px;font-weight:700;line-height:1.4}
.qr-tag[hidden]{display:none}
.qr-prompt{font-size:clamp(19px,2.7vw,31px);font-weight:700;line-height:1.16;overflow-wrap:anywhere;max-height:3.5em;overflow:hidden}
.qr-ring{position:relative;width:54px;height:54px;flex:0 0 54px;display:grid;place-items:center;font-size:20px;font-weight:700;font-variant-numeric:tabular-nums}
.qr-ring svg{position:absolute;inset:0;transform:rotate(-90deg)}
.qr.hurry .qr-ring{color:#e11d48;animation:qr-beat .5s ease-in-out infinite}
.qr-grid{display:grid;gap:9px;grid-template-columns:repeat(var(--qr-n),minmax(0,1fr))}
.qr-chip{display:flex;align-items:center;gap:8px;min-height:50px;padding:7px 11px;border:4px solid #1b1f4a;border-radius:16px;background:var(--c);color:var(--t);font-weight:700;font-size:clamp(14px,1.55vw,19px);line-height:1.16;font-family:inherit;text-align:left;overflow-wrap:anywhere;box-shadow:0 4px 0 #1b1f4a,inset 0 3px 0 rgba(255,255,255,.3);transition:transform .16s cubic-bezier(.3,1.7,.6,1),opacity .16s}
.qr-chip.long{font-size:clamp(13px,1.3vw,16px)}
.qr-chip b{display:inline-flex;align-items:center;justify-content:center;gap:4px;flex:0 0 auto;min-width:46px;height:30px;padding:0 6px;border-radius:9px;background:#fff;color:#1b1f4a;font-size:17px}
.qr-chip svg{width:14px;height:14px;fill:var(--c)}
.qr.aim .qr-chip{opacity:.62}
.qr.aim .qr-chip.lit{opacity:1;transform:scale(1.07) rotate(-1deg);outline:4px solid #ffd23f;outline-offset:0}
.qr.pick .qr-chip{pointer-events:auto;cursor:pointer;opacity:1}
.qr.pick .qr-chip:hover,.qr.pick .qr-chip:focus-visible{transform:scale(1.06);outline:4px solid #ffd23f}
@keyframes qr-in{from{transform:translate(-50%,-120%) rotate(-2deg)}to{transform:translateX(-50%)}}
@keyframes qr-beat{50%{transform:scale(1.18)}}
@media (prefers-reduced-motion:reduce){.qr.on,.qr.hurry .qr-ring{animation:none}}
@media (max-width:760px){.qr{top:6px;gap:6px;padding:8px 9px 10px;border-radius:18px}.qr-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.qr-chip{min-height:38px;padding:4px 7px;border-width:3px;border-radius:12px}.qr-chip b{min-width:38px;height:24px;font-size:14px}.qr-img{height:56px}.qr-ring{width:44px;height:44px;flex-basis:44px;font-size:16px}}
@media (max-height:480px){.qr{top:4px;gap:5px;padding:5px 8px 7px;border-width:3px;border-radius:16px;box-shadow:0 4px 0 #1b1f4a}.qr-head{gap:8px}.qr-tag{display:none}.qr-prompt{font-size:17px;line-height:1.12;max-height:2.3em}.qr-img{height:46px;border-width:2px}.qr-ring{width:32px;height:32px;flex-basis:32px;font-size:14px}.qr-ring svg{width:32px;height:32px}.qr-grid{gap:6px}.qr-chip{min-height:34px;padding:2px 7px;gap:6px;border-width:3px;border-radius:11px;font-size:14px;line-height:1.05;box-shadow:0 2px 0 #1b1f4a}.qr-chip.long{font-size:12px}.qr-chip b{min-width:36px;height:22px;font-size:13px}}
@media (max-width:1500px){.qr-open .qr-yield{visibility:hidden}}
`;let vr=null;function p_(s){vr=s&&/^https:\/\//.test(s)?s:null}class m_{constructor(e,t){be(this,"hudRoot");be(this,"opts");be(this,"el");be(this,"prompt");be(this,"tag");be(this,"img");be(this,"grid");be(this,"ring");be(this,"secs");be(this,"chips",[]);be(this,"lit",-1);if(this.hudRoot=e,this.opts=t,!document.getElementById("qr-css")){const i=document.createElement("style");i.id="qr-css",i.textContent=f_,document.head.appendChild(i)}this.el=document.createElement("div"),this.el.className="qr",this.el.dataset.testid="question-ribbon",this.el.setAttribute("role","group"),this.el.setAttribute("aria-label","Question"),this.el.style.setProperty("--qr-accent",t.accent),this.el.innerHTML=`<div class="qr-head"><img class="qr-img" alt="Picture for this question" hidden><div class="qr-text"><span class="qr-tag"></span><div class="qr-prompt" data-testid="question-prompt" aria-live="polite"></div></div><div class="qr-ring"><svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="18" fill="none" stroke="#e4e7f5" stroke-width="5"/><circle class="qr-prog" cx="23" cy="23" r="18" fill="none" stroke-width="5" stroke-linecap="round" stroke-dasharray="${Bh}"/></svg><span></span></div></div><div class="qr-grid"></div>`;const n=i=>this.el.querySelector(i);this.prompt=n(".qr-prompt"),this.tag=n(".qr-tag"),this.img=n(".qr-img"),this.grid=n(".qr-grid"),this.ring=n(".qr-prog"),this.secs=n(".qr-ring span"),e.appendChild(this.el)}get isOpen(){return this.el.classList.contains("on")}show(e,t,n={}){this.prompt.textContent=e,this.tag.textContent=n.tag??"",this.tag.hidden=!n.tag,this.img.hidden=vr===null,vr?this.img.src=vr:this.img.removeAttribute("src"),vr=null,this.lit=-1,this.grid.style.setProperty("--qr-n",String(t.length)),this.grid.replaceChildren(),this.chips=t.map((i,r)=>{const a=document.createElement("button");return a.type="button",a.className=`qr-chip${i.label.length>34?" long":""}`,a.dataset.laneIdx=String(r),a.tabIndex=n.pickable?0:-1,a.style.setProperty("--c",h_[r%4]),a.style.setProperty("--t",r%4===3?"#0b0f19":"#fff"),a.innerHTML=`<b>${n.digits?r+1:u_[r]??r+1}<svg viewBox="0 0 16 16" aria-hidden="true">${d_[r%4]}</svg></b><span></span>`,a.querySelector("span").textContent=i.label,n.pickable&&a.addEventListener("click",()=>this.opts.onPick?.(r)),this.grid.appendChild(a),a}),this.el.classList.toggle("pick",!!n.pickable),this.el.classList.remove("aim","hurry"),this.el.classList.add("on"),this.hudRoot.classList.add("qr-open")}hide(){this.el.classList.remove("on"),this.hudRoot.classList.remove("qr-open"),this.chips=[],this.lit=-1}setLit(e){e!==this.lit&&(this.lit=e,this.el.classList.toggle("aim",e>=0),this.chips.forEach((t,n)=>{t.classList.toggle("lit",n===e),t.dataset.lit=String(n===e)}))}get litIndex(){return this.lit}setTime(e,t){const n=Math.max(0,e);this.secs.textContent=String(Math.ceil(n)),this.ring.setAttribute("stroke-dashoffset",(Bh*(1-Math.min(1,n/Math.max(1,t)))).toFixed(1)),this.ring.setAttribute("stroke",n<=3?"#ff4d6d":"#21c17a"),this.el.classList.toggle("hurry",n<=3)}get promptFontPx(){return this.isOpen&&parseFloat(getComputedStyle(this.prompt).fontSize)||0}}function g_(s,e,t,n){const i=e.trim().split(/\s+/);for(let r=n.max;;r-=2){s.font=`${n.weight} ${r}px ${n.family}`;const a=[];let o="";for(const d of i){const f=o?`${o} ${d}`:d;o&&s.measureText(f).width>t.w?(a.push(o),o=d):o=f}o&&a.push(o);const l=r*1.12;if(!(a.length*l<=t.h&&a.every(d=>s.measureText(d).width<=t.w))&&r>n.min)continue;const h=a.slice(0,Math.max(1,Math.floor(t.h/l)));h.length<a.length&&(h[h.length-1]=`${h[h.length-1].slice(0,-1)}…`),s.textAlign="center",s.textBaseline="middle";const u=t.y+t.h/2-(h.length-1)*l/2;h.forEach((d,f)=>s.fillText(d,t.x+t.w/2,u+f*l,t.w));return}}const Oh=[{prompt:"What is 8 × 7?",choices:["56","54","63","48"],correctIndex:0},{prompt:"Which planet is closest to the Sun?",choices:["Mercury","Venus","Mars","Earth"],correctIndex:0},{prompt:"What is the capital of Japan?",choices:["Tokyo","Kyoto","Osaka","Sapporo"],correctIndex:0},{prompt:"Water boils at what temperature (°C)?",choices:["100°C","90°C","80°C","120°C"],correctIndex:0},{prompt:"How many continents are on Earth?",choices:["7","6","5","8"],correctIndex:0},{prompt:"Which gas do plants absorb for photosynthesis?",choices:["Carbon dioxide","Oxygen","Helium","Neon"],correctIndex:0}];function __(s){const e=typeof window<"u"&&window.parent===window;let t=0,n=0;const i=new Map;let r=0;const a=s.handlers,o=l_({...a,onRoundStart:c=>{l.startRound(c.round),a.onRoundStart?.(c)},onInlineQuestion:c=>l.receive(c),onQuestionResult:c=>{if(l.consumeTimeout(c.token)){r=Date.now()+1e3;return}a.onQuestionResult?.(c)},onPenaltyStart:c=>{Date.now()<r||a.onPenaltyStart?.(c)}}),l=new c_({request:c=>o.requestQuestion({mode:"inline",...c}),deliver:c=>{p_(c.imageUrl),a.onInlineQuestion?.(c)}},{maxChoices:4});if(queueMicrotask(()=>o.ready(s.gameId,s.gameVersion)),!e){const c=s.sabotageKeys??{throwIt:"R",next:"T"};window.addEventListener("keydown",h=>{const u=h.code===`Key${c.throwIt}`?"r":h.code===`Key${c.next}`?"t":null;!u||h.repeat||h.ctrlKey||h.metaKey||h.altKey||window.parent.postMessage({channel:"playedu-game-sdk",protocolVersion:2,type:"hostKey",key:u},"*")})}return e&&window.setTimeout(()=>{s.handlers.onInit?.({channel:"playedu-game-sdk",protocolVersion:2,type:"init",difficulty:"normal",roundLengthSec:90,reducedMotion:!1,perfIntervalMs:1e4,presenceHz:3,muted:!1,volume:.7,playerId:"local_player",playerName:"Player"}),s.handlers.onRoundStart?.({channel:"playedu-game-sdk",protocolVersion:2,type:"roundStart",round:1,difficulty:"normal",roundEndsAt:Date.now()+9e4})},150),{client:o,isStandalone:e,requestInlineQuestion(c){if(e){const h=Oh[t%Oh.length];t++;const u=c?.maxChoices??4,d=Array.from({length:Math.min(u,h.choices.length)},(b,T)=>T),f=t%d.length,p=d.map((b,T)=>d[(T+f)%d.length]),_=p.map(b=>h.choices[b]),g=p.indexOf(h.correctIndex),m=`demo_${t}`;i.set(m,{idx:g,text:h.choices[h.correctIndex]}),s.handlers.onInlineQuestion?.({channel:"playedu-game-sdk",protocolVersion:2,type:"inlineQuestion",token:m,prompt:h.prompt,choices:_,timeLimitSec:15,context:c?.context});return}l.want(c??{maxChoices:4})},cancelInlineQuestion:()=>l.cancel(),returnInlineQuestion:c=>l.giveBack(c),submitTimeout(c,h){return e?!1:(l.markTimedOut(c),o.submitAnswer(c,-1,h),l.prefetch(),!0)},submitInlineAnswer(c,h,u){if(e&&i.has(c)){const d=i.get(c);i.delete(c);const f=h===d.idx;n=f?n+1:0,s.handlers.onQuestionResult?.({channel:"playedu-game-sdk",protocolVersion:2,type:"questionResult",token:c,correct:f,streak:n,pointsDelta:f?120:-25,correctAnswer:d.text}),f||(s.handlers.onPenaltyStart?.({channel:"playedu-game-sdk",protocolVersion:2,type:"penaltyStart",durationMs:2500,reason:"wrong_answer"}),window.setTimeout(()=>s.handlers.onPenaltyEnd?.(),2500));return}o.submitAnswer(c,h,u),l.prefetch()},onPeers:c=>o.presence.onPeers(c),onEvent:c=>o.presence.onEvent(c)}}class x_{constructor(e){be(this,"apply");be(this,"reasons",new Set);this.apply=e,document.addEventListener("visibilitychange",()=>this.set("hidden",document.hidden))}set(e,t){const n=this.reasons.size>0;t?this.reasons.add(e):this.reasons.delete(e);const i=this.reasons.size>0;n!==i&&this.apply(i)}has(e){return this.reasons.has(e)}}const yr=52,sl=9;function v_(s,e){const t=Math.hypot(s,e);if(t<sl)return{axisX:0,axisY:0,left:!1,right:!1,up:!1,down:!1};const n=Math.min(1,(t-sl)/(yr-sl-8)),[i,r]=[s/t,e/t];return{axisX:i*n,axisY:r*n,left:i<-.383,right:i>.383,up:r<-.383,down:r>.383}}function y_(s,e){s.style.touchAction="none";const t=!!window.matchMedia?.("(pointer: coarse)").matches,n=document.createElement("div");n.setAttribute("aria-hidden","true"),n.className="gk-stick",n.style.cssText=`position:absolute;left:22px;bottom:clamp(20px,9vh,84px);width:${yr*2+12}px;height:${yr*2+12}px;border-radius:50%;background:rgba(11,15,25,.34);border:3px solid rgba(255,255,255,.6);z-index:11;pointer-events:none;opacity:.6;transition:opacity .15s;display:${t?"block":"none"};`;const i=document.createElement("div");i.style.cssText="position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px;border-radius:50%;background:#fff;box-shadow:0 3px 0 rgba(0,0,0,.35);",n.append(i),s.append(n);let r=null,[a,o]=[0,0];const l=(f,p)=>{Object.assign(e.state,v_(f,p)),i.style.transform=`translate(${f}px,${p}px)`},c=()=>{r=null,l(0,0),n.style.transform="",n.style.opacity=".6"},h=f=>{if(f.pointerType==="mouse"||r!==null||!(f.target===s||f.target instanceof HTMLCanvasElement))return;const p=s.getBoundingClientRect(),[_,g]=[f.clientX-p.left,f.clientY-p.top];if(_>p.width*.46||g<p.height*.28)return;f.preventDefault(),f.stopPropagation(),r=f.pointerId,n.style.display="block";const m=yr+6;n.style.transform="";const b=n.getBoundingClientRect();[a,o]=[Math.max(m*.8,_),Math.min(p.height-m*.8,g)],n.style.transform=`translate(${a-(b.left-p.left+m)}px,${o-(b.top-p.top+m)}px)`,n.style.opacity="1",l(_-a,g-o)},u=f=>{if(f.pointerId!==r)return;f.stopPropagation();const p=s.getBoundingClientRect(),[_,g]=[f.clientX-p.left-a,f.clientY-p.top-o],m=Math.min(1,yr/Math.max(1,Math.hypot(_,g)));l(_*m,g*m)},d=f=>{f.pointerId===r&&c()};s.addEventListener("pointerdown",h,{capture:!0}),window.addEventListener("pointermove",u,{capture:!0}),window.addEventListener("pointerup",d,{capture:!0}),window.addEventListener("pointercancel",d,{capture:!0}),window.addEventListener("blur",c)}function M_(s,e,t){let n=null,[i,r,a,o]=[0,0,0,0];s.addEventListener("pointerdown",c=>{n!==null||!(c.target===s||c.target instanceof HTMLCanvasElement)||([n,i,r,a,o]=[c.pointerId,c.clientX,c.clientY,0,c.timeStamp])}),window.addEventListener("pointermove",c=>{if(c.pointerId!==n)return;const[h,u]=[c.clientX-i,c.clientY-r];[i,r]=[c.clientX,c.clientY];const d=a;a+=Math.abs(h)+Math.abs(u),(c.pointerType==="mouse"||d>12)&&e(h,u)});const l=c=>{c.pointerId===n&&(n=null,c.type==="pointerup"&&c.pointerType!=="mouse"&&a<=12&&c.timeStamp-o<300&&t?.())};return window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l),window.addEventListener("blur",()=>n=null),{get held(){return n!==null}}}function b_(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Vt;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=zh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const p=zh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function zh(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){const h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Tt(a,t,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Gh(s,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===2||e===1){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===2)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class S_ extends Rs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new R_(t)}),this.register(function(t){return new C_(t)}),this.register(function(t){return new B_(t)}),this.register(function(t){return new O_(t)}),this.register(function(t){return new z_(t)}),this.register(function(t){return new I_(t)}),this.register(function(t){return new L_(t)}),this.register(function(t){return new D_(t)}),this.register(function(t){return new N_(t)}),this.register(function(t){return new A_(t)}),this.register(function(t){return new U_(t)}),this.register(function(t){return new P_(t)}),this.register(function(t){return new k_(t)}),this.register(function(t){return new F_(t)}),this.register(function(t){return new w_(t)}),this.register(function(t){return new G_(t)}),this.register(function(t){return new V_(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=pr.extractUrlBase(e);a=pr.resolveURL(c,this.path)}else a=pr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Oc(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Vh){try{a[Ke.KHR_BINARY_GLTF]=new H_(e)}catch(u){i&&i(u);return}r=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new nx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:a[u]=new E_;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[u]=new W_(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[u]=new X_;break;case Ke.KHR_MESH_QUANTIZATION:a[u]=new q_;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function T_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class w_{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new we(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],an);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Wc(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new af(h),c.distance=u;break;case"spot":c=new sf(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,mi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class E_{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return Bn}extendParams(e,t,n){const i=[];e.color=new we(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],an),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(i)}}class A_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class R_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(o,o)}return Promise.all(r)}}class C_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class P_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class I_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],an)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Lt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class L_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class D_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(o[0],o[1],o[2],an),Promise.all(r)}}class N_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class U_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(o[0],o[1],o[2],an),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Lt)),Promise.all(r)}}class F_{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class k_{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class B_{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class O_{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class z_{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class G_{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class V_{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==wn.TRIANGLES&&c.mode!==wn.TRIANGLE_STRIP&&c.mode!==wn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const _=new Ue,g=new P,m=new on,b=new P(1,1,1),T=new cr(p.geometry,p.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,y),l.SCALE&&b.fromBufferAttribute(l.SCALE,y),T.setMatrixAt(y,_.compose(g,m,b));for(const y in l)if(y==="_COLOR_0"){const R=l[y];T.instanceColor=new bo(R.array,R.itemSize,R.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);Ct.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Vh="glTF",Mr=12,Hh={JSON:1313821514,BIN:5130562};class H_{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Mr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Vh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Mr,r=new DataView(e,Mr);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===Hh.JSON){const c=new Uint8Array(e,Mr+a,o);this.content=n.decode(c)}else if(l===Hh.BIN){const c=Mr+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class W_{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=al[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=al[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=ks[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const p in f.attributes){const _=f.attributes[p],g=l[p];g!==void 0&&(_.normalized=g)}u(f)},o,c,an,d)})})}}class X_{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class q_{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class Wh extends dr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,_=p-c,g=-2*f+3*d,m=f-d,b=1-g,T=m-d+u;for(let y=0;y!==o;y++){const R=a[_+y+o],E=a[_+y+l]*h,A=a[p+y+o],U=a[p+y]*h;r[y]=b*R+T*E+g*A+m*U}return r}}const j_=new on;class $_ extends Wh{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return j_.fromArray(r).normalize().toArray(r),r}}const wn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},ks={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xh={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},qh={33071:1001,33648:1002,10497:1e3},rl={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},al={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Y_={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},ol={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Yn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),s.DefaultMaterial}function $i(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function K_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Q_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function J_(s){let e;const t=s.extensions&&s.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ll(t.attributes):e=s.indices+":"+ll(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ll(s.targets[n]);return e}function ll(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function cl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ex(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const tx=new Ue;class nx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new T_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new zc(this.options.manager):this.textureLoader=new lf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Oc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return $i(r,o,i),mi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(pr.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=rl[i.type],o=ks[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new Tt(c,a,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=rl[i.type],c=ks[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let _,g;if(f&&f!==u){const m=Math.floor(d/f),b="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let T=t.cache.get(b);T||(_=new c(o,m*f,i.count*f/h),T=new Ld(_,f/h),t.cache.add(b,T)),g=new xo(T,l,d%f/h,p)}else o===null?_=new c(i.count*l):_=new c(o,d,i.count*l),g=new Tt(_,l,p);if(i.sparse!==void 0){const m=rl.SCALAR,b=ks[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,R=new b(a[1],T,i.sparse.count*m),E=new c(a[2],y,i.sparse.count*l);o!==null&&(g=new Tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,U=R.length;A<U;A++){const S=R[A];if(g.setX(S,E[A*l]),l>=2&&g.setY(S,E[A*l+1]),l>=3&&g.setZ(S,E[A*l+2]),l>=4&&g.setW(S,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Xh[d.magFilter]||1006,h.minFilter=Xh[d.minFilter]||1008,h.wrapS=qh[d.wrapS]||1e3,h.wrapT=qh[d.wrapT]||1e3,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==1003&&h.minFilter!==1006,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=i.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(d),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(_){const g=new Gt(_);g.needsUpdate=!0,d(g)}),t.load(pr.resolveURL(u,r.path),p,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),mi(u,a),u.userData.mimeType=a.mimeType||ex(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Ic,$n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Ec,$n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Yn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){const u=i[Ke.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new we(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],an),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Lt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=2);const h=r.alphaMode||ol.OPAQUE;if(h===ol.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===ol.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Bn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Bn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Bn){const u=r.emissiveFactor;o.emissive=new we().setRGB(u[0],u[1],u[2],an)}return r.emissiveTexture!==void 0&&a!==Bn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&$i(i,u,r),u})}createUniqueName(e){const t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return jh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=J_(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=jh(new Vt,c,t),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Z_(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const _=h[f],g=a[f];let m;const b=c[f];if(g.mode===wn.TRIANGLES||g.mode===wn.TRIANGLE_STRIP||g.mode===wn.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new Nd(_,b):new Pt(_,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===wn.TRIANGLE_STRIP?m.geometry=Gh(m.geometry,1):g.mode===wn.TRIANGLE_FAN&&(m.geometry=Gh(m.geometry,2));else if(g.mode===wn.LINES)m=new Od(_,b);else if(g.mode===wn.LINE_STRIP)m=new Eo(_,b);else if(g.mode===wn.LINE_LOOP)m=new zd(_,b);else if(g.mode===wn.POINTS)m=new oa(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Q_(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),mi(m,r),g.extensions&&$i(i,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&$i(i,u[0],r),u[0];const d=new vn;r.extensions&&$i(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new cn(as.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new ha(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new Ue;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Mo(o,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],p=i.samplers[f.sampler],_=f.target,g=_.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,b=i.parameters!==void 0?i.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",b)),c.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],_=u[3],g=u[4],m=[];for(let b=0,T=d.length;b<T;b++){const y=d[b],R=f[b],E=p[b],A=_[b],U=g[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const S=n._createAnimationTracks(y,R,E,A,U);if(S)for(let M=0;M<S.length;M++)m.push(S[M])}return new Po(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,tx)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Mc:c.length>1?h=new vn:c.length===1?h=c[0]:h=new Ct,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),mi(h,r),r.extensions&&$i(n,h,r),r.matrix!==void 0){const u=new Ue;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new vn;n.name&&(r.name=i.createUniqueName(n.name)),mi(r,n),n.extensions&&$i(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof $n||d instanceof Gt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,l=[];Ii[r.path]===Ii.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(Ii[r.path]){case Ii.weights:c=Ts;break;case Ii.rotation:c=ws;break;case Ii.position:case Ii.scale:c=As;break;default:switch(n.itemSize){case 1:c=Ts;break;case 2:case 3:default:c=As;break}break}const h=i.interpolation!==void 0?Y_[i.interpolation]:2301,u=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const p=new c(l[d]+"."+Ii[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),a.push(p)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=cl(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof ws?$_:Wh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ix(s,e,t){const n=e.attributes,i=new Xn;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new P(l[0],l[1],l[2]),new P(c[0],c[1],c[2])),o.normalized){const h=cl(ks[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new P,l=new P;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const _=cl(ks[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new qn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function jh(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(const a in n){const o=al[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return tt.workingColorSpace!==an&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),mi(s,e),ix(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?K_(s,e.targets,t):s})}function sx(s){const e=new Map,t=new Map,n=s.clone();return $h(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function $h(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)$h(s.children[n],e.children[n],t)}const Yh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Bs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const rx=new ha(-1,1,1,-1,0,1);class ax extends Vt{constructor(){super(),this.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qt([0,2,0,0,2,0],2))}}const ox=new ax;class hl{constructor(e){this._mesh=new Pt(ox,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Zh extends Bs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ar.clone(e.uniforms),this.material=new Kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new hl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Kh extends Bs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class lx extends Bs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class cx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ne);this._width=n.width,this._height=n.height,t=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zh(Yh),this.copyPass.material.blending=0,this.clock=new hf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Kh!==void 0&&(a instanceof Kh?n=!0:a instanceof lx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class hx extends Bs{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new we}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const ux={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Os extends Bs{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new we(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(r,a,{type:1016}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const d=new Dn(r,a,{type:1016});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Dn(r,a,{type:1016});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=ux;this.highPassUniforms=ar.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Yh;this.copyUniforms=ar.clone(h.uniforms),this.blendMaterial=new Kt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new we,this.oldClearAlpha=1,this.basic=new Bn,this.fsQuad=new hl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Ne(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Os.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Os.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Kt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Kt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Os.BlurDirectionX=new Ne(1,0),Os.BlurDirectionY=new Ne(0,1);const dx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class fx extends Bs{constructor(){super();const e=dx;this.uniforms=ar.clone(e.uniforms),this.material=new Gd({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new hl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const px={uniforms:{tDiffuse:{value:null},uVignette:{value:.28},uSaturation:{value:1.08},uWarmth:{value:.02},uSpeedBlur:{value:0}},vertexShader:`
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
  `},Ra=["flame","star","smoke","ring","spark"],mx={flame:"flame_05_rotated",star:"spark_06_rotated",smoke:"flame_06_rotated",ring:"muzzle_01_rotated",spark:"spark_05_rotated"},gx={boost:"flame",confetti:"star",dust:"smoke",slime:"smoke",impact:"ring",spark:"spark"};class _x{constructor(e,t=160){this.size=t,this.firedEffectTypes=new Set,this.geo=new Vt,this.count=0,this.pos=new Float32Array(t*3),this.tint=new Float32Array(t*3),this.look=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t*3),this.geo.setAttribute("position",new Tt(this.pos,3).setUsage(35048)),this.geo.setAttribute("aTint",new Tt(this.tint,3).setUsage(35048)),this.geo.setAttribute("aLook",new Tt(this.look,3).setUsage(35048)),this.geo.setDrawRange(0,0);const n=document.createElement("canvas");n.width=128*Ra.length,n.height=128;const i=new ur(n);i.generateMipmaps=!1,i.minFilter=1006,Ra.forEach((l,c)=>{const h=new Image;h.crossOrigin="anonymous",h.onload=()=>{n.getContext("2d").drawImage(h,c*128,0,128,128),i.needsUpdate=!0},h.src=`../../assets/vendor/kenney-particles/PNG (Black background)/Rotated/${mx[l]}.png`});const r=new Kt({uniforms:{uAtlas:{value:i},uHalf:{value:300}},vertexShader:`
        attribute vec3 aTint; attribute vec3 aLook; uniform float uHalf; varying vec3 vTint; varying vec2 vLook;
        void main() {
          vTint = aTint; vLook = aLook.yz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aLook.x * projectionMatrix[1][1] * uHalf / gl_Position.w;
        }`,fragmentShader:`
        uniform sampler2D uAtlas; varying vec3 vTint; varying vec2 vLook;
        void main() {
          vec2 uv = vec2((vLook.y + clamp(gl_PointCoord.x, 0.01, 0.99)) / ${Ra.length}.0, 1.0 - gl_PointCoord.y);
          gl_FragColor = vec4(pow(texture2D(uAtlas, uv).rgb, vec3(2.2)) * vTint * vLook.x, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,blending:2}),a=new oa(this.geo,r);a.frustumCulled=!1,a.userData.isVfx=!0;const o=new Ne;a.onBeforeRender=l=>{r.uniforms.uHalf.value=l.getDrawingBufferSize(o).y/2},e.add(a)}emit(e,t,n,i,r,a=14,o=7,l=.9){this.firedEffectTypes.add(e);const c=Ra.indexOf(gx[e]);for(let h=0;h<a&&this.count<this.size;h++){const u=this.count++*3,d=l*(.7+Math.random()*.65),f=Math.random()*Math.PI*2,p=(.3+Math.random()*.8)*o;this.pos.set([t,n,i],u),xx.setHex(r[h%r.length]).toArray(this.tint,u),this.look.set([d,.95,c],u),this.vel.set([Math.cos(f)*p,2+Math.random()*o*.85,Math.sin(f)*p],u),this.life.set([0,.4+Math.random()*.35,d],u)}}update(e,t=14){const{pos:n,vel:i,life:r,look:a}=this;for(let o=this.count-1;o>=0;o--){const l=o*3;if(r[l]+=e,r[l]>=r[l+1]){const h=--this.count*3;if(h!==l)for(const u of[n,i,r,a,this.tint])u.copyWithin(l,h,h+3);continue}i[l+1]-=t*e,n[l]+=i[l]*e,n[l+1]+=i[l+1]*e,n[l+2]+=i[l+2]*e;const c=1-r[l]/r[l+1];a[l]=r[l+2]*(.5+c*.7),a[l+1]=c}if(this.geo.setDrawRange(0,this.count),this.count>0)for(const o of["position","aTint","aLook"])this.geo.getAttribute(o).needsUpdate=!0}}const xx=new we;function Qh(s,e=!0,t=!0){s.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)})}function ul(s,e){s.userData.gltfModel=e,s.traverse(t=>{t.userData.gltfModel=e})}function vx(s,e,t=48){return Math.min(82,Math.max(s,2*Math.atan(Math.tan(t*Math.PI/360)/e)*180/Math.PI))}function yx(s){const e=Math.max(320,s.container.clientWidth||window.innerWidth),t=Math.max(240,s.container.clientHeight||window.innerHeight),n=new Id;n.background=new we(s.skyColor),n.fog=new Kr(s.fogColor,s.fogNear,s.fogFar);const i=new cn(s.fov??60,e/t,.2,s.fogFar+180),r=new E0({antialias:!0,powerPreference:"high-performance"});r.info.autoReset=!1,r.debug.checkShaderErrors=!1,r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),r.setSize(e,t),r.outputColorSpace=Lt,r.toneMapping=4,r.toneMappingExposure=1.08;const a=s.shadows!==!1;a&&(r.shadowMap.enabled=!0,r.shadowMap.type=2),s.container.appendChild(r.domElement);const o=new tf(15660799,4939076,.9);o.position.set(0,50,0),n.add(o);const l=new Wc(16774628,2.25);if(l.position.set(36,52,28),a){const F=s.shadowExtent??48;l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.camera.near=2,l.shadow.camera.far=170,l.shadow.camera.left=-F,l.shadow.camera.right=F,l.shadow.camera.top=F,l.shadow.camera.bottom=-F,l.shadow.bias=-5e-4}n.add(l),n.add(l.target);const c=new cx(r),h=new hx(n,i),u=new Os(new Ne(e,t),.35,.35,.92),d=new Zh(px),f=new fx;c.addPass(h),c.addPass(u),c.addPass(d),c.addPass(f);let p="high";const _=new zc;_.setCrossOrigin("anonymous");const g=new S_;g.setCrossOrigin("anonymous");const m=Math.min(8,r.capabilities.getMaxAnisotropy()),b=new Map,T=new Map,y=new Set,R=[],E=new Set,A={loadedUrls:y,loadGLB(F){y.add(F);let W=b.get(F);return W||(W=new Promise((G,$)=>{g.load(F,k=>{Qh(k.scene,!0,!0),ul(k.scene,F),G(k)},void 0,k=>$(k))}),b.set(F,W)),W.then(G=>{const $=G.scene.clone(!0);return ul($,F),{...G,scene:$}})},async loadSkinnedCharacter(F){y.add(F);const W=await new Promise(($,k)=>{g.load(F,$,void 0,k)}),G=W.animations||[];return{clips:G,instantiate($,k=[1,1,1]){const ne=sx(W.scene);if(ne.scale.set(k[0],k[1],k[2]),Qh(ne,!0,!0),ul(ne,F),$!==void 0){const Ye=new Yn({color:new we($),roughness:.55,metalness:.08});ne.traverse(X=>{const ee=X;ee.isMesh&&(ee.material=Ye)})}const de=new Sf(ne),le=new Map;for(const Ye of G)le.set(Ye.name,de.clipAction(Ye));const Ie={root:ne,mixer:de,actions:le,currentClip:"",play(Ye,X=.16,ee=!1){if(Ie.currentClip===Ye)return;const pe=le.get(Ye)??le.get("Idle_Loop")??le.values().next().value;if(!pe)return;const ie=le.get(Ie.currentClip);ie&&ie!==pe&&ie.fadeOut(X),pe.reset(),ee&&(pe.clampWhenFinished=!0),pe.fadeIn(X).play(),Ie.currentClip=Ye}};return Ie.play("Idle_Loop",0),R.push(Ie),Ie}}},loadTexture(F,W=1,G=1,$=!0){y.add(F),E.add(F);const k=_.load(F);return k.wrapS=1e3,k.wrapT=1e3,k.repeat.set(W,G),k.anisotropy=m,$&&(k.colorSpace=Lt),k},loadSkyEnvironment(F="../../assets/textures/sky_day.jpg"){y.add(F),E.add(F);const W=T.get(F);return W?(n.background=W.bg,n.environment=W.env,Promise.resolve()):new Promise(G=>{_.load(F,$=>{$.mapping=303,$.colorSpace=Lt,n.background=$;const k=new da(r);k.compileEquirectangularShader();const ne=k.fromEquirectangular($);n.environment=ne.texture,T.set(F,{bg:$,env:ne.texture}),k.dispose(),G()},void 0,()=>G())})}},U=new _x(n,180);let S=0;const M=()=>{const F=Math.max(320,s.container.clientWidth||window.innerWidth),W=Math.max(240,s.container.clientHeight||window.innerHeight);i.aspect=F/W,i.updateProjectionMatrix(),q(),r.setSize(F,W),c.setSize(F,W),u.setSize(F,W)};window.addEventListener("resize",M);let I=Math.min(window.devicePixelRatio||1,1.5);const q=()=>{const F=Math.min(window.devicePixelRatio||1,2,I*I0(s.container.clientWidth,s.container.clientHeight));r.setPixelRatio(F),c.setPixelRatio(F)};return q(),{scene:n,camera:i,renderer:r,composer:c,sunLight:l,hemiLight:o,particles:U,assets:A,setQualityTier(F,W){p=F,I=F==="low"?Math.min(W,.72):F==="medium"?Math.min(W,1):Math.min(W,1.5),q();const $=F!=="low";if(r.shadowMap.enabled=$,l.castShadow=$,$){const k=F==="high"?1024:512;l.shadow.mapSize.x!==k&&(l.shadow.mapSize.set(k,k),l.shadow.map?.dispose(),l.shadow.map=null)}u.enabled=F==="high"},setSpeedBlur(F){d.uniforms.uSpeedBlur.value=Math.max(0,Math.min(1,F))},async warmUp(){r.setRenderTarget(p==="low"?null:c.readBuffer);const F=r.compileAsync(n,i);r.setRenderTarget(null),await Promise.race([F,new Promise(W=>window.setTimeout(W,12e3))])},setGrade(F,W=.2,G=.01){d.uniforms.uSaturation.value=F,d.uniforms.uVignette.value=W,d.uniforms.uWarmth.value=G},renderFrame(){r.info.reset(),p==="low"?r.render(n,i):c.render()},shake(F){S=Math.min(1.1,Math.max(S,F))},getSceneStats(){let F=0,W=0,G=0;const $=new Set;let k=0;n.traverse(le=>{if(!le.visible)return;const Ie=le;if(Ie.isMesh&&Ie.geometry){F++;const Ye=Ie.geometry.getIndex(),X=Ie.geometry.getAttribute("position"),ee=Ye?Ye.count/3:X?X.count/3:0,pe=Ie.isInstancedMesh?Math.max(1,Ie.count):1,ie=ee*pe;le.userData.gltfModel?(W+=ie,$.add(String(le.userData.gltfModel))):le.userData.isVfx||(G+=ie),le.isSkinnedMesh&&k++}});const ne=Math.max(1,W+G),de=R.filter(le=>le.currentClip.length>0).length;return{visibleMeshes:F,gltfTriangles:Math.round(W),primitiveTriangles:Math.round(G),primitiveTriangleShare:Number((G/ne).toFixed(4)),uniqueGltfModels:$.size,skinnedAnimatedCharacters:k,animationClipsPlaying:de,textureCount:E.size+5,shadowsEnabled:r.shadowMap.enabled,postPasses:c.passes.filter(le=>le.enabled).length,activeParticleSystems:1,distinctParticleEffectsFired:U.firedEffectTypes.size,drawCalls:r.info.render.calls,triangles:r.info.render.triangles}},dispose(){window.removeEventListener("resize",M),c.dispose(),r.dispose()},get _shake(){if(S<=.001)return 0;const F=S;return S=Math.max(0,S-.045),F}}}function Mx(s,e){const t=e._shake||0;t>.001&&(s.position.x+=(Math.random()-.5)*t,s.position.y+=(Math.random()-.5)*t*.7)}const dn="../../assets/vendor/",he={nature:s=>`${dn}kenney-nature/${s}.glb`,city:s=>`${dn}kenney-city-commercial/${s}.glb`,arena:s=>`${dn}kenney-mini-arena/${s}.glb`,arcade:s=>`${dn}kenney-mini-arcade/${s}.glb`,blocks:s=>`${dn}kenney-platformer/${s}.glb`,tower:s=>`${dn}kenney-tower-defense/${s}.glb`,race:s=>`${dn}kenney-racing/${s}.glb`,urban:s=>`${dn}kenney-retro-urban/${s}.glb`,skate:s=>`${dn}kenney-mini-skate/${s}.glb`,party:s=>`${dn}playedu-party/${s}.glb`,food:s=>`${dn}kenney-tag-props/food/${s}.glb`,castle:s=>`${dn}kenney-tag-props/castle/${s}.glb`,golf:s=>`${dn}kenney-tag-props/minigolf/${s}.glb`,road:s=>`${dn}kenney-tag-props/city-roads/${s}.glb`,person:s=>`${dn}kenney-mini-characters/character-${s}.glb`};function zn(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function bx(s,e,t,n,i,r,a){const o=5+Math.floor(a()*4),l=Array.from({length:o},(c,h)=>{const u=h/(o-1)-.5;return{x:e+u*n*2.5,y:t-(.5-Math.abs(u))*n*(.5+a()*.5),r:n*(.34+(.5-Math.abs(u))*.75)}});for(const[c,h]of[[n*.13,r],[0,i]]){s.fillStyle=h,s.beginPath();for(const u of l)s.moveTo(u.x+u.r,u.y+c),s.arc(u.x,u.y+c,u.r*(c?1:.95),0,Math.PI*2);s.rect(e-n*1.25,t+c-n*.05,n*2.5,n*.36),s.fill()}}function Jh(s,e,t,n){const i=e*Math.PI*2,r=1+t*.35,a=Math.sin(i*3+n+t*2)*.5+Math.sin(i*7+n*2+t)*.3+Math.sin(i*13+t*5)*.2,o=l=>{const c=Math.floor(e*l),h=zn(c*97+n*13+t*1009);return{r:h(),r2:h(),f:e*l-c}};switch(s){case"sea":return t===0?3+Math.max(0,a)*20:0;case"dunes":return(16+a*13)/r;case"mountains":{const l=o(26+t*9);return((1-Math.abs(l.f-.5)*2)*(34+l.r*60)+16+a*10)/r}case"pines":{const l=o(230+t*60);return((1-Math.abs(l.f-.5)*2)*(12+l.r*16)+20+a*16)/r}case"city":{const l=o(80+t*26);return((l.f>.08?24+l.r*l.r2*125:14)+6)/r}case"castle":{const l=o(30+t*8),c=l.r>.55&&Math.abs(l.f-.5)<.16,h=c?(1-Math.abs(l.f-.5)/.16)*30:0;return(18+a*13+(c?34+l.r2*22+h:0))/r}case"candy":{const l=o(16+t*5);return(Math.sqrt(Math.max(0,1-(l.f*2-1)**2))*(26+l.r*40)+12)/r}case"mushrooms":{const l=o(24+t*8),c=Math.abs(l.f-.5)*2,h=c<.72?44+l.r*30+Math.sqrt(1-(c/.72)**2)*22:0;return Math.max(l.r>.35?h:0,18+a*12)/r}case"moon":{const l=o(18+t*6);return((1-Math.abs(l.f-.5)*2)**.6*(18+l.r*26)+10)/r}default:return(24+a*20)/r}}function Sx(s,e=2048){const t=e,n=e/2,i=e/2048,r=document.createElement("canvas");r.width=t,r.height=n;const a=r.getContext("2d"),o=zn(s.seed),l=n/2,c=a.createLinearGradient(0,0,0,l+4);if(c.addColorStop(0,s.top),c.addColorStop(.55,s.mid),c.addColorStop(1,s.horizon),a.fillStyle=c,a.fillRect(0,0,t,l+4),a.fillStyle=s.horizon,a.fillRect(0,l,t,l),s.stars){for(let u=0;u<s.stars;u++){const d=o()**.8*l*.92;a.globalAlpha=.35+o()*.65,a.fillStyle=o()>.85?"#ffe9a8":o()>.8?"#a8d8ff":"#ffffff";const f=(.6+o()**4*2.1)*i;a.beginPath(),a.arc(o()*t,d,f,0,Math.PI*2),a.fill()}a.globalAlpha=1}if(s.aurora)for(let u=0;u<3;u++){const d=l*(.42+u*.12);for(let f=0;f<t;f+=4){const p=f/t*Math.PI*2,_=d+Math.sin(p*2+u*2)*46*i+Math.sin(p*5+u)*20*i,g=(90+Math.sin(p*9+u*3)*46)*i,m=a.createLinearGradient(0,_-g,0,_);m.addColorStop(0,`${s.aurora[1]}00`),m.addColorStop(.7,`${s.aurora[u%2]}55`),m.addColorStop(1,`${s.aurora[0]}00`),a.fillStyle=m,a.fillRect(f,_-g,5,g)}}for(const u of s.planets??[]){const d=u.u*t,f=l*(1-u.v),p=u.r*i;u.ring&&(a.strokeStyle=u.ring,a.lineWidth=p*.24,a.beginPath(),a.ellipse(d,f,p*1.85,p*.42,-.3,Math.PI*.98,Math.PI*2.02),a.stroke());const _=a.createRadialGradient(d-p*.4,f-p*.4,p*.1,d,f,p);_.addColorStop(0,u.color),_.addColorStop(1,u.shade),a.fillStyle=_,a.beginPath(),a.arc(d,f,p,0,Math.PI*2),a.fill(),u.ring&&(a.beginPath(),a.ellipse(d,f,p*1.85,p*.42,-.3,0,Math.PI),a.stroke())}if(s.sun){const{u,v:d,r:f,color:p,glow:_}=s.sun,g=u*t,m=l*(1-d),b=a.createRadialGradient(g,m,f*i*.6,g,m,f*i*6);b.addColorStop(0,`${_}cc`),b.addColorStop(.35,`${_}44`),b.addColorStop(1,`${_}00`),a.fillStyle=b,a.fillRect(g-f*i*6,Math.max(0,m-f*i*6),f*i*12,Math.min(l,f*i*12)),a.fillStyle=p,a.beginPath(),a.arc(g,m,f*i,0,Math.PI*2),a.fill()}if(s.clouds){const u=Math.round(30*s.clouds.amount);for(let d=0;d<u;d++){const f=d/u,p=l*(.86-f*.52-o()*.1),_=(18+f*52+o()*16)*i,g=o()*t;a.globalAlpha=.6+f*.4;for(const m of[-t,0,t])g+m>-_*3&&g+m<t+_*3&&bx(a,g+m,p,_,s.clouds.color,s.clouds.shade,zn(d*31+s.seed))}a.globalAlpha=1}if(s.ridge.forEach((u,d)=>{a.fillStyle=u,a.beginPath(),a.moveTo(0,l+6);const f=1.35-d*.25;for(let p=0;p<=t;p+=2)a.lineTo(p,l+4-Jh(s.skyline,p%t/t,2-d,s.seed)*f*i);a.lineTo(t,l+6),a.closePath(),a.fill()}),s.skyline==="city"){for(let u=0;u<1500;u++){const d=o(),f=Jh("city",d,0,s.seed)*.85*i,p=o()*f;a.fillStyle=["#ffe08a","#7de3ff","#ff9ad5"][Math.floor(o()*3)],a.globalAlpha=.75,a.fillRect(d*t,l+2-p,2*i,2.4*i)}a.globalAlpha=1}const h=new ur(r);return h.colorSpace=Lt,h.mapping=303,h}let dl=null;function Tx(s,e,t=.75){const n=Sx(e),i=new da(s.renderer),r=i.fromEquirectangular(n).texture;i.dispose(),s.scene.background=n,s.scene.environment=r,s.scene.environmentIntensity=t,dl?.bg.dispose(),dl?.env.dispose(),dl={bg:n,env:r}}const br={value:0};function wx(s,e,t,n){const i=s.toLowerCase(),r=i.includes("leafsdark")?e?.leafDark??e?.leaf:i.includes("leaf")?e?.leaf:i.includes("wood")||i.includes("bark")||i.includes("planks")?e?.wood:i.includes("grass")?e?.grass:i.includes("dirt")||i.includes("stone")||i.includes("concrete")?e?.rock:i.includes("red")||i==="roof"?e?.red:i.includes("road")?e?.road:i.includes("grey")||i.includes("metal")?e?.grey:i.includes("_defaultmat")?e?.white:void 0;return r===void 0?n.copy(t):n.setHex(r)}const Sr=new Map;function fl(s,e,t,n=0){s.updateMatrixWorld(!0);const i=[];let r=null;const a=new we;s.traverse(f=>{const p=f;if(!p.isMesh)return;const _=Array.isArray(p.material)?p.material[0]:p.material;_.map&&(r=_.map)}),s.traverse(f=>{const p=f;if(!p.isMesh||!p.geometry)return;const _=Array.isArray(p.material)?p.material[0]:p.material,g=p.geometry.index?p.geometry.toNonIndexed():p.geometry.clone();g.getAttribute("normal")||g.computeVertexNormals();const m=p.geometry.getAttribute("color")?g.getAttribute("color"):null,b=p;if(b.isSkinnedMesh){b.skeleton.update();const R=p.geometry,E=g.getAttribute("position"),A=new P;for(let U=0;U<E.count;U++){const S=R.index?R.index.getX(U):U;A.fromBufferAttribute(R.getAttribute("position"),S),b.applyBoneTransform(S,A),E.setXYZ(U,A.x,A.y,A.z)}g.computeVertexNormals()}for(const R of Object.keys(g.attributes))["position","normal","uv","color"].includes(R)||g.deleteAttribute(R);const T=g.getAttribute("position").count;r&&!g.getAttribute("uv")&&g.setAttribute("uv",new Tt(new Float32Array(T*2),2)),r||g.deleteAttribute("uv"),wx(_.name??"",t,_.color,a);const y=new Float32Array(T*3);for(let R=0;R<T;R++)y[R*3]=a.r*(m&&!t?m.getX(R):1),y[R*3+1]=a.g*(m&&!t?m.getY(R):1),y[R*3+2]=a.b*(m&&!t?m.getZ(R):1);g.setAttribute("color",new Tt(y,3)),g.applyMatrix4(p.matrixWorld),g.morphAttributes={},i.push(g)});const o=i.length===1?i[0]:b_(i,!1);if(!o)return null;o.computeBoundingBox();const{min:l,max:c}=o.boundingBox,h=o.getAttribute("position"),u=o.getAttribute("color"),d=Math.max(.001,c.y-l.y);for(let f=0;f<h.count;f++){const p=Math.min(1,(h.getY(f)-l.y)/d),_=.66+.4*Math.sqrt(p);u.setXYZ(f,u.getX(f)*_,u.getY(f)*_,u.getZ(f)*_)}if(r){const f=e.slice(0,e.lastIndexOf("/")),p=Sr.get(f);p?r=p:Sr.set(f,r)}return{geo:o,map:r,glow:n}}function Ex(s,e){const t=s.slice(0,s.lastIndexOf("/"));return e&&!Sr.has(t)&&Sr.set(t,e),e&&Sr.get(t)}const eu=new Map;function pl(s,e,t,n,i=""){const r=`${s?.uuid??"-"}|${e}|${t}|${n}|${i}`,a=eu.get(r);if(a)return a;const o=new Yn({map:s,vertexColors:!0,roughness:.78,metalness:.02});return n>0&&(o.emissive.setHex(16777215),o.emissiveIntensity=n,o.emissiveMap=s),o.onBeforeCompile=l=>{l.uniforms.uTime=br,l.uniforms.uRim={value:t},e!=="none"&&(l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
            ${e==="spin"?"float sa = uTime * 3.4 + ph; float sc = cos(sa); float ss = sin(sa); transformed.xz = mat2(sc, ss, -ss, sc) * transformed.xz; transformed.y += sin(uTime * 2.6 + ph) * 0.06;":e==="sway"?"float bend = transformed.y * transformed.y * 0.045; transformed.x += sin(uTime * 1.5 + ph) * bend; transformed.z += cos(uTime * 1.1 + ph * 1.7) * bend * 0.7;":"float hop = abs(sin(uTime * (4.2 + fract(ph) * 2.0) + ph * 5.0)); transformed.y += hop * 0.16; transformed.y *= 0.94 + hop * 0.1;"}
          #endif`)),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uRim;`).replace("#include <opaque_fragment>",`float rimF = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 3.0);
        outgoingLight += diffuseColor.rgb * rimF * uRim * (0.35 + 0.65 * clamp(normal.y * 0.5 + 0.5, 0.0, 1.0));
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>`prop-${e}-${n>0}`,eu.set(r,o),o}async function zs(s,e,t={}){try{const{scene:n}=await s.assets.loadGLB(e),i=fl(n,e,t.palette,t.glow??0);return i&&{geo:i.geo,mat:pl(i.map,t.motion??"none",.6,i.glow,e)}}catch{return null}}const Ax=(()=>{let s=null;return()=>{if(s)return s;const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);return n.addColorStop(0,"rgba(0,0,0,0.62)"),n.addColorStop(.55,"rgba(0,0,0,0.3)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),s=new ur(e),s}})();new Ue().makeScale(0,0,0),new Ue;class Rx{constructor(e,t=!1){this.stage=e,this.low=t,this.group=new vn,this.movers=[],this.layers=new Map,this.shadows=[],this.owned=[],this.propCount=0,this.group.name="dressing"}add(e,t,n={}){const i=`${e}|${n.motion??"none"}|${n.glow??0}|${JSON.stringify(n.palette??0)}`;let r=this.layers.get(i);if(r||this.layers.set(i,r={url:e,opts:n,items:[]}),r.items.push(t),this.propCount++,n.ground){const a=Array.isArray(t.scale)?Math.max(t.scale[0],t.scale[2]):t.scale??1;this.shadows.push({x:t.x,y:t.y,z:t.z,r:n.ground*a})}}async addMover(e,t,n,i={}){const r=await this.single(e,i);if(!r)return null;Cx(r,t);const a={obj:r,home:r.position.clone(),...n};return this.movers.push(a),this.group.add(r),this.propCount++,a}async single(e,t){try{const{scene:n}=await this.stage.assets.loadGLB(e),i=fl(n,e,t.palette,t.glow??0);if(!i)return null;const r=new Pt(i.geo,pl(i.map,"none",.55,i.glow,"single"));return r.userData.gltfModel=e,r.castShadow=t.castShadow??!1,this.owned.push(i.geo),r}catch{return null}}async build(e=420){const t=new Ue,n=new P,i=new on,r=new on,a=new P,o=new P(0,1,0),l=new P(1,0,0),c=new P(0,0,1),h=new we;await Promise.all([...this.layers.values()].map(async({url:u,opts:d,items:f})=>{let p;try{p=(await this.stage.assets.loadGLB(u)).scene}catch{return}const _=fl(p,u,d.palette,d.glow??0);if(!_)return;this.owned.push(_.geo);const g=pl(_.map,d.motion??"none",.5,_.glow),m=new Map;for(const b of f){const T=f.length<14?"all":`${Math.floor(b.x/e)},${Math.floor(b.z/e)}`,y=m.get(T);y?y.push(b):m.set(T,[b])}for(const b of m.values()){const T=new cr(_.geo,g,b.length);b.forEach((y,R)=>{i.setFromAxisAngle(o,y.yaw??0),y.tiltX&&i.multiply(r.setFromAxisAngle(l,y.tiltX)),y.tiltZ&&i.multiply(r.setFromAxisAngle(c,y.tiltZ)),Array.isArray(y.scale)?a.set(...y.scale):a.setScalar(y.scale??1),T.setMatrixAt(R,t.compose(n.set(y.x,y.y,y.z),i,a)),T.setColorAt(R,h.setHex(y.tint??16777215))}),T.castShadow=(d.castShadow??!0)&&!this.low,T.receiveShadow=!0,T.userData.gltfModel=u,T.computeBoundingSphere(),T.matrixAutoUpdate=!1,this.group.add(T)}})),this.buildShadows()}buildShadows(){if(this.shadows.length===0)return;const e=new Ei(2,2);e.rotateX(-Math.PI/2);const t=new Bn({map:Ax(),transparent:!0,depthWrite:!1,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),n=new cr(e,t,this.shadows.length),i=new Ue;this.shadows.forEach((r,a)=>n.setMatrixAt(a,i.makeScale(r.r,1,r.r).setPosition(r.x,r.y+.07,r.z))),n.renderOrder=1,n.userData.isVfx=!0,n.computeBoundingSphere(),n.matrixAutoUpdate=!1,this.group.add(n),this.owned.push(e,t)}addFairyLights(e,t,n=.9,i=12){const r=[],a=[],o=new we;for(const[l,c]of e)for(let h=0;h<=i;h++){const u=h/i,d=Math.sin(u*Math.PI)*l.distanceTo(c)*.09;r.push(l.x+(c.x-l.x)*u,l.y+(c.y-l.y)*u-d,l.z+(c.z-l.z)*u),o.setHex(t[h%t.length]),a.push(o.r,o.g,o.b)}this.addGlowPoints(r,a,n)}addGlowPoints(e,t,n){if(e.length===0)return;const i=new Vt;i.setAttribute("position",new Tt(new Float32Array(e),3)),i.setAttribute("color",new Tt(new Float32Array(t),3));const r=new Kt({uniforms:{uTime:br,uSize:{value:n},uPx:{value:this.stage.renderer.domElement.height}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,vertexShader:`uniform float uTime; uniform float uSize; uniform float uPx; varying vec3 vC; varying float vB;
        void main(){ vC = color; vB = 0.75 + 0.25 * sin(uTime * 3.0 + position.x * 2.1 + position.z * 1.3);
        vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = clamp(uSize * uPx / -mv.z, 1.0, 64.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vC; varying float vB;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, d); a = a * a * 0.75 + smoothstep(0.36, 0.2, d) * 0.8;
        if (a < 0.01) discard; gl_FragColor = vec4(mix(vC, vec3(1.0), smoothstep(0.4, 0.0, d) * 0.7) * vB, a); }`}),a=new oa(i,r);a.userData.isVfx=!0,this.group.add(a),this.owned.push(i,r)}addBunting(e,t,n=1.1){const i=new Vt;i.setAttribute("position",new Tt(new Float32Array([-.5,0,0,.5,0,0,0,-1.15,0]),3)),i.computeVertexNormals();const r=[];for(const[d,f]of e){const p=d.distanceTo(f),_=Math.max(3,Math.round(p/(n*1.25))),g=Math.atan2(f.x-d.x,f.z-d.z)+Math.PI/2;for(let m=0;m<=_;m++){const b=m/_;r.push({p:d.clone().lerp(f,b).setY(d.y+(f.y-d.y)*b-Math.sin(b*Math.PI)*p*.08),yaw:g,c:t[m%t.length]})}}const a=new Yn({side:2,roughness:.8,emissive:16777215,emissiveIntensity:.08}),o=new cr(i,a,r.length),l=new Ue,c=new on,h=new P().setScalar(n),u=new we;r.forEach((d,f)=>{o.setMatrixAt(f,l.compose(d.p,c.setFromAxisAngle(new P(0,1,0),d.yaw),h)),o.setColorAt(f,u.setHex(d.c))}),o.computeBoundingSphere(),o.userData.isVfx=!0,o.userData.overhead=!0,this.group.add(o),this.owned.push(i,a)}update(e){br.value+=e;const t=br.value;for(const n of this.movers){const i=n.phase??0;let{x:r,z:a}=n.home;n.orbit&&(r+=Math.cos(t*n.orbit.speed+i)*n.orbit.r,a+=Math.sin(t*n.orbit.speed+i)*n.orbit.r),n.obj.position.set(r,n.home.y+(n.bob?Math.sin(t*(n.bobSpeed??.8)+i)*n.bob:0),a),n.spin&&(n.obj.rotation.y+=n.spin*e)}}dispose(){this.group.removeFromParent();for(const e of this.owned)e.dispose();this.group.traverse(e=>e.isInstancedMesh&&e.dispose())}}function Cx(s,e){s.position.set(e.x,e.y,e.z),s.rotation.set(e.tiltX??0,e.yaw??0,e.tiltZ??0),Array.isArray(e.scale)?s.scale.set(...e.scale):s.scale.setScalar(e.scale??1)}class Px{constructor(e,t=!1){const n=Math.round(e.count*(t?.4:1)),i=e.box??60,r=zn(5),a=new Float32Array(n*3).map(()=>r()*i),o=new Float32Array(n*3),l=new we;for(let h=0;h<n;h++)l.setHex(e.colors[h%e.colors.length]).toArray(o,h*3);const c=new Vt;c.setAttribute("position",new Tt(a,3).setUsage(35048)),c.setAttribute("color",new Tt(o,3)),this.mat=new Kt({uniforms:{uTime:br,uCam:{value:new P},uVel:{value:new P(...e.velocity)},uBox:{value:i},uSize:{value:e.size},uWander:{value:e.wander},uPx:{value:700}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:e.glow?2:1,vertexShader:`uniform float uTime, uBox, uSize, uWander, uPx; uniform vec3 uCam, uVel; varying vec3 vC; varying float vA;
        void main(){ vec3 p = position + uVel * uTime + vec3(sin(uTime * 0.7 + position.y), sin(uTime * 0.5 + position.x) * 0.4, cos(uTime * 0.6 + position.z)) * uWander;
        p = mod(p - uCam, uBox) - uBox * 0.5; float edge = 1.0 - smoothstep(0.36, 0.5, max(max(abs(p.x), abs(p.y)), abs(p.z)) / uBox);
        vec4 mv = viewMatrix * vec4(p + uCam, 1.0); vC = color; vA = edge * smoothstep(1.0, 5.0, -mv.z);
        gl_PointSize = clamp(uSize * uPx / -mv.z, 1.0, 40.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.35, d) * vA; if (a < 0.02) discard; gl_FragColor = vec4(vC, a); }"}),this.points=new oa(c,this.mat),this.points.frustumCulled=!1,this.points.userData.isVfx=!0}follow(e,t){this.mat.uniforms.uCam.value.copy(e),this.mat.uniforms.uPx.value=t}dispose(){this.points.removeFromParent(),this.points.geometry.dispose(),this.points.material.dispose()}}class Ix{constructor(){this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.muted=!1,this.volume=.68,this.ducked=!1,this.musicTimer=null,this.beatStep=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.syncGains(),this.startGroove())}setMuted(e){this.muted=e,this.syncGains()}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.syncGains()}setDucked(e){this.ducked=e,this.syncGains()}syncGains(){if(!this.ctx||!this.masterGain||!this.musicGain||!this.sfxGain)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.volume,e,.03),this.musicGain.gain.setTargetAtTime(this.ducked?.08:.22,e,.08),this.sfxGain.gain.setTargetAtTime(.65,e,.02)}startGroove(){if(this.musicTimer!==null)return;const e=[146.83,146.83,174.61,196,220,196,174.61,164.81],t=[587.33,659.25,783.99,880,783.99,659.25,587.33,523.25];this.musicTimer=window.setInterval(()=>{if(!this.ctx||!this.musicGain||this.ctx.state!=="running")return;const n=this.ctx.currentTime,i=this.beatStep%16;if(this.beatStep++,i%2===0){const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(e[i/2%e.length],n),a.gain.setValueAtTime(.24,n),a.gain.exponentialRampToValueAtTime(.001,n+.2),r.connect(a),a.connect(this.musicGain),r.start(n),r.stop(n+.21)}if(i%4===1||i%4===3){const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(t[i%t.length],n),a.gain.setValueAtTime(.11,n),a.gain.exponentialRampToValueAtTime(.001,n+.14),r.connect(a),a.connect(this.musicGain),r.start(n),r.stop(n+.15)}},238)}tone(e,t,n,i,r=.26,a=0){if(!this.ctx||!this.sfxGain||this.muted)return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=i,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(Math.max(30,t),o+n),c.gain.setValueAtTime(r,o),c.gain.exponentialRampToValueAtTime(.001,o+n),l.connect(c),c.connect(this.sfxGain),l.start(o),l.stop(o+n+.02)}playJump(){this.tone(280,620,.14,"sine",.22)}playDash(){this.tone(520,180,.13,"sawtooth",.2)}playTrampoline(){this.tone(200,880,.24,"triangle",.3)}playWarp(){this.tone(360,1180,.22,"sine",.26),this.tone(1180,520,.18,"triangle",.18,.12)}playTailYoink(){this.tone(440,880,.1,"triangle",.3,0),this.tone(660,1320,.16,"sine",.3,.08)}playBombPass(){this.tone(320,640,.11,"square",.2)}playFizzPop(){this.tone(680,90,.38,"sawtooth",.34)}playFreeze(){this.tone(1100,1650,.14,"sine",.24)}playShatter(){this.tone(720,1480,.18,"triangle",.3),this.tone(980,1960,.16,"sine",.26,.07)}playGadget(){this.tone(523,1046,.16,"triangle",.28),this.tone(784,1568,.2,"sine",.26,.1)}playHonkClown(){this.tone(290,210,.16,"sawtooth",.26,0),this.tone(220,160,.22,"sawtooth",.26,.15)}playChaosEvent(){[440,554,659,880].forEach((e,t)=>this.tone(e,e*1.1,.15,"triangle",.24,t*.08))}playQuestionChime(){this.tone(523,659,.1,"sine",.22,0),this.tone(659,880,.14,"triangle",.24,.08)}playCoin(){const e=900+Math.random()*160;this.tone(e,e,.06,"triangle",.14),this.tone(e*1.34,e*1.34,.13,"triangle",.14,.05)}playGrind(){this.tone(900,520,.3,"sawtooth",.09),this.tone(300,900,.18,"triangle",.2)}playUiTick(){this.tone(660,780,.045,"sine",.14)}playUiConfirm(){this.tone(540,920,.1,"triangle",.22)}}const Lx=`
.pf{position:absolute;inset:0;pointer-events:none;z-index:20;overflow:hidden;user-select:none;color:#fff;font-family:'Fredoka','Baloo 2','Trebuchet MS',system-ui,sans-serif;font-weight:700;--ink:#1b1f4a;--pf-u:1}
.pf *{box-sizing:border-box}
.pf-out{color:#fff;-webkit-text-stroke:calc(.2em) var(--ink);paint-order:stroke fill;letter-spacing:.01em}
.pf-card{background:#fff;color:var(--ink);border:4px solid var(--ink);border-radius:22px;box-shadow:0 6px 0 var(--ink)}
.pf-chip{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 15px 0 11px;border:4px solid var(--ink);border-radius:999px;background:var(--c,#ffd23f);color:var(--t,var(--ink));font-size:18px;line-height:1;box-shadow:0 4px 0 var(--ink);white-space:nowrap;font-variant-numeric:tabular-nums}
.pf-chip svg{width:22px;height:22px;flex:none}
.pf-btn{pointer-events:auto;cursor:pointer;font:inherit;font-size:18px;color:var(--t,#fff);background:var(--c,#2f7bff);border:4px solid var(--ink);border-radius:18px;padding:9px 18px;box-shadow:0 6px 0 var(--ink),inset 0 4px 0 rgba(255,255,255,.35);transition:transform .12s cubic-bezier(.3,1.7,.6,1),box-shadow .1s}
.pf-btn:hover{transform:translateY(-2px) scale(1.04)}
.pf-btn:active{transform:translateY(5px);box-shadow:0 1px 0 var(--ink)}
.pf-btn:focus-visible,.pf-tile:focus-visible{outline:4px solid #ffd23f;outline-offset:3px}
.pf-round{width:52px;height:52px;padding:0;border-radius:50%;display:grid;place-items:center}
.pf-round svg{width:26px;height:26px}
.pf-toasts{position:absolute;left:50%;top:34%;transform:translateX(-50%);display:flex;flex-direction:column-reverse;align-items:center;gap:8px;width:92%}
.pf-toast{padding:9px 22px;border:4px solid var(--ink);border-radius:999px;background:var(--c,#ff4f9a);font-size:clamp(17px,2.4vw,26px);box-shadow:0 5px 0 var(--ink);animation:pf-in .38s cubic-bezier(.25,1.8,.5,1) both;text-align:center;line-height:1.15;color:#fff;text-shadow:0 2px 0 rgba(27,31,74,.55)}
.pf-toast.out{animation:pf-out .22s ease-in both}
.pf-big{position:absolute;inset:0;display:none;place-items:center;font-size:clamp(90px,19vw,200px)}
.pf-big span{animation:pf-slam .8s cubic-bezier(.2,1.6,.4,1) both;font-style:italic;-webkit-text-stroke:.13em var(--ink);paint-order:stroke fill}
.pf-stamp{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);text-align:center;display:none;width:94%}
.pf-stamp.on{display:block;animation:pf-slam .5s cubic-bezier(.2,1.6,.4,1) both}
.pf-stamp b{display:block;font-size:clamp(44px,8.5vw,104px);line-height:1;font-style:italic}
.pf-stamp i{display:inline-block;margin-top:14px;font-style:normal;font-size:clamp(16px,2.2vw,24px)}
.pf-modal{position:absolute;inset:0;display:none;place-items:center;padding:16px;background:rgba(27,31,74,.62);pointer-events:auto;z-index:40}
.pf-modal.on{display:grid}
.pf-sheet{width:min(860px,100%);max-height:100%;overflow:auto;padding:18px;background:#fff6e0;color:var(--ink);border:5px solid var(--ink);border-radius:30px;box-shadow:0 10px 0 var(--ink);animation:pf-in .35s cubic-bezier(.25,1.5,.5,1) both}
.pf-sheet h2{margin:0;font-size:30px;line-height:1}
.pf-sheet h3{margin:16px 0 8px;font-size:18px}
.pf-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.pf-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(142px,1fr));gap:12px}
.pf-tile{pointer-events:auto;cursor:pointer;font:inherit;text-align:left;padding:0;overflow:hidden;background:#fff;color:var(--ink);border:4px solid var(--ink);border-radius:18px;box-shadow:0 5px 0 var(--ink);transition:transform .14s cubic-bezier(.3,1.7,.6,1)}
.pf-tile:hover{transform:translateY(-4px) rotate(-1deg)}
.pf-tile[aria-pressed=true]{background:#ffd23f;box-shadow:0 5px 0 var(--ink),0 0 0 5px #ff4f9a}
.pf-tile img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-bottom:4px solid var(--ink)}
.pf-tile span{display:block;padding:7px 10px 1px;font-size:16px;line-height:1.1}
.pf-tile small{display:block;padding:0 10px 8px;font-size:13px;font-weight:600;opacity:.75}
.pf-pop{animation:pf-pop .32s cubic-bezier(.3,1.7,.5,1)}
.pf-plate{position:absolute;padding:2px 9px;border-radius:999px;border:2.5px solid #1b1f4a;background:var(--c,#fff);color:var(--t,#1b1f4a);font:700 12px/1.3 'Fredoka','Trebuchet MS',system-ui,sans-serif;white-space:nowrap;display:none;will-change:left,top}
.pf-podium{display:flex;align-items:flex-end;justify-content:center;gap:10px;margin-top:12px}
.pf-podium div{width:clamp(90px,15vw,150px);border:4px solid var(--ink);border-bottom:0;border-radius:18px 18px 0 0;padding:10px 6px;color:var(--ink);font-size:clamp(13px,1.6vw,18px);animation:pf-rise .55s cubic-bezier(.2,1.4,.4,1) both;overflow-wrap:anywhere;text-align:center}
.pf-podium em{display:block;font-style:normal;font-size:1.9em;line-height:1}
@media (max-width:760px){.pf-chip{height:32px;font-size:14px;border-width:3px;padding:0 10px 0 7px}.pf-chip svg{width:17px;height:17px}.pf-btn{font-size:15px;padding:7px 12px;border-width:3px}.pf-round{width:42px;height:42px;padding:0}.pf-toasts{top:44%}}
@keyframes pf-in{from{opacity:0;transform:scale(.55) rotate(-4deg)}to{opacity:1;transform:none}}
@keyframes pf-out{to{opacity:0;transform:translateY(-18px) scale(.8)}}
@keyframes pf-slam{0%{opacity:0;transform:scale(2.3) rotate(-10deg)}55%{opacity:1;transform:scale(.9) rotate(3deg)}100%{transform:none}}
.pf-stamp.on{animation-name:pf-slam-c}
@keyframes pf-slam-c{0%{opacity:0;transform:translate(-50%,-50%) scale(2.1) rotate(-8deg)}55%{opacity:1;transform:translate(-50%,-50%) scale(.92) rotate(2deg)}100%{transform:translate(-50%,-50%)}}
@keyframes pf-pop{0%{transform:scale(1)}45%{transform:scale(1.3,.84) rotate(-3deg)}100%{transform:none}}
@keyframes pf-rise{from{transform:translateY(70%);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.pf *,.pf-toast,.pf-stamp.on{animation-duration:.01s!important;transition:none!important}}
`,Gs=s=>`<svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`,Ca='stroke="#1b1f4a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',Yi={coin:Gs(`<circle cx="12" cy="12" r="9.5" fill="#ffc31f" ${Ca}/><path d="M12 6.8l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6L6.8 10.6l3.6-.5z" fill="#fff3b8"/>`),clock:Gs(`<circle cx="12" cy="13" r="8.5" fill="#fff" ${Ca}/><path d="M12 8.5V13l3 2M9.5 2h5" fill="none" ${Ca}/>`),menu:Gs('<path d="M4 6.5h16M4 12h16M4 17.5h16" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>'),sound:Gs('<path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4z" fill="currentColor"/><path d="M16 9a4.5 4.5 0 010 6M18.5 6.5a8 8 0 010 11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),mute:Gs('<path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),crown:Gs(`<path d="M3 18.5L2 7l5.5 4L12 4l4.5 7L22 7l-1 11.5z" fill="#ffc31f" ${Ca}/>`)};function Te(s,e="",t=""){const n=document.createElement(s);return e&&(n.className=e),t&&(n.textContent=t),n}function tu(s){s.classList.remove("pf-pop"),s.offsetWidth,s.classList.add("pf-pop")}const nu=s=>`${s}${s%100>10&&s%100<14?"th":["th","st","nd","rd"][s%10]??"th"}`;class ml{constructor(e,t,n="",i=""){this.el=Te("div","pf-chip"),this.el.style.setProperty("--c",t),i&&this.el.style.setProperty("--t",i),this.el.innerHTML=e,this.label=Te("span","",n),this.el.append(this.label)}set(e,t=!1){this.label.textContent!==e&&(this.label.textContent=e,t&&tu(this.el))}}class Dx{constructor(e,t){if(this.stampTimer=0,!document.getElementById("pf-css")){const n=Te("style");n.id="pf-css",n.textContent=Lx,document.head.append(n)}this.root=Te("main","pf"),this.root.setAttribute("aria-label",t),this.toasts=Te("div","pf-toasts"),this.toasts.setAttribute("aria-live","polite"),this.big=Te("div","pf-big"),this.stampEl=Te("div","pf-stamp"),this.root.append(this.big,this.stampEl,this.toasts),e.append(this.root)}toast(e,t,n=1500){for(;this.toasts.children.length>1;)this.toasts.firstElementChild.remove();const i=Te("div","pf-toast",e);i.style.setProperty("--c",t),this.toasts.append(i),window.setTimeout(()=>{i.classList.add("out"),window.setTimeout(()=>i.remove(),230)},n)}countdown(e){if(this.big.style.display=e?"grid":"none",!e)return;const t=Te("span","",e);t.style.color={3:"#ff5f6d",2:"#ffb52e",1:"#ffe14d"}[e]??"#5dff8f",this.big.replaceChildren(t)}stamp(e,t="",n="#ffe14d",i=0,r){if(window.clearTimeout(this.stampTimer),this.stampEl.classList.remove("on"),e===null)return;this.stampEl.offsetWidth;const a=Te("b","pf-out",e);a.style.color=n,this.stampEl.replaceChildren(a),t&&this.stampEl.append(Te("i","pf-chip",t)),r&&(this.stampEl.append(r),this.toasts.replaceChildren()),this.stampEl.classList.add("on"),i&&(this.stampTimer=window.setTimeout(()=>this.stampEl.classList.remove("on"),i))}podium(e){const t=Te("div","pf-podium"),n=[[1,96,"#cfe2ff",.25],[0,132,"#ffd23f",.5],[2,70,"#ffb27a",0]];for(const[i,r,a,o]of n){const l=e[i];if(!l)continue;const c=Te("div");c.style.cssText=`background:${a};min-height:${r}px;animation-delay:${o}s`,c.append(Te("em","",String(i+1)),Te("span","",l.me?`${l.name} (you)`:l.name),document.createElement("br"),Te("small","",l.score)),t.append(c)}return t}plate(e,t){const n=Te("div","pf-plate",e);return t&&(n.style.setProperty("--c","#2f7bff"),n.style.setProperty("--t","#fff")),n}}class Nx{constructor(e,t,n,i){this.onToggle=n,this.open=!1,this.modal=Te("div","pf-modal"),this.modal.setAttribute("role","dialog"),this.modal.setAttribute("aria-modal","true"),this.modal.setAttribute("aria-label",t),this.sheet=Te("div","pf-sheet");const r=Te("div","pf-row"),a=Te("h2","",t);a.style.flex="1";let o=!1;const l=Te("input");l.type="range",l.min="0",l.max="100",l.value="70",l.setAttribute("aria-label","Volume"),l.style.cssText="width:110px;accent-color:#ff4f9a";const c=Te("button","pf-btn pf-round");c.type="button";const h=()=>{c.innerHTML=o?Yi.mute:Yi.sound,c.setAttribute("aria-label",o?"Turn sound on":"Turn sound off"),c.style.setProperty("--c",o?"#9aa3c7":"#21c17a"),i(o,Number(l.value)/100)};c.addEventListener("click",()=>{o=!o,h()}),l.addEventListener("input",()=>{o=!1,h()}),c.innerHTML=Yi.sound,c.setAttribute("aria-label","Turn sound off"),c.style.setProperty("--c","#21c17a");const u=Te("button","pf-btn","Play");u.type="button",u.addEventListener("click",()=>this.toggle(!1)),r.append(a,c,l,u),this.sheet.append(r),this.modal.append(this.sheet),e.append(this.modal),window.addEventListener("keydown",d=>{d.code==="Escape"&&(d.preventDefault(),this.toggle())})}toggle(e=!this.open){this.open=e,this.modal.classList.toggle("on",e),this.onToggle(e)}tiles(e,t,n,i){const r=Te("section"),a=Te("div","pf-tiles"),o=t.map(c=>{const h=Te("button","pf-tile");if(h.type="button",c.img){const u=Te("img");u.src=c.img,u.alt="",u.loading="lazy",h.append(u)}if(c.color){const u=Te("span");u.style.cssText=`height:34px;background:${c.color};border-bottom:4px solid #1b1f4a`,h.append(u)}return h.append(Te("span","",c.name),Te("small","",c.note??"")),h.addEventListener("click",()=>{l(c.id),i(c.id)}),h}),l=c=>o.forEach((h,u)=>h.setAttribute("aria-pressed",String(t[u].id===c)));return l(n),a.append(...o),r.append(Te("h3","",e),a),this.sheet.append(r),{select:l,el:r}}}const Vs=["zoom","giant","ghost","magnet","jetpack","shock"],gl={zoom:4.5,giant:7,ghost:6,magnet:8,jetpack:5,shock:0},gt={gravity:36,jump:13.2,doubleJump:12.2,dashSpeed:25,dashSec:.24,dashCharges:2,dashRefillSec:1.5,railSpeed:21,reach:1.55,dashReach:2.5,graceSec:1.6,bombFuseSec:10,thawSec:11,comboSec:6,radius:.5,stepUp:.62,height:1.7},Ux={easy:11.6,normal:12.6,hard:13.4,extreme:14.2};function _l(s,e,t,n={}){return{id:s,name:e,bot:n.bot??!1,remote:n.remote??!1,x:t.x,y:t.y,z:t.z,vx:0,vy:0,vz:0,yaw:0,grounded:!0,jumps:0,coyote:0,jumpBuffer:0,dash:0,charges:gt.dashCharges,refill:0,rail:null,railCool:0,portalCool:0,grace:0,slow:0,stun:0,boost:0,crown:!1,bomb:!1,fuse:0,frost:!1,frozen:!1,frozenFor:0,slime:!1,item:null,active:null,activeLeft:0,coins:0,drip:0,combo:0,comboLeft:0,brain:{goalX:t.x,goalZ:t.z,until:0,stuck:0,skill:n.skill??.6}}}function xl(s,e,t){const n=s.dir==="x+"?(e-s.x+s.hx)/(2*s.hx):s.dir==="x-"?(s.x+s.hx-e)/(2*s.hx):s.dir==="z+"?(t-s.z+s.hz)/(2*s.hz):(s.z+s.hz-t)/(2*s.hz);return s.y0+(s.y1-s.y0)*Math.min(1,Math.max(0,n))}function Gn(s,e,t,n){let i=0;for(const r of s.solids)r.top>i&&r.top<=t+gt.stepUp&&Math.abs(e-r.x)<r.hx+.25&&Math.abs(n-r.z)<r.hz+.25&&(i=r.top);for(const r of s.ramps)if(Math.abs(e-r.x)<r.hx+.1&&Math.abs(n-r.z)<r.hz+.1){const a=xl(r,e,n);a>i&&a<=t+1.15&&(i=a)}return i}const Tr=2;class Fx{constructor(e){this.map=e,this.cache=new Map,this.n=Math.ceil(e.half*2/Tr),this.h=new Float32Array(this.n*this.n);for(let t=0;t<this.h.length;t++){const{x:n,z:i}=this.center(t);this.h[t]=Gn(e,n,50,i)}}center(e){return{x:-this.map.half+(e%this.n+.5)*Tr,z:-this.map.half+(Math.floor(e/this.n)+.5)*Tr}}cell(e,t){const n=i=>Math.min(this.n-1,Math.max(0,Math.floor((i+this.map.half)/Tr)));return n(t)*this.n+n(e)}field(e,t){const n=this.cache.get(e);if(n)return n.at=t,n.field;if(this.cache.size>60)for(const[a,o]of this.cache)t-o.at>2&&this.cache.delete(a);const i=new Int16Array(this.h.length).fill(-1);i[e]=0;const r=[e];for(let a=0;a<r.length;a++){const o=r[a],l=o%this.n,c=Math.floor(o/this.n);for(const[h,u]of[[1,0],[-1,0],[0,1],[0,-1]]){const d=l+h,f=c+u;if(d<0||f<0||d>=this.n||f>=this.n)continue;const p=f*this.n+d;i[p]!==-1||this.h[o]-this.h[p]>3.9||(i[p]=i[o]+1,r.push(p))}}return this.cache.set(e,{field:i,at:t}),i}steer(e,t,n,i,r,a){const o=Math.hypot(i-e,r-n),l=this.cell(e,n),c=this.field(this.cell(i,r),a);if(o<Tr*1.5||c[l]<0)return{x:(i-e)/(o||1),z:(r-n)/(o||1),climb:this.h[this.cell(i,r)]-t};let h=l;const u=l%this.n,d=Math.floor(l/this.n);for(let _=-1;_<=1;_++)for(let g=-1;g<=1;g++){const m=u+g,b=d+_;if(m<0||b<0||m>=this.n||b>=this.n)continue;const T=b*this.n+m;c[T]<0||this.h[T]-this.h[l]>3.9||g&&_&&(this.h[d*this.n+m]>this.h[l]+.7||this.h[b*this.n+u]>this.h[l]+.7)||c[T]<c[h]&&(h=T)}const f=this.center(h),p=Math.hypot(f.x-e,f.z-n)||1;return{x:(f.x-e)/p,z:(f.z-n)/p,climb:this.h[h]-t}}}const $a=class $a{constructor(e,t,n,i){this.map=e,this.mode=t,this.diff=n,this.runners=[],this.coins=[],this.loose=[],this.t=0,this.events=[],this.padsOpen=!1,this.assignIn=0,this.rand=zn(i+17),e.nav??(e.nav=new Fx(e)),this.crates=e.crates.map(r=>({...r,back:0}));for(const r of e.coinSpots)this.coins.push({...r,vx:0,vy:0,vz:0,back:0,life:0,spilled:!1,from:""})}get(e){return this.runners.find(t=>t.id===e)}get local(){return this.runners.filter(e=>!e.remote)}quota(){const e=this.runners.length;return this.mode==="coins"?0:Math.max(1,Math.round(e/(this.mode==="crown"?4:5)))}assignRoles(){const e=r=>this.mode==="crown"?r.crown:this.mode==="potato"?r.bomb:this.mode==="freeze"?r.frost:r.slime;let t=this.quota()-this.runners.filter(e).length-(this.mode==="crown"?this.loose.length:0);if(t<=0||this.mode==="coins")return;if(this.mode==="crown"){const r=[...this.map.crates].sort((a,o)=>Math.hypot(a.x,a.z)-Math.hypot(o.x,o.z));for(;t-- >0;)this.loose.push({...r[this.loose.length%r.length]});return}const n=this.local.filter(r=>r.bot&&!e(r)&&!r.frozen),i=this.runners.filter(r=>!r.bot&&!e(r)&&!r.frozen).sort((r,a)=>r.id<a.id?-1:1);for(;t-- >0;){const r=n.length?n:i;if(!r.length)return;const a=n.length?Math.floor(this.rand()*r.length):Math.floor(this.t/12)%r.length,[o]=r.splice(a,1);!o||o.remote||(this.mode==="potato"?(o.bomb=!0,o.fuse=gt.bombFuseSec):this.mode==="freeze"?o.frost=!0:o.slime=!0,o.grace=1)}}pay(e,t){e.coins=Math.max(0,e.coins+Math.round(t))}touch(e,t){return e===t||e.frozen||e.stun>0||t.grace>0||t.active==="ghost"?null:this.mode==="freeze"&&t.frozen?e.frost?null:"rescue":t.active==="giant"?null:this.mode==="crown"&&t.crown&&!e.crown?"crown":this.mode==="potato"&&e.bomb&&!t.bomb?"bomb":this.mode==="freeze"&&e.frost&&!t.frost?"freeze":this.mode==="slime"&&e.slime&&!t.slime?"slime":e.active==="giant"||this.mode==="coins"&&e.dash>0?t.stun>0?null:"knock":null}reach(e){return(e.dash>0?gt.dashReach:gt.reach)*(e.active==="giant"?1.6:1)+(e.active==="magnet"?1.5:0)}apply(e,t,n){const i=t?Math.atan2(n.x-t.x,n.z-t.z):n.yaw,r=(a,o)=>{n.remote||(n.vx=Math.sin(i)*a,n.vz=Math.cos(i)*a,n.vy=o,n.grounded=!1,n.rail=null)};e==="crown"?(n.crown=!1,t&&(t.crown=!0,t.grace=gt.graceSec),n.stun=.5,r(9,7)):e==="bomb"?(n.bomb=!0,n.fuse=Math.max(3.5,t?.fuse??6),n.stun=.35,t&&(t.bomb=!1,t.fuse=0,t.grace=gt.graceSec)):e==="freeze"?(n.frozen=!0,n.frozenFor=0,n.rail=null):e==="rescue"?(n.frozen=!1,n.grace=2.2,n.boost=Math.max(n.boost,1.5)):e==="slime"?(n.slime=!0,n.grace=.8,n.stun=.4,r(5,7)):(this.spill(n,Math.min(12,Math.max(3,Math.ceil(n.coins*.2)))),n.stun=.6,n.grace=gt.graceSec,r(13,8))}hit(e,t,n){const i=t.fuse;t.combo=t.comboLeft>0?t.combo+1:1,t.comboLeft=gt.comboSec,this.pay(t,$a.WORTH[e]+(t.combo-1)*5),this.apply(e,t,n),this.events.push({t:"hit",kind:e,by:t.id,to:n.id,toRemote:n.remote,combo:t.combo,fuse:i})}takeHit(e,t,n,i){if(e==="crown"&&!n.crown||e==="freeze"&&(n.frozen||n.frost)||e==="rescue"&&!n.frozen||e==="slime"&&n.slime||e==="bomb"&&n.bomb)return!1;const r=t??null;return this.apply(e,r,n),e==="bomb"&&(n.fuse=Math.max(3.5,i)),!0}spill(e,t){const n=Math.min(t,e.coins);e.coins-=n;for(let i=0;i<Math.min(10,n);i++){const r=i/Math.min(10,n)*Math.PI*2+this.rand();this.coins.push({x:e.x,y:e.y+1,z:e.z,vx:Math.cos(r)*(5+this.rand()*4),vy:9+this.rand()*4,vz:Math.sin(r)*(5+this.rand()*4),back:0,life:7,spilled:!0,from:e.id})}}give(e,t){e.item=t,this.events.push({t:"crate",who:e.id,item:t})}use(e){if(!e.item||e.frozen)return;const t=e.item;if(e.item=null,t==="shock")for(const n of this.runners)n===e||n.remote||n.active==="giant"||n.grace>0||Math.hypot(n.x-e.x,n.z-e.z)>9||Math.abs(n.y-e.y)>5||(n.stun=1.4,n.vy=8,n.grounded=!1,n.rail=null,this.pay(e,3));else e.active=t,e.activeLeft=gl[t],t==="jetpack"&&(e.vy=12,e.grounded=!1);this.events.push({t:"use",who:e.id,item:t})}step(e,t,n){this.t+=e,(this.assignIn-=e)<=0&&(this.assignIn=1.2,this.assignRoles());for(const i of this.runners){if(i.remote)continue;const r=i.id===t?n:this.think(i,e);this.move(i,r,e,i.id===t),this.score(i,e)}this.tags(),this.pickups(e),this.mode==="slime"&&this.checkSlimeRound()}tags(){for(const e of this.runners){if(e.remote)continue;const t=this.reach(e);for(const n of this.runners){if(Math.abs(n.y-e.y)>2.2||Math.hypot(n.x-e.x,n.z-e.z)>t)continue;const i=this.touch(e,n);if(i){this.hit(i,e,n);break}}}}checkSlimeRound(){const e=this.runners.filter(n=>!n.slime);if(e.length>(this.runners.length>5?1:0))return;const t=e[0];t&&!t.remote&&this.pay(t,40);for(const n of this.runners)n.remote||(n.slime=!1,n.grace=2.5);this.assignIn=2,this.events.push({t:"newRound",last:t?.id??null})}score(e,t){e.comboLeft>0&&(e.comboLeft-=t)<=0&&(e.combo=0),e.drip+=t,e.drip>=1&&(e.drip-=1,this.mode==="crown"&&e.crown?this.pay(e,3):this.mode==="slime"&&!e.slime?this.pay(e,1):this.mode==="freeze"&&!e.frost&&!e.frozen?this.pay(e,1):this.mode==="potato"&&!e.bomb&&this.pay(e,1)),e.bomb&&(e.fuse-=t)<=0&&(e.bomb=!1,e.stun=1.3,e.vy=17,e.grounded=!1,e.rail=null,e.grace=2.5,this.spill(e,Math.min(30,Math.ceil(e.coins*.25))),this.events.push({t:"boom",who:e.id,x:e.x,y:e.y,z:e.z}),this.assignIn=1.4),e.frozen&&(e.frozenFor+=t)>gt.thawSec&&(e.frozen=!1,e.grace=2)}pickups(e){for(let t=this.coins.length-1;t>=0;t--){const n=this.coins[t];if(n.back>0){n.back-=e;continue}if(n.spilled){if((n.life-=e)<=0){this.coins.splice(t,1);continue}n.vy-=26*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e;const i=this.map.half-1;n.x=Math.min(i,Math.max(-i,n.x)),n.z=Math.min(i,Math.max(-i,n.z));const r=Gn(this.map,n.x,n.y+.6,n.z)+.5;n.y<r&&(n.y=r,n.vy=Math.abs(n.vy)*.4,n.vx*=.6,n.vz*=.6)}for(const i of this.runners){if(i.remote||i.frozen||n.spilled&&n.from===i.id&&n.life>6)continue;const r=Math.hypot(i.x-n.x,i.z-n.z),a=i.active==="magnet"?7:1.35;if(r<a&&Math.abs(i.y+.8-n.y)<(i.active==="magnet"?6:1.9)){const o=this.mode==="coins"?2:1;this.pay(i,o),this.events.push({t:"coin",who:i.id,n:o,x:n.x,y:n.y,z:n.z}),n.spilled?this.coins.splice(t,1):n.back=this.mode==="coins"?6:11;break}}}for(const t of this.crates){if(t.back>0){t.back-=e;continue}for(const n of this.runners)if(!(n.remote||n.item||n.frozen||Math.hypot(n.x-t.x,n.z-t.z)>1.7||Math.abs(n.y-t.y)>2.2)){t.back=12,this.give(n,Vs[Math.floor(this.rand()*Vs.length)]);break}}for(let t=this.loose.length-1;t>=0;t--){const n=this.loose[t],i=this.runners.find(r=>!r.remote&&!r.crown&&r.stun<=0&&Math.hypot(r.x-n.x,r.z-n.z)<1.8&&Math.abs(r.y-n.y)<2.4);i&&(i.crown=!0,i.grace=1,this.loose.splice(t,1),this.pay(i,5))}}move(e,t,n,i){const r=d=>this.events.push({t:d,who:e.id});for(const d of["coyote","jumpBuffer","dash","railCool","portalCool","grace","slow","stun","boost"])e[d]>0&&(e[d]=Math.max(0,e[d]-n));e.active&&(e.activeLeft-=n)<=0&&(e.active=null),e.charges<gt.dashCharges&&(e.refill+=n)>=gt.dashRefillSec&&(e.refill=0,e.charges++);const a=(e.active==="giant"?1.15:1)*gt.gravity*this.map.gravity;if(e.frozen){e.vx=e.vz=0,this.fall(e,a,n);return}if(t.use&&this.use(e),e.rail){const d=this.map.rails[e.rail.i],f=Math.hypot(d.bx-d.ax,d.by-d.ay,d.bz-d.az);e.rail.t+=e.rail.dir*gt.railSpeed*n/f;const p=e.rail.t,_=p<=0||p>=1,g=Math.min(1,Math.max(0,p));e.x=d.ax+(d.bx-d.ax)*g,e.y=d.ay+(d.by-d.ay)*g+.08,e.z=d.az+(d.bz-d.az)*g;const m=(d.bx-d.ax)/f*e.rail.dir,b=(d.bz-d.az)/f*e.rail.dir;e.yaw=Math.atan2(m,b),(_||t.jump||e.stun>0)&&(e.rail=null,e.railCool=.45,e.vx=m*gt.railSpeed,e.vz=b*gt.railSpeed,e.vy=t.jump?gt.jump:7,e.jumps=1,e.grounded=!1,e.boost=Math.max(e.boost,.9),r("grindEnd"));return}let o=Ux[this.diff]*(e.bot?.84+e.brain.skill*.14:1);(e.bomb||e.frost||this.mode==="slime"&&e.slime)&&(o*=1.07),e.crown&&(o*=.96),e.active==="zoom"&&(o*=1.45),e.active==="giant"&&(o*=1.1),e.boost>0&&(o*=1.3),e.slow>0&&(o*=.5);const l=Math.hypot(t.x,t.z),c=l>.05?t.x/Math.max(1,l):0,h=l>.05?t.z/Math.max(1,l):0;if(e.stun>0){const d=Math.exp(-2.4*n);e.vx*=d,e.vz*=d}else if(e.dash<=0){const d=e.grounded?13:5.5,f=1-Math.exp(-d*n),p=Math.hypot(e.vx,e.vz)>o&&l>.05?.35:1;if(e.vx+=(c*o-e.vx)*f*p,e.vz+=(h*o-e.vz)*f*p,l>.05){const _=Math.atan2(c,h);e.yaw+=Math.atan2(Math.sin(_-e.yaw),Math.cos(_-e.yaw))*Math.min(1,n*16)}}if(t.jump&&(e.jumpBuffer=.13),e.jumpBuffer>0&&e.stun<=0&&(e.grounded||e.coyote>0?(e.vy=gt.jump,e.jumps=1,e.grounded=!1,e.coyote=e.jumpBuffer=0,r("jump")):e.jumps<2&&(e.vy=gt.doubleJump,e.jumps=2,e.jumpBuffer=0,r("double"))),e.active==="jetpack"&&t.jumpHeld&&e.y<15&&(e.vy=Math.min(11,e.vy+70*n),e.grounded=!1),t.dash&&e.charges>0&&e.dash<=0&&e.stun<=0){e.charges--,e.dash=gt.dashSec;const d=l>.05?Math.atan2(c,h):e.yaw;e.yaw=d;const f=gt.dashSpeed*(e.slow>0?.6:1);e.vx=Math.sin(d)*f,e.vz=Math.cos(d)*f,e.vy=Math.max(e.vy,3),r("dash")}e.x+=e.vx*n,e.z+=e.vz*n,this.pushOut(e);const u=!e.grounded;this.fall(e,a,n),u&&e.grounded&&r("land");for(const[d,f]of this.map.rails.entries()){if(e.railCool>0||e.vy>9||Math.hypot(e.vx,e.vz)<4)continue;const p=f.bx-f.ax,_=f.bz-f.az,g=p*p+_*_,m=((e.x-f.ax)*p+(e.z-f.az)*_)/g;if(m<.02||m>.98)continue;const b=f.ay+(f.by-f.ay)*m;if(!(Math.hypot(f.ax+p*m-e.x,f.az+_*m-e.z)>.85||e.y<b-.55||e.y>b+.9)){e.rail={i:d,t:m,dir:e.vx*p+e.vz*_>=0?1:-1},e.jumps=0,e.grounded=!1,e.vy=0,this.pay(e,2),r("grind");return}}for(const d of this.map.tramps)e.vy<=1&&Math.hypot(e.x-d.x,e.z-d.z)<d.r&&Math.abs(e.y-d.y)<.9&&(e.vy=d.power,e.jumps=1,e.grounded=!1,r("tramp"));if(e.portalCool<=0){for(const d of this.map.portals)if(Math.hypot(e.x-d.x,e.z-d.z)<1.3&&Math.abs(e.y-d.y)<2){const f=this.map.portals[d.to];Object.assign(e,{x:f.x,y:f.y+.3,z:f.z,portalCool:2.5,grace:Math.max(e.grace,.6)}),r("portal");break}}if(i&&this.padsOpen){const d=this.map.pads.findIndex(f=>Math.hypot(e.x-f.x,e.z-f.z)<2.3&&Math.abs(e.y-f.y)<1.6);d>=0&&this.events.push({t:"pad",lane:d})}}fall(e,t,n){const i=e.y;e.vy-=t*n,e.y+=e.vy*n;const r=Gn(this.map,e.x,Math.max(i,e.y),e.z);e.y<=r+.02&&e.vy<=0?(e.y=r,e.vy=0,e.grounded=!0,e.jumps=0,e.coyote=.12):e.grounded&&i-r<.75&&e.vy<=0?(e.y=r,e.vy=0):e.grounded=!1}pushOut(e){const t=this.map.half-gt.radius;Math.abs(e.x)>t&&(e.x=Math.sign(e.x)*t,e.vx*=-.4),Math.abs(e.z)>t&&(e.z=Math.sign(e.z)*t,e.vz*=-.4);for(const n of this.map.ramps){const[i,r]=[e.x-n.x,e.z-n.z],[a,o]=[n.hx+gt.radius-Math.abs(i),n.hz+gt.radius-Math.abs(r)];if(a<=0||o<=0||e.y+gt.height<=n.y0||xl(n,Math.min(n.x+n.hx,Math.max(n.x-n.hx,e.x)),Math.min(n.z+n.hz,Math.max(n.z-n.hz,e.z)))<=e.y+1.15)continue;const[c,h]=[n.dir[0]==="z",n.dir[1]==="+"?1:-1],u=c?r*h>0&&o<a:i*h>0&&a<o;c===u?(e.z+=Math.sign(r||1)*o,e.vz=0):(e.x+=Math.sign(i||1)*a,e.vx=0)}for(const n of this.map.solids){if(e.y>=n.top-gt.stepUp||e.y+gt.height<=n.bottom)continue;const i=n.hx+gt.radius-Math.abs(e.x-n.x),r=n.hz+gt.radius-Math.abs(e.z-n.z);i<=0||r<=0||this.map.ramps.some(a=>Math.abs(e.x-a.x)<a.hx+.2&&Math.abs(e.z-a.z)<a.hz+.2&&xl(a,e.x,e.z)>n.top-1.1)||(i<r?(e.x+=Math.sign(e.x-n.x||1)*i,e.vx=0):(e.z+=Math.sign(e.z-n.z||1)*r,e.vz=0))}}nearest(e,t){let n=null;for(const i of this.runners){if(i===e||!t(i))continue;const r=Math.hypot(i.x-e.x,i.z-e.z)+Math.abs(i.y-e.y)*.8;(!n||r<n.d)&&(n={o:i,d:r})}return n}danger(e){return this.nearest(e,t=>!t.frozen&&(this.mode==="crown"&&e.crown||this.mode==="potato"&&t.bomb&&!e.bomb||this.mode==="freeze"&&t.frost&&!e.frost||this.mode==="slime"&&t.slime&&!e.slime||t.active==="giant"))}think(e,t){const n=e.brain,i={x:0,z:0,jump:!1,jumpHeld:!1,dash:!1,use:!1};if(e.frozen||e.stun>0)return i;let r=null;this.mode==="crown"&&!e.crown?r=this.nearest(e,h=>h.crown&&h.active!=="ghost"):this.mode==="potato"&&e.bomb?r=this.nearest(e,h=>!h.bomb&&h.active!=="ghost"&&h.grace<=0):this.mode==="freeze"&&e.frost?r=this.nearest(e,h=>!h.frost&&!h.frozen&&h.active!=="ghost"):this.mode==="slime"&&e.slime&&(r=this.nearest(e,h=>!h.slime&&h.active!=="ghost"));const a=this.danger(e),o=this.mode==="freeze"&&!e.frost?this.nearest(e,h=>h.frozen):null;if(this.t>n.until)if(n.until=this.t+.25+(1-n.skill)*.5+this.rand()*.25,this.mode==="crown"&&!e.crown&&this.loose.length&&this.rand()<.8){const h=this.loose.reduce((u,d)=>Math.hypot(d.x-e.x,d.z-e.z)<Math.hypot(u.x-e.x,u.z-e.z)?d:u);[n.goalX,n.goalZ]=[h.x,h.z]}else if(a&&a.d<13){let h=-1/0;for(let u=0;u<9;u++){const d=(this.rand()*2-1)*(this.map.half-4),f=(this.rand()*2-1)*(this.map.half-4),p=Math.hypot(d-a.o.x,f-a.o.z)*1.3-Math.hypot(d-e.x,f-e.z)*.6;p>h&&(h=p,[n.goalX,n.goalZ]=[d,f])}n.until+=.6}else if(o&&o.d<30&&(!a||a.d>10))[n.goalX,n.goalZ]=[o.o.x,o.o.z];else if(r){const h=Math.min(.5,r.d/30)*n.skill;[n.goalX,n.goalZ]=[r.o.x+r.o.vx*h,r.o.z+r.o.vz*h]}else{const u=(!e.item&&this.rand()<.4?this.crates.find(d=>d.back<=0&&Math.hypot(d.x-e.x,d.z-e.z)<26):void 0)??this.coins.filter(d=>d.back<=0).sort((d,f)=>Math.hypot(d.x-e.x,d.z-e.z)-Math.hypot(f.x-e.x,f.z-e.z))[Math.floor(this.rand()*4)];u&&([n.goalX,n.goalZ]=[u.x,u.z]),n.until+=.5}const l=this.map.nav.steer(e.x,e.y,e.z,n.goalX,n.goalZ,this.t);i.x=l.x,i.z=l.z;const c=Math.hypot(e.vx,e.vz);if(n.stuck=c<2?n.stuck+t:0,(e.grounded&&(l.climb>.7||n.stuck>.35)||!e.grounded&&e.jumps===1&&e.vy<1&&l.climb>.5)&&(i.jump=!0),n.stuck>1.2){n.until=0;const h=this.rand()*Math.PI*2;i.x=Math.sin(h),i.z=Math.cos(h)}return r&&r.d<4.2&&this.rand()<t*5*n.skill&&(i.dash=!0),a&&a.d<3.4&&this.rand()<t*4*n.skill&&(i.dash=!0),this.mode==="coins"&&this.rand()<t*.5&&(this.nearest(e,()=>!0)?.d??9)<3&&(i.dash=!0),e.item&&this.rand()<t*.35&&(i.use=!0),i.jumpHeld=e.active==="jetpack"&&e.y<6,i}};$a.WORTH={crown:15,bomb:12,freeze:14,rescue:18,slime:16,knock:4};let vl=$a;const Vn="../../assets/vendor/",gi=[{id:"kick",name:"Kick",color:"#06b6d4",url:`${Vn}kenney-mini-skate/character-skate-boy.glb`},{id:"ollie",name:"Ollie",color:"#ff4f9a",url:`${Vn}kenney-mini-skate/character-skate-girl.glb`},{id:"pixel",name:"Pixel",color:"#ff8a2e",url:`${Vn}kenney-mini-arcade/character-gamer.glb`},{id:"maya",name:"Maya",color:"#84cc16",url:`${Vn}kenney-mini-characters/character-female-a.glb`},{id:"zoe",name:"Zoe",color:"#8b5cf6",url:`${Vn}kenney-mini-characters/character-female-b.glb`},{id:"chloe",name:"Chloe",color:"#ffc31f",url:`${Vn}kenney-mini-characters/character-female-c.glb`},{id:"leo",name:"Leo",color:"#2f6bff",url:`${Vn}kenney-mini-characters/character-male-a.glb`},{id:"kai",name:"Kai",color:"#f43f5e",url:`${Vn}kenney-mini-characters/character-male-b.glb`},{id:"aria",name:"Aria",color:"#10b981",url:`${Vn}kenney-mini-characters/character-female-d.glb`},{id:"miles",name:"Miles",color:"#475585",url:`${Vn}kenney-mini-characters/character-male-c.glb`}];async function kx(s){const e=new Map,[t,n,i,r]=await Promise.all([zs(s,he.party("golden-crown"),{glow:.04}),zs(s,`${Vn}kenney-tag-props/platformer/bomb.glb`,{glow:.15}),zs(s,he.tower("snow-detail-crystal-large"),{glow:.3}),zs(s,he.skate("skateboard")),...gi.map(async a=>{try{const o=await s.assets.loadSkinnedCharacter(a.url),l=o.instantiate(void 0,[1,1,1]);l.root.updateMatrixWorld(!0);const c=new Xn().setFromObject(l.root);e.set(a.id,{make:h=>o.instantiate(void 0,h),height:Math.max(.1,c.max.y-c.min.y),minY:c.min.y})}catch{}})]);return i&&(i.mat=i.mat.clone(),i.mat.transparent=!0,i.mat.opacity=.72,i.mat.depthWrite=!1),{skaters:e,crown:t,bomb:n,ice:i,board:r}}const Bx=new Co(.72,.98,32).rotateX(-Math.PI/2),Ox=new Ro(.62,20).rotateX(-Math.PI/2),zx=new Bn({color:1316410,transparent:!0,opacity:.34,depthWrite:!1}),iu=new Map;function Gx(s,e,t=0,n=1){const i=Ex(e,s.map),r=`${i?.uuid??s.uuid}|${s.color.getHex()}|${t}|${n}`;let a=iu.get(r);return a||(a=s.clone(),a.map=i,a.roughness=.7,a.emissive=new we(t),a.emissiveIntensity=t?.55:0,a.opacity=n,a.transparent=n<1,iu.set(r,a)),a}function su(s,e){return s==="crown"?e.crown?16761631:null:s==="potato"?e.bomb?16726862:null:s==="freeze"?e.frost?3120127:e.frozen?10479871:null:s==="slime"&&e.slime?5230906:null}class Vx{constructor(e,t){this.bank=e,this.root=new vn,this.body=new vn,this.ring=new Pt(Bx,new Bn({transparent:!0,opacity:.85,depthWrite:!1,side:2})),this.disc=new Pt(Ox,zx),this.anim=null,this.parts=[],this.alpha=1,this.url="",this.tint=-1,this.squash=1,this.squashV=0,this.wasGrounded=!0,this.size=1,this.phase=Math.random()*6,this.flip=0;const n=i=>{if(!i)return null;const r=new Pt(i.geo,i.mat);return r.visible=!1,r.userData.gltfModel="wearable",this.root.add(r),r};this.crown=n(e.crown),this.bomb=n(e.bomb),this.ice=n(e.ice),this.board=n(e.board),this.crown?.scale.setScalar(.34),this.bomb?.scale.setScalar(1.9),this.ice?.scale.set(2.5,4.2,2.5),this.board?.scale.setScalar(1.7),this.ring.position.y=.05,this.ring.visible=!1,this.ring.userData.isVfx=this.disc.userData.isVfx=!0,this.root.add(this.body,this.ring,this.disc),this.setStyle(t)}setStyle(e){const t=this.bank.skaters.get(e)??this.bank.skaters.values().next().value;if(!t)return;this.body.clear(),this.url=gi.find(i=>i.id===e)?.url??"";const n=1.95/t.height;this.anim=t.make([n,n,n]),this.anim.root.position.y=-t.minY*n,this.body.add(this.anim.root),this.anim.play("idle",0),this.parts=[],this.anim.root.traverse(i=>{const r=i;r.isMesh&&this.parts.push({mesh:r,base:r.material})}),this.tint=-1}update(e,t,n,i,r){this.phase+=e;const a=Math.hypot(t.vx,t.vz),o=t.rail!==null,l=t.grounded||o;this.root.position.set(t.x,t.y,t.z),this.body.rotation.y=t.yaw,l&&!this.wasGrounded&&(this.squashV=-6),!l&&this.wasGrounded&&(this.squashV=4.6),this.wasGrounded=l,this.squashV=(this.squashV+(1-this.squash)*60*e)*Math.exp(-9*e),this.squash=as.clamp(this.squash+this.squashV*e,.7,1.3),this.size+=((t.active==="giant"?1.85:1)-this.size)*Math.min(1,e*7);const c=this.size/Math.sqrt(this.squash);if(this.body.scale.set(c,this.size*this.squash,c),t.jumps===2&&!l?this.flip=Math.min(1,this.flip+e*2.4):this.flip=0,this.body.rotation.x=this.flip>0&&this.flip<1?this.flip*Math.PI*2:t.dash>0?.3:0,this.body.rotation.order="YXZ",this.body.rotation.z=t.slow>0?Math.sin(this.phase*11)*.16:o?Math.sin(this.phase*5)*.1:0,this.anim){const g=t.frozen?"static":t.stun>0?"die":o?"crouch":l?t.dash>0||a>4.2?"sprint":a>.6?"walk":"idle":"jump",m=this.anim.actions.has(g)?g:g==="die"?"crouch":"idle";this.anim.currentClip!==m&&this.anim.play(m,.12),this.anim.mixer.update(t.frozen?0:e*(m==="sprint"?as.clamp(a/9,.9,2):1))}const h=t.active==="ghost",u=t.slime&&n==="slime"?3524896:t.frost?2063359:t.active==="giant"?16753951:t.active==="zoom"?16727951:0,d=h?t.id===r?.45:.12:1;if(u!==this.tint||d!==this.alpha){this.tint=u,this.alpha=d;for(const g of this.parts)g.mesh.material=Gx(g.base,this.url,u,d)}const f=2*this.size;if(this.crown&&(this.crown.visible=t.crown,this.crown.position.y=f+.42+Math.sin(this.phase*4)*.06,this.crown.rotation.y+=e*1.6),this.bomb){this.bomb.visible=t.bomb;const g=1-Math.min(1,t.fuse/gt.bombFuseSec);this.bomb.position.y=f+.35,this.bomb.scale.setScalar(1.9*(1+Math.sin(this.phase*(6+g*26))*(.08+g*.16)))}this.ice&&(this.ice.visible=t.frozen,this.ice.rotation.z=t.frozen?Math.sin(this.phase*18)*.02:0),this.board&&(this.board.visible=o||t.active==="zoom",this.board.rotation.y=t.yaw+(o?Math.PI/2:0),this.board.position.y=.02,this.body.position.y=this.board.visible?.2:0);const p=su(n,t);this.ring.visible=p!==null||t.id===r,this.ring.material.color.setHex(p??16777215),this.ring.scale.setScalar(this.size*(1.1+Math.sin(this.phase*5)*.08));const _=Math.max(0,t.y-i);this.disc.position.y=this.ring.position.y=-_+.05,this.disc.scale.setScalar(Math.max(.35,1-_*.07)*this.size),this.root.visible=!(h&&t.id!==r&&t.activeLeft<gl.ghost-.15&&a<.5)}}const En='stroke="#1b1f4a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',Hs=s=>`<svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`,wr={zoom:{name:"Zoomies",color:"#ff4f9a",icon:Hs(`<path d="M3 8h8M2 12h7M3 16h8" fill="none" ${En}/><path d="M13 5l8 7-8 7z" fill="#fff" ${En}/>`)},giant:{name:"Go giant",color:"#ff9a2e",icon:Hs(`<path d="M12 2l7 7h-4v6H9V9H5z" fill="#fff" ${En}/><path d="M6 19h12" fill="none" ${En}/>`)},ghost:{name:"Ghost",color:"#b48cff",icon:Hs(`<path d="M5 21V11a7 7 0 0114 0v10l-2.3-2-2.3 2-2.4-2-2.4 2-2.3-2z" fill="#fff" ${En}/><circle cx="9.5" cy="11" r="1.4" fill="#1b1f4a"/><circle cx="14.5" cy="11" r="1.4" fill="#1b1f4a"/>`)},magnet:{name:"Magnet",color:"#35c0e8",icon:Hs(`<path d="M5 4h5v8a2 2 0 004 0V4h5v8a7 7 0 01-14 0z" fill="#ff4f6d" ${En}/><path d="M5 8h5M14 8h5" fill="none" ${En}/>`)},jetpack:{name:"Jetpack",color:"#5dd66a",icon:Hs(`<rect x="5" y="3" width="6" height="12" rx="3" fill="#fff" ${En}/><rect x="13" y="3" width="6" height="12" rx="3" fill="#fff" ${En}/><path d="M6 17l2 5 2-5zM14 17l2 5 2-5z" fill="#ff9a2e" ${En}/>`)},shock:{name:"Stomp",color:"#ffd23f",icon:Hs(`<circle cx="12" cy="12" r="4" fill="#ff4f6d" ${En}/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" fill="none" ${En}/>`)}},Pa={crown:{name:"Crown Chase",how:"Grab a crown and keep it",color:"#ffc31f"},potato:{name:"Hot Potato",how:"Got the bomb? Tag someone, fast",color:"#ff5f6d"},freeze:{name:"Freeze Tag",how:"Dodge the blue ones, free your friends",color:"#4fc3ff"},slime:{name:"Slime Time",how:"Stay clean. Slimed? Slime them all",color:"#5dd66a"},coins:{name:"Coin Rush",how:"Dash into players to make coins fly",color:"#ffd23f"}},Hx=`
.th-mode{position:absolute;left:18px;top:14px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.th-title{padding:4px 16px 6px;border:4px solid #1b1f4a;border-radius:18px;background:var(--c);color:#1b1f4a;box-shadow:0 5px 0 #1b1f4a;font-size:clamp(17px,2.1vw,25px);line-height:1.1;transform:rotate(-1.5deg)}
.th-title small{display:block;font-size:.58em;font-weight:600}
.th-top{position:absolute;left:50%;top:12px;transform:translateX(-50%);display:flex;gap:8px;align-items:center}
.th-top .pf-chip:first-child{height:50px;font-size:26px}
.th-right{position:absolute;right:16px;top:14px;display:flex;flex-direction:column;align-items:flex-end;gap:9px}
.th-board{display:flex;flex-direction:column;gap:4px;min-width:150px}
.th-board div{display:flex;gap:7px;align-items:center;padding:2px 10px;border:3px solid #1b1f4a;border-radius:12px;background:#fff;color:#1b1f4a;font-size:14px;transition:background .2s}
.th-board div.me{background:#ffd23f}
.th-board b{width:15px}.th-board span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:96px}
.th-act{position:absolute;right:16px;bottom:16px;display:flex;align-items:flex-end;gap:11px;pointer-events:auto}
.th-btn{position:relative;width:84px;height:84px;border-radius:50%;border:5px solid #1b1f4a;background:var(--c);box-shadow:0 7px 0 #1b1f4a,inset 0 5px 0 rgba(255,255,255,.35);font:700 17px 'Fredoka','Trebuchet MS',sans-serif;color:#fff;cursor:pointer;padding:0;display:grid;place-items:center;text-shadow:0 2px 0 rgba(27,31,74,.6)}
.th-btn:active{transform:translateY(5px);box-shadow:0 2px 0 #1b1f4a}
.th-btn small{position:absolute;left:50%;bottom:-13px;transform:translateX(-50%);padding:0 9px;border:3px solid #1b1f4a;border-radius:99px;background:#fff;color:#1b1f4a;font-size:12px;text-shadow:none;white-space:nowrap}
.th-btn svg{width:50px;height:50px}
.th-btn.item{width:100px;height:100px}
.th-btn.empty{background:rgba(255,255,255,.3)}
.th-btn.ready{animation:th-wob 1s ease-in-out infinite}
.th-pips{position:absolute;top:-10px;display:flex;gap:4px}
.th-pips i{width:14px;height:14px;border-radius:50%;border:3px solid #1b1f4a;background:#5b6396}
.th-pips i.on{background:#ffe14d}
.th-combo{position:absolute;left:50%;top:23%;transform:translateX(-50%) rotate(-4deg);font-size:clamp(34px,6vw,68px);font-style:italic;display:none}
.th-combo.on{display:block;animation:pf-in .3s cubic-bezier(.25,1.9,.5,1)}
.th-edge{position:absolute;inset:0;box-shadow:inset 0 0 0 0 transparent;transition:box-shadow .25s}
.th-arrow{position:absolute;width:0;height:0;border:15px solid transparent;border-bottom:26px solid var(--c);filter:drop-shadow(0 0 0 #1b1f4a) drop-shadow(0 3px 0 #1b1f4a);display:none;margin:-20px 0 0 -15px}
@keyframes th-wob{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg) scale(1.06)}}
@media (max-width:760px){.th-mode{left:8px;top:8px}.th-title small,.th-board{display:none}.th-top{top:52px}.th-mode .pf-chip{margin-top:40px}.th-top .pf-chip:first-child{height:38px;font-size:18px}.th-right{right:8px;top:8px}.th-btn{width:58px;height:58px;border-width:4px;font-size:13px}.th-btn.item{width:66px;height:66px}.th-btn svg{width:34px;height:34px}.th-btn small{display:none}.th-act{gap:7px;right:8px;bottom:10px}}
@media (pointer:coarse){
.th-btn.item.empty{visibility:hidden}
.th-btn small{display:none}
.th-act{right:16px;bottom:16px;width:204px;height:196px;display:block;pointer-events:none}
.th-btn,.th-btn.item{position:absolute;pointer-events:auto;width:78px;height:78px;border-width:4px;font-size:17px}
.th-btn:first-child{right:0;bottom:0;width:106px;height:106px;font-size:22px;border-width:5px}
.th-btn:nth-child(2){right:122px;bottom:4px}
.th-btn.item{right:20px;bottom:120px}
.th-btn svg{width:46px;height:46px}
}
@media (pointer:coarse) and (max-height:480px){.th-title small,.th-board{display:none}.th-mode{left:10px;top:8px}.th-right{right:10px;top:8px}.th-top{top:8px}.th-top .pf-chip,.th-top .pf-chip:first-child{height:38px;font-size:18px}}
@media (prefers-reduced-motion:reduce){.th-btn.ready{animation:none}}
`;class Wx{constructor(e,t){this.title=Te("div","th-title"),this.status=Te("div","pf-chip"),this.coins=new ml(Yi.coin,"#fff","0"),this.place=new ml(Yi.crown,"#ffd23f","1st"),this.clock=new ml(Yi.clock,"#fff","1:15"),this.board=Te("div","th-board"),this.itemBtn=Te("button","th-btn item empty"),this.pips=[],this.combo=Te("div","th-combo pf-out"),this.edge=Te("div","th-edge"),this.arrows=[],this.lastItem="-",this.lastCombo=0,this.boardKey="",this.layer=new Dx(e,"Tag");const n=this.layer.root,i=Te("style");i.textContent=Hx;const r=Te("div","th-mode qr-yield");this.status.style.display="none",r.append(this.title,this.status);const a=Te("div","th-top qr-yield");a.append(this.coins.el,this.place.el,this.clock.el);const o=Te("div","th-right qr-yield"),l=Te("button","pf-btn pf-round");l.type="button",l.innerHTML=Yi.menu,l.setAttribute("aria-label","Menu"),o.append(l,this.board);const c=Te("div","th-act"),h=(p,_,g,m)=>{const b=Te("button","th-btn");return b.type="button",b.style.setProperty("--c",g),b.append(Te("span","",p),Te("small","",_)),this.wire(b,()=>t.onAct(m,!0),()=>t.onAct(m,!1)),b},u=h("Dash","SHIFT","#ff4f9a","dash"),d=Te("span","th-pips");for(let p=0;p<2;p++)this.pips.push(d.appendChild(Te("i","on")));u.append(d),this.itemBtn.type="button",this.itemBtn.setAttribute("aria-label","Use power-up"),this.wire(this.itemBtn,()=>t.onAct("item",!0),()=>t.onAct("item",!1)),c.append(h("Jump","SPACE","#21c17a","jump"),u,this.itemBtn),n.append(i,this.edge,r,a,o,this.combo,c);for(let p=0;p<4;p++)this.arrows.push(n.appendChild(Te("div","th-arrow")));this.ribbon=new m_(n,{accent:"#7de3ff",onPick:t.onAnswer}),this.menu=new Nx(n,"Tag",t.onPause,t.onAudio),l.addEventListener("click",()=>{t.onTick(),this.menu.toggle()}),this.menu.tiles("Pick a skater",gi.map(p=>({id:p.id,name:p.name,color:p.color})),t.style,p=>{t.onTick(),t.onStyle(p)});const f=Te("section");f.append(Te("h3","","Good to know"));for(const p of["Press jump twice for a double jump.","Land on a rail to grind it. Jump off for a boost.","Tag again quickly to build a combo.","Stars hold a power-up. Right answers give you one too."])f.append(Te("p","",p));f.querySelectorAll("p").forEach(p=>p.style.margin="4px 0"),this.menu.sheet.append(f)}wire(e,t,n){e.addEventListener("pointerdown",i=>{i.preventDefault(),t()});for(const i of["pointerup","pointerleave","pointercancel"])e.addEventListener(i,n)}openMenu(){this.menu.toggle(!0)}setMode(e){const t=Pa[e];this.title.style.setProperty("--c",t.color),this.title.replaceChildren(document.createTextNode(t.name),Te("small","",t.how))}setStatus(e,t="#fff",n="#1b1f4a"){this.status.style.display=e?"":"none",!(!e||this.status.textContent===e)&&(this.status.textContent=e,this.status.style.setProperty("--c",t),this.status.style.setProperty("--t",n),this.status.style.paddingLeft="15px",tu(this.status))}showQuestion(e,t,n){this.ribbon.show(e,t,{tag:n?"Answer to break the ice":"Run to the right answer",pickable:n})}hideQuestion(){this.ribbon.hide()}lit(e){this.ribbon.setLit(e)}setArrows(e){this.arrows.forEach((t,n)=>{const i=e[n];t.style.display=i?"block":"none",i&&(t.style.left=`${i.x}px`,t.style.top=`${i.y}px`,t.style.transform=`rotate(${i.angle}rad)`,t.style.setProperty("--c",i.color))})}update(e){this.coins.set(String(e.coins),!0),this.place.set(nu(e.rank),!0);const t=Math.max(0,Math.ceil(e.left));this.clock.set(`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`,t<=10),this.clock.el.style.setProperty("--c",t<=10?"#ff8a9a":"#fff"),this.pips.forEach((a,o)=>a.classList.toggle("on",o<e.charges));const n=e.item??e.active,i=`${e.item?"h":"a"}${n??""}`;i!==this.lastItem&&(this.lastItem=i,this.itemBtn.classList.toggle("empty",!n),this.itemBtn.classList.toggle("ready",!!e.item),this.itemBtn.innerHTML=n?wr[n].icon:"",this.itemBtn.style.setProperty("--c",n?wr[n].color:"#fff"),e.item&&this.itemBtn.append(Te("small","",`E · ${wr[e.item].name}`))),!e.item&&e.active?this.itemBtn.style.background=`conic-gradient(${wr[e.active].color} ${e.activeFrac*360}deg, rgba(255,255,255,.35) 0)`:this.itemBtn.style.background="",e.combo!==this.lastCombo&&(this.lastCombo=e.combo,this.combo.classList.remove("on"),e.combo>1&&(this.combo.offsetWidth,this.combo.textContent=`Combo x${e.combo}`,this.combo.style.color=["#fff","#fff","#ffe14d","#ff9a2e","#ff4f9a"][Math.min(4,e.combo)],this.combo.classList.add("on"))),this.edge.style.boxShadow=e.danger>.02?`inset 0 0 ${Math.round(40+e.danger*110)}px ${Math.round(e.danger*26)}px ${e.dangerColor}`:"";const r=e.board.map(a=>`${a.id}${a.coins}`).join();r!==this.boardKey&&(this.boardKey=r,this.board.replaceChildren(...e.board.map((a,o)=>{const l=Te("div",a.id===e.meId?"me":"");return l.append(Te("b","",String(o+1)),Te("span","",a.name),Te("em","",String(a.coins))),l}))),e.question&&this.ribbon.setTime(e.question.left,e.question.total)}}const yn=Math.PI*2,Ia=["#2f6bff","#e6246f","#12a150","#f59e0b"],fn=(s,e,t)=>new P(s,e,t);class Xx{constructor(e,t,n,i,r=1){this.world=n,this.low=i,this.rand=zn(99),this.extra=new vn,this.sim={id:e,half:t,gravity:r,solids:[],ramps:[],rails:[],tramps:[],portals:[],pads:[],crates:[],coinSpots:[]}}toWall(e,t){const n=this.sim.half+.2,[i,r]=[e-t/2,e+t/2],a=c=>c>0&&c<5,[o,l]=[a(i+n)?-n:i,a(n-r)?n:r];return[(o+l)/2,l-o]}block(e,t,n,i,r,a,o,l={}){const c=l.bottom??0;c||([[e,n],[t,i]]=[this.toWall(e,n),this.toWall(t,i)]),this.sim.solids.push({x:e,z:t,hx:n/2,hz:i/2,top:r,bottom:c});const h=l.cell??4,u=Math.max(1,Math.round(n/h)),d=Math.max(1,Math.round(i/h)),f=r-c,p=Math.max(1,Math.round(f/(h*.95)));for(let _=0;_<u;_++)for(let g=0;g<d;g++)for(let m=0;m<p;m++)p>1&&m<p-1&&_>0&&g>0&&_<u-1&&g<d-1||this.world.add(a,{x:e-n/2+(_+.5)*n/u,y:c+m*f/p,z:t-i/2+(g+.5)*i/d,scale:[n/u/o[0],f/p/o[1],i/d/o[2]],tint:l.tint},l)}panel(e,t,n,i,r,a,o={}){o.bottom||([[e,n],[t,i]]=[this.toWall(e,n),this.toWall(t,i)]);const l=o.bottom??0,c=(u,d)=>{const f=Math.max(1,Math.round(u/3.6));for(let p=0;p<f;p++)d(-u/2+(p+.5)*u/f,u/f)},h=(u,d,f,p)=>this.world.add(a,{x:u,y:l,z:d,yaw:f,scale:[p*1.01,r-l+.22,1.3],tint:o.tint},o);c(n,(u,d)=>{h(e+u,t+i/2-.2,0,d),h(e+u,t-i/2+.2,Math.PI,d)}),c(i,(u,d)=>{h(e+n/2-.2,t+u,Math.PI/2,d),h(e-n/2+.2,t+u,-Math.PI/2,d)})}ramp(e,t,n,i,r,a,o,l,c={}){const h=c.y0??0,u=r[0]==="z";this.sim.ramps.push({x:e,z:t,hx:(u?n:i)/2,hz:(u?i:n)/2,dir:r,y0:h,y1:a});const d={"z-":0,"z+":Math.PI,"x-":Math.PI/2,"x+":-Math.PI/2}[r];this.world.add(o,{x:e,y:h,z:t,yaw:d,scale:[n/l[0],(a-h)/l[1],i/l[2]],tint:c.tint},c)}rail(e,t,n,i,r,a,o=16777215){this.sim.rails.push({ax:e,ay:t,az:n,bx:i,by:r,bz:a});const l=Math.hypot(i-e,a-n),c=Math.max(1,Math.round(l/(Math.max(t,r)>2?11:5))),h=Math.atan2(i-e,a-n),u=Math.atan2(r-t,l);for(let d=0;d<c;d++){const f=(d+.5)/c,[p,_,g]=[e+(i-e)*f,t+(r-t)*f,n+(a-n)*f],m=Gn(this.sim,p,_-.2,g),b=Math.max(.5,_-m);this.world.add(he.skate("rail-high"),{x:p,y:_-b,z:g,yaw:h,tiltX:b>1.6?0:-u,scale:[2.2,b/.5,l/c],tint:o},{glow:.12})}for(let d=1;d<l/3.2;d++){const f=d*3.2/l;this.sim.coinSpots.push({x:e+(i-e)*f,y:t+(r-t)*f+1.1,z:n+(a-n)*f})}}tramp(e,t,n,i=23,r=1.9){this.sim.tramps.push({x:e,y:t,z:n,r,power:i}),this.world.add(he.party("bounce-pad"),{x:e,y:t-.1,z:n,scale:[r*.62,.62,r*.62]},{ground:1.7})}portals(e,t){const n=this.sim.portals.length;this.sim.portals.push({...e,to:n+1},{...t,to:n});for(const i of[e,t])this.world.add(he.tower("selection-a"),{...i,y:i.y+.05,scale:[2.6,4,2.6],tint:11832575},{glow:.9})}pads(e){this.sim.pads=e.map(([t,n])=>({x:t,y:Gn(this.sim,t,30,n),z:n}))}crates(...e){for(const[t,n]of e)this.sim.crates.push({x:t,z:n,y:Gn(this.sim,t,30,n)})}coins(e,t=4){const n=this.sim.half-t;for(let i=-n;i<=n;i+=e)for(let r=-n;r<=n;r+=e){const a=i+(this.rand()-.5)*e*.5,o=r+(this.rand()-.5)*e*.5,l=Gn(this.sim,a,30,o);this.sim.pads.some(c=>Math.hypot(c.x-a,c.z-o)<4)||this.sim.tramps.some(c=>Math.hypot(c.x-a,c.z-o)<3)||this.sim.coinSpots.push({x:a,y:l+.9,z:o})}}floor(e,t=this.sim.half*2,n=0){const i=this.low?1024:2048,r=document.createElement("canvas");r.width=r.height=i;const a=r.getContext("2d");a.scale(i/t,i/t),a.translate(t/2,t/2),e(a,t/2);const o=new ur(r);o.colorSpace=Lt,o.anisotropy=8;const l=new Pt(new Ei(t,t),new Yn({map:o,roughness:.88,metalness:0}));l.rotation.x=-Math.PI/2,l.position.y=n,l.receiveShadow=!0,l.userData.isVfx=!0,this.extra.add(l)}fence(e,t,n,i={},r=this.sim.half+.8,a=0,o=0){const l=Math.round(r*2/t);for(let c=0;c<l;c++){const h=-r+(c+.5)*r*2/l;for(const[u,d,f]of[[h,-r,0],[h,r,Math.PI],[-r,h,Math.PI/2],[r,h,-Math.PI/2]])this.world.add(e,{x:u,y:a,z:d,yaw:f+o,scale:n},i)}}outside(e,t=-.4){const n=new Pt(new Ei(700,700),new Yn({color:e,roughness:1}));n.rotation.x=-Math.PI/2,n.position.y=t,n.receiveShadow=!0,n.userData.isVfx=!0,this.extra.add(n)}ring(e,t,n){for(let i=0;i<e;i++){const r=i/e*yn;n(Math.cos(r)*t,Math.sin(r)*t,r,i)}}}function La(s,e,t,n,i,r=700){const a=zn(i);s.fillStyle=t,s.fillRect(-e,-e,e*2,e*2);for(let o=0;o<90;o++){const[l,c,h]=[(a()*2-1)*e,(a()*2-1)*e,2+a()*7],u=s.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,`${n[o%n.length]}55`),u.addColorStop(1,`${n[o%n.length]}00`),s.fillStyle=u,s.fillRect(l-h,c-h,h*2,h*2)}for(let o=0;o<r;o++)s.fillStyle=a()>.5?"rgba(255,255,255,.12)":"rgba(0,0,0,.07)",s.fillRect((a()*2-1)*e,(a()*2-1)*e,.12+a()*.2,.12+a()*.2)}function Ws(s,e,t,n,i,r,a){s.beginPath(),s.arc(e,t,n,0,yn),a&&(s.fillStyle=a,s.fill()),s.lineWidth=r,s.strokeStyle=i,s.stroke()}function Da(s,e,t,n,i,r=5){s.beginPath();for(let a=0;a<r*2;a++){const o=a/(r*2)*yn-Math.PI/2,l=a%2?n*.46:n;s.lineTo(e+Math.cos(o)*l,t+Math.sin(o)*l)}s.closePath(),s.fillStyle=i,s.fill()}const Na=34,Li=[1,.5,1],ru=[2.1,1,2.1],Ua=[2.1,2,2.1],au=[2.1,.8,2],Er=[1,.5,1],Xs=s=>he.blocks(`block-moving-${s}`),ou={rooftop:{id:"rooftop",name:"Rooftop Park",sky:{top:"#2a4bd0",mid:"#ff8f9c",horizon:"#ffe3a8",ridge:["#d98bb5","#a765a8","#6f4a94"],skyline:"city",clouds:{color:"#fff1e2",shade:"#ffb19f",amount:.9},sun:{u:.25,v:.2,r:80,color:"#fff4c9",glow:"#ffc36b"},seed:14},fog:{color:16763312,near:90,far:330},sun:{color:16768174,intensity:2.6,dir:[.55,.75,.4]},hemi:{sky:16769756,ground:9403328,intensity:.95},exposure:1.02,env:.45,air:{colors:[16777215,16769192],count:70,size:.12,velocity:[1.4,.2,.5],wander:1.6,glow:!1},async build(s){const e=s.world;s.floor((o,l)=>{La(o,l,"#8f8fb8",["#a9a7cf","#7c7ba8","#b9a9c9"],5),o.strokeStyle="rgba(40,36,84,.22)",o.lineWidth=.09;for(let c=-l;c<=l;c+=4)o.strokeRect(-l,c,l*2,4),o.strokeRect(c,-l,4,l*2);Ws(o,0,0,13,"#ff4f9a",.8,"rgba(255,79,154,.14)"),Ws(o,0,0,8.2,"#35d0ff",.6,"rgba(53,208,255,.2)"),Da(o,0,0,5.6,"#ffd23f");for(const[c,h]of[[0,"#ffd23f"],[Math.PI/2,"#35d0ff"],[Math.PI,"#ff4f9a"],[-Math.PI/2,"#6be675"]]){o.save(),o.rotate(c),o.fillStyle=`${h}88`;for(let u=0;u<4;u++)o.beginPath(),o.moveTo(17+u*3,-3),o.lineTo(19+u*3,0),o.lineTo(17+u*3,3),o.lineTo(18.4+u*3,3),o.lineTo(20.4+u*3,0),o.lineTo(18.4+u*3,-3),o.fill();o.restore()}o.lineWidth=.7,o.strokeStyle="#ffd23f",o.strokeRect(-l+1.4,-l+1.4,l*2-2.8,l*2-2.8)});for(const[o,l,c]of[[-1,-1,"blue"],[1,-1,"large"],[1,1,"blue"],[-1,1,"large"]])s.block(o*24,l*24,12,12,3.4,Xs(c),Li),s.block(o*27,l*27,6,6,6.6,Xs(c==="blue"?"large":"blue"),Li,{bottom:3.4}),s.ramp(o*24,l*14,6,8,l>0?"z+":"z-",3.4,he.skate("steps"),[1,.4,1]),s.ramp(o*14,l*24,6,8,o>0?"x+":"x-",3.4,he.skate("half-pipe"),[1,.8,1]),s.tramp(o*29.5,0,l*12.5);s.block(0,-24,36,3.2,3.4,he.skate("structure-platform"),[1,.8,.5],{bottom:2.6,cell:4.5}),s.block(0,24,36,3.2,3.4,he.skate("structure-platform"),[1,.8,.5],{bottom:2.6,cell:4.5}),s.block(0,0,7,7,1.6,Xs("large"),Li),s.block(0,0,3.4,3.4,3.2,Xs("blue"),Li,{bottom:1.6}),s.rail(-24,1.1,-9,-24,1.1,9),s.rail(24,1.1,9,24,1.1,-9),s.rail(-15,4.7,-24,15,4.7,-24,16769357),s.rail(15,4.7,24,-15,4.7,24,16769357),s.rail(-13,1.2,-13,-5.5,2.4,-5.5,8250367),s.rail(13,1.2,13,5.5,2.4,5.5,8250367),s.portals({x:-27,y:6.6,z:27},{x:27,y:6.6,z:-27}),s.pads([[-12,0],[12,0],[0,-13],[0,13]]),s.crates([0,0],[-24,-21],[24,21],[24,-21],[-24,21],[0,30],[0,-30]),s.coins(8),s.fence(he.arena("border-straight"),4,[4.05,3.6,3],{palette:void 0,glow:0});const t={glow:.16},n=["building-skyscraper-a","building-skyscraper-b","building-skyscraper-c","building-skyscraper-d","building-skyscraper-e"],i=[16763352,13616383,16769208,12903679];s.ring(s.low?20:34,62,(o,l,c,h)=>e.add(he.city(n[h%5]),{x:o*(1+h%3*.12),y:-52+h%4*5,z:l*(1+h%3*.12),yaw:c,scale:16+h%5*1.6,tint:i[h%4]},t)),s.ring(s.low?14:30,105,(o,l,c,h)=>e.add(he.city(n[h*3%5]),{x:o,y:-46,z:l,yaw:c*2,scale:19+h%4*3,tint:i[(h+1)%4]},t));for(const[o,l,c]of[[-31,0,Math.PI/2],[31,0,-Math.PI/2],[-31,5,Math.PI/2],[31,-5,-Math.PI/2]])e.add(he.arcade(l?"vending-machine":"arcade-machine"),{x:o,y:0,z:l,yaw:c,scale:4.2},{glow:.35,ground:.5});for(const[o,l]of[[-9,30],[9,30],[-9,-30],[9,-30],[-31,-8],[31,8]])e.add(he.city("detail-parasol-a"),{x:o,y:0,z:l,scale:8,yaw:o},{ground:.3});for(const[o,l]of[[-18,31],[18,31],[-18,-31],[18,-31],[-31.5,16],[31.5,-16]])e.add(he.nature("tree_oak"),{x:o,y:0,z:l,scale:4,yaw:l},{motion:"sway",ground:.5,palette:{leaf:6279002,wood:10117686}});const r=[fn(-33,9,-33),fn(33,9,-33),fn(33,9,33),fn(-33,9,33)],a=fn(0,13,0);for(const o of r)e.add(he.race("lightPostModern"),{x:o.x,y:0,z:o.z,scale:[16,11.5,16],yaw:Math.atan2(-o.x,-o.z)},{});e.addFairyLights([...r.map((o,l)=>[o,r[(l+1)%4]]),...r.map(o=>[o,a])],[16765562,16747204,9103103],.75,22),await e.addMover(he.party("hot-air-balloon"),{x:58,y:16,z:-38,scale:1.2},{bob:2.5,bobSpeed:.3,spin:.08}),await e.addMover(he.party("hot-air-balloon"),{x:-52,y:22,z:46,scale:1.2},{bob:2.5,bobSpeed:.26,spin:-.08,phase:2})}},treetops:{id:"treetops",name:"Cloud Island",sky:{top:"#1c86f0",mid:"#6cc6ff",horizon:"#eefaff",ridge:["#ffffff","#e8f6ff","#d8eefc"],skyline:"candy",clouds:{color:"#ffffff",shade:"#bfe0f7",amount:1.5},sun:{u:.6,v:.55,r:50,color:"#fffbe0",glow:"#fff0b0"},seed:26},fog:{color:14283263,near:80,far:300},sun:{color:16773842,intensity:2.7,dir:[-.45,.8,.45]},hemi:{sky:14480127,ground:10149754,intensity:1},exposure:1.02,env:.45,air:{colors:[16777215,16773280,16762080],count:130,size:.16,velocity:[.8,-.3,.4],wander:2,glow:!1},async build(s){const e=s.world,t={motion:"sway",ground:.5,palette:{leaf:4177738,wood:10117686}};s.floor((o,l)=>{La(o,l,"#4fc06a",["#74d97a","#3aa85c","#8fe07a"],8,1500);const c=zn(4);o.strokeStyle="rgba(255,255,255,.16)",o.lineWidth=.08;for(let h=0;h<700;h++){const[u,d]=[(c()*2-1)*l,(c()*2-1)*l];o.beginPath(),o.moveTo(u,d),o.lineTo(u+.15,d-.5),o.stroke()}o.lineCap="round";for(const[h,u]of[[4.6,"#c98a5a"],[3.7,"#e0a973"]])o.strokeStyle=u,o.lineWidth=h,o.beginPath(),o.moveTo(-l,6),o.quadraticCurveTo(-12,14,0,0),o.quadraticCurveTo(12,-14,l,-6),o.moveTo(-6,-l),o.quadraticCurveTo(-14,-12,0,0),o.quadraticCurveTo(14,12,6,l),o.stroke();Ws(o,0,0,6.5,"#c98a5a",.6,"#e0a973");for(let h=0;h<130;h++)Da(o,(c()*2-1)*l,(c()*2-1)*l,.28,["#ffffff","#ffe14d","#ff9ad0"][h%3],5)});const n=he.blocks("block-grass-large"),i=he.blocks("block-grass-large-tall"),r=he.blocks("block-grass-large-slope");s.block(-22,-20,16,12,2.6,n,ru),s.block(-26,-24,8,8,6,i,Ua,{bottom:0}),s.ramp(-9.5,-20,6,9,"x-",2.6,r,au),s.block(22,20,16,12,2.6,n,ru),s.block(26,24,8,8,6,i,Ua,{bottom:0}),s.ramp(9.5,20,6,9,"x+",2.6,r,au),s.block(24,-22,12,12,4.2,i,Ua),s.ramp(24,-10.5,6,11,"z-",4.2,he.blocks("block-grass-large-slope-steep"),[2.1,1.2,1.9]),s.block(-24,22,12,12,4.2,i,Ua),s.ramp(-24,10.5,6,11,"z+",4.2,he.blocks("block-grass-large-slope-steep"),[2.1,1.2,1.9]);for(const[o,l,c]of[[-7,-8,1.8],[7,8,1.8],[-10,9,3],[10,-9,3],[0,-26,2.4],[0,26,2.4]])s.sim.solids.push({x:o,z:l,hx:1.9,hz:1.9,top:c,bottom:0}),e.add(he.blocks("block-grass-hexagon"),{x:o,y:0,z:l,scale:[2,c,2]},{ground:1.3});for(const[o,l,c,h,u]of[[-14,-22,18,-22,3.4],[14,22,-18,22,3.4]]){const d=(o+c)/2,f=Math.abs(c-o);s.sim.solids.push({x:d,z:l,hx:f/2,hz:1.5,top:u,bottom:u-.5});for(let p=0;p<8;p++)e.add(he.nature("bridge_center_wood"),{x:d-f/2+(p+.5)*f/8,y:u-1,z:l,yaw:Math.PI/2,scale:[3.4,2.4,f/8]},{palette:{wood:11563839,rock:9407129}})}s.rail(-26,7.2,-19,-26,5.4,15,16769357),s.rail(26,7.2,19,26,5.4,-15,16769357),s.rail(-14,1.1,0,-5,1.1,0,16777215),s.rail(5,1.1,0,14,1.1,0,16777215);for(const[o,l]of[[-30,2],[30,-2],[14,30],[-14,-30]])s.tramp(o,0,l,24);s.portals({x:-26,y:6,z:-26},{x:26,y:6,z:26}),s.pads([[-15,4],[15,-4],[-3,-15],[3,15]]),s.crates([0,0],[-26,-21],[26,21],[24,-22],[-24,22],[30,30],[-30,-30],[0,26],[0,-26]),s.coins(8);for(const[o,[l,c]]of[[-31,12],[31,-12],[-12,31],[12,-31],[-31,-12],[31,12],[-20,31],[20,-31],[8,-30],[-8,30]].entries())s.sim.solids.push({x:l,z:c,hx:.5,hz:.5,top:6,bottom:0}),e.add(he.nature(o%2?"tree_oak":"tree_fat"),{x:l,y:0,z:c,scale:5.5+o%3,yaw:o},t);const a=zn(3);for(let o=0;o<(s.low?60:150);o++){const[l,c]=[(a()*2-1)*32,(a()*2-1)*32],h=Gn(s.sim,l,30,c);e.add(he.nature(["plant_bushSmall","mushroom_redGroup","plant_bushDetailed"][o%3]),{x:l,y:h,z:c,yaw:a()*yn,scale:1.8+a()*1.6},{palette:{grass:6477416,red:16734826,white:16774368},ground:.4,castShadow:!1})}for(const[o,l]of[[-29,-16],[-22,-27],[29,16],[22,27],[28,-26],[-28,26]])e.add(he.nature("tree_detailed"),{x:o,y:Gn(s.sim,o,30,l),z:l,scale:4.6,yaw:o},t);s.fence(he.nature("plant_bushLarge"),3,[9,9,7],{palette:{grass:4634716},motion:"sway"},Na+1),s.ring(26,38,(o,l,c,h)=>e.add(he.nature("cliff_large_rock"),{x:o,y:-17,z:l,yaw:-c-Math.PI/2,scale:[12,16.6,16],tint:h%2?16777215:15391696},{palette:{rock:12159592,grass:5226602}})),s.ring(s.low?24:50,66,(o,l,c,h)=>e.add(he.party("stylized-cloud"),{x:o*(1+h%4*.2),y:-21-h%3*3,z:l*(1+h%4*.2),scale:2.4+h%5*.45},{castShadow:!1}));for(const[o,l]of[.4,1.7,2.9,4.1,5.4].entries()){const[c,h,u]=[Math.cos(l)*(84+o*5),Math.sin(l)*(84+o*5),-4+o%3*8];e.add(he.blocks("block-grass-overhang-large"),{x:c,y:u,z:h,scale:[9,7,9],yaw:l},{});for(let d=0;d<5;d++)e.add(he.nature("tree_fat"),{x:c+Math.cos(d*1.3)*5,y:u+7,z:h+Math.sin(d*1.3)*5,scale:6+d},t)}for(let o=0;o<3;o++)await e.addMover(he.party("hot-air-balloon"),{x:[58,-62,10][o],y:14+o*6,z:[30,-20,-66][o],scale:1.3},{bob:2.6,bobSpeed:.3,spin:.1,phase:o*2})}},castle:{id:"castle",name:"Castle Yard",sky:{top:"#2c5fd6",mid:"#93b9ff",horizon:"#fff0d8",ridge:["#c3cff2","#a3b5e4","#8799cf"],skyline:"castle",clouds:{color:"#ffffff",shade:"#cfd6f2",amount:1},sun:{u:.35,v:.45,r:48,color:"#fff9e0",glow:"#ffe0a0"},seed:41},fog:{color:14542591,near:90,far:320},sun:{color:16773327,intensity:2.7,dir:[.5,.78,-.4]},hemi:{sky:14674175,ground:13217414,intensity:.95},exposure:1,env:.42,air:{colors:[16765503,16734858,7320063,16777215],count:90,size:.17,velocity:[.7,-.9,.3],wander:1.8,glow:!1},async build(s){const e=s.world;s.floor((a,o)=>{La(a,o,"#e2b98a",["#f0cfa2","#cfa275","#f5d9b4"],21);const l=zn(12);for(let c=-o;c<o;c+=2.6)for(let h=-o;h<o;h+=2.6){if(Math.hypot(c,h)>15&&Math.abs(c)>4&&Math.abs(h)>4&&l()>.12)continue;const u=196+Math.floor(l()*34);a.fillStyle=`rgb(${u},${u-8},${u-24})`,a.beginPath(),a.roundRect(c+.1,h+.1,2.4,2.4,.4),a.fill()}Ws(a,0,0,15.5,"#7a4fd6",.9),Ws(a,0,0,9,"#ffd23f",.7);for(let c=0;c<8;c++)Da(a,Math.cos(c/8*yn)*12.2,Math.sin(c/8*yn)*12.2,1.3,c%2?"#ffd23f":"#7a4fd6")});const t=he.arena("block"),n=he.skate("structure-platform");s.block(0,-29,44,7,4,t,Er,{tint:13619430}),s.block(0,29,44,7,4,t,Er,{tint:13619430});for(const[a,o]of[[-1,-1],[1,-1],[1,1],[-1,1]]){s.block(a*27,o*27,11,11,7.2,t,Er,{tint:a*o>0?15128319:14083327}),s.ramp(a*14,o*21.2,6,8.6,o>0?"z+":"z-",4,he.arena("stairs"),[1,.5,1]);for(const[l,c]of[[-4.6,-4.6],[4.6,-4.6],[4.6,4.6],[-4.6,4.6]])e.add(he.arena("column"),{x:a*27+l,y:7.2,z:o*27+c,scale:[2,2.4,2]},{});e.add(he.castle("flag-pennant"),{x:a*30.5,y:9.4,z:o*30.5,scale:5,tint:a*o>0?8015830:16734810},{motion:"sway"}),s.tramp(a*18,0,o*12,24)}for(const a of[-29,29])s.panel(0,a,44,7,4,he.arena("wall"),{tint:15132927});for(const[a,o]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.panel(a*27,o*27,11,11,7.2,he.arena("wall"),{tint:15919359});s.panel(0,0,6,6,5,he.arena("wall"),{bottom:2.2,tint:15128319}),s.block(0,0,13,13,2.2,t,Er,{tint:16770756}),s.block(0,0,6,6,5,t,Er,{bottom:2.2,tint:15128319}),s.ramp(0,10,5,7,"z-",2.2,he.arena("stairs"),[1,.5,1]),s.ramp(0,-10,5,7,"z+",2.2,he.arena("stairs"),[1,.5,1]),s.block(-25,0,6,16,3.2,n,[.5,.8,1],{bottom:2.5,cell:5}),s.block(25,0,6,16,3.2,n,[.5,.8,1],{bottom:2.5,cell:5}),s.ramp(-17,0,5,10,"x-",3.2,he.skate("steps"),[1,.4,1]),s.ramp(17,0,5,10,"x+",3.2,he.skate("steps"),[1,.4,1]),s.rail(-3,6.2,-3,-18,5.4,-26,16765503),s.rail(3,6.2,3,18,5.4,26,16765503),s.rail(-25,4.4,9,-25,8,21.5,16765503),s.rail(25,4.4,-9,25,8,-21.5,16765503),s.rail(-9,1.1,14,9,1.1,14),s.rail(9,1.1,-14,-9,1.1,-14),s.portals({x:-27,y:7.2,z:27},{x:27,y:7.2,z:-27}),s.pads([[-12,-7],[12,7],[12,-7],[-12,7]]),s.crates([0,0],[-25,0],[25,0],[-27,-27],[27,27],[0,29],[0,-29],[-31,12],[31,-12]),s.coins(8);const i=(a,o,l,c)=>s.sim.solids.push({x:a,z:o,hx:l,hz:l,top:c,bottom:0});for(const[a,[o,l]]of[[-8,19],[8,19],[-8,-19],[8,-19],[-31,-10],[31,10]].entries())i(o,l,.9,3.4),e.add(he.arena(a%2?"statue":"column"),{x:o,y:0,z:l,scale:3.2,yaw:Math.atan2(-o,-l)},{ground:.6});for(const[a,o]of[[-31,8],[31,-8],[-20,16],[20,-16],[-31,16],[31,-16]])i(a,o,.5,5),e.add(he.arena("tree"),{x:a,y:0,z:o,scale:3.6,yaw:a},{motion:"sway",ground:.4});for(const[a,o,l]of[[-3.4,6.8,0],[3.4,6.8,0],[-3.4,-6.8,Math.PI],[3.4,-6.8,Math.PI]])e.add(he.arena("banner"),{x:a,y:0,z:o,yaw:l,scale:3},{motion:"sway"});for(let a=0;a<9;a++)for(const o of[-25.4,25.4])Math.abs(-20+a*5-Math.sign(o)*0)!==15&&e.add(he.castle("flag-banner-long"),{x:-20+a*5,y:1.6,z:o*1,yaw:o>0?Math.PI/2:-Math.PI/2,scale:1.15,tint:[8015830,16765503,16734810][a%3]},{});s.fence(he.arena("wall"),5,[5.1,8,5],{},Na+2),s.outside(8175706,-3),s.ring(12,52,(a,o,l,c)=>{e.add(he.arena("column"),{x:a,y:-2,z:o,scale:[13,22+c%3*6,13],tint:14212340},{}),e.add(he.castle("flag-pennant"),{x:a,y:20+c%3*6,z:o,yaw:l,scale:11,tint:[8015830,16734810,16765503][c%3]},{motion:"sway"})}),s.ring(s.low?26:60,66,(a,o,l,c)=>e.add(he.arena("tree"),{x:a*(1+c%4*.12),y:-3,z:o*(1+c%4*.12),yaw:l,scale:8+c%4*2},{motion:"sway"}));const r=[8015830,16765503,16734810,3526911];e.addBunting([[fn(-22,9.5,-22),fn(0,9,0)],[fn(22,9.5,22),fn(0,9,0)],[fn(22,9.5,-22),fn(0,9,0)],[fn(-22,9.5,22),fn(0,9,0)]],r,.9),await e.addMover(he.party("golden-crown"),{x:0,y:9.4,z:0,scale:.9},{spin:.8,bob:.4})}},funfair:{id:"funfair",name:"Night Fair",sky:{top:"#0b0b3a",mid:"#3b2a8f",horizon:"#ff7fb8",ridge:["#5a3a9f","#38277a","#1f1850"],skyline:"candy",stars:700,planets:[{u:.3,v:.5,r:56,color:"#fffbe6",shade:"#ffdf9f"}],seed:57},fog:{color:5914527,near:80,far:300},sun:{color:13483263,intensity:1.7,dir:[.4,.85,.35]},hemi:{sky:11574527,ground:16751307,intensity:1.15},exposure:1.1,env:.55,air:{colors:[16765562,16747204,9103103],count:130,size:.18,velocity:[.2,.7,.2],wander:2,glow:!0},async build(s){const e=s.world,t={glow:.4,ground:.5};s.floor((c,h)=>{La(c,h,"#4a3d94",["#6a56bf","#3a2f7a","#8a5ab8"],33);const u=["#ff4f9a","#fff2fa","#35d0ff","#fff2fa"];for(let f=0;f<16;f++){c.fillStyle=`${u[f%4]}d0`,c.beginPath(),c.moveTo(0,0);for(let p=0;p<=14;p++)c.lineTo(Math.cos(f/16*yn+p*.09)*p,Math.sin(f/16*yn+p*.09)*p);for(let p=14;p>=0;p--)c.lineTo(Math.cos((f+1)/16*yn+p*.09)*p,Math.sin((f+1)/16*yn+p*.09)*p);c.fill()}Ws(c,0,0,14,"#ffd23f",.8);const d=zn(6);for(let f=0;f<70;f++){const p=d()*yn,_=17+d()*18;Da(c,Math.cos(p)*_,Math.sin(p)*_,.5+d()*.6,["#ffd23f","#ff8ac4","#8ae6ff"][f%3])}});const n=Xs("blue"),i=Xs("large");s.block(0,0,12,12,1.7,i,Li,{tint:16762082,glow:.1}),s.block(0,0,7.5,7.5,3.6,n,Li,{bottom:1.7,glow:.15}),s.block(0,0,3.6,3.6,5.6,i,Li,{bottom:3.6,tint:16762082,glow:.1});for(const[c,h,u]of[[0,9.5,"z-"],[0,-9.5,"z+"],[9.5,0,"x-"],[-9.5,0,"x+"]])s.ramp(c,h,4.4,7,u,1.7,he.skate("steps"),[1,.4,1],{tint:16756957,glow:.1});for(const[c,h,u]of[[-25,-18,0],[25,18,0],[-18,25,1],[18,-25,1]])s.block(c,h,u?16:10,u?10:16,3,u?i:n,Li,{glow:.12}),s.ramp(u?c:c-Math.sign(c)*9,u?h-Math.sign(h)*9:h,5.5,8,u?h>0?"z+":"z-":c>0?"x+":"x-",3,he.skate("steps"),[1,.4,1],{tint:13220095,glow:.1});s.rail(-19,4.2,-18,-4,6.8,-2.2,16747204),s.rail(19,4.2,18,4,6.8,2.2,16747204),s.rail(-18,4.2,19,-30,1.2,-2,9103103),s.rail(18,4.2,-19,30,1.2,2,9103103),s.rail(-8,1.1,17,8,1.1,17,16769357),s.rail(8,1.1,-17,-8,1.1,-17,16769357);for(const[c,h]of[[-13,-13],[13,13],[30,-12],[-30,12]])s.tramp(c,0,h,25,2.1);s.portals({x:-30,y:0,z:-30},{x:30,y:0,z:30}),s.pads([[-14,3],[14,-3],[3,14],[-3,-14]]),s.crates([0,0],[-25,-18],[25,18],[-18,25],[18,-25],[30,-30],[-30,30],[-30,0],[30,0]),s.coins(8);const r=(c,h,u,d)=>s.sim.solids.push({x:c,z:h,hx:u,hz:u,top:d,bottom:0}),a=["arcade-machine","claw-machine","dance-machine","vending-machine"];for(const[c,[h,u]]of[[-32,-8],[-32,-4],[32,8],[32,4],[-8,32],[-4,32],[8,-32],[4,-32],[-24,8],[24,-8]].entries())r(h,u,1.1,3),e.add(he.arcade(a[c%4]),{x:h,y:0,z:u,scale:4,yaw:Math.atan2(-h,-u)},t);for(const[c,h,u]of[[-28,-24,3],[28,24,3],[-24,28,3],[24,-28,3]])e.add(he.city("detail-parasol-b"),{x:c,y:u,z:h,scale:8},{glow:.15});for(const[c,[h,u]]of[[-20,-7],[20,7],[-7,21],[7,-21]].entries())r(h,u,.9,1.4),e.add(he.food(c%2?"donut":"donut-sprinkles"),{x:h,y:0,z:u,scale:11},{ground:.14});for(const[c,h]of[.5,2.07,3.64,5.2].entries()){const[u,d]=[Math.cos(h)*52,Math.sin(h)*52];e.add(he.arcade("prize-wheel"),{x:u,y:8,z:d,scale:30,yaw:Math.atan2(-u,-d)},{glow:.55}),await e.addMover(he.party("giant-donut"),{x:u*1.35,y:22+c*3,z:d*1.35,scale:5,yaw:h},{spin:.5,bob:1.5,phase:c})}s.fence(he.party("inflatable-wall"),11.5,[1,1,.97],{glow:.12},Na+1.4,.2,Math.PI/2),s.outside(6967232),s.ring(s.low?14:24,46,(c,h,u,d)=>e.add(he.food(["soda-bottle","soda-can"][d%2]),{x:c,y:-1,z:h,yaw:u,scale:20+d%3*6,tint:[16747204,9103103,16769162,13215999][d%4]},{glow:.2})),s.ring(s.low?20:40,74,(c,h,u,d)=>e.add(he.nature("tree_fat"),{x:c*(1+d%3*.13),y:-2,z:h*(1+d%3*.13),yaw:u,scale:16+d%4*4},{palette:{leaf:[16740277,9071615,3522792][d%3],wood:16773366},motion:"sway"}));const o=fn(0,17,0),l=[];s.ring(8,33,(c,h)=>l.push(fn(c,9,h)));for(const c of l)e.add(he.castle("flag-pennant"),{x:c.x,y:0,z:c.z,scale:[5,11,5],tint:16765503},{glow:.2});e.addFairyLights([...l.map(c=>[c,o]),...l.map((c,h)=>[c,l[(h+1)%8]])],[16765562,16740277,8250367,10354608],.85,24),await e.addMover(he.party("giant-star-ball"),{x:0,y:9.5,z:0,scale:.9},{spin:1.4,bob:.4},{glow:.6})}}};async function qx(s,e,t){const n=ou[s],i=new Rx(e,t),r=new Xx(s,Na,i,t);await n.build(r),await i.build(60);const a=new vn;a.name=`map_${s}`,a.add(i.group,r.extra);const o=[],l=[],c=new Vt,h=40,u=[];for(let d=0;d<h;d++){const[f,p]=[d/h*yn,(d+1)/h*yn],_=(g,m)=>[Math.cos(m)*g,0,Math.sin(m)*g];u.push(..._(2.5,f),..._(1.9,f),..._(2.5,p),..._(2.5,p),..._(1.9,f),..._(1.9,p))}return c.setAttribute("position",new Tt(new Float32Array(u),3)),c.computeVertexNormals(),r.sim.pads.forEach((d,f)=>{const p=new Pt(c,new Yn({color:Ia[f],emissive:Ia[f],emissiveIntensity:.5,side:2,transparent:!0,opacity:.5}));p.position.set(d.x,d.y+.08,d.z),p.userData.isVfx=!0;const _=new Pt(new Ei(5.4,2.7),new Yn({transparent:!0,side:2,roughness:1}));_.position.set(d.x,d.y+4.7,d.z),_.visible=!1,_.userData.isVfx=!0,a.add(p,_),o.push(_),l.push(p)}),{look:n,sim:r.sim,group:a,world:i,signs:o,padDiscs:l,dispose(){i.dispose(),r.extra.traverse(d=>{const f=d;f.isMesh&&(f.geometry.dispose(),f.material.map?.dispose(),f.material.dispose())}),a.removeFromParent()}}}function jx(s,e,t,n,i,r,a){let o=1;for(const l of s){let c=0,h=o;for(const[u,d,f,p]of[[e,i,l.x-l.hx,l.x+l.hx],[t,r,l.bottom,l.top],[n,a,l.z-l.hz,l.z+l.hz]]){const _=d-u;if(Math.abs(_)<1e-6){(u<=f||u>=p)&&(h=-1);continue}const g=(f-u)/_,m=(p-u)/_;c=Math.max(c,Math.min(g,m)),h=Math.min(h,Math.max(g,m))}h>c&&(o=c)}return o}const $x=[0,.16,.32,.48,.62];function Yx(s,e,t,n,i,r,a){const o=t+1.4,l=Math.hypot(r,a-1.4),c=Math.atan2(a-1.4,r);let h={free:-1,back:r,lift:a};for(const d of $x){const f=Math.min(1.45,c+d),p=Math.cos(f)*l,_=Math.sin(f)*l,g=jx(s,e,o,n,e+Math.sin(i)*p,o+_,n+Math.cos(i)*p);if(g>=1)return{back:p,lift:_+1.4};g>h.free+.05&&(h={free:g,back:p,lift:_})}const u=Math.max(.3,h.free*.92);return{back:h.back*u,lift:h.lift*u+1.4}}function lu(s,e,t){const n=Math.max(1,Math.round(s/(e+t))),i=s/n;return{play:Math.max(20,i-t),len:i,count:n}}function Zx(s,e,t,n,i=Date.now()){const r=lu(s,t,n),a=Math.max(0,s-(e-i)/1e3),o=Math.min(r.count-1,Math.floor(a/r.len));return{slot:o,left:r.play-(a-o*r.len),last:o===r.count-1}}const Zi=new URLSearchParams(window.location.search),cu=Zi.get("skipTutorial")==="1",hu=Zi.get("botDrive")==="1",uu=Zi.get("tier")==="mid"?"medium":Zi.get("tier"),yl=uu??P0(),Ki=yl==="low",Ml=as.clamp(Number(Zi.get("bots")??(Ki?7:9)),1,13),Ar=["crown","potato","freeze","slime","coins"],bl=["rooftop","treetops","castle","funfair"],Rr=75,du=8,fu={crown:2.2,potato:1.8,freeze:3.1,slime:2.3,coins:1.7},Sl={easy:110,normal:100,hard:92,extreme:84},pu=["Mochi","Pixel","Turbo","Waffle","Comet","Berry","Disco","Mango","Fizzy","Astro","Kiwi","Zesty","Gummy"],Tl=[["Which planet has the biggest rings?","Saturn","Mars","Venus","Mercury"],["What is 9 × 6?","54","48","56","63"],["Which animal runs the fastest?","Cheetah","Lion","Horse","Wolf"],["What is water made of?","H2O","CO2","O2","NaCl"],["How many continents are there?","7","5","6","8"],["What is 72 ÷ 8?","9","7","8","12"],["What keeps planets in orbit?","Gravity","Friction","Magnets","Wind"]],ti=document.getElementById("stage"),Qi=new N0(ti,"Tag","#ff4f9a");Qi.setLoadProgress(10,"Tying shoelaces");const at=new Ix,mu=new A0(ti),At=yx({container:ti,skyColor:9423103,fogColor:14283263,fogNear:90,fogFar:320,fov:52,shadows:!Ki,shadowExtent:34}),{scene:gu,camera:Jt,sunLight:Ji,particles:Ot,assets:Kb}=At;Jt.near=.4,Jt.far=700,Jt.updateProjectionMatrix(),Ji.shadow.bias=-6e-4,Ji.shadow.normalBias=.05,At.setGrade(1.14,.14),Ki?At.setQualityTier("low",.85):yl==="medium"?At.setQualityTier("medium",Math.min(1,window.devicePixelRatio||1)):yl==="high"&&At.setQualityTier("high",Math.min(1.5,window.devicePixelRatio||1));const Kx=new Mh((s,e)=>{uu||At.setQualityTier(s,e)},Ki?"low":"high"),Fa=document.createElement("div");Fa.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:12;overflow:hidden",ti.append(Fa);let Cr,bt=null,ka=null,Ge=null,ni=null;const Ba=[],Oa=[];let za=null;const Xt=new Map,es=new vn;gu.add(es);let qt="player",wl="You",Ga=gi[Math.floor(Math.random()*gi.length)].id,qs="normal",Mn=0,jt="loading",An=Rr,ts=0,Va="",El=!1,Ha=!1,Al=0,Pr=0,js={value:0,seconds:0},_u=0,xu=0,Rl=null,_i=0;const $t={jump:!1,jumpHeld:!1,dash:!1,use:!1},mn=()=>Ge?.get(qt);let Wa=90,ii=null,vu=Math.floor(Math.random()*1e3);const yu={mode:Ar.find(s=>s===Zi.get("mode"))??null,map:bl.find(s=>s===Zi.get("map"))??null};function Cl(s){const e=ii?.seed??vu;return{mode:ii?.variant??yu.mode??Ar[(e+s)%Ar.length],map:yu.map??bl[(e+s*3)%bl.length]}}function Di(){return en.isStandalone||!ii||ii.endsAt===0?null:Zx(Wa,ii.endsAt,Rr,du)}const Qx=()=>Di()?lu(Wa,Rr,du).play:Rr;let Mu=-1;function bu(){const s=Di();if(!(!s||!El)){if(s.left<=0){jt="over";return}if(s.slot===Mn&&Pr===0&&jt!=="loading"&&jt!=="over"&&Cl(Mn).mode===Ge?.mode&&Cl(Mn).map===bt?.look.id){An=s.left,ts=3.4,Va="",jt="count",Su();return}Dl(s.slot)}}const ot=new Wx(ti,{style:Ga,onStyle:s=>{Ga=s;const e=Xt.get(qt);e&&(e.style=s,e.rig.setStyle(s))},onPause:s=>Pl.set("menu",s),onAudio:(s,e)=>{at.setMuted(s),at.setVolume(e)},onAct:(s,e)=>{at.start(),s==="jump"?(e&&($t.jump=!0),$t.jumpHeld=e):e&&(s==="dash"?$t.dash=!0:$t.use=!0)},onAnswer:s=>qa(s),onTick:()=>{at.start(),at.playUiTick()}}),Pl=new x_(s=>{Ha=s,ge&&(s?ge.frozenLeft=ge.endsAt-performance.now():ge.frozenLeft!==null&&(ge.endsAt=performance.now()+ge.frozenLeft,ge.frozenLeft=null))});y_(ti,mu);const en=__({gameId:"tag",gameVersion:"2.3.0",handlers:{onInit:s=>{s.difficulty in Sl&&(qs=s.difficulty),s.playerId&&(qt=s.playerId),s.playerName&&(wl=s.playerName),at.setMuted(!!s.muted),typeof s.volume=="number"&&at.setVolume(s.volume),Wa=s.roundLengthSec,(s.variant||s.seed!==void 0)&&(ii??(ii={endsAt:0,seed:s.seed??0,variant:Ar.find(e=>e===s.variant)??null}))},onRoundStart:s=>{s.difficulty in Sl&&(qs=s.difficulty),s.roundLengthSec&&(Wa=s.roundLengthSec);const e=s.round===Mu&&ii!==null;Mu=s.round,ii={endsAt:s.roundEndsAt,seed:s.seed??0,variant:Ar.find(t=>t===s.variant)??null},!e&&(js={value:0,seconds:0},bu())},onPause:()=>Pl.set("teacher",!0),onResume:()=>Pl.set("teacher",!1),onInlineQuestion:s=>{ge||jt!=="play"?en.returnInlineQuestion(s):Ru(s.token,s.prompt,s.choices,s.timeLimitSec||15,null)},onQuestionResult:s=>{const e=ge?.choices.indexOf(s.correctAnswer??"")??-1;Ir(s.correct?"correct":"wrong",e),ge=null},onPenaltyStart:()=>{performance.now()-(Rl?.atMs??0)>600&&Ir("wrong",-1)},onPenaltyEnd:()=>{const s=mn();s&&(s.slow=0)},onAudioSettings:(s,e)=>{at.setMuted(s),at.setVolume(e)}}});function Su(){en.isStandalone||!Ge||en.client.presence.join(`tag:${Mn}:${Ge.mode}`,8)}const Tu=["crown","bomb","frozen","frost","slime"],Jx=s=>Tu.reduce((e,t,n)=>e|(s[t]?1<<n:0),0)|(s.dash>0?32:0)|(s.rail?64:0)|(s.grounded?128:0)|(s.active?Vs.indexOf(s.active)+1:0)<<8;en.onPeers(s=>{if(!Ge||!bt)return;const e=new Set;for(const[t,n]of s.entries()){if(!n||n.id===qt)continue;e.add(n.id);const i=n.state??{},r=(l,c)=>typeof i[l]=="number"?i[l]:c;let a=Xt.get(n.id);if(!a){const l=typeof i.st=="string"?i.st:gi[t%gi.length].id;a=Il(_l(n.id,n.name||"Classmate",{x:r("x",0),y:r("y",0),z:r("z",12)},{remote:!0}),l),wu()}a.remoteAt={x:r("x",a.r.x),y:r("y",a.r.y),z:r("z",a.r.z),yaw:r("w",a.r.yaw)},a.r.coins=r("c",a.r.coins);const o=r("f",0);a.r.dash=o&32?.3:0,a.r.grounded=!!(o&128),a.r.active=Vs[(o>>8)-1]??null,a.r.activeLeft=1,!(performance.now()<a.holdUntil)&&(Tu.forEach((l,c)=>a.r[l]=!!(o&1<<c)),a.r.fuse=r("u",0))}for(const[t,n]of Xt)n.r.remote&&!e.has(t)&&Ll(t);wu()}),en.onEvent((s,e,t)=>{const n=mn();if(!Ge||!n||!t||e!=="tagHit"||t.targetId!==qt)return;const i=String(t.kind),r=Xt.get(s);Ge.takeHit(i,r?.r,n,Number(t.fuse??6))&&(xu++,r&&(r.holdUntil=performance.now()+700),Iu(i,r?.r.name??String(t.fromName??"Someone")))});function ev(s){const e=Xt.get(s.to);!e||en.isStandalone||(_u++,e.holdUntil=performance.now()+900,en.client.presence.event("tagHit",{kind:s.kind,targetId:s.to,fromName:wl,fuse:Number(s.fuse.toFixed(1))}))}function Il(s,e){const t=new Vx(Cr,e);es.add(t.root);const n=ot.layer.plate(s.name,s.remote);Fa.append(n);const i={r:s,rig:t,plate:n,style:e,holdUntil:0};return Xt.set(s.id,i),Ge.runners.push(s),i}function Ll(s){const e=Xt.get(s);if(!e)return;e.rig.root.removeFromParent(),e.plate.remove(),Xt.delete(s);const t=Ge.runners.indexOf(e.r);t>=0&&Ge.runners.splice(t,1)}function wu(){const s=[...Xt.values()].filter(t=>t.r.remote).length,e=[...Xt.values()].filter(t=>t.r.bot);for(let t=e.length;t>Math.max(0,Ml-s);t--)Ll(e[t-1].r.id)}async function Dl(s){const e=++Al;Mn=s,jt="loading";const t=Cl(Mn);if(bt?.look.id!==t.map){const o=await qx(t.map,At,Ki);if(e!==Al)return o.dispose();bt?.dispose(),ka?.dispose(),bt=o,es.add(bt.group);const l=bt.look;Tx(At,l.sky,l.env),gu.fog=new Kr(l.fog.color,l.fog.near,l.fog.far),Ji.color.setHex(l.sun.color),Ji.intensity=l.sun.intensity,At.hemiLight.color.setHex(l.hemi.sky),At.hemiLight.groundColor.setHex(l.hemi.ground),At.hemiLight.intensity=l.hemi.intensity,At.renderer.toneMappingExposure=l.exposure,ka=new Px(l.air,Ki),es.add(ka.points)}for(const o of[...Xt.keys()])Ll(o);Pu(),Ge=new vl(bt.sim,t.mode,qs,(ii?.seed??vu)*31+Mn);const n=Ml+1,i=o=>{const l=o/n*Math.PI*2+.6,[c,h]=[Math.cos(l)*19,Math.sin(l)*19];return{x:c,y:Gn(bt.sim,c,30,h),z:h}};let r=7;for(const o of qt)r=r*31+o.charCodeAt(0)>>>0;Il(_l(qt,wl,i(r%n)),Ga);for(let o=0,l=0;o<Ml;o++)o===r%n&&(l=1),Il(_l(`bot${o}`,pu[(o+Mn)%pu.length],i(o+l),{bot:!0,skill:.45+(o*37+Mn*13)%50/100}),gi[(o*3+Mn)%gi.length].id);if(tv(),Su(),_i=0,$s=9,Pr=0,ot.setMode(t.mode),ot.setStatus(null),await At.warmUp(),e!==Al)return;An=Di()?.left??Rr,kl();const a=cu||An<Qx()-6;ts=a?0:3.4,Va="",jt=a?"play":"count",ot.layer.stamp(Pa[t.mode].name,`${Pa[t.mode].how} · ${ou[t.map].name}`,Pa[t.mode].color,a?1200:1700)}function tv(){ni?.removeFromParent(),ni?.dispose(),Xa&&(ni=new cr(Xa.geo,Xa.mat,260),ni.frustumCulled=!1,ni.userData.gltfModel="coin",es.add(ni));for(const s of[...Ba,...Oa])s.removeFromParent();Ba.length=Oa.length=0;for(const s of Ge.crates){if(!za)break;const e=new Pt(za.geo,za.mat);e.position.set(s.x,s.y+1.4,s.z),e.scale.setScalar(1.05),e.userData.gltfModel="star",es.add(e),Ba.push(e)}for(let s=0;s<5&&Cr.crown;s++){const e=new Pt(Cr.crown.geo,Cr.crown.mat);e.scale.setScalar(.62),e.visible=!1,e.userData.gltfModel="crown",es.add(e),Oa.push(e)}}let Xa=null;const Eu=()=>[...Ge.runners].sort((s,e)=>e.coins-s.coins);function nv(){jt="over";const s=mn();js={value:js.value+s.coins/fu[Ge.mode],seconds:js.seconds+Pr},ge&&!ge.done&&en.returnInlineQuestion({channel:"playedu-game-sdk",protocolVersion:2,type:"inlineQuestion",token:ge.token,prompt:ge.prompt,choices:ge.choices,timeLimitSec:ge.total}),Pu(),ot.setArrows([]);const e=Eu(),t=e.indexOf(s)+1;ot.layer.stamp(t===1?"You win!":`${nu(t)} place`,"",t<=3?"#ffe14d":"#fff",0,ot.layer.podium(e.slice(0,3).map(i=>({name:i.name,score:`${i.coins} coins`,me:i===s})))),at.playChaosEvent();for(let i=0;i<4;i++)Ot.emit("confetti",s.x+(i-1.5)*2,s.y+3,s.z,[16732058,16765503,3526911,7071349],14,9,.9);if(t<=3&&Xt.get(qt)?.rig.root.position.setY(s.y),Di()?.last)return;const n=Mn+1;window.setTimeout(()=>{jt==="over"&&Dl(n)},5200)}let ge=null,$s=9,Au=Math.floor(Math.random()*Tl.length);function Ru(s,e,t,n,i){if(!Ge||!bt)return;const r=as.clamp(n,9,18),a=performance.now(),o=!!mn()?.frozen;ge={token:s,prompt:e,choices:t,startedAt:a,endsAt:a+r*1e3,frozenLeft:null,total:r,onIce:o,done:!1,demoRight:i},Ge.padsOpen=!o,Qi.hideTutorial(),at.playQuestionChime(),ot.showQuestion(e,t.map(l=>({label:l})),o),o||Ys(t,-1)}function Cu(){if(ge||jt!=="play")return;if(!en.isStandalone){en.requestInlineQuestion({maxChoices:4,context:`tag:${Ge.mode}`});return}const[s,...e]=Tl[Au++%Tl.length],t=e.map(n=>({a:n,k:Math.random()})).sort((n,i)=>n.k-i.k).map(n=>n.a);Ru(`demo${Au}`,s,t,15,t.indexOf(e[0]))}function qa(s){if(!ge||ge.done||s>=ge.choices.length)return;const e=ge;e.done=!0,Ge&&(Ge.padsOpen=!1),ot.hideQuestion();const t=Math.round(performance.now()-e.startedAt);if(!en.isStandalone){en.submitInlineAnswer(e.token,s,t),window.setTimeout(()=>{ge===e&&(ge=null)},4e3);return}Ir(s===e.demoRight?"correct":"wrong",e.demoRight??-1),ge=null}function Ir(s,e){const t=mn();!t||!Ge||!bt||(Rl={outcome:s,atMs:performance.now()},Ge.padsOpen=!1,ge&&e>=0&&!ge.onIce?(Ys(ge.choices,e),window.setTimeout(()=>!ge&&Ys(null,-1),1900)):Ys(null,-1),$s=12,s==="correct"?(t.coins+=25,t.boost=3,t.slow=0,t.charges=2,t.grace=Math.max(t.grace,1.5),t.frozen&&(t.frozen=!1),t.item||Ge.give(t,Vs[Math.floor(Math.random()*Vs.length)]),at.playGadget(),Ot.emit("confetti",t.x,t.y+1.8,t.z,[10741301,3526911,16765503,16732058],26,9,.75),Ot.emit("impact",t.x,t.y+.5,t.z,[6160271],8,9,.9),ot.layer.toast("Correct! +25","#21c17a")):(t.slow={easy:2.2,normal:2.8,hard:3.4,extreme:4}[qs],t.boost=0,t.stun=Math.max(t.stun,.35),at.playHonkClown(),At.shake(.5),Ot.emit("dust",t.x,t.y+.6,t.z,[12041440,16777215],14,6,.6),ot.layer.toast(s==="timeout"?"Out of time!":"Oops! Wobbly legs","#ff5f6d")))}function Pu(){ot.hideQuestion(),Ge&&(Ge.padsOpen=!1),bt&&Ys(null,-1),ge=null}function Ys(s,e){bt&&bt.signs.forEach((t,n)=>{const i=t.material,r=s?.[n];t.visible=r!==void 0;const a=bt.padDiscs[n].material;if(a.opacity=r===void 0?.4:1,a.emissiveIntensity=r===void 0?.35:1.6,r===void 0)return;const o=document.createElement("canvas");o.width=640,o.height=320;const l=o.getContext("2d"),c=e<0?Ia[n]:e===n?"#21c17a":"#8a8fb5";l.fillStyle="#1b1f4a",l.beginPath(),l.roundRect(0,0,640,320,74),l.fill(),l.fillStyle=c,l.beginPath(),l.roundRect(16,16,608,288,60),l.fill(),l.fillStyle="#fff",l.beginPath(),l.roundRect(270,26,100,84,26),l.fill(),l.fillStyle="#1b1f4a",l.font="700 72px Fredoka, 'Trebuchet MS', sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText("ABCD"[n],320,72),l.fillStyle=n===3&&e<0?"#1b1f4a":"#fff",g_(l,r,{x:40,y:118,w:560,h:172},{family:"Fredoka, 'Trebuchet MS', sans-serif",weight:700,max:88,min:30}),i.map?.dispose(),i.map=new ur(o),i.map.colorSpace=Lt,i.emissiveMap=i.map,i.emissive.setHex(16777215),i.emissiveIntensity=.75,i.needsUpdate=!0})}function Iu(s,e){const t={crown:[`${e} took your crown!`,"#ff5f6d"],bomb:[`${e} gave you the bomb!`,"#ff5f6d"],freeze:[`${e} froze you!`,"#2f9bff"],rescue:[`${e} freed you!`,"#21c17a"],slime:[`${e} slimed you!`,"#4fb52f"],knock:[`${e} bumped you!`,"#ff9a2e"]};ot.layer.toast(...t[s]),At.shake(.55),s==="freeze"?(at.playFreeze(),$s=Math.min($s,.4)):s==="rescue"?at.playShatter():s==="bomb"?at.playBombPass():at.playTailYoink()}function iv(s){const e="who"in s?s.who===qt:!1,t="who"in s?Ge.get(s.who):void 0;switch(s.t){case"hit":{const[n,i]=[Ge.get(s.by),Ge.get(s.to)];if(!n||!i)return;if(Ot.emit("impact",i.x,i.y+1.1,i.z,[16777215,su(Ge.mode,n)??16765503],9,8,.8),Ot.emit("confetti",i.x,i.y+1.4,i.z,[16732058,16765503,3526911],7,7,.45),s.toRemote&&s.by===qt&&ev(s),s.by===qt){At.shake(.35);const r={crown:"Got the crown!",bomb:"Bomb gone!",freeze:`Froze ${i.name}!`,rescue:`Freed ${i.name}!`,slime:`Slimed ${i.name}!`,knock:`Bumped ${i.name}!`};ot.layer.toast(r[s.kind],"#21c17a",1100),s.kind==="freeze"?at.playFreeze():s.kind==="rescue"?at.playShatter():at.playTailYoink()}else s.to===qt&&Iu(s.kind,n.name);return}case"boom":Ot.emit("impact",s.x,s.y+1,s.z,[16765503,16736058],16,14,1.8),Ot.emit("boost",s.x,s.y+1,s.z,[16742959,16765503],18,12,1.4),at.playFizzPop(),e&&(At.shake(1),ot.layer.toast("Kaboom!","#ff5f3a"));return;case"coin":e&&(at.playCoin(),Ot.emit("spark",s.x,s.y,s.z,[16761631,16773280],3,4,.35));return;case"crate":e&&(at.playGadget(),ot.layer.toast(wr[s.item].name,"#8a4bff",1e3)),t&&Ot.emit("confetti",t.x,t.y+1.5,t.z,[16765503,16777215],8,6,.5);return;case"use":t&&(s.item==="shock"?Ot.emit("impact",t.x,t.y+.4,t.z,[16765503,16732058],18,16,1.6):Ot.emit("spark",t.x,t.y+1,t.z,[16777215,11832575],10,7,.6)),e&&(at.playWarp(),s.item==="shock"&&At.shake(.9));return;case"land":t&&Math.random()<.6&&Ot.emit("dust",t.x,t.y+.1,t.z,[16777215],3,2.5,.3);return;case"newRound":ot.layer.toast(s.last===qt?"Last one clean! +40":"Fresh start!","#4fb52f");return;case"pad":qa(s.lane);return;case"tramp":t&&Ot.emit("spark",t.x,t.y+.3,t.z,[16732058,16765503],7,7,.5),e&&at.playTrampoline();return;case"portal":t&&Ot.emit("spark",t.x,t.y+1,t.z,[11832575,16777215],12,7,.6),e&&(at.playWarp(),kl());return;default:if(!e)return;(s.t==="jump"||s.t==="double")&&at.playJump(),s.t==="dash"&&at.playDash(),s.t==="grind"&&(at.playGrind(),ot.layer.toast("Grind!","#ff9a2e",700))}}window.addEventListener("keydown",s=>{at.start(),!s.repeat&&(s.code==="Space"?($t.jump=$t.jumpHeld=!0,s.preventDefault()):s.code==="ShiftLeft"||s.code==="ShiftRight"||s.code==="KeyF"?$t.dash=!0:s.code==="KeyE"||s.code==="KeyQ"?$t.use=!0:/^Digit[1-4]$/.test(s.code)&&ge?.onIce&&qa(Number(s.code.slice(5))-1))}),window.addEventListener("keyup",s=>{s.code==="Space"&&($t.jumpHeld=!1)}),ti.addEventListener("pointerdown",()=>at.start(),{capture:!0}),window.addEventListener("pointerup",()=>at.start(),{capture:!0}),M_(ti,s=>_i-=s*.006,()=>{$t.jump=$t.jumpHeld=!0,window.setTimeout(()=>$t.jumpHeld=!1,160)});function sv(){const s=mu.state,e=s.axisX!==0||s.axisY!==0,t=e?s.axisX:(s.right?1:0)-(s.left?1:0),n=e?s.axisY:(s.down?1:0)-(s.up?1:0),i={x:t*Math.cos(_i)+n*Math.sin(_i),z:-t*Math.sin(_i)+n*Math.cos(_i),jump:$t.jump,jumpHeld:$t.jumpHeld,dash:$t.dash,use:$t.use};return $t.jump=$t.dash=$t.use=!1,i}const Nl=new P,Ul=new P;let Fl=null;function Lu(){if(Fl)return Fl;const s=mn(),t=(ge&&!ge.done&&!ge.onIce?1.38:s.active==="giant"?1.25:1)*(Jt.aspect<1?1.1:1),{back:n,lift:i}=Yx(bt.sim.solids,s.x,s.y,s.z,_i,11.6*t,8.8*t-s.y*.15);return[new P(s.x+Math.sin(_i)*n,s.y+i,s.z+Math.cos(_i)*n),new P(s.x+s.vx*.12,s.y*.9+1.2,s.z+s.vz*.12)]}function kl(){if(!mn())return;const[s,e]=Lu();Nl.copy(s),Ul.copy(e)}const rv=new Ue,av=new on,ov=new P(1.55,1.55,1.55),lv=new Ue().makeScale(0,0,0),Yt=new P;let Du=0,Nu=0,ja=0,Uu=0;function cv(s){if(!Ge||!bt||Ha||jt==="loading")return;if(jt==="count"){ts-=s,An=Di()?.left??An;const i=ts>1.7?"":ts>1.1?"3":ts>.55?"2":ts>0?"1":"Go!";i!==Va&&(Va=i,i&&(ot.layer.countdown(i),at.playUiTick()),i==="Go!"&&(jt="play",window.setTimeout(()=>ot.layer.countdown(null),550)));return}if(jt!=="play"){Ot.update(s);return}if(Pr+=s,An=Di()?.left??An-s,An<=0){nv();return}const e=mn(),t=hu?Ge.think(e,s):null;Ge.events.length=0,Ge.step(s,qt,t??sv());for(const i of Ge.events)iv(i);for(const i of Xt.values()){if(!i.remoteAt)continue;const r=Math.min(1,s*9),[a,o]=[i.r.x,i.r.z];i.r.x+=(i.remoteAt.x-i.r.x)*r,i.r.y+=(i.remoteAt.y-i.r.y)*r,i.r.z+=(i.remoteAt.z-i.r.z)*r,i.r.vx+=((i.r.x-a)/s-i.r.vx)*.25,i.r.vz+=((i.r.z-o)/s-i.r.vz)*.25,i.r.yaw+=Math.atan2(Math.sin(i.remoteAt.yaw-i.r.yaw),Math.cos(i.remoteAt.yaw-i.r.yaw))*r;for(const l of["grace","stun"])i.r[l]=Math.max(0,i.r[l]-s);i.r.bomb&&(i.r.fuse=Math.max(0,i.r.fuse-s))}if(ge&&!ge.done&&performance.now()>=ge.endsAt){const i=ge;i.done=!0,ot.hideQuestion(),en.submitTimeout(i.token,Math.round(performance.now()-i.startedAt)),Ir("timeout",i.demoRight??-1),ge=null}if(!ge&&($s-=s)<=0&&An>9&&($s=3,Cu()),ge&&!ge.done&&!ge.onIce&&e.frozen&&(ge.onIce=!0,Ge.padsOpen=!1,ot.showQuestion(ge.prompt,ge.choices.map(i=>({label:i})),!0),Ys(null,-1)),(Uu+=s)>.05){Uu=0;for(const{r:i}of Xt.values()){const r=i.combo>=3||i.active==="zoom"||i.boost>0;i.rail?Ot.emit("spark",i.x,i.y+.1,i.z,[16765503,16777215],2,5,.35):i.active==="jetpack"&&!i.grounded?Ot.emit("boost",i.x,i.y+.4,i.z,[16747054,16765503],2,2,.5):r&&Math.hypot(i.vx,i.vz)>5&&Ot.emit("boost",i.x,i.y+.5,i.z,i.combo>=3?[16736058,16765503]:[16747232,9103103],1,1.5,.42)}}Ot.update(s);const n=performance.now();!en.isStandalone&&n-Du>60&&(Du=n,en.client.presence.update({x:Number(e.x.toFixed(1)),y:Number(e.y.toFixed(1)),z:Number(e.z.toFixed(1)),w:Number(e.yaw.toFixed(1)),c:e.coins,f:Jx(e),u:Math.ceil(e.fuse),st:Ga})),n-Nu>1e4&&(Nu=n,en.client.reportPerformance({value:Math.round(hv()),difficulty:qs}))}function hv(){const s=mn();if(!s||!Ge)return 0;const e=js.value+s.coins/fu[Ge.mode];return as.clamp(Sl[qs]*e/Math.max(15,js.seconds+Pr),0,220)}function uv(s){const e=Math.min(.05,s/1e3),t=mn();if(Ge&&bt&&t){ja++;for(const l of Xt.values())l.rig.update(Ha?0:e,l.r,Ge.mode,Gn(bt.sim,l.r.x,l.r.y,l.r.z),qt);if(bt.world.update(e),ni){const l=Math.min(260,Ge.coins.length);for(let c=0;c<l;c++){const h=Ge.coins[c];ni.setMatrixAt(c,h.back>0||h.spilled&&h.life<1.6&&Math.floor(h.life*9)%2?lv:rv.compose(Yt.set(h.x,h.y-.4,h.z),av,ov))}ni.count=l,ni.instanceMatrix.needsUpdate=!0}Ba.forEach((l,c)=>{const h=Ge.crates[c];l.visible=h.back<=0,l.rotation.y+=e*2,l.position.y=h.y+1.5+Math.sin(ja*.05+c)*.2}),Oa.forEach((l,c)=>{const h=Ge.loose[c];l.visible=!!h,h&&l.position.set(h.x,h.y+1.5+Math.sin(ja*.07)*.2,h.z),l.rotation.y+=e*1.8}),bt.signs.forEach(l=>l.visible&&l.lookAt(Jt.position.x,l.position.y+2.5,Jt.position.z));const[n,i]=Lu(),r=1-Math.exp(-e*7);Nl.lerp(n,r),Ul.lerp(i,1-Math.exp(-e*11)),Jt.position.copy(Nl),Jt.lookAt(Ul);const a=vx(52,Jt.aspect);Jt.fov!==a&&(Jt.fov=a,Jt.updateProjectionMatrix()),Mx(Jt,At),ka?.follow(Jt.position,At.renderer.domElement.height);const o=bt.look.sun.dir;Ji.target.position.set(t.x,0,t.z),Ji.position.set(t.x+o[0]*60,o[1]*60,t.z+o[2]*60),Ji.target.updateMatrixWorld(),(!Ki||ja%3===0)&&dv(t)}At.renderFrame()}function dv(s){const e=ti.clientWidth,t=ti.clientHeight,n=[];let i=0;const r=Ge.mode;Jt.updateMatrixWorld();for(const l of Xt.values()){const c=l.r;Yt.set(c.x,c.y+(c.active==="giant"?4.6:2.7)+(c.crown||c.bomb?1.3:0),c.z).project(Jt);const h=Math.abs(Yt.x)<.96&&Math.abs(Yt.y)<.94&&Yt.z<1,u=c.id!==qt&&h&&c.active!=="ghost"&&jt==="play";if(l.plate.style.display=u?"block":"none",u&&(l.plate.style.left=`${((Yt.x*.5+.5)*e).toFixed(0)}px`,l.plate.style.top=`${((.5-Yt.y*.5)*t).toFixed(0)}px`,l.plate.style.transform="translate(-50%,-100%)"),c.id===qt)continue;const d=r==="crown"&&s.crown&&!c.crown||r==="potato"&&c.bomb&&!s.bomb||r==="freeze"&&c.frost&&!s.frost&&!s.frozen||r==="slime"&&c.slime&&!s.slime,f=r==="crown"&&!s.crown&&c.crown||r==="freeze"&&!s.frost&&c.frozen||r==="slime"&&s.slime&&!c.slime||r==="freeze"&&s.frost&&!c.frost&&!c.frozen,p=Math.hypot(c.x-s.x,c.z-s.z);if(d&&!(r==="crown"&&p>8)&&(i=Math.max(i,1-p/9)),!h&&n.length<4&&(f||d&&r!=="crown")&&jt==="play"){let[_,g]=[Yt.x,Yt.y];Yt.z>1&&([_,g]=[-_,-g]);const m=Math.max(Math.abs(_),Math.abs(g))||1;n.push({x:(_/m*.44+.5)*e,y:(.5-g/m*.36)*t,angle:Math.atan2(_*e,g*t),color:f?"#ffd23f":"#ff3b4e"})}}ge&&!ge.done&&!ge.onIce&&(n.length=0,bt.sim.pads.forEach((l,c)=>{if(c>=ge.choices.length||(Yt.set(l.x,l.y+2,l.z).project(Jt),Math.abs(Yt.x)<.94&&Math.abs(Yt.y)<.9&&Yt.z<1))return;const[h,u]=Yt.z>1?[-Yt.x,-Yt.y]:[Yt.x,Yt.y],d=Math.max(Math.abs(h),Math.abs(u))||1;n.push({x:(h/d*.44+.5)*e,y:(.54-u/d*.32)*t,angle:Math.atan2(h*e,u*t),color:Ia[c]})})),s.bomb&&(i=Math.max(i,1-s.fuse/8)),ot.setArrows(n),s.frozen?ot.setStatus("Frozen! Answer to break out","#9fe8ff"):r==="crown"?ot.setStatus(s.crown?"You have a crown. Run!":null,"#ffc31f"):r==="potato"?ot.setStatus(s.bomb?`Tag someone! ${Math.ceil(s.fuse)}`:null,"#ff5f6d","#fff"):r==="freeze"?ot.setStatus(s.frost?"You freeze people":null,"#4fc3ff"):r==="slime"?ot.setStatus(s.slime?"You are slimed. Tag them!":null,"#5dd66a"):ot.setStatus(null);const a=Eu(),o=a.slice(0,4);if(o.includes(s)||(o[3]=s),ot.update({mode:r,coins:s.coins,rank:a.indexOf(s)+1,left:An,charges:s.charges,item:s.item,active:s.active,activeFrac:s.active?s.activeLeft/Math.max(.1,gl[s.active]):0,combo:s.comboLeft>fv?s.combo:0,danger:jt==="play"&&!s.frozen?Math.max(0,i):0,dangerColor:r==="freeze"?"rgba(47,155,255,.75)":r==="slime"?"rgba(79,209,58,.7)":"rgba(255,59,78,.7)",board:o.map(l=>({id:l.id,name:l.name,coins:l.coins})),meId:qt,question:ge&&!ge.done?{left:(ge.frozenLeft??ge.endsAt-performance.now())/1e3,total:ge.total}:null}),ge&&!ge.done&&!ge.onIce){let l=-1,c=9;bt.sim.pads.forEach((h,u)=>{const d=Math.hypot(h.x-s.x,h.z-s.z);d<c&&u<ge.choices.length&&([l,c]=[u,d])}),ot.lit(l)}}const fv=4;window.__playedu={bootComplete:()=>El,sceneStats:()=>At.getSceneStats(),get lastEffect(){return Rl},state:()=>{const s=mn();return{gameState:jt==="play"?"PLAYING":jt==="over"?"ROUND_END":"COUNTDOWN",mode:Ge?.mode,map:bt?.look.id,slot:Mn,left:Number(An.toFixed(1)),paused:Ha,playerX:s?.x??0,playerY:s?.y??0,playerZ:s?.z??0,coins:s?.coins??0,crown:!!s?.crown,bomb:!!s?.bomb,frozen:!!s?.frozen,slime:!!s?.slime,grinding:!!s?.rail,item:s?.item??null,active:s?.active??null,open:bt?{x:bt.sim.pads[0].x,y:bt.sim.pads[0].y,z:bt.sim.pads[0].z}:null,penaltyActive:(s?.slow??0)>0,boostActive:(s?.boost??0)>0,boosted:(s?.boost??0)>0,livePeerCount:[...Xt.values()].filter(e=>e.r.remote).length,bots:[...Xt.values()].filter(e=>e.r.bot).length,peers:[...Xt.values()].filter(e=>e.r.remote).map(e=>({id:e.r.id,x:e.r.x,y:e.r.y,z:e.r.z,crown:e.r.crown,frozen:e.r.frozen})),hitsLanded:_u,hitsTaken:xu,myPlayerId:qt}},question:()=>ge&&!ge.done?{prompt:ge.prompt,choices:ge.choices}:null,answerForTest:s=>qa(s),expireQuestionForTest:()=>{ge&&(ge.endsAt=performance.now())},triggerQuestionNow:s=>{s?Ir(s,-1):Cu()},setForTest:s=>{const e=mn();e&&Object.assign(e,s)},giveForTest:s=>{const e=mn();e&&(e.item=s)},teleportPlayerForTest:(s,e,t)=>{const n=mn();n&&Object.assign(n,{x:s,y:e,z:t,vx:0,vy:0,vz:0,rail:null}),kl()},endMatchForTest:()=>{An=.05},openMenu:()=>ot.openMenu(),viewForTest:(s,e,t,n,i,r)=>{Fl=[new P(s,e,t),new P(n,i,r)],ot.layer.root.style.display="none",Fa.style.display="none"}};async function pv(){if(Qi.setLoadProgress(24,"Waking up the skaters"),[Cr,Xa,za]=await Promise.all([kx(At),zs(At,"../../assets/platformer/coin.glb",{motion:"spin",glow:.35}),zs(At,he.party("collectible-star"),{glow:.12})]),Qi.setLoadProgress(60,"Building the map"),await Dl(Di()?.slot??0),Qi.setLoadProgress(100,"Go!"),El=!0,ii){const s=Di();s&&s.slot!==Mn&&bu()}!cu&&!hu&&(Qi.showTutorial("WASD to run · Space to jump, twice for a double jump · Shift to dash · E for power-ups","Left thumb runs · Tap on the right to jump"),window.setTimeout(()=>Qi.hideTutorial(),6500)),new L0(1/60,cv,(s,e)=>uv(e),Kx).start()}pv()})();
