var ay=Object.defineProperty;var oy=(ms,Ei,or)=>Ei in ms?ay(ms,Ei,{enumerable:!0,configurable:!0,writable:!0,value:or}):ms[Ei]=or;var Re=(ms,Ei,or)=>oy(ms,typeof Ei!="symbol"?Ei+"":Ei,or);(function(){"use strict";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jl="attached",Mh="detached",Et="srgb",cn="srgb-linear",Xr="linear",vt="srgb",ec="300 es";class qi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tc=1234567;const lr=Math.PI/180,gs=180/Math.PI;function kn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function ao(i,e){return(i%e+e)%e}function bh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sh(i,e,t){return i!==e?(t-i)/(e-i):0}function cr(i,e,t){return(1-t)*i+t*e}function Th(i,e,t,n){return cr(i,e,1-Math.exp(-t*n))}function wh(i,e=1){return e-Math.abs(ao(i,e*2)-e)}function Eh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ah(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ch(i,e){return i+Math.random()*(e-i)}function Ph(i){return i*(.5-Math.random())}function Ih(i){i!==void 0&&(tc=i);let e=tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lh(i){return i*lr}function Dh(i){return i*gs}function Nh(i){return(i&i-1)===0&&i!==0}function Uh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kh(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*d,l*h,o*c);break;case"YZY":i.set(l*h,o*u,l*d,o*c);break;case"ZXZ":i.set(l*d,l*h,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Rt={DEG2RAD:lr,RAD2DEG:gs,generateUUID:kn,clamp:tt,euclideanModulo:ao,mapLinear:bh,inverseLerp:Sh,lerp:cr,damp:Th,pingpong:wh,smoothstep:Eh,smootherstep:Ah,randInt:Rh,randFloat:Ch,randFloatSpread:Ph,seededRandom:Ih,degToRad:Lh,radToDeg:Dh,isPowerOfTwo:Nh,ceilPowerOfTwo:Uh,floorPowerOfTwo:Fh,setQuaternionFromProperEuler:kh,normalize:yt,denormalize:Bn};class ze{constructor(e=0,t=0){ze.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $e{constructor(e,t,n,s,r,a,o,l,c){$e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],v=s[1],y=s[4],x=s[7],E=s[2],A=s[5],R=s[8];return r[0]=a*_+o*v+l*E,r[3]=a*p+o*y+l*A,r[6]=a*m+o*x+l*R,r[1]=c*_+u*v+d*E,r[4]=c*p+u*y+d*A,r[7]=c*m+u*x+d*R,r[2]=h*_+f*v+g*E,r[5]=h*p+f*y+g*A,r[8]=h*m+f*x+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oo.makeScale(e,t)),this}rotate(e){return this.premultiply(oo.makeRotation(-e)),this}translate(e,t){return this.premultiply(oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oo=new $e;function nc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bh(){const i=ur("canvas");return i.style.display="block",i}const ic={};function _s(i){i in ic||(ic[i]=!0,console.warn(i))}function Oh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function zh(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gh(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const sc=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vh(){const i={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?Xr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cn]:{primaries:e,whitePoint:n,transfer:Xr,toXYZ:sc,fromXYZ:rc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:sc,fromXYZ:rc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}const st=Vh();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let vs;class Hh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vs===void 0&&(vs=ur("canvas")),vs.width=e.width,vs.height=e.height;const n=vs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ur("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ai(t[n]/255)*255):t[n]=ai(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wh=0;class ac{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lo(s[a].image)):r.push(lo(s[a]))}else r=lo(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function lo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xh=0;class $t extends qi{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=$t.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=kn(),this.name="",this.source=new ac(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null,$t.DEFAULT_MAPPING=300,$t.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,n=0,s=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(f+1)/2,E=(m+1)/2,A=(u+h)/4,R=(d+_)/4,P=(g+p)/4;return y>x&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=R/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=P/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=R/r,s=P/r),this.set(n,s,r,t),this}let v=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qh extends qi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new $t(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new ac(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class On extends qh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class oc extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jh extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3];const h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(d!==_||l!==h||c!==f||u!==g){let p=1-o;const m=l*h+c*f+u*g+d*_,v=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const E=Math.sqrt(y),A=Math.atan2(E,m*v);p=Math.sin(p*A)/E,o=Math.sin(o*A)/E}const x=o*v;if(l=l*p+h*x,c=c*p+f*x,u=u*p+g*x,d=d*p+_*x,p===1-o){const E=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=E,c*=E,u*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=s*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return co.copy(this).projectOnVector(e),this.sub(co)}reflect(e){return this.sub(co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const co=new C,lc=new Xt;class oi{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(e.matrixWorld),this.expandByPoint(zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qr.copy(n.boundingBox)),qr.applyMatrix4(e.matrixWorld),this.union(qr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zn),zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),jr.subVectors(this.max,dr),ys.subVectors(e.a,dr),Ms.subVectors(e.b,dr),bs.subVectors(e.c,dr),Ai.subVectors(Ms,ys),Ri.subVectors(bs,Ms),ji.subVectors(ys,bs);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-ji.z,ji.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,ji.z,0,-ji.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-ji.y,ji.x,0];return!uo(t,ys,Ms,bs,jr)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,ys,Ms,bs,jr))?!1:(Zr.crossVectors(Ai,Ri),t=[Zr.x,Zr.y,Zr.z],uo(t,ys,Ms,bs,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const li=[new C,new C,new C,new C,new C,new C,new C,new C],zn=new C,qr=new oi,ys=new C,Ms=new C,bs=new C,Ai=new C,Ri=new C,ji=new C,dr=new C,jr=new C,Zr=new C,Zi=new C;function uo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);const o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=e.dot(Zi),c=t.dot(Zi),u=n.dot(Zi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Zh=new oi,hr=new C,ho=new C;class jn{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ho.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(ho)),this.expandByPoint(hr.copy(e.center).sub(ho))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ci=new C,fo=new C,$r=new C,Ci=new C,po=new C,Yr=new C,mo=new C;class Kr{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){fo.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(fo);const r=e.distanceTo(t)*.5,a=-this.direction.dot($r),o=Ci.dot(this.direction),l=-Ci.dot($r),c=Ci.lengthSq(),u=Math.abs(1-a*a);let d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){const _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(fo).addScaledVector($r,h),f}intersectSphere(e,t){ci.subVectors(e.center,this.origin);const n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){po.subVectors(t,e),Yr.subVectors(n,e),mo.crossVectors(po,Yr);let a=this.direction.dot(mo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,e);const l=o*this.direction.dot(Yr.crossVectors(Ci,Yr));if(l<0)return null;const c=o*this.direction.dot(po.cross(Ci));if(c<0||l+c>a)return null;const u=-o*Ci.dot(mo);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,p){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,p)}set(e,t,n,s,r,a,o,l,c,u,d,h,f,g,_,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){const h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($h,e,Yh)}lookAt(e,t,n){const s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Pi.crossVectors(n,Mn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Pi.crossVectors(n,Mn)),Pi.normalize(),Qr.crossVectors(Mn,Pi),s[0]=Pi.x,s[4]=Qr.x,s[8]=Mn.x,s[1]=Pi.y,s[5]=Qr.y,s[9]=Mn.y,s[2]=Pi.z,s[6]=Qr.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],v=n[3],y=n[7],x=n[11],E=n[15],A=s[0],R=s[4],P=s[8],T=s[12],b=s[1],I=s[5],N=s[9],O=s[13],X=s[2],$=s[6],k=s[10],ne=s[14],D=s[3],G=s[7],V=s[11],Z=s[15];return r[0]=a*A+o*b+l*X+c*D,r[4]=a*R+o*I+l*$+c*G,r[8]=a*P+o*N+l*k+c*V,r[12]=a*T+o*O+l*ne+c*Z,r[1]=u*A+d*b+h*X+f*D,r[5]=u*R+d*I+h*$+f*G,r[9]=u*P+d*N+h*k+f*V,r[13]=u*T+d*O+h*ne+f*Z,r[2]=g*A+_*b+p*X+m*D,r[6]=g*R+_*I+p*$+m*G,r[10]=g*P+_*N+p*k+m*V,r[14]=g*T+_*O+p*ne+m*Z,r[3]=v*A+y*b+x*X+E*D,r[7]=v*R+y*I+x*$+E*G,r[11]=v*P+y*N+x*k+E*V,r[15]=v*T+y*O+x*ne+E*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*l*d-s*c*d-r*o*h+n*c*h+s*o*f-n*l*f)+_*(+t*l*f-t*c*h+r*a*h-s*a*f+s*c*u-r*l*u)+p*(+t*c*d-t*o*f-r*a*d+n*a*f+r*o*u-n*c*u)+m*(-s*o*u-t*l*d+t*o*h+s*a*d-n*a*h+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],v=d*p*c-_*h*c+_*l*f-o*p*f-d*l*m+o*h*m,y=g*h*c-u*p*c-g*l*f+a*p*f+u*l*m-a*h*m,x=u*_*c-g*d*c+g*o*f-a*_*f-u*o*m+a*d*m,E=g*d*l-u*_*l-g*o*h+a*_*h+u*o*p-a*d*p,A=t*v+n*y+s*x+r*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return e[0]=v*R,e[1]=(_*h*r-d*p*r-_*s*f+n*p*f+d*s*m-n*h*m)*R,e[2]=(o*p*r-_*l*r+_*s*c-n*p*c-o*s*m+n*l*m)*R,e[3]=(d*l*r-o*h*r-d*s*c+n*h*c+o*s*f-n*l*f)*R,e[4]=y*R,e[5]=(u*p*r-g*h*r+g*s*f-t*p*f-u*s*m+t*h*m)*R,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*m-t*l*m)*R,e[7]=(a*h*r-u*l*r+u*s*c-t*h*c-a*s*f+t*l*f)*R,e[8]=x*R,e[9]=(g*d*r-u*_*r-g*n*f+t*_*f+u*n*m-t*d*m)*R,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*m+t*o*m)*R,e[11]=(u*o*r-a*d*r-u*n*c+t*d*c+a*n*f-t*o*f)*R,e[12]=E*R,e[13]=(u*_*s-g*d*s+g*n*h-t*_*h-u*n*p+t*d*p)*R,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*p-t*o*p)*R,e[15]=(a*d*s-u*o*s+u*n*l-t*d*l-a*n*h+t*o*h)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,_=a*u,p=a*d,m=o*d,v=l*c,y=l*u,x=l*d,E=n.x,A=n.y,R=n.z;return s[0]=(1-(_+m))*E,s[1]=(f+x)*E,s[2]=(g-y)*E,s[3]=0,s[4]=(f-x)*A,s[5]=(1-(h+m))*A,s[6]=(p+v)*A,s[7]=0,s[8]=(g+y)*R,s[9]=(p-v)*R,s[10]=(1-(h+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=Ss.set(s[0],s[1],s[2]).length();const a=Ss.set(s[4],s[5],s[6]).length(),o=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Gn.copy(this);const c=1/r,u=1/a,d=1/o;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,t.setFromRotationMatrix(Gn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=2e3){const l=this.elements,c=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),h=(n+s)/(n-s);let f,g;if(o===2e3)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===2001)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=2e3){const l=this.elements,c=1/(t-e),u=1/(n-s),d=1/(a-r),h=(t+e)*c,f=(n+s)*u;let g,_;if(o===2e3)g=(a+r)*d,_=-2*d;else if(o===2001)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ss=new C,Gn=new Ue,$h=new C(0,0,0),Yh=new C(1,1,1),Pi=new C,Qr=new C,Mn=new C,cc=new Ue,uc=new Xt;class Zn{constructor(e=0,t=0,n=0,s=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class dc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kh=0;const hc=new C,Ts=new Xt,ui=new Ue,Jr=new C,fr=new C,Qh=new C,Jh=new Xt,fc=new C(1,0,0),pc=new C(0,1,0),mc=new C(0,0,1),gc={type:"added"},ef={type:"removed"},ws={type:"childadded",child:null},go={type:"childremoved",child:null};class Lt extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new C,t=new Zn,n=new Xt,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new $e}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return hc.copy(e).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jr.copy(e):Jr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(fr,Jr,this.up):ui.lookAt(Jr,fr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(ui),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),go.child=e,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Qh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Jh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Lt.DEFAULT_UP=new C(0,1,0),Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vn=new C,di=new C,_o=new C,hi=new C,Es=new C,As=new C,_c=new C,xo=new C,vo=new C,yo=new C,Mo=new ft,bo=new ft,So=new ft;class Hn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),di.subVectors(n,t),_o.subVectors(e,t);const a=Vn.dot(Vn),o=Vn.dot(di),l=Vn.dot(_o),c=di.dot(di),u=di.dot(_o),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mo.setScalar(0),bo.setScalar(0),So.setScalar(0),Mo.fromBufferAttribute(e,t),bo.fromBufferAttribute(e,n),So.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mo,r.x),a.addScaledVector(bo,r.y),a.addScaledVector(So,r.z),a}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),di.subVectors(e,t),Vn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Vn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Hn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Es.subVectors(s,n),As.subVectors(r,n),xo.subVectors(e,n);const l=Es.dot(xo),c=As.dot(xo);if(l<=0&&c<=0)return t.copy(n);vo.subVectors(e,s);const u=Es.dot(vo),d=As.dot(vo);if(u>=0&&d<=u)return t.copy(s);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Es,a);yo.subVectors(e,r);const f=Es.dot(yo),g=As.dot(yo);if(g>=0&&f<=g)return t.copy(r);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(As,o);const p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return _c.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(_c,o);const m=1/(p+_+h);return a=_*m,o=h*m,t.copy(n).addScaledVector(Es,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},ea={h:0,s:0,l:0};function To(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ge{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=ao(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=To(a,r,e+1/3),this.g=To(a,r,e),this.b=To(a,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=Et){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){const n=xc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return st.fromWorkingColorSpace(an.copy(this),e),Math.round(tt(an.r*255,0,255))*65536+Math.round(tt(an.g*255,0,255))*256+Math.round(tt(an.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(an.copy(this),t);const n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Et){st.fromWorkingColorSpace(an.copy(this),e);const t=an.r,n=an.g,s=an.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(ea);const n=cr(Ii.h,ea.h,t),s=cr(Ii.s,ea.s,t),r=cr(Ii.l,ea.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new ge;ge.NAMES=xc;let tf=0;class $n extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class bn extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qt=new C,ta=new ze;class Mt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ta.fromBufferAttribute(this,t),ta.applyMatrix3(e),this.setXY(t,ta.x,ta.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class vc extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yc extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class nn extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let nf=0;const An=new Ue,wo=new Lt,Rs=new C,Sn=new oi,pr=new oi,Jt=new C;class en extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nc(e)?yc:vc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return wo.lookAt(e),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nn(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(Sn.min,pr.min),Sn.expandByPoint(Jt),Jt.addVectors(Sn.max,pr.max),Sn.expandByPoint(Jt)):(Sn.expandByPoint(pr.min),Sn.expandByPoint(pr.max))}Sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Jt.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(e,c),Jt.add(Rs)),s=Math.max(s,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new C,l[P]=new C;const c=new C,u=new C,d=new C,h=new ze,f=new ze,g=new ze,_=new C,p=new C;function m(P,T,b){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,b),h.fromBufferAttribute(r,P),f.fromBufferAttribute(r,T),g.fromBufferAttribute(r,b),u.sub(c),d.sub(c),f.sub(h),g.sub(h);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),p.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(I),o[P].add(_),o[T].add(_),o[b].add(_),l[P].add(p),l[T].add(p),l[b].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,T=v.length;P<T;++P){const b=v[P],I=b.start,N=b.count;for(let O=I,X=I+N;O<X;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const y=new C,x=new C,E=new C,A=new C;function R(P){E.fromBufferAttribute(s,P),A.copy(E);const T=o[P];y.copy(T),y.sub(E.multiplyScalar(E.dot(T))).normalize(),x.crossVectors(A,T);const I=x.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,T=v.length;P<T;++P){const b=v[P],I=b.start,N=b.count;for(let O=I,X=I+N;O<X;O+=3)R(e.getX(O+0)),R(e.getX(O+1)),R(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,u=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new Mt(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mc=new Ue,$i=new Kr,na=new jn,bc=new C,ia=new C,sa=new C,ra=new C,Eo=new C,aa=new C,Sc=new C,oa=new C;class Dt extends Lt{constructor(e=new en,t=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=o[l],d=r[l];u!==0&&(Eo.fromBufferAttribute(d,e),a?aa.addScaledVector(Eo,u):aa.addScaledVector(Eo.sub(t),u))}t.add(aa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(na.containsPoint($i.origin)===!1&&($i.intersectSphere(na,bc)===null||$i.origin.distanceToSquared(bc)>(e.far-e.near)**2))&&(Mc.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Mc),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,E=y;x<E;x+=3){const A=o.getX(x),R=o.getX(x+1),P=o.getX(x+2);s=la(this,m,e,n,c,u,d,A,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const v=o.getX(p),y=o.getX(p+1),x=o.getX(p+2);s=la(this,a,e,n,c,u,d,v,y,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){const p=h[g],m=a[p.materialIndex],v=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=v,E=y;x<E;x+=3){const A=x,R=x+1,P=x+2;s=la(this,m,e,n,c,u,d,A,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const v=p,y=p+1,x=p+2;s=la(this,a,e,n,c,u,d,v,y,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function sf(i,e,t,n,s,r,a,o){let l;if(e.side===1?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===0,o),l===null)return null;oa.copy(o),oa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:i}}function la(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ia),i.getVertexPosition(l,sa),i.getVertexPosition(c,ra);const u=sf(i,e,t,n,ia,sa,ra,Sc);if(u){const d=new C;Hn.getBarycoord(Sc,ia,sa,ra,d),s&&(u.uv=Hn.getInterpolatedAttribute(s,o,l,c,d,new ze)),r&&(u.uv1=Hn.getInterpolatedAttribute(r,o,l,c,d,new ze)),a&&(u.normal=Hn.getInterpolatedAttribute(a,o,l,c,d,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new C,materialIndex:0};Hn.getNormal(ia,sa,ra,h.normal),u.face=h,u.barycoord=d}return u}class Cs extends en{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nn(c,3)),this.setAttribute("normal",new nn(u,3)),this.setAttribute("uv",new nn(d,2));function g(_,p,m,v,y,x,E,A,R,P,T){const b=x/R,I=E/P,N=x/2,O=E/2,X=A/2,$=R+1,k=P+1;let ne=0,D=0;const G=new C;for(let V=0;V<k;V++){const Z=V*I-O;for(let ie=0;ie<$;ie++){const oe=ie*b-N;G[_]=oe*v,G[p]=Z*y,G[m]=X,c.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[m]=A>0?1:-1,u.push(G.x,G.y,G.z),d.push(ie/R),d.push(1-V/P),ne+=1}}for(let V=0;V<P;V++)for(let Z=0;Z<R;Z++){const ie=h+Z+$*V,oe=h+Z+$*(V+1),z=h+(Z+1)+$*(V+1),W=h+(Z+1)+$*V;l.push(ie,oe,W),l.push(oe,z,W),D+=6}o.addGroup(f,D,T),f+=D,h+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ps(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function un(i){const e={};for(let t=0;t<i.length;t++){const n=Ps(i[t]);for(const s in n)e[s]=n[s]}return e}function rf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const mr={clone:Ps,merge:un};var af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class tn extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ps(e.uniforms),this.uniformsGroups=rf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class wc extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=2e3}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new C,Ec=new ze,Ac=new ze;class dn extends wc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Ec,Ac),t.subVectors(Ac,Ec)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Is=-90,Ls=1;class lf extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(Is,Ls,e,t);s.layers=this.layers,this.add(s);const r=new dn(Is,Ls,e,t);r.layers=this.layers,this.add(r);const a=new dn(Is,Ls,e,t);a.layers=this.layers,this.add(a);const o=new dn(Is,Ls,e,t);o.layers=this.layers,this.add(o);const l=new dn(Is,Ls,e,t);l.layers=this.layers,this.add(l);const c=new dn(Is,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Rc extends $t{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:301,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cf extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const a=new Dt(s,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new lf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class ca{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ge(e),this.near=t,this.far=n}clone(){return new ca(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class uf extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class df{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new C;class Ao{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ao(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Cc=new C,Pc=new ft,Ic=new ft,hf=new C,Lc=new Ue,ua=new C,Ro=new jn,Dc=new Ue,Co=new Kr;class ff extends Dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jl,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ua),this.boundingBox.expandByPoint(ua)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ua),this.boundingSphere.expandByPoint(ua)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(s),e.ray.intersectsSphere(Ro)!==!1&&(Dc.copy(s).invert(),Co.copy(e.ray).applyMatrix4(Dc),!(this.boundingBox!==null&&Co.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Co)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Pc.fromBufferAttribute(s.attributes.skinIndex,e),Ic.fromBufferAttribute(s.attributes.skinWeight,e),Cc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=Ic.getComponent(r);if(a!==0){const o=Pc.getComponent(r);Lc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(hf.copy(Cc).applyMatrix4(Lc),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Nc extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Uc extends $t{constructor(e=null,t=1,n=1,s,r,a,o,l,c=1003,u=1003,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fc=new Ue,pf=new Ue;class Po{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:pf;Fc.multiplyMatrices(o,t[r]),Fc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Po(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Uc(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Nc),this.bones.push(a),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class Io extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ds=new Ue,kc=new Ue,da=[],Bc=new oi,mf=new Ue,gr=new Dt,_r=new jn;class Di extends Dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),Bc.copy(e.boundingBox).applyMatrix4(Ds),this.boundingBox.union(Bc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ds),_r.copy(e.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(_r)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_r.copy(this.boundingSphere),_r.applyMatrix4(n),e.ray.intersectsSphere(_r)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),kc.multiplyMatrices(n,Ds),gr.matrixWorld=kc,gr.raycast(e,da);for(let a=0,o=da.length;a<o;a++){const l=da[a];l.instanceId=r,l.object=this,t.push(l)}da.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Uc(new Float32Array(s*this.count),s,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Lo=new C,gf=new C,_f=new $e;class Yi{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Lo.subVectors(n,t).cross(gf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Lo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_f.getNormalMatrix(e),s=this.coplanarPoint(Lo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new jn,ha=new C;class Do{constructor(e=new Yi,t=new Yi,n=new Yi,s=new Yi,r=new Yi,a=new Yi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],d=s[6],h=s[7],f=s[8],g=s[9],_=s[10],p=s[11],m=s[12],v=s[13],y=s[14],x=s[15];if(n[0].setComponents(l-r,h-c,p-f,x-m).normalize(),n[1].setComponents(l+r,h+c,p+f,x+m).normalize(),n[2].setComponents(l+a,h+u,p+g,x+v).normalize(),n[3].setComponents(l-a,h-u,p-g,x-v).normalize(),n[4].setComponents(l-o,h-d,p-_,x-y).normalize(),t===2e3)n[5].setComponents(l+o,h+d,p+_,x+y).normalize();else if(t===2001)n[5].setComponents(o,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ha.x=s.normal.x>0?e.max.x:e.min.x,ha.y=s.normal.y>0?e.max.y:e.min.y,ha.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Oc extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const fa=new C,pa=new C,zc=new Ue,xr=new Kr,ma=new jn,No=new C,Gc=new C;class Uo extends Lt{constructor(e=new en,t=new Oc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fa.fromBufferAttribute(t,s-1),pa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fa.distanceTo(pa);e.setAttribute("lineDistance",new nn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,e.ray.intersectsSphere(ma)===!1)return;zc.copy(s).invert(),xr.copy(e.ray).applyMatrix4(zc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){const m=u.getX(_),v=u.getX(_+1),y=ga(this,e,xr,l,m,v);y&&t.push(y)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(f),m=ga(this,e,xr,l,_,p);m&&t.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){const m=ga(this,e,xr,l,_,_+1);m&&t.push(m)}if(this.isLineLoop){const _=ga(this,e,xr,l,g-1,f);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ga(i,e,t,n,s,r){const a=i.geometry.attributes.position;if(fa.fromBufferAttribute(a,s),pa.fromBufferAttribute(a,r),t.distanceSqToSegment(fa,pa,No,Gc)>n)return;No.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(No);if(!(l<e.near||l>e.far))return{distance:l,point:Gc.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Vc=new C,Hc=new C;class xf extends Uo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Vc.fromBufferAttribute(t,s),Hc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vc.distanceTo(Hc);e.setAttribute("lineDistance",new nn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vf extends Uo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Wc extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xc=new Ue,Fo=new Kr,_a=new jn,xa=new C;class va extends Lt{constructor(e=new en,t=new Wc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,e.ray.intersectsSphere(_a)===!1)return;Xc.copy(s).invert(),Fo.copy(e.ray).applyMatrix4(Xc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,_=f;g<_;g++){const p=c.getX(g);xa.fromBufferAttribute(d,p),qc(xa,p,l,s,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,_=f;g<_;g++)xa.fromBufferAttribute(d,g),qc(xa,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function qc(i,e,t,n,s,r,a){const o=Fo.distanceSqToPoint(i);if(o<t){const l=new C;Fo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ot extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class fi extends $t{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jc extends $t{constructor(e,t,n,s,r,a,o,l,c,u=1026){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===1026&&(n=1014),n===void 0&&u===1027&&(n=1020),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ko extends en{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new C,u=new ze;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new nn(a,3)),this.setAttribute("normal",new nn(o,3)),this.setAttribute("uv",new nn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class pi extends en{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){const v=m*h-a;for(let y=0;y<c;y++){const x=y*d-r;g.push(x,-v,0),_.push(0,0,1),p.push(y/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){const y=v+c*m,x=v+c*(m+1),E=v+1+c*(m+1),A=v+1+c*m;f.push(y,x,A),f.push(x,E,A)}this.setIndex(f),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(_,3)),this.setAttribute("uv",new nn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bo extends en{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new C,h=new C,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const v=[],y=m/n;let x=0;m===0&&a===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){const A=E/t;d.x=-e*Math.cos(s+A*r)*Math.sin(a+y*o),d.y=e*Math.cos(a+y*o),d.z=e*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),p.push(A+x,1-y),v.push(c++)}u.push(v)}for(let m=0;m<n;m++)for(let v=0;v<t;v++){const y=u[m][v+1],x=u[m][v],E=u[m+1][v],A=u[m+1][v+1];(m!==0||a>0)&&f.push(y,x,A),(m!==n-1||l<Math.PI)&&f.push(x,E,A)}this.setIndex(f),this.setAttribute("position",new nn(g,3)),this.setAttribute("normal",new nn(_,3)),this.setAttribute("uv",new nn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class yf extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Tn extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yn extends Tn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Mf extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bf extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ya(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Sf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tf(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Zc(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function $c(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class vr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class wf extends vr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,l=2*n-t;break;case 2402:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-h*p+2*h*_-h*g,v=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*g+1,y=(-1-f)*p+(1.5+f)*_+.5*g,x=f*p-f*_;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+v*a[c+E]+y*a[l+E]+x*a[d+E];return r}}class Yc extends vr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}}class Ef extends vr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Kn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ya(t,this.TimeBufferType),this.values=ya(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ya(e.times,Array),values:ya(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Sf(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{const d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){const _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Kn.prototype.TimeBufferType=Float32Array,Kn.prototype.ValueBufferType=Float32Array,Kn.prototype.DefaultInterpolation=2301;class Ns extends Kn{constructor(e,t,n){super(e,t,n)}}Ns.prototype.ValueTypeName="bool",Ns.prototype.ValueBufferType=Array,Ns.prototype.DefaultInterpolation=2300,Ns.prototype.InterpolantFactoryMethodLinear=void 0,Ns.prototype.InterpolantFactoryMethodSmooth=void 0;class Kc extends Kn{}Kc.prototype.ValueTypeName="color";class Us extends Kn{}Us.prototype.ValueTypeName="number";class Af extends vr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let u=c+o;c!==u;c+=4)Xt.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Fs extends Kn{InterpolantFactoryMethodLinear(e){return new Af(this.times,this.values,this.getValueSize(),e)}}Fs.prototype.ValueTypeName="quaternion",Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class ks extends Kn{constructor(e,t,n){super(e,t,n)}}ks.prototype.ValueTypeName="string",ks.prototype.ValueBufferType=Array,ks.prototype.DefaultInterpolation=2300,ks.prototype.InterpolantFactoryMethodLinear=void 0,ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Bs extends Kn{}Bs.prototype.ValueTypeName="vector";class Oo{constructor(e="",t=-1,n=[],s=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=kn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Cf(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push(Kn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const u=Tf(l);l=Zc(l,1,u),c=Zc(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Us(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],u=c.name.match(r);if(u&&u.length>1){const d=u[1];let h=s[d];h||(s[d]=h=[]),h.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,h,f,g,_){if(f.length!==0){const p=[],m=[];$c(f,p,m,g),p.length!==0&&_.push(new d(h,p,m))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let d=0;d<c.length;d++){const h=c[d].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let _=0;_<h[g].morphTargets.length;_++)f[h[g].morphTargets[_]]=-1;for(const _ in f){const p=[],m=[];for(let v=0;v!==h[g].morphTargets.length;++v){const y=h[g];p.push(y.time),m.push(y.morphTarget===_?1:0)}s.push(new Us(".morphTargetInfluence["+_+"]",p,m))}l=f.length*a}else{const f=".bones["+t[d].name+"]";n(Bs,f+".position",h,"pos",s),n(Fs,f+".quaternion",h,"rot",s),n(Bs,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,l,s,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Rf(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Us;case"vector":case"vector2":case"vector3":case"vector4":return Bs;case"color":return Kc;case"quaternion":return Fs;case"bool":case"boolean":return Ns;case"string":return ks}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Cf(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Rf(i.type);if(i.times===void 0){const t=[],n=[];$c(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ni={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Pf{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}}const If=new Pf;class Os{constructor(e){this.manager=e!==void 0?e:If,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Os.DEFAULT_MATERIAL_NAME="__DEFAULT";const mi={};class Lf extends Error{constructor(e,t){super(e),this.response=t}}class Qc extends Os{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ni.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mi[e]!==void 0){mi[e].push({onLoad:t,onProgress:n,onError:s});return}mi[e]=[],mi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=mi[e],d=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0;let _=0;const p=new ReadableStream({start(m){v();function v(){d.read().then(({done:y,value:x})=>{if(y)m.close();else{_+=x.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let A=0,R=u.length;A<R;A++){const P=u[A];P.onProgress&&P.onProgress(E)}m.enqueue(x),v()}},y=>{m.error(y)})}}});return new Response(p)}else throw new Lf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ni.add(e,c);const u=mi[e];delete mi[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=mi[e];if(u===void 0)throw this.manager.itemError(e),c;delete mi[e];for(let d=0,h=u.length;d<h;d++){const f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Df extends Os{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ni.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=ur("img");function l(){u(),Ni.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Jc extends Os{constructor(e){super(e)}load(e,t,n,s){const r=new $t,a=new Df(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ma extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Nf extends Ma{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const zo=new Ue,eu=new C,tu=new C;class Go{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Do,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(eu),tu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tu),t.updateMatrixWorld(),zo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Uf extends Go{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Ff extends Ma{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Uf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const nu=new Ue,yr=new C,Vo=new C;class kf extends Go{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),yr.setFromMatrixPosition(e.matrixWorld),n.position.copy(yr),Vo.copy(n.position),Vo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Vo),n.updateMatrixWorld(),s.makeTranslation(-yr.x,-yr.y,-yr.z),nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nu)}}class Bf extends Ma{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ba extends wc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Of extends Go{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class iu extends Ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Of}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Mr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class zf extends Os{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ni.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ni.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Ni.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ni.add(e,l),r.manager.itemStart(e)}}class Gf extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Vf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=su(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=su();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function su(){return performance.now()}class Hf{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Xt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;Xt.multiplyQuaternionsFlat(e,a,e,t,e,n),Xt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const Ho="\\[\\]\\.:\\/",Wf=new RegExp("["+Ho+"]","g"),Wo="[^"+Ho+"]",Xf="[^"+Ho.replace("\\.","")+"]",qf=/((?:WC+[\/:])*)/.source.replace("WC",Wo),jf=/(WCOD+)?/.source.replace("WCOD",Xf),Zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wo),$f=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wo),Yf=new RegExp("^"+qf+jf+Zf+$f+"$"),Kf=["material","materials","bones","map"];class Qf{constructor(e,t,n){const s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new mt.Composite(e,t,n):new mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wf,"")}static parseTrackName(e){const t=Yf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Kf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=Qf,mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray],mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Jf{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:2400,endingEnd:2400};for(let c=0;c!==a;++c){const u=r[c].createInterpolant(null);o[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case 2501:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(a),c[u].accumulateAdditive(o);break;case 2500:default:for(let u=0,d=l.length;u!==d;++u)l[u].evaluate(a),c[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===2202;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===2200){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=2401,s.endingEnd=2401):(e?s.endingStart=this.zeroSlopeAtStart?2401:2400:s.endingStart=2402,t?s.endingEnd=this.zeroSlopeAtEnd?2401:2400:s.endingEnd=2402)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const ep=new Float32Array(1);class tp extends qi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let u=c[l];u===void 0&&(u={},c[l]=u);for(let d=0;d!==r;++d){const h=s[d],f=h.name;let g=u[f];if(g!==void 0)++g.referenceCount,a[d]=g;else{if(g=a[d],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const _=t&&t._propertyBindings[d].binding.parsedPath;g=new Hf(mt.create(n,f,_),h.ValueTypeName,h.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),a[d]=g}o[d].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;const d=o.actionByRoot,h=(e._localRoot||this._root).uuid;delete d[h],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Yc(new Float32Array(2),new Float32Array(2),1,ep),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?Oo.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=2500),l!==void 0){const d=l.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const u=new Jf(this,a,t,n);return this._bindAction(u,c),this._addInactiveAction(u,o,r),u}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?Oo.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const u=c._cacheIndex,d=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,d._cacheIndex=u,t[u]=d,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function ru(i,e,t,n){const s=np(n);switch(t){case 1021:return i*e;case 1024:return i*e;case 1025:return i*e*2;case 1028:return i*e/s.components*s.byteLength;case 1029:return i*e/s.components*s.byteLength;case 1030:return i*e*2/s.components*s.byteLength;case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:return i*e*4/s.components*s.byteLength;case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function np(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function au(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ip(i){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const u=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){const g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hp=`#ifdef USE_BATCHING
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
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ap=`#define PI 3.141592653589793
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tm=`PhysicalMaterial material;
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
#endif`,nm=`struct PhysicalMaterial {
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
}`,im=`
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qe={alphahash_fragment:sp,alphahash_pars_fragment:rp,alphamap_fragment:ap,alphamap_pars_fragment:op,alphatest_fragment:lp,alphatest_pars_fragment:cp,aomap_fragment:up,aomap_pars_fragment:dp,batching_pars_vertex:hp,batching_vertex:fp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:_p,bumpmap_pars_fragment:xp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:bp,color_fragment:Sp,color_pars_fragment:Tp,color_pars_vertex:wp,color_vertex:Ep,common:Ap,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Pp,displacementmap_vertex:Ip,emissivemap_fragment:Lp,emissivemap_pars_fragment:Dp,colorspace_fragment:Np,colorspace_pars_fragment:Up,envmap_fragment:Fp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Bp,envmap_pars_vertex:Op,envmap_physical_pars_fragment:Yp,envmap_vertex:zp,fog_vertex:Gp,fog_pars_vertex:Vp,fog_fragment:Hp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:jp,lights_lambert_pars_fragment:Zp,lights_pars_begin:$p,lights_toon_fragment:Kp,lights_toon_pars_fragment:Qp,lights_phong_fragment:Jp,lights_phong_pars_fragment:em,lights_physical_fragment:tm,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:hm,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:_m,morphnormal_vertex:xm,morphtarget_pars_vertex:vm,morphtarget_vertex:ym,normal_fragment_begin:Mm,normal_fragment_maps:bm,normal_pars_fragment:Sm,normal_pars_vertex:Tm,normal_vertex:wm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Am,clearcoat_normal_fragment_maps:Rm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Pm,opaque_fragment:Im,packing:Lm,premultiplied_alpha_fragment:Dm,project_vertex:Nm,dithering_fragment:Um,dithering_pars_fragment:Fm,roughnessmap_fragment:km,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:zm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Vm,skinbase_vertex:Hm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:jm,specularmap_pars_fragment:Zm,tonemapping_fragment:$m,tonemapping_pars_fragment:Ym,transmission_fragment:Km,transmission_pars_fragment:Qm,uv_pars_fragment:Jm,uv_pars_vertex:eg,uv_vertex:tg,worldpos_vertex:ng,background_vert:`varying vec2 vUv;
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
}`},ue={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Qn={basic:{uniforms:un([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:un([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ge(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:un([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:un([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:un([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new ge(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:un([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:un([ue.points,ue.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:un([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:un([ue.common,ue.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:un([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:un([ue.sprite,ue.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:un([ue.common,ue.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:un([ue.lights,ue.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Qn.physical={uniforms:un([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Sa={r:0,b:0,g:0},Qi=new Zn,ig=new Ue;function sg(i,e,t,n,s,r,a){const o=new ge(0);let l=r===!0?0:1,c,u,d=null,h=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1;const E=g(y);E===null?m(o,l):E&&E.isColor&&(m(E,1),x=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,x){const E=g(x);E&&(E.isCubeTexture||E.mapping===306)?(u===void 0&&(u=new Dt(new Cs(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Ps(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Qi.copy(x.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ig.makeRotationFromEuler(Qi)),u.material.toneMapped=st.getTransfer(E.colorSpace)!==vt,(d!==E||h!==E.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=E,h=E.version,f=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Dt(new pi(2,2),new tn({name:"BackgroundMaterial",uniforms:Ps(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=st.getTransfer(E.colorSpace)!==vt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||h!==E.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=E,h=E.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,x){y.getRGB(Sa,Tc(i)),n.buffers.color.setClear(Sa.r,Sa.g,Sa.b,x,a)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,m(o,l)},render:_,addToRenderList:p,dispose:v}}function rg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,a=!1;function o(b,I,N,O,X){let $=!1;const k=d(O,N,I);r!==k&&(r=k,c(r.object)),$=f(b,O,N,X),$&&g(b,O,N,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,x(b,I,N,O),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function d(b,I,N){const O=N.wireframe===!0;let X=n[b.id];X===void 0&&(X={},n[b.id]=X);let $=X[I.id];$===void 0&&($={},X[I.id]=$);let k=$[O];return k===void 0&&(k=h(l()),$[O]=k),k}function h(b){const I=[],N=[],O=[];for(let X=0;X<t;X++)I[X]=0,N[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:O,object:b,attributes:{},index:null}}function f(b,I,N,O){const X=r.attributes,$=I.attributes;let k=0;const ne=N.getAttributes();for(const D in ne)if(ne[D].location>=0){const V=X[D];let Z=$[D];if(Z===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),V===void 0||V.attribute!==Z||Z&&V.data!==Z.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function g(b,I,N,O){const X={},$=I.attributes;let k=0;const ne=N.getAttributes();for(const D in ne)if(ne[D].location>=0){let V=$[D];V===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(V=b.instanceColor));const Z={};Z.attribute=V,V&&V.data&&(Z.data=V.data),X[D]=Z,k++}r.attributes=X,r.attributesNum=k,r.index=O}function _(){const b=r.newAttributes;for(let I=0,N=b.length;I<N;I++)b[I]=0}function p(b){m(b,0)}function m(b,I){const N=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;N[b]=1,O[b]===0&&(i.enableVertexAttribArray(b),O[b]=1),X[b]!==I&&(i.vertexAttribDivisor(b,I),X[b]=I)}function v(){const b=r.newAttributes,I=r.enabledAttributes;for(let N=0,O=I.length;N<O;N++)I[N]!==b[N]&&(i.disableVertexAttribArray(N),I[N]=0)}function y(b,I,N,O,X,$,k){k===!0?i.vertexAttribIPointer(b,I,N,X,$):i.vertexAttribPointer(b,I,N,O,X,$)}function x(b,I,N,O){_();const X=O.attributes,$=N.getAttributes(),k=I.defaultAttributeValues;for(const ne in $){const D=$[ne];if(D.location>=0){let G=X[ne];if(G===void 0&&(ne==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),ne==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),G!==void 0){const V=G.normalized,Z=G.itemSize,ie=e.get(G);if(ie===void 0)continue;const oe=ie.buffer,z=ie.type,W=ie.bytesPerElement,K=z===i.INT||z===i.UNSIGNED_INT||G.gpuType===1013;if(G.isInterleavedBufferAttribute){const J=G.data,le=J.stride,Ie=G.offset;if(J.isInstancedInterleavedBuffer){for(let De=0;De<D.locationSize;De++)m(D.location+De,J.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let De=0;De<D.locationSize;De++)p(D.location+De);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let De=0;De<D.locationSize;De++)y(D.location+De,Z/D.locationSize,z,V,le*W,(Ie+Z/D.locationSize*De)*W,K)}else{if(G.isInstancedBufferAttribute){for(let J=0;J<D.locationSize;J++)m(D.location+J,G.meshPerAttribute);b.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let J=0;J<D.locationSize;J++)p(D.location+J);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let J=0;J<D.locationSize;J++)y(D.location+J,Z/D.locationSize,z,V,Z*W,Z/D.locationSize*J*W,K)}}else if(k!==void 0){const V=k[ne];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(D.location,V);break;case 3:i.vertexAttrib3fv(D.location,V);break;case 4:i.vertexAttrib4fv(D.location,V);break;default:i.vertexAttrib1fv(D.location,V)}}}}v()}function E(){P();for(const b in n){const I=n[b];for(const N in I){const O=I[N];for(const X in O)u(O[X].object),delete O[X];delete I[N]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const I=n[b.id];for(const N in I){const O=I[N];for(const X in O)u(O[X].object),delete O[X];delete I[N]}delete n[b.id]}function R(b){for(const I in n){const N=n[I];if(N[b.id]===void 0)continue;const O=N[b.id];for(const X in O)u(O[X].object),delete O[X];delete N[b.id]}}function P(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:p,disableUnusedAttributes:v}}function ag(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let f=0;for(let g=0;g<d;g++)f+=u[g];t.update(f,n,1)}function l(c,u,d,h){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],u[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*h[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function og(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==1023&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==1009&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==1015&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:E,maxSamples:A}}function lg(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Yi,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{const v=r?0:n,y=v*4;let x=m.clippingState||null;l.value=x,x=u(g,h,y,f);for(let E=0;E!==y;++E)x[E]=t[E];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){const _=d!==null?d.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=f;y!==_;++y,x+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function cg(i){let e=new WeakMap;function t(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new cf(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const zs=4,ou=[.125,.215,.35,.446,.526,.582],Ji=20,Xo=new ba,lu=new ge;let qo=null,jo=0,Zo=0,$o=!1;const es=(1+Math.sqrt(5))/2,Gs=1/es,cu=[new C(-es,Gs,0),new C(es,Gs,0),new C(-Gs,0,es),new C(Gs,0,es),new C(0,es,-Gs),new C(0,es,Gs),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class Ta{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qo,jo,Zo),this._renderer.xr.enabled=$o,e.scissorTest=!1,wa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qo=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:cn,depthBuffer:!1},s=uu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uu(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(r)),this._blurMaterial=dg(r,e,t)}return s}_compileMaterial(e){const t=new Dt(this._lodPlanes[0],e);this._renderer.compile(t,Xo)}_sceneToCubeUV(e,t,n,s){const o=new dn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(lu),u.toneMapping=0,u.autoClear=!1;const f=new bn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),g=new Dt(new Cs,f);let _=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,_=!0):(f.color.copy(lu),_=!0);for(let m=0;m<6;m++){const v=m%3;v===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):v===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));const y=this._cubeSize;wa(s,v*y,m>2?y:0,y,y),u.setRenderTarget(s),_&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===301||e.mapping===302;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=du());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;wa(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Xo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cu[(s-r-1)%cu.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Dt(this._lodPlanes[s],c),h=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ji-1),_=r/g,p=isFinite(r)?1+Math.floor(u*_):Ji;p>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ji}`);const m=[];let v=0;for(let R=0;R<Ji;++R){const P=R/_,T=Math.exp(-P*P/2);m.push(T),R===0?v+=T:R<p&&(v+=2*T)}for(let R=0;R<m.length;R++)m[R]=m[R]/v;h.envMap.value=e.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;const x=this._sizeLods[s],E=3*x*(s>y-zs?s-y+zs:0),A=4*(this._cubeSize-x);wa(t,E,A,3*x,2*x),l.setRenderTarget(t),l.render(d,Xo)}}function ug(i){const e=[],t=[],n=[];let s=i;const r=i-zs+1+ou.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>i-zs?l=ou[a-i+zs-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,_=3,p=2,m=1,v=new Float32Array(_*g*f),y=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let A=0;A<f;A++){const R=A%3*2/3-1,P=A>2?0:-1,T=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];v.set(T,_*g*A),y.set(h,p*g*A);const b=[A,A,A,A,A,A];x.set(b,m*g*A)}const E=new en;E.setAttribute("position",new Mt(v,_)),E.setAttribute("uv",new Mt(y,p)),E.setAttribute("faceIndex",new Mt(x,m)),e.push(E),s>zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function uu(i,e,t){const n=new On(i,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wa(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function dg(i,e,t){const n=new Float32Array(Ji),s=new C(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Yo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function du(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function hu(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Yo(){return`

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
	`}function hg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===303||l===304,u=l===301||l===302;if(c||u){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new Ta(i)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new Ta(i)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pg(i,e,t,n){const s={},r=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];const f=r.get(h);f&&(e.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(d){const h=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let y=0,x=v.length;y<x;y+=3){const E=v[y+0],A=v[y+1],R=v[y+2];h.push(E,A,A,R,R,E)}}else if(g!==void 0){const v=g.array;_=g.version;for(let y=0,x=v.length/3-1;y<x;y+=3){const E=y+0,A=y+1,R=y+2;h.push(E,A,A,R,R,E)}}else return;const p=new(nc(h)?yc:vc)(h,1);p.version=_;const m=r.get(d);m&&e.remove(m),r.set(d,p)}function u(d){const h=r.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function mg(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){i.drawElements(n,f,r,h*a),t.update(f,n,1)}function c(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*a,g),t.update(f,n,g))}function u(h,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function d(h,f,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)c(h[m]/a,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,_,0,g);let m=0;for(let v=0;v<g;v++)m+=f[v]*_[v];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function gg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _g(i,e,t){const n=new WeakMap,s=new ft;function r(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=n.get(o);if(h===void 0||h.count!==d){let T=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=o.attributes.position.count*y,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const A=new Float32Array(x*E*4*d),R=new oc(A,x,E,d);R.type=1015,R.needsUpdate=!0;const P=y*4;for(let b=0;b<d;b++){const I=p[b],N=m[b],O=v[b],X=x*E*4*b;for(let $=0;$<I.count;$++){const k=$*P;f===!0&&(s.fromBufferAttribute(I,$),A[X+k+0]=s.x,A[X+k+1]=s.y,A[X+k+2]=s.z,A[X+k+3]=0),g===!0&&(s.fromBufferAttribute(N,$),A[X+k+4]=s.x,A[X+k+5]=s.y,A[X+k+6]=s.z,A[X+k+7]=0),_===!0&&(s.fromBufferAttribute(O,$),A[X+k+8]=s.x,A[X+k+9]=s.y,A[X+k+10]=s.z,A[X+k+11]=O.itemSize===4?s.w:1)}}h={count:d,texture:R,size:new ze(x,E)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function xg(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,d=e.get(l,u);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const fu=new $t,pu=new jc(1,1),mu=new oc,gu=new jh,_u=new Rc,xu=[],vu=[],yu=new Float32Array(16),Mu=new Float32Array(9),bu=new Float32Array(4);function Vs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=xu[s];if(r===void 0&&(r=new Float32Array(s),xu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ea(i,e){let t=vu[e];t===void 0&&(t=new Int32Array(e),vu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Sg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;bu.set(n),i.uniformMatrix2fv(this.addr,!1,bu),Kt(t,n)}}function Tg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),Kt(t,n)}}function wg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;yu.set(n),i.uniformMatrix4fv(this.addr,!1,yu),Kt(t,n)}}function Eg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Pg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function Ng(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(pu.compareFunction=515,r=pu):r=fu,t.setTexture2D(e||r,s)}function Ug(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gu,s)}function Fg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_u,s)}function kg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mu,s)}function Bg(i){switch(i){case 5126:return vg;case 35664:return yg;case 35665:return Mg;case 35666:return bg;case 35674:return Sg;case 35675:return Tg;case 35676:return wg;case 5124:case 35670:return Eg;case 35667:case 35671:return Ag;case 35668:case 35672:return Rg;case 35669:case 35673:return Cg;case 5125:return Pg;case 36294:return Ig;case 36295:return Lg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Fg;case 36289:case 36303:case 36311:case 36292:return kg}}function Og(i,e){i.uniform1fv(this.addr,e)}function zg(i,e){const t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function Gg(i,e){const t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function Vg(i,e){const t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function Hg(i,e){const t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wg(i,e){const t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xg(i,e){const t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qg(i,e){i.uniform1iv(this.addr,e)}function jg(i,e){i.uniform2iv(this.addr,e)}function Zg(i,e){i.uniform3iv(this.addr,e)}function $g(i,e){i.uniform4iv(this.addr,e)}function Yg(i,e){i.uniform1uiv(this.addr,e)}function Kg(i,e){i.uniform2uiv(this.addr,e)}function Qg(i,e){i.uniform3uiv(this.addr,e)}function Jg(i,e){i.uniform4uiv(this.addr,e)}function e0(i,e,t){const n=this.cache,s=e.length,r=Ea(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||fu,r[a])}function t0(i,e,t){const n=this.cache,s=e.length,r=Ea(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||gu,r[a])}function n0(i,e,t){const n=this.cache,s=e.length,r=Ea(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||_u,r[a])}function i0(i,e,t){const n=this.cache,s=e.length,r=Ea(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||mu,r[a])}function s0(i){switch(i){case 5126:return Og;case 35664:return zg;case 35665:return Gg;case 35666:return Vg;case 35674:return Hg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return jg;case 35668:case 35672:return Zg;case 35669:case 35673:return $g;case 5125:return Yg;case 36294:return Kg;case 36295:return Qg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}class r0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bg(t.type)}}class a0{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s0(t.type)}}class o0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Ko=/(\w+)(\])?(\[|\.)?/g;function Su(i,e){i.seq.push(e),i.map[e.id]=e}function l0(i,e,t){const n=i.name,s=n.length;for(Ko.lastIndex=0;;){const r=Ko.exec(n),a=Ko.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Su(t,c===void 0?new r0(o,i,e):new a0(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new o0(o),Su(t,d)),t=d}}}class Aa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);l0(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Tu(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const c0=37297;let u0=0;function d0(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const wu=new $e;function h0(i){st._getMatrix(wu,st.workingColorSpace,i);const e=`mat3( ${wu.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Xr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Eu(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+d0(i.getShaderSource(e),a)}else return s}function f0(i,e){const t=h0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function p0(i,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ra=new C;function m0(){st.getLuminanceCoefficients(Ra);const i=Ra.x.toFixed(4),e=Ra.y.toFixed(4),t=Ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function _0(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function x0(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function br(i){return i!==""}function Au(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ru(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const v0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(v0,M0)}const y0=new Map;function M0(i,e){let t=Qe[e];if(t===void 0){const n=y0.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qo(t)}const b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(i){return i.replace(b0,S0)}function S0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function T0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function w0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function E0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case 302:e="ENVMAP_MODE_REFRACTION";break}return e}function A0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function R0(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function C0(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=T0(t),c=w0(t),u=E0(t),d=A0(t),h=R0(t),f=g0(t),g=_0(r),_=s.createProgram();let p,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(br).join(`
`),m.length>0&&(m+=`
`)):(p=[Pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),m=[Pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Qe.tonemapping_pars_fragment:"",t.toneMapping!==0?p0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,f0("linearToOutputTexel",t.outputColorSpace),m0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),a=Qo(a),a=Au(a,t),a=Ru(a,t),o=Qo(o),o=Au(o,t),o=Ru(o,t),a=Cu(a),o=Cu(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=v+p+a,x=v+m+o,E=Tu(s,s.VERTEX_SHADER,y),A=Tu(s,s.FRAGMENT_SHADER,x);s.attachShader(_,E),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(_).trim(),O=s.getShaderInfoLog(E).trim(),X=s.getShaderInfoLog(A).trim();let $=!0,k=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,A);else{const ne=Eu(s,E,"vertex"),D=Eu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+ne+`
`+D)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(O===""||X==="")&&(k=!1);k&&(I.diagnostics={runnable:$,programLog:N,vertexShader:{log:O,prefix:p},fragmentShader:{log:X,prefix:m}})}s.deleteShader(E),s.deleteShader(A),P=new Aa(s,_),T=x0(s,_)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,c0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=u0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=A,this}let P0=0;class I0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new L0(e),t.set(e,n)),n}}class L0{constructor(e){this.id=P0++,this.code=e,this.usedTimes=0}}function D0(i,e,t,n,s,r,a){const o=new dc,l=new I0,c=new Set,u=[],d=s.logarithmicDepthBuffer,h=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return c.add(T),T===0?"uv":`uv${T}`}function p(T,b,I,N,O){const X=N.fog,$=O.geometry,k=T.isMeshStandardMaterial?N.environment:null,ne=(T.isMeshStandardMaterial?t:e).get(T.envMap||k),D=ne&&ne.mapping===306?ne.image.height:null,G=g[T.type];T.precision!==null&&(f=s.getMaxPrecision(T.precision),f!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",f,"instead."));const V=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Z=V!==void 0?V.length:0;let ie=0;$.morphAttributes.position!==void 0&&(ie=1),$.morphAttributes.normal!==void 0&&(ie=2),$.morphAttributes.color!==void 0&&(ie=3);let oe,z,W,K;if(G){const St=Qn[G];oe=St.vertexShader,z=St.fragmentShader}else oe=T.vertexShader,z=T.fragmentShader,l.update(T),W=l.getVertexShaderID(T),K=l.getFragmentShaderID(T);const J=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Ie=O.isInstancedMesh===!0,De=O.isBatchedMesh===!0,He=!!T.map,et=!!T.matcap,wt=!!ne,L=!!T.aoMap,At=!!T.lightMap,je=!!T.bumpMap,Ze=!!T.normalMap,we=!!T.displacementMap,pt=!!T.emissiveMap,Ee=!!T.metalnessMap,w=!!T.roughnessMap,M=T.anisotropy>0,H=T.clearcoat>0,ee=T.dispersion>0,se=T.iridescence>0,Q=T.sheen>0,Ce=T.transmission>0,pe=M&&!!T.anisotropyMap,ye=H&&!!T.clearcoatMap,ot=H&&!!T.clearcoatNormalMap,ce=H&&!!T.clearcoatRoughnessMap,be=se&&!!T.iridescenceMap,Be=se&&!!T.iridescenceThicknessMap,We=Q&&!!T.sheenColorMap,Se=Q&&!!T.sheenRoughnessMap,rt=!!T.specularMap,Je=!!T.specularColorMap,It=!!T.specularIntensityMap,U=Ce&&!!T.transmissionMap,he=Ce&&!!T.thicknessMap,Y=!!T.gradientMap,te=!!T.alphaMap,_e=T.alphaTest>0,me=!!T.alphaHash,Ke=!!T.extensions;let Gt=0;T.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Gt=i.toneMapping);const ln={shaderID:G,shaderType:T.type,shaderName:T.name,vertexShader:oe,fragmentShader:z,defines:T.defines,customVertexShaderID:W,customFragmentShaderID:K,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:f,batching:De,batchingColor:De&&O._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&O.instanceColor!==null,instancingMorph:Ie&&O.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:cn,alphaToCoverage:!!T.alphaToCoverage,map:He,matcap:et,envMap:wt,envMapMode:wt&&ne.mapping,envMapCubeUVHeight:D,aoMap:L,lightMap:At,bumpMap:je,normalMap:Ze,displacementMap:h&&we,emissiveMap:pt,normalMapObjectSpace:Ze&&T.normalMapType===1,normalMapTangentSpace:Ze&&T.normalMapType===0,metalnessMap:Ee,roughnessMap:w,anisotropy:M,anisotropyMap:pe,clearcoat:H,clearcoatMap:ye,clearcoatNormalMap:ot,clearcoatRoughnessMap:ce,dispersion:ee,iridescence:se,iridescenceMap:be,iridescenceThicknessMap:Be,sheen:Q,sheenColorMap:We,sheenRoughnessMap:Se,specularMap:rt,specularColorMap:Je,specularIntensityMap:It,transmission:Ce,transmissionMap:U,thicknessMap:he,gradientMap:Y,opaque:T.transparent===!1&&T.blending===1&&T.alphaToCoverage===!1,alphaMap:te,alphaTest:_e,alphaHash:me,combine:T.combine,mapUv:He&&_(T.map.channel),aoMapUv:L&&_(T.aoMap.channel),lightMapUv:At&&_(T.lightMap.channel),bumpMapUv:je&&_(T.bumpMap.channel),normalMapUv:Ze&&_(T.normalMap.channel),displacementMapUv:we&&_(T.displacementMap.channel),emissiveMapUv:pt&&_(T.emissiveMap.channel),metalnessMapUv:Ee&&_(T.metalnessMap.channel),roughnessMapUv:w&&_(T.roughnessMap.channel),anisotropyMapUv:pe&&_(T.anisotropyMap.channel),clearcoatMapUv:ye&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:ot&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:We&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:Se&&_(T.sheenRoughnessMap.channel),specularMapUv:rt&&_(T.specularMap.channel),specularColorMapUv:Je&&_(T.specularColorMap.channel),specularIntensityMapUv:It&&_(T.specularIntensityMap.channel),transmissionMapUv:U&&_(T.transmissionMap.channel),thicknessMapUv:he&&_(T.thicknessMap.channel),alphaMapUv:te&&_(T.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ze||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(He||te),fog:!!X,useFog:T.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:le,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:He&&T.map.isVideoTexture===!0&&st.getTransfer(T.map.colorSpace)===vt,decodeVideoTextureEmissive:pt&&T.emissiveMap.isVideoTexture===!0&&st.getTransfer(T.emissiveMap.colorSpace)===vt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===2,flipSided:T.side===1,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ke&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&T.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ln.vertexUv1s=c.has(1),ln.vertexUv2s=c.has(2),ln.vertexUv3s=c.has(3),c.clear(),ln}function m(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const I in T.defines)b.push(I),b.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(v(b,T),y(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function v(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function y(T,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),T.push(o.mask)}function x(T){const b=g[T.type];let I;if(b){const N=Qn[b];I=mr.clone(N.uniforms)}else I=T.uniforms;return I}function E(T,b){let I;for(let N=0,O=u.length;N<O;N++){const X=u[N];if(X.cacheKey===b){I=X,++I.usedTimes;break}}return I===void 0&&(I=new C0(i,b,T,r),u.push(I)),I}function A(T){if(--T.usedTimes===0){const b=u.indexOf(T);u[b]=u[u.length-1],u.pop(),T.destroy()}}function R(T){l.remove(T)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:E,releaseProgram:A,releaseShaderCache:R,programs:u,dispose:P}}function N0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function U0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Iu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lu(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d,h,f,g,_,p){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:h,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:p},i[e]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=d.renderOrder,m.z=_,m.group=p),e++,m}function o(d,h,f,g,_,p){const m=a(d,h,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(d,h,f,g,_,p){const m=a(d,h,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,h){t.length>1&&t.sort(d||U0),n.length>1&&n.sort(h||Iu),s.length>1&&s.sort(h||Iu)}function u(){for(let d=e,h=i.length;d<h;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function F0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Lu,i.set(n,[a])):s>=r.length?(a=new Lu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function k0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new ge};break;case"SpotLight":t={position:new C,direction:new C,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":t={color:new ge,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function B0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let O0=0;function z0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G0(i){const e=new k0,t=B0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,r=new Ue,a=new Ue;function o(c){let u=0,d=0,h=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,v=0,y=0,x=0,E=0,A=0,R=0;c.sort(z0);for(let T=0,b=c.length;T<b;T++){const I=c[T],N=I.color,O=I.intensity,X=I.distance,$=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=N.r*O,d+=N.g*O,h+=N.b*O;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],O);R++}else if(I.isDirectionalLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ne=I.shadow,D=t.get(I);D.shadowIntensity=ne.intensity,D.shadowBias=ne.bias,D.shadowNormalBias=ne.normalBias,D.shadowRadius=ne.radius,D.shadowMapSize=ne.mapSize,n.directionalShadow[f]=D,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=I.shadow.matrix,v++}n.directional[f]=k,f++}else if(I.isSpotLight){const k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(N).multiplyScalar(O),k.distance=X,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[_]=k;const ne=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,ne.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[_]=ne.matrix,I.castShadow){const D=t.get(I);D.shadowIntensity=ne.intensity,D.shadowBias=ne.bias,D.shadowNormalBias=ne.normalBias,D.shadowRadius=ne.radius,D.shadowMapSize=ne.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=$,x++}_++}else if(I.isRectAreaLight){const k=e.get(I);k.color.copy(N).multiplyScalar(O),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=k,p++}else if(I.isPointLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){const ne=I.shadow,D=t.get(I);D.shadowIntensity=ne.intensity,D.shadowBias=ne.bias,D.shadowNormalBias=ne.normalBias,D.shadowRadius=ne.radius,D.shadowMapSize=ne.mapSize,D.shadowCameraNear=ne.camera.near,D.shadowCameraFar=ne.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=k,g++}else if(I.isHemisphereLight){const k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(O),k.groundColor.copy(I.groundColor).multiplyScalar(O),n.hemi[m]=k,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;const P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==v||P.numPointShadows!==y||P.numSpotShadows!==x||P.numSpotMaps!==E||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+E-A,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=v,P.numPointShadows=y,P.numSpotShadows=x,P.numSpotMaps=E,P.numLightProbes=R,n.version=O0++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0;const p=u.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){const y=c[m];if(y.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(y.isSpotLight){const x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const x=n.point[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function Du(i){const e=new G0(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function V0(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Du(i),e.set(s,[o])):r>=a.length?(o=new Du(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const H0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W0=`uniform sampler2D shadow_pass;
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
}`;function X0(i,e,t){let n=new Do;const s=new ze,r=new ze,a=new ft,o=new Mf({depthPacking:3201}),l=new bf,c={},u=t.maxTextureSize,d={0:1,1:0,2:2},h=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:H0,fragmentShader:W0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new en;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Dt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let m=this.type;this.render=function(A,R,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const T=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),N=i.state;N.setBlending(0),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const O=m!==3&&this.type===3,X=m===3&&this.type!==3;for(let $=0,k=A.length;$<k;$++){const ne=A[$],D=ne.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const G=D.getFrameExtents();if(s.multiply(G),r.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,D.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,D.mapSize.y=r.y)),D.map===null||O===!0||X===!0){const Z=this.type!==3?{minFilter:1003,magFilter:1003}:{};D.map!==null&&D.map.dispose(),D.map=new On(s.x,s.y,Z),D.map.texture.name=ne.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const V=D.getViewportCount();for(let Z=0;Z<V;Z++){const ie=D.getViewport(Z);a.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),N.viewport(a),D.updateMatrices(ne,Z),n=D.getFrustum(),x(R,P,D.camera,ne,this.type)}D.isPointLightShadow!==!0&&this.type===3&&v(D,P),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(T,b,I)};function v(A,R){const P=e.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new On(s.x,s.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,P,h,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,P,f,_,null)}function y(A,R,P,T){let b=null;const I=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)b=I;else if(b=P.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const N=b.uuid,O=R.uuid;let X=c[N];X===void 0&&(X={},c[N]=X);let $=X[O];$===void 0&&($=b.clone(),X[O]=$,R.addEventListener("dispose",E)),b=$}if(b.visible=R.visible,b.wireframe=R.wireframe,T===3?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const N=i.properties.get(b);N.light=P}return b}function x(A,R,P,T,b){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const O=e.update(A),X=A.material;if(Array.isArray(X)){const $=O.groups;for(let k=0,ne=$.length;k<ne;k++){const D=$[k],G=X[D.materialIndex];if(G&&G.visible){const V=y(A,G,T,b);A.onBeforeShadow(i,A,R,P,O,V,D),i.renderBufferDirect(P,null,O,V,A,D),A.onAfterShadow(i,A,R,P,O,V,D)}}}else if(X.visible){const $=y(A,X,T,b);A.onBeforeShadow(i,A,R,P,O,$,null),i.renderBufferDirect(P,null,O,$,A,null),A.onAfterShadow(i,A,R,P,O,$,null)}}const N=A.children;for(let O=0,X=N.length;O<X;O++)x(N[O],R,P,T,b)}function E(A){A.target.removeEventListener("dispose",E);for(const P in c){const T=c[P],b=A.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const q0={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function j0(i,e){function t(){let U=!1;const he=new ft;let Y=null;const te=new ft(0,0,0,0);return{setMask:function(_e){Y!==_e&&!U&&(i.colorMask(_e,_e,_e,_e),Y=_e)},setLocked:function(_e){U=_e},setClear:function(_e,me,Ke,Gt,ln){ln===!0&&(_e*=Gt,me*=Gt,Ke*=Gt),he.set(_e,me,Ke,Gt),te.equals(he)===!1&&(i.clearColor(_e,me,Ke,Gt),te.copy(he))},reset:function(){U=!1,Y=null,te.set(-1,0,0,0)}}}function n(){let U=!1,he=!1,Y=null,te=null,_e=null;return{setReversed:function(me){if(he!==me){const Ke=e.get("EXT_clip_control");he?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);const Gt=_e;_e=null,this.setClear(Gt)}he=me},getReversed:function(){return he},setTest:function(me){me?J(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(me){Y!==me&&!U&&(i.depthMask(me),Y=me)},setFunc:function(me){if(he&&(me=q0[me]),te!==me){switch(me){case 0:i.depthFunc(i.NEVER);break;case 1:i.depthFunc(i.ALWAYS);break;case 2:i.depthFunc(i.LESS);break;case 3:i.depthFunc(i.LEQUAL);break;case 4:i.depthFunc(i.EQUAL);break;case 5:i.depthFunc(i.GEQUAL);break;case 6:i.depthFunc(i.GREATER);break;case 7:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=me}},setLocked:function(me){U=me},setClear:function(me){_e!==me&&(he&&(me=1-me),i.clearDepth(me),_e=me)},reset:function(){U=!1,Y=null,te=null,_e=null,he=!1}}}function s(){let U=!1,he=null,Y=null,te=null,_e=null,me=null,Ke=null,Gt=null,ln=null;return{setTest:function(St){U||(St?J(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(St){he!==St&&!U&&(i.stencilMask(St),he=St)},setFunc:function(St,Xn,wi){(Y!==St||te!==Xn||_e!==wi)&&(i.stencilFunc(St,Xn,wi),Y=St,te=Xn,_e=wi)},setOp:function(St,Xn,wi){(me!==St||Ke!==Xn||Gt!==wi)&&(i.stencilOp(St,Xn,wi),me=St,Ke=Xn,Gt=wi)},setLocked:function(St){U=St},setClear:function(St){ln!==St&&(i.clearStencil(St),ln=St)},reset:function(){U=!1,he=null,Y=null,te=null,_e=null,me=null,Ke=null,Gt=null,ln=null}}}const r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,f=[],g=null,_=!1,p=null,m=null,v=null,y=null,x=null,E=null,A=null,R=new ge(0,0,0),P=0,T=!1,b=null,I=null,N=null,O=null,X=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,ne=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(D)[1]),k=ne>=1):D.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),k=ne>=2);let G=null,V={};const Z=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),oe=new ft().fromArray(Z),z=new ft().fromArray(ie);function W(U,he,Y,te){const _e=new Uint8Array(4),me=i.createTexture();i.bindTexture(U,me),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<Y;Ke++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(he+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return me}const K={};K[i.TEXTURE_2D]=W(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=W(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=W(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=W(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),J(i.DEPTH_TEST),a.setFunc(3),je(!1),Ze(1),J(i.CULL_FACE),L(0);function J(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function le(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function Ie(U,he){return d[U]!==he?(i.bindFramebuffer(U,he),d[U]=he,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=he),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=he),!0):!1}function De(U,he){let Y=f,te=!1;if(U){Y=h.get(he),Y===void 0&&(Y=[],h.set(he,Y));const _e=U.textures;if(Y.length!==_e.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Ke=_e.length;me<Ke;me++)Y[me]=i.COLOR_ATTACHMENT0+me;Y.length=_e.length,te=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,te=!0);te&&i.drawBuffers(Y)}function He(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const et={100:i.FUNC_ADD,101:i.FUNC_SUBTRACT,102:i.FUNC_REVERSE_SUBTRACT};et[103]=i.MIN,et[104]=i.MAX;const wt={200:i.ZERO,201:i.ONE,202:i.SRC_COLOR,204:i.SRC_ALPHA,210:i.SRC_ALPHA_SATURATE,208:i.DST_COLOR,206:i.DST_ALPHA,203:i.ONE_MINUS_SRC_COLOR,205:i.ONE_MINUS_SRC_ALPHA,209:i.ONE_MINUS_DST_COLOR,207:i.ONE_MINUS_DST_ALPHA,211:i.CONSTANT_COLOR,212:i.ONE_MINUS_CONSTANT_COLOR,213:i.CONSTANT_ALPHA,214:i.ONE_MINUS_CONSTANT_ALPHA};function L(U,he,Y,te,_e,me,Ke,Gt,ln,St){if(U===0){_===!0&&(le(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),U!==5){if(U!==p||St!==T){if((m!==100||x!==100)&&(i.blendEquation(i.FUNC_ADD),m=100,x=100),St)switch(U){case 1:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.ONE,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case 1:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case 2:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case 3:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case 4:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}v=null,y=null,E=null,A=null,R.set(0,0,0),P=0,p=U,T=St}return}_e=_e||he,me=me||Y,Ke=Ke||te,(he!==m||_e!==x)&&(i.blendEquationSeparate(et[he],et[_e]),m=he,x=_e),(Y!==v||te!==y||me!==E||Ke!==A)&&(i.blendFuncSeparate(wt[Y],wt[te],wt[me],wt[Ke]),v=Y,y=te,E=me,A=Ke),(Gt.equals(R)===!1||ln!==P)&&(i.blendColor(Gt.r,Gt.g,Gt.b,ln),R.copy(Gt),P=ln),p=U,T=!1}function At(U,he){U.side===2?le(i.CULL_FACE):J(i.CULL_FACE);let Y=U.side===1;he&&(Y=!Y),je(Y),U.blending===1&&U.transparent===!1?L(0):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const te=U.stencilWrite;o.setTest(te),te&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),pt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function je(U){b!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),b=U)}function Ze(U){U!==0?(J(i.CULL_FACE),U!==I&&(U===1?i.cullFace(i.BACK):U===2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),I=U}function we(U){U!==N&&(k&&i.lineWidth(U),N=U)}function pt(U,he,Y){U?(J(i.POLYGON_OFFSET_FILL),(O!==he||X!==Y)&&(i.polygonOffset(he,Y),O=he,X=Y)):le(i.POLYGON_OFFSET_FILL)}function Ee(U){U?J(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function w(U){U===void 0&&(U=i.TEXTURE0+$-1),G!==U&&(i.activeTexture(U),G=U)}function M(U,he,Y){Y===void 0&&(G===null?Y=i.TEXTURE0+$-1:Y=G);let te=V[Y];te===void 0&&(te={type:void 0,texture:void 0},V[Y]=te),(te.type!==U||te.texture!==he)&&(G!==Y&&(i.activeTexture(Y),G=Y),i.bindTexture(U,he||K[U]),te.type=U,te.texture=he)}function H(){const U=V[G];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(U){oe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),oe.copy(U))}function Se(U){z.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),z.copy(U))}function rt(U,he){let Y=c.get(he);Y===void 0&&(Y=new WeakMap,c.set(he,Y));let te=Y.get(U);te===void 0&&(te=i.getUniformBlockIndex(he,U.name),Y.set(U,te))}function Je(U,he){const te=c.get(he).get(U);l.get(he)!==te&&(i.uniformBlockBinding(he,te,U.__bindingPointIndex),l.set(he,te))}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},G=null,V={},d={},h=new WeakMap,f=[],g=null,_=!1,p=null,m=null,v=null,y=null,x=null,E=null,A=null,R=new ge(0,0,0),P=0,T=!1,b=null,I=null,N=null,O=null,X=null,oe.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:J,disable:le,bindFramebuffer:Ie,drawBuffers:De,useProgram:He,setBlending:L,setMaterial:At,setFlipSided:je,setCullFace:Ze,setLineWidth:we,setPolygonOffset:pt,setScissorTest:Ee,activeTexture:w,bindTexture:M,unbindTexture:H,compressedTexImage2D:ee,compressedTexImage3D:se,texImage2D:be,texImage3D:Be,updateUBOMapping:rt,uniformBlockBinding:Je,texStorage2D:ot,texStorage3D:ce,texSubImage2D:Q,texSubImage3D:Ce,compressedTexSubImage2D:pe,compressedTexSubImage3D:ye,scissor:We,viewport:Se,reset:It}}function Z0(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return f?new OffscreenCanvas(w,M):ur("canvas")}function _(w,M,H){let ee=1;const se=Ee(w);if((se.width>H||se.height>H)&&(ee=H/Math.max(se.width,se.height)),ee<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Q=Math.floor(ee*se.width),Ce=Math.floor(ee*se.height);d===void 0&&(d=g(Q,Ce));const pe=M?g(Q,Ce):d;return pe.width=Q,pe.height=Ce,pe.getContext("2d").drawImage(w,0,0,Q,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Q+"x"+Ce+")."),pe}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function p(w){return w.generateMipmaps}function m(w){i.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(w,M,H,ee,se=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=M;if(M===i.RED&&(H===i.FLOAT&&(Q=i.R32F),H===i.HALF_FLOAT&&(Q=i.R16F),H===i.UNSIGNED_BYTE&&(Q=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.R8UI),H===i.UNSIGNED_SHORT&&(Q=i.R16UI),H===i.UNSIGNED_INT&&(Q=i.R32UI),H===i.BYTE&&(Q=i.R8I),H===i.SHORT&&(Q=i.R16I),H===i.INT&&(Q=i.R32I)),M===i.RG&&(H===i.FLOAT&&(Q=i.RG32F),H===i.HALF_FLOAT&&(Q=i.RG16F),H===i.UNSIGNED_BYTE&&(Q=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RG8UI),H===i.UNSIGNED_SHORT&&(Q=i.RG16UI),H===i.UNSIGNED_INT&&(Q=i.RG32UI),H===i.BYTE&&(Q=i.RG8I),H===i.SHORT&&(Q=i.RG16I),H===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),H===i.UNSIGNED_INT&&(Q=i.RGB32UI),H===i.BYTE&&(Q=i.RGB8I),H===i.SHORT&&(Q=i.RGB16I),H===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),H===i.UNSIGNED_INT&&(Q=i.RGBA32UI),H===i.BYTE&&(Q=i.RGBA8I),H===i.SHORT&&(Q=i.RGBA16I),H===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),M===i.RGBA){const Ce=se?Xr:st.getTransfer(ee);H===i.FLOAT&&(Q=i.RGBA32F),H===i.HALF_FLOAT&&(Q=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Q=Ce===vt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(w,M){let H;return w?M===null||M===1014||M===1020?H=i.DEPTH24_STENCIL8:M===1015?H=i.DEPTH32F_STENCIL8:M===1012&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===1014||M===1020?H=i.DEPTH_COMPONENT24:M===1015?H=i.DEPTH_COMPONENT32F:M===1012&&(H=i.DEPTH_COMPONENT16),H}function E(w,M){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==1003&&w.minFilter!==1006?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function A(w){const M=w.target;M.removeEventListener("dispose",A),P(M),M.isVideoTexture&&u.delete(M)}function R(w){const M=w.target;M.removeEventListener("dispose",R),b(M)}function P(w){const M=n.get(w);if(M.__webglInit===void 0)return;const H=w.source,ee=h.get(H);if(ee){const se=ee[M.__cacheKey];se.usedTimes--,se.usedTimes===0&&T(w),Object.keys(ee).length===0&&h.delete(H)}n.remove(w)}function T(w){const M=n.get(w);i.deleteTexture(M.__webglTexture);const H=w.source,ee=h.get(H);delete ee[M.__cacheKey],a.memory.textures--}function b(w){const M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let se=0;se<M.__webglFramebuffer[ee].length;se++)i.deleteFramebuffer(M.__webglFramebuffer[ee][se]);else i.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)i.deleteFramebuffer(M.__webglFramebuffer[ee]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=w.textures;for(let ee=0,se=H.length;ee<se;ee++){const Q=n.get(H[ee]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(H[ee])}n.remove(w)}let I=0;function N(){I=0}function O(){const w=I;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),I+=1,w}function X(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function $(w,M){const H=n.get(w);if(w.isVideoTexture&&we(w),w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){const ee=w.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(H,w,M);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function k(w,M){const H=n.get(w);if(w.version>0&&H.__version!==w.version){z(H,w,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function ne(w,M){const H=n.get(w);if(w.version>0&&H.__version!==w.version){z(H,w,M);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function D(w,M){const H=n.get(w);if(w.version>0&&H.__version!==w.version){W(H,w,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}const G={1e3:i.REPEAT,1001:i.CLAMP_TO_EDGE,1002:i.MIRRORED_REPEAT},V={1003:i.NEAREST,1004:i.NEAREST_MIPMAP_NEAREST,1005:i.NEAREST_MIPMAP_LINEAR,1006:i.LINEAR,1007:i.LINEAR_MIPMAP_NEAREST,1008:i.LINEAR_MIPMAP_LINEAR},Z={512:i.NEVER,519:i.ALWAYS,513:i.LESS,515:i.LEQUAL,514:i.EQUAL,518:i.GEQUAL,516:i.GREATER,517:i.NOTEQUAL};function ie(w,M){if(M.type===1015&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===1006||M.magFilter===1007||M.magFilter===1005||M.magFilter===1008||M.minFilter===1006||M.minFilter===1007||M.minFilter===1005||M.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,G[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,G[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,G[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,V[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,V[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Z[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===1003||M.minFilter!==1005&&M.minFilter!==1008||M.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function oe(w,M){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",A));const ee=M.source;let se=h.get(ee);se===void 0&&(se={},h.set(ee,se));const Q=X(M);if(Q!==w.__cacheKey){se[Q]===void 0&&(se[Q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),se[Q].usedTimes++;const Ce=se[w.__cacheKey];Ce!==void 0&&(se[w.__cacheKey].usedTimes--,Ce.usedTimes===0&&T(M)),w.__cacheKey=Q,w.__webglTexture=se[Q].texture}return H}function z(w,M,H){let ee=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ee=i.TEXTURE_3D);const se=oe(w,M),Q=M.source;t.bindTexture(ee,w.__webglTexture,i.TEXTURE0+H);const Ce=n.get(Q);if(Q.version!==Ce.__version||se===!0){t.activeTexture(i.TEXTURE0+H);const pe=st.getPrimaries(st.workingColorSpace),ye=M.colorSpace===""?null:st.getPrimaries(M.colorSpace),ot=M.colorSpace===""||pe===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let ce=_(M.image,!1,s.maxTextureSize);ce=pt(M,ce);const be=r.convert(M.format,M.colorSpace),Be=r.convert(M.type);let We=y(M.internalFormat,be,Be,M.colorSpace,M.isVideoTexture);ie(ee,M);let Se;const rt=M.mipmaps,Je=M.isVideoTexture!==!0,It=Ce.__version===void 0||se===!0,U=Q.dataReady,he=E(M,ce);if(M.isDepthTexture)We=x(M.format===1027,M.type),It&&(Je?t.texStorage2D(i.TEXTURE_2D,1,We,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,We,ce.width,ce.height,0,be,Be,null));else if(M.isDataTexture)if(rt.length>0){Je&&It&&t.texStorage2D(i.TEXTURE_2D,he,We,rt[0].width,rt[0].height);for(let Y=0,te=rt.length;Y<te;Y++)Se=rt[Y],Je?U&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,be,Be,Se.data):t.texImage2D(i.TEXTURE_2D,Y,We,Se.width,Se.height,0,be,Be,Se.data);M.generateMipmaps=!1}else Je?(It&&t.texStorage2D(i.TEXTURE_2D,he,We,ce.width,ce.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce.width,ce.height,be,Be,ce.data)):t.texImage2D(i.TEXTURE_2D,0,We,ce.width,ce.height,0,be,Be,ce.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Je&&It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,We,rt[0].width,rt[0].height,ce.depth);for(let Y=0,te=rt.length;Y<te;Y++)if(Se=rt[Y],M.format!==1023)if(be!==null)if(Je){if(U)if(M.layerUpdates.size>0){const _e=ru(Se.width,Se.height,M.format,M.type);for(const me of M.layerUpdates){const Ke=Se.data.subarray(me*_e/Se.data.BYTES_PER_ELEMENT,(me+1)*_e/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,me,Se.width,Se.height,1,be,Ke)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Se.width,Se.height,ce.depth,be,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,We,Se.width,Se.height,ce.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Se.width,Se.height,ce.depth,be,Be,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,We,Se.width,Se.height,ce.depth,0,be,Be,Se.data)}else{Je&&It&&t.texStorage2D(i.TEXTURE_2D,he,We,rt[0].width,rt[0].height);for(let Y=0,te=rt.length;Y<te;Y++)Se=rt[Y],M.format!==1023?be!==null?Je?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,We,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?U&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Se.width,Se.height,be,Be,Se.data):t.texImage2D(i.TEXTURE_2D,Y,We,Se.width,Se.height,0,be,Be,Se.data)}else if(M.isDataArrayTexture)if(Je){if(It&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,We,ce.width,ce.height,ce.depth),U)if(M.layerUpdates.size>0){const Y=ru(ce.width,ce.height,M.format,M.type);for(const te of M.layerUpdates){const _e=ce.data.subarray(te*Y/ce.data.BYTES_PER_ELEMENT,(te+1)*Y/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ce.width,ce.height,1,be,Be,_e)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,be,Be,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,ce.width,ce.height,ce.depth,0,be,Be,ce.data);else if(M.isData3DTexture)Je?(It&&t.texStorage3D(i.TEXTURE_3D,he,We,ce.width,ce.height,ce.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,be,Be,ce.data)):t.texImage3D(i.TEXTURE_3D,0,We,ce.width,ce.height,ce.depth,0,be,Be,ce.data);else if(M.isFramebufferTexture){if(It)if(Je)t.texStorage2D(i.TEXTURE_2D,he,We,ce.width,ce.height);else{let Y=ce.width,te=ce.height;for(let _e=0;_e<he;_e++)t.texImage2D(i.TEXTURE_2D,_e,We,Y,te,0,be,Be,null),Y>>=1,te>>=1}}else if(rt.length>0){if(Je&&It){const Y=Ee(rt[0]);t.texStorage2D(i.TEXTURE_2D,he,We,Y.width,Y.height)}for(let Y=0,te=rt.length;Y<te;Y++)Se=rt[Y],Je?U&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,be,Be,Se):t.texImage2D(i.TEXTURE_2D,Y,We,be,Be,Se);M.generateMipmaps=!1}else if(Je){if(It){const Y=Ee(ce);t.texStorage2D(i.TEXTURE_2D,he,We,Y.width,Y.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Be,ce)}else t.texImage2D(i.TEXTURE_2D,0,We,be,Be,ce);p(M)&&m(ee),Ce.__version=Q.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function W(w,M,H){if(M.image.length!==6)return;const ee=oe(w,M),se=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+H);const Q=n.get(se);if(se.version!==Q.__version||ee===!0){t.activeTexture(i.TEXTURE0+H);const Ce=st.getPrimaries(st.workingColorSpace),pe=M.colorSpace===""?null:st.getPrimaries(M.colorSpace),ye=M.colorSpace===""||Ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);const ot=M.isCompressedTexture||M.image[0].isCompressedTexture,ce=M.image[0]&&M.image[0].isDataTexture,be=[];for(let te=0;te<6;te++)!ot&&!ce?be[te]=_(M.image[te],!0,s.maxCubemapSize):be[te]=ce?M.image[te].image:M.image[te],be[te]=pt(M,be[te]);const Be=be[0],We=r.convert(M.format,M.colorSpace),Se=r.convert(M.type),rt=y(M.internalFormat,We,Se,M.colorSpace),Je=M.isVideoTexture!==!0,It=Q.__version===void 0||ee===!0,U=se.dataReady;let he=E(M,Be);ie(i.TEXTURE_CUBE_MAP,M);let Y;if(ot){Je&&It&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,rt,Be.width,Be.height);for(let te=0;te<6;te++){Y=be[te].mipmaps;for(let _e=0;_e<Y.length;_e++){const me=Y[_e];M.format!==1023?We!==null?Je?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,me.width,me.height,We,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,rt,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,0,0,me.width,me.height,We,Se,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e,rt,me.width,me.height,0,We,Se,me.data)}}}else{if(Y=M.mipmaps,Je&&It){Y.length>0&&he++;const te=Ee(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,rt,te.width,te.height)}for(let te=0;te<6;te++)if(ce){Je?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,be[te].width,be[te].height,We,Se,be[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,rt,be[te].width,be[te].height,0,We,Se,be[te].data);for(let _e=0;_e<Y.length;_e++){const Ke=Y[_e].image[te].image;Je?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,Ke.width,Ke.height,We,Se,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,rt,Ke.width,Ke.height,0,We,Se,Ke.data)}}else{Je?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,We,Se,be[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,rt,We,Se,be[te]);for(let _e=0;_e<Y.length;_e++){const me=Y[_e];Je?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,0,0,We,Se,me.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,_e+1,rt,We,Se,me.image[te])}}}p(M)&&m(i.TEXTURE_CUBE_MAP),Q.__version=se.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function K(w,M,H,ee,se,Q){const Ce=r.convert(H.format,H.colorSpace),pe=r.convert(H.type),ye=y(H.internalFormat,Ce,pe,H.colorSpace),ot=n.get(M),ce=n.get(H);if(ce.__renderTarget=M,!ot.__hasExternalTextures){const be=Math.max(1,M.width>>Q),Be=Math.max(1,M.height>>Q);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Q,ye,be,Be,M.depth,0,Ce,pe,null):t.texImage2D(se,Q,ye,be,Be,0,Ce,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Ze(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,se,ce.__webglTexture,0,je(M)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,se,ce.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(w,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){const ee=M.depthTexture,se=ee&&ee.isDepthTexture?ee.type:null,Q=x(M.stencilBuffer,se),Ce=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=je(M);Ze(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Q,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,w)}else{const ee=M.textures;for(let se=0;se<ee.length;se++){const Q=ee[se],Ce=r.convert(Q.format,Q.colorSpace),pe=r.convert(Q.type),ye=y(Q.internalFormat,Ce,pe,Q.colorSpace),ot=je(M);H&&Ze(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,ye,M.width,M.height):Ze(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,ye,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ye,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(M.depthTexture);ee.__renderTarget=M,(!ee.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$(M.depthTexture,0);const se=ee.__webglTexture,Q=je(M);if(M.depthTexture.format===1026)Ze(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(M.depthTexture.format===1027)Ze(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ie(w){const M=n.get(w),H=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const ee=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ee){const se=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ee.removeEventListener("dispose",se)};ee.addEventListener("dispose",se),M.__depthDisposeCallback=se}M.__boundDepthTexture=ee}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");le(M.__webglFramebuffer,w)}else if(H){M.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ee]),M.__webglDepthbuffer[ee]===void 0)M.__webglDepthbuffer[ee]=i.createRenderbuffer(),J(M.__webglDepthbuffer[ee],w,!1);else{const se=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),J(M.__webglDepthbuffer,w,!1);else{const ee=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(w,M,H){const ee=n.get(w);M!==void 0&&K(ee.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Ie(w)}function He(w){const M=w.texture,H=n.get(w),ee=n.get(M);w.addEventListener("dispose",R);const se=w.textures,Q=w.isWebGLCubeRenderTarget===!0,Ce=se.length>1;if(Ce||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=M.version,a.memory.textures++),Q){H.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[pe]=[];for(let ye=0;ye<M.mipmaps.length;ye++)H.__webglFramebuffer[pe][ye]=i.createFramebuffer()}else H.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)H.__webglFramebuffer[pe]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let pe=0,ye=se.length;pe<ye;pe++){const ot=n.get(se[pe]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Ze(w)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pe=0;pe<se.length;pe++){const ye=se[pe];H.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[pe]);const ot=r.convert(ye.format,ye.colorSpace),ce=r.convert(ye.type),be=y(ye.internalFormat,ot,ce,ye.colorSpace,w.isXRRenderTarget===!0),Be=je(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,be,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,H.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),J(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),ie(i.TEXTURE_CUBE_MAP,M);for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0)for(let ye=0;ye<M.mipmaps.length;ye++)K(H.__webglFramebuffer[pe][ye],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ye);else K(H.__webglFramebuffer[pe],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);p(M)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let pe=0,ye=se.length;pe<ye;pe++){const ot=se[pe],ce=n.get(ot);t.bindTexture(i.TEXTURE_2D,ce.__webglTexture),ie(i.TEXTURE_2D,ot),K(H.__webglFramebuffer,w,ot,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),p(ot)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ee.__webglTexture),ie(pe,M),M.mipmaps&&M.mipmaps.length>0)for(let ye=0;ye<M.mipmaps.length;ye++)K(H.__webglFramebuffer[ye],w,M,i.COLOR_ATTACHMENT0,pe,ye);else K(H.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,pe,0);p(M)&&m(pe),t.unbindTexture()}w.depthBuffer&&Ie(w)}function et(w){const M=w.textures;for(let H=0,ee=M.length;H<ee;H++){const se=M[H];if(p(se)){const Q=v(w),Ce=n.get(se).__webglTexture;t.bindTexture(Q,Ce),m(Q),t.unbindTexture()}}}const wt=[],L=[];function At(w){if(w.samples>0){if(Ze(w)===!1){const M=w.textures,H=w.width,ee=w.height;let se=i.COLOR_BUFFER_BIT;const Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(w),pe=M.length>1;if(pe)for(let ye=0;ye<M.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let ye=0;ye<M.length;ye++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[ye]);const ot=n.get(M[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,H,ee,0,0,H,ee,se,i.NEAREST),l===!0&&(wt.length=0,L.length=0,wt.push(i.COLOR_ATTACHMENT0+ye),w.depthBuffer&&w.resolveDepthBuffer===!1&&(wt.push(Q),L.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let ye=0;ye<M.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[ye]);const ot=n.get(M[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,ot,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function je(w){return Math.min(s.maxSamples,w.samples)}function Ze(w){const M=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function we(w){const M=a.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function pt(w,M){const H=w.colorSpace,ee=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==cn&&H!==""&&(st.getTransfer(H)===vt?(ee!==1023||se!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function Ee(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=N,this.setTexture2D=$,this.setTexture2DArray=k,this.setTexture3D=ne,this.setTextureCube=D,this.rebindTextures=De,this.setupRenderTarget=He,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=K,this.useMultisampledRTT=Ze}function $0(i,e){function t(n,s=""){let r;const a=st.getTransfer(s);if(n===1009)return i.UNSIGNED_BYTE;if(n===1017)return i.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return i.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return i.BYTE;if(n===1011)return i.SHORT;if(n===1012)return i.UNSIGNED_SHORT;if(n===1013)return i.INT;if(n===1014)return i.UNSIGNED_INT;if(n===1015)return i.FLOAT;if(n===1016)return i.HALF_FLOAT;if(n===1021)return i.ALPHA;if(n===1022)return i.RGB;if(n===1023)return i.RGBA;if(n===1024)return i.LUMINANCE;if(n===1025)return i.LUMINANCE_ALPHA;if(n===1026)return i.DEPTH_COMPONENT;if(n===1027)return i.DEPTH_STENCIL;if(n===1028)return i.RED;if(n===1029)return i.RED_INTEGER;if(n===1030)return i.RG;if(n===1031)return i.RG_INTEGER;if(n===1033)return i.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Y0={type:"move"};class Jo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const K0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q0=`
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

}`;class J0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new $t,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new tn({vertexShader:K0,fragmentShader:Q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Dt(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class e_ extends qi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null;const _=new J0,p=t.getContextAttributes();let m=null,v=null;const y=[],x=[],E=new ze;let A=null;const R=new dn;R.viewport=new ft;const P=new dn;P.viewport=new ft;const T=[R,P],b=new Gf;let I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let W=y[z];return W===void 0&&(W=new Jo,y[z]=W),W.getTargetRaySpace()},this.getControllerGrip=function(z){let W=y[z];return W===void 0&&(W=new Jo,y[z]=W),W.getGripSpace()},this.getHand=function(z){let W=y[z];return W===void 0&&(W=new Jo,y[z]=W),W.getHandSpace()};function O(z){const W=x.indexOf(z.inputSource);if(W===-1)return;const K=y[W];K!==void 0&&(K.update(z.inputSource,z.frame,c||a),K.dispatchEvent({type:z.type,data:z.inputSource}))}function X(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",$);for(let z=0;z<y.length;z++){const W=x[z];W!==null&&(x[z]=null,y[z].disconnect(W))}I=null,N=null,_.reset(),e.setRenderTarget(m),f=null,h=null,d=null,s=null,v=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",X),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let K=null,J=null,le=null;p.depth&&(le=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=p.stencil?1027:1026,J=p.stencil?1020:1014);const Ie={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};d=new XRWebGLBinding(s,t),h=d.createProjectionLayer(Ie),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new On(h.textureWidth,h.textureHeight,{format:1023,type:1009,depthTexture:new jc(h.textureWidth,h.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}else{const K={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,K),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new On(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(z){for(let W=0;W<z.removed.length;W++){const K=z.removed[W],J=x.indexOf(K);J>=0&&(x[J]=null,y[J].disconnect(K))}for(let W=0;W<z.added.length;W++){const K=z.added[W];let J=x.indexOf(K);if(J===-1){for(let Ie=0;Ie<y.length;Ie++)if(Ie>=x.length){x.push(K),J=Ie;break}else if(x[Ie]===null){x[Ie]=K,J=Ie;break}if(J===-1)break}const le=y[J];le&&le.connect(K)}}const k=new C,ne=new C;function D(z,W,K){k.setFromMatrixPosition(W.matrixWorld),ne.setFromMatrixPosition(K.matrixWorld);const J=k.distanceTo(ne),le=W.projectionMatrix.elements,Ie=K.projectionMatrix.elements,De=le[14]/(le[10]-1),He=le[14]/(le[10]+1),et=(le[9]+1)/le[5],wt=(le[9]-1)/le[5],L=(le[8]-1)/le[0],At=(Ie[8]+1)/Ie[0],je=De*L,Ze=De*At,we=J/(-L+At),pt=we*-L;if(W.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(pt),z.translateZ(we),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),le[10]===-1)z.projectionMatrix.copy(W.projectionMatrix),z.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const Ee=De+we,w=He+we,M=je-pt,H=Ze+(J-pt),ee=et*He/w*Ee,se=wt*He/w*Ee;z.projectionMatrix.makePerspective(M,H,ee,se,Ee,w),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function G(z,W){W===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(W.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let W=z.near,K=z.far;_.texture!==null&&(_.depthNear>0&&(W=_.depthNear),_.depthFar>0&&(K=_.depthFar)),b.near=P.near=R.near=W,b.far=P.far=R.far=K,(I!==b.near||N!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,N=b.far),R.layers.mask=z.layers.mask|2,P.layers.mask=z.layers.mask|4,b.layers.mask=R.layers.mask|P.layers.mask;const J=z.parent,le=b.cameras;G(b,J);for(let Ie=0;Ie<le.length;Ie++)G(le[Ie],J);le.length===2?D(b,R,P):b.projectionMatrix.copy(R.projectionMatrix),V(z,b,J)};function V(z,W,K){K===null?z.matrix.copy(W.matrixWorld):(z.matrix.copy(K.matrixWorld),z.matrix.invert(),z.matrix.multiply(W.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(W.projectionMatrix),z.projectionMatrixInverse.copy(W.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=gs*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(z){l=z,h!==null&&(h.fixedFoveation=z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let Z=null;function ie(z,W){if(u=W.getViewerPose(c||a),g=W,u!==null){const K=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let J=!1;K.length!==b.cameras.length&&(b.cameras.length=0,J=!0);for(let Ie=0;Ie<K.length;Ie++){const De=K[Ie];let He=null;if(f!==null)He=f.getViewport(De);else{const wt=d.getViewSubImage(h,De);He=wt.viewport,Ie===0&&(e.setRenderTargetTextures(v,wt.colorTexture,h.ignoreDepthValues?void 0:wt.depthStencilTexture),e.setRenderTarget(v))}let et=T[Ie];et===void 0&&(et=new dn,et.layers.enable(Ie),et.viewport=new ft,T[Ie]=et),et.matrix.fromArray(De.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(De.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(He.x,He.y,He.width,He.height),Ie===0&&(b.matrix.copy(et.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),J===!0&&b.cameras.push(et)}const le=s.enabledFeatures;if(le&&le.includes("depth-sensing")){const Ie=d.getDepthInformation(K[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(e,Ie,s.renderState)}}for(let K=0;K<y.length;K++){const J=x[K],le=y[K];J!==null&&le!==void 0&&le.update(J,W,c||a)}Z&&Z(z,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),g=null}const oe=new au;oe.setAnimationLoop(ie),this.setAnimationLoop=function(z){Z=z},this.dispose=function(){}}}const ts=new Zn,t_=new Ue;function n_(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Tc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,v,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,v,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===1&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===1&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const v=e.get(m),y=v.envMap,x=v.envMapRotation;y&&(p.envMap.value=y,ts.copy(x),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),p.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(ts)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,v,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*v,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,v){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===1&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const v=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function i_(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){const x=y.program;n.uniformBlockBinding(v,x)}function c(v,y){let x=s[v.id];x===void 0&&(g(v),x=u(v),s[v.id]=x,v.addEventListener("dispose",p));const E=y.program;n.updateUBOMapping(v,E);const A=e.render.frame;r[v.id]!==A&&(h(v),r[v.id]=A)}function u(v){const y=d();v.__bindingPointIndex=y;const x=i.createBuffer(),E=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,E,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(v){const y=s[v.id],x=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,R=x.length;A<R;A++){const P=Array.isArray(x[A])?x[A]:[x[A]];for(let T=0,b=P.length;T<b;T++){const I=P[T];if(f(I,A,T,E)===!0){const N=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let X=0;for(let $=0;$<O.length;$++){const k=O[$],ne=_(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,N+X,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,X),X+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(v,y,x,E){const A=v.value,R=y+"_"+x;if(E[R]===void 0)return typeof A=="number"||typeof A=="boolean"?E[R]=A:E[R]=A.clone(),!0;{const P=E[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return E[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(v){const y=v.uniforms;let x=0;const E=16;for(let R=0,P=y.length;R<P;R++){const T=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,I=T.length;b<I;b++){const N=T[b],O=Array.isArray(N.value)?N.value:[N.value];for(let X=0,$=O.length;X<$;X++){const k=O[X],ne=_(k),D=x%E,G=D%ne.boundary,V=D+G;x+=G,V!==0&&E-V<ne.storage&&(x+=E-V),N.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=x,x+=ne.storage}}}const A=x%E;return A>0&&(x+=E-A),v.__size=x,v.__cache={},this}function _(v){const y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function p(v){const y=v.target;y.removeEventListener("dispose",p);const x=a.indexOf(y.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}class s_{constructor(e={}){const{canvas:t=Bh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Et,this.toneMapping=0,this.toneMappingExposure=1;const x=this;let E=!1,A=0,R=0,P=null,T=-1,b=null;const I=new ft,N=new ft;let O=null;const X=new ge(0);let $=0,k=t.width,ne=t.height,D=1,G=null,V=null;const Z=new ft(0,0,k,ne),ie=new ft(0,0,k,ne);let oe=!1;const z=new Do;let W=!1,K=!1;this.transmissionResolutionScale=1;const J=new Ue,le=new Ue,Ie=new C,De=new ft,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let et=!1;function wt(){return P===null?D:1}let L=n;function At(S,F){return t.getContext(S,F)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r172"),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",me,!1),L===null){const F="webgl2";if(L=At(F,S),L===null)throw At(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let je,Ze,we,pt,Ee,w,M,H,ee,se,Q,Ce,pe,ye,ot,ce,be,Be,We,Se,rt,Je,It,U;function he(){je=new fg(L),je.init(),Je=new $0(L,je),Ze=new og(L,je,e,Je),we=new j0(L,je),Ze.reverseDepthBuffer&&h&&we.buffers.depth.setReversed(!0),pt=new gg(L),Ee=new N0,w=new Z0(L,je,we,Ee,Ze,Je,pt),M=new cg(x),H=new hg(x),ee=new ip(L),It=new rg(L,ee),se=new pg(L,ee,pt,It),Q=new xg(L,se,ee,pt),We=new _g(L,Ze,w),ce=new lg(Ee),Ce=new D0(x,M,H,je,Ze,It,ce),pe=new n_(x,Ee),ye=new F0,ot=new V0(je),Be=new sg(x,M,H,we,Q,f,l),be=new X0(x,Q,Ze),U=new i_(L,pt,Ze,we),Se=new ag(L,je,pt),rt=new mg(L,je,pt),pt.programs=Ce.programs,x.capabilities=Ze,x.extensions=je,x.properties=Ee,x.renderLists=ye,x.shadowMap=be,x.state=we,x.info=pt}he();const Y=new e_(x,L);this.xr=Y,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const S=je.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=je.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(S){S!==void 0&&(D=S,this.setSize(k,ne,!1))},this.getSize=function(S){return S.set(k,ne)},this.setSize=function(S,F,q=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=S,ne=F,t.width=Math.floor(S*D),t.height=Math.floor(F*D),q===!0&&(t.style.width=S+"px",t.style.height=F+"px"),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(k*D,ne*D).floor()},this.setDrawingBufferSize=function(S,F,q){k=S,ne=F,D=q,t.width=Math.floor(S*q),t.height=Math.floor(F*q),this.setViewport(0,0,S,F)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(Z)},this.setViewport=function(S,F,q,j){S.isVector4?Z.set(S.x,S.y,S.z,S.w):Z.set(S,F,q,j),we.viewport(I.copy(Z).multiplyScalar(D).round())},this.getScissor=function(S){return S.copy(ie)},this.setScissor=function(S,F,q,j){S.isVector4?ie.set(S.x,S.y,S.z,S.w):ie.set(S,F,q,j),we.scissor(N.copy(ie).multiplyScalar(D).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(S){we.setScissorTest(oe=S)},this.setOpaqueSort=function(S){G=S},this.setTransparentSort=function(S){V=S},this.getClearColor=function(S){return S.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(S=!0,F=!0,q=!0){let j=0;if(S){let B=!1;if(P!==null){const ae=P.texture.format;B=ae===1033||ae===1031||ae===1029}if(B){const ae=P.texture.type,fe=ae===1009||ae===1014||ae===1012||ae===1020||ae===1017||ae===1018,ve=Be.getClearColor(),Te=Be.getClearAlpha(),Xe=ve.r,qe=ve.g,Ne=ve.b;fe?(g[0]=Xe,g[1]=qe,g[2]=Ne,g[3]=Te,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Xe,_[1]=qe,_[2]=Ne,_[3]=Te,L.clearBufferiv(L.COLOR,0,_))}else j|=L.COLOR_BUFFER_BIT}F&&(j|=L.DEPTH_BUFFER_BIT),q&&(j|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Be.dispose(),ye.dispose(),ot.dispose(),Ee.dispose(),M.dispose(),H.dispose(),Q.dispose(),It.dispose(),U.dispose(),Ce.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ph),Y.removeEventListener("sessionend",mh),fs.stop()};function te(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const S=pt.autoReset,F=be.enabled,q=be.autoUpdate,j=be.needsUpdate,B=be.type;he(),pt.autoReset=S,be.enabled=F,be.autoUpdate=q,be.needsUpdate=j,be.type=B}function me(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ke(S){const F=S.target;F.removeEventListener("dispose",Ke),Gt(F)}function Gt(S){ln(S),Ee.remove(S)}function ln(S){const F=Ee.get(S).programs;F!==void 0&&(F.forEach(function(q){Ce.releaseProgram(q)}),S.isShaderMaterial&&Ce.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,q,j,B,ae){F===null&&(F=He);const fe=B.isMesh&&B.matrixWorld.determinant()<0,ve=ey(S,F,q,j,B);we.setMaterial(j,fe);let Te=q.index,Xe=1;if(j.wireframe===!0){if(Te=se.getWireframeAttribute(q),Te===void 0)return;Xe=2}const qe=q.drawRange,Ne=q.attributes.position;let lt=qe.start*Xe,_t=(qe.start+qe.count)*Xe;ae!==null&&(lt=Math.max(lt,ae.start*Xe),_t=Math.min(_t,(ae.start+ae.count)*Xe)),Te!==null?(lt=Math.max(lt,0),_t=Math.min(_t,Te.count)):Ne!=null&&(lt=Math.max(lt,0),_t=Math.min(_t,Ne.count));const Zt=_t-lt;if(Zt<0||Zt===1/0)return;It.setup(B,j,ve,q,Te);let Vt,ht=Se;if(Te!==null&&(Vt=ee.get(Te),ht=rt,ht.setIndex(Vt)),B.isMesh)j.wireframe===!0?(we.setLineWidth(j.wireframeLinewidth*wt()),ht.setMode(L.LINES)):ht.setMode(L.TRIANGLES);else if(B.isLine){let ke=j.linewidth;ke===void 0&&(ke=1),we.setLineWidth(ke*wt()),B.isLineSegments?ht.setMode(L.LINES):B.isLineLoop?ht.setMode(L.LINE_LOOP):ht.setMode(L.LINE_STRIP)}else B.isPoints?ht.setMode(L.POINTS):B.isSprite&&ht.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ht.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))ht.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const ke=B._multiDrawStarts,sn=B._multiDrawCounts,xt=B._multiDrawCount,qn=Te?ee.get(Te).bytesPerElement:1,ar=Ee.get(j).currentProgram.getUniforms();for(let En=0;En<xt;En++)ar.setValue(L,"_gl_DrawID",En),ht.render(ke[En]/qn,sn[En])}else if(B.isInstancedMesh)ht.renderInstances(lt,Zt,B.count);else if(q.isInstancedBufferGeometry){const ke=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,sn=Math.min(q.instanceCount,ke);ht.renderInstances(lt,Zt,sn)}else ht.render(lt,Zt)};function St(S,F,q){S.transparent===!0&&S.side===2&&S.forceSinglePass===!1?(S.side=1,S.needsUpdate=!0,ro(S,F,q),S.side=0,S.needsUpdate=!0,ro(S,F,q),S.side=2):ro(S,F,q)}this.compile=function(S,F,q=null){q===null&&(q=S),m=ot.get(q),m.init(F),y.push(m),q.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),S!==q&&S.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const j=new Set;return S.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ae=B.material;if(ae)if(Array.isArray(ae))for(let fe=0;fe<ae.length;fe++){const ve=ae[fe];St(ve,q,B),j.add(ve)}else St(ae,q,B),j.add(ae)}),y.pop(),m=null,j},this.compileAsync=function(S,F,q=null){const j=this.compile(S,F,q);return new Promise(B=>{function ae(){if(j.forEach(function(fe){Ee.get(fe).currentProgram.isReady()&&j.delete(fe)}),j.size===0){B(S);return}setTimeout(ae,10)}je.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Xn=null;function wi(S){Xn&&Xn(S)}function ph(){fs.stop()}function mh(){fs.start()}const fs=new au;fs.setAnimationLoop(wi),typeof self<"u"&&fs.setContext(self),this.setAnimationLoop=function(S){Xn=S,Y.setAnimationLoop(S),S===null?fs.stop():fs.start()},Y.addEventListener("sessionstart",ph),Y.addEventListener("sessionend",mh),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,F,P),m=ot.get(S,y.length),m.init(F),y.push(m),le.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),z.setFromProjectionMatrix(le),K=this.localClippingEnabled,W=ce.init(this.clippingPlanes,K),p=ye.get(S,v.length),p.init(),v.push(p),Y.enabled===!0&&Y.isPresenting===!0){const ae=x.xr.getDepthSensingMesh();ae!==null&&Kl(ae,F,-1/0,x.sortObjects)}Kl(S,F,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(G,V),et=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,et&&Be.addToRenderList(p,S),this.info.render.frame++,W===!0&&ce.beginShadows();const q=m.state.shadowsArray;be.render(q,S,F),W===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=p.opaque,B=p.transmissive;if(m.setupLights(),F.isArrayCamera){const ae=F.cameras;if(B.length>0)for(let fe=0,ve=ae.length;fe<ve;fe++){const Te=ae[fe];_h(j,B,S,Te)}et&&Be.render(S);for(let fe=0,ve=ae.length;fe<ve;fe++){const Te=ae[fe];gh(p,S,Te,Te.viewport)}}else B.length>0&&_h(j,B,S,F),et&&Be.render(S),gh(p,S,F);P!==null&&R===0&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,F),It.resetDefaultState(),T=-1,b=null,y.pop(),y.length>0?(m=y[y.length-1],W===!0&&ce.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Kl(S,F,q,j){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||z.intersectsSprite(S)){j&&De.setFromMatrixPosition(S.matrixWorld).applyMatrix4(le);const fe=Q.update(S),ve=S.material;ve.visible&&p.push(S,fe,ve,q,De.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||z.intersectsObject(S))){const fe=Q.update(S),ve=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),De.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),De.copy(fe.boundingSphere.center)),De.applyMatrix4(S.matrixWorld).applyMatrix4(le)),Array.isArray(ve)){const Te=fe.groups;for(let Xe=0,qe=Te.length;Xe<qe;Xe++){const Ne=Te[Xe],lt=ve[Ne.materialIndex];lt&&lt.visible&&p.push(S,fe,lt,q,De.z,Ne)}}else ve.visible&&p.push(S,fe,ve,q,De.z,null)}}const ae=S.children;for(let fe=0,ve=ae.length;fe<ve;fe++)Kl(ae[fe],F,q,j)}function gh(S,F,q,j){const B=S.opaque,ae=S.transmissive,fe=S.transparent;m.setupLightsView(q),W===!0&&ce.setGlobalState(x.clippingPlanes,q),j&&we.viewport(I.copy(j)),B.length>0&&so(B,F,q),ae.length>0&&so(ae,F,q),fe.length>0&&so(fe,F,q),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function _h(S,F,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new On(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ae=m.state.transmissionRenderTarget[j.id],fe=j.viewport||I;ae.setSize(fe.z*x.transmissionResolutionScale,fe.w*x.transmissionResolutionScale);const ve=x.getRenderTarget();x.setRenderTarget(ae),x.getClearColor(X),$=x.getClearAlpha(),$<1&&x.setClearColor(16777215,.5),x.clear(),et&&Be.render(q);const Te=x.toneMapping;x.toneMapping=0;const Xe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),W===!0&&ce.setGlobalState(x.clippingPlanes,j),so(S,q,j),w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae),je.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ne=0,lt=F.length;Ne<lt;Ne++){const _t=F[Ne],Zt=_t.object,Vt=_t.geometry,ht=_t.material,ke=_t.group;if(ht.side===2&&Zt.layers.test(j.layers)){const sn=ht.side;ht.side=1,ht.needsUpdate=!0,xh(Zt,q,j,Vt,ht,ke),ht.side=sn,ht.needsUpdate=!0,qe=!0}}qe===!0&&(w.updateMultisampleRenderTarget(ae),w.updateRenderTargetMipmap(ae))}x.setRenderTarget(ve),x.setClearColor(X,$),Xe!==void 0&&(j.viewport=Xe),x.toneMapping=Te}function so(S,F,q){const j=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ae=S.length;B<ae;B++){const fe=S[B],ve=fe.object,Te=fe.geometry,Xe=j===null?fe.material:j,qe=fe.group;ve.layers.test(q.layers)&&xh(ve,F,q,Te,Xe,qe)}}function xh(S,F,q,j,B,ae){S.onBeforeRender(x,F,q,j,B,ae),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),B.onBeforeRender(x,F,q,j,S,ae),B.transparent===!0&&B.side===2&&B.forceSinglePass===!1?(B.side=1,B.needsUpdate=!0,x.renderBufferDirect(q,F,j,B,S,ae),B.side=0,B.needsUpdate=!0,x.renderBufferDirect(q,F,j,B,S,ae),B.side=2):x.renderBufferDirect(q,F,j,B,S,ae),S.onAfterRender(x,F,q,j,B,ae)}function ro(S,F,q){F.isScene!==!0&&(F=He);const j=Ee.get(S),B=m.state.lights,ae=m.state.shadowsArray,fe=B.state.version,ve=Ce.getParameters(S,B.state,ae,F,q),Te=Ce.getProgramCacheKey(ve);let Xe=j.programs;j.environment=S.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(S.isMeshStandardMaterial?H:M).get(S.envMap||j.environment),j.envMapRotation=j.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Xe===void 0&&(S.addEventListener("dispose",Ke),Xe=new Map,j.programs=Xe);let qe=Xe.get(Te);if(qe!==void 0){if(j.currentProgram===qe&&j.lightsStateVersion===fe)return yh(S,ve),qe}else ve.uniforms=Ce.getUniforms(S),S.onBeforeCompile(ve,x),qe=Ce.acquireProgram(ve,Te),Xe.set(Te,qe),j.uniforms=ve.uniforms;const Ne=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ne.clippingPlanes=ce.uniform),yh(S,ve),j.needsLights=ny(S),j.lightsStateVersion=fe,j.needsLights&&(Ne.ambientLightColor.value=B.state.ambient,Ne.lightProbe.value=B.state.probe,Ne.directionalLights.value=B.state.directional,Ne.directionalLightShadows.value=B.state.directionalShadow,Ne.spotLights.value=B.state.spot,Ne.spotLightShadows.value=B.state.spotShadow,Ne.rectAreaLights.value=B.state.rectArea,Ne.ltc_1.value=B.state.rectAreaLTC1,Ne.ltc_2.value=B.state.rectAreaLTC2,Ne.pointLights.value=B.state.point,Ne.pointLightShadows.value=B.state.pointShadow,Ne.hemisphereLights.value=B.state.hemi,Ne.directionalShadowMap.value=B.state.directionalShadowMap,Ne.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ne.spotShadowMap.value=B.state.spotShadowMap,Ne.spotLightMatrix.value=B.state.spotLightMatrix,Ne.spotLightMap.value=B.state.spotLightMap,Ne.pointShadowMap.value=B.state.pointShadowMap,Ne.pointShadowMatrix.value=B.state.pointShadowMatrix),j.currentProgram=qe,j.uniformsList=null,qe}function vh(S){if(S.uniformsList===null){const F=S.currentProgram.getUniforms();S.uniformsList=Aa.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function yh(S,F){const q=Ee.get(S);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function ey(S,F,q,j,B){F.isScene!==!0&&(F=He),w.resetTextureUnits();const ae=F.fog,fe=j.isMeshStandardMaterial?F.environment:null,ve=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:cn,Te=(j.isMeshStandardMaterial?H:M).get(j.envMap||fe),Xe=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qe=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ne=!!q.morphAttributes.position,lt=!!q.morphAttributes.normal,_t=!!q.morphAttributes.color;let Zt=0;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Zt=x.toneMapping);const Vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ht=Vt!==void 0?Vt.length:0,ke=Ee.get(j),sn=m.state.lights;if(W===!0&&(K===!0||S!==b)){const gn=S===b&&j.id===T;ce.setState(j,S,gn)}let xt=!1;j.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==sn.state.version||ke.outputColorSpace!==ve||B.isBatchedMesh&&ke.batching===!1||!B.isBatchedMesh&&ke.batching===!0||B.isBatchedMesh&&ke.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ke.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ke.instancing===!1||!B.isInstancedMesh&&ke.instancing===!0||B.isSkinnedMesh&&ke.skinning===!1||!B.isSkinnedMesh&&ke.skinning===!0||B.isInstancedMesh&&ke.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ke.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ke.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ke.instancingMorph===!1&&B.morphTexture!==null||ke.envMap!==Te||j.fog===!0&&ke.fog!==ae||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ce.numPlanes||ke.numIntersection!==ce.numIntersection)||ke.vertexAlphas!==Xe||ke.vertexTangents!==qe||ke.morphTargets!==Ne||ke.morphNormals!==lt||ke.morphColors!==_t||ke.toneMapping!==Zt||ke.morphTargetsCount!==ht)&&(xt=!0):(xt=!0,ke.__version=j.version);let qn=ke.currentProgram;xt===!0&&(qn=ro(j,F,B));let ar=!1,En=!1,Wr=!1;const Ut=qn.getUniforms(),Un=ke.uniforms;if(we.useProgram(qn.program)&&(ar=!0,En=!0,Wr=!0),j.id!==T&&(T=j.id,En=!0),ar||b!==S){we.buffers.depth.getReversed()?(J.copy(S.projectionMatrix),zh(J),Gh(J),Ut.setValue(L,"projectionMatrix",J)):Ut.setValue(L,"projectionMatrix",S.projectionMatrix),Ut.setValue(L,"viewMatrix",S.matrixWorldInverse);const yn=Ut.map.cameraPosition;yn!==void 0&&yn.setValue(L,Ie.setFromMatrixPosition(S.matrixWorld)),Ze.logarithmicDepthBuffer&&Ut.setValue(L,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ut.setValue(L,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,En=!0,Wr=!0)}if(B.isSkinnedMesh){Ut.setOptional(L,B,"bindMatrix"),Ut.setOptional(L,B,"bindMatrixInverse");const gn=B.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Ut.setValue(L,"boneTexture",gn.boneTexture,w))}B.isBatchedMesh&&(Ut.setOptional(L,B,"batchingTexture"),Ut.setValue(L,"batchingTexture",B._matricesTexture,w),Ut.setOptional(L,B,"batchingIdTexture"),Ut.setValue(L,"batchingIdTexture",B._indirectTexture,w),Ut.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Ut.setValue(L,"batchingColorTexture",B._colorsTexture,w));const Fn=q.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&We.update(B,q,qn),(En||ke.receiveShadow!==B.receiveShadow)&&(ke.receiveShadow=B.receiveShadow,Ut.setValue(L,"receiveShadow",B.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Un.envMap.value=Te,Un.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(Un.envMapIntensity.value=F.environmentIntensity),En&&(Ut.setValue(L,"toneMappingExposure",x.toneMappingExposure),ke.needsLights&&ty(Un,Wr),ae&&j.fog===!0&&pe.refreshFogUniforms(Un,ae),pe.refreshMaterialUniforms(Un,j,D,ne,m.state.transmissionRenderTarget[S.id]),Aa.upload(L,vh(ke),Un,w)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Aa.upload(L,vh(ke),Un,w),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ut.setValue(L,"center",B.center),Ut.setValue(L,"modelViewMatrix",B.modelViewMatrix),Ut.setValue(L,"normalMatrix",B.normalMatrix),Ut.setValue(L,"modelMatrix",B.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const gn=j.uniformsGroups;for(let yn=0,Ql=gn.length;yn<Ql;yn++){const ps=gn[yn];U.update(ps,qn),U.bind(ps,qn)}}return qn}function ty(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function ny(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,F,q){Ee.get(S.texture).__webglTexture=F,Ee.get(S.depthTexture).__webglTexture=q;const j=Ee.get(S);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=q===void 0,j.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,F){const q=Ee.get(S);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};const iy=L.createFramebuffer();this.setRenderTarget=function(S,F=0,q=0){P=S,A=F,R=q;let j=!0,B=null,ae=!1,fe=!1;if(S){const Te=Ee.get(S);if(Te.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(L.FRAMEBUFFER,null),j=!1;else if(Te.__webglFramebuffer===void 0)w.setupRenderTarget(S);else if(Te.__hasExternalTextures)w.rebindTextures(S,Ee.get(S.texture).__webglTexture,Ee.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ne=S.depthTexture;if(Te.__boundDepthTexture!==Ne){if(Ne!==null&&Ee.has(Ne)&&(S.width!==Ne.image.width||S.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(S)}}const Xe=S.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(fe=!0);const qe=Ee.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(qe[F])?B=qe[F][q]:B=qe[F],ae=!0):S.samples>0&&w.useMultisampledRTT(S)===!1?B=Ee.get(S).__webglMultisampledFramebuffer:Array.isArray(qe)?B=qe[q]:B=qe,I.copy(S.viewport),N.copy(S.scissor),O=S.scissorTest}else I.copy(Z).multiplyScalar(D).floor(),N.copy(ie).multiplyScalar(D).floor(),O=oe;if(q!==0&&(B=iy),we.bindFramebuffer(L.FRAMEBUFFER,B)&&j&&we.drawBuffers(S,B),we.viewport(I),we.scissor(N),we.setScissorTest(O),ae){const Te=Ee.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+F,Te.__webglTexture,q)}else if(fe){const Te=Ee.get(S.texture),Xe=F;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Te.__webglTexture,q,Xe)}else if(S!==null&&q!==0){const Te=Ee.get(S.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Te.__webglTexture,q)}T=-1},this.readRenderTargetPixels=function(S,F,q,j,B,ae,fe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(ve=ve[fe]),ve){we.bindFramebuffer(L.FRAMEBUFFER,ve);try{const Te=S.texture,Xe=Te.format,qe=Te.type;if(!Ze.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-j&&q>=0&&q<=S.height-B&&L.readPixels(F,q,j,B,Je.convert(Xe),Je.convert(qe),ae)}finally{const Te=P!==null?Ee.get(P).__webglFramebuffer:null;we.bindFramebuffer(L.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(S,F,q,j,B,ae,fe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=Ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(ve=ve[fe]),ve){const Te=S.texture,Xe=Te.format,qe=Te.type;if(!Ze.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=S.width-j&&q>=0&&q<=S.height-B){we.bindFramebuffer(L.FRAMEBUFFER,ve);const Ne=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ne),L.bufferData(L.PIXEL_PACK_BUFFER,ae.byteLength,L.STREAM_READ),L.readPixels(F,q,j,B,Je.convert(Xe),Je.convert(qe),0);const lt=P!==null?Ee.get(P).__webglFramebuffer:null;we.bindFramebuffer(L.FRAMEBUFFER,lt);const _t=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Oh(L,_t,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ne),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ae),L.deleteBuffer(Ne),L.deleteSync(_t),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,F=null,q=0){S.isTexture!==!0&&(_s("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,S=arguments[1]);const j=Math.pow(2,-q),B=Math.floor(S.image.width*j),ae=Math.floor(S.image.height*j),fe=F!==null?F.x:0,ve=F!==null?F.y:0;w.setTexture2D(S,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,fe,ve,B,ae),we.unbindTexture()};const sy=L.createFramebuffer(),ry=L.createFramebuffer();this.copyTextureToTexture=function(S,F,q=null,j=null,B=0,ae=null){S.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,S=arguments[1],F=arguments[2],ae=arguments[3]||0,q=null),ae===null&&(B!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=B,B=0):ae=0);let fe,ve,Te,Xe,qe,Ne,lt,_t,Zt;const Vt=S.isCompressedTexture?S.mipmaps[ae]:S.image;if(q!==null)fe=q.max.x-q.min.x,ve=q.max.y-q.min.y,Te=q.isBox3?q.max.z-q.min.z:1,Xe=q.min.x,qe=q.min.y,Ne=q.isBox3?q.min.z:0;else{const Fn=Math.pow(2,-B);fe=Math.floor(Vt.width*Fn),ve=Math.floor(Vt.height*Fn),S.isDataArrayTexture?Te=Vt.depth:S.isData3DTexture?Te=Math.floor(Vt.depth*Fn):Te=1,Xe=0,qe=0,Ne=0}j!==null?(lt=j.x,_t=j.y,Zt=j.z):(lt=0,_t=0,Zt=0);const ht=Je.convert(F.format),ke=Je.convert(F.type);let sn;F.isData3DTexture?(w.setTexture3D(F,0),sn=L.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(w.setTexture2DArray(F,0),sn=L.TEXTURE_2D_ARRAY):(w.setTexture2D(F,0),sn=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,F.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,F.unpackAlignment);const xt=L.getParameter(L.UNPACK_ROW_LENGTH),qn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ar=L.getParameter(L.UNPACK_SKIP_PIXELS),En=L.getParameter(L.UNPACK_SKIP_ROWS),Wr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Vt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Vt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Xe),L.pixelStorei(L.UNPACK_SKIP_ROWS,qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Ne);const Ut=S.isDataArrayTexture||S.isData3DTexture,Un=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){const Fn=Ee.get(S),gn=Ee.get(F),yn=Ee.get(Fn.__renderTarget),Ql=Ee.get(gn.__renderTarget);we.bindFramebuffer(L.READ_FRAMEBUFFER,yn.__webglFramebuffer),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ql.__webglFramebuffer);for(let ps=0;ps<Te;ps++)Ut&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(S).__webglTexture,B,Ne+ps),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(F).__webglTexture,ae,Zt+ps)),L.blitFramebuffer(Xe,qe,fe,ve,lt,_t,fe,ve,L.DEPTH_BUFFER_BIT,L.NEAREST);we.bindFramebuffer(L.READ_FRAMEBUFFER,null),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||S.isRenderTargetTexture||Ee.has(S)){const Fn=Ee.get(S),gn=Ee.get(F);we.bindFramebuffer(L.READ_FRAMEBUFFER,sy),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,ry);for(let yn=0;yn<Te;yn++)Ut?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Fn.__webglTexture,B,Ne+yn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fn.__webglTexture,B),Un?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gn.__webglTexture,ae,Zt+yn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,gn.__webglTexture,ae),B!==0?L.blitFramebuffer(Xe,qe,fe,ve,lt,_t,fe,ve,L.COLOR_BUFFER_BIT,L.NEAREST):Un?L.copyTexSubImage3D(sn,ae,lt,_t,Zt+yn,Xe,qe,fe,ve):L.copyTexSubImage2D(sn,ae,lt,_t,Xe,qe,fe,ve);we.bindFramebuffer(L.READ_FRAMEBUFFER,null),we.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Un?S.isDataTexture||S.isData3DTexture?L.texSubImage3D(sn,ae,lt,_t,Zt,fe,ve,Te,ht,ke,Vt.data):F.isCompressedArrayTexture?L.compressedTexSubImage3D(sn,ae,lt,_t,Zt,fe,ve,Te,ht,Vt.data):L.texSubImage3D(sn,ae,lt,_t,Zt,fe,ve,Te,ht,ke,Vt):S.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ae,lt,_t,fe,ve,ht,ke,Vt.data):S.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ae,lt,_t,Vt.width,Vt.height,ht,Vt.data):L.texSubImage2D(L.TEXTURE_2D,ae,lt,_t,fe,ve,ht,ke,Vt);L.pixelStorei(L.UNPACK_ROW_LENGTH,xt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,qn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ar),L.pixelStorei(L.UNPACK_SKIP_ROWS,En),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Wr),ae===0&&F.generateMipmaps&&L.generateMipmap(sn),we.unbindTexture()},this.copyTextureToTexture3D=function(S,F,q=null,j=null,B=0){return S.isTexture!==!0&&(_s("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,j=arguments[1]||null,S=arguments[2],F=arguments[3],B=arguments[4]||0),_s('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,F,q,j,B)},this.initRenderTarget=function(S){Ee.get(S).__webglFramebuffer===void 0&&w.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?w.setTextureCube(S,0):S.isData3DTexture?w.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?w.setTexture2DArray(S,0):w.setTexture2D(S,0),we.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,we.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}class r_{constructor(e=window){Re(this,"target");Re(this,"state",{left:!1,right:!1,up:!1,down:!1,primary:!1,secondary:!1,dodge:!1,pointerX:0,pointerY:0,pointerDown:!1});Re(this,"buffers",new Map);Re(this,"coyoteUntil",0);Re(this,"onKeyDown",e=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault(),this.setKey(e.code,!0)});Re(this,"onKeyUp",e=>{this.setKey(e.code,!1)});Re(this,"onBlur",()=>{this.state.left=!1,this.state.right=!1,this.state.up=!1,this.state.down=!1,this.state.primary=!1,this.state.secondary=!1,this.state.dodge=!1,this.state.pointerDown=!1});Re(this,"onPointerMove",e=>{if(!(this.target instanceof HTMLElement))return;const t=this.target.getBoundingClientRect();this.state.pointerX=e.clientX-t.left,this.state.pointerY=e.clientY-t.top});Re(this,"onPointerDown",e=>{this.onPointerMove(e),this.state.pointerDown=!0,this.bufferAction("primary",140)});Re(this,"onPointerUp",()=>{this.state.pointerDown=!1});this.target=e,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),e instanceof HTMLElement&&(e.addEventListener("pointermove",this.onPointerMove),e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointerup",this.onPointerUp))}setKey(e,t){(e==="ArrowLeft"||e==="KeyA")&&(this.state.left=t),(e==="ArrowRight"||e==="KeyD")&&(this.state.right=t),(e==="ArrowUp"||e==="KeyW")&&(this.state.up=t,t&&this.bufferAction("jump",140)),(e==="ArrowDown"||e==="KeyS")&&(this.state.down=t),(e==="Space"||e==="KeyJ")&&(this.state.primary=t,t&&(this.bufferAction("primary",140),this.bufferAction("jump",140))),(e==="KeyK"||e==="KeyE")&&(this.state.secondary=t,t&&this.bufferAction("secondary",140)),(e==="ShiftLeft"||e==="ShiftRight"||e==="KeyL")&&(this.state.dodge=t,t&&this.bufferAction("dodge",140))}pollGamepad(){if(typeof navigator>"u"||!navigator.getGamepads)return;const e=navigator.getGamepads()[0];if(!e)return;const t=e.axes[0]??0,n=e.axes[1]??0;Math.abs(t)>.25&&(this.state.left=t<-.25,this.state.right=t>.25),Math.abs(n)>.25&&(this.state.up=n<-.25,this.state.down=n>.25),e.buttons[0]?.pressed&&this.bufferAction("jump",120),e.buttons[2]?.pressed&&this.bufferAction("primary",120)}bufferAction(e,t=140){this.buffers.set(e,performance.now()+t)}consumeBuffered(e){const t=this.buffers.get(e)??0;return performance.now()<=t?(this.buffers.delete(e),!0):!1}markGrounded(e=110){this.coyoteUntil=performance.now()+e}canCoyoteJump(){return performance.now()<=this.coyoteUntil}destroy(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),this.target instanceof HTMLElement&&(this.target.removeEventListener("pointermove",this.onPointerMove),this.target.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointerup",this.onPointerUp))}}class Nu{constructor(e){Re(this,"onChange");Re(this,"tier","high");Re(this,"dpr",Math.min(typeof window<"u"&&window.devicePixelRatio||1,1.5));Re(this,"samples",[]);Re(this,"lastAdjustAt",0);this.onChange=e}recordFrame(e){if(!Number.isFinite(e)||e<=0||e>250)return;this.samples.push(e),this.samples.length>180&&this.samples.shift();const t=performance.now();if(this.samples.length>=45&&t-this.lastAdjustAt>2500){const n=this.getStats(),s=Math.min(window.devicePixelRatio||1,1.5);let r=this.tier,a=this.dpr;n.p95Ms>20.5?(this.lastAdjustAt=t,this.tier==="high"?(r="medium",a=Math.min(s,1)):this.tier==="medium"&&(r="low",a=.75)):n.p95Ms<13&&this.tier!=="high"&&t-this.lastAdjustAt>6e3&&(this.lastAdjustAt=t,this.tier==="low"?(r="medium",a=Math.min(s,1)):(r="high",a=s)),(r!==this.tier||a!==this.dpr)&&(this.tier=r,this.dpr=a,this.onChange?.(this.tier,this.dpr))}}getStats(){if(this.samples.length===0)return{tier:this.tier,dpr:this.dpr,p50Ms:16.7,p95Ms:16.7,p99Ms:16.7,samples:0};const e=[...this.samples].sort((n,s)=>n-s),t=n=>Math.round((e[Math.min(e.length-1,Math.floor(e.length*n))]??16.7)*10)/10;return{tier:this.tier,dpr:this.dpr,p50Ms:t(.5),p95Ms:t(.95),p99Ms:t(.99),samples:e.length}}}class a_{constructor(e,t,n,s=new Nu){Re(this,"stepSec");Re(this,"onStep");Re(this,"onRender");Re(this,"quality");Re(this,"rafId",null);Re(this,"lastTime",0);Re(this,"accum",0);Re(this,"hitStopSec",0);Re(this,"running",!1);this.stepSec=e,this.onStep=t,this.onRender=n,this.quality=s}triggerHitStop(e){this.hitStopSec=Math.max(this.hitStopSec,e/1e3)}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now();const e=t=>{if(!this.running)return;this.rafId=requestAnimationFrame(e);const n=Math.max(0,t-this.lastTime);if(this.lastTime=t,document.hidden)return;this.quality.recordFrame(n);const s=Math.min(.08,n/1e3);if(this.hitStopSec>0){this.hitStopSec=Math.max(0,this.hitStopSec-s),this.onRender(0,n);return}this.accum+=s;let r=0;for(;this.accum>=this.stepSec&&r<4;)this.onStep(this.stepSec),this.accum-=this.stepSec,r++;this.onRender(this.accum/this.stepSec,n)};this.rafId=requestAnimationFrame(e)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}}const o_=[{id:"gg",label:"Good game!"},{id:"nice",label:"Nice move!"},{id:"close",label:"So close!"},{id:"go",label:"Let’s go!"},{id:"oops",label:"Whoops!"},{id:"wave",label:"Hi team!"}];class l_{constructor(e,t,n="#2563eb"){Re(this,"root");Re(this,"loaderEl");Re(this,"loaderBar");Re(this,"loaderText");Re(this,"qBannerEl");Re(this,"qPromptEl");Re(this,"qChoicesEl");Re(this,"tutorialEl");Re(this,"emoteBarEl");Re(this,"toastEl");Re(this,"toastTimer",null);Re(this,"onChoiceClick",null);const s=document.createElement("style");s.textContent=`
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
    `,document.head.appendChild(s),this.root=document.createElement("div"),this.root.className="gk-root",this.loaderEl=document.createElement("div"),this.loaderEl.className="gk-loader",this.loaderEl.innerHTML=`<div class="gk-ltitle">${t}</div><div class="gk-ltrack"><div class="gk-lfill"></div></div><div class="gk-lsub">Loading assets...</div>`,this.loaderBar=this.loaderEl.querySelector(".gk-lfill"),this.loaderText=this.loaderEl.querySelector(".gk-lsub"),this.qBannerEl=document.createElement("div"),this.qBannerEl.className="gk-qwrap",this.qPromptEl=document.createElement("div"),this.qPromptEl.className="gk-qprompt",this.qChoicesEl=document.createElement("div"),this.qChoicesEl.className="gk-qchoices",this.qBannerEl.append(this.qPromptEl,this.qChoicesEl),this.tutorialEl=document.createElement("div"),this.tutorialEl.className="gk-tut",this.emoteBarEl=document.createElement("div"),this.emoteBarEl.className="gk-emotes",this.toastEl=document.createElement("div"),this.toastEl.className="gk-toast",this.root.append(this.loaderEl,this.qBannerEl,this.tutorialEl,this.emoteBarEl,this.toastEl),e.appendChild(this.root),window.addEventListener("keydown",r=>{if(!(!this.onChoiceClick||!this.qBannerEl.classList.contains("open"))&&r.key>="1"&&r.key<="4"){const a=Number(r.key)-1;this.onChoiceClick(a)}})}setLoadProgress(e,t="Loading..."){if(window.parent!==window){this.loaderEl.style.display="none",window.parent.postMessage({channel:"playedu-game-sdk",protocolVersion:2,type:"loading",pct:Math.max(0,Math.min(100,Math.round(e)))},"*");return}this.loaderBar.style.width=`${Math.max(5,Math.min(100,e))}%`,this.loaderText.textContent=t,e>=100&&this.loaderEl.classList.add("done")}showInlineQuestion(e,t,n){if(this.hideTutorial(),this.onChoiceClick=t,this.qPromptEl.textContent=n?.hint?`${e.prompt} — ${n.hint}`:e.prompt,this.qChoicesEl.innerHTML="",n?.showChoiceButtons!==!1){const s=["A","B","C","D"];e.choices.forEach((r,a)=>{const o=document.createElement("button");o.type="button",o.className="gk-qbtn",o.innerHTML=`<span class="gk-qkey">${s[a]??a+1}</span><span></span>`,o.querySelector("span:last-child").textContent=r,o.addEventListener("click",()=>t(a)),this.qChoicesEl.appendChild(o)})}this.qBannerEl.classList.add("open")}hideInlineQuestion(){this.onChoiceClick=null,this.qBannerEl.classList.remove("open")}showTutorial(e,t=e){this.tutorialEl.textContent=window.matchMedia("(pointer: coarse)").matches?t:e,this.tutorialEl.classList.add("open")}hideTutorial(){this.tutorialEl.classList.remove("open")}enableEmoteWheel(e){this.emoteBarEl.innerHTML="";for(const t of o_){const n=document.createElement("button");n.type="button",n.className="gk-ebtn",n.textContent=t.label,n.addEventListener("click",()=>e(t.id,t.label)),this.emoteBarEl.appendChild(n)}this.emoteBarEl.classList.add("open")}toast(e,t="#16a34a",n=1700){this.toastEl.textContent=e,this.toastEl.style.background=t,this.toastEl.classList.add("show"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("show")},n)}}var at;(function(i){i.assertEqual=s=>{};function e(s){}i.assertIs=e;function t(s){throw new Error}i.assertNever=t,i.arrayToEnum=s=>{const r={};for(const a of s)r[a]=a;return r},i.getValidEnumValues=s=>{const r=i.objectKeys(s).filter(o=>typeof s[s[o]]!="number"),a={};for(const o of r)a[o]=s[o];return i.objectValues(a)},i.objectValues=s=>i.objectKeys(s).map(function(r){return s[r]}),i.objectKeys=typeof Object.keys=="function"?s=>Object.keys(s):s=>{const r=[];for(const a in s)Object.prototype.hasOwnProperty.call(s,a)&&r.push(a);return r},i.find=(s,r)=>{for(const a of s)if(r(a))return a},i.isInteger=typeof Number.isInteger=="function"?s=>Number.isInteger(s):s=>typeof s=="number"&&Number.isFinite(s)&&Math.floor(s)===s;function n(s,r=" | "){return s.map(a=>typeof a=="string"?`'${a}'`:a).join(r)}i.joinValues=n,i.jsonStringifyReplacer=(s,r)=>typeof r=="bigint"?r.toString():r})(at||(at={}));var Uu;(function(i){i.mergeShapes=(e,t)=>({...e,...t})})(Uu||(Uu={}));const xe=at.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),Ui=i=>{switch(typeof i){case"undefined":return xe.undefined;case"string":return xe.string;case"number":return Number.isNaN(i)?xe.nan:xe.number;case"boolean":return xe.boolean;case"function":return xe.function;case"bigint":return xe.bigint;case"symbol":return xe.symbol;case"object":return Array.isArray(i)?xe.array:i===null?xe.null:i.then&&typeof i.then=="function"&&i.catch&&typeof i.catch=="function"?xe.promise:typeof Map<"u"&&i instanceof Map?xe.map:typeof Set<"u"&&i instanceof Set?xe.set:typeof Date<"u"&&i instanceof Date?xe.date:xe.object;default:return xe.unknown}},re=at.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class gi extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=n=>{this.issues=[...this.issues,n]},this.addIssues=(n=[])=>{this.issues=[...this.issues,...n]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(r){return r.message},n={_errors:[]},s=r=>{for(const a of r.issues)if(a.code==="invalid_union")a.unionErrors.map(s);else if(a.code==="invalid_return_type")s(a.returnTypeError);else if(a.code==="invalid_arguments")s(a.argumentsError);else if(a.path.length===0)n._errors.push(t(a));else{let o=n,l=0;for(;l<a.path.length;){const c=a.path[l];l===a.path.length-1?(o[c]=o[c]||{_errors:[]},o[c]._errors.push(t(a))):o[c]=o[c]||{_errors:[]},o=o[c],l++}}};return s(this),n}static assert(e){if(!(e instanceof gi))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,at.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},n=[];for(const s of this.issues)if(s.path.length>0){const r=s.path[0];t[r]=t[r]||[],t[r].push(e(s))}else n.push(e(s));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}}gi.create=i=>new gi(i);const el=(i,e)=>{let t;switch(i.code){case re.invalid_type:i.received===xe.undefined?t="Required":t=`Expected ${i.expected}, received ${i.received}`;break;case re.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(i.expected,at.jsonStringifyReplacer)}`;break;case re.unrecognized_keys:t=`Unrecognized key(s) in object: ${at.joinValues(i.keys,", ")}`;break;case re.invalid_union:t="Invalid input";break;case re.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${at.joinValues(i.options)}`;break;case re.invalid_enum_value:t=`Invalid enum value. Expected ${at.joinValues(i.options)}, received '${i.received}'`;break;case re.invalid_arguments:t="Invalid function arguments";break;case re.invalid_return_type:t="Invalid function return type";break;case re.invalid_date:t="Invalid date";break;case re.invalid_string:typeof i.validation=="object"?"includes"in i.validation?(t=`Invalid input: must include "${i.validation.includes}"`,typeof i.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${i.validation.position}`)):"startsWith"in i.validation?t=`Invalid input: must start with "${i.validation.startsWith}"`:"endsWith"in i.validation?t=`Invalid input: must end with "${i.validation.endsWith}"`:at.assertNever(i.validation):i.validation!=="regex"?t=`Invalid ${i.validation}`:t="Invalid";break;case re.too_small:i.type==="array"?t=`Array must contain ${i.exact?"exactly":i.inclusive?"at least":"more than"} ${i.minimum} element(s)`:i.type==="string"?t=`String must contain ${i.exact?"exactly":i.inclusive?"at least":"over"} ${i.minimum} character(s)`:i.type==="number"?t=`Number must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${i.minimum}`:i.type==="bigint"?t=`Number must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${i.minimum}`:i.type==="date"?t=`Date must be ${i.exact?"exactly equal to ":i.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(i.minimum))}`:t="Invalid input";break;case re.too_big:i.type==="array"?t=`Array must contain ${i.exact?"exactly":i.inclusive?"at most":"less than"} ${i.maximum} element(s)`:i.type==="string"?t=`String must contain ${i.exact?"exactly":i.inclusive?"at most":"under"} ${i.maximum} character(s)`:i.type==="number"?t=`Number must be ${i.exact?"exactly":i.inclusive?"less than or equal to":"less than"} ${i.maximum}`:i.type==="bigint"?t=`BigInt must be ${i.exact?"exactly":i.inclusive?"less than or equal to":"less than"} ${i.maximum}`:i.type==="date"?t=`Date must be ${i.exact?"exactly":i.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(i.maximum))}`:t="Invalid input";break;case re.custom:t="Invalid input";break;case re.invalid_intersection_types:t="Intersection results could not be merged";break;case re.not_multiple_of:t=`Number must be a multiple of ${i.multipleOf}`;break;case re.not_finite:t="Number must be finite";break;default:t=e.defaultError,at.assertNever(i)}return{message:t}};let c_=el;function u_(){return c_}const d_=i=>{const{data:e,path:t,errorMaps:n,issueData:s}=i,r=[...t,...s.path||[]],a={...s,path:r};if(s.message!==void 0)return{...s,path:r,message:s.message};let o="";const l=n.filter(c=>!!c).slice().reverse();for(const c of l)o=c(a,{data:e,defaultError:o}).message;return{...s,path:r,message:o}};function de(i,e){const t=u_(),n=d_({issueData:e,data:i.data,path:i.path,errorMaps:[i.common.contextualErrorMap,i.schemaErrorMap,t,t===el?void 0:el].filter(s=>!!s)});i.common.issues.push(n)}class fn{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const n=[];for(const s of t){if(s.status==="aborted")return Ge;s.status==="dirty"&&e.dirty(),n.push(s.value)}return{status:e.value,value:n}}static async mergeObjectAsync(e,t){const n=[];for(const s of t){const r=await s.key,a=await s.value;n.push({key:r,value:a})}return fn.mergeObjectSync(e,n)}static mergeObjectSync(e,t){const n={};for(const s of t){const{key:r,value:a}=s;if(r.status==="aborted"||a.status==="aborted")return Ge;r.status==="dirty"&&e.dirty(),a.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof a.value<"u"||s.alwaysSet)&&(n[r.value]=a.value)}return{status:e.value,value:n}}}const Ge=Object.freeze({status:"aborted"}),Sr=i=>({status:"dirty",value:i}),Rn=i=>({status:"valid",value:i}),Fu=i=>i.status==="aborted",ku=i=>i.status==="dirty",Hs=i=>i.status==="valid",Ca=i=>typeof Promise<"u"&&i instanceof Promise;var Ae;(function(i){i.errToObj=e=>typeof e=="string"?{message:e}:e||{},i.toString=e=>typeof e=="string"?e:e?.message})(Ae||(Ae={}));class Jn{constructor(e,t,n,s){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=s}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const Bu=(i,e)=>{if(Hs(e))return{success:!0,data:e.value};if(!i.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new gi(i.common.issues);return this._error=t,this._error}}};function Ye(i){if(!i)return{};const{errorMap:e,invalid_type_error:t,required_error:n,description:s}=i;if(e&&(t||n))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:s}:{errorMap:(a,o)=>{const{message:l}=i;return a.code==="invalid_enum_value"?{message:l??o.defaultError}:typeof o.data>"u"?{message:l??n??o.defaultError}:a.code!=="invalid_type"?{message:o.defaultError}:{message:l??t??o.defaultError}},description:s}}class it{get description(){return this._def.description}_getType(e){return Ui(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Ui(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new fn,ctx:{common:e.parent.common,data:e.data,parsedType:Ui(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(Ca(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){const n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ui(e)},s=this._parseSync({data:e,path:n.path,parent:n});return Bu(n,s)}"~validate"(e){const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ui(e)};if(!this["~standard"].async)try{const n=this._parseSync({data:e,path:[],parent:t});return Hs(n)?{value:n.value}:{issues:t.common.issues}}catch(n){n?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(n=>Hs(n)?{value:n.value}:{issues:t.common.issues})}async parseAsync(e,t){const n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){const n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ui(e)},s=this._parse({data:e,path:n.path,parent:n}),r=await(Ca(s)?s:Promise.resolve(s));return Bu(n,r)}refine(e,t){const n=s=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(s):t;return this._refinement((s,r)=>{const a=e(s),o=()=>r.addIssue({code:re.custom,...n(s)});return typeof Promise<"u"&&a instanceof Promise?a.then(l=>l?!0:(o(),!1)):a?!0:(o(),!1)})}refinement(e,t){return this._refinement((n,s)=>e(n)?!0:(s.addIssue(typeof t=="function"?t(n,s):t),!1))}_refinement(e){return new ss({schema:this,typeName:Ve.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return vi.create(this,this._def)}nullable(){return rs.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return ei.create(this)}promise(){return Ua.create(this,this._def)}or(e){return Ia.create([this,e],this._def)}and(e){return La.create(this,e,this._def)}transform(e){return new ss({...Ye(this._def),schema:this,typeName:Ve.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Fa({...Ye(this._def),innerType:this,defaultValue:t,typeName:Ve.ZodDefault})}brand(){return new Zu({typeName:Ve.ZodBranded,type:this,...Ye(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new ka({...Ye(this._def),innerType:this,catchValue:t,typeName:Ve.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return cl.create(this,e)}readonly(){return Ba.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const h_=/^c[^\s-]{8,}$/i,f_=/^[0-9a-z]+$/,p_=/^[0-9A-HJKMNP-TV-Z]{26}$/i,m_=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,g_=/^[a-z0-9_-]{21}$/i,__=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,x_=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,v_=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,y_="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let tl;const M_=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,b_=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,S_=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,T_=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,w_=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,E_=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,Ou="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",A_=new RegExp(`^${Ou}$`);function zu(i){let e="[0-5]\\d";i.precision?e=`${e}\\.\\d{${i.precision}}`:i.precision==null&&(e=`${e}(\\.\\d+)?`);const t=i.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function R_(i){return new RegExp(`^${zu(i)}$`)}function C_(i){let e=`${Ou}T${zu(i)}`;const t=[];return t.push(i.local?"Z?":"Z"),i.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function P_(i,e){return!!((e==="v4"||!e)&&M_.test(i)||(e==="v6"||!e)&&S_.test(i))}function I_(i,e){if(!__.test(i))return!1;try{const[t]=i.split(".");if(!t)return!1;const n=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),s=JSON.parse(atob(n));return!(typeof s!="object"||s===null||"typ"in s&&s?.typ!=="JWT"||!s.alg||e&&s.alg!==e)}catch{return!1}}function L_(i,e){return!!((e==="v4"||!e)&&b_.test(i)||(e==="v6"||!e)&&T_.test(i))}class _i extends it{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==xe.string){const r=this._getOrReturnCtx(e);return de(r,{code:re.invalid_type,expected:xe.string,received:r.parsedType}),Ge}const n=new fn;let s;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(s=this._getOrReturnCtx(e,s),de(s,{code:re.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="max")e.data.length>r.value&&(s=this._getOrReturnCtx(e,s),de(s,{code:re.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="length"){const a=e.data.length>r.value,o=e.data.length<r.value;(a||o)&&(s=this._getOrReturnCtx(e,s),a?de(s,{code:re.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):o&&de(s,{code:re.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),n.dirty())}else if(r.kind==="email")v_.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"email",code:re.invalid_string,message:r.message}),n.dirty());else if(r.kind==="emoji")tl||(tl=new RegExp(y_,"u")),tl.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"emoji",code:re.invalid_string,message:r.message}),n.dirty());else if(r.kind==="uuid")m_.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"uuid",code:re.invalid_string,message:r.message}),n.dirty());else if(r.kind==="nanoid")g_.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"nanoid",code:re.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid")h_.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"cuid",code:re.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid2")f_.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"cuid2",code:re.invalid_string,message:r.message}),n.dirty());else if(r.kind==="ulid")p_.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"ulid",code:re.invalid_string,message:r.message}),n.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{s=this._getOrReturnCtx(e,s),de(s,{validation:"url",code:re.invalid_string,message:r.message}),n.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"regex",code:re.invalid_string,message:r.message}),n.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(s=this._getOrReturnCtx(e,s),de(s,{code:re.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),n.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(s=this._getOrReturnCtx(e,s),de(s,{code:re.invalid_string,validation:{startsWith:r.value},message:r.message}),n.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(s=this._getOrReturnCtx(e,s),de(s,{code:re.invalid_string,validation:{endsWith:r.value},message:r.message}),n.dirty()):r.kind==="datetime"?C_(r).test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{code:re.invalid_string,validation:"datetime",message:r.message}),n.dirty()):r.kind==="date"?A_.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{code:re.invalid_string,validation:"date",message:r.message}),n.dirty()):r.kind==="time"?R_(r).test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{code:re.invalid_string,validation:"time",message:r.message}),n.dirty()):r.kind==="duration"?x_.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"duration",code:re.invalid_string,message:r.message}),n.dirty()):r.kind==="ip"?P_(e.data,r.version)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"ip",code:re.invalid_string,message:r.message}),n.dirty()):r.kind==="jwt"?I_(e.data,r.alg)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"jwt",code:re.invalid_string,message:r.message}),n.dirty()):r.kind==="cidr"?L_(e.data,r.version)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"cidr",code:re.invalid_string,message:r.message}),n.dirty()):r.kind==="base64"?w_.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"base64",code:re.invalid_string,message:r.message}),n.dirty()):r.kind==="base64url"?E_.test(e.data)||(s=this._getOrReturnCtx(e,s),de(s,{validation:"base64url",code:re.invalid_string,message:r.message}),n.dirty()):at.assertNever(r);return{status:n.value,value:e.data}}_regex(e,t,n){return this.refinement(s=>e.test(s),{validation:t,code:re.invalid_string,...Ae.errToObj(n)})}_addCheck(e){return new _i({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...Ae.errToObj(e)})}url(e){return this._addCheck({kind:"url",...Ae.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...Ae.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...Ae.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...Ae.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...Ae.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...Ae.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...Ae.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...Ae.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...Ae.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...Ae.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...Ae.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...Ae.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...Ae.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...Ae.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...Ae.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...Ae.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...Ae.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...Ae.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...Ae.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...Ae.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...Ae.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...Ae.errToObj(t)})}nonempty(e){return this.min(1,Ae.errToObj(e))}trim(){return new _i({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new _i({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new _i({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}_i.create=i=>new _i({checks:[],typeName:Ve.ZodString,coerce:i?.coerce??!1,...Ye(i)});function D_(i,e){const t=(i.toString().split(".")[1]||"").length,n=(e.toString().split(".")[1]||"").length,s=t>n?t:n,r=Number.parseInt(i.toFixed(s).replace(".","")),a=Number.parseInt(e.toFixed(s).replace(".",""));return r%a/10**s}class Ws extends it{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==xe.number){const r=this._getOrReturnCtx(e);return de(r,{code:re.invalid_type,expected:xe.number,received:r.parsedType}),Ge}let n;const s=new fn;for(const r of this._def.checks)r.kind==="int"?at.isInteger(e.data)||(n=this._getOrReturnCtx(e,n),de(n,{code:re.invalid_type,expected:"integer",received:"float",message:r.message}),s.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),de(n,{code:re.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),s.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),de(n,{code:re.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),s.dirty()):r.kind==="multipleOf"?D_(e.data,r.value)!==0&&(n=this._getOrReturnCtx(e,n),de(n,{code:re.not_multiple_of,multipleOf:r.value,message:r.message}),s.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(n=this._getOrReturnCtx(e,n),de(n,{code:re.not_finite,message:r.message}),s.dirty()):at.assertNever(r);return{status:s.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,Ae.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Ae.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Ae.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Ae.toString(t))}setLimit(e,t,n,s){return new Ws({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:Ae.toString(s)}]})}_addCheck(e){return new Ws({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:Ae.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:Ae.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:Ae.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:Ae.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:Ae.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Ae.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:Ae.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:Ae.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:Ae.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&at.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const n of this._def.checks){if(n.kind==="finite"||n.kind==="int"||n.kind==="multipleOf")return!0;n.kind==="min"?(t===null||n.value>t)&&(t=n.value):n.kind==="max"&&(e===null||n.value<e)&&(e=n.value)}return Number.isFinite(t)&&Number.isFinite(e)}}Ws.create=i=>new Ws({checks:[],typeName:Ve.ZodNumber,coerce:i?.coerce||!1,...Ye(i)});class Tr extends it{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==xe.bigint)return this._getInvalidInput(e);let n;const s=new fn;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),de(n,{code:re.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),s.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),de(n,{code:re.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),s.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(n=this._getOrReturnCtx(e,n),de(n,{code:re.not_multiple_of,multipleOf:r.value,message:r.message}),s.dirty()):at.assertNever(r);return{status:s.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return de(t,{code:re.invalid_type,expected:xe.bigint,received:t.parsedType}),Ge}gte(e,t){return this.setLimit("min",e,!0,Ae.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Ae.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Ae.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Ae.toString(t))}setLimit(e,t,n,s){return new Tr({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:Ae.toString(s)}]})}_addCheck(e){return new Tr({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:Ae.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:Ae.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:Ae.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:Ae.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Ae.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}Tr.create=i=>new Tr({checks:[],typeName:Ve.ZodBigInt,coerce:i?.coerce??!1,...Ye(i)});class nl extends it{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==xe.boolean){const n=this._getOrReturnCtx(e);return de(n,{code:re.invalid_type,expected:xe.boolean,received:n.parsedType}),Ge}return Rn(e.data)}}nl.create=i=>new nl({typeName:Ve.ZodBoolean,coerce:i?.coerce||!1,...Ye(i)});class Pa extends it{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==xe.date){const r=this._getOrReturnCtx(e);return de(r,{code:re.invalid_type,expected:xe.date,received:r.parsedType}),Ge}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return de(r,{code:re.invalid_date}),Ge}const n=new fn;let s;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(s=this._getOrReturnCtx(e,s),de(s,{code:re.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),n.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(s=this._getOrReturnCtx(e,s),de(s,{code:re.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),n.dirty()):at.assertNever(r);return{status:n.value,value:new Date(e.data.getTime())}}_addCheck(e){return new Pa({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:Ae.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:Ae.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}Pa.create=i=>new Pa({checks:[],coerce:i?.coerce||!1,typeName:Ve.ZodDate,...Ye(i)});class Gu extends it{_parse(e){if(this._getType(e)!==xe.symbol){const n=this._getOrReturnCtx(e);return de(n,{code:re.invalid_type,expected:xe.symbol,received:n.parsedType}),Ge}return Rn(e.data)}}Gu.create=i=>new Gu({typeName:Ve.ZodSymbol,...Ye(i)});class il extends it{_parse(e){if(this._getType(e)!==xe.undefined){const n=this._getOrReturnCtx(e);return de(n,{code:re.invalid_type,expected:xe.undefined,received:n.parsedType}),Ge}return Rn(e.data)}}il.create=i=>new il({typeName:Ve.ZodUndefined,...Ye(i)});class sl extends it{_parse(e){if(this._getType(e)!==xe.null){const n=this._getOrReturnCtx(e);return de(n,{code:re.invalid_type,expected:xe.null,received:n.parsedType}),Ge}return Rn(e.data)}}sl.create=i=>new sl({typeName:Ve.ZodNull,...Ye(i)});class Vu extends it{constructor(){super(...arguments),this._any=!0}_parse(e){return Rn(e.data)}}Vu.create=i=>new Vu({typeName:Ve.ZodAny,...Ye(i)});class Hu extends it{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Rn(e.data)}}Hu.create=i=>new Hu({typeName:Ve.ZodUnknown,...Ye(i)});class Fi extends it{_parse(e){const t=this._getOrReturnCtx(e);return de(t,{code:re.invalid_type,expected:xe.never,received:t.parsedType}),Ge}}Fi.create=i=>new Fi({typeName:Ve.ZodNever,...Ye(i)});class Wu extends it{_parse(e){if(this._getType(e)!==xe.undefined){const n=this._getOrReturnCtx(e);return de(n,{code:re.invalid_type,expected:xe.void,received:n.parsedType}),Ge}return Rn(e.data)}}Wu.create=i=>new Wu({typeName:Ve.ZodVoid,...Ye(i)});class ei extends it{_parse(e){const{ctx:t,status:n}=this._processInputParams(e),s=this._def;if(t.parsedType!==xe.array)return de(t,{code:re.invalid_type,expected:xe.array,received:t.parsedType}),Ge;if(s.exactLength!==null){const a=t.data.length>s.exactLength.value,o=t.data.length<s.exactLength.value;(a||o)&&(de(t,{code:a?re.too_big:re.too_small,minimum:o?s.exactLength.value:void 0,maximum:a?s.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:s.exactLength.message}),n.dirty())}if(s.minLength!==null&&t.data.length<s.minLength.value&&(de(t,{code:re.too_small,minimum:s.minLength.value,type:"array",inclusive:!0,exact:!1,message:s.minLength.message}),n.dirty()),s.maxLength!==null&&t.data.length>s.maxLength.value&&(de(t,{code:re.too_big,maximum:s.maxLength.value,type:"array",inclusive:!0,exact:!1,message:s.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((a,o)=>s.type._parseAsync(new Jn(t,a,t.path,o)))).then(a=>fn.mergeArray(n,a));const r=[...t.data].map((a,o)=>s.type._parseSync(new Jn(t,a,t.path,o)));return fn.mergeArray(n,r)}get element(){return this._def.type}min(e,t){return new ei({...this._def,minLength:{value:e,message:Ae.toString(t)}})}max(e,t){return new ei({...this._def,maxLength:{value:e,message:Ae.toString(t)}})}length(e,t){return new ei({...this._def,exactLength:{value:e,message:Ae.toString(t)}})}nonempty(e){return this.min(1,e)}}ei.create=(i,e)=>new ei({type:i,minLength:null,maxLength:null,exactLength:null,typeName:Ve.ZodArray,...Ye(e)});function Xs(i){if(i instanceof jt){const e={};for(const t in i.shape){const n=i.shape[t];e[t]=vi.create(Xs(n))}return new jt({...i._def,shape:()=>e})}else return i instanceof ei?new ei({...i._def,type:Xs(i.element)}):i instanceof vi?vi.create(Xs(i.unwrap())):i instanceof rs?rs.create(Xs(i.unwrap())):i instanceof ns?ns.create(i.items.map(e=>Xs(e))):i}class jt extends it{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=at.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==xe.object){const c=this._getOrReturnCtx(e);return de(c,{code:re.invalid_type,expected:xe.object,received:c.parsedType}),Ge}const{status:n,ctx:s}=this._processInputParams(e),{shape:r,keys:a}=this._getCached(),o=[];if(!(this._def.catchall instanceof Fi&&this._def.unknownKeys==="strip"))for(const c in s.data)a.includes(c)||o.push(c);const l=[];for(const c of a){const u=r[c],d=s.data[c];l.push({key:{status:"valid",value:c},value:u._parse(new Jn(s,d,s.path,c)),alwaysSet:c in s.data})}if(this._def.catchall instanceof Fi){const c=this._def.unknownKeys;if(c==="passthrough")for(const u of o)l.push({key:{status:"valid",value:u},value:{status:"valid",value:s.data[u]}});else if(c==="strict")o.length>0&&(de(s,{code:re.unrecognized_keys,keys:o}),n.dirty());else if(c!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const c=this._def.catchall;for(const u of o){const d=s.data[u];l.push({key:{status:"valid",value:u},value:c._parse(new Jn(s,d,s.path,u)),alwaysSet:u in s.data})}}return s.common.async?Promise.resolve().then(async()=>{const c=[];for(const u of l){const d=await u.key,h=await u.value;c.push({key:d,value:h,alwaysSet:u.alwaysSet})}return c}).then(c=>fn.mergeObjectSync(n,c)):fn.mergeObjectSync(n,l)}get shape(){return this._def.shape()}strict(e){return Ae.errToObj,new jt({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,n)=>{const s=this._def.errorMap?.(t,n).message??n.defaultError;return t.code==="unrecognized_keys"?{message:Ae.errToObj(e).message??s}:{message:s}}}:{}})}strip(){return new jt({...this._def,unknownKeys:"strip"})}passthrough(){return new jt({...this._def,unknownKeys:"passthrough"})}extend(e){return new jt({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new jt({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:Ve.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new jt({...this._def,catchall:e})}pick(e){const t={};for(const n of at.objectKeys(e))e[n]&&this.shape[n]&&(t[n]=this.shape[n]);return new jt({...this._def,shape:()=>t})}omit(e){const t={};for(const n of at.objectKeys(this.shape))e[n]||(t[n]=this.shape[n]);return new jt({...this._def,shape:()=>t})}deepPartial(){return Xs(this)}partial(e){const t={};for(const n of at.objectKeys(this.shape)){const s=this.shape[n];e&&!e[n]?t[n]=s:t[n]=s.optional()}return new jt({...this._def,shape:()=>t})}required(e){const t={};for(const n of at.objectKeys(this.shape))if(e&&!e[n])t[n]=this.shape[n];else{let r=this.shape[n];for(;r instanceof vi;)r=r._def.innerType;t[n]=r}return new jt({...this._def,shape:()=>t})}keyof(){return qu(at.objectKeys(this.shape))}}jt.create=(i,e)=>new jt({shape:()=>i,unknownKeys:"strip",catchall:Fi.create(),typeName:Ve.ZodObject,...Ye(e)}),jt.strictCreate=(i,e)=>new jt({shape:()=>i,unknownKeys:"strict",catchall:Fi.create(),typeName:Ve.ZodObject,...Ye(e)}),jt.lazycreate=(i,e)=>new jt({shape:i,unknownKeys:"strip",catchall:Fi.create(),typeName:Ve.ZodObject,...Ye(e)});class Ia extends it{_parse(e){const{ctx:t}=this._processInputParams(e),n=this._def.options;function s(r){for(const o of r)if(o.result.status==="valid")return o.result;for(const o of r)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;const a=r.map(o=>new gi(o.ctx.common.issues));return de(t,{code:re.invalid_union,unionErrors:a}),Ge}if(t.common.async)return Promise.all(n.map(async r=>{const a={...t,common:{...t.common,issues:[]},parent:null};return{result:await r._parseAsync({data:t.data,path:t.path,parent:a}),ctx:a}})).then(s);{let r;const a=[];for(const l of n){const c={...t,common:{...t.common,issues:[]},parent:null},u=l._parseSync({data:t.data,path:t.path,parent:c});if(u.status==="valid")return u;u.status==="dirty"&&!r&&(r={result:u,ctx:c}),c.common.issues.length&&a.push(c.common.issues)}if(r)return t.common.issues.push(...r.ctx.common.issues),r.result;const o=a.map(l=>new gi(l));return de(t,{code:re.invalid_union,unionErrors:o}),Ge}}get options(){return this._def.options}}Ia.create=(i,e)=>new Ia({options:i,typeName:Ve.ZodUnion,...Ye(e)});const xi=i=>i instanceof ol?xi(i.schema):i instanceof ss?xi(i.innerType()):i instanceof Na?[i.value]:i instanceof is?i.options:i instanceof ll?at.objectValues(i.enum):i instanceof Fa?xi(i._def.innerType):i instanceof il?[void 0]:i instanceof sl?[null]:i instanceof vi?[void 0,...xi(i.unwrap())]:i instanceof rs?[null,...xi(i.unwrap())]:i instanceof Zu||i instanceof Ba?xi(i.unwrap()):i instanceof ka?xi(i._def.innerType):[];class rl extends it{_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==xe.object)return de(t,{code:re.invalid_type,expected:xe.object,received:t.parsedType}),Ge;const n=this.discriminator,s=t.data[n],r=this.optionsMap.get(s);return r?t.common.async?r._parseAsync({data:t.data,path:t.path,parent:t}):r._parseSync({data:t.data,path:t.path,parent:t}):(de(t,{code:re.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[n]}),Ge)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,t,n){const s=new Map;for(const r of t){const a=xi(r.shape[e]);if(!a.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(const o of a){if(s.has(o))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(o)}`);s.set(o,r)}}return new rl({typeName:Ve.ZodDiscriminatedUnion,discriminator:e,options:t,optionsMap:s,...Ye(n)})}}function al(i,e){const t=Ui(i),n=Ui(e);if(i===e)return{valid:!0,data:i};if(t===xe.object&&n===xe.object){const s=at.objectKeys(e),r=at.objectKeys(i).filter(o=>s.indexOf(o)!==-1),a={...i,...e};for(const o of r){const l=al(i[o],e[o]);if(!l.valid)return{valid:!1};a[o]=l.data}return{valid:!0,data:a}}else if(t===xe.array&&n===xe.array){if(i.length!==e.length)return{valid:!1};const s=[];for(let r=0;r<i.length;r++){const a=i[r],o=e[r],l=al(a,o);if(!l.valid)return{valid:!1};s.push(l.data)}return{valid:!0,data:s}}else return t===xe.date&&n===xe.date&&+i==+e?{valid:!0,data:i}:{valid:!1}}class La extends it{_parse(e){const{status:t,ctx:n}=this._processInputParams(e),s=(r,a)=>{if(Fu(r)||Fu(a))return Ge;const o=al(r.value,a.value);return o.valid?((ku(r)||ku(a))&&t.dirty(),{status:t.value,value:o.data}):(de(n,{code:re.invalid_intersection_types}),Ge)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([r,a])=>s(r,a)):s(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}}La.create=(i,e,t)=>new La({left:i,right:e,typeName:Ve.ZodIntersection,...Ye(t)});class ns extends it{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==xe.array)return de(n,{code:re.invalid_type,expected:xe.array,received:n.parsedType}),Ge;if(n.data.length<this._def.items.length)return de(n,{code:re.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),Ge;!this._def.rest&&n.data.length>this._def.items.length&&(de(n,{code:re.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const r=[...n.data].map((a,o)=>{const l=this._def.items[o]||this._def.rest;return l?l._parse(new Jn(n,a,n.path,o)):null}).filter(a=>!!a);return n.common.async?Promise.all(r).then(a=>fn.mergeArray(t,a)):fn.mergeArray(t,r)}get items(){return this._def.items}rest(e){return new ns({...this._def,rest:e})}}ns.create=(i,e)=>{if(!Array.isArray(i))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new ns({items:i,typeName:Ve.ZodTuple,rest:null,...Ye(e)})};class Da extends it{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==xe.object)return de(n,{code:re.invalid_type,expected:xe.object,received:n.parsedType}),Ge;const s=[],r=this._def.keyType,a=this._def.valueType;for(const o in n.data)s.push({key:r._parse(new Jn(n,o,n.path,o)),value:a._parse(new Jn(n,n.data[o],n.path,o)),alwaysSet:o in n.data});return n.common.async?fn.mergeObjectAsync(t,s):fn.mergeObjectSync(t,s)}get element(){return this._def.valueType}static create(e,t,n){return t instanceof it?new Da({keyType:e,valueType:t,typeName:Ve.ZodRecord,...Ye(n)}):new Da({keyType:_i.create(),valueType:e,typeName:Ve.ZodRecord,...Ye(t)})}}class Xu extends it{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==xe.map)return de(n,{code:re.invalid_type,expected:xe.map,received:n.parsedType}),Ge;const s=this._def.keyType,r=this._def.valueType,a=[...n.data.entries()].map(([o,l],c)=>({key:s._parse(new Jn(n,o,n.path,[c,"key"])),value:r._parse(new Jn(n,l,n.path,[c,"value"]))}));if(n.common.async){const o=new Map;return Promise.resolve().then(async()=>{for(const l of a){const c=await l.key,u=await l.value;if(c.status==="aborted"||u.status==="aborted")return Ge;(c.status==="dirty"||u.status==="dirty")&&t.dirty(),o.set(c.value,u.value)}return{status:t.value,value:o}})}else{const o=new Map;for(const l of a){const c=l.key,u=l.value;if(c.status==="aborted"||u.status==="aborted")return Ge;(c.status==="dirty"||u.status==="dirty")&&t.dirty(),o.set(c.value,u.value)}return{status:t.value,value:o}}}}Xu.create=(i,e,t)=>new Xu({valueType:e,keyType:i,typeName:Ve.ZodMap,...Ye(t)});class wr extends it{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==xe.set)return de(n,{code:re.invalid_type,expected:xe.set,received:n.parsedType}),Ge;const s=this._def;s.minSize!==null&&n.data.size<s.minSize.value&&(de(n,{code:re.too_small,minimum:s.minSize.value,type:"set",inclusive:!0,exact:!1,message:s.minSize.message}),t.dirty()),s.maxSize!==null&&n.data.size>s.maxSize.value&&(de(n,{code:re.too_big,maximum:s.maxSize.value,type:"set",inclusive:!0,exact:!1,message:s.maxSize.message}),t.dirty());const r=this._def.valueType;function a(l){const c=new Set;for(const u of l){if(u.status==="aborted")return Ge;u.status==="dirty"&&t.dirty(),c.add(u.value)}return{status:t.value,value:c}}const o=[...n.data.values()].map((l,c)=>r._parse(new Jn(n,l,n.path,c)));return n.common.async?Promise.all(o).then(l=>a(l)):a(o)}min(e,t){return new wr({...this._def,minSize:{value:e,message:Ae.toString(t)}})}max(e,t){return new wr({...this._def,maxSize:{value:e,message:Ae.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}wr.create=(i,e)=>new wr({valueType:i,minSize:null,maxSize:null,typeName:Ve.ZodSet,...Ye(e)});class ol extends it{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}ol.create=(i,e)=>new ol({getter:i,typeName:Ve.ZodLazy,...Ye(e)});class Na extends it{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return de(t,{received:t.data,code:re.invalid_literal,expected:this._def.value}),Ge}return{status:"valid",value:e.data}}get value(){return this._def.value}}Na.create=(i,e)=>new Na({value:i,typeName:Ve.ZodLiteral,...Ye(e)});function qu(i,e){return new is({values:i,typeName:Ve.ZodEnum,...Ye(e)})}class is extends it{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),n=this._def.values;return de(t,{expected:at.joinValues(n),received:t.parsedType,code:re.invalid_type}),Ge}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),n=this._def.values;return de(t,{received:t.data,code:re.invalid_enum_value,options:n}),Ge}return Rn(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return is.create(e,{...this._def,...t})}exclude(e,t=this._def){return is.create(this.options.filter(n=>!e.includes(n)),{...this._def,...t})}}is.create=qu;class ll extends it{_parse(e){const t=at.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==xe.string&&n.parsedType!==xe.number){const s=at.objectValues(t);return de(n,{expected:at.joinValues(s),received:n.parsedType,code:re.invalid_type}),Ge}if(this._cache||(this._cache=new Set(at.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const s=at.objectValues(t);return de(n,{received:n.data,code:re.invalid_enum_value,options:s}),Ge}return Rn(e.data)}get enum(){return this._def.values}}ll.create=(i,e)=>new ll({values:i,typeName:Ve.ZodNativeEnum,...Ye(e)});class Ua extends it{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==xe.promise&&t.common.async===!1)return de(t,{code:re.invalid_type,expected:xe.promise,received:t.parsedType}),Ge;const n=t.parsedType===xe.promise?t.data:Promise.resolve(t.data);return Rn(n.then(s=>this._def.type.parseAsync(s,{path:t.path,errorMap:t.common.contextualErrorMap})))}}Ua.create=(i,e)=>new Ua({type:i,typeName:Ve.ZodPromise,...Ye(e)});class ss extends it{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===Ve.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:n}=this._processInputParams(e),s=this._def.effect||null,r={addIssue:a=>{de(n,a),a.fatal?t.abort():t.dirty()},get path(){return n.path}};if(r.addIssue=r.addIssue.bind(r),s.type==="preprocess"){const a=s.transform(n.data,r);if(n.common.async)return Promise.resolve(a).then(async o=>{if(t.value==="aborted")return Ge;const l=await this._def.schema._parseAsync({data:o,path:n.path,parent:n});return l.status==="aborted"?Ge:l.status==="dirty"||t.value==="dirty"?Sr(l.value):l});{if(t.value==="aborted")return Ge;const o=this._def.schema._parseSync({data:a,path:n.path,parent:n});return o.status==="aborted"?Ge:o.status==="dirty"||t.value==="dirty"?Sr(o.value):o}}if(s.type==="refinement"){const a=o=>{const l=s.refinement(o,r);if(n.common.async)return Promise.resolve(l);if(l instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(n.common.async===!1){const o=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return o.status==="aborted"?Ge:(o.status==="dirty"&&t.dirty(),a(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(o=>o.status==="aborted"?Ge:(o.status==="dirty"&&t.dirty(),a(o.value).then(()=>({status:t.value,value:o.value}))))}if(s.type==="transform")if(n.common.async===!1){const a=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!Hs(a))return Ge;const o=s.transform(a.value,r);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(a=>Hs(a)?Promise.resolve(s.transform(a.value,r)).then(o=>({status:t.value,value:o})):Ge);at.assertNever(s)}}ss.create=(i,e,t)=>new ss({schema:i,typeName:Ve.ZodEffects,effect:e,...Ye(t)}),ss.createWithPreprocess=(i,e,t)=>new ss({schema:e,effect:{type:"preprocess",transform:i},typeName:Ve.ZodEffects,...Ye(t)});class vi extends it{_parse(e){return this._getType(e)===xe.undefined?Rn(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}vi.create=(i,e)=>new vi({innerType:i,typeName:Ve.ZodOptional,...Ye(e)});class rs extends it{_parse(e){return this._getType(e)===xe.null?Rn(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}rs.create=(i,e)=>new rs({innerType:i,typeName:Ve.ZodNullable,...Ye(e)});class Fa extends it{_parse(e){const{ctx:t}=this._processInputParams(e);let n=t.data;return t.parsedType===xe.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Fa.create=(i,e)=>new Fa({innerType:i,typeName:Ve.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...Ye(e)});class ka extends it{_parse(e){const{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},s=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return Ca(s)?s.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new gi(n.common.issues)},input:n.data})})):{status:"valid",value:s.status==="valid"?s.value:this._def.catchValue({get error(){return new gi(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}}ka.create=(i,e)=>new ka({innerType:i,typeName:Ve.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...Ye(e)});class ju extends it{_parse(e){if(this._getType(e)!==xe.nan){const n=this._getOrReturnCtx(e);return de(n,{code:re.invalid_type,expected:xe.nan,received:n.parsedType}),Ge}return{status:"valid",value:e.data}}}ju.create=i=>new ju({typeName:Ve.ZodNaN,...Ye(i)});class Zu extends it{_parse(e){const{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}}class cl extends it{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return r.status==="aborted"?Ge:r.status==="dirty"?(t.dirty(),Sr(r.value)):this._def.out._parseAsync({data:r.value,path:n.path,parent:n})})();{const s=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return s.status==="aborted"?Ge:s.status==="dirty"?(t.dirty(),{status:"dirty",value:s.value}):this._def.out._parseSync({data:s.value,path:n.path,parent:n})}}static create(e,t){return new cl({in:e,out:t,typeName:Ve.ZodPipeline})}}class Ba extends it{_parse(e){const t=this._def.innerType._parse(e),n=s=>(Hs(s)&&(s.value=Object.freeze(s.value)),s);return Ca(t)?t.then(s=>n(s)):n(t)}unwrap(){return this._def.innerType}}Ba.create=(i,e)=>new Ba({innerType:i,typeName:Ve.ZodReadonly,...Ye(e)});var Ve;(function(i){i.ZodString="ZodString",i.ZodNumber="ZodNumber",i.ZodNaN="ZodNaN",i.ZodBigInt="ZodBigInt",i.ZodBoolean="ZodBoolean",i.ZodDate="ZodDate",i.ZodSymbol="ZodSymbol",i.ZodUndefined="ZodUndefined",i.ZodNull="ZodNull",i.ZodAny="ZodAny",i.ZodUnknown="ZodUnknown",i.ZodNever="ZodNever",i.ZodVoid="ZodVoid",i.ZodArray="ZodArray",i.ZodObject="ZodObject",i.ZodUnion="ZodUnion",i.ZodDiscriminatedUnion="ZodDiscriminatedUnion",i.ZodIntersection="ZodIntersection",i.ZodTuple="ZodTuple",i.ZodRecord="ZodRecord",i.ZodMap="ZodMap",i.ZodSet="ZodSet",i.ZodFunction="ZodFunction",i.ZodLazy="ZodLazy",i.ZodLiteral="ZodLiteral",i.ZodEnum="ZodEnum",i.ZodEffects="ZodEffects",i.ZodNativeEnum="ZodNativeEnum",i.ZodOptional="ZodOptional",i.ZodNullable="ZodNullable",i.ZodDefault="ZodDefault",i.ZodCatch="ZodCatch",i.ZodPromise="ZodPromise",i.ZodBranded="ZodBranded",i.ZodPipeline="ZodPipeline",i.ZodReadonly="ZodReadonly"})(Ve||(Ve={}));const ct=_i.create,gt=Ws.create,ki=nl.create;Fi.create;const qs=ei.create,Ct=jt.create,$u=Ia.create,Yu=rl.create;La.create,ns.create;const N_=Da.create,Oe=Na.create,Ku=is.create;Ua.create,vi.create,rs.create;const ti=2,ut="playedu-game-sdk",Ft=$u([Oe(1),Oe(2)]),U_=$u([gt().finite(),ct().max(64),ki()]),Oa=N_(U_);Yu("type",[Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("ready"),gameId:ct().min(2).max(40),gameVersion:ct().min(1).max(32)}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("requestQuestion"),mode:Ku(["inline","overlay"]).optional(),maxChoices:gt().int().min(2).max(4).optional(),context:ct().max(48).optional(),reason:ct().max(40).optional()}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("submitAnswer"),token:ct().min(4).max(40),choiceIndex:gt().int().min(-1).max(3),responseMs:gt().int().min(0).max(12e4)}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("reportPerformance"),value:gt().finite().min(0).max(1e7),difficulty:ct().min(1).max(24),crashes:gt().int().min(0).max(500).optional(),matchResult:Ct({placement:gt().int().min(1).max(16),totalPlayers:gt().int().min(2).max(16),margin:gt().min(0).max(1).default(.5),opponentIds:qs(ct().max(48)).max(15).default([]),vsBotsOnly:ki().default(!1)}).optional(),final:ki().optional()}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("loading"),pct:gt().min(0).max(100)}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("presenceJoin"),roomKey:ct().min(1).max(48),maxPlayers:gt().int().min(2).max(12).optional()}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("presenceUpdate"),state:Oa}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("presenceEvent"),eventType:ct().min(1).max(32),payload:Oa.optional()}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("saveGhost"),durationMs:gt().int().min(1e3).max(6e5),frames:qs(gt().finite()).max(600)})]);const F_=Yu("type",[Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("init"),difficulty:ct().min(1).max(24),roundLengthSec:gt().int().min(15).max(600),reducedMotion:ki(),perfIntervalMs:gt().int().min(5e3).max(3e4),presenceHz:gt().min(1).max(6).optional(),muted:ki().optional(),volume:gt().min(0).max(1).optional(),playerId:ct().max(64).optional(),playerName:ct().max(40).optional(),packId:ct().max(40).optional(),seed:gt().int().min(0).optional(),variant:ct().max(40).optional()}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("roundStart"),round:gt().int().min(1),difficulty:ct().min(1).max(24),roundEndsAt:gt(),seed:gt().int().min(0).optional(),variant:ct().max(40).optional(),roundLengthSec:gt().int().min(15).max(600).optional()}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("roundEnd"),round:gt().int().min(1)}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("pause")}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("resume")}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("questionStart")}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("inlineQuestion"),token:ct().min(4).max(40),prompt:ct().max(500),choices:qs(ct().max(500)).min(2).max(4),imageUrl:ct().max(500).nullable().optional(),timeLimitSec:gt().int().min(5).max(60),context:ct().max(48).optional()}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("questionResult"),token:ct().max(40).optional(),correct:ki(),streak:gt().int().min(0),pointsDelta:gt().int(),correctAnswer:ct().max(500).optional()}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("penaltyStart"),durationMs:gt().int().min(0).max(15e3),reason:Ku(["wrong_answer","timeout"])}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("penaltyEnd")}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("presencePeers"),roomKey:ct(),peers:qs(Ct({id:ct(),name:ct(),avatar:ct().nullable().optional(),bot:ki().optional(),state:Oa.optional()}))}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("presenceEvent"),fromId:ct(),eventType:ct(),payload:Oa.optional()}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("ghostsLoaded"),ghosts:qs(Ct({id:ct(),name:ct(),durationMs:gt().int(),frames:qs(gt())}))}),Ct({channel:Oe(ut),protocolVersion:Ft,type:Oe("audioSettings"),muted:ki(),volume:gt().min(0).max(1)})]);function k_(i,e="*"){let t=12e3,n=0,s=333,r=0,a={};const o=new Set,l=new Set,c=h=>{const f=F_.safeParse(h.data);if(!f.success)return;const g=f.data;switch(g.type){case"init":t=g.perfIntervalMs,g.presenceHz&&(s=Math.max(200,Math.round(1e3/Math.min(4,g.presenceHz)))),i.onInit?.(g);break;case"roundStart":i.onRoundStart?.(g);break;case"roundEnd":i.onRoundEnd?.(g);break;case"pause":i.onPause?.();break;case"resume":i.onResume?.();break;case"questionStart":i.onQuestionStart?.();break;case"inlineQuestion":i.onInlineQuestion?.(g);break;case"questionResult":i.onQuestionResult?.(g);break;case"penaltyStart":i.onPenaltyStart?.(g);break;case"penaltyEnd":i.onPenaltyEnd?.();break;case"presencePeers":for(const _ of o)_(g.peers,g.roomKey);break;case"presenceEvent":for(const _ of l)_(g.fromId,g.eventType,g.payload);break;case"ghostsLoaded":i.onGhostsLoaded?.(g.ghosts);break;case"audioSettings":i.onAudioSettings?.(g.muted,g.volume);break}};typeof window<"u"&&window.addEventListener("message",c);const u=h=>{typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.postMessage(h,e)};return{protocolVersion:ti,ready(h,f){u({channel:ut,protocolVersion:ti,type:"ready",gameId:h,gameVersion:f})},requestQuestion(h){u(typeof h=="string"||!h?{channel:ut,protocolVersion:ti,type:"requestQuestion",mode:"overlay",reason:h}:{channel:ut,protocolVersion:ti,type:"requestQuestion",mode:h.mode??"inline",maxChoices:h.maxChoices,context:h.context,reason:h.reason})},submitAnswer(h,f,g){u({channel:ut,protocolVersion:ti,type:"submitAnswer",token:h,choiceIndex:f,responseMs:Math.max(0,Math.round(g))})},reportPerformance(h){const f=Date.now();!h.final&&f-n<t*.85||(n=f,u({channel:ut,protocolVersion:ti,type:"reportPerformance",value:Math.max(0,Math.round(h.value)),difficulty:h.difficulty,crashes:h.crashes,matchResult:h.matchResult?{placement:h.matchResult.placement,totalPlayers:h.matchResult.totalPlayers,margin:h.matchResult.margin??.5,opponentIds:h.matchResult.opponentIds??[],vsBotsOnly:h.matchResult.vsBotsOnly??!1}:void 0,final:h.final}))},saveGhost(h,f){u({channel:ut,protocolVersion:ti,type:"saveGhost",durationMs:Math.max(1e3,Math.round(h)),frames:f.slice(0,600)})},presence:{join(h,f=8){a={},u({channel:ut,protocolVersion:ti,type:"presenceJoin",roomKey:h,maxPlayers:f})},update(h){const f=Date.now();if(f-r<s)return;const g={};let _=0;for(const[p,m]of Object.entries(h))a[p]!==m&&(g[p]=m,a[p]=m,_++);_!==0&&(r=f,u({channel:ut,protocolVersion:ti,type:"presenceUpdate",state:g}))},event(h,f){u({channel:ut,protocolVersion:ti,type:"presenceEvent",eventType:h,payload:f})},onPeers(h){return o.add(h),()=>o.delete(h)},onEvent(h){return l.add(h),()=>l.delete(h)}},destroy(){typeof window<"u"&&window.removeEventListener("message",c),o.clear(),l.clear()}}}class B_{constructor(e,t){Re(this,"deps");Re(this,"ready",null);Re(this,"wanted",!1);Re(this,"lastReq");Re(this,"polling",!1);Re(this,"round",0);Re(this,"timedOut",new Set);this.deps=e,this.lastReq=t}want(e){if(this.lastReq=e,this.ready){const t=this.ready;this.ready=null,queueMicrotask(()=>this.deps.deliver(t));return}this.wanted=!0,this.poll()}cancel(){this.wanted=!1}giveBack(e){this.ready??(this.ready=e)}receive(e){this.wanted?(this.wanted=!1,this.deps.deliver(e)):this.ready=e}startRound(e){e!==this.round&&(this.round=e,this.ready=null,this.poll())}prefetch(){this.poll()}markTimedOut(e){this.timedOut.add(e)}consumeTimeout(e){return e!==void 0&&this.timedOut.delete(e)}get hasReady(){return this.ready!==null}poll(){if(this.polling)return;this.polling=!0;const e=this.deps.setTimer??((n,s)=>setTimeout(n,s)),t=()=>{if(this.ready){this.polling=!1;return}this.deps.request(this.lastReq),e(t,this.deps.retryMs??700)};t()}}const O_=["#2f6bff","#e6246f","#12a150","#f59e0b"],z_=["A","B","C","D"],G_=['<circle cx="8" cy="8" r="6"/>','<path d="M8 1l7 7-7 7-7-7z"/>','<path d="M8 2l7 12H1z"/>','<rect x="2.5" y="2.5" width="11" height="11" rx="2"/>'],Qu=113.1,V_=`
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
@media (max-width:1500px){.qr-open .qr-yield{visibility:hidden}}
`;let Er=null;function H_(i){Er=i&&/^https:\/\//.test(i)?i:null}class W_{constructor(e,t){Re(this,"hudRoot");Re(this,"opts");Re(this,"el");Re(this,"prompt");Re(this,"tag");Re(this,"img");Re(this,"grid");Re(this,"ring");Re(this,"secs");Re(this,"chips",[]);Re(this,"lit",-1);if(this.hudRoot=e,this.opts=t,!document.getElementById("qr-css")){const s=document.createElement("style");s.id="qr-css",s.textContent=V_,document.head.appendChild(s)}this.el=document.createElement("div"),this.el.className="qr",this.el.dataset.testid="question-ribbon",this.el.setAttribute("role","group"),this.el.setAttribute("aria-label","Question"),this.el.style.setProperty("--qr-accent",t.accent),this.el.innerHTML=`<div class="qr-head"><img class="qr-img" alt="Picture for this question" hidden><div class="qr-text"><span class="qr-tag"></span><div class="qr-prompt" data-testid="question-prompt" aria-live="polite"></div></div><div class="qr-ring"><svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="18" fill="none" stroke="#e4e7f5" stroke-width="5"/><circle class="qr-prog" cx="23" cy="23" r="18" fill="none" stroke-width="5" stroke-linecap="round" stroke-dasharray="${Qu}"/></svg><span></span></div></div><div class="qr-grid"></div>`;const n=s=>this.el.querySelector(s);this.prompt=n(".qr-prompt"),this.tag=n(".qr-tag"),this.img=n(".qr-img"),this.grid=n(".qr-grid"),this.ring=n(".qr-prog"),this.secs=n(".qr-ring span"),e.appendChild(this.el)}get isOpen(){return this.el.classList.contains("on")}show(e,t,n={}){this.prompt.textContent=e,this.tag.textContent=n.tag??"",this.tag.hidden=!n.tag,this.img.hidden=Er===null,Er?this.img.src=Er:this.img.removeAttribute("src"),Er=null,this.lit=-1,this.grid.style.setProperty("--qr-n",String(t.length)),this.grid.replaceChildren(),this.chips=t.map((s,r)=>{const a=document.createElement("button");return a.type="button",a.className=`qr-chip${s.label.length>34?" long":""}`,a.dataset.laneIdx=String(r),a.tabIndex=n.pickable?0:-1,a.style.setProperty("--c",O_[r%4]),a.style.setProperty("--t",r%4===3?"#0b0f19":"#fff"),a.innerHTML=`<b>${z_[r]??r+1}<svg viewBox="0 0 16 16" aria-hidden="true">${G_[r%4]}</svg></b><span></span>`,a.querySelector("span").textContent=s.label,n.pickable&&a.addEventListener("click",()=>this.opts.onPick?.(r)),this.grid.appendChild(a),a}),this.el.classList.toggle("pick",!!n.pickable),this.el.classList.remove("aim","hurry"),this.el.classList.add("on"),this.hudRoot.classList.add("qr-open")}hide(){this.el.classList.remove("on"),this.hudRoot.classList.remove("qr-open"),this.chips=[],this.lit=-1}setLit(e){e!==this.lit&&(this.lit=e,this.el.classList.toggle("aim",e>=0),this.chips.forEach((t,n)=>{t.classList.toggle("lit",n===e),t.dataset.lit=String(n===e)}))}get litIndex(){return this.lit}setTime(e,t){const n=Math.max(0,e);this.secs.textContent=String(Math.ceil(n)),this.ring.setAttribute("stroke-dashoffset",(Qu*(1-Math.min(1,n/Math.max(1,t)))).toFixed(1)),this.ring.setAttribute("stroke",n<=3?"#ff4d6d":"#21c17a"),this.el.classList.toggle("hurry",n<=3)}get promptFontPx(){return this.isOpen&&parseFloat(getComputedStyle(this.prompt).fontSize)||0}}function za(i,e,t,n){const s=e.trim().split(/\s+/);for(let r=n.max;;r-=2){i.font=`${n.weight} ${r}px ${n.family}`;const a=[];let o="";for(const h of s){const f=o?`${o} ${h}`:h;o&&i.measureText(f).width>t.w?(a.push(o),o=h):o=f}o&&a.push(o);const l=r*1.12;if(!(a.length*l<=t.h&&a.every(h=>i.measureText(h).width<=t.w))&&r>n.min)continue;const u=a.slice(0,Math.max(1,Math.floor(t.h/l)));u.length<a.length&&(u[u.length-1]=`${u[u.length-1].slice(0,-1)}…`),i.textAlign="center",i.textBaseline="middle";const d=t.y+t.h/2-(u.length-1)*l/2;u.forEach((h,f)=>i.fillText(h,t.x+t.w/2,d+f*l,t.w));return}}const Ju=[{prompt:"What is 8 × 7?",choices:["56","54","63","48"],correctIndex:0},{prompt:"Which planet is closest to the Sun?",choices:["Mercury","Venus","Mars","Earth"],correctIndex:0},{prompt:"What is the capital of Japan?",choices:["Tokyo","Kyoto","Osaka","Sapporo"],correctIndex:0},{prompt:"Water boils at what temperature (°C)?",choices:["100°C","90°C","80°C","120°C"],correctIndex:0},{prompt:"How many continents are on Earth?",choices:["7","6","5","8"],correctIndex:0},{prompt:"Which gas do plants absorb for photosynthesis?",choices:["Carbon dioxide","Oxygen","Helium","Neon"],correctIndex:0}];function X_(i){const e=typeof window<"u"&&window.parent===window;let t=0,n=0;const s=new Map;let r=0;const a=i.handlers,o=k_({...a,onRoundStart:c=>{l.startRound(c.round),a.onRoundStart?.(c)},onInlineQuestion:c=>l.receive(c),onQuestionResult:c=>{if(l.consumeTimeout(c.token)){r=Date.now()+1e3;return}a.onQuestionResult?.(c)},onPenaltyStart:c=>{Date.now()<r||a.onPenaltyStart?.(c)}}),l=new B_({request:c=>o.requestQuestion({mode:"inline",...c}),deliver:c=>{H_(c.imageUrl),a.onInlineQuestion?.(c)}},{maxChoices:4});return queueMicrotask(()=>o.ready(i.gameId,i.gameVersion)),e&&window.setTimeout(()=>{i.handlers.onInit?.({channel:"playedu-game-sdk",protocolVersion:2,type:"init",difficulty:"normal",roundLengthSec:90,reducedMotion:!1,perfIntervalMs:1e4,presenceHz:3,muted:!1,volume:.7,playerId:"local_player",playerName:"Player"}),i.handlers.onRoundStart?.({channel:"playedu-game-sdk",protocolVersion:2,type:"roundStart",round:1,difficulty:"normal",roundEndsAt:Date.now()+9e4})},150),{client:o,isStandalone:e,requestInlineQuestion(c){if(e){const u=Ju[t%Ju.length];t++;const d=c?.maxChoices??4,h=Array.from({length:Math.min(d,u.choices.length)},(v,y)=>y),f=t%h.length,g=h.map((v,y)=>h[(y+f)%h.length]),_=g.map(v=>u.choices[v]),p=g.indexOf(u.correctIndex),m=`demo_${t}`;s.set(m,{idx:p,text:u.choices[u.correctIndex]}),i.handlers.onInlineQuestion?.({channel:"playedu-game-sdk",protocolVersion:2,type:"inlineQuestion",token:m,prompt:u.prompt,choices:_,timeLimitSec:15,context:c?.context});return}l.want(c??{maxChoices:4})},cancelInlineQuestion:()=>l.cancel(),returnInlineQuestion:c=>l.giveBack(c),submitTimeout(c,u){return e?!1:(l.markTimedOut(c),o.submitAnswer(c,-1,u),l.prefetch(),!0)},submitInlineAnswer(c,u,d){if(e&&s.has(c)){const h=s.get(c);s.delete(c);const f=u===h.idx;n=f?n+1:0,i.handlers.onQuestionResult?.({channel:"playedu-game-sdk",protocolVersion:2,type:"questionResult",token:c,correct:f,streak:n,pointsDelta:f?120:-25,correctAnswer:h.text}),f||(i.handlers.onPenaltyStart?.({channel:"playedu-game-sdk",protocolVersion:2,type:"penaltyStart",durationMs:2500,reason:"wrong_answer"}),window.setTimeout(()=>i.handlers.onPenaltyEnd?.(),2500));return}o.submitAnswer(c,u,d),l.prefetch()},onPeers:c=>o.presence.onPeers(c),onEvent:c=>o.presence.onEvent(c)}}class q_{constructor(e){Re(this,"apply");Re(this,"reasons",new Set);this.apply=e,document.addEventListener("visibilitychange",()=>this.set("hidden",document.hidden))}set(e,t){const n=this.reasons.size>0;t?this.reasons.add(e):this.reasons.delete(e);const s=this.reasons.size>0;n!==s&&this.apply(s)}has(e){return this.reasons.has(e)}}function j_(i,e){if(!window.matchMedia?.("(pointer: coarse)").matches)return;const t=document.createElement("div");t.setAttribute("aria-hidden","true"),t.style.cssText="position:absolute;left:18px;bottom:78px;width:124px;height:124px;border-radius:50%;background:rgba(11,15,25,.42);border:3px solid rgba(255,255,255,.55);z-index:27;touch-action:none;pointer-events:auto;";const n=document.createElement("div");n.style.cssText="position:absolute;left:35px;top:35px;width:54px;height:54px;border-radius:50%;background:#fff;opacity:.92;box-shadow:0 3px 0 rgba(0,0,0,.4);pointer-events:none;",t.appendChild(n),i.appendChild(t);let s=null;const r=(l,c)=>{e.state.left=l<-14,e.state.right=l>14,e.state.up=c<-14,e.state.down=c>14,n.style.transform=`translate(${l}px,${c}px)`},a=l=>{if(l.pointerId!==s)return;const c=t.getBoundingClientRect();let u=l.clientX-(c.left+c.width/2),d=l.clientY-(c.top+c.height/2);const h=Math.hypot(u,d);h>38&&(u=u/h*38,d=d/h*38),r(u,d)},o=l=>{l.pointerId===s&&(s=null,r(0,0))};t.addEventListener("pointerdown",l=>{l.stopPropagation(),s=l.pointerId,t.setPointerCapture(s),a(l)}),t.addEventListener("pointermove",a),t.addEventListener("pointerup",o),t.addEventListener("pointercancel",o)}function Ga(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new en;let c=0;for(let u=0;u<i.length;++u){const d=i[u];let h=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(t){let u=0;const d=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+u);u+=i[h].attributes.position.count}l.setIndex(d)}for(const u in r){const d=ed(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<d;++h){const f=[];for(let _=0;_<a[u].length;++_)f.push(a[u][_][h]);const g=ed(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function ed(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const a=new e(r),o=new Mt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const d=l/t;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<t;g++){const _=u.getComponent(h,g);o.setComponent(h+d,g,_)}}else a.set(u.array,l);l+=u.count*t}return s!==void 0&&(o.gpuType=s),o}function td(i,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===2||e===1){let t=i.getIndex();if(t===null){const a=[],o=i.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);i.setIndex(a),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===2)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class Z_ extends Os{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new J_(t)}),this.register(function(t){return new ex(t)}),this.register(function(t){return new cx(t)}),this.register(function(t){return new ux(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new nx(t)}),this.register(function(t){return new ix(t)}),this.register(function(t){return new sx(t)}),this.register(function(t){return new rx(t)}),this.register(function(t){return new Q_(t)}),this.register(function(t){return new ax(t)}),this.register(function(t){return new tx(t)}),this.register(function(t){return new lx(t)}),this.register(function(t){return new ox(t)}),this.register(function(t){return new Y_(t)}),this.register(function(t){return new hx(t)}),this.register(function(t){return new fx(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=Mr.extractUrlBase(e);a=Mr.resolveURL(c,this.path)}else a=Mr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qc(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===nd){try{a[nt.KHR_BINARY_GLTF]=new px(e)}catch(d){s&&s(d);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new Ax(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case nt.KHR_MATERIALS_UNLIT:a[d]=new K_;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[d]=new mx(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[d]=new gx;break;case nt.KHR_MESH_QUANTIZATION:a[d]=new _x;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function $_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Y_{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new ge(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],cn);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new iu(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Bf(u),c.distance=d;break;case"spot":c=new Ff(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,yi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class K_{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return bn}extendParams(e,t,n){const s=[];e.color=new ge(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],cn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Et))}return Promise.all(s)}}class Q_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class J_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(o,o)}return Promise.all(r)}}class ex{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class tx{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class nx{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new ge(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],cn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Et)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class ix{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class sx{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new ge().setRGB(o[0],o[1],o[2],cn),Promise.all(r)}}class rx{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class ax{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new ge().setRGB(o[0],o[1],o[2],cn),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Et)),Promise.all(r)}}class ox{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class lx{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class cx{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class ux{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class dx{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,a.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class hx{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}}class fx{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Cn.TRIANGLES&&c.mode!==Cn.TRIANGLE_STRIP&&c.mode!==Cn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(u=>(l[c]=u,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const u=c.pop(),d=u.isGroup?u.children:[u],h=c[0].count,f=[];for(const g of d){const _=new Ue,p=new C,m=new Xt,v=new C(1,1,1),y=new Di(g.geometry,g.material,h);for(let x=0;x<h;x++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,x),l.SCALE&&v.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,_.compose(p,m,v));for(const x in l)if(x==="_COLOR_0"){const E=l[x];y.instanceColor=new Io(E.array,E.itemSize,E.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);Lt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const nd="glTF",Ar=12,id={JSON:1313821514,BIN:5130562};class px{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ar),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==nd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ar,r=new DataView(e,Ar);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===id.JSON){const c=new Uint8Array(e,Ar+a,o);this.content=n.decode(c)}else if(l===id.BIN){const c=Ar+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class mx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const u in a){const d=dl[u]||u.toLowerCase();o[d]=a[u]}for(const u in e.attributes){const d=dl[u]||u.toLowerCase();if(a[u]!==void 0){const h=n.accessors[e.attributes[u]],f=js[h.componentType];c[d]=f.name,l[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(const g in f.attributes){const _=f.attributes[g],p=l[g];p!==void 0&&(_.normalized=p)}d(f)},o,c,cn,h)})})}}class gx{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class _x{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}}class sd extends vr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,g=e*c,_=g-c,p=-2*f+3*h,m=f-h,v=1-p,y=m-h+d;for(let x=0;x!==o;x++){const E=a[_+x+o],A=a[_+x+l]*u,R=a[g+x+o],P=a[g+x]*u;r[x]=v*E+y*A+p*R+m*P}return r}}const xx=new Xt;class vx extends sd{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return xx.fromArray(r).normalize().toArray(r),r}}const Cn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},js={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},rd={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},ad={33071:1001,33648:1002,10497:1e3},ul={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},dl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Bi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yx={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},hl={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Mx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Tn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),i.DefaultMaterial}function as(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function bx(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,u=e.length;c<u;c++){const d=e[c];if(n){const h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(s){const h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(r){const h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const u=c[0],d=c[1],h=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function Sx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Tx(i){let e;const t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+fl(t.attributes):e=i.indices+":"+fl(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+fl(i.targets[n]);return e}function fl(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function pl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function wx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ex=new Ue;class Ax{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new $_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?this.textureLoader=new Jc(this.options.manager):this.textureLoader=new zf(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qc(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return as(r,o,s),yi(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,u]of a.children.entries())r(u,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(Mr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=ul[s.type],o=js[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Mt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=ul[s.type],c=js[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let _,p;if(f&&f!==d){const m=Math.floor(h/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let y=t.cache.get(v);y||(_=new c(o,m*f,s.count*f/u),y=new df(_,f/u),t.cache.add(v,y)),p=new Ao(y,l,h%f/u,g)}else o===null?_=new c(s.count*l):_=new c(o,h,s.count*l),p=new Mt(_,l,g);if(s.sparse!==void 0){const m=ul.SCALAR,v=js[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,E=new v(a[1],y,s.sparse.count*m),A=new c(a[2],x,s.sparse.count*l);o!==null&&(p=new Mt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,P=E.length;R<P;R++){const T=E[R];if(p.setX(T,A[R*l]),l>=2&&p.setY(T,A[R*l+1]),l>=3&&p.setZ(T,A[R*l+2]),l>=4&&p.setW(T,A[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const h=(r.samplers||{})[a.sampler]||{};return u.magFilter=rd[h.magFilter]||1006,u.minFilter=rd[h.minFilter]||1008,u.wrapS=ad[h.wrapS]||1e3,u.wrapT=ad[h.wrapT]||1e3,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==1003&&u.minFilter!==1006,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1;if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const h=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(h),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(d){return new Promise(function(h,f){let g=h;t.isImageBitmapLoader===!0&&(g=function(_){const p=new $t(_);p.needsUpdate=!0,h(p)}),t.load(Mr.resolveURL(d,r.path),g,void 0,f)})}).then(function(d){return c===!0&&o.revokeObjectURL(l),yi(d,a),d.userData.mimeType=a.mimeType||wx(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Wc,$n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Oc,$n.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Tn}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){const d=s[nt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),c.push(d.extendParams(o,r,t))}else{const d=r.pbrMetallicRoughness||{};if(o.color=new ge(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],cn),o.opacity=h[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",d.baseColorTexture,Et)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=2);const u=r.alphaMode||hl.OPAQUE;if(u===hl.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===hl.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==bn&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==bn&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==bn){const d=r.emissiveFactor;o.emissive=new ge().setRGB(d[0],d[1],d[2],cn)}return r.emissiveTexture!==void 0&&a!==bn&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Et)),Promise.all(c).then(function(){const d=new a(o);return r.name&&(d.name=r.name),yi(d,r),t.associations.set(d,{materials:e}),r.extensions&&as(s,d,r),d})}createUniqueName(e){const t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return od(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],u=Tx(c),d=s[u];if(d)a.push(d.promise);else{let h;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?h=r(c):h=od(new en,c,t),s[u]={primitive:c,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const u=a[l].material===void 0?Mx(this.cache):this.getDependency("material",a[l].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,g=u.length;f<g;f++){const _=u[f],p=a[f];let m;const v=c[f];if(p.mode===Cn.TRIANGLES||p.mode===Cn.TRIANGLE_STRIP||p.mode===Cn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new ff(_,v):new Dt(_,v),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Cn.TRIANGLE_STRIP?m.geometry=td(m.geometry,1):p.mode===Cn.TRIANGLE_FAN&&(m.geometry=td(m.geometry,2));else if(p.mode===Cn.LINES)m=new xf(_,v);else if(p.mode===Cn.LINE_STRIP)m=new Uo(_,v);else if(p.mode===Cn.LINE_LOOP)m=new vf(_,v);else if(p.mode===Cn.POINTS)m=new va(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&Sx(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),yi(m,r),p.extensions&&as(s,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&as(s,d[0],r),d[0];const h=new Ot;r.extensions&&as(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new dn(Rt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ba(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,u=a.length;c<u;c++){const d=a[c];if(d){o.push(d);const h=new Ue;r!==null&&h.fromArray(r.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Po(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){const f=s.channels[d],g=s.samplers[f.sampler],_=f.target,p=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){const h=d[0],f=d[1],g=d[2],_=d[3],p=d[4],m=[];for(let v=0,y=h.length;v<y;v++){const x=h[v],E=f[v],A=g[v],R=_[v],P=p[v];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const T=n._createAnimationTracks(x,E,A,R,P);if(T)for(let b=0;b<T.length;b++)m.push(T[b])}return new Oo(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,u=o.length;c<u;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const u=c[0],d=c[1],h=c[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,Ex)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let u;if(r.isBone===!0?u=new Nc:c.length>1?u=new Ot:c.length===1?u=c[0]:u=new Lt,u!==c[0])for(let d=0,h=c.length;d<h;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=a),yi(u,r),r.extensions&&as(n,u,r),r.matrix!==void 0){const d=new Ue;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Ot;n.name&&(r.name=s.createUniqueName(n.name)),yi(r,n),n.extensions&&as(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let u=0,d=l.length;u<d;u++)r.add(l[u]);const c=u=>{const d=new Map;for(const[h,f]of s.associations)(h instanceof $n||h instanceof $t)&&d.set(h,f);return u.traverse(h=>{const f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];Bi[r.path]===Bi.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(o);let c;switch(Bi[r.path]){case Bi.weights:c=Us;break;case Bi.rotation:c=Fs;break;case Bi.position:case Bi.scale:c=Bs;break;default:switch(n.itemSize){case 1:c=Us;break;case 2:case 3:default:c=Bs;break}break}const u=s.interpolation!==void 0?yx[s.interpolation]:2301,d=this._getArrayFromAccessor(n);for(let h=0,f=l.length;h<f;h++){const g=new c(l[h]+"."+Bi[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),a.push(g)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=pl(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Fs?vx:sd;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Rx(i,e,t){const n=e.attributes,s=new oi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),o.normalized){const u=pl(js[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new C,l=new C;for(let c=0,u=r.length;c<u;c++){const d=r[c];if(d.POSITION!==void 0){const h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){const _=pl(js[h.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new jn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function od(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=dl[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return st.workingColorSpace!==cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),yi(i,e),Rx(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?bx(i,e.targets,t):i})}function Cx(i){const e=new Map,t=new Map,n=i.clone();return ld(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ld(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ld(i.children[n],e.children[n],t)}const cd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Zs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Px=new ba(-1,1,1,-1,0,1);class Ix extends en{constructor(){super(),this.setAttribute("position",new nn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nn([0,2,0,0,2,0],2))}}const Lx=new Ix;class ml{constructor(e){this._mesh=new Dt(Lx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Px)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ud extends Zs{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=mr.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ml(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class dd extends Zs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Dx extends Zs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Nx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ze);this._width=n.width,this._height=n.height,t=new On(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ud(cd),this.copyPass.material.blending=0,this.clock=new Vf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}dd!==void 0&&(a instanceof dd?n=!0:a instanceof Dx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ux extends Zs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ge}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Fx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class $s extends Zs{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new ge(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new On(r,a,{type:1016}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new On(r,a,{type:1016});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new On(r,a,{type:1016});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=Fx;this.highPassUniforms=mr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ze(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=cd;this.copyUniforms=mr.clone(u.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ge,this.oldClearAlpha=1,this.basic=new bn,this.fsQuad=new ml(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ze(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=$s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=$s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new tn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}$s.BlurDirectionX=new ze(1,0),$s.BlurDirectionY=new ze(0,1);const kx={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Bx extends Zs{constructor(){super();const e=kx;this.uniforms=mr.clone(e.uniforms),this.material=new yf({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ml(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ox={uniforms:{tDiffuse:{value:null},uVignette:{value:.28},uSaturation:{value:1.08},uWarmth:{value:.02},uSpeedBlur:{value:0}},vertexShader:`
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
  `},Va=["flame","star","smoke","ring","spark"],zx={flame:"flame_05_rotated",star:"spark_06_rotated",smoke:"flame_06_rotated",ring:"muzzle_01_rotated",spark:"spark_05_rotated"},Gx={boost:"flame",confetti:"star",dust:"smoke",slime:"smoke",impact:"ring",spark:"spark"};class Vx{constructor(e,t=160){this.size=t,this.firedEffectTypes=new Set,this.geo=new en,this.count=0,this.pos=new Float32Array(t*3),this.tint=new Float32Array(t*3),this.look=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t*3),this.geo.setAttribute("position",new Mt(this.pos,3).setUsage(35048)),this.geo.setAttribute("aTint",new Mt(this.tint,3).setUsage(35048)),this.geo.setAttribute("aLook",new Mt(this.look,3).setUsage(35048)),this.geo.setDrawRange(0,0);const n=document.createElement("canvas");n.width=128*Va.length,n.height=128;const s=new fi(n);s.generateMipmaps=!1,s.minFilter=1006,Va.forEach((l,c)=>{const u=new Image;u.crossOrigin="anonymous",u.onload=()=>{n.getContext("2d").drawImage(u,c*128,0,128,128),s.needsUpdate=!0},u.src=`../../assets/vendor/kenney-particles/PNG (Black background)/Rotated/${zx[l]}.png`});const r=new tn({uniforms:{uAtlas:{value:s},uHalf:{value:300}},vertexShader:`
        attribute vec3 aTint; attribute vec3 aLook; uniform float uHalf; varying vec3 vTint; varying vec2 vLook;
        void main() {
          vTint = aTint; vLook = aLook.yz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aLook.x * projectionMatrix[1][1] * uHalf / gl_Position.w;
        }`,fragmentShader:`
        uniform sampler2D uAtlas; varying vec3 vTint; varying vec2 vLook;
        void main() {
          vec2 uv = vec2((vLook.y + clamp(gl_PointCoord.x, 0.01, 0.99)) / ${Va.length}.0, 1.0 - gl_PointCoord.y);
          gl_FragColor = vec4(pow(texture2D(uAtlas, uv).rgb, vec3(2.2)) * vTint * vLook.x, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,blending:2}),a=new va(this.geo,r);a.frustumCulled=!1,a.userData.isVfx=!0;const o=new ze;a.onBeforeRender=l=>{r.uniforms.uHalf.value=l.getDrawingBufferSize(o).y/2},e.add(a)}emit(e,t,n,s,r,a=14,o=7,l=.9){this.firedEffectTypes.add(e);const c=Va.indexOf(Gx[e]);for(let u=0;u<a&&this.count<this.size;u++){const d=this.count++*3,h=l*(.7+Math.random()*.65),f=Math.random()*Math.PI*2,g=(.3+Math.random()*.8)*o;this.pos.set([t,n,s],d),Hx.setHex(r[u%r.length]).toArray(this.tint,d),this.look.set([h,.95,c],d),this.vel.set([Math.cos(f)*g,2+Math.random()*o*.85,Math.sin(f)*g],d),this.life.set([0,.4+Math.random()*.35,h],d)}}update(e,t=14){const{pos:n,vel:s,life:r,look:a}=this;for(let o=this.count-1;o>=0;o--){const l=o*3;if(r[l]+=e,r[l]>=r[l+1]){const u=--this.count*3;if(u!==l)for(const d of[n,s,r,a,this.tint])d.copyWithin(l,u,u+3);continue}s[l+1]-=t*e,n[l]+=s[l]*e,n[l+1]+=s[l+1]*e,n[l+2]+=s[l+2]*e;const c=1-r[l]/r[l+1];a[l]=r[l+2]*(.5+c*.7),a[l+1]=c}if(this.geo.setDrawRange(0,this.count),this.count>0)for(const o of["position","aTint","aLook"])this.geo.getAttribute(o).needsUpdate=!0}}const Hx=new ge;function hd(i,e=!0,t=!0){i.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)})}function gl(i,e){i.userData.gltfModel=e,i.traverse(t=>{t.userData.gltfModel=e})}function Wx(i){const e=Math.max(320,i.container.clientWidth||window.innerWidth),t=Math.max(240,i.container.clientHeight||window.innerHeight),n=new uf;n.background=new ge(i.skyColor),n.fog=new ca(i.fogColor,i.fogNear,i.fogFar);const s=new dn(i.fov??60,e/t,.2,i.fogFar+180),r=new s_({antialias:!0,powerPreference:"high-performance"});r.info.autoReset=!1,r.debug.checkShaderErrors=!1,r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),r.setSize(e,t),r.outputColorSpace=Et,r.toneMapping=4,r.toneMappingExposure=1.08;const a=i.shadows!==!1;a&&(r.shadowMap.enabled=!0,r.shadowMap.type=2),i.container.appendChild(r.domElement);const o=new Nf(15660799,4939076,.9);o.position.set(0,50,0),n.add(o);const l=new iu(16774628,2.25);if(l.position.set(36,52,28),a){const N=i.shadowExtent??48;l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.camera.near=2,l.shadow.camera.far=170,l.shadow.camera.left=-N,l.shadow.camera.right=N,l.shadow.camera.top=N,l.shadow.camera.bottom=-N,l.shadow.bias=-5e-4}n.add(l),n.add(l.target);const c=new Nx(r),u=new Ux(n,s),d=new $s(new ze(e,t),.35,.35,.92),h=new ud(Ox),f=new Bx;c.addPass(u),c.addPass(d),c.addPass(h),c.addPass(f);let g="high";const _=new Jc;_.setCrossOrigin("anonymous");const p=new Z_;p.setCrossOrigin("anonymous");const m=Math.min(8,r.capabilities.getMaxAnisotropy()),v=new Map,y=new Map,x=new Set,E=[],A=new Set,R={loadedUrls:x,loadGLB(N){x.add(N);let O=v.get(N);return O||(O=new Promise((X,$)=>{p.load(N,k=>{hd(k.scene,!0,!0),gl(k.scene,N),X(k)},void 0,k=>$(k))}),v.set(N,O)),O.then(X=>{const $=X.scene.clone(!0);return gl($,N),{...X,scene:$}})},async loadSkinnedCharacter(N){x.add(N);const O=await new Promise(($,k)=>{p.load(N,$,void 0,k)}),X=O.animations||[];return{clips:X,instantiate($,k=[1,1,1]){const ne=Cx(O.scene);if(ne.scale.set(k[0],k[1],k[2]),hd(ne,!0,!0),gl(ne,N),$!==void 0){const Z=new Tn({color:new ge($),roughness:.55,metalness:.08});ne.traverse(ie=>{const oe=ie;oe.isMesh&&(oe.material=Z)})}const D=new tp(ne),G=new Map;for(const Z of X)G.set(Z.name,D.clipAction(Z));const V={root:ne,mixer:D,actions:G,currentClip:"",play(Z,ie=.16,oe=!1){if(V.currentClip===Z)return;const z=G.get(Z)??G.get("Idle_Loop")??G.values().next().value;if(!z)return;const W=G.get(V.currentClip);W&&W!==z&&W.fadeOut(ie),z.reset(),oe&&(z.clampWhenFinished=!0),z.fadeIn(ie).play(),V.currentClip=Z}};return V.play("Idle_Loop",0),E.push(V),V}}},loadTexture(N,O=1,X=1,$=!0){x.add(N),A.add(N);const k=_.load(N);return k.wrapS=1e3,k.wrapT=1e3,k.repeat.set(O,X),k.anisotropy=m,$&&(k.colorSpace=Et),k},loadSkyEnvironment(N="../../assets/textures/sky_day.jpg"){x.add(N),A.add(N);const O=y.get(N);return O?(n.background=O.bg,n.environment=O.env,Promise.resolve()):new Promise(X=>{_.load(N,$=>{$.mapping=303,$.colorSpace=Et,n.background=$;const k=new Ta(r);k.compileEquirectangularShader();const ne=k.fromEquirectangular($);n.environment=ne.texture,y.set(N,{bg:$,env:ne.texture}),k.dispose(),X()},void 0,()=>X())})}},P=new Vx(n,180);let T=0;const b=()=>{const N=Math.max(320,i.container.clientWidth||window.innerWidth),O=Math.max(240,i.container.clientHeight||window.innerHeight);s.aspect=N/O,s.updateProjectionMatrix(),r.setSize(N,O),c.setSize(N,O),d.setSize(N,O)};return window.addEventListener("resize",b),{scene:n,camera:s,renderer:r,composer:c,sunLight:l,hemiLight:o,particles:P,assets:R,setQualityTier(N,O){g=N;const X=N==="low"?Math.min(O,.72):N==="medium"?Math.min(O,1):Math.min(O,1.5);r.setPixelRatio(X);const $=N!=="low";if(r.shadowMap.enabled=$,l.castShadow=$,$){const k=N==="high"?1024:512;l.shadow.mapSize.x!==k&&(l.shadow.mapSize.set(k,k),l.shadow.map?.dispose(),l.shadow.map=null)}d.enabled=N==="high"},setSpeedBlur(N){h.uniforms.uSpeedBlur.value=Math.max(0,Math.min(1,N))},async warmUp(){r.setRenderTarget(g==="low"?null:c.readBuffer);const N=r.compileAsync(n,s);r.setRenderTarget(null),await Promise.race([N,new Promise(O=>window.setTimeout(O,12e3))])},setGrade(N,O=.2,X=.01){h.uniforms.uSaturation.value=N,h.uniforms.uVignette.value=O,h.uniforms.uWarmth.value=X},renderFrame(){r.info.reset(),g==="low"?r.render(n,s):c.render()},shake(N){T=Math.min(1.1,Math.max(T,N))},getSceneStats(){let N=0,O=0,X=0;const $=new Set;let k=0;n.traverse(G=>{if(!G.visible)return;const V=G;if(V.isMesh&&V.geometry){N++;const Z=V.geometry.getIndex(),ie=V.geometry.getAttribute("position"),oe=Z?Z.count/3:ie?ie.count/3:0,z=V.isInstancedMesh?Math.max(1,V.count):1,W=oe*z;G.userData.gltfModel?(O+=W,$.add(String(G.userData.gltfModel))):G.userData.isVfx||(X+=W),G.isSkinnedMesh&&k++}});const ne=Math.max(1,O+X),D=E.filter(G=>G.currentClip.length>0).length;return{visibleMeshes:N,gltfTriangles:Math.round(O),primitiveTriangles:Math.round(X),primitiveTriangleShare:Number((X/ne).toFixed(4)),uniqueGltfModels:$.size,skinnedAnimatedCharacters:k,animationClipsPlaying:D,textureCount:A.size+5,shadowsEnabled:r.shadowMap.enabled,postPasses:c.passes.filter(G=>G.enabled).length,activeParticleSystems:1,distinctParticleEffectsFired:P.firedEffectTypes.size,drawCalls:r.info.render.calls,triangles:r.info.render.triangles}},dispose(){window.removeEventListener("resize",b),c.dispose(),r.dispose()},get _shake(){if(T<=.001)return 0;const N=T;return T=Math.max(0,T-.045),N}}}function Xx(i,e){const t=e._shake||0;t>.001&&(i.position.x+=(Math.random()-.5)*t,i.position.y+=(Math.random()-.5)*t*.7)}function qx(i){const e=i.index?i.toNonIndexed():i.clone();e.getAttribute("normal")||e.computeVertexNormals();for(const t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&t!=="uv"&&e.deleteAttribute(t);return e}function Rr(i,e){i.updateMatrixWorld(!0);const t=i.matrixWorld.clone().invert(),n=[],s=new ge;let r=null,a=!0,o=!1;i.traverse(f=>{const g=f;if(!g.isMesh||!g.geometry)return;const _=Array.isArray(g.material)?g.material[0]:g.material;_?.map?(o=!0,r?r!==_.map&&(a=!1):r=_.map):o&&(a=!1)});const l=!!(o&&r&&a);if(i.traverse(f=>{const g=f;if(!g.isMesh||!g.geometry)return;const _=Array.isArray(g.material)?g.material[0]:g.material,p=qx(g.geometry);if(!l&&p.getAttribute("uv")&&p.deleteAttribute("uv"),l&&!p.getAttribute("uv")){const v=p.getAttribute("position").count;p.setAttribute("uv",new Mt(new Float32Array(v*2),2))}const m=t.clone().multiply(g.matrixWorld);if(p.applyMatrix4(m),!l){const v=p.getAttribute("position"),y=new Float32Array(v.count*3);if(_&&_.color){const x=(_.name||"").toLowerCase();!!(e&&e.includes("kenney-nature"))?x.includes("leaf")||x.includes("foliage")||x.includes("pine")?e?.includes("dark")?s.setHex(1458728):e?.includes("palm")?s.setHex(3111480):s.setHex(1989681):x.includes("wood")||x.includes("bark")||x.includes("trunk")?s.setHex(4927003):x.includes("grass")?s.setHex(2973239):x.includes("dirt")||x.includes("rock")||x.includes("stone")?s.setHex(5397094):s.copy(_.color):s.copy(_.color)}else s.setHex(9741240);for(let x=0;x<v.count;x++)y[x*3]=s.r,y[x*3+1]=s.g,y[x*3+2]=s.b;p.setAttribute("color",new Mt(y,3))}n.push(p)}),n.length===0)return null;const c=n.length===1?n[0]:Ga(n,!1);if(!c)return null;const u=!!(e&&(e.includes("kenney-nature")||e.includes("kenney-racing")||e.includes("decoration-"))),d=l?new Tn({map:r,roughness:.72,metalness:.08}):new Tn({vertexColors:!0,roughness:u?.84:.44,metalness:u?.04:.34}),h=new Dt(c,d);return h.castShadow=!1,h.receiveShadow=!0,e&&(h.userData.gltfModel=e),h}function fd(i,e,t=!1){const n=new Set;for(const s of e)s&&n.add(s);i.updateMatrixWorld(!0),pd(i,n,t);for(const s of n)pd(s,new Set([...n].filter(r=>r!==s)),t)}function pd(i,e,t){const n=new Map,s=o=>{if(e.has(o)||!o.visible)return;const l=o;if(l.isMesh&&o!==i&&!l.isInstancedMesh&&!l.isSkinnedMesh&&l.children.length===0){const c=jx(l,t);if(c){const u=n.get(c);u?u.push(l):n.set(c,[l])}}for(const c of o.children)s(c)};s(i);const r=i.matrixWorld.clone().invert(),a=new ge;for(const o of n.values()){if(o.length<2)continue;const l=g=>g.geometry.getAttribute("position").count,c=o.reduce((g,_)=>l(_)>l(g)?_:g).material,u=o.map(g=>{const _=g.material,p=g.geometry.getAttribute("color"),m=g.geometry.index?g.geometry.toNonIndexed():g.geometry.clone();m.getAttribute("normal")||m.computeVertexNormals();const v=_.vertexColors&&p?m.getAttribute("color"):null,y=m.getAttribute("position").count,x=new Float32Array(y*3);for(let E=0;E<y;E++)a.copy(_.color),v&&a.setRGB(a.r*v.getX(E),a.g*v.getY(E),a.b*v.getZ(E)),a.toArray(x,E*3);for(const E of Object.keys(m.attributes))E!=="position"&&E!=="normal"&&!(E==="uv"&&_.map)&&m.deleteAttribute(E);return m.setAttribute("color",new Mt(x,3)),m.applyMatrix4(r.clone().multiply(g.matrixWorld)),m}),d=Ga(u,!1);if(!d)continue;const h=c.clone();h.color.setHex(16777215),h.vertexColors=!0;const f=new Dt(d,h);f.name="static_batch",f.castShadow=o[0].castShadow,f.receiveShadow=o[0].receiveShadow,f.userData.gltfModel=o.find(g=>g.userData.gltfModel)?.userData.gltfModel;for(const g of o)g.removeFromParent();i.add(f)}}function jx(i,e){const t=i.material;if(Array.isArray(i.material)||!t.isMeshStandardMaterial||t.type!=="MeshStandardMaterial"||t.transparent||t.emissive.getHex()!==0||t.normalMap||t.roughnessMap||t.alphaMap||t.map&&!i.geometry.getAttribute("uv")||i.matrixWorld.determinant()<0)return null;if(e)return[t.map?.uuid??"-",t.metalness>.6,t.side,i.castShadow,i.receiveShadow].join("|");const n=s=>Math.round(s*5)/5;return[t.map?.uuid??"-",n(t.roughness),n(t.metalness),t.side,i.castShadow,i.receiveShadow].join("|")}const Zx=`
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
`,os=i=>`<svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>`,Cr='stroke="#1b1f4a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',Oi={clock:os(`<circle cx="12" cy="13" r="8.5" fill="#fff" ${Cr}/><path d="M12 8.5V13l3 2M9.5 2h5" fill="none" ${Cr}/>`),menu:os('<path d="M4 6.5h16M4 12h16M4 17.5h16" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>'),sound:os('<path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4z" fill="currentColor"/><path d="M16 9a4.5 4.5 0 010 6M18.5 6.5a8 8 0 010 11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),mute:os('<path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),crown:os(`<path d="M3 18.5L2 7l5.5 4L12 4l4.5 7L22 7l-1 11.5z" fill="#ffc31f" ${Cr}/>`),star:os(`<path d="M12 2.5l2.9 6 6.600.9-4.8 4.6 1.2 6.5L12 17.3 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill="#ffd23f" ${Cr}/>`),bolt:os(`<path d="M13.5 2L4 13.5h6L9 22l10-12.5h-6.5z" fill="#ffd23f" ${Cr}/>`)};function Le(i,e="",t=""){const n=document.createElement(i);return e&&(n.className=e),t&&(n.textContent=t),n}function md(i){i.classList.remove("pf-pop"),i.offsetWidth,i.classList.add("pf-pop")}const gd=i=>`${i}${i%100>10&&i%100<14?"th":["th","st","nd","rd"][i%10]??"th"}`;class Ha{constructor(e,t,n="",s=""){this.el=Le("div","pf-chip"),this.el.style.setProperty("--c",t),s&&this.el.style.setProperty("--t",s),this.el.innerHTML=e,this.label=Le("span","",n),this.el.append(this.label)}set(e,t=!1){this.label.textContent!==e&&(this.label.textContent=e,t&&md(this.el))}}class $x{constructor(e,t){if(this.stampTimer=0,!document.getElementById("pf-css")){const n=Le("style");n.id="pf-css",n.textContent=Zx,document.head.append(n)}this.root=Le("main","pf"),this.root.setAttribute("aria-label",t),this.toasts=Le("div","pf-toasts"),this.toasts.setAttribute("aria-live","polite"),this.big=Le("div","pf-big"),this.stampEl=Le("div","pf-stamp"),this.root.append(this.big,this.stampEl,this.toasts),e.append(this.root)}toast(e,t,n=1500){for(;this.toasts.children.length>1;)this.toasts.firstElementChild.remove();const s=Le("div","pf-toast",e);s.style.setProperty("--c",t),this.toasts.append(s),window.setTimeout(()=>{s.classList.add("out"),window.setTimeout(()=>s.remove(),230)},n)}countdown(e){if(this.big.style.display=e?"grid":"none",!e)return;const t=Le("span","",e);t.style.color={3:"#ff5f6d",2:"#ffb52e",1:"#ffe14d"}[e]??"#5dff8f",this.big.replaceChildren(t)}stamp(e,t="",n="#ffe14d",s=0,r){if(window.clearTimeout(this.stampTimer),this.stampEl.classList.remove("on"),e===null)return;this.stampEl.offsetWidth;const a=Le("b","pf-out",e);a.style.color=n,this.stampEl.replaceChildren(a),t&&this.stampEl.append(Le("i","pf-chip",t)),r&&(this.stampEl.append(r),this.toasts.replaceChildren()),this.stampEl.classList.add("on"),s&&(this.stampTimer=window.setTimeout(()=>this.stampEl.classList.remove("on"),s))}podium(e){const t=Le("div","pf-podium"),n=[[1,96,"#cfe2ff",.25],[0,132,"#ffd23f",.5],[2,70,"#ffb27a",0]];for(const[s,r,a,o]of n){const l=e[s];if(!l)continue;const c=Le("div");c.style.cssText=`background:${a};min-height:${r}px;animation-delay:${o}s`,c.append(Le("em","",String(s+1)),Le("span","",l.me?`${l.name} (you)`:l.name),document.createElement("br"),Le("small","",l.score)),t.append(c)}return t}plate(e,t){const n=Le("div","pf-plate",e);return t&&(n.style.setProperty("--c","#2f7bff"),n.style.setProperty("--t","#fff")),n}}class Yx{constructor(e,t,n,s){this.onToggle=n,this.open=!1,this.modal=Le("div","pf-modal"),this.modal.setAttribute("role","dialog"),this.modal.setAttribute("aria-modal","true"),this.modal.setAttribute("aria-label",t),this.sheet=Le("div","pf-sheet");const r=Le("div","pf-row"),a=Le("h2","",t);a.style.flex="1";let o=!1;const l=Le("input");l.type="range",l.min="0",l.max="100",l.value="70",l.setAttribute("aria-label","Volume"),l.style.cssText="width:110px;accent-color:#ff4f9a";const c=Le("button","pf-btn pf-round");c.type="button";const u=()=>{c.innerHTML=o?Oi.mute:Oi.sound,c.setAttribute("aria-label",o?"Turn sound on":"Turn sound off"),c.style.setProperty("--c",o?"#9aa3c7":"#21c17a"),s(o,Number(l.value)/100)};c.addEventListener("click",()=>{o=!o,u()}),l.addEventListener("input",()=>{o=!1,u()}),c.innerHTML=Oi.sound,c.setAttribute("aria-label","Turn sound off"),c.style.setProperty("--c","#21c17a");const d=Le("button","pf-btn","Play");d.type="button",d.addEventListener("click",()=>this.toggle(!1)),r.append(a,c,l,d),this.sheet.append(r),this.modal.append(this.sheet),e.append(this.modal),window.addEventListener("keydown",h=>{h.code==="Escape"&&(h.preventDefault(),this.toggle())})}toggle(e=!this.open){this.open=e,this.modal.classList.toggle("on",e),this.onToggle(e)}tiles(e,t,n,s){const r=Le("section"),a=Le("div","pf-tiles"),o=t.map(c=>{const u=Le("button","pf-tile");if(u.type="button",c.img){const d=Le("img");d.src=c.img,d.alt="",d.loading="lazy",u.append(d)}if(c.color){const d=Le("span");d.style.cssText=`height:34px;background:${c.color};border-bottom:4px solid #1b1f4a`,u.append(d)}return u.append(Le("span","",c.name),Le("small","",c.note??"")),u.addEventListener("click",()=>{l(c.id),s(c.id)}),u}),l=c=>o.forEach((u,d)=>u.setAttribute("aria-pressed",String(t[d].id===c)));return l(n),a.append(...o),r.append(Le("h3","",e),a),this.sheet.append(r),{select:l,el:r}}}function _d(i,e,t){const n=Math.max(1,Math.round(i/(e+t))),s=i/n;return{play:Math.max(20,s-t),len:s,count:n}}function Kx(i,e,t,n,s=Date.now()){const r=_d(i,t,n),a=Math.max(0,i-(e-s)/1e3),o=Math.min(r.count-1,Math.floor(a/r.len));return{slot:o,left:r.play-(a-o*r.len),last:o===r.count-1}}const pn="../../assets/vendor/",Pe={nature:i=>`${pn}kenney-nature/${i}.glb`,city:i=>`${pn}kenney-city-commercial/${i}.glb`,arena:i=>`${pn}kenney-mini-arena/${i}.glb`,arcade:i=>`${pn}kenney-mini-arcade/${i}.glb`,blocks:i=>`${pn}kenney-platformer/${i}.glb`,tower:i=>`${pn}kenney-tower-defense/${i}.glb`,race:i=>`${pn}kenney-racing/${i}.glb`,urban:i=>`${pn}kenney-retro-urban/${i}.glb`,skate:i=>`${pn}kenney-mini-skate/${i}.glb`,party:i=>`${pn}playedu-party/${i}.glb`,food:i=>`${pn}kenney-tag-props/food/${i}.glb`,castle:i=>`${pn}kenney-tag-props/castle/${i}.glb`,golf:i=>`${pn}kenney-tag-props/minigolf/${i}.glb`,road:i=>`${pn}kenney-tag-props/city-roads/${i}.glb`,person:i=>`${pn}kenney-mini-characters/character-${i}.glb`};function Pr(i){let e=i>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Qx(i,e,t,n,s,r,a){const o=5+Math.floor(a()*4),l=Array.from({length:o},(c,u)=>{const d=u/(o-1)-.5;return{x:e+d*n*2.5,y:t-(.5-Math.abs(d))*n*(.5+a()*.5),r:n*(.34+(.5-Math.abs(d))*.75)}});for(const[c,u]of[[n*.13,r],[0,s]]){i.fillStyle=u,i.beginPath();for(const d of l)i.moveTo(d.x+d.r,d.y+c),i.arc(d.x,d.y+c,d.r*(c?1:.95),0,Math.PI*2);i.rect(e-n*1.25,t+c-n*.05,n*2.5,n*.36),i.fill()}}function xd(i,e,t,n){const s=e*Math.PI*2,r=1+t*.35,a=Math.sin(s*3+n+t*2)*.5+Math.sin(s*7+n*2+t)*.3+Math.sin(s*13+t*5)*.2,o=l=>{const c=Math.floor(e*l),u=Pr(c*97+n*13+t*1009);return{r:u(),r2:u(),f:e*l-c}};switch(i){case"sea":return t===0?3+Math.max(0,a)*20:0;case"dunes":return(16+a*13)/r;case"mountains":{const l=o(26+t*9);return((1-Math.abs(l.f-.5)*2)*(34+l.r*60)+16+a*10)/r}case"pines":{const l=o(230+t*60);return((1-Math.abs(l.f-.5)*2)*(12+l.r*16)+20+a*16)/r}case"city":{const l=o(80+t*26);return((l.f>.08?24+l.r*l.r2*125:14)+6)/r}case"castle":{const l=o(30+t*8),c=l.r>.55&&Math.abs(l.f-.5)<.16,u=c?(1-Math.abs(l.f-.5)/.16)*30:0;return(18+a*13+(c?34+l.r2*22+u:0))/r}case"candy":{const l=o(16+t*5);return(Math.sqrt(Math.max(0,1-(l.f*2-1)**2))*(26+l.r*40)+12)/r}case"mushrooms":{const l=o(24+t*8),c=Math.abs(l.f-.5)*2,u=c<.72?44+l.r*30+Math.sqrt(1-(c/.72)**2)*22:0;return Math.max(l.r>.35?u:0,18+a*12)/r}case"moon":{const l=o(18+t*6);return((1-Math.abs(l.f-.5)*2)**.6*(18+l.r*26)+10)/r}default:return(24+a*20)/r}}function Jx(i,e=2048){const t=e,n=e/2,s=e/2048,r=document.createElement("canvas");r.width=t,r.height=n;const a=r.getContext("2d"),o=Pr(i.seed),l=n/2,c=a.createLinearGradient(0,0,0,l+4);if(c.addColorStop(0,i.top),c.addColorStop(.55,i.mid),c.addColorStop(1,i.horizon),a.fillStyle=c,a.fillRect(0,0,t,l+4),a.fillStyle=i.horizon,a.fillRect(0,l,t,l),i.stars){for(let d=0;d<i.stars;d++){const h=o()**.8*l*.92;a.globalAlpha=.35+o()*.65,a.fillStyle=o()>.85?"#ffe9a8":o()>.8?"#a8d8ff":"#ffffff";const f=(.6+o()**4*2.1)*s;a.beginPath(),a.arc(o()*t,h,f,0,Math.PI*2),a.fill()}a.globalAlpha=1}if(i.aurora)for(let d=0;d<3;d++){const h=l*(.42+d*.12);for(let f=0;f<t;f+=4){const g=f/t*Math.PI*2,_=h+Math.sin(g*2+d*2)*46*s+Math.sin(g*5+d)*20*s,p=(90+Math.sin(g*9+d*3)*46)*s,m=a.createLinearGradient(0,_-p,0,_);m.addColorStop(0,`${i.aurora[1]}00`),m.addColorStop(.7,`${i.aurora[d%2]}55`),m.addColorStop(1,`${i.aurora[0]}00`),a.fillStyle=m,a.fillRect(f,_-p,5,p)}}for(const d of i.planets??[]){const h=d.u*t,f=l*(1-d.v),g=d.r*s;d.ring&&(a.strokeStyle=d.ring,a.lineWidth=g*.24,a.beginPath(),a.ellipse(h,f,g*1.85,g*.42,-.3,Math.PI*.98,Math.PI*2.02),a.stroke());const _=a.createRadialGradient(h-g*.4,f-g*.4,g*.1,h,f,g);_.addColorStop(0,d.color),_.addColorStop(1,d.shade),a.fillStyle=_,a.beginPath(),a.arc(h,f,g,0,Math.PI*2),a.fill(),d.ring&&(a.beginPath(),a.ellipse(h,f,g*1.85,g*.42,-.3,0,Math.PI),a.stroke())}if(i.sun){const{u:d,v:h,r:f,color:g,glow:_}=i.sun,p=d*t,m=l*(1-h),v=a.createRadialGradient(p,m,f*s*.6,p,m,f*s*6);v.addColorStop(0,`${_}cc`),v.addColorStop(.35,`${_}44`),v.addColorStop(1,`${_}00`),a.fillStyle=v,a.fillRect(p-f*s*6,Math.max(0,m-f*s*6),f*s*12,Math.min(l,f*s*12)),a.fillStyle=g,a.beginPath(),a.arc(p,m,f*s,0,Math.PI*2),a.fill()}if(i.clouds){const d=Math.round(30*i.clouds.amount);for(let h=0;h<d;h++){const f=h/d,g=l*(.86-f*.52-o()*.1),_=(18+f*52+o()*16)*s,p=o()*t;a.globalAlpha=.6+f*.4;for(const m of[-t,0,t])p+m>-_*3&&p+m<t+_*3&&Qx(a,p+m,g,_,i.clouds.color,i.clouds.shade,Pr(h*31+i.seed))}a.globalAlpha=1}if(i.ridge.forEach((d,h)=>{a.fillStyle=d,a.beginPath(),a.moveTo(0,l+6);const f=1.35-h*.25;for(let g=0;g<=t;g+=2)a.lineTo(g,l+4-xd(i.skyline,g%t/t,2-h,i.seed)*f*s);a.lineTo(t,l+6),a.closePath(),a.fill()}),i.skyline==="city"){for(let d=0;d<1500;d++){const h=o(),f=xd("city",h,0,i.seed)*.85*s,g=o()*f;a.fillStyle=["#ffe08a","#7de3ff","#ff9ad5"][Math.floor(o()*3)],a.globalAlpha=.75,a.fillRect(h*t,l+2-g,2*s,2.4*s)}a.globalAlpha=1}const u=new fi(r);return u.colorSpace=Et,u.mapping=303,u}let _l=null;function ev(i,e,t=.75){const n=Jx(e),s=new Ta(i.renderer),r=s.fromEquirectangular(n).texture;s.dispose(),i.scene.background=n,i.scene.environment=r,i.scene.environmentIntensity=t,_l?.bg.dispose(),_l?.env.dispose(),_l={bg:n,env:r}}const Ir={value:0};function tv(i,e,t,n){const s=i.toLowerCase(),r=s.includes("leafsdark")?e?.leafDark??e?.leaf:s.includes("leaf")?e?.leaf:s.includes("wood")||s.includes("bark")||s.includes("planks")?e?.wood:s.includes("grass")?e?.grass:s.includes("dirt")||s.includes("stone")||s.includes("concrete")?e?.rock:s.includes("red")||s==="roof"?e?.red:s.includes("road")?e?.road:s.includes("grey")||s.includes("metal")?e?.grey:s.includes("_defaultmat")?e?.white:void 0;return r===void 0?n.copy(t):n.setHex(r)}const vd=new Map;function xl(i,e,t,n=0){i.updateMatrixWorld(!0);const s=[];let r=null;const a=new ge;i.traverse(f=>{const g=f;if(!g.isMesh)return;const _=Array.isArray(g.material)?g.material[0]:g.material;_.map&&(r=_.map)}),i.traverse(f=>{const g=f;if(!g.isMesh||!g.geometry)return;const _=Array.isArray(g.material)?g.material[0]:g.material,p=g.geometry.index?g.geometry.toNonIndexed():g.geometry.clone();p.getAttribute("normal")||p.computeVertexNormals();const m=g.geometry.getAttribute("color")?p.getAttribute("color"):null,v=g;if(v.isSkinnedMesh){v.skeleton.update();const E=g.geometry,A=p.getAttribute("position"),R=new C;for(let P=0;P<A.count;P++){const T=E.index?E.index.getX(P):P;R.fromBufferAttribute(E.getAttribute("position"),T),v.applyBoneTransform(T,R),A.setXYZ(P,R.x,R.y,R.z)}p.computeVertexNormals()}for(const E of Object.keys(p.attributes))["position","normal","uv","color"].includes(E)||p.deleteAttribute(E);const y=p.getAttribute("position").count;r&&!p.getAttribute("uv")&&p.setAttribute("uv",new Mt(new Float32Array(y*2),2)),r||p.deleteAttribute("uv"),tv(_.name??"",t,_.color,a);const x=new Float32Array(y*3);for(let E=0;E<y;E++)x[E*3]=a.r*(m&&!t?m.getX(E):1),x[E*3+1]=a.g*(m&&!t?m.getY(E):1),x[E*3+2]=a.b*(m&&!t?m.getZ(E):1);p.setAttribute("color",new Mt(x,3)),p.applyMatrix4(g.matrixWorld),p.morphAttributes={},s.push(p)});const o=s.length===1?s[0]:Ga(s,!1);if(!o)return null;o.computeBoundingBox();const{min:l,max:c}=o.boundingBox,u=o.getAttribute("position"),d=o.getAttribute("color"),h=Math.max(.001,c.y-l.y);for(let f=0;f<u.count;f++){const g=Math.min(1,(u.getY(f)-l.y)/h),_=.66+.4*Math.sqrt(g);d.setXYZ(f,d.getX(f)*_,d.getY(f)*_,d.getZ(f)*_)}if(r){const f=e.slice(0,e.lastIndexOf("/")),g=vd.get(f);g?r=g:vd.set(f,r)}return{geo:o,map:r,glow:n}}const yd=new Map;function vl(i,e,t,n,s=""){const r=`${i?.uuid??"-"}|${e}|${t}|${n}|${s}`,a=yd.get(r);if(a)return a;const o=new Tn({map:i,vertexColors:!0,roughness:.78,metalness:.02});return n>0&&(o.emissive.setHex(16777215),o.emissiveIntensity=n,o.emissiveMap=i),o.onBeforeCompile=l=>{l.uniforms.uTime=Ir,l.uniforms.uRim={value:t},e!=="none"&&(l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
            ${e==="spin"?"float sa = uTime * 3.4 + ph; float sc = cos(sa); float ss = sin(sa); transformed.xz = mat2(sc, ss, -ss, sc) * transformed.xz; transformed.y += sin(uTime * 2.6 + ph) * 0.06;":e==="sway"?"float bend = transformed.y * transformed.y * 0.045; transformed.x += sin(uTime * 1.5 + ph) * bend; transformed.z += cos(uTime * 1.1 + ph * 1.7) * bend * 0.7;":"float hop = abs(sin(uTime * (4.2 + fract(ph) * 2.0) + ph * 5.0)); transformed.y += hop * 0.16; transformed.y *= 0.94 + hop * 0.1;"}
          #endif`)),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uRim;`).replace("#include <opaque_fragment>",`float rimF = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 3.0);
        outgoingLight += diffuseColor.rgb * rimF * uRim * (0.35 + 0.65 * clamp(normal.y * 0.5 + 0.5, 0.0, 1.0));
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>`prop-${e}-${n>0}`,yd.set(r,o),o}async function nv(i,e,t={}){try{const{scene:n}=await i.assets.loadGLB(e),s=xl(n,e,t.palette,t.glow??0);return s&&{geo:s.geo,mat:vl(s.map,t.motion??"none",.6,s.glow,e)}}catch{return null}}const iv=(()=>{let i=null;return()=>{if(i)return i;const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);return n.addColorStop(0,"rgba(0,0,0,0.62)"),n.addColorStop(.55,"rgba(0,0,0,0.3)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),i=new fi(e),i}})();class sv{constructor(e,t=!1){this.stage=e,this.low=t,this.group=new Ot,this.movers=[],this.layers=new Map,this.shadows=[],this.owned=[],this.propCount=0,this.group.name="dressing"}add(e,t,n={}){const s=`${e}|${n.motion??"none"}|${n.glow??0}|${JSON.stringify(n.palette??0)}`;let r=this.layers.get(s);if(r||this.layers.set(s,r={url:e,opts:n,items:[]}),r.items.push(t),this.propCount++,n.ground){const a=Array.isArray(t.scale)?Math.max(t.scale[0],t.scale[2]):t.scale??1;this.shadows.push({x:t.x,y:t.y,z:t.z,r:n.ground*a})}}async addMover(e,t,n,s={}){const r=await this.single(e,s);if(!r)return null;rv(r,t);const a={obj:r,home:r.position.clone(),...n};return this.movers.push(a),this.group.add(r),this.propCount++,a}async single(e,t){try{const{scene:n}=await this.stage.assets.loadGLB(e),s=xl(n,e,t.palette,t.glow??0);if(!s)return null;const r=new Dt(s.geo,vl(s.map,"none",.55,s.glow,"single"));return r.userData.gltfModel=e,r.castShadow=t.castShadow??!1,this.owned.push(s.geo),r}catch{return null}}async build(e=420){const t=new Ue,n=new C,s=new Xt,r=new Xt,a=new C,o=new C(0,1,0),l=new C(1,0,0),c=new C(0,0,1),u=new ge;await Promise.all([...this.layers.values()].map(async({url:d,opts:h,items:f})=>{let g;try{g=(await this.stage.assets.loadGLB(d)).scene}catch{return}const _=xl(g,d,h.palette,h.glow??0);if(!_)return;this.owned.push(_.geo);const p=vl(_.map,h.motion??"none",.5,_.glow),m=new Map;for(const v of f){const y=f.length<14?"all":`${Math.floor(v.x/e)},${Math.floor(v.z/e)}`,x=m.get(y);x?x.push(v):m.set(y,[v])}for(const v of m.values()){const y=new Di(_.geo,p,v.length);v.forEach((x,E)=>{s.setFromAxisAngle(o,x.yaw??0),x.tiltX&&s.multiply(r.setFromAxisAngle(l,x.tiltX)),x.tiltZ&&s.multiply(r.setFromAxisAngle(c,x.tiltZ)),Array.isArray(x.scale)?a.set(...x.scale):a.setScalar(x.scale??1),y.setMatrixAt(E,t.compose(n.set(x.x,x.y,x.z),s,a)),y.setColorAt(E,u.setHex(x.tint??16777215))}),y.castShadow=(h.castShadow??!0)&&!this.low,y.receiveShadow=!0,y.userData.gltfModel=d,y.computeBoundingSphere(),y.matrixAutoUpdate=!1,this.group.add(y)}})),this.buildShadows()}buildShadows(){if(this.shadows.length===0)return;const e=new pi(2,2);e.rotateX(-Math.PI/2);const t=new bn({map:iv(),transparent:!0,depthWrite:!1,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),n=new Di(e,t,this.shadows.length),s=new Ue;this.shadows.forEach((r,a)=>n.setMatrixAt(a,s.makeScale(r.r,1,r.r).setPosition(r.x,r.y+.07,r.z))),n.renderOrder=1,n.userData.isVfx=!0,n.computeBoundingSphere(),n.matrixAutoUpdate=!1,this.group.add(n),this.owned.push(e,t)}addFairyLights(e,t,n=.9,s=12){const r=[],a=[],o=new ge;for(const[l,c]of e)for(let u=0;u<=s;u++){const d=u/s,h=Math.sin(d*Math.PI)*l.distanceTo(c)*.09;r.push(l.x+(c.x-l.x)*d,l.y+(c.y-l.y)*d-h,l.z+(c.z-l.z)*d),o.setHex(t[u%t.length]),a.push(o.r,o.g,o.b)}this.addGlowPoints(r,a,n)}addGlowPoints(e,t,n){if(e.length===0)return;const s=new en;s.setAttribute("position",new Mt(new Float32Array(e),3)),s.setAttribute("color",new Mt(new Float32Array(t),3));const r=new tn({uniforms:{uTime:Ir,uSize:{value:n},uPx:{value:this.stage.renderer.domElement.height}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,vertexShader:`uniform float uTime; uniform float uSize; uniform float uPx; varying vec3 vC; varying float vB;
        void main(){ vC = color; vB = 0.75 + 0.25 * sin(uTime * 3.0 + position.x * 2.1 + position.z * 1.3);
        vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = clamp(uSize * uPx / -mv.z, 1.0, 64.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vC; varying float vB;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, d); a = a * a * 0.75 + smoothstep(0.36, 0.2, d) * 0.8;
        if (a < 0.01) discard; gl_FragColor = vec4(mix(vC, vec3(1.0), smoothstep(0.4, 0.0, d) * 0.7) * vB, a); }`}),a=new va(s,r);a.userData.isVfx=!0,this.group.add(a),this.owned.push(s,r)}addBunting(e,t,n=1.1){const s=new en;s.setAttribute("position",new Mt(new Float32Array([-.5,0,0,.5,0,0,0,-1.15,0]),3)),s.computeVertexNormals();const r=[];for(const[h,f]of e){const g=h.distanceTo(f),_=Math.max(3,Math.round(g/(n*1.25))),p=Math.atan2(f.x-h.x,f.z-h.z)+Math.PI/2;for(let m=0;m<=_;m++){const v=m/_;r.push({p:h.clone().lerp(f,v).setY(h.y+(f.y-h.y)*v-Math.sin(v*Math.PI)*g*.08),yaw:p,c:t[m%t.length]})}}const a=new Tn({side:2,roughness:.8,emissive:16777215,emissiveIntensity:.08}),o=new Di(s,a,r.length),l=new Ue,c=new Xt,u=new C().setScalar(n),d=new ge;r.forEach((h,f)=>{o.setMatrixAt(f,l.compose(h.p,c.setFromAxisAngle(new C(0,1,0),h.yaw),u)),o.setColorAt(f,d.setHex(h.c))}),o.computeBoundingSphere(),o.userData.isVfx=!0,this.group.add(o),this.owned.push(s,a)}update(e){Ir.value+=e;const t=Ir.value;for(const n of this.movers){const s=n.phase??0;let{x:r,z:a}=n.home;n.orbit&&(r+=Math.cos(t*n.orbit.speed+s)*n.orbit.r,a+=Math.sin(t*n.orbit.speed+s)*n.orbit.r),n.obj.position.set(r,n.home.y+(n.bob?Math.sin(t*(n.bobSpeed??.8)+s)*n.bob:0),a),n.spin&&(n.obj.rotation.y+=n.spin*e)}}dispose(){this.group.removeFromParent();for(const e of this.owned)e.dispose();this.group.traverse(e=>e.isInstancedMesh&&e.dispose())}}function rv(i,e){i.position.set(e.x,e.y,e.z),i.rotation.set(e.tiltX??0,e.yaw??0,e.tiltZ??0),Array.isArray(e.scale)?i.scale.set(...e.scale):i.scale.setScalar(e.scale??1)}class av{constructor(e,t=!1){const n=Math.round(e.count*(t?.4:1)),s=e.box??60,r=Pr(5),a=new Float32Array(n*3).map(()=>r()*s),o=new Float32Array(n*3),l=new ge;for(let u=0;u<n;u++)l.setHex(e.colors[u%e.colors.length]).toArray(o,u*3);const c=new en;c.setAttribute("position",new Mt(a,3).setUsage(35048)),c.setAttribute("color",new Mt(o,3)),this.mat=new tn({uniforms:{uTime:Ir,uCam:{value:new C},uVel:{value:new C(...e.velocity)},uBox:{value:s},uSize:{value:e.size},uWander:{value:e.wander},uPx:{value:700}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:e.glow?2:1,vertexShader:`uniform float uTime, uBox, uSize, uWander, uPx; uniform vec3 uCam, uVel; varying vec3 vC; varying float vA;
        void main(){ vec3 p = position + uVel * uTime + vec3(sin(uTime * 0.7 + position.y), sin(uTime * 0.5 + position.x) * 0.4, cos(uTime * 0.6 + position.z)) * uWander;
        p = mod(p - uCam, uBox) - uBox * 0.5; float edge = 1.0 - smoothstep(0.36, 0.5, max(max(abs(p.x), abs(p.y)), abs(p.z)) / uBox);
        vec4 mv = viewMatrix * vec4(p + uCam, 1.0); vC = color; vA = edge * smoothstep(1.0, 5.0, -mv.z);
        gl_PointSize = clamp(uSize * uPx / -mv.z, 1.0, 40.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.35, d) * vA; if (a < 0.02) discard; gl_FragColor = vec4(vC, a); }"}),this.points=new va(c,this.mat),this.points.frustumCulled=!1,this.points.userData.isVfx=!0}follow(e,t){this.mat.uniforms.uCam.value.copy(e),this.mat.uniforms.uPx.value=t}dispose(){this.points.removeFromParent(),this.points.geometry.dispose(),this.points.material.dispose()}}class ov{constructor(){this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.muted=!1,this.volume=.7,this.ducked=!1,this.musicTimer=null,this.stepIdx=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyVolumes(),this.startMusicLoop())}setMuted(e){this.muted=e,this.applyVolumes()}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.applyVolumes()}setDucked(e){this.ducked=e,this.applyVolumes()}applyVolumes(){if(!this.ctx||!this.masterGain||!this.musicGain||!this.sfxGain)return;const e=this.ctx.currentTime,t=this.muted?0:this.volume;this.masterGain.gain.setTargetAtTime(t,e,.04),this.musicGain.gain.setTargetAtTime(this.ducked?.08:.22,e,.08),this.sfxGain.gain.setTargetAtTime(.65,e,.04)}startMusicLoop(){if(this.musicTimer!==null)return;const e=[130.81,130.81,164.81,196,220,196,164.81,146.83],t=[523.25,0,659.25,587.33,783.99,0,659.25,880,783.99,659.25,587.33,0,523.25,659.25,783.99,1046.5];this.musicTimer=window.setInterval(()=>{if(!this.ctx||!this.musicGain||this.ctx.state!=="running"||this.muted)return;const n=this.ctx.currentTime,s=this.stepIdx++;if(s%2===0){const a=e[s/2%e.length],o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(a,n),l.gain.setValueAtTime(.24,n),l.gain.exponentialRampToValueAtTime(.001,n+.19),o.connect(l),l.connect(this.musicGain),o.start(n),o.stop(n+.2)}const r=t[s%t.length];if(r>0){const a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(r,n),o.gain.setValueAtTime(.14,n),o.gain.exponentialRampToValueAtTime(.001,n+.16),a.connect(o),o.connect(this.musicGain),a.start(n),a.stop(n+.17)}},225)}playTone(e,t,n,s="sine",r=.28,a=0){if(!this.ctx||!this.sfxGain||this.muted||this.ctx.state!=="running")return;const o=this.ctx.currentTime+a,l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type=s,l.frequency.setValueAtTime(e,o),t!==e&&l.frequency.exponentialRampToValueAtTime(Math.max(30,t),o+n),c.gain.setValueAtTime(r,o),c.gain.exponentialRampToValueAtTime(.001,o+n),l.connect(c),c.connect(this.sfxGain),l.start(o),l.stop(o+n+.01)}playJump(){this.playTone(280,640,.15,"triangle",.26)}playDive(){this.playTone(460,210,.16,"sawtooth",.16),this.playTone(620,880,.09,"sine",.14,.04)}playPush(e){e?(this.playTone(180,520,.14,"square",.22),this.playTone(540,320,.12,"triangle",.24,.05)):this.playTone(300,190,.1,"triangle",.14)}playBounce(){this.playTone(220,920,.24,"sine",.34),this.playTone(340,1180,.18,"triangle",.22,.04)}playBonk(){this.playTone(165,72,.22,"sawtooth",.32),this.playTone(280,120,.16,"square",.16,.02)}playDoorBreak(){this.playTone(190,65,.18,"square",.26),this.playTone(520,1040,.2,"triangle",.28,.05)}playHexCrack(){this.playTone(680,320,.1,"triangle",.14)}playQuestionChime(){this.playTone(523.25,523.25,.11,"sine",.22,0),this.playTone(659.25,659.25,.11,"sine",.22,.08),this.playTone(783.99,783.99,.18,"triangle",.26,.16)}playCorrect(){this.playTone(523.25,659.25,.12,"triangle",.28,0),this.playTone(659.25,783.99,.12,"triangle",.28,.09),this.playTone(783.99,1046.5,.24,"sine",.32,.18)}playWrong(){this.playTone(240,175,.18,"sawtooth",.24,0),this.playTone(175,110,.28,"sawtooth",.24,.14)}playCountdown(e){e?this.playTone(880,1320,.32,"triangle",.34):this.playTone(440,440,.14,"triangle",.26)}playQualified(){[523.25,659.25,783.99,1046.5].forEach((t,n)=>this.playTone(t,t,.22,"triangle",.3,n*.09))}playUiTick(){this.playTone(640,760,.045,"sine",.14)}playUiConfirm(){this.playTone(520,880,.1,"triangle",.22)}playStarPickup(){this.playTone(880,1174.66,.08,"sine",.22,0),this.playTone(1174.66,1567.98,.14,"triangle",.24,.06)}}const Lr=[{id:"door-dash",name:"Door Dash",how:"Pick the right door and race to the arch",arena:!1,color:"#ff5fa2"},{id:"hexa-drop",name:"Hex Drop",how:"Tiles fall when you step on them. Keep moving",arena:!0,color:"#35c0e8"},{id:"jump-showdown",name:"Jump Club",how:"Jump the spinning beam",arena:!0,color:"#ff9a2e"},{id:"perfect-match",name:"Tile Match",how:"Get to a tile with the right letter",arena:!0,color:"#b48cff"},{id:"tilt-tumble",name:"Wobble Way",how:"Balance on the see-saws",arena:!1,color:"#6fdc5a"},{id:"fruit-chute",name:"Fruit Chute",how:"Run uphill and dodge giant fruit",arena:!1,color:"#ffa04d"},{id:"slime-ascent",name:"Slime Climb",how:"Climb faster than the slime",arena:!1,color:"#5dd66a"},{id:"crown-summit",name:"Crown Climb",how:"Get up the mountain and grab the crown",arena:!1,color:"#ffd23f"}],Mi=[{id:"berry",label:"Berry Pop",color:16722565,hex:"#ff2a85"},{id:"cyber",label:"Cyber Splash",color:58879,hex:"#00e5ff"},{id:"sunburst",label:"Sunburst",color:16436245,hex:"#facc15"},{id:"lime",label:"Neon Lime",color:8702998,hex:"#84cc16"},{id:"grape",label:"Grape Fizz",color:9133302,hex:"#8b5cf6"},{id:"tangerine",label:"Tangerine",color:16347926,hex:"#f97316"},{id:"cobalt",label:"Cobalt Bolt",color:2450411,hex:"#2563eb"},{id:"crimson",label:"Crimson Jet",color:14753096,hex:"#e11d48"},{id:"emerald",label:"Mint Dash",color:1096065,hex:"#10b981"},{id:"bubblegum",label:"Bubblegum",color:16020150,hex:"#f472b6"},{id:"pearl",label:"Cloud Pearl",color:16317180,hex:"#f8fafc"},{id:"midnight",label:"Midnight",color:3359061,hex:"#334155"}],ni=[{id:"hat-crown",label:"Royal Crown"},{id:"hat-wizard",label:"Wizard Hat"},{id:"hat-viking",label:"Viking Helm"},{id:"hat-chef",label:"Chef Toque"},{id:"hat-propeller",label:"Propeller Cap"},{id:"hat-halo",label:"Golden Halo"},{id:"hat-ears",label:"Cat Ears"},{id:"hat-visor",label:"Space Visor"}],lv=`
.oh-mode{position:absolute;left:18px;top:14px;display:flex;flex-direction:column;align-items:flex-start;gap:9px}
.oh-title{padding:4px 16px 6px;border:4px solid #1b1f4a;border-radius:18px;background:var(--c);color:#1b1f4a;box-shadow:0 5px 0 #1b1f4a;font-size:clamp(17px,2.1vw,25px);line-height:1.1;transform:rotate(-1.5deg)}
.oh-title small{display:block;font-size:.58em;font-weight:600}
.oh-top{position:absolute;left:50%;top:12px;transform:translateX(-50%);display:flex;gap:8px;align-items:center}
.oh-top .pf-chip:first-child{height:50px;font-size:26px}
.oh-right{position:absolute;right:16px;top:14px;display:flex;flex-direction:column;align-items:flex-end;gap:9px}
.oh-board{display:flex;flex-direction:column;gap:4px;min-width:150px}
.oh-board div{display:flex;gap:7px;align-items:center;padding:2px 10px;border:3px solid #1b1f4a;border-radius:12px;background:#fff;color:#1b1f4a;font-size:14px}
.oh-board div.me{background:#ffd23f}
.oh-board b{width:15px}.oh-board span{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:96px}
.oh-board em{font-style:normal}
.oh-act{position:absolute;right:16px;bottom:18px;display:flex;align-items:flex-end;gap:11px;pointer-events:auto}
.oh-btn{position:relative;width:84px;height:84px;border-radius:50%;border:5px solid #1b1f4a;background:var(--c);box-shadow:0 7px 0 #1b1f4a,inset 0 5px 0 rgba(255,255,255,.35);font:700 17px 'Fredoka','Trebuchet MS',sans-serif;color:#fff;-webkit-text-stroke:.18em #1b1f4a;paint-order:stroke fill;cursor:pointer;touch-action:none;transition:transform .1s,filter .2s}
.oh-btn:first-child{width:100px;height:100px;font-size:20px}
.oh-btn:active{transform:translateY(5px);box-shadow:0 2px 0 #1b1f4a}
.oh-btn.wait{filter:saturate(.25) brightness(.85)}
.oh-btn small{position:absolute;left:50%;bottom:-13px;transform:translateX(-50%);padding:0 9px;border:3px solid #1b1f4a;border-radius:99px;background:#fff;color:#1b1f4a;font-size:12px;-webkit-text-stroke:0;white-space:nowrap}
.oh-cheer{position:absolute;left:16px;bottom:18px}
.oh-streak{--c:#ff9a2e;--t:#1b1f4a;display:none}
.oh-streak.on{display:inline-flex}
.oh-prog{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:min(34vw,360px);height:18px;border:4px solid #1b1f4a;border-radius:99px;background:#fff}
.oh-prog i{position:absolute;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;border:3px solid #1b1f4a;background:#cfd5ee}
.oh-prog i.q{border-radius:4px;background:#35c0e8;transform:rotate(45deg)}
.oh-prog i.q.done{background:#6be675}
.oh-prog i.me{width:26px;height:26px;margin:-13px 0 0 -13px;background:#ffd23f;z-index:1}
@media (max-width:760px){.oh-mode{left:8px;top:8px}.oh-title small,.oh-board,.oh-cheer,.oh-prog{display:none}.oh-top{top:54px}.oh-top .pf-chip:first-child{height:38px;font-size:18px}.oh-right{right:8px;top:8px}.oh-streak.on{margin-top:46px}.oh-btn{width:62px;height:62px;font-size:14px;border-width:4px}.oh-btn:first-child{width:74px;height:74px;font-size:16px}.oh-btn small{display:none}.oh-act{right:10px;bottom:12px;gap:8px}}
@media (max-width:1500px){.qr-open .oh-streak{visibility:hidden}}
`;class cv{constructor(e,t){this.title=Le("div","oh-title"),this.stars=new Ha(Oi.star,"#fff","0"),this.place=new Ha(Oi.crown,"#ffd23f","1st"),this.clock=new Ha(Oi.clock,"#fff","1:20"),this.streak=new Ha(Oi.bolt,"#ff9a2e",""),this.board=Le("div","oh-board"),this.prog=Le("div","oh-prog"),this.boardKey="",this.layer=new $x(e,"Obstacle Race");const n=this.layer.root,s=Le("style");s.textContent=lv;const r=Le("div","oh-mode qr-yield");this.streak.el.classList.add("oh-streak"),r.append(this.title,this.streak.el);const a=Le("div","oh-top qr-yield");a.append(this.stars.el,this.place.el,this.clock.el);const o=Le("div","oh-right qr-yield"),l=Le("button","pf-btn pf-round");l.type="button",l.innerHTML=Oi.menu,l.setAttribute("aria-label","Menu"),o.append(l,this.board);const c=Le("div","oh-act"),u=(p,m,v,y)=>{const x=Le("button","oh-btn");return x.type="button",x.style.setProperty("--c",v),x.append(Le("span","",p),Le("small","",m)),x.addEventListener("pointerdown",E=>{E.preventDefault(),t.onAct(y)}),x};this.dive=u("Dive","SHIFT","#35c0e8","dive"),this.push=u("Push","E","#ff4f9a","push"),c.append(u("Jump","SPACE","#21c17a","jump"),this.dive,this.push);const d=Le("button","pf-btn oh-cheer","Dance");d.type="button",d.style.setProperty("--c","#8a4bff"),d.addEventListener("click",()=>t.onAct("cheer")),n.append(s,r,a,o,c,d,this.prog),this.ribbon=new W_(n,{accent:"#ffb3d6"}),this.menu=new Yx(n,"Obstacle Race",t.onPause,t.onAudio),l.addEventListener("click",()=>{t.onTick(),this.menu.toggle()});let[h,f]=[t.costume,t.hat];const g=()=>{t.onTick(),t.onLook(h,f)};this.menu.tiles("Pick a colour",Mi.map(p=>({id:p.id,name:p.label,color:p.hex})),h,p=>{h=p,g()}),this.menu.tiles("Pick a hat",ni.map(p=>({id:p.id,name:p.label})),f,p=>{f=p,g()});const _=Le("section");_.append(Le("h3","","Good to know"));for(const p of["Doors stay shut while you read. Then run through the right one.","Right answers give you 5 stars. Get a few in a row for even more.","Picked the wrong one? The right one lights up, so take that.","Reach the arch for 15 stars, then go again."]){const m=Le("p","",p);m.style.margin="4px 0",_.append(m)}this.menu.sheet.append(_)}openMenu(){this.menu.toggle(!0)}setRound(e){const t=Lr.find(n=>n.id===e);this.title.style.setProperty("--c",t.color),this.title.replaceChildren(document.createTextNode(t.name),Le("small","",t.how)),this.prog.replaceChildren()}showQuestion(e,t,n){this.ribbon.show(e,t.map(s=>({label:s})),{tag:n})}setTag(e){const t=this.ribbon.el.querySelector(".qr-tag");t.textContent!==e&&(t.textContent=e,md(t))}hideQuestion(){this.ribbon.hide()}update(e){this.stars.set(String(e.stars),!0),this.place.set(gd(e.rank),!0);const t=Math.max(0,Math.ceil(e.left));if(this.clock.set(`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`,t<=10),this.clock.el.style.setProperty("--c",t<=10?"#ff8a9a":"#fff"),this.streak.el.classList.toggle("on",e.streak>1),this.streak.set(`${e.streak} in a row`,!0),this.dive.classList.toggle("wait",!e.dive),this.push.classList.toggle("wait",!e.push),this.prog.style.display=e.progress?"":"none",e.progress){const s=[...e.progress.gates.map(r=>({cls:r.done?"q done":"q",at:r.at})),...e.progress.others.map(r=>({cls:"",at:r})),{cls:"me",at:e.progress.me}];for(;this.prog.children.length<s.length;)this.prog.append(Le("i"));for(;this.prog.children.length>s.length;)this.prog.lastElementChild.remove();s.forEach((r,a)=>{const o=this.prog.children[a];o.className=r.cls,o.style.left=`${(Math.min(1,Math.max(0,r.at))*100).toFixed(1)}%`})}const n=e.board.map(s=>`${s.id}${s.stars}`).join();n!==this.boardKey&&(this.boardKey=n,this.board.replaceChildren(...e.board.map((s,r)=>{const a=Le("div",s.id===e.meId?"me":"");return a.append(Le("b","",String(r+1)),Le("span","",s.name),Le("em","",String(s.stars))),a}))),e.question&&(this.ribbon.setTime(e.question.left,e.question.total),this.ribbon.setLit(e.lit))}}const yl=new ko(.68,16);yl.rotateX(-Math.PI/2);const Md=new bn({color:724761,transparent:!0,opacity:.34,depthWrite:!1}),uv={berry:{secondary:16773618,accent:16638023},cyber:{secondary:15792639,accent:16722565},sunburst:{secondary:16776171,accent:8141549},lime:{secondary:16252647,accent:959977},grape:{secondary:16446975,accent:58879},tangerine:{secondary:16775149,accent:3900150},cobalt:{secondary:15726335,accent:16436245},crimson:{secondary:16773618,accent:16638023},emerald:{secondary:15531509,accent:16020150},bubblegum:{secondary:16774647,accent:3718648},pearl:{secondary:14742270,accent:16722565},midnight:{secondary:14870768,accent:58879}};let Ys=null;function dv(i,e,t,n,s){const r=i.clone(!0);r.position.set(0,0,0),r.rotation.set(0,0,0),r.scale.set(1,1,1),r.traverse(o=>{const l=o;if(!l.isMesh||!l.material)return;const c=Array.isArray(l.material)?l.material[0]:l.material,u=(c.name||"").toLowerCase(),d=c.clone();u.includes("mascot_primary")?d.color=new ge(e):u.includes("mascot_secondary")?d.color=new ge(t):u.includes("mascot_accent")&&(d.color=new ge(n)),l.material=d});const a=Rr(r,"../../assets/vendor/playedu-party/party-mascot.glb");return a?(a.castShadow=s,a.receiveShadow=!0,Ys||(Ys=a.material,Ys.roughness=.28,Ys.metalness=.08),a.material=Ys,a):(r.traverse(o=>{o.isMesh&&(o.castShadow=s,o.receiveShadow=!0,o.userData.gltfModel="../../assets/vendor/playedu-party/party-mascot.glb")}),r)}function hv(i,e,t,n=!1){const s=new Ot;s.name="party_mascot_root";const r=i.getObjectByName("body_pivot"),a=i.getObjectByName("arm_L"),o=i.getObjectByName("arm_R"),l=i.getObjectByName("leg_L"),c=i.getObjectByName("leg_R"),u=new Ot;for(const R of r.children)R.name==="arm_L"||R.name==="arm_R"||R.name==="hat_mount"||u.add(R.clone(!0));const d=new Ot;d.name="body_pivot",d.position.copy(r.position),s.add(d);const h=new Ot;d.add(h);const f=new Ot;f.position.copy(a.position),d.add(f);const g=new Ot;g.position.copy(o.position),d.add(g);const _=new Ot;_.name="hat_holder",_.position.set(0,.7,0),d.add(_);const p=new Ot;p.position.copy(l.position),s.add(p);const m=new Ot;m.position.copy(c.position),s.add(m);const v=new Dt(yl,Md);v.position.set(0,.04,0),v.userData.isVfx=!0;const y=R=>{const P=Mi.find(I=>I.id===R)??Mi[0],T=uv[P.id]??{secondary:16775149,accent:16638023},b=(I,N)=>{for(;I.children.length>0;)I.remove(I.children[0]);I.add(dv(N,P.color,T.secondary,T.accent,t))};b(h,u),b(f,a),b(g,o),b(p,l),b(m,c)};y(e);const x=new Ot,E=[];if(n){const R=(P,T,b)=>{f.rotation.set(P<0?P:-b,0,T),g.rotation.set(P<0?P:b,0,-T),p.rotation.x=b,m.rotation.x=-b,s.updateMatrixWorld(!0);const I=[];for(const O of[h,f,g,p,m])O.traverse(X=>{X.isMesh&&I.push(X.geometry.clone().applyMatrix4(X.matrixWorld))});const N=new Dt(Ga(I),Ys);N.position.y=-r.position.y,N.userData.gltfModel="party-mascot",N.visible=!1,E.push(N),x.add(N)};R(0,.14,0),R(0,.34,.85),R(0,.34,-.85),R(-2.35,.45,.4),x.position.copy(r.position),_.position.y=.7,x.add(_),s.remove(d,p,m),s.add(x)}const A={root:s,bodyPivot:d,armL:f,armR:g,legL:p,legR:m,hatHolder:_,shadowDisc:v,phase:Math.random()*Math.PI*2,blinkTimer:2+Math.random()*3,squashVel:0,squash:1,wasGrounded:!0,currentAnim:"idle",setPalette:y,setHat(R,P,T){for(;_.children.length>0;)_.remove(_.children[0]);const b=P.get(R);if(!b)return;const I=b.clone(!0);I.scale.setScalar(1.55),I.position.set(0,-.02,0),I.traverse(N=>{N.isMesh&&(N.castShadow=T,N.receiveShadow=!0,N.userData.gltfModel=`../../assets/vendor/playedu-party/${R}.glb`)}),_.add(I),fd(_,[])},updateAnim(R,P,T,b,I){A.currentAnim=P;const N=P==="sprint"?14.5:P==="run"?11.2:P==="dance"?9.5:3.2;A.phase+=R*N,b&&!A.wasGrounded?(A.squash=.72,A.squashVel=2.8):!b&&A.wasGrounded&&P==="jump"&&(A.squash=1.26,A.squashVel=-1.6),A.wasGrounded=b;const O=(1-A.squash)*42-A.squashVel*7.5;A.squashVel+=O*R,A.squash=Rt.clamp(A.squash+A.squashVel*R,.68,1.32);const X=A.squash,$=1/Math.sqrt(X);d.scale.set($,X,$);const k=Math.sin(A.phase),ne=Math.cos(A.phase);let D=.86,G=0,V=0,Z=0,ie=0,oe=.14,z=-.14,W=0,K=0;if(P==="idle")D=.86+Math.sin(A.phase)*.03,V=Math.sin(A.phase*.5)*.04,Z=Math.sin(A.phase)*.12,ie=-Z;else if(P==="run"||P==="sprint"){const le=Math.min(1.15,Math.max(.45,T/11));D=.86+Math.abs(k)*.12*le,G=(P==="sprint"?.24:.15)*le,V=k*.18*le,W=k*.92*le,K=-k*.92*le,Z=-k*.85*le,ie=k*.85*le,oe=.34,z=-.34}else P==="jump"||P==="fall"?(G=P==="jump"?-.12:.14,V=Math.sin(A.phase*1.4)*.12,Z=-2.35+k*.45,ie=-2.35-k*.45,oe=.45,z=-.45,W=.45+ne*.38,K=.45-ne*.38):P==="dive"?(D=.62,G=1.25,Z=-2.7,ie=-2.7,oe=.22,z=-.22,W=-.65+k*.25,K=-.65-k*.25):P==="push"?(D=.82,G=.36,Z=-1.55,ie=-1.55,oe=-.18,z=.18,W=.45,K=-.45):P==="stumble"?(D=.8,G=-.42+k*.18,V=ne*.42,Z=-1.6+k*.8,ie=-1.6-k*.8,oe=.95,z=-.95,W=-.3+k*.5,K=-.3-k*.5):P==="dance"&&(D=.86+Math.abs(k)*.22,V=ne*.24,Z=-2.4+Math.max(0,k)*.7,ie=-2.4+Math.max(0,-k)*.7,oe=.55,z=-.55,W=k*.45,K=-k*.45);const J=Math.min(1,R*16);if(d.position.y=Rt.lerp(d.position.y,D,J),d.rotation.x=Rt.lerp(d.rotation.x,G,J),d.rotation.z=Rt.lerp(d.rotation.z,V,J),f.rotation.x=Rt.lerp(f.rotation.x,Z,J),g.rotation.x=Rt.lerp(g.rotation.x,ie,J),f.rotation.z=Rt.lerp(f.rotation.z,oe,J),g.rotation.z=Rt.lerp(g.rotation.z,z,J),p.rotation.x=Rt.lerp(p.rotation.x,W,J),m.rotation.x=Rt.lerp(m.rotation.x,K,J),n){x.position.y=d.position.y,x.rotation.set(d.rotation.x,0,d.rotation.z),x.scale.copy(d.scale);const le=P==="idle"?0:P==="run"||P==="sprint"||P==="push"?k>0?1:2:P==="dance"?k>0?3:0:3;E.forEach((Ie,De)=>Ie.visible=De===le)}if(I!==null&&s.position.y-I<14){const le=Math.max(0,s.position.y-I);v.visible=!0,v.position.y=I-s.position.y+.05;const Ie=Rt.clamp(1-le*.055,.35,1.05);v.scale.setScalar(Ie)}else v.visible=!1}};return A}const Ks=[3107839,15742335,1554524,16756782],Ml=["#2f6bff","#e6246f","#12a150","#f59e0b"],Wa=["A","B","C","D"],Qs={courseDeck:"../../assets/vendor/playedu-party/course-deck.glb",courseRamp:"../../assets/vendor/playedu-party/course-ramp.glb",sweeperBar:"../../assets/vendor/playedu-party/sweeper-bar.glb",pendulumHammer:"../../assets/vendor/playedu-party/pendulum-hammer.glb",seesawPlank:"../../assets/vendor/playedu-party/seesaw-plank.glb",hexTile:"../../assets/vendor/playedu-party/hex-tile.glb",bouncePad:"../../assets/vendor/playedu-party/bounce-pad.glb",bumperPillar:"../../assets/vendor/playedu-party/bumper-pillar.glb",doorFrame:"../../assets/vendor/playedu-party/door-frame.glb",doorPanel:"../../assets/vendor/playedu-party/door-panel.glb",conveyorDeck:"../../assets/vendor/playedu-party/conveyor-deck.glb",rollingBoulder:"../../assets/vendor/playedu-party/rolling-boulder.glb",pistonPusher:"../../assets/vendor/playedu-party/piston-pusher.glb",goldenCrown:"../../assets/vendor/playedu-party/golden-crown.glb",finishArch:"../../assets/vendor/playedu-party/finish-arch.glb",giantDonut:"../../assets/vendor/playedu-party/giant-donut.glb",giantWatermelon:"../../assets/vendor/playedu-party/giant-watermelon.glb",giantStarBall:"../../assets/vendor/playedu-party/giant-star-ball.glb",cannonLauncher:"../../assets/vendor/playedu-party/cannon-launcher.glb",pieWedge:"../../assets/vendor/playedu-party/pie-wedge.glb",matchTile:"../../assets/vendor/playedu-party/match-tile.glb",jumbotronScreen:"../../assets/vendor/playedu-party/jumbotron-screen.glb",stadiumArch:"../../assets/vendor/playedu-party/stadium-arch.glb",inflatableWall:"../../assets/vendor/playedu-party/inflatable-wall.glb",turnstileGate:"../../assets/vendor/playedu-party/turnstile-gate.glb",triangularBumper:"../../assets/vendor/playedu-party/triangular-bumper.glb",flagCheckers:"../../assets/vendor/kenney-racing/flagCheckers.glb"},bd=new Map;function fv(i){const e=String(i%4),t=bd.get(e);if(t)return t;const n=document.createElement("canvas");n.width=n.height=512;const s=n.getContext("2d");if(s.fillStyle="#ffffff",s.fillRect(0,0,512,512),s.fillStyle="rgba(30,40,110,.13)",e==="0")for(const a of[0,256])s.beginPath(),s.moveTo(60,a+190),s.lineTo(256,a+40),s.lineTo(452,a+190),s.lineTo(452,a+250),s.lineTo(256,a+100),s.lineTo(60,a+250),s.fill();else if(e==="1")for(let a=-512;a<512;a+=170)s.beginPath(),s.moveTo(a,512),s.lineTo(a+512,0),s.lineTo(a+597,0),s.lineTo(a+85,512),s.fill();else if(e==="2")for(let a=0;a<2;a++)for(let o=0;o<2;o++)(a+o)%2&&s.fillRect(a*256,o*256,256,256);else for(const[a,o,l]of[[128,128,76],[384,384,76],[384,128,34],[128,384,34]])s.beginPath(),s.arc(a,o,l,0,Math.PI*2),s.fill();const r=new fi(n);return r.colorSpace=Et,r.wrapS=r.wrapT=1e3,r.anisotropy=8,bd.set(e,r),r}const zi="Fredoka, 'Trebuchet MS', sans-serif";function Gi(i,e,t,n,s,r,a){i.fillStyle=a,i.beginPath(),i.roundRect(e,t,n,s,r),i.fill()}function Sd(i,e,t,n,s){const a=Math.min(2048,Math.max(256,Math.round(i/e*128))),o=document.createElement("canvas");o.width=a,o.height=128;const l=o.getContext("2d");l.fillStyle=s,l.fillRect(0,0,a,128),Gi(l,10,10,a-20,108,30,n),l.fillStyle="#ffffff",za(l,t,{x:40,y:10,w:a-80,h:108},{family:zi,weight:700,max:84,min:30});const c=new fi(o);c.colorSpace=Et,c.anisotropy=4;const u=new Cs(i,e,.35);u.clearGroups(),u.addGroup(0,24,1),u.addGroup(24,12,0);const d=new Tn({map:c,roughness:.32,metalness:.14}),h=new Tn({color:988970,roughness:.48,metalness:.42}),f=new Dt(u,[d,h]);return f.userData.isVfx=!0,f}function Td(i,e,t,n,s){const a=Math.min(1024,Math.round(t/n*256)),o=document.createElement("canvas");o.width=a,o.height=256;const l=o.getContext("2d"),c=s<0?Ml[i]:s===i?"#21c17a":"#8a8fb5";Gi(l,0,0,a,256,60,"#1b1f4a"),Gi(l,13,13,a-26,230,48,c),l.textAlign="center",l.textBaseline="middle",e===null?(l.fillStyle="#ffffff",l.font=`700 170px ${zi}`,l.fillText(Wa[i]??"",a/2,256/2+10)):(Gi(l,a/2-44,20,88,66,20,"#ffffff"),l.fillStyle="#1b1f4a",l.font=`700 58px ${zi}`,l.fillText(Wa[i]??"",a/2,56),l.fillStyle=i===3&&s<0?"#1b1f4a":"#ffffff",za(l,e,{x:30,y:90,w:a-60,h:144},{family:zi,weight:700,max:80,min:26}));const u=new fi(o);return u.colorSpace=Et,u.anisotropy=8,u}function wd(i,e,t){const n=document.createElement("canvas");n.width=1024,n.height=416;const s=n.getContext("2d");s.fillStyle="#2b2470",s.fillRect(0,0,1024,416),Gi(s,14,14,996,388,36,"#fff6e0"),s.fillStyle="#1b1f4a",za(s,i,{x:44,y:24,w:936,h:e.length?140:360},{family:zi,weight:700,max:e.length?62:110,min:26}),e.slice(0,4).forEach((a,o)=>{const l=36+o%2*482,c=176+Math.floor(o/2)*110;Gi(s,l,c,470,98,28,"#1b1f4a"),Gi(s,l+7,c+7,456,84,22,t<0?Ml[o]:t===o?"#21c17a":"#a4a8c8"),Gi(s,l+18,c+18,66,62,18,"#ffffff"),s.fillStyle="#1b1f4a",s.font=`700 48px ${zi}`,s.textAlign="center",s.textBaseline="middle",s.fillText(Wa[o],l+51,c+52),s.fillStyle=o===3&&t<0?"#1b1f4a":"#ffffff",za(s,a.label,{x:l+94,y:c+9,w:358,h:80},{family:zi,weight:700,max:46,min:18})});const r=new fi(n);return r.colorSpace=Et,r.anisotropy=8,r}function Dr(i,e,t,n,s){const r=new bn({map:Td(t,null,n,s,-1),transparent:!0,toneMapped:!1,fog:!1}),a=new Dt(new pi(n,s),r);return a.userData.isVfx=!0,i.push({rowId:e,laneIdx:t,mesh:a,aspectW:n,aspectH:s}),a}function Xa(i,e,t,n,s=-1){for(const r of i.worldSigns){if(r.rowId!==e&&r.rowId!=="global")continue;const a=r.mesh.material,o=n?.[r.laneIdx]?.label??null;a.map?.dispose(),a.map=r.laneIdx===-1?wd(t,n??[],s):Td(r.laneIdx,o,r.aspectW,r.aspectH,s),a.needsUpdate=!0,r.laneIdx>=0&&(r.mesh.visible=!n||o!==null)}}function qa(i){const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,512,512);for(let r=0;r<26;r++){const[a,o,l]=[r*197%512,r*331%512,14+r*7%5*11];for(const[c,u]of[[0,0],[512,0],[-512,0],[0,512],[0,-512]])t.fillStyle=r%3?"rgba(20,10,70,.10)":"rgba(255,255,255,.9)",t.beginPath(),t.arc(a+c,o+u,l,0,Math.PI*2),t.fill()}const n=new fi(e);n.colorSpace=Et,n.wrapS=n.wrapT=1e3,n.repeat.set(44,44),n.anisotropy=8;const s=new Dt(new pi(900,900),new Tn({map:n,color:i,emissive:i,emissiveIntensity:.25,roughness:.18}));return s.rotation.x=-Math.PI/2,s.userData.isVfx=!0,s}const pv=new Set(["courseDeck","doorPanel","hexTile","pieWedge","matchTile"]);async function mv(i){const e=new Map,t=Object.entries(Qs),n=await Promise.allSettled(t.map(async([s,r])=>{const a=await i.loadGLB(r);if(!pv.has(s)){const o=Rr(a.scene,r);if(o)return{key:s,url:r,scene:o}}return{key:s,url:r,scene:a.scene}}));for(const s of n)s.status==="fulfilled"&&e.set(s.value.key,s.value.scene);return e}function Nt(i,e,t=!0){const n=i.get(e);if(!n)return new Ot;const s=n.clone(!0);return s.traverse(r=>{r.isMesh&&(r.castShadow=t,r.receiveShadow=!0,r.userData.gltfModel=Qs[e])}),s}function bl(i,e,t,n){const s=e.get(t);if(!s||n.length===0)return;const r=s.isMesh&&s.geometry?s:Rr(s,Qs[t]);if(!r)return;const a=new Di(r.geometry,r.material,n.length);for(let o=0;o<n.length;o++)a.setMatrixAt(o,n[o]);a.instanceMatrix.needsUpdate=!0,a.castShadow=!1,a.receiveShadow=!0,a.userData.gltfModel=Qs[t],i.add(a)}function Sl(i,e,t,n,s,r,a=44){const o=[],l=new C,c=new Xt,u=new C(1,1,1);for(let f=t;f>=n;f-=11.5){const g=r(f);for(const _ of[-1,1])l.set(_*(s+.65),g,f),o.push(new Ue().compose(l,c,u))}bl(i,e,"inflatableWall",o);const d=[],h=new C(s/11.2,1,1);for(let f=t-22;f>=n+14;f-=a)l.set(0,r(f),f),d.push(new Ue().compose(l,c,h));bl(i,e,"stadiumArch",d)}function Tt(i,e,t,n){const s=n.kind??(n.conveyorZ?"conveyor":n.isSlimeSlick?"ramp":"deck"),r=s==="conveyor"?"conveyorDeck":s==="ramp"?"courseRamp":"courseDeck",a=s==="conveyor"?12:s==="ramp"?14:10,o=Nt(e,r,!1);if(o.position.set(n.x,n.y,n.z),o.scale.set(n.width/10,1,n.depth/a),n.slopeZ&&(o.rotation.x=-Math.atan(n.slopeZ)),s==="deck"){const u=fv(t.length).clone();u.repeat.set(Math.max(1,Math.round(n.width/7.5))/9.6,Math.max(1,Math.round(n.depth/7.5))/9.6),u.offset.set(.5,.5),o.traverse(d=>{const h=d;if(!h.isMesh||!(h.material.name||"").includes("deck_top"))return;const f=h.material.clone();n.tintHex!==void 0&&(f.color=new ge(n.tintHex)),f.map=u,f.roughness=.5,h.material=f})}i.add(o);const l={id:n.id,x:n.x,y:n.y,z:n.z,hx:n.width/2,hz:n.depth/2,slopeZ:n.slopeZ,conveyorZ:n.conveyorZ,isSlimeSlick:n.isSlimeSlick,isBridgeLane:n.isBridgeLane,bridgeRowId:n.bridgeRowId,mesh:o};return t.push(l),l}function gv(i,e,t,n){const s=xv(i,e,t,n),r=[s.sweepers,s.hammers,s.seesaws,s.pieWedges,s.matchTiles,s.answerPads,s.bouncePads,s.bumpers,s.pistons,s.boulders,s.worldSigns,s.platforms.filter(a=>a.isBridgeLane!==void 0),s.hexTiles].flatMap(a=>a.map(o=>o.mesh));for(const a of s.gates)r.push(a.wall??void 0,...a.lanes.map(o=>o.panel??void 0));return r.push(...s.animatedDecor.map(a=>a.obj),s.crownMesh),fd(s.group,r),s}function _v(i){i.group.traverse(e=>{const t=e;if(!t.isMesh)return;const n=t.name==="static_batch";if(!(!n&&t.userData.gltfModel)){t.geometry.dispose();for(const s of[t.material].flat())n||s.map?.dispose(),s.dispose()}})}function xv(i,e,t,n){const s=new Ot;s.name=`course_${i}`;const r=[],a=[],o=[],l=[],c=[],u=[],d=[],h=[],f=[],g=[],_=[],p=[],m=[],v=[],y=[],x=[],E=(D,G,V,Z,ie,oe=1,z=1.15,W=0)=>{const K=Nt(e,"sweeperBar",!0);K.position.set(G,V,Z),K.scale.set(oe,1,oe),s.add(K),a.push({id:D,x:G,y:V,z:Z,radius:5.9*oe,barHeight:z,angle:Math.random()*Math.PI*2,angularSpeed:ie*t,accelPerSec:W,knockback:13.8,mesh:K})},A=(D,G,V,Z,ie)=>{const oe=Nt(e,"turnstileGate",!0);oe.position.set(G,V,Z),s.add(oe),a.push({id:D,x:G,y:V,z:Z,radius:3.9,barHeight:2.6,angle:Math.random()*Math.PI*2,angularSpeed:ie*t,knockback:12.2,mesh:oe})},R=(D,G,V,Z,ie,oe,z="x")=>{const W=Nt(e,"pendulumHammer",!0);W.position.set(G,V,Z),z==="z"&&(W.rotation.y=Math.PI/2),s.add(W),o.push({id:D,pivotX:G,pivotY:V,pivotZ:Z,length:6.4,maxSwing:.78,speed:ie*t,phase:oe,swingAxis:z,angle:0,mesh:W})},P=(D,G,V,Z,ie=20,oe=-14)=>{const z=Nt(e,"bouncePad",!0);z.position.set(G,V,Z),s.add(z),f.push({id:D,x:G,y:V,z:Z,radius:1.75,launchVy:ie,launchVz:oe,mesh:z,pulseTimer:0})},T=(D,G,V,Z,ie=!1)=>{const oe=Nt(e,ie?"triangularBumper":"bumperPillar",!0);oe.position.set(G,V,Z),s.add(oe),g.push({id:D,x:G,y:V,z:Z,radius:ie?1.65:1.18,height:3.1,bounceSpeed:14,mesh:oe,pulseTimer:0})},b=(D,G,V,Z,ie,oe,z)=>{const W=Nt(e,"pistonPusher",!0);W.position.set(G,V,Z),ie<0&&(W.rotation.y=Math.PI),s.add(W),p.push({id:D,baseX:G,y:V,z:Z,dir:ie,stroke:4.4,speed:oe*t,phase:z,currentExt:0,mesh:W})},I=(D,G)=>{const V=new Ot;for(const Z of[-5.6,5.6]){const ie=Nt(e,"inflatableWall",!0);ie.rotation.y=Math.PI/2,ie.position.x=Z,ie.scale.set(1,1.15,.94),V.add(ie)}return V.position.set(0,G,D),s.add(V),V},N=(D,G,V,Z="doors")=>{const ie=[];for(const[oe,z]of[-7.8,-2.6,2.6,7.8].entries()){const W=Nt(e,"doorFrame",!0);W.position.set(z,V,G),s.add(W);const K=Nt(e,"doorPanel",!0);K.position.set(z,V,G);let J=null;K.traverse(Ie=>{const De=Ie;if(!De.isMesh||De.name!=="door_surface")return;const He=De.material.clone();He.color=new ge(Ks[oe]),He.emissive=new ge(Ks[oe]),He.emissiveIntensity=Z==="shield-gates"?.55:.12,De.material=He,J=He}),s.add(K);const le=Dr(v,D,oe,4.9,2.35);le.position.set(z,V+6.35,G+.75),s.add(le),ie.push({x:z,width:4.5,panel:K,panelMat:J,flap:0,lift:0})}_.push({id:D,kind:Z,z:G,y:V,wallZ:G,phase:"idle",right:-1,lanes:ie,wall:null})},O=(D,G,V,Z,ie)=>{const oe=[];for(const[z,W]of[-7.2,-2.4,2.4,7.2].entries()){const K=Nt(e,"bouncePad",!0);K.position.set(W,V,G),K.scale.setScalar(1.15),s.add(K);const J=Dr(v,D,z,4.6,2.2);J.position.set(W,V+4.6,G-3.4),s.add(J),h.push({id:`${D}_pad_${z}`,rowId:D,laneIdx:z,x:W,y:V,z:G,radius:1.9,launchVy:Z,launchVz:ie,mesh:K}),oe.push({x:W,width:4.4,panel:null,panelMat:null,flap:0,lift:0})}_.push({id:D,kind:"pads",z:G,y:V,wallZ:G-3.6,phase:"idle",right:-1,lanes:oe,wall:I(G-4,V)})},X=(D,G,V)=>{const Z=Nt(e,"finishArch",!0);Z.position.set(0,G,D),s.add(Z);const ie=Sd(18,2,V,"#ff4f9a","#1b1f4a");ie.position.set(0,G+12.6,D),s.add(ie);for(const oe of[-11.5,11.5]){const z=Nt(e,"flagCheckers",!1);z.position.set(oe,G,D),z.scale.setScalar(3.2),s.add(z)}};if(i==="door-dash")return Sl(s,e,4,-212,11.2,D=>D>-89?0:D<-115?-6:-6*((D+89)/-26),48),Tt(s,e,r,{id:"dd_start",x:0,y:0,z:-12,width:22,depth:34,tintHex:3718648}),y.push({x:0,y:0,z:0}),Tt(s,e,r,{id:"dd_gate1",x:0,y:0,z:-42,width:22,depth:28,tintHex:8490232}),N("door_row_1",-36,0),Tt(s,e,r,{id:"dd_sweep",x:0,y:0,z:-72,width:22,depth:34,tintHex:2282478}),E("dd_sw1",-4.5,0,-64,1.55,.95),E("dd_sw2",4.5,0,-78,-1.75,.95),T("dd_bm1",0,0,-71,!0),y.push({x:0,y:0,z:-56}),Tt(s,e,r,{id:"dd_slime",x:0,y:-3,z:-102,width:21,depth:26,slopeZ:6/26,isSlimeSlick:!0,kind:"ramp"}),T("dd_bm2",-4.5,-2.5,-99),T("dd_bm3",4.5,-3.6,-106),Tt(s,e,r,{id:"dd_gate2",x:0,y:-6,z:-130,width:22,depth:30,tintHex:10980346}),y.push({x:0,y:-6,z:-116}),N("door_row_2",-128,-6),R("dd_hm1",0,2.2,-140,1.6,0,"x"),Tt(s,e,r,{id:"dd_conv",x:0,y:-6,z:-158,width:21,depth:26,conveyorZ:-5.8,kind:"conveyor"}),b("dd_ps1",-11.5,-6,-153,1,1.8,0),b("dd_ps2",11.5,-6,-163,-1,1.8,Math.PI),Tt(s,e,r,{id:"dd_final",x:0,y:-6,z:-194,width:22,depth:46,tintHex:3718648}),y.push({x:0,y:-6,z:-172}),N("door_row_3",-184,-6),P("dd_bp1",-4.5,-6,-196,17,-15),P("dd_bp2",4.5,-6,-196,17,-15),X(-210,-6,"Finish!"),{roundId:i,group:s,platforms:r,sweepers:a,hammers:o,seesaws:l,hexTiles:c,pieWedges:u,matchTiles:d,answerPads:h,bouncePads:f,bumpers:g,gates:_,pistons:p,boulders:m,worldSigns:v,spawnPos:{x:0,y:0,z:1.5},finishZ:-210,slimeY:-22,slimeRiseRate:0,respawnFloorY:-19,checkpoints:y,animatedDecor:x};if(i==="hexa-drop"){const D=[4,14,24],G=2.08,V=G*1.82,Z=G*1.58,ie=e.get("hexTile"),oe=ie?Rr(ie,Qs.hexTile):null,z=111;let W;const K=new Ue,J=new C,le=new Xt,Ie=new C(1,1,1),De=new ge;if(oe){const At=new Tn({color:16777215,roughness:.26,metalness:.08,vertexColors:!1});W=new Di(oe.geometry,At,z),W.castShadow=!1,W.receiveShadow=!0,W.userData.gltfModel=Qs.hexTile,s.add(W)}let He=0;const et=new Lt;for(let At=0;At<3;At++){const je=D[At];for(let Ze=-3;Ze<=3;Ze++)for(let we=-3;we<=3;we++){if(Math.abs(Ze+we)>3)continue;const pt=(Ze+we*.5)*V,Ee=we*Z,w=(pt>=0?1:0)+(Ee>=0?2:0);W&&(J.set(pt,je,Ee),K.compose(J,le,Ie),W.setMatrixAt(He,K),De.setHex(Ks[w]),W.setColorAt(He,De)),c.push({id:`hex_${At}_${Ze}_${we}`,layer:At,x:pt,y:je,z:Ee,radius:G,colorZone:w,state:"solid",timer:0,mesh:et,surfaceMat:null,hexInstanceIndex:He}),He++}}W&&(W.count=He,W.instanceMatrix.needsUpdate=!0,W.instanceColor&&(W.instanceColor.needsUpdate=!0)),[[-9.5,28.6,-11.5,0],[9.5,28.6,-11.5,0],[-13,27.6,2,.5],[13,27.6,2,-.5]].forEach(([At,je,Ze,we],pt)=>{const Ee=Dr(v,"global",pt,6.6,3.2);Ee.position.set(At,je,Ze),Ee.rotation.y=we,s.add(Ee)});const L=qa(n);return L.position.set(0,-6,0),s.add(L),{roundId:i,group:s,platforms:r,sweepers:a,hammers:o,seesaws:l,hexTiles:c,hexInstanced:W,pieWedges:u,matchTiles:d,answerPads:h,bouncePads:f,bumpers:g,gates:_,pistons:p,boulders:m,worldSigns:v,spawnPos:{x:0,y:24,z:0},finishZ:-999,slimeMesh:L,slimeY:-6,slimeRiseRate:0,respawnFloorY:-5.5,checkpoints:[{x:0,y:24.5,z:0}],animatedDecor:x}}if(i==="jump-showdown"){for(let Z=0;Z<8;Z++){const ie=Z/8*Math.PI*2,oe=Math.floor(Z/2)%4,z=Nt(e,"pieWedge",!1);z.position.set(0,6,0),z.rotation.y=ie;let W=null;z.traverse(K=>{const J=K;if(J.isMesh&&J.name==="wedge_surface"){const le=J.material.clone();le.color=new ge(Ks[oe]),le.roughness=.4,J.material=le,W=le}}),s.add(z),u.push({id:`wedge_${Z}`,index:Z,angleCenter:ie,halfArc:Math.PI/8-.025,rIn:4,rOut:13.6,y:6,colorZone:oe,state:"solid",timer:0,mesh:z,surfaceMat:W})}const D=Nt(e,"bumperPillar",!0);D.position.set(0,5.2,0),D.scale.set(2.8,2.2,2.8),s.add(D),E("js_low_beam",0,6,0,1.35,2.25,1.05,.045),E("js_high_beam",0,8.6,0,-.58,2.25,1.5,.01),[[-12.5,12.6,-12.5,.45],[12.5,12.6,-12.5,-.45],[-15.5,11.4,3,.95],[15.5,11.4,3,-.95]].forEach(([Z,ie,oe,z],W)=>{const K=Dr(v,"global",W,7,3.4);K.position.set(Z,ie,oe),K.rotation.y=z,s.add(K)});const V=qa(n);return V.position.set(0,-6,0),s.add(V),{roundId:i,group:s,platforms:r,sweepers:a,hammers:o,seesaws:l,hexTiles:c,pieWedges:u,matchTiles:d,answerPads:h,bouncePads:f,bumpers:g,gates:_,pistons:p,boulders:m,worldSigns:v,spawnPos:{x:0,y:6,z:9.2},finishZ:-999,slimeMesh:V,slimeY:-6,slimeRiseRate:0,respawnFloorY:-5.5,checkpoints:[{x:0,y:6.2,z:9.2}],animatedDecor:x}}if(i==="perfect-match"){const D=[0,1,2,3,2,3,0,1,1,0,3,2,3,2,1,0];for(let ie=0;ie<4;ie++)for(let oe=0;oe<4;oe++){const z=ie*4+oe,W=D[z],K=(oe-1.5)*5,J=(ie-1.5)*5,le=Nt(e,"matchTile",!1);le.position.set(K,6,J);let Ie=null;le.traverse(L=>{const At=L;if(At.isMesh&&At.name==="match_surface"){const je=At.material.clone();je.color=new ge(Ks[W]),At.material=je,Ie=je}});const De=document.createElement("canvas");De.width=128,De.height=128;const He=De.getContext("2d");He.fillStyle=Ml[W],He.fillRect(0,0,128,128),He.strokeStyle="rgba(255,255,255,0.65)",He.lineWidth=8,He.strokeRect(6,6,116,116),He.fillStyle="#ffffff",He.font=`700 92px ${zi}`,He.textAlign="center",He.textBaseline="middle",He.fillText(Wa[W],64,68);const et=new fi(De);et.colorSpace=Et;const wt=new Dt(new pi(2.8,2.8),new Tn({map:et,roughness:.22,metalness:.08}));wt.rotation.x=-Math.PI/2,wt.position.set(0,.14,0),wt.userData.isVfx=!0,le.add(wt),s.add(le),d.push({id:`mt_${ie}_${oe}`,x:K,y:6.12,z:J,hx:2.35,hz:2.35,colorZone:W,state:"solid",timer:0,mesh:le,surfaceMat:Ie,labelMesh:wt})}const G=Nt(e,"jumbotronScreen",!1);G.position.set(0,12.2,-19.5),s.add(G);const V=new Dt(new pi(22.4,8.8),new bn({map:wd("Tile Match",[],-1),toneMapped:!1,fog:!1}));V.position.set(0,12.2,-18.4),V.userData.isVfx=!0,s.add(V),v.push({rowId:"global",laneIdx:-1,mesh:V,aspectW:22.4,aspectH:8.8}),E("pm_sw",0,6.12,0,1.05,1.85,1.05);const Z=qa(n);return Z.position.set(0,-6,0),s.add(Z),{roundId:i,group:s,platforms:r,sweepers:a,hammers:o,seesaws:l,hexTiles:c,pieWedges:u,matchTiles:d,answerPads:h,bouncePads:f,bumpers:g,gates:_,pistons:p,boulders:m,worldSigns:v,spawnPos:{x:0,y:6.15,z:7.5},finishZ:-999,slimeMesh:Z,slimeY:-6,slimeRiseRate:0,respawnFloorY:-5.5,checkpoints:[{x:0,y:6.3,z:7.5}],animatedDecor:x}}if(i==="tilt-tumble"){const D=[],G=new C,V=new Xt,Z=new C(1.55,1.15,1);for(const K of[-18,-56,-98,-142,-182])G.set(0,.5,K),D.push(new Ue().compose(G,V,Z));bl(s,e,"stadiumArch",D),Tt(s,e,r,{id:"tt_start",x:0,y:0,z:-4,width:28,depth:20,tintHex:3718648}),y.push({x:0,y:0,z:0}),[{x:-7.4,y:0,z:-21},{x:7.4,y:0,z:-21},{x:0,y:.3,z:-32},{x:-7.4,y:.6,z:-43},{x:7.4,y:.6,z:-43},{x:0,y:.9,z:-54}].forEach((K,J)=>{const le=Nt(e,"seesawPlank",!0);le.position.set(K.x,K.y,K.z),le.scale.z=1.5,s.add(le),l.push({id:`tt_ss_${J}`,x:K.x,y:K.y,z:K.z,hx:6.8,hz:4.05,tiltAngle:J%2===0?.08:-.08,tiltVel:0,maxTilt:.34,mesh:le})}),Tt(s,e,r,{id:"tt_mid1",x:0,y:1.2,z:-74,width:28,depth:26,tintHex:10980346}),y.push({x:0,y:1.2,z:-64}),A("tt_ts1",-6.2,1.2,-74,1.45),A("tt_ts2",6.2,1.2,-74,-1.45),T("tt_bm1",0,1.2,-74,!0),N("tt_doors_1",-83,1.2),[{x:-7.4,y:1.4,z:-94},{x:7.4,y:1.4,z:-94},{x:0,y:1.8,z:-105}].forEach((K,J)=>{const le=Nt(e,"seesawPlank",!0);le.position.set(K.x,K.y,K.z),le.scale.z=1.5,s.add(le),l.push({id:`tt_ss2_${J}`,x:K.x,y:K.y,z:K.z,hx:6.8,hz:4.05,tiltAngle:J%2===0?-.08:.08,tiltVel:0,maxTilt:.34,mesh:le})}),Tt(s,e,r,{id:"tt_mid2",x:0,y:2,z:-123,width:24,depth:22,tintHex:959977}),y.push({x:0,y:2,z:-114});const z=[],W=[-8.1,-2.7,2.7,8.1];for(let K=0;K<4;K++){Tt(s,e,r,{id:`tt_bridge_${K}`,x:W[K],y:2,z:-152,width:4.6,depth:34,tintHex:Ks[K],isBridgeLane:K,bridgeRowId:"tt_bridge_row"});const J=Dr(v,"tt_bridge_row",K,5,2.4);J.position.set(W[K],6.8,-140),s.add(J),z.push({x:W[K],width:5.3,panel:null,panelMat:null,flap:0,lift:0})}return _.push({id:"tt_bridge_row",kind:"bridges",z:-134,y:2,wallZ:-131.5,phase:"idle",right:-1,lanes:z,wall:I(-132,2)}),Tt(s,e,r,{id:"tt_end",x:0,y:2,z:-186,width:24,depth:32,tintHex:3718648}),y.push({x:0,y:2,z:-172}),N("tt_doors_2",-183,2,"shield-gates"),X(-196,2,"Finish!"),{roundId:i,group:s,platforms:r,sweepers:a,hammers:o,seesaws:l,hexTiles:c,pieWedges:u,matchTiles:d,answerPads:h,bouncePads:f,bumpers:g,gates:_,pistons:p,boulders:m,worldSigns:v,spawnPos:{x:0,y:0,z:1.5},finishZ:-196,slimeY:-22,slimeRiseRate:0,respawnFloorY:-15,checkpoints:y,animatedDecor:x}}if(i==="fruit-chute"){Sl(s,e,4,-162,11.2,V=>V>-12?0:Math.min(20,(-V-12)/138*20),42),Tt(s,e,r,{id:"fc_start",x:0,y:0,z:-2,width:22,depth:20,tintHex:16020150}),y.push({x:0,y:0,z:0}),Tt(s,e,r,{id:"fc_ramp1",x:0,y:5,z:-46,width:22,depth:68,slopeZ:-10/68,conveyorZ:3.4,kind:"conveyor"}),T("fc_tb1",-8.8,3,-32,!0),T("fc_tb2",8.8,5.5,-50,!0),T("fc_tb3",-8.8,8.2,-68,!0),Tt(s,e,r,{id:"fc_mid",x:0,y:10,z:-84,width:22,depth:16,tintHex:3718648}),y.push({x:0,y:10,z:-80}),N("fc_shield_1",-84,10,"shield-gates"),Tt(s,e,r,{id:"fc_ramp2",x:0,y:15,z:-121,width:22,depth:58,slopeZ:-10/58,conveyorZ:3.8,kind:"conveyor"}),T("fc_tb4",8.8,13,-110,!0),T("fc_tb5",-8.8,16.5,-132,!0),Tt(s,e,r,{id:"fc_top",x:0,y:20,z:-162,width:24,depth:28,tintHex:16436245}),N("fc_shield_2",-154,20,"shield-gates"),X(-170,20,"Finish!");const D=[-7.5,-2.5,2.5,7.5],G=["giantDonut","giantWatermelon","giantStarBall"];return D.forEach((V,Z)=>{const ie=Nt(e,"cannonLauncher",!0);ie.position.set(V,20,-158),s.add(ie);for(let oe=0;oe<2;oe++){const z=G[(Z+oe)%G.length],W=Nt(e,z,!0),K=-152+Z*14+oe*64,J=21-Math.max(0,(K+152)/140)*18+2.5;W.position.set(V,J,K),s.add(W),m.push({id:`fc_fruit_${Z}_${oe}`,spawnX:V,spawnY:22.8,spawnZ:-154,x:V,y:J,z:K,vx:Z%2===0?.5:-.5,vy:4,vz:(13.5+Z%3*1.6)*t,radius:1.55,minZ:-158,maxZ:-8,bouncy:!0,mesh:W})}}),{roundId:i,group:s,platforms:r,sweepers:a,hammers:o,seesaws:l,hexTiles:c,pieWedges:u,matchTiles:d,answerPads:h,bouncePads:f,bumpers:g,gates:_,pistons:p,boulders:m,worldSigns:v,spawnPos:{x:0,y:0,z:2},finishZ:-170,slimeY:-22,slimeRiseRate:0,respawnFloorY:-16,checkpoints:y,animatedDecor:x}}if(i==="slime-ascent"){Tt(s,e,r,{id:"sa_t1",x:0,y:0,z:-8,width:22,depth:24,tintHex:3718648}),y.push({x:0,y:0,z:0}),O("sa_pads_1",-14,0,23.5,-18.5),Tt(s,e,r,{id:"sa_r1",x:0,y:4.5,z:-35,width:20,depth:30,slopeZ:-9/30,tintHex:8490232}),b("sa_p1",-11,2.5,-28,1,2,0),b("sa_p2",11,5.5,-38,-1,2.1,Math.PI),b("sa_p3",-11,7.5,-46,1,2.2,1.5),Tt(s,e,r,{id:"sa_t2",x:0,y:9,z:-64,width:22,depth:28,tintHex:2282478}),y.push({x:0,y:9,z:-53}),T("sa_tb1",-6.8,9,-60,!0),T("sa_tb2",6.8,9,-60,!0),O("sa_pads_2",-70,9,24.5,-19),Tt(s,e,r,{id:"sa_r2",x:0,y:14,z:-95,width:20,depth:34,slopeZ:-10/34,conveyorZ:3.2,kind:"conveyor"});for(let G=0;G<3;G++){const V=Nt(e,"rollingBoulder",!0),Z=-5.5+G*5.5;V.position.set(Z,20.8,-110+G*10),s.add(V),m.push({id:`sa_bd_${G}`,spawnX:Z,spawnY:20.8,spawnZ:-110,x:Z,y:20.8,z:-110+G*10,vx:0,vy:0,vz:11.5*t,radius:1.62,minZ:-114,maxZ:-74,mesh:V})}Tt(s,e,r,{id:"sa_t3",x:0,y:19,z:-130,width:22,depth:36,tintHex:10980346}),y.push({x:0,y:19,z:-114}),R("sa_hm1",-3.5,27.2,-124,1.85,0,"x"),R("sa_hm2",3.5,27.2,-134,1.85,Math.PI,"x"),N("sa_door_2",-144,19),Tt(s,e,r,{id:"sa_top",x:0,y:21,z:-164,width:22,depth:32,tintHex:1096065}),P("sa_bp_up",0,19,-148,17,-12),X(-174,21,"Finish!");const D=qa(n);return D.position.set(0,-3.2,-90),s.add(D),{roundId:i,group:s,platforms:r,sweepers:a,hammers:o,seesaws:l,hexTiles:c,pieWedges:u,matchTiles:d,answerPads:h,bouncePads:f,bumpers:g,gates:_,pistons:p,boulders:m,worldSigns:v,spawnPos:{x:0,y:0,z:1.5},finishZ:-174,slimeMesh:D,slimeY:-3.2,slimeRiseRate:.34,respawnFloorY:-12,checkpoints:y,animatedDecor:x}}Sl(s,e,4,-182,11.4,D=>D>-16?0:D>-76?(-D-16)/60*12:D>-112?12:Math.min(22,12+(-D-112)/48*10),44),Tt(s,e,r,{id:"cs_start",x:0,y:0,z:-6,width:22,depth:20,tintHex:16096779}),y.push({x:0,y:0,z:0}),Tt(s,e,r,{id:"cs_slope1",x:0,y:6,z:-46,width:22,depth:60,slopeZ:-12/60,tintHex:3718648}),T("cs_bm1",-5.2,2.8,-30,!0),T("cs_bm2",5.2,3.6,-34,!0),A("cs_ts1",0,6.2,-47,1.5),T("cs_bm4",-6,8.2,-57),T("cs_bm5",6,9.4,-63),Tt(s,e,r,{id:"cs_mid",x:0,y:12,z:-94,width:22,depth:36,tintHex:9133302}),y.push({x:0,y:12,z:-78}),N("cs_start_gate",-13,0,"shield-gates"),N("cs_door_1",-92,12),N("cs_crown_gate",-167,22),A("cs_ts2",-4.8,12,-104,1.7),A("cs_ts3",4.8,12,-104,-1.7),Tt(s,e,r,{id:"cs_slope2",x:0,y:17,z:-136,width:22,depth:48,slopeZ:-10/48,tintHex:15485081}),R("cs_hm1",0,24.5,-132,1.9,.5,"x"),P("cs_bp_express",0,12.2,-110,21,-16);for(const D of[-13.4,13.4]){const G=Nt(e,"cannonLauncher",!0);G.position.set(D,21.4,-160),s.add(G)}for(let D=0;D<4;D++){const G=Nt(e,"rollingBoulder",!0),V=-6.8+D*4.5,Z=-156+D*28;G.position.set(V,23,Z),s.add(G),m.push({id:`cs_bd_${D}`,spawnX:V,spawnY:23.6,spawnZ:-158,x:V,y:23.6,z:Z,vx:0,vy:0,vz:14*t,radius:1.62,minZ:-162,maxZ:-14,mesh:G})}Tt(s,e,r,{id:"cs_crown_pad",x:0,y:22,z:-172,width:20,depth:24,tintHex:16436245});const $={x:0,y:25,z:-176},k=Nt(e,"goldenCrown",!0);k.position.set($.x,$.y,$.z),k.scale.setScalar(1.45),s.add(k);const ne=Sd(16,2,"Grab the crown!","#ff9a2e","#1b1f4a");return ne.position.set(0,31.8,-181),s.add(ne),{roundId:"crown-summit",group:s,platforms:r,sweepers:a,hammers:o,seesaws:l,hexTiles:c,pieWedges:u,matchTiles:d,answerPads:h,bouncePads:f,bumpers:g,gates:_,pistons:p,boulders:m,worldSigns:v,spawnPos:{x:0,y:0,z:1.5},finishZ:-182,crownPos:$,crownMesh:k,slimeY:-22,slimeRiseRate:0,respawnFloorY:-15,checkpoints:y,animatedDecor:x}}const on={gravity:34,jumpSpeed:13.8,diveHorizBoost:11.6,diveUpBoost:5.6,diveDurationSec:.42,diveCooldownSec:1,pushRangeM:2.45,pushImpulse:13.2,pushUpImpulse:5,pushDurationSec:.24,pushCooldownSec:1.1,pushStumbleSec:.65,pushGraceSec:1.55,coyoteSec:.14,jumpBufferSec:.14,runnerRadius:.58,wrongPenaltySpeedFrac:.48,wrongPenaltyDurationByDiff:{easy:1.4,normal:2,hard:2.6,extreme:3.2}};function Ed(i,e,t){return{x:i,y:e,z:t,vx:0,vy:0,vz:0,yaw:Math.PI,grounded:!0,coyoteTimer:0,jumpBufferTimer:0,diveTimer:0,diveCooldown:0,pushTimer:0,pushCooldown:0,stumbleTimer:0,pushGraceTimer:0,boostTimer:0,shieldTimer:0,slowTimer:0,checkpointX:i,checkpointY:e,checkpointZ:t,qualified:!1,bubbleTimer:0,gateDone:null,finishTimeSec:null,crownGrabbed:!1}}function bi(i,e,t,n){let s=-1e9,r=!1,a=0,o=0,l=!1,c=0,u=-1,d=-1,h=-1,f=null;for(let g=0;g<i.platforms.length;g++){const _=i.platforms[g];if(!_.broken&&Math.abs(e-_.x)<=_.hx+.35&&Math.abs(n-_.z)<=_.hz+.35){const p=_.y+(_.slopeZ?(n-_.z)*_.slopeZ:0);p<=t+1.45&&p>s&&(s=p,r=!0,a=_.conveyorX??0,o=_.conveyorZ??0,l=!!_.isSlimeSlick,c=0,u=-1,d=-1,h=_.isBridgeLane??-1,f=_.bridgeRowId??null)}}for(let g=0;g<i.seesaws.length;g++){const _=i.seesaws[g];if(Math.abs(e-_.x)<=_.hx+.35&&Math.abs(n-_.z)<=_.hz+.35){const p=e-_.x,m=_.y+Math.sin(_.tiltAngle)*p+.35;m<=t+1.5&&m>s&&(s=m,r=!0,a=0,o=0,l=!1,c=Math.sin(_.tiltAngle),u=g,d=-1,h=-1,f=null)}}for(let g=0;g<i.hexTiles.length;g++){const _=i.hexTiles[g];if(_.state==="gone")continue;const p=e-_.x,m=n-_.z;p*p+m*m<=(_.radius+.25)*(_.radius+.25)&&_.y<=t+1.1&&_.y>s&&(s=_.y,r=!0,a=0,o=0,l=!1,c=0,u=-1,d=g,h=_.colorZone,f=null)}if(i.pieWedges.length>0){const g=Math.hypot(e,n),_=Math.atan2(-n,e);for(let p=0;p<i.pieWedges.length;p++){const m=i.pieWedges[p];if(m.state!=="gone"&&g>=m.rIn-.35&&g<=m.rOut+.35){let v=_-m.angleCenter;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;Math.abs(v)<=m.halfArc+.04&&m.y<=t+1.2&&m.y>s&&(s=m.y,r=!0,a=0,o=0,l=!1,c=0,u=-1,d=-1,h=m.colorZone,f=null)}}}for(let g=0;g<i.matchTiles.length;g++){const _=i.matchTiles[g];_.state!=="gone"&&Math.abs(e-_.x)<=_.hx+.28&&Math.abs(n-_.z)<=_.hz+.28&&_.y<=t+1.2&&_.y>s&&(s=_.y,r=!0,a=0,o=0,l=!1,c=0,u=-1,d=-1,h=_.colorZone,f=null)}return{found:r,floorY:s,convX:a,convZ:o,isSlime:l,tiltSlopeX:c,seesawIdx:u,hexIdx:d,bridgeLane:h,bridgeRowId:f}}function vv(i,e,t,n,s,r,a=!0){const o={jumped:!1,dived:!1,bounced:!1,bonked:!1,shieldSmashed:!1,respawned:!1,qualifiedNow:!1,fell:!1,crownGrabbedNow:!1,choice:null,through:null,droppedHexId:null,standingLaneOrZone:-1,floorY:null};if(i.qualified)return o;if(i.bubbleTimer>0)return i.bubbleTimer=Math.max(0,i.bubbleTimer-s),i.vx+=(e.moveX*9-i.vx)*Math.min(1,s*5),i.vz+=(e.moveZ*9-i.vz)*Math.min(1,s*5),i.vy=-3.2,i.x+=i.vx*s,i.z+=i.vz*s,i.y+=i.vy*s,i.grounded=!1,o.floorY=bi(t,i.x,i.y,i.z).floorY,i.bubbleTimer===0&&(i.shieldTimer=Math.max(i.shieldTimer,1.2)),o;i.coyoteTimer>0&&(i.coyoteTimer=Math.max(0,i.coyoteTimer-s)),i.jumpBufferTimer>0&&(i.jumpBufferTimer=Math.max(0,i.jumpBufferTimer-s)),i.diveTimer>0&&(i.diveTimer=Math.max(0,i.diveTimer-s)),i.diveCooldown>0&&(i.diveCooldown=Math.max(0,i.diveCooldown-s)),i.pushTimer>0&&(i.pushTimer=Math.max(0,i.pushTimer-s)),i.pushCooldown>0&&(i.pushCooldown=Math.max(0,i.pushCooldown-s)),i.stumbleTimer>0&&(i.stumbleTimer=Math.max(0,i.stumbleTimer-s)),i.pushGraceTimer>0&&(i.pushGraceTimer=Math.max(0,i.pushGraceTimer-s)),i.boostTimer>0&&(i.boostTimer=Math.max(0,i.boostTimer-s)),i.shieldTimer>0&&(i.shieldTimer=Math.max(0,i.shieldTimer-s)),i.slowTimer>0&&(i.slowTimer=Math.max(0,i.slowTimer-s)),e.jumpPressed&&(i.jumpBufferTimer=on.jumpBufferSec);const l=bi(t,i.x,i.y,i.z);o.standingLaneOrZone=l.bridgeLane,o.floorY=l.found?l.floorY:null;let c=n;(i.boostTimer>0||i.shieldTimer>0)&&i.slowTimer<=0&&(c*=1.38),i.slowTimer>0&&(c*=on.wrongPenaltySpeedFrac);const u=Math.hypot(e.moveX,e.moveZ),d=u>.05?e.moveX/Math.max(1,u):0,h=u>.05?e.moveZ/Math.max(1,u):0;if(i.stumbleTimer<=0&&i.diveTimer<=0){const _=i.grounded?l.isSlime?12:44:19,p=i.grounded?l.isSlime?1.8:11.5:1.4,m=Math.hypot(i.vx,i.vz);if(u>.05){i.vx+=d*_*s,i.vz+=h*_*s;let x=Math.atan2(d,h)-i.yaw;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;i.yaw+=x*Math.min(1,s*15)}else{const y=Math.max(0,1-p*s);i.vx*=y,i.vz*=y}const v=Math.hypot(i.vx,i.vz);if(v>c){const y=i.grounded?Math.min(1,s*10):Math.min(1,s*2.5),x=i.slowTimer>0?c:Math.max(c,Rt.lerp(m,c,y)),E=Math.min(v,x);i.vx=i.vx/v*E,i.vz=i.vz/v*E}}else i.stumbleTimer>0&&(i.vx*=Math.max(0,1-3.2*s),i.vz*=Math.max(0,1-3.2*s));if(i.grounded&&(i.x+=l.convX*s,i.z+=l.convZ*s,Math.abs(l.tiltSlopeX)>.14&&(i.vx-=l.tiltSlopeX*20.5*s)),i.jumpBufferTimer>0&&(i.grounded||i.coyoteTimer>0)&&i.stumbleTimer<=0&&(i.vy=on.jumpSpeed*(i.boostTimer>0?1.12:1),i.grounded=!1,i.coyoteTimer=0,i.jumpBufferTimer=0,o.jumped=!0),e.divePressed&&i.diveCooldown<=0&&i.stumbleTimer<=0){i.diveTimer=on.diveDurationSec,i.diveCooldown=on.diveCooldownSec;const _=Math.sin(i.yaw),p=Math.cos(i.yaw);i.vx=_*Math.max(c*1.18,on.diveHorizBoost),i.vz=p*Math.max(c*1.18,on.diveHorizBoost),i.vy=Math.max(i.vy,on.diveUpBoost),i.grounded=!1,o.dived=!0}i.vy-=on.gravity*s,i.x+=i.vx*s,i.y+=i.vy*s,i.z+=i.vz*s;const f=bi(t,i.x,i.y,i.z);if(f.found&&(o.floorY=f.floorY),f.found&&i.y<=f.floorY+.08&&i.vy<=.6){if(i.y=f.floorY,i.vy=0,i.grounded=!0,i.coyoteTimer=on.coyoteSec,f.bridgeLane>=0&&(o.standingLaneOrZone=f.bridgeLane),f.bridgeLane>=0&&f.bridgeRowId&&a){const _=t.gates.find(p=>p.id===f.bridgeRowId);_?.phase==="choose"&&(o.choice={gateId:_.id,lane:f.bridgeLane})}if(f.hexIdx>=0){const _=t.hexTiles[f.hexIdx];_.state==="solid"&&r>=yv&&(_.state="shaking",_.timer=Tl,o.droppedHexId=_.id)}}else i.grounded&&(i.grounded=!1,i.coyoteTimer=on.coyoteSec);for(let _=0;_<t.checkpoints.length;_++){const p=t.checkpoints[_];i.z<=p.z+2.8&&p.z<i.checkpointZ&&(i.checkpointX=p.x,i.checkpointY=p.y+1,i.checkpointZ=p.z)}for(let _=0;_<t.answerPads.length;_++){const p=t.answerPads[_];if((i.x-p.x)*(i.x-p.x)+(i.z-p.z)*(i.z-p.z)<=(p.radius+.55)*(p.radius+.55)&&Math.abs(i.y-p.y)<2.2){const v=t.gates.find(y=>y.id===p.rowId);a&&v?.phase==="choose"?o.choice={gateId:v.id,lane:p.laneIdx}:(!a||v?.phase==="free"||v?.phase==="open"&&v.right===p.laneIdx)&&(a&&i.vy<5&&(o.through={gateId:p.rowId,lane:p.laneIdx}),i.vy=p.launchVy,i.vz=Math.min(i.vz,p.launchVz),i.grounded=!1)}}for(let _=0;_<t.bouncePads.length;_++){const p=t.bouncePads[_];(i.x-p.x)*(i.x-p.x)+(i.z-p.z)*(i.z-p.z)<=(p.radius+.45)*(p.radius+.45)&&Math.abs(i.y-p.y)<2.2&&(i.vy=p.launchVy,i.vz=Math.min(i.vz,p.launchVz),i.grounded=!1,p.pulseTimer=.35,o.bounced=!0)}for(let _=0;_<t.bumpers.length;_++){const p=t.bumpers[_],m=i.x-p.x,v=i.z-p.z,y=p.radius+on.runnerRadius,x=m*m+v*v;if(x<y*y&&i.y<p.y+p.height&&i.y+1.5>p.y){const E=Math.max(.01,Math.sqrt(x)),A=m/E,R=v/E;i.x=p.x+A*(y+.06),i.z=p.z+R*(y+.06),i.vx=A*p.bounceSpeed,i.vz=R*p.bounceSpeed,i.vy=Math.max(i.vy,5.4),p.pulseTimer=.28,o.bounced=!0}}for(let _=0;_<t.sweepers.length;_++){const p=t.sweepers[_];if(i.y>p.y+p.barHeight+.65||i.y+1.45<p.y)continue;const m=i.x-p.x,v=i.z-p.z,y=Math.cos(-p.angle),x=Math.sin(-p.angle),E=m*y-v*x,A=m*x+v*y;if(Math.abs(E)<=p.radius&&Math.abs(A)<=.92)if(i.shieldTimer>0)o.shieldSmashed=!0;else{const R=p.angularSpeed>=0?1:-1,P=E>=0?1:-1,T=-Math.sin(p.angle)*R*P,b=Math.cos(p.angle)*R*P;i.vx=T*p.knockback,i.vz=b*p.knockback,i.vy=Math.max(i.vy,6.4),i.stumbleTimer=Math.max(i.stumbleTimer,.55),i.grounded=!1,o.bonked=!0}}for(let _=0;_<t.hammers.length;_++){const p=t.hammers[_],m=p.pivotX+(p.swingAxis==="x"?Math.sin(p.angle)*p.length:0),v=p.pivotZ+(p.swingAxis==="z"?Math.sin(p.angle)*p.length:0),y=p.pivotY-Math.cos(p.angle)*p.length,x=i.x-m,E=i.y+.8-y,A=i.z-v;if(x*x+E*E+A*A<2.25*2.25&&i.shieldTimer<=0){const R=Math.cos(r*p.speed+p.phase)>=0?1:-1;p.swingAxis==="x"?i.vx=R*14.5:i.vz=R*14.5,i.vy=6.5,i.stumbleTimer=Math.max(i.stumbleTimer,.65),i.grounded=!1,o.bonked=!0}}for(let _=0;_<t.pistons.length;_++){const p=t.pistons[_],m=p.baseX+p.dir*(2.6+p.currentExt);Math.abs(i.z-p.z)<2.1&&Math.abs(i.y-p.y)<2.4&&Math.abs(i.x-m)<1.35&&(i.x=m+p.dir*1.45,i.shieldTimer<=0&&(i.vx=p.dir*13.5,i.vy=Math.max(i.vy,4.5),i.stumbleTimer=Math.max(i.stumbleTimer,.45),o.bonked=!0))}for(let _=0;_<t.boulders.length;_++){const p=t.boulders[_],m=i.x-p.x,v=i.y+.8-p.y,y=i.z-p.z,x=p.radius+on.runnerRadius;if(m*m+v*v+y*y<x*x)if(i.shieldTimer>0)p.x=p.spawnX,p.y=p.spawnY,p.z=p.spawnZ,o.shieldSmashed=!0;else{const E=Math.max(.01,Math.hypot(m,y));i.vx=m/E*12.8,i.vz=Math.max(6.8,y/E*12.8),i.vy=6.4,i.stumbleTimer=Math.max(i.stumbleTimer,.65),i.grounded=!1,o.bonked=!0}}for(const _ of t.gates){const p=i.z-_.wallZ;if(p<-3||p>34||Math.abs(i.y-_.y)>6)continue;let m=0;if(_.lanes.forEach((x,E)=>{Math.abs(i.x-x.x)<Math.abs(i.x-_.lanes[m].x)&&(m=E)}),p>0&&o.standingLaneOrZone<0&&(o.standingLaneOrZone=m),Math.abs(p)>1.25)continue;const v=_.kind==="doors"||_.kind==="shield-gates";if(!a){if(_.phase==="read"||_.phase==="choose"||_.phase==="wait"||_.phase==="open"&&v&&m!==_.right){p>-.6&&(i.z=_.wallZ+1.25+Math.abs(i.x%1),i.vz=Math.max(0,i.vz));continue}if(v&&_.phase==="idle"&&i.gateDone!==_.id&&(i.gateDone=_.id,Math.random()<.35)){i.z=_.wallZ+1.4,i.vz=9,i.vy=4.6,i.stumbleTimer=.6;continue}v&&_.phase!=="open"&&(_.lanes[m].flap=.45);continue}if(!(_.phase==="read"||_.phase==="wait"||_.phase==="choose"&&v||_.phase==="open"&&v&&m!==_.right)){_.phase==="free"&&(_.lanes[m].flap=.45),v&&_.phase!=="idle"&&(o.through={gateId:_.id,lane:m});continue}_.phase==="choose"&&(o.choice={gateId:_.id,lane:m}),p>-.6&&(i.z=_.wallZ+1.25,i.vz=Math.max(0,i.vz))}if(t.roundId==="crown-summit"&&t.crownPos){const _=t.crownPos;if(Math.hypot(i.x-_.x,i.y+1-_.y,i.z-_.z)<2.8)return i.crownGrabbed=!0,i.qualified=!0,i.finishTimeSec=r,o.crownGrabbedNow=!0,o.qualifiedNow=!0,o}if(!Pn(t.roundId)&&t.roundId!=="crown-summit"&&i.z<=t.finishZ)return i.qualified=!0,i.finishTimeSec=r,o.qualifiedNow=!0,o;const g=t.slimeRiseRate>0&&i.y<t.slimeY+.25;if(i.y<t.respawnFloorY||g)if(i.vx=i.vy=i.vz=0,Pn(t.roundId)){const _=ja(t);i.x=_.x,i.y=_.y+8,i.z=_.z,i.bubbleTimer=2.1,i.stumbleTimer=0,o.fell=!0}else{if(g&&a&&(t.slimeY=Math.min(t.slimeY,i.checkpointY-7)),i.x=i.checkpointX,i.y=Math.max(i.checkpointY,g?t.slimeY+3.5:-1/0),i.z=i.checkpointZ,g&&!a){const _=t.checkpoints.find(p=>p.y>t.slimeY+2)??t.checkpoints.at(-1);[i.x,i.y,i.z]=[_.x,_.y+1,_.z]}i.stumbleTimer=.4,o.respawned=!0}return o}const Pn=i=>i==="hexa-drop"||i==="jump-showdown"||i==="perfect-match";function ja(i){const e=i.pieWedges.map(r=>({x:Math.cos(r.angleCenter)*9,y:r.y,z:-Math.sin(r.angleCenter)*9,state:r.state})),t=[...i.hexTiles,...i.matchTiles,...e].filter(r=>r.state==="solid"),n=Math.max(...t.map(r=>r.y)),s=t.filter(r=>r.y>n-.5);return s[Math.floor(Math.random()*s.length)]??i.spawnPos}const yv=3,Tl=1.2,Mv=[3107839,15742335,1554524,16756782];function bv(i){const e=[],t=on;for(let r=0;r<i.length;r++){const a=i[r];if(!(a.phys.qualified||a.phys.bubbleTimer>0)&&a.pushPressed&&a.phys.pushCooldown<=0&&a.phys.stumbleTimer<=0){a.phys.pushTimer=t.pushDurationSec,a.phys.pushCooldown=t.pushCooldownSec;const o=Math.sin(a.phys.yaw),l=Math.cos(a.phys.yaw);let c=null,u=t.pushRangeM;for(let d=0;d<i.length;d++){if(r===d)continue;const h=i[d];if(h.phys.qualified||h.phys.bubbleTimer>0||h.phys.pushGraceTimer>0)continue;const f=h.phys.x-a.phys.x,g=h.phys.y-a.phys.y,_=h.phys.z-a.phys.z;if(Math.abs(g)>1.8)continue;const p=Math.hypot(f,_);p<u&&p>.01&&(f*o+_*l)/p>-.15&&(u=p,c=h)}if(c){const d=c.phys.x-a.phys.x,h=c.phys.z-a.phys.z,f=Math.max(.01,Math.hypot(d,h));c.phys.vx=d/f*t.pushImpulse,c.phys.vz=h/f*t.pushImpulse,c.phys.vy=Math.max(c.phys.vy,t.pushUpImpulse),c.phys.stumbleTimer=t.pushStumbleSec,c.phys.pushGraceTimer=t.pushGraceSec,c.phys.grounded=!1,e.push({pusherId:a.id,victimId:c.id})}}}const n=t.runnerRadius*1.9,s=n*n;for(let r=0;r<i.length;r++){const a=i[r].phys;if(!(a.qualified||a.bubbleTimer>0))for(let o=r+1;o<i.length;o++){const l=i[o].phys;if(l.qualified||l.bubbleTimer>0||Math.abs(a.y-l.y)>1.6)continue;const c=a.x-l.x,u=a.z-l.z,d=c*c+u*u;if(d>1e-4&&d<s){const h=Math.sqrt(d),f=(n-h)*.45,g=c/h,_=u/h;a.x+=g*f,a.z+=_*f,l.x-=g*f,l.z-=_*f}}}return e}const Nr=new Ue,Js=new C,wl=new Xt,er=new C,El=new ge;function Sv(i,e,t,n){for(let r=0;r<i.sweepers.length;r++){const a=i.sweepers[r];if(a.accelPerSec){const o=a.angularSpeed>=0?1:-1,l=Math.min(3.8,Math.abs(a.angularSpeed)+a.accelPerSec*t);a.angularSpeed=o*l}a.angle+=a.angularSpeed*t,a.mesh.rotation.y=a.angle}for(let r=0;r<i.hammers.length;r++){const a=i.hammers[r];a.angle=Math.sin(n*a.speed+a.phase)*a.maxSwing,a.swingAxis==="x"?a.mesh.rotation.z=a.angle:a.mesh.rotation.x=a.angle}for(let r=0;r<i.seesaws.length;r++){const a=i.seesaws[r];let o=-a.tiltAngle*2.5;for(let l=0;l<e.length;l++){const c=e[l].phys;c.qualified||!c.grounded||Math.abs(c.x-a.x)<=a.hx&&Math.abs(c.z-a.z)<=a.hz&&Math.abs(c.y-a.y)<3&&(o-=(c.x-a.x)/a.hx*1.55)}a.tiltVel=(a.tiltVel+o*t)*Math.max(0,1-2.6*t),a.tiltAngle=Rt.clamp(a.tiltAngle+a.tiltVel*t,-a.maxTilt,a.maxTilt),a.mesh.rotation.z=a.tiltAngle}for(let r=0;r<i.pistons.length;r++){const a=i.pistons[r];a.currentExt=(.5+.5*Math.sin(n*a.speed+a.phase))*a.stroke,a.mesh.position.x=a.baseX+a.dir*a.currentExt}for(let r=0;r<i.boulders.length;r++){const a=i.boulders[r];a.x+=a.vx*t,a.z+=a.vz*t;const o=bi(i,a.x,a.y+3,a.z);a.bouncy?(a.vy-=26*t,a.y+=a.vy*t,o.found&&a.y<=o.floorY+a.radius&&(a.y=o.floorY+a.radius,a.vy=9.5+r%3*2.2)):o.found?a.y=o.floorY+a.radius:a.y-=14*t,a.mesh.position.set(a.x,a.y,a.z),a.mesh.rotation.x+=a.vz/a.radius*t,a.mesh.rotation.z-=a.vx/a.radius*t,(a.z>a.maxZ||a.y<i.respawnFloorY-8)&&(a.x=a.spawnX,a.y=a.spawnY,a.z=a.spawnZ,a.vy=a.bouncy?5:0)}let s=!1;for(let r=0;r<i.hexTiles.length;r++){const a=i.hexTiles[r];if(a.state==="gone"){if(a.timer-=t,a.timer>-9)continue;a.state="solid",a.timer=0,i.hexInstanced&&a.hexInstanceIndex!==void 0?(Js.set(a.x,a.y,a.z),er.set(1,1,1),i.hexInstanced.setMatrixAt(a.hexInstanceIndex,Nr.compose(Js,wl,er)),i.hexInstanced.setColorAt(a.hexInstanceIndex,El.setHex(Mv[a.colorZone]??16777215)),i.hexInstanced.instanceColor&&(i.hexInstanced.instanceColor.needsUpdate=!0),s=!0):(a.mesh.visible=!0,a.mesh.position.y=a.y);continue}if(a.state==="shaking"){a.timer-=t;const o=a.y-(1-Math.max(0,Math.min(1,a.timer/Tl)))*.3;i.hexInstanced&&a.hexInstanceIndex!==void 0?(a.timer<=0?(a.state="gone",Js.set(a.x,-999,a.z),er.set(.001,.001,.001),Nr.compose(Js,wl,er),i.hexInstanced.setMatrixAt(a.hexInstanceIndex,Nr)):(Js.set(a.x,o,a.z),er.set(1,1,1),Nr.compose(Js,wl,er),i.hexInstanced.setMatrixAt(a.hexInstanceIndex,Nr),El.setHex(Math.sin(n*36)>0?16707722:15680580),i.hexInstanced.setColorAt(a.hexInstanceIndex,El),i.hexInstanced.instanceColor&&(i.hexInstanced.instanceColor.needsUpdate=!0)),s=!0):(a.mesh.position.y=o,a.surfaceMat&&(a.surfaceMat.emissive.setHex(16638023),a.surfaceMat.emissiveIntensity=.6+Math.sin(n*36)*.35),a.timer<=0&&(a.state="gone",a.mesh.visible=!1))}}s&&i.hexInstanced&&(i.hexInstanced.instanceMatrix.needsUpdate=!0);for(let r=0;r<i.pieWedges.length;r++){const a=i.pieWedges[r];a.state==="shaking"?(a.timer-=t,a.mesh.position.y=a.y+Math.sin(n*45+r)*.16,a.mesh.rotation.x=Math.sin(n*30+r)*.04,a.timer<=0&&(a.state="gone",a.timer=2.8,a.mesh.visible=!1)):a.state==="gone"&&(a.timer-=t)<=0&&(a.state="solid",a.mesh.visible=!0,a.mesh.position.y=a.y,a.mesh.rotation.x=0)}for(let r=0;r<i.matchTiles.length;r++){const a=i.matchTiles[r];a.state==="shaking"?(a.timer-=t,a.mesh.position.y=a.y+Math.sin(n*48+r)*.14,a.timer<=0&&(a.state="gone",a.timer=2.6,a.mesh.visible=!1)):a.state==="gone"&&(a.timer-=t,a.timer<=0&&(a.state="solid",a.mesh.visible=!0,a.mesh.position.y=a.y))}for(const r of i.gates){const a=r.phase==="open"||r.phase==="free";for(const[o,l]of r.lanes.entries()){l.flap=Math.max(0,l.flap-t);const c=r.phase==="read"||r.phase==="choose"||r.phase==="wait",u=l.flap>0&&!c||r.phase==="open"&&o===r.right?1:0;l.lift+=(u-l.lift)*Math.min(1,t*14),l.panel&&(l.panel.position.y=r.y+l.lift*4.4,l.panel.visible=l.lift<.93)}if(r.wall){const o=a||r.kind==="bridges"&&r.phase==="choose"?r.y-5:r.y;r.wall.position.y+=(o-r.wall.position.y)*Math.min(1,t*6),r.wall.visible=r.wall.position.y>r.y-4.5}}i.slimeRiseRate>0&&i.slimeMesh&&(i.slimeY+=i.slimeRiseRate*t,i.slimeMesh.position.y=i.slimeY),i.crownMesh&&i.crownPos&&(i.crownMesh.rotation.y+=t*1.9,i.crownMesh.position.y=i.crownPos.y+Math.sin(n*3)*.55);for(const r of i.bouncePads)if(r.pulseTimer>0){r.pulseTimer=Math.max(0,r.pulseTimer-t);const a=1+Math.sin(r.pulseTimer/.35*Math.PI)*.22;r.mesh.scale.set(a,1/a,a)}else r.mesh.scale.x!==1&&r.mesh.scale.set(1,1,1);for(const r of i.bumpers)if(r.pulseTimer>0){r.pulseTimer=Math.max(0,r.pulseTimer-t);const a=1+Math.sin(r.pulseTimer/.28*Math.PI)*.18;r.mesh.scale.set(a,1,a)}else r.mesh.scale.x!==1&&r.mesh.scale.set(1,1,1);for(const r of i.animatedDecor)r.obj.position.y=r.baseY+Math.sin(n*r.speed+r.phase)*1.8,r.spinY&&(r.obj.rotation.y+=r.spinY*t)}function Tv(i,e,t,n,s,r){const a={moveX:0,moveZ:-1,jumpPressed:!1,divePressed:!1,pushPressed:!1};if(i.qualified)return a.moveZ=0,a;if(r&&i.pushCooldown<=0&&(Math.floor(n*3)+e*7)%17===0&&Math.hypot(r.x-i.x,r.z-i.z)<2.15&&Math.abs(r.y-i.y)<1.2&&(a.pushPressed=!0),t.roundId==="hexa-drop"){const g=t.hexTiles.find(m=>m.state!=="gone"&&Math.abs(m.y-i.y)<1.2&&Math.hypot(m.x-i.x,m.z-i.z)<m.radius),_=s===null||e%4===0||g?.colorZone===s;if(g&&i.grounded&&_&&(g.state==="solid"||g.timer>.4))return a.moveX=Rt.clamp((g.x-i.x)*.6-i.vx*.25,-1,1),a.moveZ=Rt.clamp((g.z-i.z)*.6-i.vz*.25,-1,1),a;let p=null;for(let m=0;m<t.hexTiles.length;m++){const v=t.hexTiles[m];if(v.state==="gone"||Math.abs(v.y-i.y)>4.5||i.grounded&&v.y<i.y-1.2||v===g)continue;let x=-Math.hypot(v.x-i.x,v.z-i.z)+(v.state==="solid"?6:-4)-Math.hypot(v.x,v.z)*.3;s!==null&&v.colorZone===s&&e%4!==0&&(x+=14),(!p||x>p.score)&&(p={x:v.x,z:v.z,score:x})}if(p){const m=p.x-i.x,v=p.z-i.z,y=Math.hypot(m,v);if(y>.6){const x=m/y*Math.min(10.5,y*3.4)-i.vx,E=v/y*Math.min(10.5,y*3.4)-i.vz,A=Math.hypot(x,E)||1,R=Math.min(1,A/2.5);a.moveX=x/A*R,a.moveZ=E/A*R,y>4.6&&i.grounded&&(a.jumpPressed=!0)}else a.moveX=Math.sin(n*2+e)*.4,a.moveZ=Math.cos(n*2+e)*.4}return a}if(t.roundId==="jump-showdown"){let g=t.pieWedges.find(_=>_.state==="solid"&&s!==null&&_.colorZone===s&&e%3!==0);if(g||(g=t.pieWedges.find(_=>_.state==="solid")),g){const _=(g.rIn+g.rOut)*.52+Math.sin(e*1.9)*1.6,p=g.angleCenter+Math.cos(e*2.3)*.14,m=Math.cos(p)*_,v=-Math.sin(p)*_,y=m-i.x,x=v-i.z,E=Math.hypot(y,x);a.moveX=E>.8?y/E:0,a.moveZ=E>.8?x/E:0}for(const _ of t.sweepers)if(_.barHeight<1.8){const p=i.x-_.x,m=i.z-_.z,v=Math.cos(-_.angle),y=Math.sin(-_.angle),x=p*y+m*v;Math.abs(x)<2.6&&i.grounded&&(a.jumpPressed=!0)}return a}if(t.roundId==="perfect-match"){const g=s!==null&&e%4!==0?s:(e+Math.floor(n/6))%4;let _=null;for(const p of t.matchTiles){if(p.state==="gone"||s!==null&&p.colorZone!==g)continue;const m=Math.hypot(p.x-i.x,p.z-i.z);(!_||m<_.d)&&(_={x:p.x,z:p.z,d:m})}if(_){const p=_.x+Math.sin(e*3)*.9-i.x,m=_.z+Math.cos(e*2)*.9-i.z,v=Math.hypot(p,m);a.moveX=v>.6?p/v:0,a.moveZ=v>.6?m/v:0}for(const p of t.sweepers)if(Math.hypot(i.x-p.x,i.z-p.z)<p.radius&&i.grounded){const m=i.x-p.x,v=i.z-p.z,y=m*Math.sin(-p.angle)+v*Math.cos(-p.angle);Math.abs(y)<2.4&&(a.jumpPressed=!0)}return a}let o=Math.sin(n*.7+e*1.9)*4.5,l=t.finishZ-6;t.roundId==="crown-summit"&&t.crownPos&&(o=i.z<t.crownPos.z+24?t.crownPos.x:Math.sin(n*.8+e)*4.5,l=t.crownPos.z,Math.hypot(i.x-t.crownPos.x,i.z-t.crownPos.z)<4.5&&i.grounded&&(a.jumpPressed=!0));for(const g of t.gates){if(i.z<=g.wallZ-1||i.z>g.wallZ+22)continue;const _=g.phase==="open"?g.right:s??(e*7+(i.gateDone===g.id?1:0)+Math.round(g.z))%g.lanes.length;o=g.lanes[Math.abs(_)%g.lanes.length].x;break}let c=null;for(const g of t.seesaws)if(g.z<i.z+4&&g.z>i.z-16){const _=Math.hypot(g.x-i.x,g.z-i.z);(!c||_<c.d)&&(c={x:g.x,z:g.z,d:_})}if(c&&(o=c.x+Math.sin(e*1.7)*1.8),t.roundId==="fruit-chute"){for(const g of t.boulders)if(g.z<i.z&&g.z>i.z-12&&Math.abs(g.x-i.x)<2.6){o=i.x+(i.x>=g.x?4.2:-4.2);break}o=Rt.clamp(o,-8.5,8.5)}const u=o-i.x,d=l-i.z,h=Math.max(.1,Math.hypot(u,d));a.moveX=Rt.clamp(u*.45,-1,1),a.moveZ=d/h,!bi(t,i.x+a.moveX*2.1,i.y+.4,i.z-2.4).found&&i.grounded&&(a.jumpPressed=!0);for(const g of t.sweepers)if(Math.hypot(i.x-g.x,i.z-g.z)<g.radius+1&&i.grounded&&Math.abs(i.y-g.y)<1.2){a.jumpPressed=!0;break}return a}const In=Math.PI*2;class wv{constructor(e,t,n){this.w=e,this.course=t,this.low=n,this.r=Pr(17),this.arena=t.finishZ<-900}pick(e){return e[Math.floor(this.r()*e.length)]}level(e){const t=this.course;if(this.arena)return t.spawnPos.y;for(let n=0;n<30;n+=3)for(const s of[1,-1]){const r=bi(t,0,60,Math.min(0,Math.max(t.finishZ,e+n*s)));if(r.found)return r.floorY}return 0}islands(e,t,n,s,r,a={},o=16777215,l=[2,7]){const c=(d,h,f,g,_)=>{const p=s[0]+this.r()*(s[1]-s[0]),m=3.4+this.r()*2,v=this.arena?Math.atan2(d,f):g>0?-Math.PI/2:Math.PI/2;this.w.add(e,{x:d,y:h-m,z:f,yaw:v,scale:[p,m,p],tint:o},{...a,castShadow:!1}),this.w.add(e,{x:d+.6,y:h-m*1.8,z:f,yaw:v+Math.PI,scale:[p*.6,m,p*.6],tint:o},{...a,castShadow:!1}),r({x:d,y:h,z:f,side:g,i:_},p)};let u=0;if(this.arena){const d=Math.round(110/t);for(let h=0;h<d;h++){const f=(h+.5)/d*In,g=n[0]+this.r()*(n[1]-n[0]);c(Math.sin(f)*g,this.level(0)-l[0]-this.r()*(l[1]-l[0]),Math.cos(f)*g,1,u++)}return}for(let d=14;d>this.course.finishZ-40;d-=t)for(const h of[-1,1]){const f=d-this.r()*t*.6;c(h*(n[0]+this.r()*(n[1]-n[0])),this.level(f)-l[0]-this.r()*(l[1]-l[0]),f,h,u++)}}around(e,t,n,s,r){for(let a=0;a<n;a++){const o=a/n*In+this.r()*.8,l=t*s*(.35+this.r()*.65);r(e.x+Math.cos(o)*l,e.y,e.z+Math.sin(o)*l,a)}}crowd(e,t,n){const s=this.arena?Math.atan2(-e.x,-e.z):e.side>0?-Math.PI/2:Math.PI/2,[r,a]=[Math.sin(s),Math.cos(s)];this.w.add(Pe.race("grandStandCovered"),{...e,yaw:s,scale:[13,9,9]},{palette:n});const o=["male-a","female-a","male-b","female-b","male-c","female-c","male-d","female-d","male-e","female-e"],l=this.low?6:14;for(let c=0;c<l;c++){const u=c%3,d=(c-l/2+.5)*(13/l),h=[5.4,2.6,.6][u];this.w.add(Pe.person(o[(c*3+e.i)%o.length]),{x:e.x+r*h-a*d,y:e.y+[0,1.5,2.9][u],z:e.z+a*h+r*d,yaw:s+(this.r()-.5)*.4,scale:3+this.r()*.5},{motion:"hop",castShadow:!1})}for(const c of[-7.5,7.5])this.w.add(Pe.castle("flag-pennant"),{x:e.x+r*7-a*c,y:e.y,z:e.z+a*7+r*c,yaw:s+Math.PI/2,scale:6,tint:this.pick(t)},{motion:"sway",castShadow:!1})}cloudSea([e,t],n=-20){const s=this.course,[r,a]=this.arena?[90,-110]:[50,s.finishZ-90],o=this.low?30:64;for(let l=0;l<o;l++){const c=(this.r()*2-1)*95,u=r+(a-r)*((l+this.r())/o);this.w.add(Pe.party("stylized-cloud"),{x:c,y:Math.min(this.level(u),6)+n-this.r()*6,z:u,yaw:this.r()*In,scale:[2.4+this.r()*2.4,1.6+this.r(),2.2+this.r()*1.6],tint:l%3?e:t},{castShadow:!1})}for(let l=0;l<(this.low?8:16);l++){const c=l%2?1:-1;this.w.add(Pe.party("stylized-cloud"),{x:c*(70+this.r()*40),y:this.level(0)+16+this.r()*26,z:r+(a-r)*this.r(),yaw:this.r()*.6,scale:1.8+this.r()*1.6,tint:e},{castShadow:!1})}}async floaters(e,t,n,s,r,a,o={}){for(let l=0;l<t;l++){const c=n[0]+this.r()*(n[1]-n[0]),u=(l+.5)/t*In,d=this.arena?Math.cos(u)*c-6:10+(this.course.finishZ-30)*((l+.3)/t),h=this.arena?Math.sin(u)*c:(l%2?1:-1)*c;await this.w.addMover(e[l%e.length],{x:h,y:this.level(d)+s[0]+this.r()*(s[1]-s[0]),z:d,scale:r,yaw:this.r()*In},{bob:a.bob??2.4,bobSpeed:.4,spin:a.spin??.12,phase:l*1.7},o)}}spans(e,t,n){const s=[];if(this.arena){const r=this.level(0)+t;for(let a=0;a<8;a++){const[o,l]=[a/8*In,(a+1)/8*In];s.push([new C(Math.cos(o)*n,r,Math.sin(o)*n),new C(Math.cos(l)*n,r,Math.sin(l)*n)])}return s}for(let r=-24;r>this.course.finishZ;r-=e){if(this.course.gates.some(o=>r>o.z-6&&r<o.z+27))continue;const a=this.level(r)+t;s.push([new C(-n,a,r),new C(n,a,r)])}return s}}const Ln=Pe.blocks("block-grass-overhang-large"),Ad=Pe.blocks("block-snow-overhang-large"),tr=[16732058,16765503,3526911,7071349],Za={"door-dash":{sky:{top:"#1a7cf0",mid:"#5fbfff",horizon:"#e6f8ff",ridge:["#ffffff","#e4f4ff","#cfe9fb"],skyline:"hills",clouds:{color:"#ffffff",shade:"#b9def8",amount:1.4},sun:{u:.62,v:.5,r:52,color:"#fffbe0",glow:"#fff0a8"},seed:5},fog:{color:14020607,near:90,far:330},sun:{color:16773842,intensity:2.6,dir:[.45,.8,.45]},hemi:{sky:14479871,ground:16762084,intensity:.95},exposure:.98,env:.45,air:{colors:[16777215,16773280,16762080],count:120,size:.16,velocity:[.8,-.4,.5],wander:2,glow:!1},goo:16736174,clouds:[16777215,14282751],async dress(i){const e={motion:"sway",palette:{leaf:5228618,leafDark:3120719,wood:10117686},ground:.5};i.islands(Ln,25,[23,29],[6.5,8.5],(t,n)=>{t.i%4<2?i.crowd(t,tr,{red:16732058,white:16777215,grey:12831718}):i.around(t,n,5,.8,(s,r,a,o)=>i.w.add(Pe.nature(o%2?"tree_oak":"tree_fat"),{x:s,y:r,z:a,yaw:o,scale:5+i.r()*3},e)),i.around(t,n,6,.9,(s,r,a,o)=>i.w.add(Pe.nature(o%2?"mushroom_redGroup":"plant_bushDetailed"),{x:s,y:r,z:a,yaw:o,scale:2.6+i.r()*2},{palette:{red:16734826,white:16774368,grass:6477416},ground:.3}))}),i.islands(Ln,32,[48,74],[9,14],(t,n)=>i.around(t,n,7,.8,(s,r,a,o)=>i.w.add(Pe.nature("tree_fat"),{x:s,y:r,z:a,yaw:o,scale:7+i.r()*5},e)),{},16777215,[-4,12]),await i.floaters([Pe.party("hot-air-balloon")],9,[36,66],[6,26],1.3,{}),i.w.addBunting(i.spans(22,10,13),tr,1.3)}},"tilt-tumble":{sky:{top:"#2b3fb8",mid:"#7fa4ff",horizon:"#ffe0ec",ridge:["#c9d7ff","#a9bdf2","#8ba3e2"],skyline:"mountains",stars:120,aurora:["#6bffc0","#b48cff"],clouds:{color:"#ffffff",shade:"#c4cffa",amount:.8},seed:9},fog:{color:13950719,near:90,far:330},sun:{color:16773348,intensity:2.35,dir:[-.45,.75,.5]},hemi:{sky:13951231,ground:15922943,intensity:.95},exposure:.97,env:.45,air:{colors:[16777215,14676223],count:420,size:.15,velocity:[1.2,-2.6,.6],wander:1.4,glow:!1,box:46},goo:9403391,clouds:[16777215,13621503],async dress(i){const e={motion:"sway",palette:{leaf:15003647,leafDark:4169094,wood:7033152},ground:.36};i.islands(Ad,24,[25,33],[6.5,9],(t,n)=>{t.i%6<2?i.crowd(t,[15082607,3107839,16777215],{red:3107839,white:16777215,grey:12110310}):i.around(t,n,7,.85,(s,r,a,o)=>i.w.add(Pe.nature(o%2?"tree_pineTallA":"tree_pineRoundC"),{x:s,y:r,z:a,yaw:o,scale:5.5+i.r()*4},e)),i.around(t,n,3,.9,(s,r,a,o)=>i.w.add(Pe.tower("snow-detail-crystal-large"),{x:s,y:r,z:a,yaw:o*2,scale:3.5+i.r()*3,tint:o%2?16777215:12575999},{glow:.2,ground:.5}))}),i.islands(Ad,34,[54,80],[10,16],(t,n)=>{i.w.add(Pe.nature("cliff_large_rock"),{x:t.x,y:t.y-1,z:t.z,yaw:i.r()*In,scale:[16,20+i.r()*16,18]},{palette:{rock:10465756,grass:16777215,white:16777215}}),i.around(t,n,6,.9,(s,r,a,o)=>i.w.add(Pe.nature("tree_pineTallB"),{x:s,y:r,z:a,yaw:o,scale:8+i.r()*5},e))},{},16777215,[2,16]),await i.floaters([Pe.party("hot-air-balloon")],7,[40,64],[10,26],1.25,{}),i.w.addFairyLights(i.spans(38,12,15),[16765562,16747204,9103103],.9,14)}},"perfect-match":{sky:{top:"#140a4a",mid:"#5a2fc0",horizon:"#ff7fd0",ridge:["#7a45d0","#4f2ba0","#2e1a70"],skyline:"candy",stars:600,planets:[{u:.24,v:.5,r:60,color:"#fff2c0",shade:"#ffcf8a",ring:"#ff9ad8"}],seed:13},fog:{color:9392080,near:70,far:260},sun:{color:16770806,intensity:2,dir:[.35,.85,.4]},hemi:{sky:12890367,ground:16748496,intensity:1.15},exposure:1.03,env:.5,air:{colors:[16765562,16747204,9103103,16777215],count:170,size:.18,velocity:[.2,-.7,.2],wander:2,glow:!0},goo:14698655,clouds:[14268671,16759014],async dress(i){i.islands(Ln,9,[25,27],[6,6.6],e=>i.crowd(e,tr,{red:9063423,white:16777215,grey:13220095}),{palette:{grass:10906623,wood:7028654}},14270719,[3.4,3.6]),i.islands(Ln,14,[44,58],[7,11],(e,t)=>{i.w.add(Pe.arcade(i.pick(["arcade-machine","claw-machine","vending-machine","dance-machine","prize-wheel"])),{x:e.x,y:e.y,z:e.z,yaw:Math.atan2(-e.x,-e.z),scale:13},{glow:.45}),i.around(e,t,4,.9,(n,s,r,a)=>i.w.add(Pe.nature("tree_fat"),{x:n,y:s,z:r,yaw:a,scale:5},{palette:{leaf:tr[a%4],wood:16777215},motion:"sway"}))},{},13215999,[-6,6]),i.w.addFairyLights([...i.spans(0,15,22),...i.spans(0,19,30)],[16765562,16740277,7332095,9306010],1.2,16),await i.floaters([Pe.party("giant-star-ball"),Pe.party("giant-donut")],6,[32,42],[12,20],2.4,{spin:.4})}},"fruit-chute":{sky:{top:"#7a5cff",mid:"#ff9ad4",horizon:"#fff0d6",ridge:["#ffd0ea","#ffb0dc","#ff90cc"],skyline:"candy",clouds:{color:"#fff5fb",shade:"#ffbfe4",amount:1.3},sun:{u:.38,v:.5,r:54,color:"#fff9e6",glow:"#ffe28a"},seed:31},fog:{color:16768239,near:90,far:330},sun:{color:16773344,intensity:2.5,dir:[.4,.8,.45]},hemi:{sky:16769268,ground:12908e3,intensity:.98},exposure:.97,env:.45,air:{colors:tr,count:170,size:.18,velocity:[.4,-1.1,.3],wander:2.2,glow:!1},goo:16743104,clouds:[16777215,16765932],async dress(i){const e={palette:{grass:16754908}},t=n=>({palette:{leaf:n,wood:16777215},motion:"sway",ground:.5});i.islands(Ln,21,[22.5,28],[6,8.5],(n,s)=>{i.around(n,s,5,.8,(r,a,o,l)=>i.w.add(Pe.nature("tree_fat"),{x:r,y:a,z:o,yaw:l,scale:5+i.r()*3},t(i.pick([16732067,3526911,16765503,10906623,7071349])))),i.around(n,s,2,.8,(r,a,o,l)=>i.w.add(Pe.food(l?"donut-sprinkles":"donut"),{x:r,y:a,z:o,yaw:l*2,scale:14+i.r()*6},{ground:.13})),n.i%3===0&&i.w.add(Pe.food("soda-bottle"),{x:n.x,y:n.y-.5,z:n.z,tiltZ:(i.r()-.5)*.35,scale:30,tint:i.pick([16748484,9429247,16769674])},{ground:.14})},e,16768242),i.islands(Ln,34,[50,76],[9,14],(n,s)=>{i.w.add(n.i%2?Pe.party("giant-watermelon"):Pe.food("soda-can"),{x:n.x,y:n.y+(n.i%2?6:0),z:n.z,yaw:i.r()*In,tiltX:.2,scale:n.i%2?5:50,tint:n.i%2?16777215:11068671},{}),i.around(n,s,5,.9,(r,a,o,l)=>i.w.add(Pe.nature("tree_fat"),{x:r,y:a,z:o,yaw:l,scale:8+i.r()*4},t(i.pick([16732067,3526911,16765503]))))},e,16770806,[-6,14]),await i.floaters([Pe.party("giant-donut")],6,[34,48],[12,24],4.2,{spin:.35}),i.w.addBunting(i.spans(26,11,13),tr,1.3)}},"jump-showdown":{sky:{top:"#3a2fb0",mid:"#ff7f9f",horizon:"#ffe0a0",ridge:["#ffb08a","#f08a90","#c06aa0"],skyline:"sea",clouds:{color:"#ffe9d6",shade:"#ff9fa8",amount:.8},sun:{u:.75,v:.17,r:96,color:"#fff6cf",glow:"#ffc45a"},seed:22},fog:{color:16758938,near:80,far:330},sun:{color:16768168,intensity:2.5,dir:[-.5,.65,.45]},hemi:{sky:16767184,ground:7330022,intensity:1},exposure:1,env:.45,air:{colors:[16771496,16777215],count:110,size:.16,velocity:[1.2,.3,.3],wander:1.6,glow:!0},goo:2078424,clouds:[16770774,16762040],async dress(i){const e={palette:{leaf:3523162,wood:12158544},motion:"sway",ground:.4},t={palette:{grass:16769696}};i.islands(Ln,9,[27,31],[6.5,8],(n,s)=>{n.i%2?i.crowd(n,[16743001,1226185,16765503],{red:16743001,white:16777215,grey:15785140}):(i.around(n,s,4,.8,(r,a,o,l)=>i.w.add(Pe.nature(l%2?"tree_palmTall":"tree_palmBend"),{x:r,y:a,z:o,yaw:l*2,scale:6.5+i.r()*3},e)),i.around(n,s,3,.7,(r,a,o,l)=>i.w.add(Pe.city(l%2?"detail-parasol-a":"detail-parasol-b"),{x:r,y:a,z:o,yaw:l,scale:7.5,tint:i.pick([16777215,16762032,12447999])},{ground:.4})))},t,16771264,[7,9]),i.islands(Ln,14,[54,84],[9,15],(n,s)=>i.around(n,s,6,.85,(r,a,o,l)=>i.w.add(Pe.nature("tree_palmTall"),{x:r,y:a,z:o,yaw:l,scale:9+i.r()*5},e)),t,16771264,[10,11]),await i.floaters([Pe.party("hot-air-balloon")],5,[46,60],[8,22],1.4,{}),await i.floaters([Pe.party("giant-donut"),Pe.party("giant-star-ball")],8,[21,36],[-11.6,-11.4],2.2,{bob:.5,spin:.3}),i.w.addFairyLights(i.spans(0,13,25),[16765562,16777215,16751210],1.1,16)}},"hexa-drop":{sky:{top:"#0b0838",mid:"#3a1f8f",horizon:"#38d0ff",ridge:["#4a35b0","#2f2180","#1c1454"],skyline:"city",stars:600,planets:[{u:.7,v:.55,r:54,color:"#d9f4ff",shade:"#8fc4ff"}],seed:44},fog:{color:3814824,near:80,far:300},sun:{color:14471935,intensity:1.8,dir:[.4,.85,.3]},hemi:{sky:11056383,ground:16744400,intensity:1.2},exposure:1.06,env:.55,air:{colors:[16736168,5235711,16769162],count:150,size:.17,velocity:[.2,.9,.2],wander:2,glow:!0},goo:5912032,clouds:[9406207,16748502],async dress(i){const e={glow:.28,castShadow:!1},t=[9407743,16748502,7330047,11832575,16757898],n=["building-skyscraper-a","building-skyscraper-b","building-skyscraper-c","building-skyscraper-d","building-skyscraper-e"];for(let s=0;s<3;s++){const r=[16,22,28][s];for(let a=0;a<r;a++){const o=(a+s*.5)/r*In,l=[38,62,92][s]+i.r()*9;i.w.add(Pe.city(i.pick(n)),{x:Math.sin(o)*l,y:-62+i.r()*12,z:Math.cos(o)*l,yaw:o+Math.PI,scale:[11+i.r()*3,12+s*2.2,11+i.r()*3],tint:i.pick(t)},e)}}for(let s=0;s<10;s++){const r=(s+.5)/10*In;i.w.add(Pe.party("stylized-cloud"),{x:Math.sin(r)*27,y:14+s%3*3,z:Math.cos(r)*27,yaw:r,scale:1,tint:12103935},{castShadow:!1})}await i.floaters([Pe.tower("enemy-ufo-a"),Pe.tower("enemy-ufo-b"),Pe.tower("enemy-ufo-c")],6,[24,34],[5,13],7,{spin:1},{glow:.45}),i.w.addFairyLights([...i.spans(0,13,26),...i.spans(0,17,34)],[7332095,16740277,16769162],1.2,18)}},"slime-ascent":{sky:{top:"#0f2a5c",mid:"#1f8f8f",horizon:"#c8ff9a",ridge:["#3fae8a","#25806f","#155a58"],skyline:"mushrooms",stars:220,clouds:{color:"#9af0c8",shade:"#3fa890",amount:.6},seed:71},fog:{color:6736292,near:80,far:300},sun:{color:15925208,intensity:2.15,dir:[-.4,.8,.45]},hemi:{sky:12648422,ground:10157946,intensity:1.05},exposure:1,env:.5,air:{colors:[13172602,8060880,16774048],count:210,size:.2,velocity:[.2,.8,.2],wander:2.2,glow:!0},goo:8052271,clouds:[11071692,14090160],async dress(i){const e=s=>({palette:{red:s,white:16774368},glow:.07,ground:.3}),t=[16734858,9071615,3526911,16752686],n={palette:{grass:4180090,wood:7035535}};i.islands(Ln,21,[22.5,28],[6,8.5],(s,r)=>{i.around(s,r,4,.75,(a,o,l,c)=>i.w.add(Pe.nature("mushroom_redTall"),{x:a,y:o,z:l,yaw:c,scale:17+i.r()*14},e(t[(s.i+c)%4]))),i.around(s,r,5,.9,(a,o,l,c)=>i.w.add(Pe.nature("mushroom_redGroup"),{x:a,y:o,z:l,yaw:c,scale:6+i.r()*5},e(t[(s.i*3+c)%4]))),i.around(s,r,4,.95,(a,o,l,c)=>i.w.add(Pe.nature("plant_bushDetailed"),{x:a,y:o,z:l,yaw:c,scale:4},{palette:{grass:8054890},ground:.3}))},n,13696996),i.islands(Ln,30,[46,72],[9,14],(s,r)=>i.around(s,r,4,.7,(a,o,l,c)=>i.w.add(Pe.nature("mushroom_redTall"),{x:a,y:o,z:l,yaw:c,scale:40+i.r()*34},e(t[(s.i+c)%4]))),n,13696996,[-6,12]),i.w.addFairyLights(i.spans(24,11,13),[13172602,8060880,16774048],1,14),await i.floaters([Pe.party("stylized-cloud")],6,[28,44],[10,20],.9,{bob:1.4},{})}},"crown-summit":{sky:{top:"#3a35c0",mid:"#ff9a7a",horizon:"#ffedb0",ridge:["#ffc49a","#e89aa8","#b57ac0"],skyline:"castle",clouds:{color:"#fff4dc",shade:"#ffb48f",amount:1.1},sun:{u:.7,v:.22,r:84,color:"#fff8d8",glow:"#ffd06a"},seed:66},fog:{color:16766640,near:90,far:340},sun:{color:16770744,intensity:2.55,dir:[.5,.72,.45]},hemi:{sky:16770264,ground:13674751,intensity:.95},exposure:.98,env:.45,air:{colors:[16765503,16734858,16777215,11832575],count:150,size:.18,velocity:[.8,-.8,.4],wander:2,glow:!1},goo:10116351,clouds:[16773340,16764864],async dress(i){const e=[16765503,8015830,16734810];i.islands(Ln,23,[23,28],[6.5,8.5],(t,n)=>{const s=t.side>0?-Math.PI/2:Math.PI/2;if(t.i%6<2)return i.crowd(t,e,{red:8015830,white:16774108,grey:12631245});for(const r of[-1,0,1])i.w.add(Pe.arena(r?"wall":"wall-gate"),{x:t.x,y:t.y,z:t.z+r*5.6,yaw:s,scale:[5.7,6.5,6]},{});for(const r of[-1,1])i.w.add(Pe.arena("column"),{x:t.x,y:t.y,z:t.z+r*8,scale:[9,12,9]},{}),i.w.add(Pe.castle("flag-pennant"),{x:t.x,y:t.y+11.4,z:t.z+r*8,yaw:s,scale:7,tint:i.pick(e)},{motion:"sway"});i.w.add(Pe.arena(t.i%4?"statue":"trophy"),{x:t.x-t.side*n*.6,y:t.y,z:t.z,yaw:s,scale:5.5,tint:16770736},{ground:.5})}),i.islands(Ln,34,[50,78],[10,15],(t,n)=>{for(let s=0;s<6;s++){const r=s/6*In;for(let a=0;a<3;a++)i.w.add(Pe.arena("wall"),{x:t.x+Math.cos(r)*5,y:t.y+a*7,z:t.z+Math.sin(r)*5,yaw:-r+Math.PI/2,scale:[6,7.2,6]},{})}i.w.add(Pe.castle("flag-pennant"),{x:t.x,y:t.y+21,z:t.z,scale:13,tint:i.pick(e)},{motion:"sway"}),i.around(t,n,6,.95,(s,r,a,o)=>i.w.add(Pe.arena("tree"),{x:s,y:r,z:a,yaw:o,scale:6+i.r()*3},{motion:"sway",ground:.4}))},{},16777215,[-4,14]),await i.floaters([Pe.party("hot-air-balloon")],7,[38,62],[8,28],1.3,{}),i.w.addBunting(i.spans(26,11,13),e,1.4)}}};async function Ev(i,e,t){const n=new wv(i,e,t),s=Za[e.roundId];e.slimeMesh===void 0&&n.cloudSea(s.clouds),await s.dress(n),await i.build()}function Av(i){const e=[];if(i.finishZ<-900)return e;for(let n=-9;n>i.finishZ+6;n-=2.9){if(i.gates.some(a=>n<a.z+11&&n>a.z-6)||i.answerPads.some(a=>Math.abs(a.z-n)<7))continue;const s=Math.sin(n*.075)*6.4;if(i.bumpers.some(a=>Math.hypot(a.x-s,a.z-n)<a.radius+1.6))continue;const r=bi(i,s,60,n);r.found&&r.bridgeLane<0&&e.push(new C(s,r.floorY+1.1,n))}return e}const nr=new URLSearchParams(window.location.search),Rd=nr.get("skipTutorial")==="1",Cd=nr.get("botDrive")==="1",Ur=nr.get("tier")==="mid"?"medium":nr.get("tier"),Wn=Ur==="low",Al=Rt.clamp(Number(nr.get("bots")??(Wn?7:10)),1,19),$a={easy:{speed:11.8,hazards:.75},normal:{speed:13,hazards:1},hard:{speed:14,hazards:1.24},extreme:{speed:15,hazards:1.48}},Rv={easy:110,normal:100,hard:92,extreme:84},Fr=80,Pd=8,Rl=["door-dash","perfect-match","tilt-tumble","jump-showdown","fruit-chute","hexa-drop","slime-ascent","crown-summit"],Cl={"door-dash":1.9,"tilt-tumble":1.4,"perfect-match":1,"fruit-chute":1.4,"jump-showdown":1,"hexa-drop":1,"slime-ascent":1.3,"crown-summit":1.6},Cv=34,Pv=5,Id=15,Ld=["Mochi","Pixel","Turbo","Waffle","Comet","Berry","Disco","Mango","Fizzy","Astro","Kiwi","Zesty","Gummy","Noodle","Pogo","Taco","Pebble","Rocket","Bouncy","Sunny"],Pl=[["Which planet is called the Red Planet?","Mars","Venus","Saturn","Neptune"],["What is 8 × 7?","56","54","63","48"],["How many degrees are in a triangle?","180","90","270","360"],["Which ocean is the largest?","Pacific","Atlantic","Indian","Arctic"],["What is 144 ÷ 12?","12","11","14","16"],["Which continent is Brazil in?","South America","Africa","Europe","Asia"],["How many sides does a hexagon have?","6","5","7","8"],["Which organ pumps blood?","Heart","Lungs","Liver","Brain"]],Iv={doors:"Run through the right door","shield-gates":"Run through the right door",pads:"Jump on the right pad",bridges:"Cross the right bridge",arena:"Stand on the right colour"},Si=document.getElementById("stage"),ls=new l_(Si,"Obstacle Race","#ff4f9a");ls.setLoadProgress(10,"Blowing up the obstacles");const dt=new ov,Dd=new r_(Si),kt=Wx({container:Si,skyColor:9425151,fogColor:14020607,fogNear:90,fogFar:330,fov:57,shadows:!Wn,shadowExtent:40}),{scene:Nd,camera:mn,sunLight:cs,particles:Qt,assets:Il}=kt;mn.near=.4,mn.far=700,mn.updateProjectionMatrix(),cs.shadow.bias=-7e-4,cs.shadow.normalBias=.04,kt.setGrade(1.12,.14),Wn?kt.setQualityTier("low",.85):Ur==="medium"?kt.setQualityTier("medium",Math.min(1,window.devicePixelRatio||1)):Ur==="high"&&kt.setQualityTier("high",Math.min(1.5,window.devicePixelRatio||1));const Lv=new Nu((i,e)=>{Ur||kt.setQualityTier(i,e)}),Ya=document.createElement("div");Ya.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:12;overflow:hidden",Si.append(Ya);let Ud=new Map,Ll=null;const Dl=new Map;let Ka=null;const Vi=new Ot;Nd.add(Vi);const Dv=new Bo(1.35,20,14),Fd=i=>{const e=new Dt(Dv,new bn({color:i,transparent:!0,opacity:.32,side:1,depthWrite:!1}));return e.userData.isVfx=!0,e.visible=!1,Vi.add(e),e},Hi=new Di(yl,Md,32);Hi.frustumCulled=!1,Hi.userData.isVfx=!0,Vi.add(Hi);const Nl=Fd(14219007),kd=Fd(16765503);let Fe=null,kr=null,Br=null,ii=null,ir=[];const zt=new Map;let _n="player",Bd="You",Qa=Mi[Math.floor(Math.random()*Mi.length)].id,Ja=ni[Math.floor(Math.random()*ni.length)].id,us="normal",Dn=0,bt="door-dash",Bt="loading",Nn=Fr,ds=0,eo="",Ul=!1,to=!1,Fl=0,Ti=0,kl=0,Bl=0,wn=0,Ol=0,Or=0,sr={value:0,seconds:0},Od=0,zd=0,Gd=0,zl=null,si=0;const xn={jump:!1,dive:!1,push:!1},Pt=()=>zt.get(_n);let no=90,Wi=null;const Nv=Math.floor(Math.random()*8),Uv=Lr.find(i=>i.id===nr.get("round"))?.id??null;function Vd(i){const e=Wi?.variant??Uv,t=e?Rl.indexOf(e):Wi?.seed??Nv;return Rl[(t+i)%Rl.length]}function Xi(){return Wt.isStandalone||!Wi||Wi.endsAt===0?null:Kx(no,Wi.endsAt,Fr,Pd)}const Fv=()=>Xi()?_d(no,Fr,Pd).play:Fr;let Hd=-1;function Wd(){const i=Xi();if(!(!i||!Ul)){if(i.left<=0){Bt="over";return}if(i.slot===Dn&&Ti===0&&Bt!=="loading"&&Bt!=="over"&&Vd(Dn)===bt){Nn=i.left,ds=3.4,eo="",Bt="count",Xd();return}Xl(i.slot)}}const Ht=new cv(Si,{costume:Qa,hat:Ja,onLook:(i,e)=>{Qa=i,Ja=e,Pt()?.rig.setPalette(i),Pt()?.rig.setHat(e,Dl,!0)},onPause:i=>Gl.set("menu",i),onAudio:(i,e)=>{dt.setMuted(i),dt.setVolume(e)},onAct:i=>{dt.start(),i==="cheer"?ih():xn[i]=!0},onTick:()=>{dt.start(),dt.playUiTick()}}),Gl=new q_(i=>{if(to=i,!Me)return;const e=performance.now();i?Me.pausedAt=e:Me.pausedAt&&(Me.endsAt+=e-Me.pausedAt,Me.openAt+=e-Me.pausedAt,Me.pausedAt=0)});j_(Si,Dd);const Wt=X_({gameId:"obstacle-race",gameVersion:"3.0.1",handlers:{onInit:i=>{i.difficulty in $a&&(us=i.difficulty),i.playerId&&(_n=i.playerId),i.playerName&&(Bd=i.playerName),dt.setMuted(!!i.muted),typeof i.volume=="number"&&dt.setVolume(i.volume),no=i.roundLengthSec,(i.variant||i.seed!==void 0)&&(Wi??(Wi={endsAt:0,seed:i.seed??0,variant:Lr.find(e=>e.id===i.variant)?.id??null}))},onRoundStart:i=>{i.difficulty in $a&&(us=i.difficulty),i.roundLengthSec&&(no=i.roundLengthSec);const e=i.round===Hd&&Wi!==null;Hd=i.round,Wi={endsAt:i.roundEndsAt,seed:i.seed??0,variant:Lr.find(t=>t.id===i.variant)?.id??null},!e&&(sr={value:0,seconds:0},Wd())},onPause:()=>Gl.set("teacher",!0),onResume:()=>Gl.set("teacher",!1),onInlineQuestion:i=>{vn&&!Me&&Bt==="play"&&(!vn.gate||vn.gate.phase==="read")?Jd(i.token,i.prompt,i.choices,i.timeLimitSec||15,null):Wt.returnInlineQuestion(i)},onQuestionResult:i=>{if(!Me)return;const e=Me.choices.indexOf(i.correctAnswer??"");Zl(i.correct?"correct":"wrong",i.correct&&e<0?Me.picked:e)},onPenaltyStart:()=>{const i=Pt();i&&performance.now()-(zl?.atMs??0)>600&&eh(i.p,"wrong")},onPenaltyEnd:()=>{const i=Pt();i&&(i.p.slowTimer=0)},onAudioSettings:(i,e)=>{dt.setMuted(i),dt.setVolume(e)}}});Wt.onPeers(i=>{if(!Fe||!Ll)return;const e=new Set;for(const[t,n]of i.entries()){if(!n||n.id===_n)continue;e.add(n.id);const s=n.state??{},r=(c,u)=>typeof s[c]=="number"?s[c]:u,a=Fe.spawnPos,o={x:r("x",a.x),y:r("y",a.y),z:r("z",a.z),yaw:r("w",Math.PI),anim:typeof s.a=="string"?s.a:"idle"};let l=zt.get(n.id);if(!l){const c=ni.find(u=>u.id===s.h)?.id??ni[t%ni.length].id;l=Vl(n.id,n.name||"Classmate",{remote:!0},typeof s.c=="string"?s.c:Mi[t%Mi.length].id,c,o),qd()}l.at=o,l.stars=r("s",l.stars)}for(const[t,n]of zt)n.remote&&!e.has(t)&&Hl(t);qd()}),Wt.onEvent((i,e,t)=>{const n=Pt();if(!(!n||!t||i===_n)){if(e==="push"&&t.victimId===_n&&n.p.pushGraceTimer<=0&&n.p.bubbleTimer<=0){Gd++;const[s,r]=[Number(t.dx??0),Number(t.dz??1)],a=Math.max(.01,Math.hypot(s,r)),o=on;n.p.vx=s/a*o.pushImpulse,n.p.vz=r/a*o.pushImpulse,n.p.vy=Math.max(n.p.vy,o.pushUpImpulse),n.p.stumbleTimer=o.pushStumbleSec,n.p.pushGraceTimer=o.pushGraceSec,n.p.grounded=!1,nh(zt.get(i)?.name??"Someone")}else if(e==="emote"){const s=zt.get(i);s&&Qt.emit("confetti",s.p.x,s.p.y+2,s.p.z,[16732058,3526911,16765503],12,6,.5)}}});function Xd(){Wt.isStandalone||Wt.client.presence.join(`obstacle-race:${Dn}:${bt}`,8)}function Vl(i,e,t,n,s,r){const a=hv(Ll,n,!Wn&&(!t.bot||Ur==="high"),Wn&&!!t.bot);a.root.rotation.y=Math.PI,a.setHat(s,Dl,!t.bot),Vi.add(a.root);const o=Ht.layer.plate(e,!!t.remote);i!==_n&&Ya.append(o);const l={id:i,name:e,bot:!!t.bot,remote:!!t.remote,skill:t.skill??1,stars:0,party:0,guess:0,rig:a,p:Ed(r.x,r.y,r.z),plate:o};return a.root.position.set(r.x,r.y,r.z),zt.set(i,l),l}function Hl(i){const e=zt.get(i);e&&(e.rig.root.removeFromParent(),e.plate.remove(),zt.delete(i))}function qd(){const i=[...zt.values()],e=i.filter(n=>n.bot),t=Math.max(0,Al-i.filter(n=>n.remote).length);for(let n=e.length;n>t;n--)Hl(e[n-1].id)}function Wl(i){const e=Fe;return Pn(bt)?{...ja(e)}:{x:-8+i%6*3.2,y:e.spawnPos.y,z:e.spawnPos.z-1-Math.floor(i/6)*2.6}}function zr(i,e){i.stars=Math.max(0,i.stars+e)}async function Xl(i){const e=++Fl;Dn=i,Bt="loading",bt=Vd(Dn),th();for(const u of[...zt.keys()])Hl(u);Fe&&(Fe.group.removeFromParent(),_v(Fe)),kr?.group.removeFromParent(),kr?.dispose(),Br?.points.removeFromParent(),Br?.dispose();const t=Za[bt];ev(kt,t.sky,t.env),Nd.fog=new ca(t.fog.color,t.fog.near,t.fog.far),cs.color.setHex(t.sun.color),cs.intensity=t.sun.intensity,kt.hemiLight.color.setHex(t.hemi.sky),kt.hemiLight.groundColor.setHex(t.hemi.ground),kt.hemiLight.intensity=t.hemi.intensity,kt.renderer.toneMappingExposure=t.exposure,Fe=gv(bt,Ud,$a[us].hazards,t.goo),Vi.add(Fe.group),Br=new av(t.air,Wn),Vi.add(Br.points);const n=new sv(kt,Wn);if(kr=n,await Ev(n,Fe,Wn),e!==Fl)return n.dispose();Vi.add(n.group);const s=Al+1;let r=7;for(const u of _n)r=r*31+u.charCodeAt(0)>>>0;const a=Wt.isStandalone?2:r%Math.min(6,s),o=Pn(bt)?Fe.spawnPos:{...Wl(a),z:Fe.spawnPos.z};Vl(_n,Bd,{},Qa,Ja,o);for(let u=0;u<Al;u++){const d=u+6;Vl(`bot${u}`,Ld[(u+Dn*5)%Ld.length],{bot:!0,skill:.55+(u*37+Dn*13)%60/100},Mi[(u*5+Dn)%Mi.length].id,ni[(u*3+Dn)%ni.length].id,Wl(d))}if(kv(),Xd(),wn=Bl=0,si=0,Ti=kl=0,Gr=4,Ht.setRound(bt),await kt.warmUp(),e!==Fl)return;Nn=Xi()?.left??Fr,Vr();const l=Lr.find(u=>u.id===bt),c=Rd||Nn<Fv()-6;ds=c?0:3.4,eo="",Bt=c?"play":"count",Ht.layer.stamp(l.name,l.how,l.color,c?1200:1700)}function kv(){ii?.removeFromParent(),ii?.dispose(),ii=null,ir=Av(Fe).map(i=>({x:i.x,y:i.y,z:i.z,back:0})),Pn(bt)&&(ir=Array.from({length:9},(i,e)=>({...jd(),back:e*.4}))),Ka&&(ii=new Di(Ka.geo,Ka.mat,ir.length),ii.frustumCulled=!1,ii.userData.gltfModel="star",Vi.add(ii))}function jd(){const i=ja(Fe),e=Math.random()*Math.PI*2;return{x:i.x+Math.cos(e)*1.1,y:i.y+1.1,z:i.z+Math.sin(e)*1.1}}function Bv(){for(const i of Fe.gates)i.phase="idle",i.right=-1,Xa(Fe,i.id,"",null);for(const i of Fe.platforms)i.broken&&(i.broken=!1,i.mesh&&(i.mesh.visible=!0));for(const i of ir)i.back=0}function Zd(i){const e=Fe,t=i.id===_n?{...e.spawnPos,x:Rt.clamp(i.p.x,-6,6)}:Wl(Math.floor(Math.random()*6));i.p=Ed(t.x,t.y,t.z),i.p.boostTimer=1.2,i.id===_n&&(e.slimeRiseRate>0&&(e.slimeY=-6),Bv(),Vr(),Qt.emit("confetti",t.x,t.y+2,t.z-1,[16732058,3526911,16765503],20,7,.7))}const $d=()=>[...zt.values()].sort((i,e)=>e.stars-i.stars);function Yd(){Bt="over";const i=Pt();sr={value:sr.value+i.stars/Cl[bt],seconds:sr.seconds+Ti},Me&&!Me.done&&Wt.returnInlineQuestion({channel:"playedu-game-sdk",protocolVersion:2,type:"inlineQuestion",token:Me.token,prompt:Me.prompt,choices:Me.choices,timeLimitSec:Me.total}),th();const e=$d(),t=e.indexOf(i)+1;Ht.layer.stamp(t===1?"You win!":`${gd(t)} place`,"",t<=3?"#ffe14d":"#fff",0,Ht.layer.podium(e.slice(0,3).map(s=>({name:s.name,score:`${s.stars} stars`,me:s===i})))),dt.playQualified();for(let s=0;s<4;s++)Qt.emit("confetti",i.p.x+(s-1.5)*2,i.p.y+3,i.p.z,[16732058,16765503,3526911,7071349],14,9,.9);if(Xi()?.last)return;const n=Dn+1;window.setTimeout(()=>{Bt==="over"&&Xl(n)},5200)}let Me=null,vn=null,Gr=4,Kd=Math.floor(Math.random()*Pl.length);function Qd(i){if(Me||vn)return;if(vn={gate:i,at:performance.now()},i&&(i.phase="read"),!Wt.isStandalone){Wt.requestInlineQuestion({maxChoices:4,context:`${bt}:${i?.id??"arena"}`});return}const[e,...t]=Pl[Kd++%Pl.length],n=t.map(s=>({a:s,k:Math.random()})).sort((s,r)=>s.k-r.k).map(s=>s.a);Jd(`demo${Kd}`,e,n,15,n.indexOf(t[0]))}function Jd(i,e,t,n,s){const r=vn?.gate??null;vn=null;const a=performance.now(),o=Rt.clamp((e.length+t.join("").length)*.045,1.8,4.5),l=r?o+Rt.clamp(n,9,16):Rt.clamp(o+6,9,12);Me={token:i,prompt:e,choices:t,startedAt:a,openAt:a+o*1e3,endsAt:a+l*1e3,pausedAt:0,total:l,gate:r,picked:-1,done:!1,demoRight:s};for(const c of zt.values())c.bot&&(c.guess=s!==null&&Math.random()<c.skill?s:Math.floor(Math.random()*t.length));ls.hideTutorial(),dt.setDucked(!0),dt.playQuestionChime(),Ht.showQuestion(e,t,"Read it"),Xa(Fe,r?.id??"global",e,t.map(c=>({label:c})))}function Ov(i){if(Ht.setTag(Iv[i.gate?.kind??"arena"]),!(!i.gate||i.gate.phase!=="read")){i.gate.phase="choose",dt.playUiConfirm();for(const e of i.gate.lanes.slice(0,i.choices.length))Qt.emit("spark",e.x,i.gate.y+2,i.gate.z+.8,[16777215,16765503],5,5,.5)}}function ql(i){const e=Me;if(!e||e.done||i>=e.choices.length)return;e.done=!0,e.picked=i,e.gate&&(e.gate.phase="wait"),Ht.hideQuestion();const t=Math.round(performance.now()-e.startedAt);if(Wt.isStandalone)return Zl(i===e.demoRight?"correct":"wrong",e.demoRight??-1);Wt.submitInlineAnswer(e.token,i,t),window.setTimeout(()=>{Me===e&&(e.gate&&(e.gate.phase="free"),Me=null,dt.setDucked(!1))},4e3)}function jl(i){i.done=!0,Ht.hideQuestion(),Wt.submitTimeout(i.token,Math.round(performance.now()-i.startedAt)),Zl("timeout",i.demoRight??-1)}function eh(i,e){i.slowTimer=on.wrongPenaltyDurationByDiff[us],i.boostTimer=i.shieldTimer=0,i.stumbleTimer=Math.max(i.stumbleTimer,e==="wrong"?.5:.25),dt.playWrong(),kt.shake(.6),Qt.emit("impact",i.x,i.y+1.2,i.z,[16736109,16758062],14,6.5,.55)}function Zl(i,e){const t=Me,n=Pt();if(Me=null,!t||!n||!Fe)return;const s=n.p,r=t.gate;if(zl={outcome:i,atMs:performance.now()},dt.setDucked(!1),Gr=3.6,e>=0&&Xa(Fe,r?.id??"global",t.prompt,t.choices.map(o=>({label:o})),e),r){r.right=e,r.phase=e>=0?"open":"free";const o=r.lanes[Math.max(0,e)];if(e>=0)for(let l=0;l<3;l++)Qt.emit("confetti",o.x,r.y+2+l,r.z+.5,[6160271,16765503,16777215],10,7,.6);if(r.kind==="bridges"&&e>=0)for(const l of Fe.platforms)l.bridgeRowId===r.id&&l.isBridgeLane!==e&&(l.broken=!0,l.mesh&&(l.mesh.visible=!1))}else{const o=e>=0?e:t.picked;for(const l of[...Fe.hexTiles,...Fe.matchTiles,...Fe.pieWedges])l.colorZone===o||l.state!=="solid"||Math.abs(l.y-s.y)>5||(l.state="shaking",l.timer=.5);window.setTimeout(()=>!Me&&Fe&&Xa(Fe,"global","",null),2600)}if(i==="correct"){wn++,Ol=Math.max(Ol,wn);const o=Pv+Math.min(wn-1,4)*2;zr(n,o),s.boostTimer=3.2+Math.min(wn,4)*.4,s.slowTimer=s.stumbleTimer=0,(!r||r.kind==="shield-gates"||wn>=3)&&(s.shieldTimer=5),r?.kind==="pads"?(s.vy=23.5,s.vz=-18.5,s.grounded=!1):r?s.vz=-18:s.grounded&&(s.vy=9),dt.playCorrect(),r?.kind==="doors"&&dt.playDoorBreak(),Qt.emit("confetti",s.x,s.y+1.6,s.z,[6160271,3526911,16765503,16732058],26,9,.75),Ht.layer.toast(wn>1?`${wn} in a row! +${o}`:`Yes! +${o}`,"#21c17a");return}wn=0,i==="wrong"&&r&&r.kind!=="bridges"&&(s.vz=9,s.vy=5,s.grounded=!1),eh(s,i);const a=t.choices[e];Ht.layer.toast(a?`It was ${a.length>26?"ABCD"[e]:a}`:i==="timeout"?"Out of time!":"Not that one","#ff5f6d",2300)}function th(){vn=null,Me=null,Wt.cancelInlineQuestion(),Ht.hideQuestion(),dt.setDucked(!1)}function zv(i,e){const t=performance.now(),n=e.p;if(Me&&!Me.done){const s=Me;if(t>=s.openAt&&Ov(s),t>=s.endsAt)if(s.gate)jl(s);else{const r=Hr>=0?Hr:Gv(n);r<s.choices.length&&r>=0?ql(r):jl(s)}return}if(!Me){if(vn){t-vn.at>1500&&(vn.gate&&(vn.gate.phase="free"),vn=null,Gr=4);return}if(Pn(bt)){(Gr-=i)<=0&&Nn>12&&Qd(null);return}for(const s of Fe.gates)if(!(s.phase!=="idle"||n.z>s.wallZ+Cv||n.z<s.wallZ||Math.abs(n.y-s.y)>7)){Nn>5?Qd(s):s.phase="free";break}}}function Gv(i){let e=-1,t=14;const n=Fe.pieWedges.map(s=>({x:Math.cos(s.angleCenter)*9,z:-Math.sin(s.angleCenter)*9,colorZone:s.colorZone}));for(const s of[...Fe.hexTiles,...Fe.matchTiles,...n]){const r=Math.hypot(s.x-i.x,s.z-i.z);r<t&&([e,t]=[s.colorZone,r])}return e}function nh(i){dt.playPush(!0),kt.shake(.5),Qt.emit("impact",Pt().p.x,Pt().p.y+1,Pt().p.z,[16732058,16765503],10,6,.45),Ht.layer.toast(`${i} pushed you!`,"#ff9a2e",1e3)}function ih(){if(Or>0||Bt!=="play")return;Or=1;const i=Pt().p;i.grounded&&(i.vy=7.2,i.grounded=!1),Qt.emit("confetti",i.x,i.y+2,i.z,[16732058,3526911,16765503],14,6,.55),Wt.isStandalone||Wt.client.presence.event("emote",{emoteId:"cheer"})}window.addEventListener("keydown",i=>{dt.start(),!i.repeat&&(i.code==="Space"?(xn.jump=!0,i.preventDefault()):i.code==="ShiftLeft"||i.code==="ShiftRight"||i.code==="KeyF"?xn.dive=!0:i.code==="KeyE"||i.code==="KeyG"?xn.push=!0:i.code==="KeyC"&&ih())});let rr=null;Si.addEventListener("pointerdown",i=>{dt.start(),i.target.closest("button,input")||(rr=i.clientX)}),window.addEventListener("pointermove",i=>{rr!==null&&(si=Rt.clamp(si-(i.clientX-rr)*.0055,-1.5,1.5),rr=i.clientX)}),window.addEventListener("pointerup",()=>rr=null);function Vv(){const i=Dd.state,e=(i.right?1:0)-(i.left?1:0),t=(i.down?1:0)-(i.up?1:0),n={moveX:e*Math.cos(si)+t*Math.sin(si),moveZ:-e*Math.sin(si)+t*Math.cos(si),jumpPressed:xn.jump,divePressed:xn.dive,pushPressed:xn.push};return xn.jump=xn.dive=xn.push=!1,n}const $l=new C,Yl=new C;let io=null;function sh(){if(io)return io;const i=Pt().p,e=Pn(bt),t=mn.aspect<1?1.3:1,n=Me&&!Me.done,s=(e?bt==="perfect-match"?17:15.5:n?13.5:10.4)*t,r=bt==="hexa-drop"&&i.y<20,a=(r?6.6:e?11:n?7.4:5.7)*t,o=e?-2.2:n?-7:-5.5,l=i.bubbleTimer>0?i.y*.4+Fe.spawnPos.y*.6:i.y;return[new C(i.x*(e?.85:1)+Math.sin(si)*s,l+a,i.z+Math.cos(si)*s),new C(i.x*(e?.85:1),l+(n?e&&!r?4.6:3:1.8),i.z+o)]}function Vr(){if(!Pt())return;const[i,e]=sh();$l.copy(i),Yl.copy(e)}function rh(i){const e=Math.hypot(i.vx,i.vz);return i.qualified?"dance":i.bubbleTimer>0?"fall":i.stumbleTimer>0?"stumble":i.pushTimer>0?"push":i.diveTimer>0?"dive":i.grounded?e>8.5?"sprint":e>1?"run":"idle":i.vy>1.2?"jump":"fall"}const ah=new Ue,oh=new Xt,Hv=new Xt,Wv=new C(0,1,0),ri=new C,Xv=new C(1,1,1),qv=new Ue().makeScale(0,0,0);let Hr=-1,lh=0,ch=0,hs=0,uh=0;function jv(i){if(!Fe||to||Bt==="loading")return;if(Bt==="count"){ds-=i,Nn=Xi()?.left??Nn;const o=ds>1.7?"":ds>1.1?"3":ds>.55?"2":ds>0?"1":"Go!";o!==eo&&(eo=o,o&&(Ht.layer.countdown(o),dt.playCountdown(o==="Go!")),o==="Go!"&&(Bt="play",xn.jump=xn.dive=xn.push=!1,window.setTimeout(()=>Ht.layer.countdown(null),550)));return}if(Qt.update(i),Bt!=="play")return;if(Ti+=i,Or=Math.max(0,Or-i),Nn=Xi()?.left??Nn-i,Nn<=0)return Yd();const e=Pt(),t=Me&&!Me.done?.3:1;kl+=i*t,Sv(Fe,[...zt.values()].map(o=>({phys:o.p})),i*t,kl),t<1&&Zv(i*(1-t));const n=$a[us].speed,s=[];let r=0;for(const o of zt.values()){const l=o.p;if(r++,o.remote){$v(o,i),s.push({id:o.id,phys:l,pushPressed:!1});continue}if(o.party>0){o.party-=i,o.party<=0&&Zd(o);continue}const c=Me&&!Me.done&&(Me.gate||Me.endsAt-performance.now()<4200)?o.guess:null,u=o.bot&&Math.hypot(e.p.x-l.x,e.p.z-l.z)<2.2?e.p:null,h=o.bot||Cd?Tv(l,o.bot?r:1,Fe,Ti,o.bot?c:(Me?.gate?.right??-1)>=0?Me.gate.right:(dh(l)?.right??-1)>=0?dh(l).right:Me&&!Me.done?Me.demoRight??0:null,u):Vv();s.push({id:o.id,phys:l,pushPressed:h.pushPressed});const f=vv(l,h,Fe,o.bot?n*(.8+o.skill*.14):n,i,Ti,!o.bot);if(o.bot){Math.random()<Cl[bt]*o.skill*i&&zr(o,1),f.qualifiedNow&&(o.party=1.5);continue}if(Hr=f.standingLaneOrZone,f.choice&&ql(f.choice.lane),f.jumped&&dt.playJump(),f.dived&&(dt.playDive(),Qt.emit("dust",l.x,l.y+.3,l.z,[10479871,16777215],7,4.5,.35)),(f.bounced||f.through&&l.vy>20)&&(dt.playBounce(),kt.shake(.3),Qt.emit("spark",l.x,l.y+.4,l.z,[16732058,16765503],10,6,.4)),f.shieldSmashed&&Qt.emit("spark",l.x,l.y+1.2,l.z,[16765503,16777215],5,8,.45),f.bonked&&(dt.playBonk(),kt.shake(.6),Qt.emit("impact",l.x,l.y+.9,l.z,[16765503,16732058],10,6,.45)),(f.respawned||f.fell)&&(dt.playWrong(),Qt.emit("impact",l.x,l.y+1,l.z,[Za[bt].goo,16777215],14,7,.6),Ht.layer.toast("Splash! Back you go","#8a4bff",1e3),f.respawned&&Vr()),f.droppedHexId&&dt.playHexCrack(),f.qualifiedNow){Bl++,o.party=1.7,zr(o,Id),dt.playQualified();for(let g=0;g<3;g++)Qt.emit("confetti",l.x+(g-1)*2,l.y+2.4,l.z,[6160271,3526911,16765503,16732058],18,9,.85);Ht.layer.stamp(bt==="crown-summit"?"Crown!":"Finish!",`+${Id} stars. Go again!`,"#ffe14d",1500)}}for(const o of bv(s))if(o.pusherId===_n){Od++;const l=zt.get(o.victimId);zr(e,1),dt.playPush(!0),kt.shake(.3),Qt.emit("spark",l.p.x,l.p.y+1,l.p.z,[16732058,16765503],12,6.5,.4),Ht.layer.toast(`Pushed ${l.name}!`,"#21c17a",900),l.remote&&!Wt.isStandalone&&(zd++,Wt.client.presence.event("push",{victimId:l.id,dx:Number((l.p.x-e.p.x).toFixed(2)),dz:Number((l.p.z-e.p.z).toFixed(2))}))}else o.victimId===_n&&nh(zt.get(o.pusherId)?.name??"Someone");if(e.party<=0&&zv(i,e),Yv(i,e),(uh+=i)>.05){uh=0;const o=e.p;o.boostTimer>0&&Math.hypot(o.vx,o.vz)>6&&Qt.emit("boost",o.x,o.y+.6,o.z+.4,wn>=3?[16765503,16742958]:[16747232,9103103],2,1.6,.5)}const a=performance.now();if(!Wt.isStandalone&&a-lh>60){lh=a;const o=e.p;Wt.client.presence.update({x:Number(o.x.toFixed(1)),y:Number(o.y.toFixed(1)),z:Number(o.z.toFixed(1)),w:Number(o.yaw.toFixed(1)),a:rh(o),s:e.stars,c:Qa,h:Ja})}a-ch>1e4&&(ch=a,Wt.client.reportPerformance({value:Math.round(hh()),difficulty:us}))}const dh=i=>Fe.gates.find(e=>i.z>e.wallZ-1&&i.z<e.wallZ+24);function Zv(i){for(const e of Fe.gates)for(const[t,n]of e.lanes.entries()){const s=n.flap>0&&e.phase==="free"||e.phase==="open"&&t===e.right?1:0;n.lift+=(s-n.lift)*Math.min(1,i*14)}}function $v(i,e){if(!i.at)return;const t=i.p,n=Math.min(1,e*9);if(t.pushGraceTimer=Math.max(0,t.pushGraceTimer-e),t.x+=(i.at.x-t.x)*n,t.y+=(i.at.y-t.y)*n,t.z+=(i.at.z-t.z)*n,t.yaw+=Math.atan2(Math.sin(i.at.yaw-t.yaw),Math.cos(i.at.yaw-t.yaw))*n,t.qualified=i.at.anim==="dance",bt!=="hexa-drop"||Ti<3)return;const s=bi(Fe,t.x,t.y+.3,t.z),r=s.hexIdx>=0&&Math.abs(s.floorY-t.y)<.4?Fe.hexTiles[s.hexIdx]:null;r?.state==="solid"&&(r.state="shaking",r.timer=Tl)}function Yv(i,e){const t=Pn(bt);for(const n of ir){if(n.back>0){n.back-=i,t&&n.back<=0&&Object.assign(n,jd(),{back:0});continue}Math.hypot(n.x-e.p.x,n.z-e.p.z)>1.8||Math.abs(n.y-e.p.y-.9)>2||(n.back=t?2.4:1/0,zr(e,1),dt.playStarPickup(),Qt.emit("spark",n.x,n.y,n.z,[16765503,16773280],5,5,.4))}}function hh(){const i=Pt();if(!i)return 0;const e=sr.value+i.stars/Cl[bt];return Rt.clamp(Rv[us]*e/Math.max(15,sr.seconds+Ti),0,220)}function Kv(i){const e=Math.min(.05,i/1e3),t=Pt();if(Fe&&kr&&t){hs++;const n=to?0:e;let s=0;for(const u of zt.values()){s++;const d=u.p;if(u.rig.root.position.set(d.x,d.y,d.z),u.rig.root.visible=u===t||Math.abs(d.z-t.p.z)<95,u.rig.root.rotation.y=u.party>0||Bt==="over"?0:d.yaw,Wn&&u.bot&&(hs+s)%2)continue;const h=bi(Fe,d.x,d.y+.3,d.z),f=Bt==="over"||u.party>0||u===t&&Or>0?"dance":Bt==="count"?s%3?"idle":"dance":u.remote&&u.at?u.at.anim:rh(d);u.rig.updateAnim(Wn&&u.bot?n*2:n,f,Math.hypot(d.vx,d.vz),d.grounded||u.remote,h.found?h.floorY:null)}Hi.count=0;for(const{rig:u}of zt.values()){const d=u.shadowDisc;if(!u.root.visible||!d.visible||Hi.count>=32)continue;const h=u.root.position;Hi.setMatrixAt(Hi.count++,ah.compose(ri.set(h.x,h.y+d.position.y,h.z),Hv,d.scale))}Hi.instanceMatrix.needsUpdate=!0,kr.update(e),ii&&(oh.setFromAxisAngle(Wv,hs*.045),ir.forEach((u,d)=>ii.setMatrixAt(d,u.back>0?qv:ah.compose(ri.set(u.x,u.y+Math.sin(hs*.06+d)*.14,u.z),oh,Xv))),ii.instanceMatrix.needsUpdate=!0);const r=t.p;Nl.visible=r.bubbleTimer>0,kd.visible=r.shieldTimer>0&&!Nl.visible&&(r.shieldTimer>1||hs%8<4);for(const u of[Nl,kd])u.position.set(r.x,r.y+.85,r.z),u.scale.setScalar(1+Math.sin(hs*.14)*.05);const[a,o]=sh();$l.lerp(a,1-Math.exp(-e*7)),Yl.lerp(o,1-Math.exp(-e*10)),rr===null&&(si*=Math.exp(-e*1.4)),mn.position.copy($l),mn.lookAt(Yl),Xx(mn,kt);const l=r.boostTimer>0&&Bt==="play"?64:57;if(Math.abs(mn.fov-l)>.1&&(mn.fov+=(l-mn.fov)*Math.min(1,e*6),mn.updateProjectionMatrix()),!Pn(bt))for(const u of Fe.worldSigns)u.mesh.parent&&u.mesh.layers.set(!io&&(u.mesh.getWorldPosition(ri).z>r.z+1.5||ri.z<r.z-80)?1:0);Br?.follow(mn.position,kt.renderer.domElement.height);const c=Za[bt].sun.dir;cs.target.position.set(r.x,r.y,r.z-8),cs.position.set(r.x+c[0]*60,r.y+c[1]*60,r.z-8+c[2]*60),cs.target.updateMatrixWorld(),(!Wn||hs%3===0)&&Qv(t)}kt.renderFrame()}function Qv(i){const e=Si.clientWidth,t=Si.clientHeight;mn.updateMatrixWorld();let n=0;for(const c of zt.values()){if(c===i)continue;ri.set(c.p.x,c.p.y+2.5,c.p.z).project(mn);const u=c.rig.root.position.distanceTo(mn.position),d=Math.abs(ri.x)<.95&&Math.abs(ri.y)<.9&&ri.z<1&&u<(c.remote?80:30)&&Bt==="play"&&(c.remote||n<5);c.plate.style.display=d?"block":"none",d&&(n++,c.plate.style.left=`${((ri.x*.5+.5)*e).toFixed(0)}px`,c.plate.style.top=`${((.5-ri.y*.5)*t).toFixed(0)}px`,c.plate.style.transform="translate(-50%,-100%)")}const s=$d(),r=s.slice(0,4);r.includes(i)||(r[3]=i);const a=!Pn(bt),o=a?Fe.finishZ:-1,l=Me?.pausedAt||performance.now();Ht.update({stars:i.stars,rank:s.indexOf(i)+1,left:Nn,streak:wn,dive:i.p.diveCooldown<=0,push:i.p.pushCooldown<=0,board:r.map(c=>({id:c.id,name:c.name,stars:c.stars})),meId:_n,progress:a?{me:i.p.z/o,others:s.filter(c=>c!==i).slice(0,5).map(c=>c.p.z/o),gates:Fe.gates.map(c=>({at:c.z/o,done:c.phase==="open"||c.phase==="free"}))}:null,question:Me&&!Me.done?{left:(Me.endsAt-l)/1e3,total:Me.total}:null,lit:Me&&l>=Me.openAt&&Hr<Me.choices.length?Hr:-1})}window.__playedu={bootComplete:()=>Ul&&Bt!=="loading",sceneStats:()=>kt.getSceneStats(),get lastEffect(){return zl},state:()=>{const i=Pt()?.p;return{roundId:bt,phase:Bt,gameState:Bt==="play"?"PLAYING":Bt.toUpperCase(),left:Nn,elapsed:Ti,playerX:i?.x??0,playerY:i?.y??0,playerZ:i?.z??0,speed:i?Math.hypot(i.vx,i.vz):0,spawn:Fe?.spawnPos??null,solid:Fe?Pn(bt)?ja(Fe):Fe.spawnPos:null,stars:Pt()?.stars??0,laps:Bl,streak:wn,bestStreak:Ol,penaltyActive:!!(i&&i.slowTimer>0),boostActive:!!(i&&i.boostTimer>0),shieldActive:!!(i&&i.shieldTimer>0),questionActive:!!(Me&&!Me.done),gatePhase:Me?.gate?.phase??null,gates:Fe?.gates.map(e=>`${e.id}:${e.phase}`)??[],livePeerCount:[...zt.values()].filter(e=>e.remote).length,totalRunners:zt.size,shovesLanded:Od,livePushesLanded:zd,livePushesTaken:Gd,paused:to,performance:Math.round(hh()),peers:[...zt.values()].filter(e=>e.remote).map(e=>({id:e.id,name:e.name,x:e.p.x,y:e.p.y,z:e.p.z,stars:e.stars})),myPlayerId:_n}},question:()=>Me&&!Me.done?{prompt:Me.prompt,choices:Me.choices}:null,answerForTest:i=>ql(i),expireQuestionForTest:()=>{Me&&!Me.done&&jl(Me)},triggerQuestionNow:()=>{if(Pn(bt))return void(Gr=0);const i=Pt().p;if(Me||vn)return;Fe.gates.some(t=>t.phase==="idle"&&t.wallZ<i.z)||Zd(Pt());const e=Fe.gates.find(t=>t.phase==="idle"&&t.wallZ<Pt().p.z);e&&Pt().p.z>e.wallZ+16&&fh(Rt.clamp(i.x,-8,8),e.y+.5,e.wallZ+(bt==="tilt-tumble"&&e.id!=="tt_doors_1"?9:14))},facePlayerForTest:i=>{Pt().p.yaw=i},triggerPushForTest:()=>{xn.push=!0,Pt().p.pushCooldown=0},teleportPlayerForTest:(i,e,t)=>fh(i,e,t),setForTest:i=>{const e=Pt();i.stars!==void 0&&(e.stars=i.stars),i.streak!==void 0&&(wn=i.streak),i.shield&&(e.p.shieldTimer=i.shield),i.bubble&&(e.p.bubbleTimer=i.bubble)},endRoundForTest:()=>Yd(),openMenu:()=>Ht.openMenu(),viewForTest:(i,e,t,n,s,r)=>{io=[new C(i,e,t),new C(n,s,r)],Vr(),Ht.layer.root.style.display=Ya.style.display="none"}};function fh(i,e,t){const n=Pt().p;Object.assign(n,{x:i,y:e,z:t,vx:0,vy:0,vz:0,stumbleTimer:0,bubbleTimer:0}),Vr()}async function Jv(){ls.setLoadProgress(25,"Blowing up the obstacles");const[i,e,t,...n]=await Promise.all([mv(Il),Il.loadGLB(Pe.party("party-mascot")),nv(kt,Pe.party("collectible-star"),{glow:.03}),...ni.map(s=>Il.loadGLB(Pe.party(s.id)).catch(()=>null))]);Ud=i,Ll=e.scene,Ka=t,ni.forEach((s,r)=>{const a=n[r];a&&Dl.set(s.id,Rr(a.scene,Pe.party(s.id))??a.scene)}),ls.setLoadProgress(70,"Filling the slime"),await Xl(Xi()?.slot??0),ls.setLoadProgress(100,"Ready"),Ul=!0,(Xi()?.slot??Dn)!==Dn&&Wd(),!Rd&&!Cd&&(ls.showTutorial("WASD or arrows to run · Space to jump · Shift to dive · E to push","Drag on the left to run · Buttons on the right to jump, dive and push"),window.setTimeout(()=>ls.hideTutorial(),6e3)),new a_(1/60,jv,(s,r)=>Kv(r),Lv).start()}Jv()})();
