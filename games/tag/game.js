var nv=Object.defineProperty;var iv=(as,_i,Js)=>_i in as?nv(as,_i,{enumerable:!0,configurable:!0,writable:!0,value:Js}):as[_i]=Js;var Me=(as,_i,Js)=>iv(as,typeof _i!="symbol"?_i+"":_i,Js);(function(){"use strict";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kc="attached",gu="detached",Lt="srgb",on="srgb-linear",Nr="linear",vt="srgb",$c="300 es";class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yc=1234567;const er=Math.PI/180,os=180/Math.PI;function Ln(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[s&255]+sn[s>>8&255]+sn[s>>16&255]+sn[s>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function oo(s,e){return(s%e+e)%e}function bu(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function _u(s,e,t){return s!==e?(t-s)/(e-s):0}function tr(s,e,t){return(1-t)*s+t*e}function xu(s,e,t,n){return tr(s,e,1-Math.exp(-t*n))}function vu(s,e=1){return e-Math.abs(oo(s,e*2)-e)}function yu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Mu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Su(s,e){return s+Math.floor(Math.random()*(e-s+1))}function wu(s,e){return s+Math.random()*(e-s)}function Tu(s){return s*(.5-Math.random())}function Eu(s){s!==void 0&&(Yc=s);let e=Yc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Au(s){return s*er}function Ru(s){return s*os}function Cu(s){return(s&s-1)===0&&s!==0}function Pu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Iu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lu(s,e,t,n,i){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),d=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(i){case"XYX":s.set(o*h,c*d,c*u,o*l);break;case"YZY":s.set(c*u,o*h,c*d,o*l);break;case"ZXZ":s.set(c*d,c*u,o*h,o*l);break;case"XZX":s.set(o*h,c*m,c*f,o*l);break;case"YXY":s.set(c*f,o*h,c*m,o*l);break;case"ZYZ":s.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ki={DEG2RAD:er,RAD2DEG:os,generateUUID:Ln,clamp:Ye,euclideanModulo:oo,mapLinear:bu,inverseLerp:_u,lerp:tr,damp:xu,pingpong:vu,smoothstep:yu,smootherstep:Mu,randInt:Su,randFloat:wu,randFloatSpread:Tu,seededRandom:Eu,degToRad:Au,radToDeg:Ru,isPowerOfTwo:Cu,ceilPowerOfTwo:Pu,floorPowerOfTwo:Iu,setQuaternionFromProperEuler:Lu,normalize:yt,denormalize:Dn};class Ne{constructor(e=0,t=0){Ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class je{constructor(e,t,n,i,r,a,o,c,l){je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l)}set(e,t,n,i,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],b=i[0],g=i[3],p=i[6],v=i[1],S=i[4],_=i[7],R=i[2],A=i[5],E=i[8];return r[0]=a*b+o*v+c*R,r[3]=a*g+o*S+c*A,r[6]=a*p+o*_+c*E,r[1]=l*b+h*v+d*R,r[4]=l*g+h*S+d*A,r[7]=l*p+h*_+d*E,r[2]=u*b+f*v+m*R,r[5]=u*g+f*S+m*A,r[8]=u*p+f*_+m*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,m=t*d+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/m;return e[0]=d*b,e[1]=(i*l-h*n)*b,e[2]=(o*n-i*a)*b,e[3]=u*b,e[4]=(h*t-i*c)*b,e[5]=(i*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-i*l,i*c,-i*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(co.makeScale(e,t)),this}rotate(e){return this.premultiply(co.makeRotation(-e)),this}translate(e,t){return this.premultiply(co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const co=new je;function Zc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Du(){const s=nr("canvas");return s.style.display="block",s}const Qc={};function cs(s){s in Qc||(Qc[s]=!0,console.warn(s))}function Fu(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ku(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nu(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Jc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),el=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Uu(){const s={enabled:!0,workingColorSpace:on,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(i.r=ii(i.r),i.g=ii(i.g),i.b=ii(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Nr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[on]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:Jc,fromXYZ:el,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Jc,fromXYZ:el,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),s}const et=Uu();function ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let hs;class Ou{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hs===void 0&&(hs=nr("canvas")),hs.width=e.width,hs.height=e.height;const n=hs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=nr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ii(t[n]/255)*255):t[n]=ii(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Bu=0;class tl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(lo(i[a].image)):r.push(lo(i[a]))}else r=lo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function lo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ou.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zu=0;class Ht extends Fi{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=1001,i=1001,r=1006,a=1008,o=1023,c=1009,l=Ht.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Ln(),this.name="",this.source=new tl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null,Ht.DEFAULT_MAPPING=300,Ht.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,i=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],b=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-b)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+b)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,_=(f+1)/2,R=(p+1)/2,A=(h+u)/4,E=(d+b)/4,L=(m+g)/4;return S>_&&S>R?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=A/n,r=E/n):_>R?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=A/i,r=L/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=L/r),this.set(n,i,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(d-b)*(d-b)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-b)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gu extends Fi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ht(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new tl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sn extends Gu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class nl extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vu extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=r[a+0],f=r[a+1],m=r[a+2],b=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=b;return}if(d!==b||c!==u||l!==f||h!==m){let g=1-o;const p=c*u+l*f+h*m+d*b,v=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const R=Math.sqrt(S),A=Math.atan2(R,p*v);g=Math.sin(g*A)/R,o=Math.sin(o*A)/R}const _=o*v;if(c=c*g+u*_,l=l*g+f*_,h=h*g+m*_,d=d*g+b*_,g===1-o){const R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+c*f-l*u,e[t+1]=c*m+h*u+l*d-o*f,e[t+2]=l*m+h*f+o*u-c*d,e[t+3]=h*m-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(r/2),u=c(n/2),f=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>d){const f=2*Math.sqrt(1+n-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(il.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(il.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*i-o*n),h=2*(o*t-r*i),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=i+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ho.copy(this).projectOnVector(e),this.sub(ho)}reflect(e){return this.sub(ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ho=new C,il=new Wt;class si{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}const i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),Or.subVectors(this.max,ir),ds.subVectors(e.a,ir),us.subVectors(e.b,ir),fs.subVectors(e.c,ir),xi.subVectors(us,ds),vi.subVectors(fs,us),Ni.subVectors(ds,fs);let t=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-Ni.z,Ni.y,xi.z,0,-xi.x,vi.z,0,-vi.x,Ni.z,0,-Ni.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-Ni.y,Ni.x,0];return!uo(t,ds,us,fs,Or)||(t=[1,0,0,0,1,0,0,0,1],!uo(t,ds,us,fs,Or))?!1:(Br.crossVectors(xi,vi),t=[Br.x,Br.y,Br.z],uo(t,ds,us,fs,Or))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ri=[new C,new C,new C,new C,new C,new C,new C,new C],Fn=new C,Ur=new si,ds=new C,us=new C,fs=new C,xi=new C,vi=new C,Ni=new C,ir=new C,Or=new C,Br=new C,Ui=new C;function uo(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ui.fromArray(s,r);const o=i.x*Math.abs(Ui.x)+i.y*Math.abs(Ui.y)+i.z*Math.abs(Ui.z),c=e.dot(Ui),l=t.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Hu=new si,sr=new C,fo=new C;class kn{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Hu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);const t=sr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(sr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(fo)),this.expandByPoint(sr.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new C,po=new C,zr=new C,yi=new C,mo=new C,Gr=new C,go=new C;class Vr{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){po.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),yi.copy(this.origin).sub(po);const r=e.distanceTo(t)*.5,a=-this.direction.dot(zr),o=yi.dot(this.direction),c=-yi.dot(zr),l=yi.lengthSq(),h=Math.abs(1-a*a);let d,u,f,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){const b=1/h;d*=b,u*=b,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(po).addScaledVector(zr,u),f}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=e.radius*e.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,i=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,i=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,i,r){mo.subVectors(t,e),Gr.subVectors(n,e),go.crossVectors(mo,Gr);let a=this.direction.dot(go),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;yi.subVectors(this.origin,e);const c=o*this.direction.dot(Gr.crossVectors(yi,Gr));if(c<0)return null;const l=o*this.direction.dot(mo.cross(yi));if(l<0||c+l>a)return null;const h=-o*yi.dot(go);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Le{constructor(e,t,n,i,r,a,o,c,l,h,d,u,f,m,b,g){Le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,c,l,h,d,u,f,m,b,g)}set(e,t,n,i,r,a,o,c,l,h,d,u,f,m,b,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=m,p[11]=b,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Le().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),a=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,m=o*h,b=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,m=l*h,b=l*d;t[0]=u+b*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=b+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,m=l*h,b=l*d;t[0]=u-b*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,f=a*d,m=o*h,b=o*d;t[0]=c*h,t[4]=m*l-f,t[8]=u*l+b,t[1]=c*d,t[5]=b*l+u,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=b-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+m,t[10]=u-b*d}else if(e.order==="XZY"){const u=a*c,f=a*l,m=o*c,b=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+b,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=b*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wu,e,ju)}lookAt(e,t,n){const i=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Mi.crossVectors(n,_n),Mi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Mi.crossVectors(n,_n)),Mi.normalize(),Hr.crossVectors(_n,Mi),i[0]=Mi.x,i[4]=Hr.x,i[8]=_n.x,i[1]=Mi.y,i[5]=Hr.y,i[9]=_n.y,i[2]=Mi.z,i[6]=Hr.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],b=n[6],g=n[10],p=n[14],v=n[3],S=n[7],_=n[11],R=n[15],A=i[0],E=i[4],L=i[8],w=i[12],y=i[1],P=i[5],q=i[9],O=i[13],j=i[2],K=i[6],W=i[10],z=i[14],N=i[3],Q=i[7],te=i[11],se=i[15];return r[0]=a*A+o*y+c*j+l*N,r[4]=a*E+o*P+c*K+l*Q,r[8]=a*L+o*q+c*W+l*te,r[12]=a*w+o*O+c*z+l*se,r[1]=h*A+d*y+u*j+f*N,r[5]=h*E+d*P+u*K+f*Q,r[9]=h*L+d*q+u*W+f*te,r[13]=h*w+d*O+u*z+f*se,r[2]=m*A+b*y+g*j+p*N,r[6]=m*E+b*P+g*K+p*Q,r[10]=m*L+b*q+g*W+p*te,r[14]=m*w+b*O+g*z+p*se,r[3]=v*A+S*y+_*j+R*N,r[7]=v*E+S*P+_*K+R*Q,r[11]=v*L+S*q+_*W+R*te,r[15]=v*w+S*O+_*z+R*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],b=e[7],g=e[11],p=e[15];return m*(+r*c*d-i*l*d-r*o*u+n*l*u+i*o*f-n*c*f)+b*(+t*c*f-t*l*u+r*a*u-i*a*f+i*l*h-r*c*h)+g*(+t*l*d-t*o*f-r*a*d+n*a*f+r*o*h-n*l*h)+p*(-i*o*h-t*c*d+t*o*u+i*a*d-n*a*u+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],b=e[13],g=e[14],p=e[15],v=d*g*l-b*u*l+b*c*f-o*g*f-d*c*p+o*u*p,S=m*u*l-h*g*l-m*c*f+a*g*f+h*c*p-a*u*p,_=h*b*l-m*d*l+m*o*f-a*b*f-h*o*p+a*d*p,R=m*d*c-h*b*c-m*o*u+a*b*u+h*o*g-a*d*g,A=t*v+n*S+i*_+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return e[0]=v*E,e[1]=(b*u*r-d*g*r-b*i*f+n*g*f+d*i*p-n*u*p)*E,e[2]=(o*g*r-b*c*r+b*i*l-n*g*l-o*i*p+n*c*p)*E,e[3]=(d*c*r-o*u*r-d*i*l+n*u*l+o*i*f-n*c*f)*E,e[4]=S*E,e[5]=(h*g*r-m*u*r+m*i*f-t*g*f-h*i*p+t*u*p)*E,e[6]=(m*c*r-a*g*r-m*i*l+t*g*l+a*i*p-t*c*p)*E,e[7]=(a*u*r-h*c*r+h*i*l-t*u*l-a*i*f+t*c*f)*E,e[8]=_*E,e[9]=(m*d*r-h*b*r-m*n*f+t*b*f+h*n*p-t*d*p)*E,e[10]=(a*b*r-m*o*r+m*n*l-t*b*l-a*n*p+t*o*p)*E,e[11]=(h*o*r-a*d*r-h*n*l+t*d*l+a*n*f-t*o*f)*E,e[12]=R*E,e[13]=(h*b*i-m*d*i+m*n*u-t*b*u-h*n*g+t*d*g)*E,e[14]=(m*o*i-a*b*i-m*n*c+t*b*c+a*n*g-t*o*g)*E,e[15]=(a*d*i-h*o*i+h*n*c-t*d*c-a*n*u+t*o*u)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,m=r*d,b=a*h,g=a*d,p=o*d,v=c*l,S=c*h,_=c*d,R=n.x,A=n.y,E=n.z;return i[0]=(1-(b+p))*R,i[1]=(f+_)*R,i[2]=(m-S)*R,i[3]=0,i[4]=(f-_)*A,i[5]=(1-(u+p))*A,i[6]=(g+v)*A,i[7]=0,i[8]=(m+S)*E,i[9]=(g-v)*E,i[10]=(1-(u+b))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=ps.set(i[0],i[1],i[2]).length();const a=ps.set(i[4],i[5],i[6]).length(),o=ps.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Nn.copy(this);const l=1/r,h=1/a,d=1/o;return Nn.elements[0]*=l,Nn.elements[1]*=l,Nn.elements[2]*=l,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=d,Nn.elements[9]*=d,Nn.elements[10]*=d,t.setFromRotationMatrix(Nn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a,o=2e3){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i);let f,m;if(o===2e3)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===2001)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=2e3){const c=this.elements,l=1/(t-e),h=1/(n-i),d=1/(a-r),u=(t+e)*l,f=(n+i)*h;let m,b;if(o===2e3)m=(a+r)*d,b=-2*d;else if(o===2001)m=r*d,b=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=b,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ps=new C,Nn=new Le,Wu=new C(0,0,0),ju=new C(1,1,1),Mi=new C,Hr=new C,_n=new C,sl=new Le,rl=new Wt;class qn{constructor(e=0,t=0,n=0,i=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rl.setFromEuler(this),this.setFromQuaternion(rl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class al{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qu=0;const ol=new C,ms=new Wt,oi=new Le,Wr=new C,rr=new C,Xu=new C,Ku=new Wt,cl=new C(1,0,0),ll=new C(0,1,0),hl=new C(0,0,1),dl={type:"added"},$u={type:"removed"},gs={type:"childadded",child:null},bo={type:"childremoved",child:null};class Ct extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new C,t=new qn,n=new Wt,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new je}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(cl,e)}rotateY(e){return this.rotateOnAxis(ll,e)}rotateZ(e){return this.rotateOnAxis(hl,e)}translateOnAxis(e,t){return ol.copy(e).applyQuaternion(this.quaternion),this.position.add(ol.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cl,e)}translateY(e){return this.translateOnAxis(ll,e)}translateZ(e){return this.translateOnAxis(hl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wr.copy(e):Wr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(rr,Wr,this.up):oi.lookAt(Wr,rr,this.up),this.quaternion.setFromRotationMatrix(oi),i&&(oi.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(oi),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dl),gs.child=e,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($u),bo.child=e,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dl),gs.child=e,this.dispatchEvent(gs),gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,e,Xu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,Ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Ct.DEFAULT_UP=new C(0,1,0),Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new C,ci=new C,_o=new C,li=new C,bs=new C,_s=new C,ul=new C,xo=new C,vo=new C,yo=new C,Mo=new pt,So=new pt,wo=new pt;class On{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Un.subVectors(e,t),i.cross(Un);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Un.subVectors(i,t),ci.subVectors(n,t),_o.subVectors(e,t);const a=Un.dot(Un),o=Un.dot(ci),c=Un.dot(_o),l=ci.dot(ci),h=ci.dot(_o),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,i,r,a,o,c){return this.getBarycoord(e,t,n,i,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,li.x),c.addScaledVector(a,li.y),c.addScaledVector(o,li.z),c)}static getInterpolatedAttribute(e,t,n,i,r,a){return Mo.setScalar(0),So.setScalar(0),wo.setScalar(0),Mo.fromBufferAttribute(e,t),So.fromBufferAttribute(e,n),wo.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Mo,r.x),a.addScaledVector(So,r.y),a.addScaledVector(wo,r.z),a}static isFrontFacing(e,t,n,i){return Un.subVectors(n,t),ci.subVectors(e,t),Un.cross(ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Un.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return On.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return On.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return On.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return On.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return On.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let a,o;bs.subVectors(i,n),_s.subVectors(r,n),xo.subVectors(e,n);const c=bs.dot(xo),l=_s.dot(xo);if(c<=0&&l<=0)return t.copy(n);vo.subVectors(e,i);const h=bs.dot(vo),d=_s.dot(vo);if(h>=0&&d<=h)return t.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(n).addScaledVector(bs,a);yo.subVectors(e,r);const f=bs.dot(yo),m=_s.dot(yo);if(m>=0&&f<=m)return t.copy(r);const b=f*l-c*m;if(b<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(_s,o);const g=h*m-f*d;if(g<=0&&d-h>=0&&f-m>=0)return ul.subVectors(r,i),o=(d-h)/(d-h+(f-m)),t.copy(i).addScaledVector(ul,o);const p=1/(g+b+u);return a=b*p,o=u*p,t.copy(n).addScaledVector(bs,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},jr={h:0,s:0,l:0};function To(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Te{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=oo(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=To(a,r,e+1/3),this.g=To(a,r,e),this.b=To(a,r,e-1/3)}return et.toWorkingColorSpace(this,i),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=fl[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return et.fromWorkingColorSpace(rn.copy(this),e),Math.round(Ye(rn.r*255,0,255))*65536+Math.round(Ye(rn.g*255,0,255))*256+Math.round(Ye(rn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(rn.copy(this),t);const n=rn.r,i=rn.g,r=rn.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=Lt){et.fromWorkingColorSpace(rn.copy(this),e);const t=rn.r,n=rn.g,i=rn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Si),this.setHSL(Si.h+e,Si.s+t,Si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Si),e.getHSL(jr);const n=tr(Si.h,jr.h,t),i=tr(Si.s,jr.s,t),r=tr(Si.l,jr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new Te;Te.NAMES=fl;let Yu=0;class Xn extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bn extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new C,qr=new Ne;class tt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qr.fromBufferAttribute(this,t),qr.applyMatrix3(e),this.setXY(t,qr.x,qr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class pl extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ml extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class tn extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Zu=0;const wn=new Le,Eo=new Ct,xs=new C,xn=new si,ar=new si,Jt=new C;class Ot extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zc(e)?ml:pl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Eo.lookAt(e),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(xn.min,ar.min),xn.expandByPoint(Jt),Jt.addVectors(xn.max,ar.max),xn.expandByPoint(Jt)):(xn.expandByPoint(ar.min),xn.expandByPoint(ar.max))}xn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)Jt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Jt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Jt.fromBufferAttribute(o,l),c&&(xs.fromBufferAttribute(e,l),Jt.add(xs)),i=Math.max(i,n.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new C,c[L]=new C;const l=new C,h=new C,d=new C,u=new Ne,f=new Ne,m=new Ne,b=new C,g=new C;function p(L,w,y){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,L),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,y),h.sub(l),d.sub(l),f.sub(u),m.sub(u);const P=1/(f.x*m.y-m.x*f.y);isFinite(P)&&(b.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(P),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(P),o[L].add(b),o[w].add(b),o[y].add(b),c[L].add(g),c[w].add(g),c[y].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let L=0,w=v.length;L<w;++L){const y=v[L],P=y.start,q=y.count;for(let O=P,j=P+q;O<j;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const S=new C,_=new C,R=new C,A=new C;function E(L){R.fromBufferAttribute(i,L),A.copy(R);const w=o[L];S.copy(w),S.sub(R.multiplyScalar(R.dot(w))).normalize(),_.crossVectors(A,w);const P=_.dot(c[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,P)}for(let L=0,w=v.length;L<w;++L){const y=v[L],P=y.start,q=y.count;for(let O=P,j=P+q;O<j;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,d=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){const m=e.getX(u+0),b=e.getX(u+1),g=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,m=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let p=0;p<h;p++)u[m++]=l[f++]}return new tt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gl=new Le,Oi=new Vr,Xr=new kn,bl=new C,Kr=new C,$r=new C,Yr=new C,Ao=new C,Zr=new C,_l=new C,Qr=new C;class Pt extends Ct{constructor(e=new Ot,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const o=this.morphTargetInfluences;if(r&&o){Zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(Ao.fromBufferAttribute(d,e),a?Zr.addScaledVector(Ao,h):Zr.addScaledVector(Ao.sub(t),h))}t.add(Zr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(r),Oi.copy(e.ray).recast(e.near),!(Xr.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(Xr,bl)===null||Oi.origin.distanceToSquared(bl)>(e.far-e.near)**2))&&(gl.copy(r).invert(),Oi.copy(e.ray).applyMatrix4(gl),!(n.boundingBox!==null&&Oi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,R=S;_<R;_+=3){const A=o.getX(_),E=o.getX(_+1),L=o.getX(_+2);i=Jr(this,p,e,n,l,h,d,A,E,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){const v=o.getX(g),S=o.getX(g+1),_=o.getX(g+2);i=Jr(this,a,e,n,l,h,d,v,S,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,b=u.length;m<b;m++){const g=u[m],p=a[g.materialIndex],v=Math.max(g.start,f.start),S=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=v,R=S;_<R;_+=3){const A=_,E=_+1,L=_+2;i=Jr(this,p,e,n,l,h,d,A,E,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=m,p=b;g<p;g+=3){const v=g,S=g+1,_=g+2;i=Jr(this,a,e,n,l,h,d,v,S,_),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function Qu(s,e,t,n,i,r,a,o){let c;if(e.side===1?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,e.side===0,o),c===null)return null;Qr.copy(o),Qr.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Qr);return l<t.near||l>t.far?null:{distance:l,point:Qr.clone(),object:s}}function Jr(s,e,t,n,i,r,a,o,c,l){s.getVertexPosition(o,Kr),s.getVertexPosition(c,$r),s.getVertexPosition(l,Yr);const h=Qu(s,e,t,n,Kr,$r,Yr,_l);if(h){const d=new C;On.getBarycoord(_l,Kr,$r,Yr,d),i&&(h.uv=On.getInterpolatedAttribute(i,o,c,l,d,new Ne)),r&&(h.uv1=On.getInterpolatedAttribute(r,o,c,l,d,new Ne)),a&&(h.normal=On.getInterpolatedAttribute(a,o,c,l,d,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new C,materialIndex:0};On.getNormal(Kr,$r,Yr,u.normal),h.face=u,h.barycoord=d}return h}class or extends Ot{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,i,a,2),m("x","z","y",1,-1,e,n,-t,i,a,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new tn(l,3)),this.setAttribute("normal",new tn(h,3)),this.setAttribute("uv",new tn(d,2));function m(b,g,p,v,S,_,R,A,E,L,w){const y=_/E,P=R/L,q=_/2,O=R/2,j=A/2,K=E+1,W=L+1;let z=0,N=0;const Q=new C;for(let te=0;te<W;te++){const se=te*P-O;for(let Pe=0;Pe<K;Pe++){const ut=Pe*y-q;Q[b]=ut*v,Q[g]=se*S,Q[p]=j,l.push(Q.x,Q.y,Q.z),Q[b]=0,Q[g]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(Pe/E),d.push(1-te/L),z+=1}}for(let te=0;te<L;te++)for(let se=0;se<E;se++){const Pe=u+se+K*te,ut=u+se+K*(te+1),V=u+(se+1)+K*(te+1),J=u+(se+1)+K*te;c.push(Pe,ut,J),c.push(ut,V,J),N+=6}o.addGroup(f,N,w),f+=N,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new or(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vs(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function cn(s){const e={};for(let t=0;t<s.length;t++){const n=vs(s[t]);for(const i in n)e[i]=n[i]}return e}function Ju(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function xl(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const cr={clone:vs,merge:cn};var ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=Ju(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class vl extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=2e3}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const wi=new C,yl=new Ne,Ml=new Ne;class ln extends vl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return os*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,yl,Ml),t.subVectors(Ml,yl)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(er*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,t-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ys=-90,Ms=1;class nf extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new ln(ys,Ms,e,t);i.layers=this.layers,this.add(i);const r=new ln(ys,Ms,e,t);r.layers=this.layers,this.add(r);const a=new ln(ys,Ms,e,t);a.layers=this.layers,this.add(a);const o=new ln(ys,Ms,e,t);o.layers=this.layers,this.add(o);const c=new ln(ys,Ms,e,t);c.layers=this.layers,this.add(c);const l=new ln(ys,Ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,a),e.setRenderTarget(n,2,i),e.render(t,o),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Sl extends Ht{constructor(e,t,n,i,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:301,super(e,t,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sf extends Sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Sl(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new or(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const a=new Pt(i,r),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new nf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}}class ea{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Te(e),this.near=t,this.far=n}clone(){return new ea(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class rf extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class af{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const hn=new C;class Ro{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),i=yt(i,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ro(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const wl=new C,Tl=new pt,El=new pt,of=new C,Al=new Le,ta=new C,Co=new kn,Rl=new Le,Po=new Vr;class Cl extends Pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kc,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ta),this.boundingBox.expandByPoint(ta)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new kn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ta),this.boundingSphere.expandByPoint(ta)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Co.copy(this.boundingSphere),Co.applyMatrix4(i),e.ray.intersectsSphere(Co)!==!1&&(Rl.copy(i).invert(),Po.copy(e.ray).applyMatrix4(Rl),!(this.boundingBox!==null&&Po.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Po)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Tl.fromBufferAttribute(i.attributes.skinIndex,e),El.fromBufferAttribute(i.attributes.skinWeight,e),wl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const a=El.getComponent(r);if(a!==0){const o=Tl.getComponent(r);Al.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(of.copy(wl).applyMatrix4(Al),a)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Pl extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Il extends Ht{constructor(e=null,t=1,n=1,i,r,a,o,c,l=1003,h=1003,d,u){super(null,a,o,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ll=new Le,cf=new Le;class na{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:cf;Ll.multiplyMatrices(o,t[r]),Ll.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new na(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Il(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Pl),this.bones.push(a),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const a=t[i];e.bones.push(a.uuid);const o=n[i];e.boneInverses.push(o.toArray())}return e}}class Io extends tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ss=new Le,Dl=new Le,ia=[],Fl=new si,lf=new Le,lr=new Pt,hr=new kn;class dr extends Pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Io(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,lf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),Fl.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Fl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),hr.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(hr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),e.ray.intersectsSphere(hr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ss),Dl.multiplyMatrices(n,Ss),lr.matrixWorld=Dl,lr.raycast(e,ia);for(let a=0,o=ia.length;a<o;a++){const c=ia[a];c.instanceId=r,c.object=this,t.push(c)}ia.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Io(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Il(new Float32Array(i*this.count),i,this.count,1028,1015));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Lo=new C,hf=new C,df=new je;class Bi{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Lo.subVectors(n,t).cross(hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Lo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||df.getNormalMatrix(e),i=this.coplanarPoint(Lo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const zi=new kn,sa=new C;class Do{constructor(e=new Bi,t=new Bi,n=new Bi,i=new Bi,r=new Bi,a=new Bi){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){const n=this.planes,i=e.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],m=i[9],b=i[10],g=i[11],p=i[12],v=i[13],S=i[14],_=i[15];if(n[0].setComponents(c-r,u-l,g-f,_-p).normalize(),n[1].setComponents(c+r,u+l,g+f,_+p).normalize(),n[2].setComponents(c+a,u+h,g+m,_+v).normalize(),n[3].setComponents(c-a,u-h,g-m,_-v).normalize(),n[4].setComponents(c-o,u-d,g-b,_-S).normalize(),t===2e3)n[5].setComponents(c+o,u+d,g+b,_+S).normalize();else if(t===2001)n[5].setComponents(o,d,b,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(sa.x=i.normal.x>0?e.max.x:e.min.x,sa.y=i.normal.y>0?e.max.y:e.min.y,sa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kl extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ra=new C,aa=new C,Nl=new Le,ur=new Vr,oa=new kn,Fo=new C,Ul=new C;class ko extends Ct{constructor(e=new Ot,t=new kl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)ra.fromBufferAttribute(t,i-1),aa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=ra.distanceTo(aa);e.setAttribute("lineDistance",new tn(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),oa.radius+=r,e.ray.intersectsSphere(oa)===!1)return;Nl.copy(i).invert(),ur.copy(e.ray).applyMatrix4(Nl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){const p=h.getX(b),v=h.getX(b+1),S=ca(this,e,ur,c,p,v);S&&t.push(S)}if(this.isLineLoop){const b=h.getX(m-1),g=h.getX(f),p=ca(this,e,ur,c,b,g);p&&t.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let b=f,g=m-1;b<g;b+=l){const p=ca(this,e,ur,c,b,b+1);p&&t.push(p)}if(this.isLineLoop){const b=ca(this,e,ur,c,m-1,f);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ca(s,e,t,n,i,r){const a=s.geometry.attributes.position;if(ra.fromBufferAttribute(a,i),aa.fromBufferAttribute(a,r),t.distanceSqToSegment(ra,aa,Fo,Ul)>n)return;Fo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Fo);if(!(c<e.near||c>e.far))return{distance:c,point:Ul.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Ol=new C,Bl=new C;class uf extends ko{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Ol.fromBufferAttribute(t,i),Bl.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ol.distanceTo(Bl);e.setAttribute("lineDistance",new tn(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ff extends ko{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class zl extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Gl=new Le,No=new Vr,la=new kn,ha=new C;class da extends Ct{constructor(e=new Ot,t=new zl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(i),la.radius+=r,e.ray.intersectsSphere(la)===!1)return;Gl.copy(i).invert(),No.copy(e.ray).applyMatrix4(Gl);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=u,b=f;m<b;m++){const g=l.getX(m);ha.fromBufferAttribute(d,g),Vl(ha,g,c,i,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,b=f;m<b;m++)ha.fromBufferAttribute(d,m),Vl(ha,m,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Vl(s,e,t,n,i,r,a){const o=No.distanceSqToPoint(s);if(o<t){const c=new C;No.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class vn extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}class fr extends Ht{constructor(e,t,n,i,r,a,o,c,l){super(e,t,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Uo extends Ht{constructor(e,t,n,i,r,a,o,c,l,h=1026){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===1026&&(n=1014),n===void 0&&h===1027&&(n=1020),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:1003,this.minFilter=c!==void 0?c:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Oo extends Ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new C,h=new Ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){const f=n+d/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new tn(a,3)),this.setAttribute("normal",new tn(o,3)),this.setAttribute("uv",new tn(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ti extends Ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=e/o,u=t/c,f=[],m=[],b=[],g=[];for(let p=0;p<h;p++){const v=p*u-a;for(let S=0;S<l;S++){const _=S*d-r;m.push(_,-v,0),b.push(0,0,1),g.push(S/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const S=v+l*p,_=v+l*(p+1),R=v+1+l*(p+1),A=v+1+l*p;f.push(S,_,A),f.push(_,R,A)}this.setIndex(f),this.setAttribute("position",new tn(m,3)),this.setAttribute("normal",new tn(b,3)),this.setAttribute("uv",new tn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bo extends Ot{constructor(e=.5,t=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],c=[],l=[],h=[];let d=e;const u=(t-e)/i,f=new C,m=new Ne;for(let b=0;b<=i;b++){for(let g=0;g<=n;g++){const p=r+g/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let b=0;b<i;b++){const g=b*(n+1);for(let p=0;p<n;p++){const v=p+g,S=v,_=v+n+1,R=v+n+2,A=v+1;o.push(S,_,A),o.push(_,R,A)}}this.setIndex(o),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(l,3)),this.setAttribute("uv",new tn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bo(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class pf extends Bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zn extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kn extends zn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class mf extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gf extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ua(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function bf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _f(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Hl(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let c=0;c!==e;++c)i[a++]=s[o+c]}return i}function Wl(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}class pr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class xf extends pr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,a=e+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,c=2*n-t;break;case 2402:a=1,c=n+i[1]-i[0];break;default:a=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),b=m*m,g=b*m,p=-u*g+2*u*b-u*m,v=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*m+1,S=(-1-f)*g+(1.5+f)*b+.5*m,_=f*g-f*b;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+v*a[l+R]+S*a[c+R]+_*a[d+R];return r}}class jl extends pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(i-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}}class vf extends pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class $n{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(i!==void 0&&bf(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,r=e.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(i)c=!0;else{const d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){const b=t[d+m];if(b!==t[u+m]||b!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];const d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}$n.prototype.TimeBufferType=Float32Array,$n.prototype.ValueBufferType=Float32Array,$n.prototype.DefaultInterpolation=2301;class ws extends $n{constructor(e,t,n){super(e,t,n)}}ws.prototype.ValueTypeName="bool",ws.prototype.ValueBufferType=Array,ws.prototype.DefaultInterpolation=2300,ws.prototype.InterpolantFactoryMethodLinear=void 0,ws.prototype.InterpolantFactoryMethodSmooth=void 0;class ql extends $n{}ql.prototype.ValueTypeName="color";class Ts extends $n{}Ts.prototype.ValueTypeName="number";class yf extends pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(i-t);let l=e*o;for(let h=l+o;l!==h;l+=4)Wt.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Es extends $n{InterpolantFactoryMethodLinear(e){return new yf(this.times,this.values,this.getValueSize(),e)}}Es.prototype.ValueTypeName="quaternion",Es.prototype.InterpolantFactoryMethodSmooth=void 0;class As extends $n{constructor(e,t,n){super(e,t,n)}}As.prototype.ValueTypeName="string",As.prototype.ValueBufferType=Array,As.prototype.DefaultInterpolation=2300,As.prototype.InterpolantFactoryMethodLinear=void 0,As.prototype.InterpolantFactoryMethodSmooth=void 0;class Rs extends $n{}Rs.prototype.ValueTypeName="vector";class zo{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Sf(n[a]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=n.length;r!==a;++r)t.push($n.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const h=_f(c);c=Hl(c,1,h),l=Hl(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ts(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){const l=e[o],h=l.name.match(r);if(h&&h.length>1){const d=h[1];let u=i[d];u||(i[d]=u=[]),u.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,u,f,m,b){if(f.length!==0){const g=[],p=[];Wl(f,g,p,m),g.length!==0&&b.push(new d(u,g,p))}},i=[],r=e.name||"default",a=e.fps||30,o=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let d=0;d<l.length;d++){const u=l[d].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let b=0;b<u[m].morphTargets.length;b++)f[u[m].morphTargets[b]]=-1;for(const b in f){const g=[],p=[];for(let v=0;v!==u[m].morphTargets.length;++v){const S=u[m];g.push(S.time),p.push(S.morphTarget===b?1:0)}i.push(new Ts(".morphTargetInfluence["+b+"]",g,p))}c=f.length*a}else{const f=".bones["+t[d].name+"]";n(Rs,f+".position",u,"pos",i),n(Es,f+".quaternion",u,"rot",i),n(Rs,f+".scale",u,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Mf(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ts;case"vector":case"vector2":case"vector3":case"vector4":return Rs;case"color":return ql;case"quaternion":return Es;case"bool":case"boolean":return ws;case"string":return As}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Sf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Mf(s.type);if(s.times===void 0){const t=[],n=[];Wl(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Ei={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class wf{constructor(e,t,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const Tf=new wf;class Cs{constructor(e){this.manager=e!==void 0?e:Tf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Cs.DEFAULT_MATERIAL_NAME="__DEFAULT";const hi={};class Ef extends Error{constructor(e,t){super(e),this.response=t}}class Xl extends Cs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ei.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(hi[e]!==void 0){hi[e].push({onLoad:t,onProgress:n,onError:i});return}hi[e]=[],hi[e].push({onLoad:t,onProgress:n,onError:i});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=hi[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0;let b=0;const g=new ReadableStream({start(p){v();function v(){d.read().then(({done:S,value:_})=>{if(S)p.close();else{b+=_.byteLength;const R=new ProgressEvent("progress",{lengthComputable:m,loaded:b,total:f});for(let A=0,E=h.length;A<E;A++){const L=h[A];L.onProgress&&L.onProgress(R)}p.enqueue(_),v()}},S=>{p.error(S)})}}});return new Response(g)}else throw new Ef(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Ei.add(e,l);const h=hi[e];delete hi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=hi[e];if(h===void 0)throw this.manager.itemError(e),l;delete hi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Af extends Cs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ei.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=nr("img");function c(){h(),Ei.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(d){h(),i&&i(d),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class Kl extends Cs{constructor(e){super(e)}load(e,t,n,i){const r=new Ht,a=new Af(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class fa extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Rf extends fa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Go=new Le,$l=new C,Yl=new C;class Vo{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Do,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;$l.setFromMatrixPosition(e.matrixWorld),t.position.copy($l),Yl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yl),t.updateMatrixWorld(),Go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Cf extends Vo{constructor(){super(new ln(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=os*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Pf extends fa{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Cf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Zl=new Le,mr=new C,Ho=new C;class If extends Vo{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(mr),Ho.copy(n.position),Ho.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ho),n.updateMatrixWorld(),i.makeTranslation(-mr.x,-mr.y,-mr.z),Zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl)}}class Lf extends fa{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new If}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class pa extends vl{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Df extends Vo{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ql extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Df}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class gr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ff extends Cs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ei.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ei.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Ei.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ei.add(e,c),r.manager.itemStart(e)}}class kf extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Nf{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Jl();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Jl(){return performance.now()}class Uf{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,a;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,a=i;r!==a;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,i){Wt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const a=this._workIndex*r;Wt.multiplyQuaternionsFlat(e,a,e,t,e,n),Wt.slerpFlat(e,t,e,t,e,a,i)}_lerp(e,t,n,i,r){const a=1-i;for(let o=0;o!==r;++o){const c=t+o;e[c]=e[c]*a+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*i}}}const Wo="\\[\\]\\.:\\/",Of=new RegExp("["+Wo+"]","g"),jo="[^"+Wo+"]",Bf="[^"+Wo.replace("\\.","")+"]",zf=/((?:WC+[\/:])*)/.source.replace("WC",jo),Gf=/(WCOD+)?/.source.replace("WCOD",Bf),Vf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jo),Hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jo),Wf=new RegExp("^"+zf+Gf+Vf+Hf+"$"),jf=["material","materials","bones","map"];class qf{constructor(e,t,n){const i=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class gt{constructor(e,t,n){this.path=t,this.parsedPath=n||gt.parseTrackName(t),this.node=gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new gt.Composite(e,t,n):new gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Of,"")}static parseTrackName(e){const t=Wf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);jf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const c=n(o.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const a=e[i];if(a===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}gt.Composite=qf,gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray],gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Xf{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,a=r.length,o=new Array(a),c={endingStart:2400,endingEnd:2400};for(let l=0;l!==a;++l){const h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){const i=this._clip.duration,r=e._clip.duration,a=r/i,o=i/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case 2501:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case 2500:default:for(let h=0,d=c.length;h!==d;++h)c[h].evaluate(a),l[h].accumulate(i,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const a=n===2202;if(e===0)return r===-1?i:a&&(r&1)===1?t-i:i;if(n===2200){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=t||i<0){const o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=2401,i.endingEnd=2401):(e?i.endingStart=this.zeroSlopeAtStart?2401:2400:i.endingStart=2402,t?i.endingEnd=this.zeroSlopeAtEnd?2401:2400:i.endingEnd=2402)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}}const Kf=new Float32Array(1);class eh extends Fi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let d=0;d!==r;++d){const u=i[d],f=u.name;let m=h[f];if(m!==void 0)++m.referenceCount,a[d]=m;else{if(m=a[d],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}const b=t&&t._propertyBindings[d].binding.parsedPath;m=new Uf(gt.create(n,f,b),u.ValueTypeName,u.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),a[d]=m}o[d].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const d=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete d[u],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let a=i[t];a===void 0&&(a={},i[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new jl(new Float32Array(2),new Float32Array(2),1,Kf),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let a=typeof e=="string"?zo.findByName(i,e):e;const o=a!==null?a.uuid:e,c=this._actionsByClip[o];let l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=2500),c!==void 0){const d=c.actionByRoot[r];if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;const h=new Xf(this,a,t,n);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?zo.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,a);const o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){const l=a[o];this._deactivateAction(l);const h=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=h,t[h]=d,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function th(s,e,t,n){const i=$f(n);switch(t){case 1021:return s*e;case 1024:return s*e;case 1025:return s*e*2;case 1028:return s*e/i.components*i.byteLength;case 1029:return s*e/i.components*i.byteLength;case 1030:return s*e*2/i.components*i.byteLength;case 1031:return s*e*2/i.components*i.byteLength;case 1022:return s*e*3/i.components*i.byteLength;case 1023:return s*e*4/i.components*i.byteLength;case 1033:return s*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $f(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function nh(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Yf(s){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){const m=d[u],b=d[f];b.start<=m.start+m.count+1?m.count=Math.max(m.count,b.start+b.count-m.start):(++u,d[u]=b)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){const b=d[f];s.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(s.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qf=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ip=`#ifdef USE_AOMAP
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
#endif`,sp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hp=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,vp=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ap="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,Yp=`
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,om=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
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
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_m=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,km=`float getShadowMask() {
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
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ke={alphahash_fragment:Zf,alphahash_pars_fragment:Qf,alphamap_fragment:Jf,alphamap_pars_fragment:ep,alphatest_fragment:tp,alphatest_pars_fragment:np,aomap_fragment:ip,aomap_pars_fragment:sp,batching_pars_vertex:rp,batching_vertex:ap,begin_vertex:op,beginnormal_vertex:cp,bsdfs:lp,iridescence_fragment:hp,bumpmap_pars_fragment:dp,clipping_planes_fragment:up,clipping_planes_pars_fragment:fp,clipping_planes_pars_vertex:pp,clipping_planes_vertex:mp,color_fragment:gp,color_pars_fragment:bp,color_pars_vertex:_p,color_vertex:xp,common:vp,cube_uv_reflection_fragment:yp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:Sp,displacementmap_vertex:wp,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ep,colorspace_fragment:Ap,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Ip,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Hp,envmap_vertex:Dp,fog_vertex:Fp,fog_pars_vertex:kp,fog_fragment:Np,fog_pars_fragment:Up,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Bp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Vp,lights_toon_fragment:Wp,lights_toon_pars_fragment:jp,lights_phong_fragment:qp,lights_phong_pars_fragment:Xp,lights_physical_fragment:Kp,lights_physical_pars_fragment:$p,lights_fragment_begin:Yp,lights_fragment_maps:Zp,lights_fragment_end:Qp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:nm,map_fragment:im,map_pars_fragment:sm,map_particle_fragment:rm,map_particle_pars_fragment:am,metalnessmap_fragment:om,metalnessmap_pars_fragment:cm,morphinstance_vertex:lm,morphcolor_vertex:hm,morphnormal_vertex:dm,morphtarget_pars_vertex:um,morphtarget_vertex:fm,normal_fragment_begin:pm,normal_fragment_maps:mm,normal_pars_fragment:gm,normal_pars_vertex:bm,normal_vertex:_m,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:Sm,opaque_fragment:wm,packing:Tm,premultiplied_alpha_fragment:Em,project_vertex:Am,dithering_fragment:Rm,dithering_pars_fragment:Cm,roughnessmap_fragment:Pm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Fm,shadowmask_pars_fragment:km,skinbase_vertex:Nm,skinning_pars_vertex:Um,skinning_vertex:Om,skinnormal_vertex:Bm,specularmap_fragment:zm,specularmap_pars_fragment:Gm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Hm,transmission_fragment:Wm,transmission_pars_fragment:jm,uv_pars_fragment:qm,uv_pars_vertex:Xm,uv_vertex:Km,worldpos_vertex:$m,background_vert:`varying vec2 vUv;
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
}`},ae={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Yn={basic:{uniforms:cn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:cn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:cn([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:cn([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:cn([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:cn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:cn([ae.points,ae.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:cn([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:cn([ae.common,ae.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:cn([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:cn([ae.sprite,ae.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:cn([ae.common,ae.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:cn([ae.lights,ae.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Yn.physical={uniforms:cn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const ma={r:0,b:0,g:0},Gi=new qn,Ym=new Le;function Zm(s,e,t,n,i,r,a){const o=new Te(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function m(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?t:e).get(_)),_}function b(S){let _=!1;const R=m(S);R===null?p(o,c):R&&R.isColor&&(p(R,1),_=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,_){const R=m(_);R&&(R.isCubeTexture||R.mapping===306)?(h===void 0&&(h=new Pt(new or(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:vs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Gi.copy(_.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(Gi)),h.material.toneMapped=et.getTransfer(R.colorSpace)!==vt,(d!==R||u!==R.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=R,u=R.version,f=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Pt(new Ti(2,2),new Bt({name:"BackgroundMaterial",uniforms:vs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=et.getTransfer(R.colorSpace)!==vt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=R,u=R.version,f=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,_){S.getRGB(ma,xl(s)),n.buffers.color.setClear(ma.r,ma.g,ma.b,_,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:b,addToRenderList:g,dispose:v}}function Qm(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,a=!1;function o(y,P,q,O,j){let K=!1;const W=d(O,q,P);r!==W&&(r=W,l(r.object)),K=f(y,O,q,j),K&&m(y,O,q,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,_(y,P,q,O),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function d(y,P,q){const O=q.wireframe===!0;let j=n[y.id];j===void 0&&(j={},n[y.id]=j);let K=j[P.id];K===void 0&&(K={},j[P.id]=K);let W=K[O];return W===void 0&&(W=u(c()),K[O]=W),W}function u(y){const P=[],q=[],O=[];for(let j=0;j<t;j++)P[j]=0,q[j]=0,O[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:q,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,P,q,O){const j=r.attributes,K=P.attributes;let W=0;const z=q.getAttributes();for(const N in z)if(z[N].location>=0){const te=j[N];let se=K[N];if(se===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),te===void 0||te.attribute!==se||se&&te.data!==se.data)return!0;W++}return r.attributesNum!==W||r.index!==O}function m(y,P,q,O){const j={},K=P.attributes;let W=0;const z=q.getAttributes();for(const N in z)if(z[N].location>=0){let te=K[N];te===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(te=y.instanceColor));const se={};se.attribute=te,te&&te.data&&(se.data=te.data),j[N]=se,W++}r.attributes=j,r.attributesNum=W,r.index=O}function b(){const y=r.newAttributes;for(let P=0,q=y.length;P<q;P++)y[P]=0}function g(y){p(y,0)}function p(y,P){const q=r.newAttributes,O=r.enabledAttributes,j=r.attributeDivisors;q[y]=1,O[y]===0&&(s.enableVertexAttribArray(y),O[y]=1),j[y]!==P&&(s.vertexAttribDivisor(y,P),j[y]=P)}function v(){const y=r.newAttributes,P=r.enabledAttributes;for(let q=0,O=P.length;q<O;q++)P[q]!==y[q]&&(s.disableVertexAttribArray(q),P[q]=0)}function S(y,P,q,O,j,K,W){W===!0?s.vertexAttribIPointer(y,P,q,j,K):s.vertexAttribPointer(y,P,q,O,j,K)}function _(y,P,q,O){b();const j=O.attributes,K=q.getAttributes(),W=P.defaultAttributeValues;for(const z in K){const N=K[z];if(N.location>=0){let Q=j[z];if(Q===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){const te=Q.normalized,se=Q.itemSize,Pe=e.get(Q);if(Pe===void 0)continue;const ut=Pe.buffer,V=Pe.type,J=Pe.bytesPerElement,de=V===s.INT||V===s.UNSIGNED_INT||Q.gpuType===1013;if(Q.isInterleavedBufferAttribute){const re=Q.data,Ae=re.stride,De=Q.offset;if(re.isInstancedInterleavedBuffer){for(let He=0;He<N.locationSize;He++)p(N.location+He,re.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let He=0;He<N.locationSize;He++)g(N.location+He);s.bindBuffer(s.ARRAY_BUFFER,ut);for(let He=0;He<N.locationSize;He++)S(N.location+He,se/N.locationSize,V,te,Ae*J,(De+se/N.locationSize*He)*J,de)}else{if(Q.isInstancedBufferAttribute){for(let re=0;re<N.locationSize;re++)p(N.location+re,Q.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let re=0;re<N.locationSize;re++)g(N.location+re);s.bindBuffer(s.ARRAY_BUFFER,ut);for(let re=0;re<N.locationSize;re++)S(N.location+re,se/N.locationSize,V,te,se*J,se/N.locationSize*re*J,de)}}else if(W!==void 0){const te=W[z];if(te!==void 0)switch(te.length){case 2:s.vertexAttrib2fv(N.location,te);break;case 3:s.vertexAttrib3fv(N.location,te);break;case 4:s.vertexAttrib4fv(N.location,te);break;default:s.vertexAttrib1fv(N.location,te)}}}}v()}function R(){L();for(const y in n){const P=n[y];for(const q in P){const O=P[q];for(const j in O)h(O[j].object),delete O[j];delete P[q]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const q in P){const O=P[q];for(const j in O)h(O[j].object),delete O[j];delete P[q]}delete n[y.id]}function E(y){for(const P in n){const q=n[P];if(q[y.id]===void 0)continue;const O=q[y.id];for(const j in O)h(O[j].object),delete O[j];delete q[y.id]}}function L(){w(),a=!0,r!==i&&(r=i,l(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:g,disableUnusedAttributes:v}}function Jm(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m];t.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let m=0;for(let b=0;b<d;b++)m+=h[b]*u[b];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function eg(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==1023&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const L=E===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==1009&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==1015&&!L)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function tg(s){const e=this;let t=null,n=0,i=!1,r=!1;const a=new Bi,o=new je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const m=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{const v=r?0:n,S=v*4;let _=p.clippingState||null;c.value=_,_=h(m,u,S,f);for(let R=0;R!==S;++R)_[R]=t[R];p.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){const b=d!==null?d.length:0;let g=null;if(b!==0){if(g=c.value,m!==!0||g===null){const p=f+b*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,_=f;S!==b;++S,_+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}function ng(s){let e=new WeakMap;function t(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new sf(c.height);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ps=4,ih=[.125,.215,.35,.446,.526,.582],Vi=20,qo=new pa,sh=new Te;let Xo=null,Ko=0,$o=0,Yo=!1;const Hi=(1+Math.sqrt(5))/2,Is=1/Hi,rh=[new C(-Hi,Is,0),new C(Hi,Is,0),new C(-Is,0,Hi),new C(Is,0,Hi),new C(0,Hi,-Is),new C(0,Hi,Is),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class ga{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Xo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xo,Ko,$o),this._renderer.xr.enabled=Yo,e.scissorTest=!1,ba(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),$o=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:on,depthBuffer:!1},i=ah(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ah(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ig(r)),this._blurMaterial=sg(r,e,t)}return i}_compileMaterial(e){const t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,qo)}_sceneToCubeUV(e,t,n,i){const o=new ln(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(sh),h.toneMapping=0,h.autoClear=!1;const f=new Bn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),m=new Pt(new or,f);let b=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,b=!0):(f.color.copy(sh),b=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):v===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const S=this._cubeSize;ba(i,v*S,p>2?S:0,S,S),h.setRenderTarget(i),b&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===301||e.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oh());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new Pt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;ba(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,qo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rh[(i-r-1)%rh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Pt(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Vi-1),b=r/m,g=isFinite(r)?1+Math.floor(h*b):Vi;g>Vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Vi}`);const p=[];let v=0;for(let E=0;E<Vi;++E){const L=E/b,w=Math.exp(-L*L/2);p.push(w),E===0?v+=w:E<g&&(v+=2*w)}for(let E=0;E<p.length;E++)p[E]=p[E]/v;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:S}=this;u.dTheta.value=m,u.mipInt.value=S-n;const _=this._sizeLods[i],R=3*_*(i>S-Ps?i-S+Ps:0),A=4*(this._cubeSize-_);ba(t,R,A,3*_,2*_),c.setRenderTarget(t),c.render(d,qo)}}function ig(s){const e=[],t=[],n=[];let i=s;const r=s-Ps+1+ih.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);t.push(o);let c=1/o;a>s-Ps?c=ih[a-s+Ps-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,m=6,b=3,g=2,p=1,v=new Float32Array(b*m*f),S=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let A=0;A<f;A++){const E=A%3*2/3-1,L=A>2?0:-1,w=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];v.set(w,b*m*A),S.set(u,g*m*A);const y=[A,A,A,A,A,A];_.set(y,p*m*A)}const R=new Ot;R.setAttribute("position",new tt(v,b)),R.setAttribute("uv",new tt(S,g)),R.setAttribute("faceIndex",new tt(_,p)),e.push(R),i>Ps&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ah(s,e,t){const n=new Sn(s,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ba(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function sg(s,e,t){const n=new Float32Array(Vi),i=new C(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:Vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function oh(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ch(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Zo(){return`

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
	`}function rg(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===303||c===304,h=c===301||c===302;if(l||h){let d=e.get(o);const u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new ga(s)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new ga(s)),d=l?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function ag(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&cs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function og(s,e,t,n){const i={},r=new WeakMap;function a(d){const u=d.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete i[u.id];const f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,t.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)e.update(u[f],s.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,m=d.attributes.position;let b=0;if(f!==null){const v=f.array;b=f.version;for(let S=0,_=v.length;S<_;S+=3){const R=v[S+0],A=v[S+1],E=v[S+2];u.push(R,A,A,E,E,R)}}else if(m!==void 0){const v=m.array;b=m.version;for(let S=0,_=v.length/3-1;S<_;S+=3){const R=S+0,A=S+1,E=S+2;u.push(R,A,A,E,E,R)}}else return;const g=new(Zc(u)?ml:pl)(u,1);g.version=b;const p=r.get(d);p&&e.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function cg(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,u*a,m),t.update(f,n,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function d(u,f,m,b){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],b[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,b,0,m);let p=0;for(let v=0;v<m;v++)p+=f[v]*b[v];t.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function lg(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function hg(s,e,t){const n=new WeakMap,i=new pt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(o);if(u===void 0||u.count!==d){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),m===!0&&(S=2),b===!0&&(S=3);let _=o.attributes.position.count*S,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const A=new Float32Array(_*R*4*d),E=new nl(A,_,R,d);E.type=1015,E.needsUpdate=!0;const L=S*4;for(let y=0;y<d;y++){const P=g[y],q=p[y],O=v[y],j=_*R*4*y;for(let K=0;K<P.count;K++){const W=K*L;f===!0&&(i.fromBufferAttribute(P,K),A[j+W+0]=i.x,A[j+W+1]=i.y,A[j+W+2]=i.z,A[j+W+3]=0),m===!0&&(i.fromBufferAttribute(q,K),A[j+W+4]=i.x,A[j+W+5]=i.y,A[j+W+6]=i.z,A[j+W+7]=0),b===!0&&(i.fromBufferAttribute(O,K),A[j+W+8]=i.x,A[j+W+9]=i.y,A[j+W+10]=i.z,A[j+W+11]=O.itemSize===4?i.w:1)}}u={count:d,texture:E,size:new Ne(_,R)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];const m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function dg(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=e.get(c,h);if(i.get(d)!==l&&(e.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}const lh=new Ht,hh=new Uo(1,1),dh=new nl,uh=new Vu,fh=new Sl,ph=[],mh=[],gh=new Float32Array(16),bh=new Float32Array(9),_h=new Float32Array(4);function Ls(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=ph[i];if(r===void 0&&(r=new Float32Array(i),ph[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function jt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function _a(s,e){let t=mh[e];t===void 0&&(t=new Int32Array(e),mh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ug(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function fg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2fv(this.addr,e),qt(t,e)}}function pg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;s.uniform3fv(this.addr,e),qt(t,e)}}function mg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4fv(this.addr,e),qt(t,e)}}function gg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;_h.set(n),s.uniformMatrix2fv(this.addr,!1,_h),qt(t,n)}}function bg(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;bh.set(n),s.uniformMatrix3fv(this.addr,!1,bh),qt(t,n)}}function _g(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(jt(t,n))return;gh.set(n),s.uniformMatrix4fv(this.addr,!1,gh),qt(t,n)}}function xg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function vg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2iv(this.addr,e),qt(t,e)}}function yg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3iv(this.addr,e),qt(t,e)}}function Mg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4iv(this.addr,e),qt(t,e)}}function Sg(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function wg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;s.uniform2uiv(this.addr,e),qt(t,e)}}function Tg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;s.uniform3uiv(this.addr,e),qt(t,e)}}function Eg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;s.uniform4uiv(this.addr,e),qt(t,e)}}function Ag(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(hh.compareFunction=515,r=hh):r=lh,t.setTexture2D(e||r,i)}function Rg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||uh,i)}function Cg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||fh,i)}function Pg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||dh,i)}function Ig(s){switch(s){case 5126:return ug;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return bg;case 35676:return _g;case 5124:case 35670:return xg;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return wg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}function Lg(s,e){s.uniform1fv(this.addr,e)}function Dg(s,e){const t=Ls(e,this.size,2);s.uniform2fv(this.addr,t)}function Fg(s,e){const t=Ls(e,this.size,3);s.uniform3fv(this.addr,t)}function kg(s,e){const t=Ls(e,this.size,4);s.uniform4fv(this.addr,t)}function Ng(s,e){const t=Ls(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ug(s,e){const t=Ls(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Og(s,e){const t=Ls(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Bg(s,e){s.uniform1iv(this.addr,e)}function zg(s,e){s.uniform2iv(this.addr,e)}function Gg(s,e){s.uniform3iv(this.addr,e)}function Vg(s,e){s.uniform4iv(this.addr,e)}function Hg(s,e){s.uniform1uiv(this.addr,e)}function Wg(s,e){s.uniform2uiv(this.addr,e)}function jg(s,e){s.uniform3uiv(this.addr,e)}function qg(s,e){s.uniform4uiv(this.addr,e)}function Xg(s,e,t){const n=this.cache,i=e.length,r=_a(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||lh,r[a])}function Kg(s,e,t){const n=this.cache,i=e.length,r=_a(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||uh,r[a])}function $g(s,e,t){const n=this.cache,i=e.length,r=_a(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||fh,r[a])}function Yg(s,e,t){const n=this.cache,i=e.length,r=_a(t,i);jt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||dh,r[a])}function Zg(s){switch(s){case 5126:return Lg;case 35664:return Dg;case 35665:return Fg;case 35666:return kg;case 35674:return Ng;case 35675:return Ug;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Hg;case 36294:return Wg;case 36295:return jg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Yg}}class Qg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ig(t.type)}}class Jg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zg(t.type)}}class e0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(e,t[o.id],n)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function xh(s,e){s.seq.push(e),s.map[e.id]=e}function t0(s,e,t){const n=s.name,i=n.length;for(Qo.lastIndex=0;;){const r=Qo.exec(n),a=Qo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){xh(t,l===void 0?new Qg(o,s,e):new Jg(o,s,e));break}else{let d=t.map[o];d===void 0&&(d=new e0(o),xh(t,d)),t=d}}}class xa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);t0(r,a,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const a=e[i];a.id in t&&n.push(a)}return n}}function vh(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const n0=37297;let i0=0;function s0(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const yh=new je;function r0(s){et._getMatrix(yh,et.workingColorSpace,s);const e=`mat3( ${yh.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(s)){case Nr:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Mh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+s0(s.getShaderSource(e),a)}else return i}function a0(s,e){const t=r0(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function o0(s,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const va=new C;function c0(){et.getLuminanceCoefficients(va);const s=va.x.toFixed(4),e=va.y.toFixed(4),t=va.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function h0(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function d0(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function br(s){return s!==""}function Sh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function wh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const u0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jo(s){return s.replace(u0,p0)}const f0=new Map;function p0(s,e){let t=Ke[e];if(t===void 0){const n=f0.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Jo(t)}const m0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Th(s){return s.replace(m0,g0)}function g0(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Eh(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function b0(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function _0(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function x0(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case 302:e="ENVMAP_MODE_REFRACTION";break}return e}function v0(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function y0(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function M0(s,e,t,n){const i=s.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=b0(t),l=_0(t),h=x0(t),d=v0(t),u=y0(t),f=l0(t),m=h0(r),b=i.createProgram();let g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(br).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(br).join(`
`),p.length>0&&(p+=`
`)):(g=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),p=[Eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?Ke.tonemapping_pars_fragment:"",t.toneMapping!==0?o0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,a0("linearToOutputTexel",t.outputColorSpace),c0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(br).join(`
`)),a=Jo(a),a=Sh(a,t),a=wh(a,t),o=Jo(o),o=Sh(o,t),o=wh(o,t),a=Th(a),o=Th(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=v+g+a,_=v+p+o,R=vh(i,i.VERTEX_SHADER,S),A=vh(i,i.FRAGMENT_SHADER,_);i.attachShader(b,R),i.attachShader(b,A),t.index0AttributeName!==void 0?i.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(b,0,"position"),i.linkProgram(b);function E(P){if(s.debug.checkShaderErrors){const q=i.getProgramInfoLog(b).trim(),O=i.getShaderInfoLog(R).trim(),j=i.getShaderInfoLog(A).trim();let K=!0,W=!0;if(i.getProgramParameter(b,i.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,b,R,A);else{const z=Mh(i,R,"vertex"),N=Mh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(b,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+z+`
`+N)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(O===""||j==="")&&(W=!1);W&&(P.diagnostics={runnable:K,programLog:q,vertexShader:{log:O,prefix:g},fragmentShader:{log:j,prefix:p}})}i.deleteShader(R),i.deleteShader(A),L=new xa(i,b),w=d0(i,b)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(b,n0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=i0++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=R,this.fragmentShader=A,this}let S0=0;class w0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new T0(e),t.set(e,n)),n}}class T0{constructor(e){this.id=S0++,this.code=e,this.usedTimes=0}}function E0(s,e,t,n,i,r,a){const o=new al,c=new w0,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,y,P,q,O){const j=q.fog,K=O.geometry,W=w.isMeshStandardMaterial?q.environment:null,z=(w.isMeshStandardMaterial?t:e).get(w.envMap||W),N=z&&z.mapping===306?z.image.height:null,Q=m[w.type];w.precision!==null&&(f=i.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const te=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,se=te!==void 0?te.length:0;let Pe=0;K.morphAttributes.position!==void 0&&(Pe=1),K.morphAttributes.normal!==void 0&&(Pe=2),K.morphAttributes.color!==void 0&&(Pe=3);let ut,V,J,de;if(Q){const wt=Yn[Q];ut=wt.vertexShader,V=wt.fragmentShader}else ut=w.vertexShader,V=w.fragmentShader,c.update(w),J=c.getVertexShaderID(w),de=c.getFragmentShaderID(w);const re=s.getRenderTarget(),Ae=s.state.buffers.depth.getReversed(),De=O.isInstancedMesh===!0,He=O.isBatchedMesh===!0,Dt=!!w.map,ct=!!w.matcap,Nt=!!z,I=!!w.aoMap,Cn=!!w.lightMap,nt=!!w.bumpMap,it=!!w.normalMap,Ie=!!w.displacementMap,Rt=!!w.emissiveMap,Ce=!!w.metalnessMap,T=!!w.roughnessMap,x=w.anisotropy>0,U=w.clearcoat>0,$=w.dispersion>0,Z=w.iridescence>0,X=w.sheen>0,Ee=w.transmission>0,ue=x&&!!w.anisotropyMap,_e=U&&!!w.clearcoatMap,lt=U&&!!w.clearcoatNormalMap,ie=U&&!!w.clearcoatRoughnessMap,xe=Z&&!!w.iridescenceMap,Ue=Z&&!!w.iridescenceThicknessMap,Ge=X&&!!w.sheenColorMap,ve=X&&!!w.sheenRoughnessMap,st=!!w.specularMap,$e=!!w.specularColorMap,At=!!w.specularIntensityMap,D=Ee&&!!w.transmissionMap,ce=Ee&&!!w.thicknessMap,H=!!w.gradientMap,Y=!!w.alphaMap,pe=w.alphaTest>0,fe=!!w.alphaHash,Xe=!!w.extensions;let Ft=0;w.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Ft=s.toneMapping);const an={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:ut,fragmentShader:V,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:de,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:He,batchingColor:He&&O._colorsTexture!==null,instancing:De,instancingColor:De&&O.instanceColor!==null,instancingMorph:De&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:on,alphaToCoverage:!!w.alphaToCoverage,map:Dt,matcap:ct,envMap:Nt,envMapMode:Nt&&z.mapping,envMapCubeUVHeight:N,aoMap:I,lightMap:Cn,bumpMap:nt,normalMap:it,displacementMap:u&&Ie,emissiveMap:Rt,normalMapObjectSpace:it&&w.normalMapType===1,normalMapTangentSpace:it&&w.normalMapType===0,metalnessMap:Ce,roughnessMap:T,anisotropy:x,anisotropyMap:ue,clearcoat:U,clearcoatMap:_e,clearcoatNormalMap:lt,clearcoatRoughnessMap:ie,dispersion:$,iridescence:Z,iridescenceMap:xe,iridescenceThicknessMap:Ue,sheen:X,sheenColorMap:Ge,sheenRoughnessMap:ve,specularMap:st,specularColorMap:$e,specularIntensityMap:At,transmission:Ee,transmissionMap:D,thicknessMap:ce,gradientMap:H,opaque:w.transparent===!1&&w.blending===1&&w.alphaToCoverage===!1,alphaMap:Y,alphaTest:pe,alphaHash:fe,combine:w.combine,mapUv:Dt&&b(w.map.channel),aoMapUv:I&&b(w.aoMap.channel),lightMapUv:Cn&&b(w.lightMap.channel),bumpMapUv:nt&&b(w.bumpMap.channel),normalMapUv:it&&b(w.normalMap.channel),displacementMapUv:Ie&&b(w.displacementMap.channel),emissiveMapUv:Rt&&b(w.emissiveMap.channel),metalnessMapUv:Ce&&b(w.metalnessMap.channel),roughnessMapUv:T&&b(w.roughnessMap.channel),anisotropyMapUv:ue&&b(w.anisotropyMap.channel),clearcoatMapUv:_e&&b(w.clearcoatMap.channel),clearcoatNormalMapUv:lt&&b(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&b(w.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&b(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&b(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&b(w.sheenColorMap.channel),sheenRoughnessMapUv:ve&&b(w.sheenRoughnessMap.channel),specularMapUv:st&&b(w.specularMap.channel),specularColorMapUv:$e&&b(w.specularColorMap.channel),specularIntensityMapUv:At&&b(w.specularIntensityMap.channel),transmissionMapUv:D&&b(w.transmissionMap.channel),thicknessMapUv:ce&&b(w.thicknessMap.channel),alphaMapUv:Y&&b(w.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(it||x),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!K.attributes.uv&&(Dt||Y),fog:!!j,useFog:w.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ae,skinning:O.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:Pe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Dt&&w.map.isVideoTexture===!0&&et.getTransfer(w.map.colorSpace)===vt,decodeVideoTextureEmissive:Rt&&w.emissiveMap.isVideoTexture===!0&&et.getTransfer(w.emissiveMap.colorSpace)===vt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===2,flipSided:w.side===1,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&w.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return an.vertexUv1s=l.has(1),an.vertexUv2s=l.has(2),an.vertexUv3s=l.has(3),l.clear(),an}function p(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(v(y,w),S(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function v(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function S(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){const y=m[w.type];let P;if(y){const q=Yn[y];P=cr.clone(q.uniforms)}else P=w.uniforms;return P}function R(w,y){let P;for(let q=0,O=h.length;q<O;q++){const j=h[q];if(j.cacheKey===y){P=j,++P.usedTimes;break}}return P===void 0&&(P=new M0(s,y,w,r),h.push(P)),P}function A(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:L}}function A0(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function R0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ah(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Rh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d,u,f,m,b,g){let p=s[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:m,renderOrder:d.renderOrder,z:b,group:g},s[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=b,p.group=g),e++,p}function o(d,u,f,m,b,g){const p=a(d,u,f,m,b,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(d,u,f,m,b,g){const p=a(d,u,f,m,b,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(d,u){t.length>1&&t.sort(d||R0),n.length>1&&n.sort(u||Ah),i.length>1&&i.sort(u||Ah)}function h(){for(let d=e,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function C0(){let s=new WeakMap;function e(n,i){const r=s.get(n);let a;return r===void 0?(a=new Rh,s.set(n,[a])):i>=r.length?(a=new Rh,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function P0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Te};break;case"SpotLight":t={position:new C,direction:new C,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function I0(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let L0=0;function D0(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function F0(s){const e=new P0,t=I0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);const i=new C,r=new Le,a=new Le;function o(l){let h=0,d=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,b=0,g=0,p=0,v=0,S=0,_=0,R=0,A=0,E=0;l.sort(D0);for(let w=0,y=l.length;w<y;w++){const P=l[w],q=P.color,O=P.intensity,j=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=q.r*O,d+=q.g*O,u+=q.b*O;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],O);E++}else if(P.isDirectionalLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const z=P.shadow,N=t.get(P);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=P.shadow.matrix,v++}n.directional[f]=W,f++}else if(P.isSpotLight){const W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(q).multiplyScalar(O),W.distance=j,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[b]=W;const z=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,z.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[b]=z.matrix,P.castShadow){const N=t.get(P);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,n.spotShadow[b]=N,n.spotShadowMap[b]=K,_++}b++}else if(P.isRectAreaLight){const W=e.get(P);W.color.copy(q).multiplyScalar(O),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=W,g++}else if(P.isPointLight){const W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const z=P.shadow,N=t.get(P);N.shadowIntensity=z.intensity,N.shadowBias=z.bias,N.shadowNormalBias=z.normalBias,N.shadowRadius=z.radius,N.shadowMapSize=z.mapSize,N.shadowCameraNear=z.camera.near,N.shadowCameraFar=z.camera.far,n.pointShadow[m]=N,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=P.shadow.matrix,S++}n.point[m]=W,m++}else if(P.isHemisphereLight){const W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(O),W.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=W,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ae.LTC_FLOAT_1,n.rectAreaLTC2=ae.LTC_FLOAT_2):(n.rectAreaLTC1=ae.LTC_HALF_1,n.rectAreaLTC2=ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==b||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==v||L.numPointShadows!==S||L.numSpotShadows!==_||L.numSpotMaps!==R||L.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=b,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,L.directionalLength=f,L.pointLength=m,L.spotLength=b,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=v,L.numPointShadows=S,L.numSpotShadows=_,L.numSpotMaps=R,L.numLightProbes=E,n.version=L0++)}function c(l,h){let d=0,u=0,f=0,m=0,b=0;const g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const S=l[p];if(S.isDirectionalLight){const _=n.directional[d];_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),d++}else if(S.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(S.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),u++}else if(S.isHemisphereLight){const _=n.hemi[b];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),b++}}}return{setup:o,setupView:c,state:n}}function Ch(s){const e=new F0(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function k0(s){let e=new WeakMap;function t(i,r=0){const a=e.get(i);let o;return a===void 0?(o=new Ch(s),e.set(i,[o])):r>=a.length?(o=new Ch(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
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
}`;function O0(s,e,t){let n=new Do;const i=new Ne,r=new Ne,a=new pt,o=new mf({depthPacking:3201}),c=new gf,l={},h=t.maxTextureSize,d={0:1,1:0,2:2},u=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:N0,fragmentShader:U0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ot;m.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Pt(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(A,E,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const w=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),q=s.state;q.setBlending(0),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const O=p!==3&&this.type===3,j=p===3&&this.type!==3;for(let K=0,W=A.length;K<W;K++){const z=A[K],N=z.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);const Q=N.getFrameExtents();if(i.multiply(Q),r.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,N.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,N.mapSize.y=r.y)),N.map===null||O===!0||j===!0){const se=this.type!==3?{minFilter:1003,magFilter:1003}:{};N.map!==null&&N.map.dispose(),N.map=new Sn(i.x,i.y,se),N.map.texture.name=z.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();const te=N.getViewportCount();for(let se=0;se<te;se++){const Pe=N.getViewport(se);a.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),q.viewport(a),N.updateMatrices(z,se),n=N.getFrustum(),_(E,L,N.camera,z,this.type)}N.isPointLightShadow!==!0&&this.type===3&&v(N,L),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(w,y,P)};function v(A,E){const L=e.update(b);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Sn(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(E,null,L,u,b,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(E,null,L,f,b,null)}function S(A,E,L,w){let y=null;const P=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)y=P;else if(y=L.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const q=y.uuid,O=E.uuid;let j=l[q];j===void 0&&(j={},l[q]=j);let K=j[O];K===void 0&&(K=y.clone(),j[O]=K,E.addEventListener("dispose",R)),y=K}if(y.visible=E.visible,y.wireframe=E.wireframe,w===3?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:d[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const q=s.properties.get(y);q.light=L}return y}function _(A,E,L,w,y){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===3)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const O=e.update(A),j=A.material;if(Array.isArray(j)){const K=O.groups;for(let W=0,z=K.length;W<z;W++){const N=K[W],Q=j[N.materialIndex];if(Q&&Q.visible){const te=S(A,Q,w,y);A.onBeforeShadow(s,A,E,L,O,te,N),s.renderBufferDirect(L,null,O,te,A,N),A.onAfterShadow(s,A,E,L,O,te,N)}}}else if(j.visible){const K=S(A,j,w,y);A.onBeforeShadow(s,A,E,L,O,K,null),s.renderBufferDirect(L,null,O,K,A,null),A.onAfterShadow(s,A,E,L,O,K,null)}}const q=A.children;for(let O=0,j=q.length;O<j;O++)_(q[O],E,L,w,y)}function R(A){A.target.removeEventListener("dispose",R);for(const L in l){const w=l[L],y=A.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const B0={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function z0(s,e){function t(){let D=!1;const ce=new pt;let H=null;const Y=new pt(0,0,0,0);return{setMask:function(pe){H!==pe&&!D&&(s.colorMask(pe,pe,pe,pe),H=pe)},setLocked:function(pe){D=pe},setClear:function(pe,fe,Xe,Ft,an){an===!0&&(pe*=Ft,fe*=Ft,Xe*=Ft),ce.set(pe,fe,Xe,Ft),Y.equals(ce)===!1&&(s.clearColor(pe,fe,Xe,Ft),Y.copy(ce))},reset:function(){D=!1,H=null,Y.set(-1,0,0,0)}}}function n(){let D=!1,ce=!1,H=null,Y=null,pe=null;return{setReversed:function(fe){if(ce!==fe){const Xe=e.get("EXT_clip_control");ce?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);const Ft=pe;pe=null,this.setClear(Ft)}ce=fe},getReversed:function(){return ce},setTest:function(fe){fe?re(s.DEPTH_TEST):Ae(s.DEPTH_TEST)},setMask:function(fe){H!==fe&&!D&&(s.depthMask(fe),H=fe)},setFunc:function(fe){if(ce&&(fe=B0[fe]),Y!==fe){switch(fe){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Y=fe}},setLocked:function(fe){D=fe},setClear:function(fe){pe!==fe&&(ce&&(fe=1-fe),s.clearDepth(fe),pe=fe)},reset:function(){D=!1,H=null,Y=null,pe=null,ce=!1}}}function i(){let D=!1,ce=null,H=null,Y=null,pe=null,fe=null,Xe=null,Ft=null,an=null;return{setTest:function(wt){D||(wt?re(s.STENCIL_TEST):Ae(s.STENCIL_TEST))},setMask:function(wt){ce!==wt&&!D&&(s.stencilMask(wt),ce=wt)},setFunc:function(wt,Wn,bi){(H!==wt||Y!==Wn||pe!==bi)&&(s.stencilFunc(wt,Wn,bi),H=wt,Y=Wn,pe=bi)},setOp:function(wt,Wn,bi){(fe!==wt||Xe!==Wn||Ft!==bi)&&(s.stencilOp(wt,Wn,bi),fe=wt,Xe=Wn,Ft=bi)},setLocked:function(wt){D=wt},setClear:function(wt){an!==wt&&(s.clearStencil(wt),an=wt)},reset:function(){D=!1,ce=null,H=null,Y=null,pe=null,fe=null,Xe=null,Ft=null,an=null}}}const r=new t,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],m=null,b=!1,g=null,p=null,v=null,S=null,_=null,R=null,A=null,E=new Te(0,0,0),L=0,w=!1,y=null,P=null,q=null,O=null,j=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,z=0;const N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(N)[1]),W=z>=1):N.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),W=z>=2);let Q=null,te={};const se=s.getParameter(s.SCISSOR_BOX),Pe=s.getParameter(s.VIEWPORT),ut=new pt().fromArray(se),V=new pt().fromArray(Pe);function J(D,ce,H,Y){const pe=new Uint8Array(4),fe=s.createTexture();s.bindTexture(D,fe),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xe=0;Xe<H;Xe++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ce,0,s.RGBA,1,1,Y,0,s.RGBA,s.UNSIGNED_BYTE,pe):s.texImage2D(ce+Xe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,pe);return fe}const de={};de[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),de[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),de[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(s.DEPTH_TEST),a.setFunc(3),nt(!1),it(1),re(s.CULL_FACE),I(0);function re(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ae(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function De(D,ce){return d[D]!==ce?(s.bindFramebuffer(D,ce),d[D]=ce,D===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ce),D===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ce),!0):!1}function He(D,ce){let H=f,Y=!1;if(D){H=u.get(ce),H===void 0&&(H=[],u.set(ce,H));const pe=D.textures;if(H.length!==pe.length||H[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,Xe=pe.length;fe<Xe;fe++)H[fe]=s.COLOR_ATTACHMENT0+fe;H.length=pe.length,Y=!0}}else H[0]!==s.BACK&&(H[0]=s.BACK,Y=!0);Y&&s.drawBuffers(H)}function Dt(D){return m!==D?(s.useProgram(D),m=D,!0):!1}const ct={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};ct[103]=s.MIN,ct[104]=s.MAX;const Nt={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function I(D,ce,H,Y,pe,fe,Xe,Ft,an,wt){if(D===0){b===!0&&(Ae(s.BLEND),b=!1);return}if(b===!1&&(re(s.BLEND),b=!0),D!==5){if(D!==g||wt!==w){if((p!==100||_!==100)&&(s.blendEquation(s.FUNC_ADD),p=100,_=100),wt)switch(D){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,S=null,R=null,A=null,E.set(0,0,0),L=0,g=D,w=wt}return}pe=pe||ce,fe=fe||H,Xe=Xe||Y,(ce!==p||pe!==_)&&(s.blendEquationSeparate(ct[ce],ct[pe]),p=ce,_=pe),(H!==v||Y!==S||fe!==R||Xe!==A)&&(s.blendFuncSeparate(Nt[H],Nt[Y],Nt[fe],Nt[Xe]),v=H,S=Y,R=fe,A=Xe),(Ft.equals(E)===!1||an!==L)&&(s.blendColor(Ft.r,Ft.g,Ft.b,an),E.copy(Ft),L=an),g=D,w=!1}function Cn(D,ce){D.side===2?Ae(s.CULL_FACE):re(s.CULL_FACE);let H=D.side===1;ce&&(H=!H),nt(H),D.blending===1&&D.transparent===!1?I(0):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const Y=D.stencilWrite;o.setTest(Y),Y&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Rt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):Ae(s.SAMPLE_ALPHA_TO_COVERAGE)}function nt(D){y!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),y=D)}function it(D){D!==0?(re(s.CULL_FACE),D!==P&&(D===1?s.cullFace(s.BACK):D===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ae(s.CULL_FACE),P=D}function Ie(D){D!==q&&(W&&s.lineWidth(D),q=D)}function Rt(D,ce,H){D?(re(s.POLYGON_OFFSET_FILL),(O!==ce||j!==H)&&(s.polygonOffset(ce,H),O=ce,j=H)):Ae(s.POLYGON_OFFSET_FILL)}function Ce(D){D?re(s.SCISSOR_TEST):Ae(s.SCISSOR_TEST)}function T(D){D===void 0&&(D=s.TEXTURE0+K-1),Q!==D&&(s.activeTexture(D),Q=D)}function x(D,ce,H){H===void 0&&(Q===null?H=s.TEXTURE0+K-1:H=Q);let Y=te[H];Y===void 0&&(Y={type:void 0,texture:void 0},te[H]=Y),(Y.type!==D||Y.texture!==ce)&&(Q!==H&&(s.activeTexture(H),Q=H),s.bindTexture(D,ce||de[D]),Y.type=D,Y.texture=ce)}function U(){const D=te[Q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ge(D){ut.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),ut.copy(D))}function ve(D){V.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),V.copy(D))}function st(D,ce){let H=l.get(ce);H===void 0&&(H=new WeakMap,l.set(ce,H));let Y=H.get(D);Y===void 0&&(Y=s.getUniformBlockIndex(ce,D.name),H.set(D,Y))}function $e(D,ce){const Y=l.get(ce).get(D);c.get(ce)!==Y&&(s.uniformBlockBinding(ce,Y,D.__bindingPointIndex),c.set(ce,Y))}function At(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,te={},d={},u=new WeakMap,f=[],m=null,b=!1,g=null,p=null,v=null,S=null,_=null,R=null,A=null,E=new Te(0,0,0),L=0,w=!1,y=null,P=null,q=null,O=null,j=null,ut.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Ae,bindFramebuffer:De,drawBuffers:He,useProgram:Dt,setBlending:I,setMaterial:Cn,setFlipSided:nt,setCullFace:it,setLineWidth:Ie,setPolygonOffset:Rt,setScissorTest:Ce,activeTexture:T,bindTexture:x,unbindTexture:U,compressedTexImage2D:$,compressedTexImage3D:Z,texImage2D:xe,texImage3D:Ue,updateUBOMapping:st,uniformBlockBinding:$e,texStorage2D:lt,texStorage3D:ie,texSubImage2D:X,texSubImage3D:Ee,compressedTexSubImage2D:ue,compressedTexSubImage3D:_e,scissor:Ge,viewport:ve,reset:At}}function G0(s,e,t,n,i,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,x){return f?new OffscreenCanvas(T,x):nr("canvas")}function b(T,x,U){let $=1;const Z=Ce(T);if((Z.width>U||Z.height>U)&&($=U/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const X=Math.floor($*Z.width),Ee=Math.floor($*Z.height);d===void 0&&(d=m(X,Ee));const ue=x?m(X,Ee):d;return ue.width=X,ue.height=Ee,ue.getContext("2d").drawImage(T,0,0,X,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+Ee+")."),ue}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){s.generateMipmap(T)}function v(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(T,x,U,$,Z=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let X=x;if(x===s.RED&&(U===s.FLOAT&&(X=s.R32F),U===s.HALF_FLOAT&&(X=s.R16F),U===s.UNSIGNED_BYTE&&(X=s.R8)),x===s.RED_INTEGER&&(U===s.UNSIGNED_BYTE&&(X=s.R8UI),U===s.UNSIGNED_SHORT&&(X=s.R16UI),U===s.UNSIGNED_INT&&(X=s.R32UI),U===s.BYTE&&(X=s.R8I),U===s.SHORT&&(X=s.R16I),U===s.INT&&(X=s.R32I)),x===s.RG&&(U===s.FLOAT&&(X=s.RG32F),U===s.HALF_FLOAT&&(X=s.RG16F),U===s.UNSIGNED_BYTE&&(X=s.RG8)),x===s.RG_INTEGER&&(U===s.UNSIGNED_BYTE&&(X=s.RG8UI),U===s.UNSIGNED_SHORT&&(X=s.RG16UI),U===s.UNSIGNED_INT&&(X=s.RG32UI),U===s.BYTE&&(X=s.RG8I),U===s.SHORT&&(X=s.RG16I),U===s.INT&&(X=s.RG32I)),x===s.RGB_INTEGER&&(U===s.UNSIGNED_BYTE&&(X=s.RGB8UI),U===s.UNSIGNED_SHORT&&(X=s.RGB16UI),U===s.UNSIGNED_INT&&(X=s.RGB32UI),U===s.BYTE&&(X=s.RGB8I),U===s.SHORT&&(X=s.RGB16I),U===s.INT&&(X=s.RGB32I)),x===s.RGBA_INTEGER&&(U===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),U===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),U===s.UNSIGNED_INT&&(X=s.RGBA32UI),U===s.BYTE&&(X=s.RGBA8I),U===s.SHORT&&(X=s.RGBA16I),U===s.INT&&(X=s.RGBA32I)),x===s.RGB&&U===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),x===s.RGBA){const Ee=Z?Nr:et.getTransfer($);U===s.FLOAT&&(X=s.RGBA32F),U===s.HALF_FLOAT&&(X=s.RGBA16F),U===s.UNSIGNED_BYTE&&(X=Ee===vt?s.SRGB8_ALPHA8:s.RGBA8),U===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),U===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function _(T,x){let U;return T?x===null||x===1014||x===1020?U=s.DEPTH24_STENCIL8:x===1015?U=s.DEPTH32F_STENCIL8:x===1012&&(U=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===1014||x===1020?U=s.DEPTH_COMPONENT24:x===1015?U=s.DEPTH_COMPONENT32F:x===1012&&(U=s.DEPTH_COMPONENT16),U}function R(T,x){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function A(T){const x=T.target;x.removeEventListener("dispose",A),L(x),x.isVideoTexture&&h.delete(x)}function E(T){const x=T.target;x.removeEventListener("dispose",E),y(x)}function L(T){const x=n.get(T);if(x.__webglInit===void 0)return;const U=T.source,$=u.get(U);if($){const Z=$[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&w(T),Object.keys($).length===0&&u.delete(U)}n.remove(T)}function w(T){const x=n.get(T);s.deleteTexture(x.__webglTexture);const U=T.source,$=u.get(U);delete $[x.__cacheKey],a.memory.textures--}function y(T){const x=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let Z=0;Z<x.__webglFramebuffer[$].length;Z++)s.deleteFramebuffer(x.__webglFramebuffer[$][Z]);else s.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)s.deleteFramebuffer(x.__webglFramebuffer[$]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const U=T.textures;for(let $=0,Z=U.length;$<Z;$++){const X=n.get(U[$]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(U[$])}n.remove(T)}let P=0;function q(){P=0}function O(){const T=P;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),P+=1,T}function j(T){const x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function K(T,x){const U=n.get(T);if(T.isVideoTexture&&Ie(T),T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){const $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(U,T,x);return}}t.bindTexture(s.TEXTURE_2D,U.__webglTexture,s.TEXTURE0+x)}function W(T,x){const U=n.get(T);if(T.version>0&&U.__version!==T.version){V(U,T,x);return}t.bindTexture(s.TEXTURE_2D_ARRAY,U.__webglTexture,s.TEXTURE0+x)}function z(T,x){const U=n.get(T);if(T.version>0&&U.__version!==T.version){V(U,T,x);return}t.bindTexture(s.TEXTURE_3D,U.__webglTexture,s.TEXTURE0+x)}function N(T,x){const U=n.get(T);if(T.version>0&&U.__version!==T.version){J(U,T,x);return}t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+x)}const Q={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},te={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},se={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function Pe(T,x){if(x.type===1015&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===1006||x.magFilter===1007||x.magFilter===1005||x.magFilter===1008||x.minFilter===1006||x.minFilter===1007||x.minFilter===1005||x.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,Q[x.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Q[x.wrapT]),(T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY)&&s.texParameteri(T,s.TEXTURE_WRAP_R,Q[x.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,te[x.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,te[x.minFilter]),x.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===1003||x.minFilter!==1005&&x.minFilter!==1008||x.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,i.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function ut(T,x){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",A));const $=x.source;let Z=u.get($);Z===void 0&&(Z={},u.set($,Z));const X=j(x);if(X!==T.__cacheKey){Z[X]===void 0&&(Z[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,U=!0),Z[X].usedTimes++;const Ee=Z[T.__cacheKey];Ee!==void 0&&(Z[T.__cacheKey].usedTimes--,Ee.usedTimes===0&&w(x)),T.__cacheKey=X,T.__webglTexture=Z[X].texture}return U}function V(T,x,U){let $=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&($=s.TEXTURE_3D);const Z=ut(T,x),X=x.source;t.bindTexture($,T.__webglTexture,s.TEXTURE0+U);const Ee=n.get(X);if(X.version!==Ee.__version||Z===!0){t.activeTexture(s.TEXTURE0+U);const ue=et.getPrimaries(et.workingColorSpace),_e=x.colorSpace===""?null:et.getPrimaries(x.colorSpace),lt=x.colorSpace===""||ue===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ie=b(x.image,!1,i.maxTextureSize);ie=Rt(x,ie);const xe=r.convert(x.format,x.colorSpace),Ue=r.convert(x.type);let Ge=S(x.internalFormat,xe,Ue,x.colorSpace,x.isVideoTexture);Pe($,x);let ve;const st=x.mipmaps,$e=x.isVideoTexture!==!0,At=Ee.__version===void 0||Z===!0,D=X.dataReady,ce=R(x,ie);if(x.isDepthTexture)Ge=_(x.format===1027,x.type),At&&($e?t.texStorage2D(s.TEXTURE_2D,1,Ge,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,Ge,ie.width,ie.height,0,xe,Ue,null));else if(x.isDataTexture)if(st.length>0){$e&&At&&t.texStorage2D(s.TEXTURE_2D,ce,Ge,st[0].width,st[0].height);for(let H=0,Y=st.length;H<Y;H++)ve=st[H],$e?D&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,ve.width,ve.height,xe,Ue,ve.data):t.texImage2D(s.TEXTURE_2D,H,Ge,ve.width,ve.height,0,xe,Ue,ve.data);x.generateMipmaps=!1}else $e?(At&&t.texStorage2D(s.TEXTURE_2D,ce,Ge,ie.width,ie.height),D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie.width,ie.height,xe,Ue,ie.data)):t.texImage2D(s.TEXTURE_2D,0,Ge,ie.width,ie.height,0,xe,Ue,ie.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){$e&&At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Ge,st[0].width,st[0].height,ie.depth);for(let H=0,Y=st.length;H<Y;H++)if(ve=st[H],x.format!==1023)if(xe!==null)if($e){if(D)if(x.layerUpdates.size>0){const pe=th(ve.width,ve.height,x.format,x.type);for(const fe of x.layerUpdates){const Xe=ve.data.subarray(fe*pe/ve.data.BYTES_PER_ELEMENT,(fe+1)*pe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,fe,ve.width,ve.height,1,xe,Xe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ve.width,ve.height,ie.depth,xe,ve.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,H,Ge,ve.width,ve.height,ie.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?D&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,H,0,0,0,ve.width,ve.height,ie.depth,xe,Ue,ve.data):t.texImage3D(s.TEXTURE_2D_ARRAY,H,Ge,ve.width,ve.height,ie.depth,0,xe,Ue,ve.data)}else{$e&&At&&t.texStorage2D(s.TEXTURE_2D,ce,Ge,st[0].width,st[0].height);for(let H=0,Y=st.length;H<Y;H++)ve=st[H],x.format!==1023?xe!==null?$e?D&&t.compressedTexSubImage2D(s.TEXTURE_2D,H,0,0,ve.width,ve.height,xe,ve.data):t.compressedTexImage2D(s.TEXTURE_2D,H,Ge,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?D&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,ve.width,ve.height,xe,Ue,ve.data):t.texImage2D(s.TEXTURE_2D,H,Ge,ve.width,ve.height,0,xe,Ue,ve.data)}else if(x.isDataArrayTexture)if($e){if(At&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ce,Ge,ie.width,ie.height,ie.depth),D)if(x.layerUpdates.size>0){const H=th(ie.width,ie.height,x.format,x.type);for(const Y of x.layerUpdates){const pe=ie.data.subarray(Y*H/ie.data.BYTES_PER_ELEMENT,(Y+1)*H/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Y,ie.width,ie.height,1,xe,Ue,pe)}x.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,xe,Ue,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ge,ie.width,ie.height,ie.depth,0,xe,Ue,ie.data);else if(x.isData3DTexture)$e?(At&&t.texStorage3D(s.TEXTURE_3D,ce,Ge,ie.width,ie.height,ie.depth),D&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,xe,Ue,ie.data)):t.texImage3D(s.TEXTURE_3D,0,Ge,ie.width,ie.height,ie.depth,0,xe,Ue,ie.data);else if(x.isFramebufferTexture){if(At)if($e)t.texStorage2D(s.TEXTURE_2D,ce,Ge,ie.width,ie.height);else{let H=ie.width,Y=ie.height;for(let pe=0;pe<ce;pe++)t.texImage2D(s.TEXTURE_2D,pe,Ge,H,Y,0,xe,Ue,null),H>>=1,Y>>=1}}else if(st.length>0){if($e&&At){const H=Ce(st[0]);t.texStorage2D(s.TEXTURE_2D,ce,Ge,H.width,H.height)}for(let H=0,Y=st.length;H<Y;H++)ve=st[H],$e?D&&t.texSubImage2D(s.TEXTURE_2D,H,0,0,xe,Ue,ve):t.texImage2D(s.TEXTURE_2D,H,Ge,xe,Ue,ve);x.generateMipmaps=!1}else if($e){if(At){const H=Ce(ie);t.texStorage2D(s.TEXTURE_2D,ce,Ge,H.width,H.height)}D&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe,Ue,ie)}else t.texImage2D(s.TEXTURE_2D,0,Ge,xe,Ue,ie);g(x)&&p($),Ee.__version=X.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function J(T,x,U){if(x.image.length!==6)return;const $=ut(T,x),Z=x.source;t.bindTexture(s.TEXTURE_CUBE_MAP,T.__webglTexture,s.TEXTURE0+U);const X=n.get(Z);if(Z.version!==X.__version||$===!0){t.activeTexture(s.TEXTURE0+U);const Ee=et.getPrimaries(et.workingColorSpace),ue=x.colorSpace===""?null:et.getPrimaries(x.colorSpace),_e=x.colorSpace===""||Ee===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const lt=x.isCompressedTexture||x.image[0].isCompressedTexture,ie=x.image[0]&&x.image[0].isDataTexture,xe=[];for(let Y=0;Y<6;Y++)!lt&&!ie?xe[Y]=b(x.image[Y],!0,i.maxCubemapSize):xe[Y]=ie?x.image[Y].image:x.image[Y],xe[Y]=Rt(x,xe[Y]);const Ue=xe[0],Ge=r.convert(x.format,x.colorSpace),ve=r.convert(x.type),st=S(x.internalFormat,Ge,ve,x.colorSpace),$e=x.isVideoTexture!==!0,At=X.__version===void 0||$===!0,D=Z.dataReady;let ce=R(x,Ue);Pe(s.TEXTURE_CUBE_MAP,x);let H;if(lt){$e&&At&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,st,Ue.width,Ue.height);for(let Y=0;Y<6;Y++){H=xe[Y].mipmaps;for(let pe=0;pe<H.length;pe++){const fe=H[pe];x.format!==1023?Ge!==null?$e?D&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,0,0,fe.width,fe.height,Ge,fe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,st,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,0,0,fe.width,fe.height,Ge,ve,fe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe,st,fe.width,fe.height,0,Ge,ve,fe.data)}}}else{if(H=x.mipmaps,$e&&At){H.length>0&&ce++;const Y=Ce(xe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ce,st,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(ie){$e?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,xe[Y].width,xe[Y].height,Ge,ve,xe[Y].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,st,xe[Y].width,xe[Y].height,0,Ge,ve,xe[Y].data);for(let pe=0;pe<H.length;pe++){const Xe=H[pe].image[Y].image;$e?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,0,0,Xe.width,Xe.height,Ge,ve,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,st,Xe.width,Xe.height,0,Ge,ve,Xe.data)}}else{$e?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ge,ve,xe[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,st,Ge,ve,xe[Y]);for(let pe=0;pe<H.length;pe++){const fe=H[pe];$e?D&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,0,0,Ge,ve,fe.image[Y]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,pe+1,st,Ge,ve,fe.image[Y])}}}g(x)&&p(s.TEXTURE_CUBE_MAP),X.__version=Z.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function de(T,x,U,$,Z,X){const Ee=r.convert(U.format,U.colorSpace),ue=r.convert(U.type),_e=S(U.internalFormat,Ee,ue,U.colorSpace),lt=n.get(x),ie=n.get(U);if(ie.__renderTarget=x,!lt.__hasExternalTextures){const xe=Math.max(1,x.width>>X),Ue=Math.max(1,x.height>>X);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,X,_e,xe,Ue,x.depth,0,Ee,ue,null):t.texImage2D(Z,X,_e,xe,Ue,0,Ee,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),it(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Z,ie.__webglTexture,0,nt(x)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Z,ie.__webglTexture,X),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(T,x,U){if(s.bindRenderbuffer(s.RENDERBUFFER,T),x.depthBuffer){const $=x.depthTexture,Z=$&&$.isDepthTexture?$.type:null,X=_(x.stencilBuffer,Z),Ee=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=nt(x);it(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue,X,x.width,x.height):U?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,X,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,X,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,T)}else{const $=x.textures;for(let Z=0;Z<$.length;Z++){const X=$[Z],Ee=r.convert(X.format,X.colorSpace),ue=r.convert(X.type),_e=S(X.internalFormat,Ee,ue,X.colorSpace),lt=nt(x);U&&it(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,_e,x.width,x.height):it(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,_e,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,_e,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(x.depthTexture);$.__renderTarget=x,(!$.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const Z=$.__webglTexture,X=nt(x);if(x.depthTexture.format===1026)it(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(x.depthTexture.format===1027)it(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function De(T){const x=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){const $=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),$){const Z=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),x.__depthDisposeCallback=Z}x.__boundDepthTexture=$}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Ae(x.__webglFramebuffer,T)}else if(U){x.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[$]),x.__webglDepthbuffer[$]===void 0)x.__webglDepthbuffer[$]=s.createRenderbuffer(),re(x.__webglDepthbuffer[$],T,!1);else{const Z=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,X)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),re(x.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,Z)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function He(T,x,U){const $=n.get(T);x!==void 0&&de($.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),U!==void 0&&De(T)}function Dt(T){const x=T.texture,U=n.get(T),$=n.get(x);T.addEventListener("dispose",E);const Z=T.textures,X=T.isWebGLCubeRenderTarget===!0,Ee=Z.length>1;if(Ee||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=x.version,a.memory.textures++),X){U.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer[ue]=[];for(let _e=0;_e<x.mipmaps.length;_e++)U.__webglFramebuffer[ue][_e]=s.createFramebuffer()}else U.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer=[];for(let ue=0;ue<x.mipmaps.length;ue++)U.__webglFramebuffer[ue]=s.createFramebuffer()}else U.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let ue=0,_e=Z.length;ue<_e;ue++){const lt=n.get(Z[ue]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&it(T)===!1){U.__webglMultisampledFramebuffer=s.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ue=0;ue<Z.length;ue++){const _e=Z[ue];U.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,U.__webglColorRenderbuffer[ue]);const lt=r.convert(_e.format,_e.colorSpace),ie=r.convert(_e.type),xe=S(_e.internalFormat,lt,ie,_e.colorSpace,T.isXRRenderTarget===!0),Ue=nt(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,xe,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,U.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=s.createRenderbuffer(),re(U.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Pe(s.TEXTURE_CUBE_MAP,x);for(let ue=0;ue<6;ue++)if(x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)de(U.__webglFramebuffer[ue][_e],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e);else de(U.__webglFramebuffer[ue],T,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);g(x)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let ue=0,_e=Z.length;ue<_e;ue++){const lt=Z[ue],ie=n.get(lt);t.bindTexture(s.TEXTURE_2D,ie.__webglTexture),Pe(s.TEXTURE_2D,lt),de(U.__webglFramebuffer,T,lt,s.COLOR_ATTACHMENT0+ue,s.TEXTURE_2D,0),g(lt)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ue=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,$.__webglTexture),Pe(ue,x),x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)de(U.__webglFramebuffer[_e],T,x,s.COLOR_ATTACHMENT0,ue,_e);else de(U.__webglFramebuffer,T,x,s.COLOR_ATTACHMENT0,ue,0);g(x)&&p(ue),t.unbindTexture()}T.depthBuffer&&De(T)}function ct(T){const x=T.textures;for(let U=0,$=x.length;U<$;U++){const Z=x[U];if(g(Z)){const X=v(T),Ee=n.get(Z).__webglTexture;t.bindTexture(X,Ee),p(X),t.unbindTexture()}}}const Nt=[],I=[];function Cn(T){if(T.samples>0){if(it(T)===!1){const x=T.textures,U=T.width,$=T.height;let Z=s.COLOR_BUFFER_BIT;const X=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(T),ue=x.length>1;if(ue)for(let _e=0;_e<x.length;_e++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let _e=0;_e<x.length;_e++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const lt=n.get(x[_e]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,lt,0)}s.blitFramebuffer(0,0,U,$,0,0,U,$,Z,s.NEAREST),c===!0&&(Nt.length=0,I.length=0,Nt.push(s.COLOR_ATTACHMENT0+_e),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Nt.push(X),I.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let _e=0;_e<x.length;_e++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const lt=n.get(x[_e]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_e,s.TEXTURE_2D,lt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const x=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function nt(T){return Math.min(i.maxSamples,T.samples)}function it(T){const x=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ie(T){const x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Rt(T,x){const U=T.colorSpace,$=T.format,Z=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==on&&U!==""&&(et.getTransfer(U)===vt?($!==1023||Z!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),x}function Ce(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=q,this.setTexture2D=K,this.setTexture2DArray=W,this.setTexture3D=z,this.setTextureCube=N,this.rebindTextures=He,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=Cn,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=de,this.useMultisampledRTT=it}function V0(s,e){function t(n,i=""){let r;const a=et.getTransfer(i);if(n===1009)return s.UNSIGNED_BYTE;if(n===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return s.BYTE;if(n===1011)return s.SHORT;if(n===1012)return s.UNSIGNED_SHORT;if(n===1013)return s.INT;if(n===1014)return s.UNSIGNED_INT;if(n===1015)return s.FLOAT;if(n===1016)return s.HALF_FLOAT;if(n===1021)return s.ALPHA;if(n===1022)return s.RGB;if(n===1023)return s.RGBA;if(n===1024)return s.LUMINANCE;if(n===1025)return s.LUMINANCE_ALPHA;if(n===1026)return s.DEPTH_COMPONENT;if(n===1027)return s.DEPTH_STENCIL;if(n===1028)return s.RED;if(n===1029)return s.RED_INTEGER;if(n===1030)return s.RG;if(n===1031)return s.RG_INTEGER;if(n===1033)return s.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const H0={type:"move"};class ec{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const b of e.hand.values()){const g=t.getJointPose(b,n),p=this._getHandJoint(l,b);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const W0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j0=`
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

}`;class q0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ht,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Bt({vertexShader:W0,fragmentShader:j0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class X0 extends Fi{constructor(e,t){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null;const b=new q0,g=t.getContextAttributes();let p=null,v=null;const S=[],_=[],R=new Ne;let A=null;const E=new ln;E.viewport=new pt;const L=new ln;L.viewport=new pt;const w=[E,L],y=new kf;let P=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let J=S[V];return J===void 0&&(J=new ec,S[V]=J),J.getTargetRaySpace()},this.getControllerGrip=function(V){let J=S[V];return J===void 0&&(J=new ec,S[V]=J),J.getGripSpace()},this.getHand=function(V){let J=S[V];return J===void 0&&(J=new ec,S[V]=J),J.getHandSpace()};function O(V){const J=_.indexOf(V.inputSource);if(J===-1)return;const de=S[J];de!==void 0&&(de.update(V.inputSource,V.frame,l||a),de.dispatchEvent({type:V.type,data:V.inputSource}))}function j(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",K);for(let V=0;V<S.length;V++){const J=_[V];J!==null&&(_[V]=null,S[V].disconnect(J))}P=null,q=null,b.reset(),e.setRenderTarget(p),f=null,u=null,d=null,i=null,v=null,ut.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",j),i.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let de=null,re=null,Ae=null;g.depth&&(Ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=g.stencil?1027:1026,re=g.stencil?1020:1014);const De={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};d=new XRWebGLBinding(i,t),u=d.createProjectionLayer(De),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new Sn(u.textureWidth,u.textureHeight,{format:1023,type:1009,depthTexture:new Uo(u.textureWidth,u.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const de={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Sn(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ut.setContext(i),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function K(V){for(let J=0;J<V.removed.length;J++){const de=V.removed[J],re=_.indexOf(de);re>=0&&(_[re]=null,S[re].disconnect(de))}for(let J=0;J<V.added.length;J++){const de=V.added[J];let re=_.indexOf(de);if(re===-1){for(let De=0;De<S.length;De++)if(De>=_.length){_.push(de),re=De;break}else if(_[De]===null){_[De]=de,re=De;break}if(re===-1)break}const Ae=S[re];Ae&&Ae.connect(de)}}const W=new C,z=new C;function N(V,J,de){W.setFromMatrixPosition(J.matrixWorld),z.setFromMatrixPosition(de.matrixWorld);const re=W.distanceTo(z),Ae=J.projectionMatrix.elements,De=de.projectionMatrix.elements,He=Ae[14]/(Ae[10]-1),Dt=Ae[14]/(Ae[10]+1),ct=(Ae[9]+1)/Ae[5],Nt=(Ae[9]-1)/Ae[5],I=(Ae[8]-1)/Ae[0],Cn=(De[8]+1)/De[0],nt=He*I,it=He*Cn,Ie=re/(-I+Cn),Rt=Ie*-I;if(J.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Rt),V.translateZ(Ie),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Ae[10]===-1)V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Ce=He+Ie,T=Dt+Ie,x=nt-Rt,U=it+(re-Rt),$=ct*Dt/T*Ce,Z=Nt*Dt/T*Ce;V.projectionMatrix.makePerspective(x,U,$,Z,Ce,T),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Q(V,J){J===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(J.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let J=V.near,de=V.far;b.texture!==null&&(b.depthNear>0&&(J=b.depthNear),b.depthFar>0&&(de=b.depthFar)),y.near=L.near=E.near=J,y.far=L.far=E.far=de,(P!==y.near||q!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,q=y.far),E.layers.mask=V.layers.mask|2,L.layers.mask=V.layers.mask|4,y.layers.mask=E.layers.mask|L.layers.mask;const re=V.parent,Ae=y.cameras;Q(y,re);for(let De=0;De<Ae.length;De++)Q(Ae[De],re);Ae.length===2?N(y,E,L):y.projectionMatrix.copy(E.projectionMatrix),te(V,y,re)};function te(V,J,de){de===null?V.matrix.copy(J.matrixWorld):(V.matrix.copy(de.matrixWorld),V.matrix.invert(),V.matrix.multiply(J.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(J.projectionMatrix),V.projectionMatrixInverse.copy(J.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=os*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(V){c=V,u!==null&&(u.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(y)};let se=null;function Pe(V,J){if(h=J.getViewerPose(l||a),m=J,h!==null){const de=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let re=!1;de.length!==y.cameras.length&&(y.cameras.length=0,re=!0);for(let De=0;De<de.length;De++){const He=de[De];let Dt=null;if(f!==null)Dt=f.getViewport(He);else{const Nt=d.getViewSubImage(u,He);Dt=Nt.viewport,De===0&&(e.setRenderTargetTextures(v,Nt.colorTexture,u.ignoreDepthValues?void 0:Nt.depthStencilTexture),e.setRenderTarget(v))}let ct=w[De];ct===void 0&&(ct=new ln,ct.layers.enable(De),ct.viewport=new pt,w[De]=ct),ct.matrix.fromArray(He.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(He.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),De===0&&(y.matrix.copy(ct.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),re===!0&&y.cameras.push(ct)}const Ae=i.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){const De=d.getDepthInformation(de[0]);De&&De.isValid&&De.texture&&b.init(e,De,i.renderState)}}for(let de=0;de<S.length;de++){const re=_[de],Ae=S[de];re!==null&&Ae!==void 0&&Ae.update(re,J,l||a)}se&&se(V,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const ut=new nh;ut.setAnimationLoop(Pe),this.setAnimationLoop=function(V){se=V},this.dispose=function(){}}}const Wi=new qn,K0=new Le;function $0(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,xl(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),b(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,v,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===1&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===1&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=e.get(p),S=v.envMap,_=v.envMapRotation;S&&(g.envMap.value=S,Wi.copy(_),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),g.envMapRotation.value.setFromMatrix4(K0.makeRotationFromEuler(Wi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function b(g,p){const v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Y0(s,e,t,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){const _=S.program;n.uniformBlockBinding(v,_)}function l(v,S){let _=i[v.id];_===void 0&&(m(v),_=h(v),i[v.id]=_,v.addEventListener("dispose",g));const R=S.program;n.updateUBOMapping(v,R);const A=e.render.frame;r[v.id]!==A&&(u(v),r[v.id]=A)}function h(v){const S=d();v.__bindingPointIndex=S;const _=s.createBuffer(),R=v.__size,A=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,R,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,_),_}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){const S=i[v.id],_=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,E=_.length;A<E;A++){const L=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,y=L.length;w<y;w++){const P=L[w];if(f(P,A,w,R)===!0){const q=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let j=0;for(let K=0;K<O.length;K++){const W=O[K],z=b(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,q+j,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,j),j+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,q,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,S,_,R){const A=v.value,E=S+"_"+_;if(R[E]===void 0)return typeof A=="number"||typeof A=="boolean"?R[E]=A:R[E]=A.clone(),!0;{const L=R[E];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return R[E]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(v){const S=v.uniforms;let _=0;const R=16;for(let E=0,L=S.length;E<L;E++){const w=Array.isArray(S[E])?S[E]:[S[E]];for(let y=0,P=w.length;y<P;y++){const q=w[y],O=Array.isArray(q.value)?q.value:[q.value];for(let j=0,K=O.length;j<K;j++){const W=O[j],z=b(W),N=_%R,Q=N%z.boundary,te=N+Q;_+=Q,te!==0&&R-te<z.storage&&(_+=R-te),q.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=_,_+=z.storage}}}const A=_%R;return A>0&&(_+=R-A),v.__size=_,v.__cache={},this}function b(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function g(v){const S=v.target;S.removeEventListener("dispose",g);const _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Z0{constructor(e={}){const{canvas:t=Du(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),b=new Int32Array(4);let g=null,p=null;const v=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=0,this.toneMappingExposure=1;const _=this;let R=!1,A=0,E=0,L=null,w=-1,y=null;const P=new pt,q=new pt;let O=null;const j=new Te(0);let K=0,W=t.width,z=t.height,N=1,Q=null,te=null;const se=new pt(0,0,W,z),Pe=new pt(0,0,W,z);let ut=!1;const V=new Do;let J=!1,de=!1;this.transmissionResolutionScale=1;const re=new Le,Ae=new Le,De=new C,He=new pt,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ct=!1;function Nt(){return L===null?N:1}let I=n;function Cn(M,F){return t.getContext(M,F)}try{const M={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r172"),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",fe,!1),I===null){const F="webgl2";if(I=Cn(F,M),I===null)throw Cn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let nt,it,Ie,Rt,Ce,T,x,U,$,Z,X,Ee,ue,_e,lt,ie,xe,Ue,Ge,ve,st,$e,At,D;function ce(){nt=new ag(I),nt.init(),$e=new V0(I,nt),it=new eg(I,nt,e,$e),Ie=new z0(I,nt),it.reverseDepthBuffer&&u&&Ie.buffers.depth.setReversed(!0),Rt=new lg(I),Ce=new A0,T=new G0(I,nt,Ie,Ce,it,$e,Rt),x=new ng(_),U=new rg(_),$=new Yf(I),At=new Qm(I,$),Z=new og(I,$,Rt,At),X=new dg(I,Z,$,Rt),Ge=new hg(I,it,T),ie=new tg(Ce),Ee=new E0(_,x,U,nt,it,At,ie),ue=new $0(_,Ce),_e=new C0,lt=new k0(nt),Ue=new Zm(_,x,U,Ie,X,f,c),xe=new O0(_,X,it),D=new Y0(I,Rt,it,Ie),ve=new Jm(I,nt,Rt),st=new cg(I,nt,Rt),Rt.programs=Ee.programs,_.capabilities=it,_.extensions=nt,_.properties=Ce,_.renderLists=_e,_.shadowMap=xe,_.state=Ie,_.info=Rt}ce();const H=new X0(_,I);this.xr=H,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const M=nt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=nt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(M){M!==void 0&&(N=M,this.setSize(W,z,!1))},this.getSize=function(M){return M.set(W,z)},this.setSize=function(M,F,B=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=M,z=F,t.width=Math.floor(M*N),t.height=Math.floor(F*N),B===!0&&(t.style.width=M+"px",t.style.height=F+"px"),this.setViewport(0,0,M,F)},this.getDrawingBufferSize=function(M){return M.set(W*N,z*N).floor()},this.setDrawingBufferSize=function(M,F,B){W=M,z=F,N=B,t.width=Math.floor(M*B),t.height=Math.floor(F*B),this.setViewport(0,0,M,F)},this.getCurrentViewport=function(M){return M.copy(P)},this.getViewport=function(M){return M.copy(se)},this.setViewport=function(M,F,B,G){M.isVector4?se.set(M.x,M.y,M.z,M.w):se.set(M,F,B,G),Ie.viewport(P.copy(se).multiplyScalar(N).round())},this.getScissor=function(M){return M.copy(Pe)},this.setScissor=function(M,F,B,G){M.isVector4?Pe.set(M.x,M.y,M.z,M.w):Pe.set(M,F,B,G),Ie.scissor(q.copy(Pe).multiplyScalar(N).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(M){Ie.setScissorTest(ut=M)},this.setOpaqueSort=function(M){Q=M},this.setTransparentSort=function(M){te=M},this.getClearColor=function(M){return M.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(M=!0,F=!0,B=!0){let G=0;if(M){let k=!1;if(L!==null){const ne=L.texture.format;k=ne===1033||ne===1031||ne===1029}if(k){const ne=L.texture.type,le=ne===1009||ne===1014||ne===1012||ne===1020||ne===1017||ne===1018,be=Ue.getClearColor(),ye=Ue.getClearAlpha(),Ve=be.r,We=be.g,Fe=be.b;le?(m[0]=Ve,m[1]=We,m[2]=Fe,m[3]=ye,I.clearBufferuiv(I.COLOR,0,m)):(b[0]=Ve,b[1]=We,b[2]=Fe,b[3]=ye,I.clearBufferiv(I.COLOR,0,b))}else G|=I.COLOR_BUFFER_BIT}F&&(G|=I.DEPTH_BUFFER_BIT),B&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Ue.dispose(),_e.dispose(),lt.dispose(),Ce.dispose(),x.dispose(),U.dispose(),X.dispose(),At.dispose(),D.dispose(),Ee.dispose(),H.dispose(),H.removeEventListener("sessionstart",lu),H.removeEventListener("sessionend",hu),ss.stop()};function Y(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const M=Rt.autoReset,F=xe.enabled,B=xe.autoUpdate,G=xe.needsUpdate,k=xe.type;ce(),Rt.autoReset=M,xe.enabled=F,xe.autoUpdate=B,xe.needsUpdate=G,xe.type=k}function fe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Xe(M){const F=M.target;F.removeEventListener("dispose",Xe),Ft(F)}function Ft(M){an(M),Ce.remove(M)}function an(M){const F=Ce.get(M).programs;F!==void 0&&(F.forEach(function(B){Ee.releaseProgram(B)}),M.isShaderMaterial&&Ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,F,B,G,k,ne){F===null&&(F=Dt);const le=k.isMesh&&k.matrixWorld.determinant()<0,be=Yx(M,F,B,G,k);Ie.setMaterial(G,le);let ye=B.index,Ve=1;if(G.wireframe===!0){if(ye=Z.getWireframeAttribute(B),ye===void 0)return;Ve=2}const We=B.drawRange,Fe=B.attributes.position;let ht=We.start*Ve,_t=(We.start+We.count)*Ve;ne!==null&&(ht=Math.max(ht,ne.start*Ve),_t=Math.min(_t,(ne.start+ne.count)*Ve)),ye!==null?(ht=Math.max(ht,0),_t=Math.min(_t,ye.count)):Fe!=null&&(ht=Math.max(ht,0),_t=Math.min(_t,Fe.count));const Vt=_t-ht;if(Vt<0||Vt===1/0)return;At.setup(k,G,be,B,ye);let kt,ft=ve;if(ye!==null&&(kt=$.get(ye),ft=st,ft.setIndex(kt)),k.isMesh)G.wireframe===!0?(Ie.setLineWidth(G.wireframeLinewidth*Nt()),ft.setMode(I.LINES)):ft.setMode(I.TRIANGLES);else if(k.isLine){let ke=G.linewidth;ke===void 0&&(ke=1),Ie.setLineWidth(ke*Nt()),k.isLineSegments?ft.setMode(I.LINES):k.isLineLoop?ft.setMode(I.LINE_LOOP):ft.setMode(I.LINE_STRIP)}else k.isPoints?ft.setMode(I.POINTS):k.isSprite&&ft.setMode(I.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ft.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ft.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const ke=k._multiDrawStarts,nn=k._multiDrawCounts,xt=k._multiDrawCount,jn=ye?$.get(ye).bytesPerElement:1,Qs=Ce.get(G).currentProgram.getUniforms();for(let Mn=0;Mn<xt;Mn++)Qs.setValue(I,"_gl_DrawID",Mn),ft.render(ke[Mn]/jn,nn[Mn])}else if(k.isInstancedMesh)ft.renderInstances(ht,Vt,k.count);else if(B.isInstancedBufferGeometry){const ke=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,nn=Math.min(B.instanceCount,ke);ft.renderInstances(ht,Vt,nn)}else ft.render(ht,Vt)};function wt(M,F,B){M.transparent===!0&&M.side===2&&M.forceSinglePass===!1?(M.side=1,M.needsUpdate=!0,ao(M,F,B),M.side=0,M.needsUpdate=!0,ao(M,F,B),M.side=2):ao(M,F,B)}this.compile=function(M,F,B=null){B===null&&(B=M),p=lt.get(B),p.init(F),S.push(p),B.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),M!==B&&M.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const G=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ne=k.material;if(ne)if(Array.isArray(ne))for(let le=0;le<ne.length;le++){const be=ne[le];wt(be,B,k),G.add(be)}else wt(ne,B,k),G.add(ne)}),S.pop(),p=null,G},this.compileAsync=function(M,F,B=null){const G=this.compile(M,F,B);return new Promise(k=>{function ne(){if(G.forEach(function(le){Ce.get(le).currentProgram.isReady()&&G.delete(le)}),G.size===0){k(M);return}setTimeout(ne,10)}nt.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Wn=null;function bi(M){Wn&&Wn(M)}function lu(){ss.stop()}function hu(){ss.start()}const ss=new nh;ss.setAnimationLoop(bi),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(M){Wn=M,H.setAnimationLoop(M),M===null?ss.stop():ss.start()},H.addEventListener("sessionstart",lu),H.addEventListener("sessionend",hu),this.render=function(M,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(F),F=H.getCamera()),M.isScene===!0&&M.onBeforeRender(_,M,F,L),p=lt.get(M,S.length),p.init(F),S.push(p),Ae.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),V.setFromProjectionMatrix(Ae),de=this.localClippingEnabled,J=ie.init(this.clippingPlanes,de),g=_e.get(M,v.length),g.init(),v.push(g),H.enabled===!0&&H.isPresenting===!0){const ne=_.xr.getDepthSensingMesh();ne!==null&&qc(ne,F,-1/0,_.sortObjects)}qc(M,F,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Q,te),ct=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,ct&&Ue.addToRenderList(g,M),this.info.render.frame++,J===!0&&ie.beginShadows();const B=p.state.shadowsArray;xe.render(B,M,F),J===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,k=g.transmissive;if(p.setupLights(),F.isArrayCamera){const ne=F.cameras;if(k.length>0)for(let le=0,be=ne.length;le<be;le++){const ye=ne[le];uu(G,k,M,ye)}ct&&Ue.render(M);for(let le=0,be=ne.length;le<be;le++){const ye=ne[le];du(g,M,ye,ye.viewport)}}else k.length>0&&uu(G,k,M,F),ct&&Ue.render(M),du(g,M,F);L!==null&&E===0&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(_,M,F),At.resetDefaultState(),w=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],J===!0&&ie.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function qc(M,F,B,G){if(M.visible===!1)return;if(M.layers.test(F.layers)){if(M.isGroup)B=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(F);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||V.intersectsSprite(M)){G&&He.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ae);const le=X.update(M),be=M.material;be.visible&&g.push(M,le,be,B,He.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||V.intersectsObject(M))){const le=X.update(M),be=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),He.copy(M.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),He.copy(le.boundingSphere.center)),He.applyMatrix4(M.matrixWorld).applyMatrix4(Ae)),Array.isArray(be)){const ye=le.groups;for(let Ve=0,We=ye.length;Ve<We;Ve++){const Fe=ye[Ve],ht=be[Fe.materialIndex];ht&&ht.visible&&g.push(M,le,ht,B,He.z,Fe)}}else be.visible&&g.push(M,le,be,B,He.z,null)}}const ne=M.children;for(let le=0,be=ne.length;le<be;le++)qc(ne[le],F,B,G)}function du(M,F,B,G){const k=M.opaque,ne=M.transmissive,le=M.transparent;p.setupLightsView(B),J===!0&&ie.setGlobalState(_.clippingPlanes,B),G&&Ie.viewport(P.copy(G)),k.length>0&&ro(k,F,B),ne.length>0&&ro(ne,F,B),le.length>0&&ro(le,F,B),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function uu(M,F,B,G){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Sn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const ne=p.state.transmissionRenderTarget[G.id],le=G.viewport||P;ne.setSize(le.z*_.transmissionResolutionScale,le.w*_.transmissionResolutionScale);const be=_.getRenderTarget();_.setRenderTarget(ne),_.getClearColor(j),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),ct&&Ue.render(B);const ye=_.toneMapping;_.toneMapping=0;const Ve=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),J===!0&&ie.setGlobalState(_.clippingPlanes,G),ro(M,B,G),T.updateMultisampleRenderTarget(ne),T.updateRenderTargetMipmap(ne),nt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Fe=0,ht=F.length;Fe<ht;Fe++){const _t=F[Fe],Vt=_t.object,kt=_t.geometry,ft=_t.material,ke=_t.group;if(ft.side===2&&Vt.layers.test(G.layers)){const nn=ft.side;ft.side=1,ft.needsUpdate=!0,fu(Vt,B,G,kt,ft,ke),ft.side=nn,ft.needsUpdate=!0,We=!0}}We===!0&&(T.updateMultisampleRenderTarget(ne),T.updateRenderTargetMipmap(ne))}_.setRenderTarget(be),_.setClearColor(j,K),Ve!==void 0&&(G.viewport=Ve),_.toneMapping=ye}function ro(M,F,B){const G=F.isScene===!0?F.overrideMaterial:null;for(let k=0,ne=M.length;k<ne;k++){const le=M[k],be=le.object,ye=le.geometry,Ve=G===null?le.material:G,We=le.group;be.layers.test(B.layers)&&fu(be,F,B,ye,Ve,We)}}function fu(M,F,B,G,k,ne){M.onBeforeRender(_,F,B,G,k,ne),M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(_,F,B,G,M,ne),k.transparent===!0&&k.side===2&&k.forceSinglePass===!1?(k.side=1,k.needsUpdate=!0,_.renderBufferDirect(B,F,G,k,M,ne),k.side=0,k.needsUpdate=!0,_.renderBufferDirect(B,F,G,k,M,ne),k.side=2):_.renderBufferDirect(B,F,G,k,M,ne),M.onAfterRender(_,F,B,G,k,ne)}function ao(M,F,B){F.isScene!==!0&&(F=Dt);const G=Ce.get(M),k=p.state.lights,ne=p.state.shadowsArray,le=k.state.version,be=Ee.getParameters(M,k.state,ne,F,B),ye=Ee.getProgramCacheKey(be);let Ve=G.programs;G.environment=M.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(M.isMeshStandardMaterial?U:x).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?F.environmentRotation:M.envMapRotation,Ve===void 0&&(M.addEventListener("dispose",Xe),Ve=new Map,G.programs=Ve);let We=Ve.get(ye);if(We!==void 0){if(G.currentProgram===We&&G.lightsStateVersion===le)return mu(M,be),We}else be.uniforms=Ee.getUniforms(M),M.onBeforeCompile(be,_),We=Ee.acquireProgram(be,ye),Ve.set(ye,We),G.uniforms=be.uniforms;const Fe=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Fe.clippingPlanes=ie.uniform),mu(M,be),G.needsLights=Qx(M),G.lightsStateVersion=le,G.needsLights&&(Fe.ambientLightColor.value=k.state.ambient,Fe.lightProbe.value=k.state.probe,Fe.directionalLights.value=k.state.directional,Fe.directionalLightShadows.value=k.state.directionalShadow,Fe.spotLights.value=k.state.spot,Fe.spotLightShadows.value=k.state.spotShadow,Fe.rectAreaLights.value=k.state.rectArea,Fe.ltc_1.value=k.state.rectAreaLTC1,Fe.ltc_2.value=k.state.rectAreaLTC2,Fe.pointLights.value=k.state.point,Fe.pointLightShadows.value=k.state.pointShadow,Fe.hemisphereLights.value=k.state.hemi,Fe.directionalShadowMap.value=k.state.directionalShadowMap,Fe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Fe.spotShadowMap.value=k.state.spotShadowMap,Fe.spotLightMatrix.value=k.state.spotLightMatrix,Fe.spotLightMap.value=k.state.spotLightMap,Fe.pointShadowMap.value=k.state.pointShadowMap,Fe.pointShadowMatrix.value=k.state.pointShadowMatrix),G.currentProgram=We,G.uniformsList=null,We}function pu(M){if(M.uniformsList===null){const F=M.currentProgram.getUniforms();M.uniformsList=xa.seqWithValue(F.seq,M.uniforms)}return M.uniformsList}function mu(M,F){const B=Ce.get(M);B.outputColorSpace=F.outputColorSpace,B.batching=F.batching,B.batchingColor=F.batchingColor,B.instancing=F.instancing,B.instancingColor=F.instancingColor,B.instancingMorph=F.instancingMorph,B.skinning=F.skinning,B.morphTargets=F.morphTargets,B.morphNormals=F.morphNormals,B.morphColors=F.morphColors,B.morphTargetsCount=F.morphTargetsCount,B.numClippingPlanes=F.numClippingPlanes,B.numIntersection=F.numClipIntersection,B.vertexAlphas=F.vertexAlphas,B.vertexTangents=F.vertexTangents,B.toneMapping=F.toneMapping}function Yx(M,F,B,G,k){F.isScene!==!0&&(F=Dt),T.resetTextureUnits();const ne=F.fog,le=G.isMeshStandardMaterial?F.environment:null,be=L===null?_.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:on,ye=(G.isMeshStandardMaterial?U:x).get(G.envMap||le),Ve=G.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,We=!!B.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Fe=!!B.morphAttributes.position,ht=!!B.morphAttributes.normal,_t=!!B.morphAttributes.color;let Vt=0;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Vt=_.toneMapping);const kt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ft=kt!==void 0?kt.length:0,ke=Ce.get(G),nn=p.state.lights;if(J===!0&&(de===!0||M!==y)){const fn=M===y&&G.id===w;ie.setState(G,M,fn)}let xt=!1;G.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==nn.state.version||ke.outputColorSpace!==be||k.isBatchedMesh&&ke.batching===!1||!k.isBatchedMesh&&ke.batching===!0||k.isBatchedMesh&&ke.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&ke.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&ke.instancing===!1||!k.isInstancedMesh&&ke.instancing===!0||k.isSkinnedMesh&&ke.skinning===!1||!k.isSkinnedMesh&&ke.skinning===!0||k.isInstancedMesh&&ke.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&ke.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&ke.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&ke.instancingMorph===!1&&k.morphTexture!==null||ke.envMap!==ye||G.fog===!0&&ke.fog!==ne||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ie.numPlanes||ke.numIntersection!==ie.numIntersection)||ke.vertexAlphas!==Ve||ke.vertexTangents!==We||ke.morphTargets!==Fe||ke.morphNormals!==ht||ke.morphColors!==_t||ke.toneMapping!==Vt||ke.morphTargetsCount!==ft)&&(xt=!0):(xt=!0,ke.__version=G.version);let jn=ke.currentProgram;xt===!0&&(jn=ao(G,F,k));let Qs=!1,Mn=!1,kr=!1;const It=jn.getUniforms(),Pn=ke.uniforms;if(Ie.useProgram(jn.program)&&(Qs=!0,Mn=!0,kr=!0),G.id!==w&&(w=G.id,Mn=!0),Qs||y!==M){Ie.buffers.depth.getReversed()?(re.copy(M.projectionMatrix),ku(re),Nu(re),It.setValue(I,"projectionMatrix",re)):It.setValue(I,"projectionMatrix",M.projectionMatrix),It.setValue(I,"viewMatrix",M.matrixWorldInverse);const bn=It.map.cameraPosition;bn!==void 0&&bn.setValue(I,De.setFromMatrixPosition(M.matrixWorld)),it.logarithmicDepthBuffer&&It.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&It.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Mn=!0,kr=!0)}if(k.isSkinnedMesh){It.setOptional(I,k,"bindMatrix"),It.setOptional(I,k,"bindMatrixInverse");const fn=k.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),It.setValue(I,"boneTexture",fn.boneTexture,T))}k.isBatchedMesh&&(It.setOptional(I,k,"batchingTexture"),It.setValue(I,"batchingTexture",k._matricesTexture,T),It.setOptional(I,k,"batchingIdTexture"),It.setValue(I,"batchingIdTexture",k._indirectTexture,T),It.setOptional(I,k,"batchingColorTexture"),k._colorsTexture!==null&&It.setValue(I,"batchingColorTexture",k._colorsTexture,T));const In=B.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Ge.update(k,B,jn),(Mn||ke.receiveShadow!==k.receiveShadow)&&(ke.receiveShadow=k.receiveShadow,It.setValue(I,"receiveShadow",k.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Pn.envMap.value=ye,Pn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(Pn.envMapIntensity.value=F.environmentIntensity),Mn&&(It.setValue(I,"toneMappingExposure",_.toneMappingExposure),ke.needsLights&&Zx(Pn,kr),ne&&G.fog===!0&&ue.refreshFogUniforms(Pn,ne),ue.refreshMaterialUniforms(Pn,G,N,z,p.state.transmissionRenderTarget[M.id]),xa.upload(I,pu(ke),Pn,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(xa.upload(I,pu(ke),Pn,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&It.setValue(I,"center",k.center),It.setValue(I,"modelViewMatrix",k.modelViewMatrix),It.setValue(I,"normalMatrix",k.normalMatrix),It.setValue(I,"modelMatrix",k.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const fn=G.uniformsGroups;for(let bn=0,Xc=fn.length;bn<Xc;bn++){const rs=fn[bn];D.update(rs,jn),D.bind(rs,jn)}}return jn}function Zx(M,F){M.ambientLightColor.needsUpdate=F,M.lightProbe.needsUpdate=F,M.directionalLights.needsUpdate=F,M.directionalLightShadows.needsUpdate=F,M.pointLights.needsUpdate=F,M.pointLightShadows.needsUpdate=F,M.spotLights.needsUpdate=F,M.spotLightShadows.needsUpdate=F,M.rectAreaLights.needsUpdate=F,M.hemisphereLights.needsUpdate=F}function Qx(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,F,B){Ce.get(M.texture).__webglTexture=F,Ce.get(M.depthTexture).__webglTexture=B;const G=Ce.get(M);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=B===void 0,G.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,F){const B=Ce.get(M);B.__webglFramebuffer=F,B.__useDefaultFramebuffer=F===void 0};const Jx=I.createFramebuffer();this.setRenderTarget=function(M,F=0,B=0){L=M,A=F,E=B;let G=!0,k=null,ne=!1,le=!1;if(M){const ye=Ce.get(M);if(ye.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(ye.__webglFramebuffer===void 0)T.setupRenderTarget(M);else if(ye.__hasExternalTextures)T.rebindTextures(M,Ce.get(M.texture).__webglTexture,Ce.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Fe=M.depthTexture;if(ye.__boundDepthTexture!==Fe){if(Fe!==null&&Ce.has(Fe)&&(M.width!==Fe.image.width||M.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(M)}}const Ve=M.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(le=!0);const We=Ce.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(We[F])?k=We[F][B]:k=We[F],ne=!0):M.samples>0&&T.useMultisampledRTT(M)===!1?k=Ce.get(M).__webglMultisampledFramebuffer:Array.isArray(We)?k=We[B]:k=We,P.copy(M.viewport),q.copy(M.scissor),O=M.scissorTest}else P.copy(se).multiplyScalar(N).floor(),q.copy(Pe).multiplyScalar(N).floor(),O=ut;if(B!==0&&(k=Jx),Ie.bindFramebuffer(I.FRAMEBUFFER,k)&&G&&Ie.drawBuffers(M,k),Ie.viewport(P),Ie.scissor(q),Ie.setScissorTest(O),ne){const ye=Ce.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,ye.__webglTexture,B)}else if(le){const ye=Ce.get(M.texture),Ve=F;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.__webglTexture,B,Ve)}else if(M!==null&&B!==0){const ye=Ce.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ye.__webglTexture,B)}w=-1},this.readRenderTargetPixels=function(M,F,B,G,k,ne,le){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ce.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&le!==void 0&&(be=be[le]),be){Ie.bindFramebuffer(I.FRAMEBUFFER,be);try{const ye=M.texture,Ve=ye.format,We=ye.type;if(!it.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=M.width-G&&B>=0&&B<=M.height-k&&I.readPixels(F,B,G,k,$e.convert(Ve),$e.convert(We),ne)}finally{const ye=L!==null?Ce.get(L).__webglFramebuffer:null;Ie.bindFramebuffer(I.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(M,F,B,G,k,ne,le){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ce.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&le!==void 0&&(be=be[le]),be){const ye=M.texture,Ve=ye.format,We=ye.type;if(!it.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=M.width-G&&B>=0&&B<=M.height-k){Ie.bindFramebuffer(I.FRAMEBUFFER,be);const Fe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Fe),I.bufferData(I.PIXEL_PACK_BUFFER,ne.byteLength,I.STREAM_READ),I.readPixels(F,B,G,k,$e.convert(Ve),$e.convert(We),0);const ht=L!==null?Ce.get(L).__webglFramebuffer:null;Ie.bindFramebuffer(I.FRAMEBUFFER,ht);const _t=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Fu(I,_t,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Fe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ne),I.deleteBuffer(Fe),I.deleteSync(_t),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,F=null,B=0){M.isTexture!==!0&&(cs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,M=arguments[1]);const G=Math.pow(2,-B),k=Math.floor(M.image.width*G),ne=Math.floor(M.image.height*G),le=F!==null?F.x:0,be=F!==null?F.y:0;T.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,B,0,0,le,be,k,ne),Ie.unbindTexture()};const ev=I.createFramebuffer(),tv=I.createFramebuffer();this.copyTextureToTexture=function(M,F,B=null,G=null,k=0,ne=null){M.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,M=arguments[1],F=arguments[2],ne=arguments[3]||0,B=null),ne===null&&(k!==0?(cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=k,k=0):ne=0);let le,be,ye,Ve,We,Fe,ht,_t,Vt;const kt=M.isCompressedTexture?M.mipmaps[ne]:M.image;if(B!==null)le=B.max.x-B.min.x,be=B.max.y-B.min.y,ye=B.isBox3?B.max.z-B.min.z:1,Ve=B.min.x,We=B.min.y,Fe=B.isBox3?B.min.z:0;else{const In=Math.pow(2,-k);le=Math.floor(kt.width*In),be=Math.floor(kt.height*In),M.isDataArrayTexture?ye=kt.depth:M.isData3DTexture?ye=Math.floor(kt.depth*In):ye=1,Ve=0,We=0,Fe=0}G!==null?(ht=G.x,_t=G.y,Vt=G.z):(ht=0,_t=0,Vt=0);const ft=$e.convert(F.format),ke=$e.convert(F.type);let nn;F.isData3DTexture?(T.setTexture3D(F,0),nn=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(T.setTexture2DArray(F,0),nn=I.TEXTURE_2D_ARRAY):(T.setTexture2D(F,0),nn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);const xt=I.getParameter(I.UNPACK_ROW_LENGTH),jn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Qs=I.getParameter(I.UNPACK_SKIP_PIXELS),Mn=I.getParameter(I.UNPACK_SKIP_ROWS),kr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,kt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,kt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ve),I.pixelStorei(I.UNPACK_SKIP_ROWS,We),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fe);const It=M.isDataArrayTexture||M.isData3DTexture,Pn=F.isDataArrayTexture||F.isData3DTexture;if(M.isDepthTexture){const In=Ce.get(M),fn=Ce.get(F),bn=Ce.get(In.__renderTarget),Xc=Ce.get(fn.__renderTarget);Ie.bindFramebuffer(I.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ie.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xc.__webglFramebuffer);for(let rs=0;rs<ye;rs++)It&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ce.get(M).__webglTexture,k,Fe+rs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ce.get(F).__webglTexture,ne,Vt+rs)),I.blitFramebuffer(Ve,We,le,be,ht,_t,le,be,I.DEPTH_BUFFER_BIT,I.NEAREST);Ie.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||Ce.has(M)){const In=Ce.get(M),fn=Ce.get(F);Ie.bindFramebuffer(I.READ_FRAMEBUFFER,ev),Ie.bindFramebuffer(I.DRAW_FRAMEBUFFER,tv);for(let bn=0;bn<ye;bn++)It?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,In.__webglTexture,k,Fe+bn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,In.__webglTexture,k),Pn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fn.__webglTexture,ne,Vt+bn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fn.__webglTexture,ne),k!==0?I.blitFramebuffer(Ve,We,le,be,ht,_t,le,be,I.COLOR_BUFFER_BIT,I.NEAREST):Pn?I.copyTexSubImage3D(nn,ne,ht,_t,Vt+bn,Ve,We,le,be):I.copyTexSubImage2D(nn,ne,ht,_t,Ve,We,le,be);Ie.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Pn?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(nn,ne,ht,_t,Vt,le,be,ye,ft,ke,kt.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(nn,ne,ht,_t,Vt,le,be,ye,ft,kt.data):I.texSubImage3D(nn,ne,ht,_t,Vt,le,be,ye,ft,ke,kt):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ne,ht,_t,le,be,ft,ke,kt.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ne,ht,_t,kt.width,kt.height,ft,kt.data):I.texSubImage2D(I.TEXTURE_2D,ne,ht,_t,le,be,ft,ke,kt);I.pixelStorei(I.UNPACK_ROW_LENGTH,xt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,jn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qs),I.pixelStorei(I.UNPACK_SKIP_ROWS,Mn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,kr),ne===0&&F.generateMipmaps&&I.generateMipmap(nn),Ie.unbindTexture()},this.copyTextureToTexture3D=function(M,F,B=null,G=null,k=0){return M.isTexture!==!0&&(cs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,G=arguments[1]||null,M=arguments[2],F=arguments[3],k=arguments[4]||0),cs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,F,B,G,k)},this.initRenderTarget=function(M){Ce.get(M).__webglFramebuffer===void 0&&T.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?T.setTextureCube(M,0):M.isData3DTexture?T.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?T.setTexture2DArray(M,0):T.setTexture2D(M,0),Ie.unbindTexture()},this.resetState=function(){A=0,E=0,L=null,Ie.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class Q0{constructor(e=window){Me(this,"target");Me(this,"state",{left:!1,right:!1,up:!1,down:!1,axisX:0,axisY:0,primary:!1,secondary:!1,dodge:!1,pointerX:0,pointerY:0,pointerDown:!1});Me(this,"buffers",new Map);Me(this,"coyoteUntil",0);Me(this,"onKeyDown",e=>{["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code)&&e.preventDefault(),this.setKey(e.code,!0)});Me(this,"onKeyUp",e=>{this.setKey(e.code,!1)});Me(this,"onBlur",()=>{this.state.left=!1,this.state.right=!1,this.state.up=!1,this.state.down=!1,this.state.axisX=0,this.state.axisY=0,this.state.primary=!1,this.state.secondary=!1,this.state.dodge=!1,this.state.pointerDown=!1});Me(this,"onPointerMove",e=>{if(!(this.target instanceof HTMLElement))return;const t=this.target.getBoundingClientRect();this.state.pointerX=e.clientX-t.left,this.state.pointerY=e.clientY-t.top});Me(this,"onPointerDown",e=>{this.onPointerMove(e),this.state.pointerDown=!0,this.bufferAction("primary",140)});Me(this,"onPointerUp",()=>{this.state.pointerDown=!1});this.target=e,window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onBlur),e instanceof HTMLElement&&(e.addEventListener("pointermove",this.onPointerMove),e.addEventListener("pointerdown",this.onPointerDown),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp))}setKey(e,t){(e==="ArrowLeft"||e==="KeyA")&&(this.state.left=t),(e==="ArrowRight"||e==="KeyD")&&(this.state.right=t),(e==="ArrowUp"||e==="KeyW")&&(this.state.up=t,t&&this.bufferAction("jump",140)),(e==="ArrowDown"||e==="KeyS")&&(this.state.down=t),(e==="Space"||e==="KeyJ")&&(this.state.primary=t,t&&(this.bufferAction("primary",140),this.bufferAction("jump",140))),(e==="KeyK"||e==="KeyE")&&(this.state.secondary=t,t&&this.bufferAction("secondary",140)),(e==="ShiftLeft"||e==="ShiftRight"||e==="KeyL")&&(this.state.dodge=t,t&&this.bufferAction("dodge",140))}pollGamepad(){if(typeof navigator>"u"||!navigator.getGamepads)return;const e=navigator.getGamepads()[0];if(!e)return;const t=e.axes[0]??0,n=e.axes[1]??0;Math.abs(t)>.25&&(this.state.left=t<-.25,this.state.right=t>.25),Math.abs(n)>.25&&(this.state.up=n<-.25,this.state.down=n>.25),e.buttons[0]?.pressed&&this.bufferAction("jump",120),e.buttons[2]?.pressed&&this.bufferAction("primary",120)}bufferAction(e,t=140){this.buffers.set(e,performance.now()+t)}consumeBuffered(e){const t=this.buffers.get(e)??0;return performance.now()<=t?(this.buffers.delete(e),!0):!1}markGrounded(e=110){this.coyoteUntil=performance.now()+e}canCoyoteJump(){return performance.now()<=this.coyoteUntil}destroy(){window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onBlur),this.target instanceof HTMLElement&&(this.target.removeEventListener("pointermove",this.onPointerMove),this.target.removeEventListener("pointerdown",this.onPointerDown),window.removeEventListener("pointerup",this.onPointerUp),window.removeEventListener("pointercancel",this.onPointerUp))}}const Ph=/swiftshader|llvmpipe|softpipe|software|basic render/i;function J0(s,e,t){return Ph.test(s)||e<=2||t<=2}const eb=/\brtx\b|gtx\s?(9[78]|1[0-6])\d0|titan|radeon\W.*\b(rx\s?(5[5-9]00|[6-9]\d00)|rx vega|pro w?[5-7]\d00)|\barc\W.*\b[ab][3-7]\d0|apple m\d/i;function tb(s,e,t,n){return eb.test(s)&&!Ph.test(s)&&e>=6&&t>=8&&!n}function nb(){try{const s=document.createElement("canvas").getContext("webgl"),e=s?.getExtension("WEBGL_debug_renderer_info"),t=s?String(s.getParameter(e?e.UNMASKED_RENDERER_WEBGL:s.RENDERER)):"software";s?.getExtension("WEBGL_lose_context")?.loseContext();const n=navigator.deviceMemory??8,i=navigator.hardwareConcurrency||4;return J0(t,i,n)?"low":tb(t,i,n,!!window.matchMedia?.("(pointer: coarse)").matches)?"ultra":null}catch{return null}}function ib(s,e){return Math.min(1.8,Math.max(1,Math.sqrt(1366*690/Math.max(1,s*e))))}const Ds=[.75,.55,.4];class Ih{constructor(e,t="high"){Me(this,"onChange");Me(this,"tier");Me(this,"dpr",Math.min(typeof window<"u"&&window.devicePixelRatio||1,1.5));Me(this,"samples",[]);Me(this,"spent",0);Me(this,"lastAdjustAt",0);Me(this,"tooHeavy",{low:0,medium:0,high:0,ultra:0});Me(this,"top");Me(this,"probe",null);Me(this,"capped",!1);this.onChange=e,this.tier=t,this.top=t==="ultra"?"ultra":"high",t==="ultra"&&(this.dpr=Math.min(typeof window<"u"&&window.devicePixelRatio||1,2)),t==="low"&&(this.dpr=Math.min(this.dpr,Ds[0]))}recordFrame(e,t=performance.now()){if(!Number.isFinite(e)||e<=0||e>1e3||(this.samples.push(e),this.spent+=e,this.samples.length>180&&(this.spent-=this.samples.shift()),this.samples.length<45&&(this.samples.length<8||this.spent<2e3))||t-this.lastAdjustAt<=2500)return;const{p50Ms:n,p95Ms:i}=this.getStats(),r=Math.min(window.devicePixelRatio||1,1.5),a=this.probe;if(this.probe=null,a&&n>a.p50*.93){this.capped=!0,this.set(a.tier,a.dpr,t);return}if(!(this.capped&&n<40)){if(!this.capped&&n>31.5&&n<35.5&&(this.tier!=="low"||this.dpr>Ds[2])){this.probe={tier:this.tier,dpr:this.dpr,p50:n},this.tooHeavy[this.tier]++;const o=this.tier==="low"?Ds.find(c=>c<this.dpr-.01):Ds[0];this.set("low",Math.min(r,o),t)}else if(this.tier!=="low"&&i>20.5)this.tooHeavy[this.tier]++,this.tier==="ultra"&&n<40?this.set("high",r,t):this.tier==="high"&&n<40?this.set("medium",Math.min(r,1),t):this.set("low",Math.min(r,Ds[0]),t);else if(this.tier==="low"&&n>28){const o=Ds.find(c=>c<this.dpr-.01);o&&this.set("low",o,t)}else if(this.tier!==this.top&&this.samples.length>=180&&i<17.6&&t-this.lastAdjustAt>6e3){const o=this.tier==="low"?"medium":this.tier==="medium"?"high":"ultra";this.tooHeavy[o]<2&&this.set(o,o==="medium"?Math.min(r,1):o==="ultra"?Math.min(window.devicePixelRatio||1,2):r,t)}}}set(e,t,n){this.tier=e,this.dpr=t,this.lastAdjustAt=n,this.samples.length=0,this.spent=0,this.onChange?.(e,t)}getStats(){if(this.samples.length===0)return{tier:this.tier,dpr:this.dpr,p50Ms:16.7,p95Ms:16.7,p99Ms:16.7,samples:0};const e=[...this.samples].sort((n,i)=>n-i),t=n=>Math.round((e[Math.min(e.length-1,Math.floor(e.length*n))]??16.7)*10)/10;return{tier:this.tier,dpr:this.dpr,p50Ms:t(.5),p95Ms:t(.95),p99Ms:t(.99),samples:e.length}}}class sb{constructor(e,t,n,i=new Ih){Me(this,"stepSec");Me(this,"onStep");Me(this,"onRender");Me(this,"quality");Me(this,"rafId",null);Me(this,"lastTime",0);Me(this,"accum",0);Me(this,"hitStopSec",0);Me(this,"running",!1);this.stepSec=e,this.onStep=t,this.onRender=n,this.quality=i}triggerHitStop(e){this.hitStopSec=Math.max(this.hitStopSec,e/1e3)}start(){if(this.running)return;this.running=!0,this.lastTime=performance.now();const e=t=>{if(!this.running)return;this.rafId=requestAnimationFrame(e);const n=Math.max(0,t-this.lastTime);if(this.lastTime=t,document.hidden)return;this.quality.recordFrame(n);const i=Math.min(.25,n/1e3);if(this.hitStopSec>0){this.hitStopSec=Math.max(0,this.hitStopSec-i),this.onRender(0,n);return}this.accum+=i;const r=performance.now()+50;for(;this.accum>=this.stepSec;)if(this.onStep(this.stepSec),this.accum-=this.stepSec,performance.now()>r&&(this.accum=Math.min(this.accum,this.stepSec)),!this.running)return;this.onRender(this.accum/this.stepSec,n)};this.rafId=requestAnimationFrame(e)}stop(){this.running=!1,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}}const rb=[{id:"gg",label:"Good game!"},{id:"nice",label:"Nice move!"},{id:"close",label:"So close!"},{id:"go",label:"Let’s go!"},{id:"oops",label:"Whoops!"},{id:"wave",label:"Hi team!"}];class ab{constructor(e,t,n="#2563eb"){Me(this,"root");Me(this,"loaderEl");Me(this,"loaderBar");Me(this,"loaderText");Me(this,"qBannerEl");Me(this,"qPromptEl");Me(this,"qChoicesEl");Me(this,"tutorialEl");Me(this,"emoteBarEl");Me(this,"toastEl");Me(this,"toastTimer",null);Me(this,"onChoiceClick",null);const i=document.createElement("style");i.textContent=`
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
    `,document.head.appendChild(i),this.root=document.createElement("div"),this.root.className="gk-root",this.loaderEl=document.createElement("div"),this.loaderEl.className="gk-loader",this.loaderEl.innerHTML=`<div class="gk-ltitle">${t}</div><div class="gk-ltrack"><div class="gk-lfill"></div></div><div class="gk-lsub">Loading assets...</div>`,this.loaderBar=this.loaderEl.querySelector(".gk-lfill"),this.loaderText=this.loaderEl.querySelector(".gk-lsub"),this.qBannerEl=document.createElement("div"),this.qBannerEl.className="gk-qwrap",this.qPromptEl=document.createElement("div"),this.qPromptEl.className="gk-qprompt",this.qChoicesEl=document.createElement("div"),this.qChoicesEl.className="gk-qchoices",this.qBannerEl.append(this.qPromptEl,this.qChoicesEl),this.tutorialEl=document.createElement("div"),this.tutorialEl.className="gk-tut",this.emoteBarEl=document.createElement("div"),this.emoteBarEl.className="gk-emotes",this.toastEl=document.createElement("div"),this.toastEl.className="gk-toast",this.root.append(this.loaderEl,this.qBannerEl,this.tutorialEl,this.emoteBarEl,this.toastEl),e.appendChild(this.root),window.addEventListener("keydown",r=>{if(!(!this.onChoiceClick||!this.qBannerEl.classList.contains("open"))&&r.key>="1"&&r.key<="4"){const a=Number(r.key)-1;this.onChoiceClick(a)}})}setLoadProgress(e,t="Loading..."){if(window.parent!==window){this.loaderEl.style.display="none",window.parent.postMessage({channel:"playedu-game-sdk",protocolVersion:2,type:"loading",pct:Math.max(0,Math.min(100,Math.round(e)))},"*");return}this.loaderBar.style.width=`${Math.max(5,Math.min(100,e))}%`,this.loaderText.textContent=t,e>=100&&this.loaderEl.classList.add("done")}showInlineQuestion(e,t,n){if(this.hideTutorial(),this.onChoiceClick=t,this.qPromptEl.textContent=n?.hint?`${e.prompt} — ${n.hint}`:e.prompt,this.qChoicesEl.innerHTML="",n?.showChoiceButtons!==!1){const i=["A","B","C","D"];e.choices.forEach((r,a)=>{const o=document.createElement("button");o.type="button",o.className="gk-qbtn",o.innerHTML=`<span class="gk-qkey">${i[a]??a+1}</span><span></span>`,o.querySelector("span:last-child").textContent=r,o.addEventListener("click",()=>t(a)),this.qChoicesEl.appendChild(o)})}this.qBannerEl.classList.add("open")}hideInlineQuestion(){this.onChoiceClick=null,this.qBannerEl.classList.remove("open")}showTutorial(e,t=e){this.tutorialEl.textContent=window.matchMedia("(pointer: coarse)").matches?t:e,this.tutorialEl.classList.add("open")}hideTutorial(){this.tutorialEl.classList.remove("open")}enableEmoteWheel(e){this.emoteBarEl.innerHTML="";for(const t of rb){const n=document.createElement("button");n.type="button",n.className="gk-ebtn",n.textContent=t.label,n.addEventListener("click",()=>e(t.id,t.label)),this.emoteBarEl.appendChild(n)}this.emoteBarEl.classList.add("open")}toast(e,t="#16a34a",n=1700){this.toastEl.textContent=e,this.toastEl.style.background=t,this.toastEl.classList.add("show"),this.toastTimer!==null&&window.clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("show")},n)}}function ob(s){const e=s.botSkill??"normal";return{on:s.bots!==!1,nudge:e==="easy"?-.3:e==="hard"?.3:0,level:e}}var rt;(function(s){s.assertEqual=i=>{};function e(i){}s.assertIs=e;function t(i){throw new Error}s.assertNever=t,s.arrayToEnum=i=>{const r={};for(const a of i)r[a]=a;return r},s.getValidEnumValues=i=>{const r=s.objectKeys(i).filter(o=>typeof i[i[o]]!="number"),a={};for(const o of r)a[o]=i[o];return s.objectValues(a)},s.objectValues=i=>s.objectKeys(i).map(function(r){return i[r]}),s.objectKeys=typeof Object.keys=="function"?i=>Object.keys(i):i=>{const r=[];for(const a in i)Object.prototype.hasOwnProperty.call(i,a)&&r.push(a);return r},s.find=(i,r)=>{for(const a of i)if(r(a))return a},s.isInteger=typeof Number.isInteger=="function"?i=>Number.isInteger(i):i=>typeof i=="number"&&Number.isFinite(i)&&Math.floor(i)===i;function n(i,r=" | "){return i.map(a=>typeof a=="string"?`'${a}'`:a).join(r)}s.joinValues=n,s.jsonStringifyReplacer=(i,r)=>typeof r=="bigint"?r.toString():r})(rt||(rt={}));var Lh;(function(s){s.mergeShapes=(e,t)=>({...e,...t})})(Lh||(Lh={}));const me=rt.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),Ai=s=>{switch(typeof s){case"undefined":return me.undefined;case"string":return me.string;case"number":return Number.isNaN(s)?me.nan:me.number;case"boolean":return me.boolean;case"function":return me.function;case"bigint":return me.bigint;case"symbol":return me.symbol;case"object":return Array.isArray(s)?me.array:s===null?me.null:s.then&&typeof s.then=="function"&&s.catch&&typeof s.catch=="function"?me.promise:typeof Map<"u"&&s instanceof Map?me.map:typeof Set<"u"&&s instanceof Set?me.set:typeof Date<"u"&&s instanceof Date?me.date:me.object;default:return me.unknown}},ee=rt.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class di extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=n=>{this.issues=[...this.issues,n]},this.addIssues=(n=[])=>{this.issues=[...this.issues,...n]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(r){return r.message},n={_errors:[]},i=r=>{for(const a of r.issues)if(a.code==="invalid_union")a.unionErrors.map(i);else if(a.code==="invalid_return_type")i(a.returnTypeError);else if(a.code==="invalid_arguments")i(a.argumentsError);else if(a.path.length===0)n._errors.push(t(a));else{let o=n,c=0;for(;c<a.path.length;){const l=a.path[c];c===a.path.length-1?(o[l]=o[l]||{_errors:[]},o[l]._errors.push(t(a))):o[l]=o[l]||{_errors:[]},o=o[l],c++}}};return i(this),n}static assert(e){if(!(e instanceof di))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,rt.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},n=[];for(const i of this.issues)if(i.path.length>0){const r=i.path[0];t[r]=t[r]||[],t[r].push(e(i))}else n.push(e(i));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}}di.create=s=>new di(s);const tc=(s,e)=>{let t;switch(s.code){case ee.invalid_type:s.received===me.undefined?t="Required":t=`Expected ${s.expected}, received ${s.received}`;break;case ee.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(s.expected,rt.jsonStringifyReplacer)}`;break;case ee.unrecognized_keys:t=`Unrecognized key(s) in object: ${rt.joinValues(s.keys,", ")}`;break;case ee.invalid_union:t="Invalid input";break;case ee.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${rt.joinValues(s.options)}`;break;case ee.invalid_enum_value:t=`Invalid enum value. Expected ${rt.joinValues(s.options)}, received '${s.received}'`;break;case ee.invalid_arguments:t="Invalid function arguments";break;case ee.invalid_return_type:t="Invalid function return type";break;case ee.invalid_date:t="Invalid date";break;case ee.invalid_string:typeof s.validation=="object"?"includes"in s.validation?(t=`Invalid input: must include "${s.validation.includes}"`,typeof s.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${s.validation.position}`)):"startsWith"in s.validation?t=`Invalid input: must start with "${s.validation.startsWith}"`:"endsWith"in s.validation?t=`Invalid input: must end with "${s.validation.endsWith}"`:rt.assertNever(s.validation):s.validation!=="regex"?t=`Invalid ${s.validation}`:t="Invalid";break;case ee.too_small:s.type==="array"?t=`Array must contain ${s.exact?"exactly":s.inclusive?"at least":"more than"} ${s.minimum} element(s)`:s.type==="string"?t=`String must contain ${s.exact?"exactly":s.inclusive?"at least":"over"} ${s.minimum} character(s)`:s.type==="number"?t=`Number must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${s.minimum}`:s.type==="bigint"?t=`Number must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${s.minimum}`:s.type==="date"?t=`Date must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(s.minimum))}`:t="Invalid input";break;case ee.too_big:s.type==="array"?t=`Array must contain ${s.exact?"exactly":s.inclusive?"at most":"less than"} ${s.maximum} element(s)`:s.type==="string"?t=`String must contain ${s.exact?"exactly":s.inclusive?"at most":"under"} ${s.maximum} character(s)`:s.type==="number"?t=`Number must be ${s.exact?"exactly":s.inclusive?"less than or equal to":"less than"} ${s.maximum}`:s.type==="bigint"?t=`BigInt must be ${s.exact?"exactly":s.inclusive?"less than or equal to":"less than"} ${s.maximum}`:s.type==="date"?t=`Date must be ${s.exact?"exactly":s.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(s.maximum))}`:t="Invalid input";break;case ee.custom:t="Invalid input";break;case ee.invalid_intersection_types:t="Intersection results could not be merged";break;case ee.not_multiple_of:t=`Number must be a multiple of ${s.multipleOf}`;break;case ee.not_finite:t="Number must be finite";break;default:t=e.defaultError,rt.assertNever(s)}return{message:t}};let cb=tc;function lb(){return cb}const hb=s=>{const{data:e,path:t,errorMaps:n,issueData:i}=s,r=[...t,...i.path||[]],a={...i,path:r};if(i.message!==void 0)return{...i,path:r,message:i.message};let o="";const c=n.filter(l=>!!l).slice().reverse();for(const l of c)o=l(a,{data:e,defaultError:o}).message;return{...i,path:r,message:o}};function oe(s,e){const t=lb(),n=hb({issueData:e,data:s.data,path:s.path,errorMaps:[s.common.contextualErrorMap,s.schemaErrorMap,t,t===tc?void 0:tc].filter(i=>!!i)});s.common.issues.push(n)}class dn{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const n=[];for(const i of t){if(i.status==="aborted")return Oe;i.status==="dirty"&&e.dirty(),n.push(i.value)}return{status:e.value,value:n}}static async mergeObjectAsync(e,t){const n=[];for(const i of t){const r=await i.key,a=await i.value;n.push({key:r,value:a})}return dn.mergeObjectSync(e,n)}static mergeObjectSync(e,t){const n={};for(const i of t){const{key:r,value:a}=i;if(r.status==="aborted"||a.status==="aborted")return Oe;r.status==="dirty"&&e.dirty(),a.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof a.value<"u"||i.alwaysSet)&&(n[r.value]=a.value)}return{status:e.value,value:n}}}const Oe=Object.freeze({status:"aborted"}),_r=s=>({status:"dirty",value:s}),Tn=s=>({status:"valid",value:s}),Dh=s=>s.status==="aborted",Fh=s=>s.status==="dirty",Fs=s=>s.status==="valid",ya=s=>typeof Promise<"u"&&s instanceof Promise;var Se;(function(s){s.errToObj=e=>typeof e=="string"?{message:e}:e||{},s.toString=e=>typeof e=="string"?e:e?.message})(Se||(Se={}));class Zn{constructor(e,t,n,i){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=i}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const kh=(s,e)=>{if(Fs(e))return{success:!0,data:e.value};if(!s.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new di(s.common.issues);return this._error=t,this._error}}};function qe(s){if(!s)return{};const{errorMap:e,invalid_type_error:t,required_error:n,description:i}=s;if(e&&(t||n))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:i}:{errorMap:(a,o)=>{const{message:c}=s;return a.code==="invalid_enum_value"?{message:c??o.defaultError}:typeof o.data>"u"?{message:c??n??o.defaultError}:a.code!=="invalid_type"?{message:o.defaultError}:{message:c??t??o.defaultError}},description:i}}class Qe{get description(){return this._def.description}_getType(e){return Ai(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:Ai(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new dn,ctx:{common:e.parent.common,data:e.data,parsedType:Ai(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(ya(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){const n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ai(e)},i=this._parseSync({data:e,path:n.path,parent:n});return kh(n,i)}"~validate"(e){const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ai(e)};if(!this["~standard"].async)try{const n=this._parseSync({data:e,path:[],parent:t});return Fs(n)?{value:n.value}:{issues:t.common.issues}}catch(n){n?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(n=>Fs(n)?{value:n.value}:{issues:t.common.issues})}async parseAsync(e,t){const n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){const n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:Ai(e)},i=this._parse({data:e,path:n.path,parent:n}),r=await(ya(i)?i:Promise.resolve(i));return kh(n,r)}refine(e,t){const n=i=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(i):t;return this._refinement((i,r)=>{const a=e(i),o=()=>r.addIssue({code:ee.custom,...n(i)});return typeof Promise<"u"&&a instanceof Promise?a.then(c=>c?!0:(o(),!1)):a?!0:(o(),!1)})}refinement(e,t){return this._refinement((n,i)=>e(n)?!0:(i.addIssue(typeof t=="function"?t(n,i):t),!1))}_refinement(e){return new Xi({schema:this,typeName:Be.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return pi.create(this,this._def)}nullable(){return Ki.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return Qn.create(this)}promise(){return Aa.create(this,this._def)}or(e){return Sa.create([this,e],this._def)}and(e){return wa.create(this,e,this._def)}transform(e){return new Xi({...qe(this._def),schema:this,typeName:Be.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Ra({...qe(this._def),innerType:this,defaultValue:t,typeName:Be.ZodDefault})}brand(){return new Wh({typeName:Be.ZodBranded,type:this,...qe(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new Ca({...qe(this._def),innerType:this,catchValue:t,typeName:Be.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return dc.create(this,e)}readonly(){return Pa.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const db=/^c[^\s-]{8,}$/i,ub=/^[0-9a-z]+$/,fb=/^[0-9A-HJKMNP-TV-Z]{26}$/i,pb=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,mb=/^[a-z0-9_-]{21}$/i,gb=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,bb=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,_b=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,xb="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let nc;const vb=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,yb=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,Mb=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,Sb=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,wb=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,Tb=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,Nh="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",Eb=new RegExp(`^${Nh}$`);function Uh(s){let e="[0-5]\\d";s.precision?e=`${e}\\.\\d{${s.precision}}`:s.precision==null&&(e=`${e}(\\.\\d+)?`);const t=s.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function Ab(s){return new RegExp(`^${Uh(s)}$`)}function Rb(s){let e=`${Nh}T${Uh(s)}`;const t=[];return t.push(s.local?"Z?":"Z"),s.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function Cb(s,e){return!!((e==="v4"||!e)&&vb.test(s)||(e==="v6"||!e)&&Mb.test(s))}function Pb(s,e){if(!gb.test(s))return!1;try{const[t]=s.split(".");if(!t)return!1;const n=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),i=JSON.parse(atob(n));return!(typeof i!="object"||i===null||"typ"in i&&i?.typ!=="JWT"||!i.alg||e&&i.alg!==e)}catch{return!1}}function Ib(s,e){return!!((e==="v4"||!e)&&yb.test(s)||(e==="v6"||!e)&&Sb.test(s))}class ui extends Qe{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==me.string){const r=this._getOrReturnCtx(e);return oe(r,{code:ee.invalid_type,expected:me.string,received:r.parsedType}),Oe}const n=new dn;let i;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(i=this._getOrReturnCtx(e,i),oe(i,{code:ee.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="max")e.data.length>r.value&&(i=this._getOrReturnCtx(e,i),oe(i,{code:ee.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="length"){const a=e.data.length>r.value,o=e.data.length<r.value;(a||o)&&(i=this._getOrReturnCtx(e,i),a?oe(i,{code:ee.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):o&&oe(i,{code:ee.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),n.dirty())}else if(r.kind==="email")_b.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"email",code:ee.invalid_string,message:r.message}),n.dirty());else if(r.kind==="emoji")nc||(nc=new RegExp(xb,"u")),nc.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"emoji",code:ee.invalid_string,message:r.message}),n.dirty());else if(r.kind==="uuid")pb.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"uuid",code:ee.invalid_string,message:r.message}),n.dirty());else if(r.kind==="nanoid")mb.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"nanoid",code:ee.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid")db.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"cuid",code:ee.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid2")ub.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"cuid2",code:ee.invalid_string,message:r.message}),n.dirty());else if(r.kind==="ulid")fb.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"ulid",code:ee.invalid_string,message:r.message}),n.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{i=this._getOrReturnCtx(e,i),oe(i,{validation:"url",code:ee.invalid_string,message:r.message}),n.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"regex",code:ee.invalid_string,message:r.message}),n.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(i=this._getOrReturnCtx(e,i),oe(i,{code:ee.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),n.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(i=this._getOrReturnCtx(e,i),oe(i,{code:ee.invalid_string,validation:{startsWith:r.value},message:r.message}),n.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(i=this._getOrReturnCtx(e,i),oe(i,{code:ee.invalid_string,validation:{endsWith:r.value},message:r.message}),n.dirty()):r.kind==="datetime"?Rb(r).test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{code:ee.invalid_string,validation:"datetime",message:r.message}),n.dirty()):r.kind==="date"?Eb.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{code:ee.invalid_string,validation:"date",message:r.message}),n.dirty()):r.kind==="time"?Ab(r).test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{code:ee.invalid_string,validation:"time",message:r.message}),n.dirty()):r.kind==="duration"?bb.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"duration",code:ee.invalid_string,message:r.message}),n.dirty()):r.kind==="ip"?Cb(e.data,r.version)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"ip",code:ee.invalid_string,message:r.message}),n.dirty()):r.kind==="jwt"?Pb(e.data,r.alg)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"jwt",code:ee.invalid_string,message:r.message}),n.dirty()):r.kind==="cidr"?Ib(e.data,r.version)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"cidr",code:ee.invalid_string,message:r.message}),n.dirty()):r.kind==="base64"?wb.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"base64",code:ee.invalid_string,message:r.message}),n.dirty()):r.kind==="base64url"?Tb.test(e.data)||(i=this._getOrReturnCtx(e,i),oe(i,{validation:"base64url",code:ee.invalid_string,message:r.message}),n.dirty()):rt.assertNever(r);return{status:n.value,value:e.data}}_regex(e,t,n){return this.refinement(i=>e.test(i),{validation:t,code:ee.invalid_string,...Se.errToObj(n)})}_addCheck(e){return new ui({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...Se.errToObj(e)})}url(e){return this._addCheck({kind:"url",...Se.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...Se.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...Se.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...Se.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...Se.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...Se.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...Se.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...Se.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...Se.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...Se.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...Se.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...Se.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...Se.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...Se.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...Se.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...Se.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...Se.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...Se.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...Se.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...Se.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...Se.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...Se.errToObj(t)})}nonempty(e){return this.min(1,Se.errToObj(e))}trim(){return new ui({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new ui({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new ui({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}ui.create=s=>new ui({checks:[],typeName:Be.ZodString,coerce:s?.coerce??!1,...qe(s)});function Lb(s,e){const t=(s.toString().split(".")[1]||"").length,n=(e.toString().split(".")[1]||"").length,i=t>n?t:n,r=Number.parseInt(s.toFixed(i).replace(".","")),a=Number.parseInt(e.toFixed(i).replace(".",""));return r%a/10**i}class ks extends Qe{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==me.number){const r=this._getOrReturnCtx(e);return oe(r,{code:ee.invalid_type,expected:me.number,received:r.parsedType}),Oe}let n;const i=new dn;for(const r of this._def.checks)r.kind==="int"?rt.isInteger(e.data)||(n=this._getOrReturnCtx(e,n),oe(n,{code:ee.invalid_type,expected:"integer",received:"float",message:r.message}),i.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),oe(n,{code:ee.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),i.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),oe(n,{code:ee.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),i.dirty()):r.kind==="multipleOf"?Lb(e.data,r.value)!==0&&(n=this._getOrReturnCtx(e,n),oe(n,{code:ee.not_multiple_of,multipleOf:r.value,message:r.message}),i.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(n=this._getOrReturnCtx(e,n),oe(n,{code:ee.not_finite,message:r.message}),i.dirty()):rt.assertNever(r);return{status:i.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,Se.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Se.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Se.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Se.toString(t))}setLimit(e,t,n,i){return new ks({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:Se.toString(i)}]})}_addCheck(e){return new ks({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:Se.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:Se.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:Se.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:Se.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:Se.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Se.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:Se.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:Se.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:Se.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&rt.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const n of this._def.checks){if(n.kind==="finite"||n.kind==="int"||n.kind==="multipleOf")return!0;n.kind==="min"?(t===null||n.value>t)&&(t=n.value):n.kind==="max"&&(e===null||n.value<e)&&(e=n.value)}return Number.isFinite(t)&&Number.isFinite(e)}}ks.create=s=>new ks({checks:[],typeName:Be.ZodNumber,coerce:s?.coerce||!1,...qe(s)});class xr extends Qe{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==me.bigint)return this._getInvalidInput(e);let n;const i=new dn;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),oe(n,{code:ee.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),i.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),oe(n,{code:ee.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),i.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(n=this._getOrReturnCtx(e,n),oe(n,{code:ee.not_multiple_of,multipleOf:r.value,message:r.message}),i.dirty()):rt.assertNever(r);return{status:i.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return oe(t,{code:ee.invalid_type,expected:me.bigint,received:t.parsedType}),Oe}gte(e,t){return this.setLimit("min",e,!0,Se.toString(t))}gt(e,t){return this.setLimit("min",e,!1,Se.toString(t))}lte(e,t){return this.setLimit("max",e,!0,Se.toString(t))}lt(e,t){return this.setLimit("max",e,!1,Se.toString(t))}setLimit(e,t,n,i){return new xr({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:Se.toString(i)}]})}_addCheck(e){return new xr({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:Se.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:Se.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:Se.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:Se.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:Se.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}xr.create=s=>new xr({checks:[],typeName:Be.ZodBigInt,coerce:s?.coerce??!1,...qe(s)});class ic extends Qe{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==me.boolean){const n=this._getOrReturnCtx(e);return oe(n,{code:ee.invalid_type,expected:me.boolean,received:n.parsedType}),Oe}return Tn(e.data)}}ic.create=s=>new ic({typeName:Be.ZodBoolean,coerce:s?.coerce||!1,...qe(s)});class Ma extends Qe{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==me.date){const r=this._getOrReturnCtx(e);return oe(r,{code:ee.invalid_type,expected:me.date,received:r.parsedType}),Oe}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return oe(r,{code:ee.invalid_date}),Oe}const n=new dn;let i;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(i=this._getOrReturnCtx(e,i),oe(i,{code:ee.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),n.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(i=this._getOrReturnCtx(e,i),oe(i,{code:ee.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),n.dirty()):rt.assertNever(r);return{status:n.value,value:new Date(e.data.getTime())}}_addCheck(e){return new Ma({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:Se.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:Se.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}Ma.create=s=>new Ma({checks:[],coerce:s?.coerce||!1,typeName:Be.ZodDate,...qe(s)});class Oh extends Qe{_parse(e){if(this._getType(e)!==me.symbol){const n=this._getOrReturnCtx(e);return oe(n,{code:ee.invalid_type,expected:me.symbol,received:n.parsedType}),Oe}return Tn(e.data)}}Oh.create=s=>new Oh({typeName:Be.ZodSymbol,...qe(s)});class sc extends Qe{_parse(e){if(this._getType(e)!==me.undefined){const n=this._getOrReturnCtx(e);return oe(n,{code:ee.invalid_type,expected:me.undefined,received:n.parsedType}),Oe}return Tn(e.data)}}sc.create=s=>new sc({typeName:Be.ZodUndefined,...qe(s)});class rc extends Qe{_parse(e){if(this._getType(e)!==me.null){const n=this._getOrReturnCtx(e);return oe(n,{code:ee.invalid_type,expected:me.null,received:n.parsedType}),Oe}return Tn(e.data)}}rc.create=s=>new rc({typeName:Be.ZodNull,...qe(s)});class Bh extends Qe{constructor(){super(...arguments),this._any=!0}_parse(e){return Tn(e.data)}}Bh.create=s=>new Bh({typeName:Be.ZodAny,...qe(s)});class ac extends Qe{constructor(){super(...arguments),this._unknown=!0}_parse(e){return Tn(e.data)}}ac.create=s=>new ac({typeName:Be.ZodUnknown,...qe(s)});class Ri extends Qe{_parse(e){const t=this._getOrReturnCtx(e);return oe(t,{code:ee.invalid_type,expected:me.never,received:t.parsedType}),Oe}}Ri.create=s=>new Ri({typeName:Be.ZodNever,...qe(s)});class zh extends Qe{_parse(e){if(this._getType(e)!==me.undefined){const n=this._getOrReturnCtx(e);return oe(n,{code:ee.invalid_type,expected:me.void,received:n.parsedType}),Oe}return Tn(e.data)}}zh.create=s=>new zh({typeName:Be.ZodVoid,...qe(s)});class Qn extends Qe{_parse(e){const{ctx:t,status:n}=this._processInputParams(e),i=this._def;if(t.parsedType!==me.array)return oe(t,{code:ee.invalid_type,expected:me.array,received:t.parsedType}),Oe;if(i.exactLength!==null){const a=t.data.length>i.exactLength.value,o=t.data.length<i.exactLength.value;(a||o)&&(oe(t,{code:a?ee.too_big:ee.too_small,minimum:o?i.exactLength.value:void 0,maximum:a?i.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:i.exactLength.message}),n.dirty())}if(i.minLength!==null&&t.data.length<i.minLength.value&&(oe(t,{code:ee.too_small,minimum:i.minLength.value,type:"array",inclusive:!0,exact:!1,message:i.minLength.message}),n.dirty()),i.maxLength!==null&&t.data.length>i.maxLength.value&&(oe(t,{code:ee.too_big,maximum:i.maxLength.value,type:"array",inclusive:!0,exact:!1,message:i.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((a,o)=>i.type._parseAsync(new Zn(t,a,t.path,o)))).then(a=>dn.mergeArray(n,a));const r=[...t.data].map((a,o)=>i.type._parseSync(new Zn(t,a,t.path,o)));return dn.mergeArray(n,r)}get element(){return this._def.type}min(e,t){return new Qn({...this._def,minLength:{value:e,message:Se.toString(t)}})}max(e,t){return new Qn({...this._def,maxLength:{value:e,message:Se.toString(t)}})}length(e,t){return new Qn({...this._def,exactLength:{value:e,message:Se.toString(t)}})}nonempty(e){return this.min(1,e)}}Qn.create=(s,e)=>new Qn({type:s,minLength:null,maxLength:null,exactLength:null,typeName:Be.ZodArray,...qe(e)});function Ns(s){if(s instanceof zt){const e={};for(const t in s.shape){const n=s.shape[t];e[t]=pi.create(Ns(n))}return new zt({...s._def,shape:()=>e})}else return s instanceof Qn?new Qn({...s._def,type:Ns(s.element)}):s instanceof pi?pi.create(Ns(s.unwrap())):s instanceof Ki?Ki.create(Ns(s.unwrap())):s instanceof ji?ji.create(s.items.map(e=>Ns(e))):s}class zt extends Qe{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=rt.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==me.object){const l=this._getOrReturnCtx(e);return oe(l,{code:ee.invalid_type,expected:me.object,received:l.parsedType}),Oe}const{status:n,ctx:i}=this._processInputParams(e),{shape:r,keys:a}=this._getCached(),o=[];if(!(this._def.catchall instanceof Ri&&this._def.unknownKeys==="strip"))for(const l in i.data)a.includes(l)||o.push(l);const c=[];for(const l of a){const h=r[l],d=i.data[l];c.push({key:{status:"valid",value:l},value:h._parse(new Zn(i,d,i.path,l)),alwaysSet:l in i.data})}if(this._def.catchall instanceof Ri){const l=this._def.unknownKeys;if(l==="passthrough")for(const h of o)c.push({key:{status:"valid",value:h},value:{status:"valid",value:i.data[h]}});else if(l==="strict")o.length>0&&(oe(i,{code:ee.unrecognized_keys,keys:o}),n.dirty());else if(l!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const l=this._def.catchall;for(const h of o){const d=i.data[h];c.push({key:{status:"valid",value:h},value:l._parse(new Zn(i,d,i.path,h)),alwaysSet:h in i.data})}}return i.common.async?Promise.resolve().then(async()=>{const l=[];for(const h of c){const d=await h.key,u=await h.value;l.push({key:d,value:u,alwaysSet:h.alwaysSet})}return l}).then(l=>dn.mergeObjectSync(n,l)):dn.mergeObjectSync(n,c)}get shape(){return this._def.shape()}strict(e){return Se.errToObj,new zt({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,n)=>{const i=this._def.errorMap?.(t,n).message??n.defaultError;return t.code==="unrecognized_keys"?{message:Se.errToObj(e).message??i}:{message:i}}}:{}})}strip(){return new zt({...this._def,unknownKeys:"strip"})}passthrough(){return new zt({...this._def,unknownKeys:"passthrough"})}extend(e){return new zt({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new zt({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:Be.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new zt({...this._def,catchall:e})}pick(e){const t={};for(const n of rt.objectKeys(e))e[n]&&this.shape[n]&&(t[n]=this.shape[n]);return new zt({...this._def,shape:()=>t})}omit(e){const t={};for(const n of rt.objectKeys(this.shape))e[n]||(t[n]=this.shape[n]);return new zt({...this._def,shape:()=>t})}deepPartial(){return Ns(this)}partial(e){const t={};for(const n of rt.objectKeys(this.shape)){const i=this.shape[n];e&&!e[n]?t[n]=i:t[n]=i.optional()}return new zt({...this._def,shape:()=>t})}required(e){const t={};for(const n of rt.objectKeys(this.shape))if(e&&!e[n])t[n]=this.shape[n];else{let r=this.shape[n];for(;r instanceof pi;)r=r._def.innerType;t[n]=r}return new zt({...this._def,shape:()=>t})}keyof(){return Vh(rt.objectKeys(this.shape))}}zt.create=(s,e)=>new zt({shape:()=>s,unknownKeys:"strip",catchall:Ri.create(),typeName:Be.ZodObject,...qe(e)}),zt.strictCreate=(s,e)=>new zt({shape:()=>s,unknownKeys:"strict",catchall:Ri.create(),typeName:Be.ZodObject,...qe(e)}),zt.lazycreate=(s,e)=>new zt({shape:s,unknownKeys:"strip",catchall:Ri.create(),typeName:Be.ZodObject,...qe(e)});class Sa extends Qe{_parse(e){const{ctx:t}=this._processInputParams(e),n=this._def.options;function i(r){for(const o of r)if(o.result.status==="valid")return o.result;for(const o of r)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;const a=r.map(o=>new di(o.ctx.common.issues));return oe(t,{code:ee.invalid_union,unionErrors:a}),Oe}if(t.common.async)return Promise.all(n.map(async r=>{const a={...t,common:{...t.common,issues:[]},parent:null};return{result:await r._parseAsync({data:t.data,path:t.path,parent:a}),ctx:a}})).then(i);{let r;const a=[];for(const c of n){const l={...t,common:{...t.common,issues:[]},parent:null},h=c._parseSync({data:t.data,path:t.path,parent:l});if(h.status==="valid")return h;h.status==="dirty"&&!r&&(r={result:h,ctx:l}),l.common.issues.length&&a.push(l.common.issues)}if(r)return t.common.issues.push(...r.ctx.common.issues),r.result;const o=a.map(c=>new di(c));return oe(t,{code:ee.invalid_union,unionErrors:o}),Oe}}get options(){return this._def.options}}Sa.create=(s,e)=>new Sa({options:s,typeName:Be.ZodUnion,...qe(e)});const fi=s=>s instanceof lc?fi(s.schema):s instanceof Xi?fi(s.innerType()):s instanceof Ea?[s.value]:s instanceof qi?s.options:s instanceof hc?rt.objectValues(s.enum):s instanceof Ra?fi(s._def.innerType):s instanceof sc?[void 0]:s instanceof rc?[null]:s instanceof pi?[void 0,...fi(s.unwrap())]:s instanceof Ki?[null,...fi(s.unwrap())]:s instanceof Wh||s instanceof Pa?fi(s.unwrap()):s instanceof Ca?fi(s._def.innerType):[];class oc extends Qe{_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==me.object)return oe(t,{code:ee.invalid_type,expected:me.object,received:t.parsedType}),Oe;const n=this.discriminator,i=t.data[n],r=this.optionsMap.get(i);return r?t.common.async?r._parseAsync({data:t.data,path:t.path,parent:t}):r._parseSync({data:t.data,path:t.path,parent:t}):(oe(t,{code:ee.invalid_union_discriminator,options:Array.from(this.optionsMap.keys()),path:[n]}),Oe)}get discriminator(){return this._def.discriminator}get options(){return this._def.options}get optionsMap(){return this._def.optionsMap}static create(e,t,n){const i=new Map;for(const r of t){const a=fi(r.shape[e]);if(!a.length)throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);for(const o of a){if(i.has(o))throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(o)}`);i.set(o,r)}}return new oc({typeName:Be.ZodDiscriminatedUnion,discriminator:e,options:t,optionsMap:i,...qe(n)})}}function cc(s,e){const t=Ai(s),n=Ai(e);if(s===e)return{valid:!0,data:s};if(t===me.object&&n===me.object){const i=rt.objectKeys(e),r=rt.objectKeys(s).filter(o=>i.indexOf(o)!==-1),a={...s,...e};for(const o of r){const c=cc(s[o],e[o]);if(!c.valid)return{valid:!1};a[o]=c.data}return{valid:!0,data:a}}else if(t===me.array&&n===me.array){if(s.length!==e.length)return{valid:!1};const i=[];for(let r=0;r<s.length;r++){const a=s[r],o=e[r],c=cc(a,o);if(!c.valid)return{valid:!1};i.push(c.data)}return{valid:!0,data:i}}else return t===me.date&&n===me.date&&+s==+e?{valid:!0,data:s}:{valid:!1}}class wa extends Qe{_parse(e){const{status:t,ctx:n}=this._processInputParams(e),i=(r,a)=>{if(Dh(r)||Dh(a))return Oe;const o=cc(r.value,a.value);return o.valid?((Fh(r)||Fh(a))&&t.dirty(),{status:t.value,value:o.data}):(oe(n,{code:ee.invalid_intersection_types}),Oe)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([r,a])=>i(r,a)):i(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}}wa.create=(s,e,t)=>new wa({left:s,right:e,typeName:Be.ZodIntersection,...qe(t)});class ji extends Qe{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==me.array)return oe(n,{code:ee.invalid_type,expected:me.array,received:n.parsedType}),Oe;if(n.data.length<this._def.items.length)return oe(n,{code:ee.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),Oe;!this._def.rest&&n.data.length>this._def.items.length&&(oe(n,{code:ee.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const r=[...n.data].map((a,o)=>{const c=this._def.items[o]||this._def.rest;return c?c._parse(new Zn(n,a,n.path,o)):null}).filter(a=>!!a);return n.common.async?Promise.all(r).then(a=>dn.mergeArray(t,a)):dn.mergeArray(t,r)}get items(){return this._def.items}rest(e){return new ji({...this._def,rest:e})}}ji.create=(s,e)=>{if(!Array.isArray(s))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new ji({items:s,typeName:Be.ZodTuple,rest:null,...qe(e)})};class Ta extends Qe{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==me.object)return oe(n,{code:ee.invalid_type,expected:me.object,received:n.parsedType}),Oe;const i=[],r=this._def.keyType,a=this._def.valueType;for(const o in n.data)i.push({key:r._parse(new Zn(n,o,n.path,o)),value:a._parse(new Zn(n,n.data[o],n.path,o)),alwaysSet:o in n.data});return n.common.async?dn.mergeObjectAsync(t,i):dn.mergeObjectSync(t,i)}get element(){return this._def.valueType}static create(e,t,n){return t instanceof Qe?new Ta({keyType:e,valueType:t,typeName:Be.ZodRecord,...qe(n)}):new Ta({keyType:ui.create(),valueType:e,typeName:Be.ZodRecord,...qe(t)})}}class Gh extends Qe{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==me.map)return oe(n,{code:ee.invalid_type,expected:me.map,received:n.parsedType}),Oe;const i=this._def.keyType,r=this._def.valueType,a=[...n.data.entries()].map(([o,c],l)=>({key:i._parse(new Zn(n,o,n.path,[l,"key"])),value:r._parse(new Zn(n,c,n.path,[l,"value"]))}));if(n.common.async){const o=new Map;return Promise.resolve().then(async()=>{for(const c of a){const l=await c.key,h=await c.value;if(l.status==="aborted"||h.status==="aborted")return Oe;(l.status==="dirty"||h.status==="dirty")&&t.dirty(),o.set(l.value,h.value)}return{status:t.value,value:o}})}else{const o=new Map;for(const c of a){const l=c.key,h=c.value;if(l.status==="aborted"||h.status==="aborted")return Oe;(l.status==="dirty"||h.status==="dirty")&&t.dirty(),o.set(l.value,h.value)}return{status:t.value,value:o}}}}Gh.create=(s,e,t)=>new Gh({valueType:e,keyType:s,typeName:Be.ZodMap,...qe(t)});class vr extends Qe{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==me.set)return oe(n,{code:ee.invalid_type,expected:me.set,received:n.parsedType}),Oe;const i=this._def;i.minSize!==null&&n.data.size<i.minSize.value&&(oe(n,{code:ee.too_small,minimum:i.minSize.value,type:"set",inclusive:!0,exact:!1,message:i.minSize.message}),t.dirty()),i.maxSize!==null&&n.data.size>i.maxSize.value&&(oe(n,{code:ee.too_big,maximum:i.maxSize.value,type:"set",inclusive:!0,exact:!1,message:i.maxSize.message}),t.dirty());const r=this._def.valueType;function a(c){const l=new Set;for(const h of c){if(h.status==="aborted")return Oe;h.status==="dirty"&&t.dirty(),l.add(h.value)}return{status:t.value,value:l}}const o=[...n.data.values()].map((c,l)=>r._parse(new Zn(n,c,n.path,l)));return n.common.async?Promise.all(o).then(c=>a(c)):a(o)}min(e,t){return new vr({...this._def,minSize:{value:e,message:Se.toString(t)}})}max(e,t){return new vr({...this._def,maxSize:{value:e,message:Se.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}vr.create=(s,e)=>new vr({valueType:s,minSize:null,maxSize:null,typeName:Be.ZodSet,...qe(e)});class lc extends Qe{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}lc.create=(s,e)=>new lc({getter:s,typeName:Be.ZodLazy,...qe(e)});class Ea extends Qe{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return oe(t,{received:t.data,code:ee.invalid_literal,expected:this._def.value}),Oe}return{status:"valid",value:e.data}}get value(){return this._def.value}}Ea.create=(s,e)=>new Ea({value:s,typeName:Be.ZodLiteral,...qe(e)});function Vh(s,e){return new qi({values:s,typeName:Be.ZodEnum,...qe(e)})}class qi extends Qe{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),n=this._def.values;return oe(t,{expected:rt.joinValues(n),received:t.parsedType,code:ee.invalid_type}),Oe}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),n=this._def.values;return oe(t,{received:t.data,code:ee.invalid_enum_value,options:n}),Oe}return Tn(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return qi.create(e,{...this._def,...t})}exclude(e,t=this._def){return qi.create(this.options.filter(n=>!e.includes(n)),{...this._def,...t})}}qi.create=Vh;class hc extends Qe{_parse(e){const t=rt.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==me.string&&n.parsedType!==me.number){const i=rt.objectValues(t);return oe(n,{expected:rt.joinValues(i),received:n.parsedType,code:ee.invalid_type}),Oe}if(this._cache||(this._cache=new Set(rt.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const i=rt.objectValues(t);return oe(n,{received:n.data,code:ee.invalid_enum_value,options:i}),Oe}return Tn(e.data)}get enum(){return this._def.values}}hc.create=(s,e)=>new hc({values:s,typeName:Be.ZodNativeEnum,...qe(e)});class Aa extends Qe{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==me.promise&&t.common.async===!1)return oe(t,{code:ee.invalid_type,expected:me.promise,received:t.parsedType}),Oe;const n=t.parsedType===me.promise?t.data:Promise.resolve(t.data);return Tn(n.then(i=>this._def.type.parseAsync(i,{path:t.path,errorMap:t.common.contextualErrorMap})))}}Aa.create=(s,e)=>new Aa({type:s,typeName:Be.ZodPromise,...qe(e)});class Xi extends Qe{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===Be.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:n}=this._processInputParams(e),i=this._def.effect||null,r={addIssue:a=>{oe(n,a),a.fatal?t.abort():t.dirty()},get path(){return n.path}};if(r.addIssue=r.addIssue.bind(r),i.type==="preprocess"){const a=i.transform(n.data,r);if(n.common.async)return Promise.resolve(a).then(async o=>{if(t.value==="aborted")return Oe;const c=await this._def.schema._parseAsync({data:o,path:n.path,parent:n});return c.status==="aborted"?Oe:c.status==="dirty"||t.value==="dirty"?_r(c.value):c});{if(t.value==="aborted")return Oe;const o=this._def.schema._parseSync({data:a,path:n.path,parent:n});return o.status==="aborted"?Oe:o.status==="dirty"||t.value==="dirty"?_r(o.value):o}}if(i.type==="refinement"){const a=o=>{const c=i.refinement(o,r);if(n.common.async)return Promise.resolve(c);if(c instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(n.common.async===!1){const o=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return o.status==="aborted"?Oe:(o.status==="dirty"&&t.dirty(),a(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(o=>o.status==="aborted"?Oe:(o.status==="dirty"&&t.dirty(),a(o.value).then(()=>({status:t.value,value:o.value}))))}if(i.type==="transform")if(n.common.async===!1){const a=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!Fs(a))return Oe;const o=i.transform(a.value,r);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(a=>Fs(a)?Promise.resolve(i.transform(a.value,r)).then(o=>({status:t.value,value:o})):Oe);rt.assertNever(i)}}Xi.create=(s,e,t)=>new Xi({schema:s,typeName:Be.ZodEffects,effect:e,...qe(t)}),Xi.createWithPreprocess=(s,e,t)=>new Xi({schema:e,effect:{type:"preprocess",transform:s},typeName:Be.ZodEffects,...qe(t)});class pi extends Qe{_parse(e){return this._getType(e)===me.undefined?Tn(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}pi.create=(s,e)=>new pi({innerType:s,typeName:Be.ZodOptional,...qe(e)});class Ki extends Qe{_parse(e){return this._getType(e)===me.null?Tn(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}Ki.create=(s,e)=>new Ki({innerType:s,typeName:Be.ZodNullable,...qe(e)});class Ra extends Qe{_parse(e){const{ctx:t}=this._processInputParams(e);let n=t.data;return t.parsedType===me.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Ra.create=(s,e)=>new Ra({innerType:s,typeName:Be.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...qe(e)});class Ca extends Qe{_parse(e){const{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},i=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return ya(i)?i.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new di(n.common.issues)},input:n.data})})):{status:"valid",value:i.status==="valid"?i.value:this._def.catchValue({get error(){return new di(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}}Ca.create=(s,e)=>new Ca({innerType:s,typeName:Be.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...qe(e)});class Hh extends Qe{_parse(e){if(this._getType(e)!==me.nan){const n=this._getOrReturnCtx(e);return oe(n,{code:ee.invalid_type,expected:me.nan,received:n.parsedType}),Oe}return{status:"valid",value:e.data}}}Hh.create=s=>new Hh({typeName:Be.ZodNaN,...qe(s)});class Wh extends Qe{_parse(e){const{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}}class dc extends Qe{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return r.status==="aborted"?Oe:r.status==="dirty"?(t.dirty(),_r(r.value)):this._def.out._parseAsync({data:r.value,path:n.path,parent:n})})();{const i=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return i.status==="aborted"?Oe:i.status==="dirty"?(t.dirty(),{status:"dirty",value:i.value}):this._def.out._parseSync({data:i.value,path:n.path,parent:n})}}static create(e,t){return new dc({in:e,out:t,typeName:Be.ZodPipeline})}}class Pa extends Qe{_parse(e){const t=this._def.innerType._parse(e),n=i=>(Fs(i)&&(i.value=Object.freeze(i.value)),i);return ya(t)?t.then(i=>n(i)):n(t)}unwrap(){return this._def.innerType}}Pa.create=(s,e)=>new Pa({innerType:s,typeName:Be.ZodReadonly,...qe(e)});var Be;(function(s){s.ZodString="ZodString",s.ZodNumber="ZodNumber",s.ZodNaN="ZodNaN",s.ZodBigInt="ZodBigInt",s.ZodBoolean="ZodBoolean",s.ZodDate="ZodDate",s.ZodSymbol="ZodSymbol",s.ZodUndefined="ZodUndefined",s.ZodNull="ZodNull",s.ZodAny="ZodAny",s.ZodUnknown="ZodUnknown",s.ZodNever="ZodNever",s.ZodVoid="ZodVoid",s.ZodArray="ZodArray",s.ZodObject="ZodObject",s.ZodUnion="ZodUnion",s.ZodDiscriminatedUnion="ZodDiscriminatedUnion",s.ZodIntersection="ZodIntersection",s.ZodTuple="ZodTuple",s.ZodRecord="ZodRecord",s.ZodMap="ZodMap",s.ZodSet="ZodSet",s.ZodFunction="ZodFunction",s.ZodLazy="ZodLazy",s.ZodLiteral="ZodLiteral",s.ZodEnum="ZodEnum",s.ZodEffects="ZodEffects",s.ZodNativeEnum="ZodNativeEnum",s.ZodOptional="ZodOptional",s.ZodNullable="ZodNullable",s.ZodDefault="ZodDefault",s.ZodCatch="ZodCatch",s.ZodPromise="ZodPromise",s.ZodBranded="ZodBranded",s.ZodPipeline="ZodPipeline",s.ZodReadonly="ZodReadonly"})(Be||(Be={}));const dt=ui.create,mt=ks.create,Jn=ic.create,jh=ac.create;Ri.create;const Us=Qn.create,Mt=zt.create,qh=Sa.create,Xh=oc.create;wa.create,ji.create;const uc=Ta.create,Re=Ea.create,Ia=qi.create;Aa.create,pi.create,Ki.create;const Gn=2,Je="playedu-game-sdk",Tt=qh([Re(1),Re(2)]),Db=qh([mt().finite(),dt().max(64),Jn()]),La=uc(Db);Xh("type",[Mt({channel:Re(Je),protocolVersion:Tt,type:Re("ready"),gameId:dt().min(2).max(40),gameVersion:dt().min(1).max(32)}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("requestQuestion"),mode:Ia(["inline","overlay"]).optional(),maxChoices:mt().int().min(2).max(4).optional(),context:dt().max(48).optional(),reason:dt().max(40).optional()}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("submitAnswer"),token:dt().min(4).max(40),choiceIndex:mt().int().min(-1).max(3),responseMs:mt().int().min(0).max(12e4)}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("reportPerformance"),value:mt().finite().min(0).max(1e7),difficulty:dt().min(1).max(24),crashes:mt().int().min(0).max(500).optional(),matchResult:Mt({placement:mt().int().min(1).max(16),totalPlayers:mt().int().min(2).max(16),margin:mt().min(0).max(1).default(.5),opponentIds:Us(dt().max(48)).max(15).default([]),vsBotsOnly:Jn().default(!1)}).optional(),final:Jn().optional()}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("room"),data:uc(jh())}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("hostKey"),key:Ia(["r","t"])}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("loading"),pct:mt().min(0).max(100)}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("presenceJoin"),roomKey:dt().min(1).max(48),maxPlayers:mt().int().min(2).max(12).optional()}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("presenceUpdate"),state:La}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("presenceEvent"),eventType:dt().min(1).max(32),payload:La.optional()}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("saveGhost"),durationMs:mt().int().min(1e3).max(6e5),frames:Us(mt().finite()).max(600)})]);const Fb="gift",kb=Xh("type",[Mt({channel:Re(Je),protocolVersion:Tt,type:Re("init"),difficulty:dt().min(1).max(24),roundLengthSec:mt().int().min(15).max(3600),reducedMotion:Jn(),perfIntervalMs:mt().int().min(5e3).max(3e4),presenceHz:mt().min(1).max(6).optional(),muted:Jn().optional(),volume:mt().min(0).max(1).optional(),playerId:dt().max(64).optional(),playerName:dt().max(40).optional(),packId:dt().max(40).optional(),seed:mt().int().min(0).optional(),variant:dt().max(40).optional(),bots:Jn().optional(),botSkill:Ia(["easy","normal","hard"]).optional(),questions:Jn().optional(),questionGap:mt().min(.25).max(4).optional()}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("roundStart"),round:mt().int().min(1),difficulty:dt().min(1).max(24),roundEndsAt:mt(),seed:mt().int().min(0).optional(),variant:dt().max(40).optional(),roundLengthSec:mt().int().min(15).max(3600).optional()}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("roundEnd"),round:mt().int().min(1)}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("pause")}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("resume")}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("questionStart")}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("inlineQuestion"),token:dt().min(4).max(40),prompt:dt().max(500),choices:Us(dt().max(500)).min(2).max(4),imageUrl:dt().max(500).nullable().optional(),timeLimitSec:mt().int().min(5).max(60),context:dt().max(48).optional()}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("questionResult"),token:dt().max(40).optional(),correct:Jn(),streak:mt().int().min(0),pointsDelta:mt().int(),correctAnswer:dt().max(500).optional()}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("penaltyStart"),durationMs:mt().int().min(0).max(15e3),reason:Ia(["wrong_answer","timeout"])}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("penaltyEnd")}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("presencePeers"),roomKey:dt(),peers:Us(Mt({id:dt(),name:dt(),avatar:dt().nullable().optional(),bot:Jn().optional(),state:La.optional()}))}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("presenceEvent"),fromId:dt(),eventType:dt(),payload:La.optional()}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("ghostsLoaded"),ghosts:Us(Mt({id:dt(),name:dt(),durationMs:mt().int(),frames:Us(mt())}))}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("room"),data:uc(jh())}),Mt({channel:Re(Je),protocolVersion:Tt,type:Re("audioSettings"),muted:Jn(),volume:mt().min(0).max(1)})]);function Nb(s,e="*"){let t=12e3,n=0,i=333,r=0,a={};const o=new Set,c=new Set,l=u=>{const f=kb.safeParse(u.data);if(!f.success)return;const m=f.data;switch(m.type){case"init":t=m.perfIntervalMs,m.presenceHz&&(i=Math.max(200,Math.round(1e3/Math.min(4,m.presenceHz)))),s.onInit?.(m);break;case"roundStart":s.onRoundStart?.(m);break;case"roundEnd":s.onRoundEnd?.(m);break;case"pause":s.onPause?.();break;case"resume":s.onResume?.();break;case"questionStart":s.onQuestionStart?.();break;case"inlineQuestion":s.onInlineQuestion?.(m);break;case"questionResult":s.onQuestionResult?.(m);break;case"penaltyStart":s.onPenaltyStart?.(m);break;case"penaltyEnd":s.onPenaltyEnd?.();break;case"presencePeers":for(const b of o)b(m.peers,m.roomKey);break;case"presenceEvent":for(const b of c)b(m.fromId,m.eventType,m.payload);break;case"ghostsLoaded":s.onGhostsLoaded?.(m.ghosts);break;case"room":s.onRoom?.(m.data);break;case"audioSettings":s.onAudioSettings?.(m.muted,m.volume);break}};typeof window<"u"&&window.addEventListener("message",l);const h=u=>{typeof window<"u"&&window.parent&&window.parent!==window&&window.parent.postMessage(u,e)};return{protocolVersion:Gn,ready(u,f){h({channel:Je,protocolVersion:Gn,type:"ready",gameId:u,gameVersion:f})},requestQuestion(u){h(typeof u=="string"||!u?{channel:Je,protocolVersion:Gn,type:"requestQuestion",mode:"overlay",reason:u}:{channel:Je,protocolVersion:Gn,type:"requestQuestion",mode:u.mode??"inline",maxChoices:u.maxChoices,context:u.context,reason:u.reason})},submitAnswer(u,f,m){h({channel:Je,protocolVersion:Gn,type:"submitAnswer",token:u,choiceIndex:f,responseMs:Math.max(0,Math.round(m))})},reportPerformance(u){const f=Date.now();!u.final&&f-n<t*.85||(n=f,h({channel:Je,protocolVersion:Gn,type:"reportPerformance",value:Math.max(0,Math.round(u.value)),difficulty:u.difficulty,crashes:u.crashes,matchResult:u.matchResult?{placement:u.matchResult.placement,totalPlayers:u.matchResult.totalPlayers,margin:u.matchResult.margin??.5,opponentIds:u.matchResult.opponentIds??[],vsBotsOnly:u.matchResult.vsBotsOnly??!1}:void 0,final:u.final}))},saveGhost(u,f){h({channel:Je,protocolVersion:Gn,type:"saveGhost",durationMs:Math.max(1e3,Math.round(u)),frames:f.slice(0,600)})},presence:{join(u,f=8){a={},h({channel:Je,protocolVersion:Gn,type:"presenceJoin",roomKey:u,maxPlayers:f})},update(u){const f=Date.now();if(f-r<i)return;const m={};let b=0;for(const[g,p]of Object.entries(u))a[g]!==p&&(m[g]=p,a[g]=p,b++);b!==0&&(r=f,h({channel:Je,protocolVersion:Gn,type:"presenceUpdate",state:m}))},event(u,f){h({channel:Je,protocolVersion:Gn,type:"presenceEvent",eventType:u,payload:f})},onPeers(u){return o.add(u),()=>o.delete(u)},onEvent(u){return c.add(u),()=>c.delete(u)}},sendRoom(u){h({channel:Je,protocolVersion:Gn,type:"room",data:u})},destroy(){typeof window<"u"&&window.removeEventListener("message",l),o.clear(),c.clear()}}}class Ub{constructor(e,t){Me(this,"deps");Me(this,"ready",null);Me(this,"wanted",!1);Me(this,"lastReq");Me(this,"polling",!1);Me(this,"round",0);Me(this,"timedOut",new Set);this.deps=e,this.lastReq=t}want(e){if(this.lastReq=e,this.ready){const t=this.ready;this.ready=null,queueMicrotask(()=>this.deps.deliver(t));return}this.wanted=!0,this.poll()}cancel(){this.wanted=!1}giveBack(e){this.ready??(this.ready=e)}receive(e){this.wanted?(this.wanted=!1,this.deps.deliver(e)):this.ready=e}startRound(e){e!==this.round&&(this.round=e,this.ready=null,this.poll())}prefetch(){this.poll()}markTimedOut(e){this.timedOut.add(e)}consumeTimeout(e){return e!==void 0&&this.timedOut.delete(e)}get hasReady(){return this.ready!==null}poll(){if(this.polling)return;this.polling=!0;const e=this.deps.setTimer??((n,i)=>setTimeout(n,i)),t=()=>{if(this.ready){this.polling=!1;return}this.deps.request(this.lastReq),e(t,this.deps.retryMs??700)};t()}}const Ob=["#2f6bff","#e6246f","#12a150","#f59e0b"],Bb=["A","B","C","D"],zb=['<circle cx="8" cy="8" r="6"/>','<path d="M8 1l7 7-7 7-7-7z"/>','<path d="M8 2l7 12H1z"/>','<rect x="2.5" y="2.5" width="11" height="11" rx="2"/>'],Kh=113.1,Gb=`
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
`;let yr=null;function Vb(s){yr=s&&/^https:\/\//.test(s)?s:null}class Hb{constructor(e,t){Me(this,"hudRoot");Me(this,"opts");Me(this,"el");Me(this,"prompt");Me(this,"tag");Me(this,"img");Me(this,"grid");Me(this,"ring");Me(this,"secs");Me(this,"chips",[]);Me(this,"lit",-1);if(this.hudRoot=e,this.opts=t,!document.getElementById("qr-css")){const i=document.createElement("style");i.id="qr-css",i.textContent=Gb,document.head.appendChild(i)}this.el=document.createElement("div"),this.el.className="qr",this.el.dataset.testid="question-ribbon",this.el.setAttribute("role","group"),this.el.setAttribute("aria-label","Question"),this.el.style.setProperty("--qr-accent",t.accent),this.el.innerHTML=`<div class="qr-head"><img class="qr-img" alt="Picture for this question" hidden><div class="qr-text"><span class="qr-tag"></span><div class="qr-prompt" data-testid="question-prompt" aria-live="polite"></div></div><div class="qr-ring"><svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="18" fill="none" stroke="#e4e7f5" stroke-width="5"/><circle class="qr-prog" cx="23" cy="23" r="18" fill="none" stroke-width="5" stroke-linecap="round" stroke-dasharray="${Kh}"/></svg><span></span></div></div><div class="qr-grid"></div>`;const n=i=>this.el.querySelector(i);this.prompt=n(".qr-prompt"),this.tag=n(".qr-tag"),this.img=n(".qr-img"),this.grid=n(".qr-grid"),this.ring=n(".qr-prog"),this.secs=n(".qr-ring span"),e.appendChild(this.el)}get isOpen(){return this.el.classList.contains("on")}show(e,t,n={}){this.prompt.textContent=e,this.tag.textContent=n.tag??"",this.tag.hidden=!n.tag,this.img.hidden=yr===null,yr?this.img.src=yr:this.img.removeAttribute("src"),yr=null,this.lit=-1,this.grid.style.setProperty("--qr-n",String(t.length)),this.grid.replaceChildren(),this.chips=t.map((i,r)=>{const a=document.createElement("button");return a.type="button",a.className=`qr-chip${i.label.length>34?" long":""}`,a.dataset.laneIdx=String(r),a.tabIndex=n.pickable?0:-1,a.style.setProperty("--c",Ob[r%4]),a.style.setProperty("--t",r%4===3?"#0b0f19":"#fff"),a.innerHTML=`<b>${n.digits?r+1:Bb[r]??r+1}<svg viewBox="0 0 16 16" aria-hidden="true">${zb[r%4]}</svg></b><span></span>`,a.querySelector("span").textContent=i.label,n.pickable&&a.addEventListener("click",()=>this.opts.onPick?.(r)),this.grid.appendChild(a),a}),this.el.classList.toggle("pick",!!n.pickable),this.el.classList.remove("aim","hurry"),this.el.classList.add("on"),this.hudRoot.classList.add("qr-open")}hide(){this.el.classList.remove("on"),this.hudRoot.classList.remove("qr-open"),this.chips=[],this.lit=-1}setLit(e){e!==this.lit&&(this.lit=e,this.el.classList.toggle("aim",e>=0),this.chips.forEach((t,n)=>{t.classList.toggle("lit",n===e),t.dataset.lit=String(n===e)}))}get litIndex(){return this.lit}setTime(e,t){const n=Math.max(0,e);this.secs.textContent=String(Math.ceil(n)),this.ring.setAttribute("stroke-dashoffset",(Kh*(1-Math.min(1,n/Math.max(1,t)))).toFixed(1)),this.ring.setAttribute("stroke",n<=3?"#ff4d6d":"#21c17a"),this.el.classList.toggle("hurry",n<=3)}get promptFontPx(){return this.isOpen&&parseFloat(getComputedStyle(this.prompt).fontSize)||0}}function Wb(s,e,t,n){const i=e.trim().split(/\s+/);for(let r=n.max;;r-=2){s.font=`${n.weight} ${r}px ${n.family}`;const a=[];let o="";for(const u of i){const f=o?`${o} ${u}`:u;o&&s.measureText(f).width>t.w?(a.push(o),o=u):o=f}o&&a.push(o);const c=r*1.12;if(!(a.length*c<=t.h&&a.every(u=>s.measureText(u).width<=t.w))&&r>n.min)continue;const h=a.slice(0,Math.max(1,Math.floor(t.h/c)));h.length<a.length&&(h[h.length-1]=`${h[h.length-1].slice(0,-1)}…`),s.textAlign="center",s.textBaseline="middle";const d=t.y+t.h/2-(h.length-1)*c/2;h.forEach((u,f)=>s.fillText(u,t.x+t.w/2,d+f*c,t.w));return}}const $h=[{prompt:"What is 8 × 7?",choices:["56","54","63","48"],correctIndex:0},{prompt:"Which planet is closest to the Sun?",choices:["Mercury","Venus","Mars","Earth"],correctIndex:0},{prompt:"What is the capital of Japan?",choices:["Tokyo","Kyoto","Osaka","Sapporo"],correctIndex:0},{prompt:"Water boils at what temperature (°C)?",choices:["100°C","90°C","80°C","120°C"],correctIndex:0},{prompt:"How many continents are on Earth?",choices:["7","6","5","8"],correctIndex:0},{prompt:"Which gas do plants absorb for photosynthesis?",choices:["Carbon dioxide","Oxygen","Helium","Neon"],correctIndex:0}];function jb(s){const e=typeof window<"u"&&window.parent===window;let t=0,n=0;const i=new Map;let r=0,a=!0,o=1;const c=s.handlers,l=Nb({...c,onInit:d=>{a=d.questions!==!1,o=d.questionGap??1,c.onInit?.(d)},onRoundStart:d=>{h.startRound(d.round),c.onRoundStart?.(d)},onInlineQuestion:d=>h.receive(d),onQuestionResult:d=>{if(h.consumeTimeout(d.token)){r=Date.now()+1e3;return}c.onQuestionResult?.(d)},onPenaltyStart:d=>{Date.now()<r||c.onPenaltyStart?.(d)}}),h=new Ub({request:d=>{a&&l.requestQuestion({mode:"inline",...d})},deliver:d=>{Vb(d.imageUrl),c.onInlineQuestion?.(d)}},{maxChoices:4});if(queueMicrotask(()=>l.ready(s.gameId,s.gameVersion)),!e){const d=s.sabotageKeys??{throwIt:"R",next:"T"};window.addEventListener("keydown",u=>{const f=u.code===`Key${d.throwIt}`?"r":u.code===`Key${d.next}`?"t":null;!f||u.repeat||u.ctrlKey||u.metaKey||u.altKey||window.parent.postMessage({channel:"playedu-game-sdk",protocolVersion:2,type:"hostKey",key:f},"*")})}return e&&window.setTimeout(()=>{s.handlers.onInit?.({channel:"playedu-game-sdk",protocolVersion:2,type:"init",difficulty:"normal",roundLengthSec:90,reducedMotion:!1,perfIntervalMs:1e4,presenceHz:3,muted:!1,volume:.7,playerId:"local_player",playerName:"Player"}),s.handlers.onRoundStart?.({channel:"playedu-game-sdk",protocolVersion:2,type:"roundStart",round:1,difficulty:"normal",roundEndsAt:Date.now()+9e4})},150),{client:l,isStandalone:e,get questions(){return a},get questionGap(){return o},requestInlineQuestion(d){if(a){if(e){const u=$h[t%$h.length];t++;const f=d?.maxChoices??4,m=Array.from({length:Math.min(f,u.choices.length)},(_,R)=>R),b=t%m.length,g=m.map((_,R)=>m[(R+b)%m.length]),p=g.map(_=>u.choices[_]),v=g.indexOf(u.correctIndex),S=`demo_${t}`;i.set(S,{idx:v,text:u.choices[u.correctIndex]}),s.handlers.onInlineQuestion?.({channel:"playedu-game-sdk",protocolVersion:2,type:"inlineQuestion",token:S,prompt:u.prompt,choices:p,timeLimitSec:15,context:d?.context});return}h.want(d??{maxChoices:4})}},cancelInlineQuestion:()=>h.cancel(),returnInlineQuestion:d=>h.giveBack(d),submitTimeout(d,u){return e?!1:(h.markTimedOut(d),l.submitAnswer(d,-1,u),h.prefetch(),!0)},submitInlineAnswer(d,u,f){if(e&&i.has(d)){const m=i.get(d);i.delete(d);const b=u===m.idx;n=b?n+1:0,s.handlers.onQuestionResult?.({channel:"playedu-game-sdk",protocolVersion:2,type:"questionResult",token:d,correct:b,streak:n,pointsDelta:b?120:-25,correctAnswer:m.text}),b||(s.handlers.onPenaltyStart?.({channel:"playedu-game-sdk",protocolVersion:2,type:"penaltyStart",durationMs:2500,reason:"wrong_answer"}),window.setTimeout(()=>s.handlers.onPenaltyEnd?.(),2500));return}l.submitAnswer(d,u,f),h.prefetch()},onPeers:d=>l.presence.onPeers(d),onEvent:d=>l.presence.onEvent(d)}}class qb{constructor(e){Me(this,"apply");Me(this,"reasons",new Set);this.apply=e,document.addEventListener("visibilitychange",()=>this.set("hidden",document.hidden))}set(e,t){const n=this.reasons.size>0;t?this.reasons.add(e):this.reasons.delete(e);const i=this.reasons.size>0;n!==i&&this.apply(i)}has(e){return this.reasons.has(e)}}const Mr=52,fc=9;function Xb(s,e){const t=Math.hypot(s,e);if(t<fc)return{axisX:0,axisY:0,left:!1,right:!1,up:!1,down:!1};const n=Math.min(1,(t-fc)/(Mr-fc-8)),[i,r]=[s/t,e/t];return{axisX:i*n,axisY:r*n,left:i<-.383,right:i>.383,up:r<-.383,down:r>.383}}function Kb(s,e){s.style.touchAction="none";const t=!!window.matchMedia?.("(pointer: coarse)").matches,n=document.createElement("div");n.setAttribute("aria-hidden","true"),n.className="gk-stick",n.style.cssText=`position:absolute;left:22px;bottom:clamp(20px,9vh,84px);width:${Mr*2+12}px;height:${Mr*2+12}px;border-radius:50%;background:rgba(11,15,25,.34);border:3px solid rgba(255,255,255,.6);z-index:11;pointer-events:none;opacity:.6;transition:opacity .15s;display:${t?"block":"none"};`;const i=document.createElement("div");i.style.cssText="position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px;border-radius:50%;background:#fff;box-shadow:0 3px 0 rgba(0,0,0,.35);",n.append(i),s.append(n);let r=null,[a,o]=[0,0];const c=(f,m)=>{Object.assign(e.state,Xb(f,m)),i.style.transform=`translate(${f}px,${m}px)`},l=()=>{r=null,c(0,0),n.style.transform="",n.style.opacity=".6"},h=f=>{if(f.pointerType==="mouse"||r!==null||!(f.target===s||f.target instanceof HTMLCanvasElement))return;const m=s.getBoundingClientRect(),[b,g]=[f.clientX-m.left,f.clientY-m.top];if(b>m.width*.46||g<m.height*.28)return;f.preventDefault(),f.stopPropagation(),r=f.pointerId,n.style.display="block";const p=Mr+6;n.style.transform="";const v=n.getBoundingClientRect();[a,o]=[Math.max(p*.8,b),Math.min(m.height-p*.8,g)],n.style.transform=`translate(${a-(v.left-m.left+p)}px,${o-(v.top-m.top+p)}px)`,n.style.opacity="1",c(b-a,g-o)},d=f=>{if(f.pointerId!==r)return;f.stopPropagation();const m=s.getBoundingClientRect(),[b,g]=[f.clientX-m.left-a,f.clientY-m.top-o],p=Math.min(1,Mr/Math.max(1,Math.hypot(b,g)));c(b*p,g*p)},u=f=>{f.pointerId===r&&l()};s.addEventListener("pointerdown",h,{capture:!0}),window.addEventListener("pointermove",d,{capture:!0}),window.addEventListener("pointerup",u,{capture:!0}),window.addEventListener("pointercancel",u,{capture:!0}),window.addEventListener("blur",l)}function $b(s,e,t){let n=null,[i,r,a,o]=[0,0,0,0];s.addEventListener("pointerdown",l=>{n!==null||!(l.target===s||l.target instanceof HTMLCanvasElement)||([n,i,r,a,o]=[l.pointerId,l.clientX,l.clientY,0,l.timeStamp])}),window.addEventListener("pointermove",l=>{if(l.pointerId!==n)return;const[h,d]=[l.clientX-i,l.clientY-r];[i,r]=[l.clientX,l.clientY];const u=a;a+=Math.abs(h)+Math.abs(d),(l.pointerType==="mouse"||u>12)&&e(h,d)});const c=l=>{l.pointerId===n&&(n=null,l.type==="pointerup"&&l.pointerType!=="mouse"&&a<=12&&l.timeStamp-o<300&&t?.())};return window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c),window.addEventListener("blur",()=>n=null),{get held(){return n!==null}}}function Yb(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,c=new Ot;let l=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let m=0;m<f.count;++m)d.push(f.getX(m)+h);h+=s[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=Yh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in a){const d=a[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let b=0;b<a[h].length;++b)f.push(a[h][b][u]);const m=Yh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Yh(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new tt(a,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const d=c/t;for(let u=0,f=h.count;u<f;u++)for(let m=0;m<t;m++){const b=h.getComponent(u,m);o.setComponent(u+d,m,b)}}else a.set(h.array,c);c+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Zh(s,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===2||e===1){let t=s.getIndex();if(t===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===2)for(let a=1;a<=n;a++)i.push(t.getX(0)),i.push(t.getX(a)),i.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(t.getX(a)),i.push(t.getX(a+1)),i.push(t.getX(a+2))):(i.push(t.getX(a+2)),i.push(t.getX(a+1)),i.push(t.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Zb extends Cs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new n_(t)}),this.register(function(t){return new i_(t)}),this.register(function(t){return new u_(t)}),this.register(function(t){return new f_(t)}),this.register(function(t){return new p_(t)}),this.register(function(t){return new r_(t)}),this.register(function(t){return new a_(t)}),this.register(function(t){return new o_(t)}),this.register(function(t){return new c_(t)}),this.register(function(t){return new t_(t)}),this.register(function(t){return new l_(t)}),this.register(function(t){return new s_(t)}),this.register(function(t){return new d_(t)}),this.register(function(t){return new h_(t)}),this.register(function(t){return new Jb(t)}),this.register(function(t){return new m_(t)}),this.register(function(t){return new g_(t)})}load(e,t,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=gr.extractUrlBase(e);a=gr.resolveURL(l,this.path)}else a=gr.extractUrlBase(e);this.manager.itemStart(e);const o=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Xl(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Qh){try{a[Ze.KHR_BINARY_GLTF]=new b_(e)}catch(d){i&&i(d);return}r=JSON.parse(a[Ze.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new P_(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case Ze.KHR_MATERIALS_UNLIT:a[d]=new e_;break;case Ze.KHR_DRACO_MESH_COMPRESSION:a[d]=new __(r,this.dracoLoader);break;case Ze.KHR_TEXTURE_TRANSFORM:a[d]=new x_;break;case Ze.KHR_MESH_QUANTIZATION:a[d]=new v_;break;default:u.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Qb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ze={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Jb{constructor(e){this.parser=e,this.name=Ze.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new Te(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],on);const d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ql(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Lf(h),l.distance=d;break;case"spot":l=new Pf(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}}class e_{constructor(){this.name=Ze.KHR_MATERIALS_UNLIT}getMaterialType(){return Bn}extendParams(e,t,n){const i=[];e.color=new Te(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],on),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(i)}}class t_{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class n_{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(o,o)}return Promise.all(r)}}class i_{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class s_{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class r_{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],on)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",a.sheenColorTexture,Lt)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class a_{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class o_{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(o[0],o[1],o[2],on),Promise.all(r)}}class c_{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class l_{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(o[0],o[1],o[2],on),a.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",a.specularColorTexture,Lt)),Promise.all(r)}}class h_{constructor(e){this.parser=e,this.name=Ze.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}}class d_{constructor(e){this.parser=e,this.name=Ze.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class u_{constructor(e){this.parser=e,this.name=Ze.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class f_{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class p_{constructor(e){this.parser=e,this.name=Ze.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class m_{constructor(e){this.name=Ze.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,d=i.byteStride,u=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,d,u,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*d);return a.decodeGltfBuffer(new Uint8Array(f),h,d,u,i.mode,i.filter),f})})}else return null}}class g_{constructor(e){this.name=Ze.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==En.TRIANGLES&&l.mode!==En.TRIANGLE_STRIP&&l.mode!==En.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{const h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(const m of d){const b=new Le,g=new C,p=new Wt,v=new C(1,1,1),S=new dr(m.geometry,m.material,u);for(let _=0;_<u;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&v.fromBufferAttribute(c.SCALE,_),S.setMatrixAt(_,b.compose(g,p,v));for(const _ in c)if(_==="_COLOR_0"){const R=c[_];S.instanceColor=new Io(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);Ct.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),f.push(S)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Qh="glTF",Sr=12,Jh={JSON:1313821514,BIN:5130562};class b_{constructor(e){this.name=Ze.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Sr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Sr,r=new DataView(e,Sr);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Jh.JSON){const l=new Uint8Array(e,Sr+a,o);this.content=n.decode(l)}else if(c===Jh.BIN){const l=Sr+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class __{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ze.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(const h in a){const d=mc[h]||h.toLowerCase();o[d]=a[h]}for(const h in e.attributes){const d=mc[h]||h.toLowerCase();if(a[h]!==void 0){const u=n.accessors[e.attributes[h]],f=Os[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const b=f.attributes[m],g=c[m];g!==void 0&&(b.normalized=g)}d(f)},o,l,on,u)})})}}class x_{constructor(){this.name=Ze.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class v_{constructor(){this.name=Ze.KHR_MESH_QUANTIZATION}}class ed extends pr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=i-t,d=(n-t)/h,u=d*d,f=u*d,m=e*l,b=m-l,g=-2*f+3*u,p=f-u,v=1-g,S=p-u+d;for(let _=0;_!==o;_++){const R=a[b+_+o],A=a[b+_+c]*h,E=a[m+_+o],L=a[m+_]*h;r[_]=v*R+S*A+g*E+p*L}return r}}const y_=new Wt;class M_ extends ed{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return y_.fromArray(r).normalize().toArray(r),r}}const En={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Os={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},td={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},nd={33071:1001,33648:1002,10497:1e3},pc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ci={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},S_={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},gc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function w_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new zn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),s.DefaultMaterial}function $i(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function T_(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(i=!0),d.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){const d=e[l];if(n){const u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;a.push(u)}if(i){const u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;o.push(u)}if(r){const u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const h=l[0],d=l[1],u=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function E_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function A_(s){let e;const t=s.extensions&&s.extensions[Ze.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+bc(t.attributes):e=s.indices+":"+bc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+bc(s.targets[n]);return e}function bc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function _c(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function R_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const C_=new Le;class P_{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Qb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Kl(this.options.manager):this.textureLoader=new Ff(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xl(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return $i(r,o,i),mi(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const a=t[i].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,h]of a.children.entries())r(h,o.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ze.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(gr.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const a=pc[i.type],o=Os[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new tt(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=pc[i.type],l=Os[i.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let b,g;if(f&&f!==d){const p=Math.floor(u/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let S=t.cache.get(v);S||(b=new l(o,p*f,i.count*f/h),S=new af(b,f/h),t.cache.add(v,S)),g=new Ro(S,c,u%f/h,m)}else o===null?b=new l(i.count*c):b=new l(o,u,i.count*c),g=new tt(b,c,m);if(i.sparse!==void 0){const p=pc.SCALAR,v=Os[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,R=new v(a[1],S,i.sparse.count*p),A=new l(a[2],_,i.sparse.count*c);o!==null&&(g=new tt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let E=0,L=R.length;E<L;E++){const w=R[E];if(g.setX(w,A[E*c]),c>=2&&g.setY(w,A[E*c+1]),c>=3&&g.setZ(w,A[E*c+2]),c>=4&&g.setW(w,A[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const i=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return h.magFilter=td[u.magFilter]||1006,h.minFilter=td[u.minFilter]||1008,h.wrapS=nd[u.wrapS]||1e3,h.wrapT=nd[u.wrapT]||1e3,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==1003&&h.minFilter!==1006,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=i.images[e],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;const u=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(u),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let m=u;t.isImageBitmapLoader===!0&&(m=function(b){const g=new Ht(b);g.needsUpdate=!0,u(g)}),t.load(gr.resolveURL(d,r.path),m,void 0,f)})}).then(function(d){return l===!0&&o.revokeObjectURL(c),mi(d,a),d.userData.mimeType=a.mimeType||R_(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ze.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ze.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[Ze.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new zl,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new kl,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return zn}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let a;const o={},c=r.extensions||{},l=[];if(c[Ze.KHR_MATERIALS_UNLIT]){const d=i[Ze.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{const d=r.pbrMetallicRoughness||{};if(o.color=new Te(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){const u=d.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],on),o.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Lt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=2);const h=r.alphaMode||gc.OPAQUE;if(h===gc.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===gc.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Bn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){const d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==Bn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Bn){const d=r.emissiveFactor;o.emissive=new Te().setRGB(d[0],d[1],d[2],on)}return r.emissiveTexture!==void 0&&a!==Bn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(l).then(function(){const d=new a(o);return r.name&&(d.name=r.name),mi(d,r),t.associations.set(d,{materials:e}),r.extensions&&$i(i,d,r),d})}createUniqueName(e){const t=gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Ze.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return id(c,o,t)})}const a=[];for(let o=0,c=e.length;o<c;o++){const l=e[o],h=A_(l),d=i[h];if(d)a.push(d.promise);else{let u;l.extensions&&l.extensions[Ze.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=id(new Ot,l,t),i[h]={primitive:l,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const h=a[c].material===void 0?w_(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,m=h.length;f<m;f++){const b=h[f],g=a[f];let p;const v=l[f];if(g.mode===En.TRIANGLES||g.mode===En.TRIANGLE_STRIP||g.mode===En.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Cl(b,v):new Pt(b,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===En.TRIANGLE_STRIP?p.geometry=Zh(p.geometry,1):g.mode===En.TRIANGLE_FAN&&(p.geometry=Zh(p.geometry,2));else if(g.mode===En.LINES)p=new uf(b,v);else if(g.mode===En.LINE_STRIP)p=new ko(b,v);else if(g.mode===En.LINE_LOOP)p=new ff(b,v);else if(g.mode===En.POINTS)p=new da(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&E_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),mi(p,r),g.extensions&&$i(i,p,g),t.assignFinalMaterial(p),d.push(p)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&$i(i,d[0],r),d[0];const u=new vn;r.extensions&&$i(i,u,r),t.associations.set(u,{meshes:e});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ln(ki.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new pa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,h=a.length;l<h;l++){const d=a[l];if(d){o.push(d);const u=new Le;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new na(o,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let d=0,u=i.channels.length;d<u;d++){const f=i.channels[d],m=i.samplers[f.sampler],b=f.target,g=b.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,v=i.parameters!==void 0?i.parameters[m.output]:m.output;b.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",v)),l.push(m),h.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){const u=d[0],f=d[1],m=d[2],b=d[3],g=d[4],p=[];for(let v=0,S=u.length;v<S;v++){const _=u[v],R=f[v],A=m[v],E=b[v],L=g[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const w=n._createAnimationTracks(_,R,A,E,L);if(w)for(let y=0;y<w.length;y++)p.push(w[y])}return new zo(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let l=0,h=o.length;l<h;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,C_)});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Pl:l.length>1?h=new vn:l.length===1?h=l[0]:h=new Ct,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=a),mi(h,r),r.extensions&&$i(n,h,r),r.matrix!==void 0){const d=new Le;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new vn;n.name&&(r.name=i.createUniqueName(n.name)),mi(r,n),n.extensions&&$i(t,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,d=c.length;h<d;h++)r.add(c[h]);const l=h=>{const d=new Map;for(const[u,f]of i.associations)(u instanceof Xn||u instanceof Ht)&&d.set(u,f);return h.traverse(u=>{const f=i.associations.get(u);f!=null&&d.set(u,f)}),d};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const a=[],o=e.name?e.name:e.uuid,c=[];Ci[r.path]===Ci.weights?e.traverse(function(u){u.morphTargetInfluences&&c.push(u.name?u.name:u.uuid)}):c.push(o);let l;switch(Ci[r.path]){case Ci.weights:l=Ts;break;case Ci.rotation:l=Es;break;case Ci.position:case Ci.scale:l=Rs;break;default:switch(n.itemSize){case 1:l=Ts;break;case 2:case 3:default:l=Rs;break}break}const h=i.interpolation!==void 0?S_[i.interpolation]:2301,d=this._getArrayFromAccessor(n);for(let u=0,f=c.length;u<f;u++){const m=new l(c[u]+"."+Ci[r.path],t.array,d,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=_c(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Es?M_:ed;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function I_(s,e,t){const n=e.attributes,i=new si;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){const h=_c(Os[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new C,c=new C;for(let l=0,h=r.length;l<h;l++){const d=r[l];if(d.POSITION!==void 0){const u=t.json.accessors[d.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){const b=_c(Os[u.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new kn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function id(s,e,t){const n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=mc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){const a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return et.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),mi(s,e),I_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?T_(s,e.targets,t):s})}function sd(s){const e=new Map,t=new Map,n=s.clone();return rd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function rd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)rd(s.children[n],e.children[n],t)}const ad={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Yi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const L_=new pa(-1,1,1,-1,0,1);class D_ extends Ot{constructor(){super(),this.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tn([0,2,0,0,2,0],2))}}const F_=new D_;class Da{constructor(e){this._mesh=new Pt(F_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,L_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class od extends Yi{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cr.clone(e.uniforms),this.material=new Bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Da(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class cd extends Yi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class k_ extends Yi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class N_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ne);this._width=n.width,this._height=n.height,t=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new od(ad),this.copyPass.material.blending=0,this.clock=new Nf}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}cd!==void 0&&(a instanceof cd?n=!0:a instanceof k_&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class U_ extends Yi{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Te}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}}const O_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Bs extends Yi{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ne(e.x,e.y):new Ne(256,256),this.clearColor=new Te(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(r,a,{type:1016}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const u=new Sn(r,a,{type:1016});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new Sn(r,a,{type:1016});f.texture.name="UnrealBloomPass.v"+d,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=O_;this.highPassUniforms=cr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(c[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ne(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ad;this.copyUniforms=cr.clone(h.uniforms),this.blendMaterial=new Bt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Te,this.oldClearAlpha=1,this.basic=new Bn,this.fsQuad=new Da(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Ne(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Bs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Bs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Bt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ne(.5,.5)},direction:{value:new Ne(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Bs.BlurDirectionX=new Ne(1,0),Bs.BlurDirectionY=new Ne(0,1);const ld="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",hd=`
varying vec2 vUv;
uniform sampler2D tDepth;
uniform mat4 uInv;
uniform vec2 uTexel;
vec3 spot(vec2 uv) {
  vec4 p = uInv * vec4(vec3(uv, texture2D(tDepth, uv).r) * 2.0 - 1.0, 1.0);
  return p.xyz / p.w;
}`;class B_ extends Yi{constructor(e,t){super(),this.camera=e,this.quad=new Da,this.half=new Sn(1,1);for(const i of[t.renderTarget1,t.renderTarget2])i.depthTexture=new Uo(i.width,i.height,1014),i.texture.type=1016,i.dispose();const n={tDepth:{value:null},uInv:{value:new Le},uTexel:{value:new Ne}};this.shade=new Bt({uniforms:{...n,uScale:{value:1}},vertexShader:ld,fragmentShader:`${hd}
uniform float uScale;
void main() {
  if (texture2D(tDepth, vUv).r > 0.99999) { gl_FragColor = vec4(1.0); return; }
  vec3 p = spot(vUv);
  // Which way the surface faces, from the nearer neighbour on each side.
  vec3 r = spot(vUv + vec2(uTexel.x, 0.0)) - p, l = p - spot(vUv - vec2(uTexel.x, 0.0));
  vec3 u = spot(vUv + vec2(0.0, uTexel.y)) - p, d = p - spot(vUv - vec2(0.0, uTexel.y));
  vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(d.z) ? u : d));
  float reach = clamp(-p.z * 0.16, 0.05, 0.55);
  float size = min(0.09, uScale * reach / -p.z);
  float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
  float dark = 0.0;
  for (int i = 0; i < 14; i++) {
    float t = (float(i) + 0.5) / 14.0;
    float b = a + float(i) * 2.3999632;
    vec3 v = spot(vUv + vec2(cos(b), sin(b) * uTexel.y / uTexel.x) * size * t) - p;
    float q = dot(v, v);
    float near = max(0.0, 1.0 - q / (reach * reach));
    dark += near * near * max(0.0, dot(v, n) / sqrt(q + 1e-6) - 0.12);
  }
  gl_FragColor = vec4(mix(clamp(1.0 - dark / 14.0 * 2.6, 0.0, 1.0), 1.0, smoothstep(45.0, 90.0, -p.z)));
}`,blending:0,depthTest:!1,depthWrite:!1}),this.mix=new Bt({uniforms:{...n,tDiffuse:{value:null},tShade:{value:null}},vertexShader:ld,fragmentShader:`${hd}
uniform sampler2D tDiffuse, tShade;
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  float z = spot(vUv).z, sum = 0.0, w = 0.0;
  // Smooths the grain, but never across an edge.
  for (int x = -2; x <= 1; x++) for (int y = -2; y <= 1; y++) {
    vec2 o = vUv + (vec2(x, y) + 0.5) * uTexel * 2.0;
    float k = 1.0 / (0.02 + abs(spot(o).z - z) / max(0.3, -z * 0.04));
    sum += texture2D(tShade, o).r * k;
    w += k;
  }
  float s = sum / w;
  // Shade takes a little of the colour around it: not grey, but deeper.
  gl_FragColor = vec4(c.rgb * mix(vec3(s) * vec3(0.98, 0.98, 1.0), vec3(1.0), s), c.a);
}`,blending:0,depthTest:!1,depthWrite:!1})}setSize(e,t){this.half.setSize(Math.ceil(e/2),Math.ceil(t/2)),this.shade.uniforms.uTexel.value.set(1/e,1/t)}render(e,t,n){const{shade:i,mix:r,quad:a,camera:o}=this,c=i.uniforms;c.tDepth.value=n.depthTexture,c.uInv.value.copy(o.projectionMatrixInverse),c.uScale.value=(o.projectionMatrix.elements[0]||1)*.5,e.setRenderTarget(this.half),a.material=i,a.render(e),r.uniforms.tDiffuse.value=n.texture,r.uniforms.tShade.value=this.half.texture,e.setRenderTarget(this.renderToScreen?null:t),a.material=r,a.render(e)}dispose(){this.shade.dispose(),this.mix.dispose(),this.half.dispose(),this.quad.dispose()}}const z_={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class G_ extends Yi{constructor(){super();const e=z_;this.uniforms=cr.clone(e.uniforms),this.material=new pf({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Da(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},et.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const V_="vec4 sound(vec4 c) { return any(isnan(c)) || any(isinf(c)) ? vec4(0.0, 0.0, 0.0, 1.0) : min(c, 64.0); }",H_={uniforms:{tDiffuse:{value:null},uVignette:{value:.28},uSaturation:{value:1.08},uWarmth:{value:.02},uSpeedBlur:{value:0}},vertexShader:`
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
  `},Fa=["flame","star","smoke","ring","spark"],W_={flame:"flame_05_rotated",star:"spark_06_rotated",smoke:"flame_06_rotated",ring:"muzzle_01_rotated",spark:"spark_05_rotated"},j_={boost:"flame",confetti:"star",dust:"smoke",slime:"smoke",impact:"ring",spark:"spark"};class q_{constructor(e,t=160){this.size=t,this.firedEffectTypes=new Set,this.geo=new Ot,this.count=0,this.pos=new Float32Array(t*3),this.tint=new Float32Array(t*3),this.look=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t*3),this.geo.setAttribute("position",new tt(this.pos,3).setUsage(35048)),this.geo.setAttribute("aTint",new tt(this.tint,3).setUsage(35048)),this.geo.setAttribute("aLook",new tt(this.look,3).setUsage(35048)),this.geo.setDrawRange(0,0);const n=document.createElement("canvas");n.width=128*Fa.length,n.height=128;const i=new fr(n);i.generateMipmaps=!1,i.minFilter=1006,Fa.forEach((c,l)=>{const h=new Image;h.crossOrigin="anonymous",h.onload=()=>{n.getContext("2d").drawImage(h,l*128,0,128,128),i.needsUpdate=!0},h.src=`../../assets/vendor/kenney-particles/PNG (Black background)/Rotated/${W_[c]}.png`});const r=new Bt({uniforms:{uAtlas:{value:i},uHalf:{value:300}},vertexShader:`
        attribute vec3 aTint; attribute vec3 aLook; uniform float uHalf; varying vec3 vTint; varying vec2 vLook;
        void main() {
          vTint = aTint; vLook = aLook.yz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aLook.x * projectionMatrix[1][1] * uHalf / gl_Position.w;
        }`,fragmentShader:`
        uniform sampler2D uAtlas; varying vec3 vTint; varying vec2 vLook;
        void main() {
          vec2 uv = vec2((vLook.y + clamp(gl_PointCoord.x, 0.01, 0.99)) / ${Fa.length}.0, 1.0 - gl_PointCoord.y);
          gl_FragColor = vec4(pow(texture2D(uAtlas, uv).rgb, vec3(2.2)) * vTint * vLook.x, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,blending:2}),a=new da(this.geo,r);a.frustumCulled=!1,a.userData.isVfx=!0;const o=new Ne;a.onBeforeRender=c=>{r.uniforms.uHalf.value=c.getDrawingBufferSize(o).y/2},e.add(a)}emit(e,t,n,i,r,a=14,o=7,c=.9){this.firedEffectTypes.add(e);const l=Fa.indexOf(j_[e]);for(let h=0;h<a&&this.count<this.size;h++){const d=this.count++*3,u=c*(.7+Math.random()*.65),f=Math.random()*Math.PI*2,m=(.3+Math.random()*.8)*o;this.pos.set([t,n,i],d),X_.setHex(r[h%r.length]).toArray(this.tint,d),this.look.set([u,.95,l],d),this.vel.set([Math.cos(f)*m,2+Math.random()*o*.85,Math.sin(f)*m],d),this.life.set([0,.4+Math.random()*.35,u],d)}}update(e,t=14){const{pos:n,vel:i,life:r,look:a}=this;for(let o=this.count-1;o>=0;o--){const c=o*3;if(r[c]+=e,r[c]>=r[c+1]){const h=--this.count*3;if(h!==c)for(const d of[n,i,r,a,this.tint])d.copyWithin(c,h,h+3);continue}i[c+1]-=t*e,n[c]+=i[c]*e,n[c+1]+=i[c+1]*e,n[c+2]+=i[c+2]*e;const l=1-r[c]/r[c+1];a[c]=r[c+2]*(.5+l*.7),a[c+1]=l}if(this.geo.setDrawRange(0,this.count),this.count>0)for(const o of["position","aTint","aLook"])this.geo.getAttribute(o).needsUpdate=!0}}const X_=new Te;function dd(s,e=!0,t=!0){s.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)})}function xc(s,e){s.userData.gltfModel=e,s.traverse(t=>{t.userData.gltfModel=e})}function K_(s,e,t=48){return Math.min(82,Math.max(s,2*Math.atan(Math.tan(t*Math.PI/360)/e)*180/Math.PI))}function $_(s){const e=Math.max(320,s.container.clientWidth||window.innerWidth),t=Math.max(240,s.container.clientHeight||window.innerHeight),n=new rf;n.background=new Te(s.skyColor),n.fog=new ea(s.fogColor,s.fogNear,s.fogFar);const i=new ln(s.fov??60,e/t,.2,s.fogFar+180),r=new Z0({antialias:!0,powerPreference:"high-performance"});r.info.autoReset=!1,r.debug.checkShaderErrors=!1,r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),r.setSize(e,t),r.outputColorSpace=Lt,r.toneMapping=4,r.toneMappingExposure=1.08;const a=s.shadows!==!1;a&&(r.shadowMap.enabled=!0,r.shadowMap.type=2),s.container.appendChild(r.domElement);const o=new Rf(15660799,4939076,.9);o.position.set(0,50,0),n.add(o);const c=new Ql(16774628,2.25);if(c.position.set(36,52,28),a){const z=s.shadowExtent??48;c.castShadow=!0,c.shadow.mapSize.set(1024,1024),c.shadow.camera.near=2,c.shadow.camera.far=170,c.shadow.camera.left=-z,c.shadow.camera.right=z,c.shadow.camera.top=z,c.shadow.camera.bottom=-z,c.shadow.bias=-5e-4}n.add(c),n.add(c.target);const l=new N_(r),h=new U_(n,i),d=new Bs(new Ne(e,t),.35,.35,.92),u=d.materialHighPassFilter;u.fragmentShader=u.fragmentShader.replace("float v = luminance",`texel = sound(texel);
float v = luminance`).replace("void main()",`${V_}
void main()`);const f=new od(H_),m=new G_;l.addPass(h),l.addPass(d),l.addPass(f),l.addPass(m);let b="high",g=null;const p=new Kl;p.setCrossOrigin("anonymous");const v=new Zb;v.setCrossOrigin("anonymous");const S=Math.min(8,r.capabilities.getMaxAnisotropy()),_=new Map,R=new Map,A=new Set,E=[],L=new Set,w={loadedUrls:A,unpackWith(z){v.setMeshoptDecoder(z)},loadGLB(z){A.add(z);let N=_.get(z);return N||(N=new Promise((Q,te)=>{v.load(z,se=>{dd(se.scene,!0,!0),xc(se.scene,z),Q(se)},void 0,se=>te(se))}),_.set(z,N)),N.then(Q=>{const te=Q.scene.clone(!0);return xc(te,z),{...Q,scene:te}})},async loadSkinnedCharacter(z){A.add(z);const N=await new Promise((te,se)=>{v.load(z,te,void 0,se)}),Q=N.animations||[];return{clips:Q,instantiate(te,se=[1,1,1]){const Pe=sd(N.scene);if(Pe.scale.set(se[0],se[1],se[2]),dd(Pe,!0,!0),xc(Pe,z),te!==void 0){const de=new zn({color:new Te(te),roughness:.55,metalness:.08});Pe.traverse(re=>{const Ae=re;Ae.isMesh&&(Ae.material=de)})}const ut=new eh(Pe),V=new Map;for(const de of Q)V.set(de.name,ut.clipAction(de));const J={root:Pe,mixer:ut,actions:V,currentClip:"",play(de,re=.16,Ae=!1){if(J.currentClip===de)return;const De=V.get(de)??V.get("Idle_Loop")??V.values().next().value;if(!De)return;const He=V.get(J.currentClip);He&&He!==De&&He.fadeOut(re),De.reset(),Ae&&(De.clampWhenFinished=!0),De.fadeIn(re).play(),J.currentClip=de}};return J.play("Idle_Loop",0),E.push(J),J}}},loadTexture(z,N=1,Q=1,te=!0){A.add(z),L.add(z);const se=p.load(z);return se.wrapS=1e3,se.wrapT=1e3,se.repeat.set(N,Q),se.anisotropy=S,te&&(se.colorSpace=Lt),se},loadSkyEnvironment(z="../../assets/textures/sky_day.jpg"){A.add(z),L.add(z);const N=R.get(z);return N?(n.background=N.bg,n.environment=N.env,Promise.resolve()):new Promise(Q=>{p.load(z,te=>{te.mapping=303,te.colorSpace=Lt,n.background=te;const se=new ga(r);se.compileEquirectangularShader();const Pe=se.fromEquirectangular(te);n.environment=Pe.texture,R.set(z,{bg:te,env:Pe.texture}),se.dispose(),Q()},void 0,()=>Q())})}},y=new q_(n,180);let P=0;const q=()=>{const z=Math.max(320,s.container.clientWidth||window.innerWidth),N=Math.max(240,s.container.clientHeight||window.innerHeight);i.aspect=z/N,i.updateProjectionMatrix(),K(),r.setSize(z,N),l.setSize(z,N),d.setSize(z,N)};window.addEventListener("resize",q);const O=44e5;let j=Math.min(window.devicePixelRatio||1,1.5);const K=()=>{const[z,N]=[s.container.clientWidth,s.container.clientHeight],Q=Math.min(window.devicePixelRatio||1,2,Math.sqrt(O/Math.max(1,z*N)),j*ib(z,N));r.setPixelRatio(Q),l.setPixelRatio(Q)};return K(),{scene:n,camera:i,renderer:r,composer:l,sunLight:c,hemiLight:o,particles:y,assets:w,setQualityTier(z,N){b=z;const Q=z==="low"?Math.min(N,.72):z==="medium"?Math.min(N,1):Math.min(N,z==="ultra"?2:1.5),te=z==="ultra";te&&!g&&(g=new B_(i,l),l.insertPass(g,1)),g&&(g.enabled=te),j=Q,K();const se=z!=="low";if(r.shadowMap.enabled=se,c.castShadow=se,se){const Pe=te?4096:z==="high"?1024:512;c.shadow.radius=te?2.4:1,c.shadow.mapSize.x!==Pe&&(c.shadow.mapSize.set(Pe,Pe),c.shadow.map?.dispose(),c.shadow.map=null)}d.enabled=z==="high"||te},setSpeedBlur(z){f.uniforms.uSpeedBlur.value=Math.max(0,Math.min(1,z))},async warmUp(){r.setRenderTarget(b==="low"?null:l.readBuffer);const z=r.compileAsync(n,i);r.setRenderTarget(null),await Promise.race([z,new Promise(N=>window.setTimeout(N,12e3))])},setGrade(z,N=.2,Q=.01){f.uniforms.uSaturation.value=z,f.uniforms.uVignette.value=N,f.uniforms.uWarmth.value=Q},renderFrame(){r.info.reset(),b==="low"?r.render(n,i):l.render()},shake(z){P=Math.min(1.1,Math.max(P,z))},getSceneStats(){let z=0,N=0,Q=0;const te=new Set;let se=0;n.traverse(V=>{if(!V.visible)return;const J=V;if(J.isMesh&&J.geometry){z++;const de=J.geometry.getIndex(),re=J.geometry.getAttribute("position"),Ae=de?de.count/3:re?re.count/3:0,De=J.isInstancedMesh?Math.max(1,J.count):1,He=Ae*De;V.userData.gltfModel?(N+=He,te.add(String(V.userData.gltfModel))):V.userData.isVfx||(Q+=He),V.isSkinnedMesh&&se++}});const Pe=Math.max(1,N+Q),ut=E.filter(V=>V.currentClip.length>0).length;return{visibleMeshes:z,gltfTriangles:Math.round(N),primitiveTriangles:Math.round(Q),primitiveTriangleShare:Number((Q/Pe).toFixed(4)),uniqueGltfModels:te.size,skinnedAnimatedCharacters:se,animationClipsPlaying:ut,textureCount:L.size+5,shadowsEnabled:r.shadowMap.enabled,postPasses:l.passes.filter(V=>V.enabled).length,activeParticleSystems:1,distinctParticleEffectsFired:y.firedEffectTypes.size,drawCalls:r.info.render.calls,triangles:r.info.render.triangles}},dispose(){window.removeEventListener("resize",q),l.dispose(),r.dispose()},get _shake(){if(P<=.001)return 0;const z=P;return P=Math.max(0,P-.045),z}}}function Y_(s,e){const t=e._shake||0;t>.001&&(s.position.x+=(Math.random()-.5)*t,s.position.y+=(Math.random()-.5)*t*.7)}var ud=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q;iekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq:P8Yqdbk;3sezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhDcbhqinaqae9pmeaDaeaq9RaqaDfae6Egkcsfgocl4cifcd4hxdndndndnaoc9WGgmTmbcbhPcehsawcjdfhzalhHinaraH9Rax6midnaraHaxfgl9RcK6mbczhoinawcj;cbfaogifgoc9WfhOdndndndndnaHaic9WfgAco4fRbbaAci4coG4ciGPlbedibkaO9cb83ibaOcwf9cb83ibxikaOalRblalRbbgAco4gCaCciSgCE86bbaocGfalclfaCfgORbbaAcl4ciGgCaCciSgCE86bbaocVfaOaCfgORbbaAcd4ciGgCaCciSgCE86bbaoc7faOaCfgORbbaAciGgAaAciSgAE86bbaoctfaOaAfgARbbalRbegOco4gCaCciSgCE86bbaoc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc93faAaCfgARbbaOciGgOaOciSgOE86bbaoc94faAaOfgARbbalRbdgOco4gCaCciSgCE86bbaoc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbaoc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbaoc97faAaCfgARbbaOciGgOaOciSgOE86bbaoc98faAaOfgORbbalRbiglco4gAaAciSgAE86bbaoc99faOaAfgORbbalcl4ciGgAaAciSgAE86bbaoc9:faOaAfgORbbalcd4ciGgAaAciSgAE86bbaocufaOaAfgoRbbalciGglalciSglE86bbaoalfhlxdkaOalRbwalRbbgAcl4gCaCcsSgCE86bbaocGfalcwfaCfgORbbaAcsGgAaAcsSgAE86bbaocVfaOaAfgORbbalRbegAcl4gCaCcsSgCE86bbaoc7faOaCfgORbbaAcsGgAaAcsSgAE86bbaoctfaOaAfgORbbalRbdgAcl4gCaCcsSgCE86bbaoc91faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc4faOaAfgORbbalRbigAcl4gCaCcsSgCE86bbaoc93faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc94faOaAfgORbbalRblgAcl4gCaCcsSgCE86bbaoc95faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc96faOaAfgORbbalRbvgAcl4gCaCcsSgCE86bbaoc97faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc98faOaAfgORbbalRbogAcl4gCaCcsSgCE86bbaoc99faOaCfgORbbaAcsGgAaAcsSgAE86bbaoc9:faOaAfgORbbalRbrglcl4gAaAcsSgAE86bbaocufaOaAfgoRbbalcsGglalcsSglE86bbaoalfhlxekaOal8Pbb83bbaOcwfalcwf8Pbb83bbalczfhlkdnaiam9pmbaiczfhoaral9RcL0mekkaiam6mialTmidnakTmbawaPfRbbhOcbhoazhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkkazcefhzaPcefgPad6hsalhHaPad9hmexvkkcbhlasceGmdxikalaxad2fhCdnakTmbcbhHcehsawcjdfhminaral9Rax6mialTmdalaxfhlawaHfRbbhOcbhoamhiinaiawcj;cbfaofRbbgAce4cbaAceG9R7aOfgO86bbaiadfhiaocefgoak9hmbkamcefhmaHcefgHad6hsaHad9hmbkaChlxikcbhocehsinaral9Rax6mdalTmealaxfhlaocefgoad6hsadao9hmbkaChlxdkcbhlasceGTmekc9:hoxikabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqalmbkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;ebf8Kjjjjbaok;yzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;siliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabavcefciGaiVcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:Ohkxekcjjjj94hkkabavcdfciGaiVcetfak87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:Ohqxekcjjjj94hqkabavcufciGaiVcetfaq87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohqxekcjjjj94hqkabavciGaiVcetfaq87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2geTmbinababydbgdcwtcw91:Yadce91cjjj;8ifcjjj98G::NUdbabclfhbaecufgembkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfhiaeczfheadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklz9Kbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q;Aekr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq;t9tqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk;h8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhoaicefhldnadTmbaoc;WFbGgocjdaocjd6EhwcbhDinaDae9pmeawaeaD9RaDawfae6Egqcsfgoc9WGgkci2hxakcethmaocl4cifcd4hPabaDad2fhscbhzdnincehHalhOcbhAdninaraO9RaP6miavcj;cbfaAak2fhCaOaPfhlcbhidnakc;ab6mbaral9Rc;Gb6mbcbhoinaCaofhidndndndndnaOaoco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklbalczfhlkdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklzalczfhlkdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaialpbbbpklaalczfhlkdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaialpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalclfaYpQbfaXc:q:yjjbfRbbfhlxdkaialpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WalcwfaYpQbfaXc:q:yjjbfRbbfhlxekaialpbbbpkl8Walczfhlkaoc;abfhiaocjefak0meaihoaral9Rc;Fb0mbkkdndnaiak9pmbaici4hoinaral9RcK6mdaCaifhXdndndndndnaOaico4fRbbaocoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpklbxikaXalpbblalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalclfaYpQbfaKc:q:yjjbfRbbfhlxdkaXalpbbwalpbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbalcwfaYpQbfaKc:q:yjjbfRbbfhlxekaXalpbbbpklbalczfhlkaocdfhoaiczfgiak6mbkkalTmbaAci6hHalhOaAcefgohAaoclSmdxekkcbhlaHceGmdkdnakTmbavcjdfazfhiavazfpbdbhYcbhXinaiavcj;cbfaXfgopblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLaoakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEaoamfpblbg3cep9Ta3aQp9op9Hp9rg3aoaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfgoaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaoadfgoaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaoadfgoaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaoadfgoaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaoadfhiaXczfgXak6mbkkazclfgzad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfhDc9:hoalmexikkc9:hoxekcbc99aral9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk;uzeHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhodnaeTmbcmcsaDceSEhkcbhxcbhmcbhDcbhicbhlindnaoaq9nmbc9:hoxikdndnawRbbgrc;Ve0mbavc;abfalarcl4cu7fcsGcitfgPydlhsaPydbhzdnarcsGgPak9pmbavaiarcu7fcsGcdtfydbaxaPEhraPThPdndnadcd9hmbabaDcetfgHaz87ebaHcdfas87ebaHclfar87ebxekabaDcdtfgHazBdbaHclfasBdbaHcwfarBdbkaxaPfhxavc;abfalcitfgHarBdbaHasBdlavaicdtfarBdbavc;abfalcefcsGglcitfgHazBdbaHarBdlaiaPfhialcefhlxdkdndnaPcsSmbamaPfaPc987fcefhmxekaocefhrao8SbbgPcFeGhHdndnaPcu9mmbarhoxekaocvfhoaHcFbGhHcrhPdninar8SbbgOcFbGaPtaHVhHaOcu9kmearcefhraPcrfgPc8J9hmbxdkkarcefhokaHce4cbaHceG9R7amfhmkdndnadcd9hmbabaDcetfgraz87ebarcdfas87ebarclfam87ebxekabaDcdtfgrazBdbarclfasBdbarcwfamBdbkavc;abfalcitfgramBdbarasBdlavaicdtfamBdbavc;abfalcefcsGglcitfgrazBdbaramBdlaicefhialcefhlxekdnarcpe0mbaxcefgOavaiaqarcsGfRbbgPcl49RcsGcdtfydbaPcz6gHEhravaiaP9RcsGcdtfydbaOaHfgsaPcsGgOEhPaOThOdndnadcd9hmbabaDcetfgzax87ebazcdfar87ebazclfaP87ebxekabaDcdtfgzaxBdbazclfarBdbazcwfaPBdbkavaicdtfaxBdbavc;abfalcitfgzarBdbazaxBdlavaicefgicsGcdtfarBdbavc;abfalcefcsGcitfgzaPBdbazarBdlavaiaHfcsGgicdtfaPBdbavc;abfalcdfcsGglcitfgraxBdbaraPBdlalcefhlaiaOfhiasaOfhxxekaxcbaoRbbgzEgAarc;:eSgrfhsazcsGhCazcl4hXdndnazcs0mbascefhOxekashOavaiaX9RcsGcdtfydbhskdndnaCmbaOcefhxxekaOhxavaiaz9RcsGcdtfydbhOkdndnarTmbaocefhrxekaocdfhrao8SbegHcFeGhPdnaHcu9kmbaocofhAaPcFbGhPcrhodninar8SbbgHcFbGaotaPVhPaHcu9kmearcefhraocrfgoc8J9hmbkaAhrxekarcefhrkaPce4cbaPceG9R7amfgmhAkdndnaXcsSmbarhPxekarcefhPar8SbbgocFeGhHdnaocu9kmbarcvfhsaHcFbGhHcrhodninaP8SbbgrcFbGaotaHVhHarcu9kmeaPcefhPaocrfgoc8J9hmbkashPxekaPcefhPkaHce4cbaHceG9R7amfgmhskdndnaCcsSmbaPhoxekaPcefhoaP8SbbgrcFeGhHdnarcu9kmbaPcvfhOaHcFbGhHcrhrdninao8SbbgPcFbGartaHVhHaPcu9kmeaocefhoarcrfgrc8J9hmbkaOhoxekaocefhokaHce4cbaHceG9R7amfgmhOkdndnadcd9hmbabaDcetfgraA87ebarcdfas87ebarclfaO87ebxekabaDcdtfgraABdbarclfasBdbarcwfaOBdbkavc;abfalcitfgrasBdbaraABdlavaicdtfaABdbavc;abfalcefcsGcitfgraOBdbarasBdlavaicefgicsGcdtfasBdbavc;abfalcdfcsGcitfgraABdbaraOBdlavaiazcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhialcifhlkawcefhwalcsGhlaicsGhiaDcifgDae6mbkkcbc99aoaqSEhokavc;aef8Kjjjjbaok:llevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaicd4cbaice4ceG9R7avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:EPliuo97eue978Jjjjjbca9Rhidndnadcl9hmbdnaec98GglTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalae9pmeaiaeciGgvcdtgdVcbczad9R;8kbaiabalcdtfglad;8qbbdnavTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkalaiad;8qbbskdnaec98GgxTmbcbhvabhdinadczfglalpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oawaopmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgvax6mbkkaxae9pmbaiaeciGgvcitgdfcbcaad9R;8kbaiabaxcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eaDaopmbediwDqkzHOAKY8AEgoczp:Sep;6egrp;Geaoczp:Reczp:Sep;6egwp;Gep;Kep;Legopxb;:FSb;:FSb;:FSb;:FSawaopxbbbbbbbbbbbbbbbbp:2egqawpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegwawp;Meaoaop;Mearaqaramp9op9rp;Kegoaop;Mep;Kep;Kep;Jep;Negrp;Mepxbbn0bbn0bbn0bbn0gqp;Keczp:Reawarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9op9qgwaoarp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogopmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oawaopmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalae9pmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaqakp;Mearp;Keczp:ReaDakp;Mearp;Keamp9op9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbhdabheinaeaepbbbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepkbbaeczfheadclfgdav6mbkkdnaval9pmbaialciGgdcdtgeVcbc;abae9R;8kbaiabavcdtfgvae;8qbbdnadTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjZbbjZbbjZbbjZp:UepxbbjFbbjFbbjFbbjFp9op;Mepklbkavaiae;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz9Tbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?e:s,r,a=WebAssembly.instantiate(o(i),{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var v=new Uint8Array(p.length),S=0;S<p.length;++S){var _=p.charCodeAt(S);v[S]=_>96?_-97:_>64?_-39:_+4}for(var R=0,S=0;S<p.length;++S)v[R++]=v[S]<60?n[v[S]]:(v[S]-60)*64+v[++S];return v.buffer.slice(0,R)}function c(p,v,S,_,R,A){var E=r.exports.sbrk,L=S+3&-4,w=E(L*_),y=E(R.length),P=new Uint8Array(r.exports.memory.buffer);P.set(R,y);var q=p(w,S,_,y,R.length);if(q==0&&A&&A(w,L,_),v.set(P.subarray(w,w+S*_)),E(w-E(0)),q!=0)throw new Error("Malformed buffer data: "+q)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(p){var v={object:new Worker(p),pending:0,requests:{}};return v.object.onmessage=function(S){var _=S.data;v.pending-=_.count,v.requests[_.id][_.action](_.value),delete v.requests[_.id]},v}function m(p){for(var v="var instance; var ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(o(i))+"]), {}).then(function(result) { instance = result.instance; instance.exports.__wasm_call_ctors(); });self.onmessage = workerProcess;"+c.toString()+g.toString(),S=new Blob([v],{type:"text/javascript"}),_=URL.createObjectURL(S),R=0;R<p;++R)d[R]=f(_);URL.revokeObjectURL(_)}function b(p,v,S,_,R){for(var A=d[0],E=1;E<d.length;++E)d[E].pending<A.pending&&(A=d[E]);return new Promise(function(L,w){var y=new Uint8Array(S),P=u++;A.pending+=p,A.requests[P]={resolve:L,reject:w},A.object.postMessage({id:P,count:p,size:v,source:y,mode:_,filter:R},[y.buffer])})}function g(p){a.then(function(){var v=p.data;try{var S=new Uint8Array(v.count*v.size);c(r.exports[v.mode],S,v.count,v.size,v.source,r.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:S},[S.buffer])}catch(_){self.postMessage({id:v.id,count:v.count,action:"reject",value:_})}})}return{ready:a,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,v,S,_,R){c(r.exports.meshopt_decodeVertexBuffer,p,v,S,_,r.exports[l[R]])},decodeIndexBuffer:function(p,v,S,_){c(r.exports.meshopt_decodeIndexBuffer,p,v,S,_)},decodeIndexSequence:function(p,v,S,_){c(r.exports.meshopt_decodeIndexSequence,p,v,S,_)},decodeGltfBuffer:function(p,v,S,_,R,A){c(r.exports[h[R]],p,v,S,_,r.exports[l[A]])},decodeGltfBufferAsync:function(p,v,S,_,R){return d.length>0?b(p,v,S,h[_],l[R]):a.then(function(){var A=new Uint8Array(p*v);return c(r.exports[h[_]],A,p,v,S,r.exports[l[R]]),A})}}})();const pn="../../assets/vendor/",fd={fine:!1},pd=s=>`../../assets/nature/${s}${fd.fine?"-fine":""}.glb`,md={tree_oak:"oak",tree_fat:"fat",tree_detailed:"detailed",tree_pineTallA:"pine-tall-a",tree_pineTallB:"pine-tall-b",tree_pineRoundC:"pine-round",plant_bushSmall:"bush-small",plant_bushDetailed:"bush",plant_bushLarge:"bush-large",mushroom_red:"mushroom",mushroom_redTall:"mushroom-tall",mushroom_redGroup:"mushroom-group",rock_largeA:"rock-a",rock_largeB:"rock-b",rock_largeC:"rock-c",rock_largeD:"rock-d",rock_largeE:"rock-e",rock_tallA:"rock-tall-a",rock_tallB:"rock-tall-b",cliff_large_rock:"cliff",cactus_tall:"cactus-tall",cactus_short:"cactus-short"},he={palm:s=>pd(`palm-${s}`),nature:s=>md[s]?pd(md[s]):`${pn}kenney-nature/${s}.glb`,city:s=>`${pn}kenney-city-commercial/${s}.glb`,arena:s=>`${pn}kenney-mini-arena/${s}.glb`,arcade:s=>`${pn}kenney-mini-arcade/${s}.glb`,blocks:s=>`${pn}kenney-platformer/${s}.glb`,tower:s=>`${pn}kenney-tower-defense/${s}.glb`,race:s=>`${pn}kenney-racing/${s}.glb`,urban:s=>`${pn}kenney-retro-urban/${s}.glb`,skate:s=>`${pn}kenney-mini-skate/${s}.glb`,party:s=>`${pn}playedu-party/${s}.glb`,food:s=>`${pn}kenney-tag-props/food/${s}.glb`,castle:s=>`${pn}kenney-tag-props/castle/${s}.glb`,golf:s=>`${pn}kenney-tag-props/minigolf/${s}.glb`,road:s=>`${pn}kenney-tag-props/city-roads/${s}.glb`,fan:s=>`../../assets/nature/fan-${(s%8+8)%8+1}.glb`};function Vn(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Z_(s,e,t,n,i,r,a){const o=5+Math.floor(a()*4),c=Array.from({length:o},(l,h)=>{const d=h/(o-1)-.5;return{x:e+d*n*2.5,y:t-(.5-Math.abs(d))*n*(.5+a()*.5),r:n*(.34+(.5-Math.abs(d))*.75)}});for(const[l,h]of[[n*.13,r],[0,i]]){s.fillStyle=h,s.beginPath();for(const d of c)s.moveTo(d.x+d.r,d.y+l),s.arc(d.x,d.y+l,d.r*(l?1:.95),0,Math.PI*2);s.rect(e-n*1.25,t+l-n*.05,n*2.5,n*.36),s.fill()}}function gd(s,e,t,n){const i=e*Math.PI*2,r=1+t*.35,a=Math.sin(i*3+n+t*2)*.5+Math.sin(i*7+n*2+t)*.3+Math.sin(i*13+t*5)*.2,o=c=>{const l=Math.floor(e*c),h=Vn(l*97+n*13+t*1009);return{r:h(),r2:h(),f:e*c-l}};switch(s){case"sea":return t===0?3+Math.max(0,a)*20:0;case"dunes":return(16+a*13)/r;case"mountains":{const c=o(26+t*9);return((1-Math.abs(c.f-.5)*2)*(34+c.r*60)+16+a*10)/r}case"pines":{const c=o(230+t*60);return((1-Math.abs(c.f-.5)*2)*(12+c.r*16)+20+a*16)/r}case"city":{const c=o(80+t*26);return((c.f>.08?24+c.r*c.r2*125:14)+6)/r}case"castle":{const c=o(30+t*8),l=c.r>.55&&Math.abs(c.f-.5)<.16,h=l?(1-Math.abs(c.f-.5)/.16)*30:0;return(18+a*13+(l?34+c.r2*22+h:0))/r}case"candy":{const c=o(16+t*5);return(Math.sqrt(Math.max(0,1-(c.f*2-1)**2))*(26+c.r*40)+12)/r}case"mushrooms":{const c=o(24+t*8),l=Math.abs(c.f-.5)*2,h=l<.72?44+c.r*30+Math.sqrt(1-(l/.72)**2)*22:0;return Math.max(c.r>.35?h:0,18+a*12)/r}case"moon":{const c=o(18+t*6);return((1-Math.abs(c.f-.5)*2)**.6*(18+c.r*26)+10)/r}default:return(24+a*20)/r}}function Q_(s,e=2048){const t=e,n=e/2,i=e/2048,r=document.createElement("canvas");r.width=t,r.height=n;const a=r.getContext("2d"),o=Vn(s.seed),c=n/2,l=a.createLinearGradient(0,0,0,c+4);if(l.addColorStop(0,s.top),l.addColorStop(.55,s.mid),l.addColorStop(1,s.horizon),a.fillStyle=l,a.fillRect(0,0,t,c+4),a.fillStyle=s.horizon,a.fillRect(0,c,t,c),s.stars){for(let d=0;d<s.stars;d++){const u=o()**.8*c*.92;a.globalAlpha=.35+o()*.65,a.fillStyle=o()>.85?"#ffe9a8":o()>.8?"#a8d8ff":"#ffffff";const f=(.6+o()**4*2.1)*i;a.beginPath(),a.arc(o()*t,u,f,0,Math.PI*2),a.fill()}a.globalAlpha=1}if(s.aurora)for(let d=0;d<3;d++){const u=c*(.42+d*.12);for(let f=0;f<t;f+=4){const m=f/t*Math.PI*2,b=u+Math.sin(m*2+d*2)*46*i+Math.sin(m*5+d)*20*i,g=(90+Math.sin(m*9+d*3)*46)*i,p=a.createLinearGradient(0,b-g,0,b);p.addColorStop(0,`${s.aurora[1]}00`),p.addColorStop(.7,`${s.aurora[d%2]}55`),p.addColorStop(1,`${s.aurora[0]}00`),a.fillStyle=p,a.fillRect(f,b-g,5,g)}}for(const d of s.planets??[]){const u=d.u*t,f=c*(1-d.v),m=d.r*i;d.ring&&(a.strokeStyle=d.ring,a.lineWidth=m*.24,a.beginPath(),a.ellipse(u,f,m*1.85,m*.42,-.3,Math.PI*.98,Math.PI*2.02),a.stroke());const b=a.createRadialGradient(u-m*.4,f-m*.4,m*.1,u,f,m);b.addColorStop(0,d.color),b.addColorStop(1,d.shade),a.fillStyle=b,a.beginPath(),a.arc(u,f,m,0,Math.PI*2),a.fill(),d.ring&&(a.beginPath(),a.ellipse(u,f,m*1.85,m*.42,-.3,0,Math.PI),a.stroke())}if(s.sun){const{u:d,v:u,r:f,color:m,glow:b}=s.sun,g=d*t,p=c*(1-u),v=a.createRadialGradient(g,p,f*i*.6,g,p,f*i*6);v.addColorStop(0,`${b}cc`),v.addColorStop(.35,`${b}44`),v.addColorStop(1,`${b}00`),a.fillStyle=v,a.fillRect(g-f*i*6,Math.max(0,p-f*i*6),f*i*12,Math.min(c,f*i*12)),a.fillStyle=m,a.beginPath(),a.arc(g,p,f*i,0,Math.PI*2),a.fill()}if(s.clouds){const d=Math.round(30*s.clouds.amount);for(let u=0;u<d;u++){const f=u/d,m=c*(.86-f*.52-o()*.1),b=(18+f*52+o()*16)*i,g=o()*t;a.globalAlpha=.6+f*.4;for(const p of[-t,0,t])g+p>-b*3&&g+p<t+b*3&&Z_(a,g+p,m,b,s.clouds.color,s.clouds.shade,Vn(u*31+s.seed))}a.globalAlpha=1}if(s.ridge.forEach((d,u)=>{a.fillStyle=d,a.beginPath(),a.moveTo(0,c+6);const f=1.35-u*.25;for(let m=0;m<=t;m+=2)a.lineTo(m,c+4-gd(s.skyline,m%t/t,2-u,s.seed)*f*i);a.lineTo(t,c+6),a.closePath(),a.fill()}),s.skyline==="city"){for(let d=0;d<1500;d++){const u=o(),f=gd("city",u,0,s.seed)*.85*i,m=o()*f;a.fillStyle=["#ffe08a","#7de3ff","#ff9ad5"][Math.floor(o()*3)],a.globalAlpha=.75,a.fillRect(u*t,c+2-m,2*i,2.4*i)}a.globalAlpha=1}const h=new fr(r);return h.colorSpace=Lt,h.mapping=303,h}let vc=null;function J_(s,e,t=.75){const n=Q_(e),i=new ga(s.renderer),r=i.fromEquirectangular(n).texture;i.dispose(),s.scene.background=n,s.scene.environment=r,s.scene.environmentIntensity=t,vc?.bg.dispose(),vc?.env.dispose(),vc={bg:n,env:r}}const wr={value:0};function ex(s,e,t,n){const i=s.toLowerCase(),r=i.includes("leafsdark")?e?.leafDark??e?.leaf:i.includes("leaf")?e?.leaf:i.includes("wood")||i.includes("bark")||i.includes("planks")?e?.wood:i.includes("grass")?e?.grass:i.includes("dirt")||i.includes("stone")||i.includes("concrete")?e?.rock:i.includes("red")||i==="roof"?e?.red:i.includes("road")?e?.road:i.includes("grey")||i.includes("metal")?e?.grey:i.includes("_defaultmat")?e?.white:void 0;return r===void 0?n.copy(t):n.setHex(r)}const bd=new Map;function yc(s,e,t,n=0){s.updateMatrixWorld(!0);const i=[];let r=null;const a=new Te;s.traverse(f=>{const m=f;if(!m.isMesh)return;const b=Array.isArray(m.material)?m.material[0]:m.material;b.map&&(r=b.map)}),s.traverse(f=>{const m=f;if(!m.isMesh||!m.geometry)return;const b=Array.isArray(m.material)?m.material[0]:m.material,g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.getAttribute("normal")||g.computeVertexNormals();const p=m.geometry.getAttribute("color")?g.getAttribute("color"):null,v=m;if(v.isSkinnedMesh){v.skeleton.update();const E=m.geometry,L=g.getAttribute("position"),w=new C;for(let y=0;y<L.count;y++){const P=E.index?E.index.getX(y):y;w.fromBufferAttribute(E.getAttribute("position"),P),v.applyBoneTransform(P,w),L.setXYZ(y,w.x,w.y,w.z)}g.computeVertexNormals()}for(const E of Object.keys(g.attributes))["position","normal","uv","color"].includes(E)||g.deleteAttribute(E);const S=g.getAttribute("position").count;r&&!g.getAttribute("uv")&&g.setAttribute("uv",new tt(new Float32Array(S*2),2)),r||g.deleteAttribute("uv");const _=e.startsWith("../../assets/nature/");for(const E of["position","normal"]){const L=g.getAttribute(E);if(L.array instanceof Float32Array&&!("isInterleavedBufferAttribute"in L))continue;const w=new tt(new Float32Array(S*3),3);for(let y=0;y<S;y++)w.setXYZ(y,L.getX(y),L.getY(y),L.getZ(y));g.setAttribute(E,w)}ex(b.name??"",t,b.color,a),_&&b.name?.endsWith("Light")&&!a.equals(b.color)&&a.multiplyScalar(1.2);const R=p&&(_||!t),A=new Float32Array(S*3);for(let E=0;E<S;E++)A[E*3]=a.r*(R?p.getX(E):1),A[E*3+1]=a.g*(R?p.getY(E):1),A[E*3+2]=a.b*(R?p.getZ(E):1);g.setAttribute("color",new tt(A,3)),g.applyMatrix4(m.matrixWorld),g.morphAttributes={},i.push(g)});const o=i.length===1?i[0]:Yb(i,!1);if(!o)return null;o.computeBoundingBox();const{min:c,max:l}=o.boundingBox,h=o.getAttribute("position"),d=o.getAttribute("color"),u=Math.max(.001,l.y-c.y);for(let f=0;f<h.count;f++){const m=Math.min(1,(h.getY(f)-c.y)/u),b=.66+.4*Math.sqrt(m);d.setXYZ(f,d.getX(f)*b,d.getY(f)*b,d.getZ(f)*b)}if(r){const f=e.slice(0,e.lastIndexOf("/")),m=bd.get(f);m?r=m:bd.set(f,r)}return{geo:o,map:r,glow:n}}const _d=new Map;function Mc(s,e,t,n,i=""){const r=`${s?.uuid??"-"}|${e}|${t}|${n}|${i}`,a=_d.get(r);if(a)return a;const o=new zn({map:s,vertexColors:!0,roughness:.78,metalness:.02});return n>0&&(o.emissive.setHex(16777215),o.emissiveIntensity=n,o.emissiveMap=s),o.onBeforeCompile=c=>{c.uniforms.uTime=wr,c.uniforms.uRim={value:t},e!=="none"&&(c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          #ifdef USE_INSTANCING
            float ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
            ${e==="spin"?"float sa = uTime * 3.4 + ph; float sc = cos(sa); float ss = sin(sa); transformed.xz = mat2(sc, ss, -ss, sc) * transformed.xz; transformed.y += sin(uTime * 2.6 + ph) * 0.06;":e==="sway"?"float bend = transformed.y * transformed.y * 0.045; transformed.x += sin(uTime * 1.5 + ph) * bend; transformed.z += cos(uTime * 1.1 + ph * 1.7) * bend * 0.7;":"float hop = abs(sin(uTime * (4.2 + fract(ph) * 2.0) + ph * 5.0)); transformed.y += hop * 0.16; transformed.y *= 0.94 + hop * 0.1;"}
          #endif`)),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uRim;`).replace("#include <opaque_fragment>",`float rimF = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 3.0);
        outgoingLight += diffuseColor.rgb * rimF * uRim * (0.35 + 0.65 * clamp(normal.y * 0.5 + 0.5, 0.0, 1.0));
        #include <opaque_fragment>`)},o.customProgramCacheKey=()=>`prop-${e}-${n>0}`,_d.set(r,o),o}async function zs(s,e,t={}){try{const{scene:n}=await s.assets.loadGLB(e),i=yc(n,e,t.palette,t.glow??0);return i&&{geo:i.geo,mat:Mc(i.map,t.motion??"none",.6,i.glow,e)}}catch{return null}}const tx=(()=>{let s=null;return()=>{if(s)return s;const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);return n.addColorStop(0,"rgba(0,0,0,0.62)"),n.addColorStop(.55,"rgba(0,0,0,0.3)"),n.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=n,t.fillRect(0,0,64,64),s=new fr(e),s}})();new Le().makeScale(0,0,0),new Le;class nx{constructor(e,t=!1){this.stage=e,this.low=t,this.group=new vn,this.movers=[],this.layers=new Map,this.shadows=[],this.owned=[],this.propCount=0,this.group.name="dressing",e.assets.unpackWith(ud)}add(e,t,n={}){const i=`${e}|${n.motion??"none"}|${n.glow??0}|${JSON.stringify(n.palette??0)}`;let r=this.layers.get(i);if(r||this.layers.set(i,r={url:e,opts:n,items:[]}),r.items.push(t),this.propCount++,n.ground){const a=Array.isArray(t.scale)?Math.max(t.scale[0],t.scale[2]):t.scale??1;this.shadows.push({x:t.x,y:t.y,z:t.z,r:n.ground*a})}}async addMover(e,t,n,i={}){const r=await this.single(e,i);if(!r)return null;ix(r,t);const a={obj:r,home:r.position.clone(),...n};return this.movers.push(a),this.group.add(r),this.propCount++,a}async single(e,t){try{const{scene:n}=await this.stage.assets.loadGLB(e),i=yc(n,e,t.palette,t.glow??0);if(!i)return null;const r=new Pt(i.geo,Mc(i.map,"none",.55,i.glow,"single"));return r.userData.gltfModel=e,r.castShadow=t.castShadow??!1,this.owned.push(i.geo),r}catch{return null}}async build(e=420){const t=new Le,n=new C,i=new Wt,r=new Wt,a=new C,o=new C(0,1,0),c=new C(1,0,0),l=new C(0,0,1),h=new Te;await Promise.all([...this.layers.values()].map(async({url:d,opts:u,items:f})=>{let m;try{m=(await this.stage.assets.loadGLB(d)).scene}catch{return}const b=yc(m,d,u.palette,u.glow??0);if(!b)return;this.owned.push(b.geo);const g=Mc(b.map,u.motion??"none",.5,b.glow),p=new Map;for(const v of f){const S=f.length<14?"all":`${Math.floor(v.x/e)},${Math.floor(v.z/e)}`,_=p.get(S);_?_.push(v):p.set(S,[v])}for(const v of p.values()){const S=new dr(b.geo,g,v.length);v.forEach((_,R)=>{i.setFromAxisAngle(o,_.yaw??0),_.tiltX&&i.multiply(r.setFromAxisAngle(c,_.tiltX)),_.tiltZ&&i.multiply(r.setFromAxisAngle(l,_.tiltZ)),Array.isArray(_.scale)?a.set(..._.scale):a.setScalar(_.scale??1),S.setMatrixAt(R,t.compose(n.set(_.x,_.y,_.z),i,a)),S.setColorAt(R,h.setHex(_.tint??16777215))}),S.castShadow=(u.castShadow??!0)&&!this.low,S.receiveShadow=!0,S.userData.gltfModel=d,S.computeBoundingSphere(),S.matrixAutoUpdate=!1,this.group.add(S)}})),this.buildShadows()}buildShadows(){if(this.shadows.length===0)return;const e=new Ti(2,2);e.rotateX(-Math.PI/2);const t=new Bn({map:tx(),transparent:!0,depthWrite:!1,opacity:.8,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),n=new dr(e,t,this.shadows.length),i=new Le;this.shadows.forEach((r,a)=>n.setMatrixAt(a,i.makeScale(r.r,1,r.r).setPosition(r.x,r.y+.07,r.z))),n.renderOrder=1,n.userData.isVfx=!0,n.computeBoundingSphere(),n.matrixAutoUpdate=!1,this.group.add(n),this.owned.push(e,t)}addFairyLights(e,t,n=.9,i=12){const r=[],a=[],o=new Te;for(const[c,l]of e)for(let h=0;h<=i;h++){const d=h/i,u=Math.sin(d*Math.PI)*c.distanceTo(l)*.09;r.push(c.x+(l.x-c.x)*d,c.y+(l.y-c.y)*d-u,c.z+(l.z-c.z)*d),o.setHex(t[h%t.length]),a.push(o.r,o.g,o.b)}this.addGlowPoints(r,a,n)}addGlowPoints(e,t,n){if(e.length===0)return;const i=new Ot;i.setAttribute("position",new tt(new Float32Array(e),3)),i.setAttribute("color",new tt(new Float32Array(t),3));const r=new Bt({uniforms:{uTime:wr,uSize:{value:n},uPx:{value:this.stage.renderer.domElement.height}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:2,vertexShader:`uniform float uTime; uniform float uSize; uniform float uPx; varying vec3 vC; varying float vB;
        void main(){ vC = color; vB = 0.75 + 0.25 * sin(uTime * 3.0 + position.x * 2.1 + position.z * 1.3);
        vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = clamp(uSize * uPx / -mv.z, 1.0, 64.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec3 vC; varying float vB;
        void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, d); a = a * a * 0.75 + smoothstep(0.36, 0.2, d) * 0.8;
        if (a < 0.01) discard; gl_FragColor = vec4(mix(vC, vec3(1.0), smoothstep(0.4, 0.0, d) * 0.7) * vB, a); }`}),a=new da(i,r);a.userData.isVfx=!0,this.group.add(a),this.owned.push(i,r)}addBunting(e,t,n=1.1){const i=new Ot;i.setAttribute("position",new tt(new Float32Array([-.5,0,0,.5,0,0,0,-1.15,0]),3)),i.computeVertexNormals();const r=[];for(const[u,f]of e){const m=u.distanceTo(f),b=Math.max(3,Math.round(m/(n*1.25))),g=Math.atan2(f.x-u.x,f.z-u.z)+Math.PI/2;for(let p=0;p<=b;p++){const v=p/b;r.push({p:u.clone().lerp(f,v).setY(u.y+(f.y-u.y)*v-Math.sin(v*Math.PI)*m*.08),yaw:g,c:t[p%t.length]})}}const a=new zn({side:2,roughness:.8,emissive:16777215,emissiveIntensity:.08}),o=new dr(i,a,r.length),c=new Le,l=new Wt,h=new C().setScalar(n),d=new Te;r.forEach((u,f)=>{o.setMatrixAt(f,c.compose(u.p,l.setFromAxisAngle(new C(0,1,0),u.yaw),h)),o.setColorAt(f,d.setHex(u.c))}),o.computeBoundingSphere(),o.userData.isVfx=!0,o.userData.overhead=!0,this.group.add(o),this.owned.push(i,a)}update(e){wr.value+=e;const t=wr.value;for(const n of this.movers){const i=n.phase??0;let{x:r,z:a}=n.home;n.orbit&&(r+=Math.cos(t*n.orbit.speed+i)*n.orbit.r,a+=Math.sin(t*n.orbit.speed+i)*n.orbit.r),n.obj.position.set(r,n.home.y+(n.bob?Math.sin(t*(n.bobSpeed??.8)+i)*n.bob:0),a),n.spin&&(n.obj.rotation.y+=n.spin*e)}}dispose(){this.group.removeFromParent();for(const e of this.owned)e.dispose();this.group.traverse(e=>e.isInstancedMesh&&e.dispose())}}function ix(s,e){s.position.set(e.x,e.y,e.z),s.rotation.set(e.tiltX??0,e.yaw??0,e.tiltZ??0),Array.isArray(e.scale)?s.scale.set(...e.scale):s.scale.setScalar(e.scale??1)}class sx{constructor(e,t=!1){const n=Math.round(e.count*(t?.4:1)),i=e.box??60,r=Vn(5),a=new Float32Array(n*3).map(()=>r()*i),o=new Float32Array(n*3),c=new Te;for(let h=0;h<n;h++)c.setHex(e.colors[h%e.colors.length]).toArray(o,h*3);const l=new Ot;l.setAttribute("position",new tt(a,3).setUsage(35048)),l.setAttribute("color",new tt(o,3)),this.mat=new Bt({uniforms:{uTime:wr,uCam:{value:new C},uVel:{value:new C(...e.velocity)},uBox:{value:i},uSize:{value:e.size},uWander:{value:e.wander},uPx:{value:700}},vertexColors:!0,transparent:!0,depthWrite:!1,blending:e.glow?2:1,vertexShader:`uniform float uTime, uBox, uSize, uWander, uPx; uniform vec3 uCam, uVel; varying vec3 vC; varying float vA;
        void main(){ vec3 p = position + uVel * uTime + vec3(sin(uTime * 0.7 + position.y), sin(uTime * 0.5 + position.x) * 0.4, cos(uTime * 0.6 + position.z)) * uWander;
        p = mod(p - uCam, uBox) - uBox * 0.5; float edge = 1.0 - smoothstep(0.36, 0.5, max(max(abs(p.x), abs(p.y)), abs(p.z)) / uBox);
        vec4 mv = viewMatrix * vec4(p + uCam, 1.0); vC = color; vA = edge * smoothstep(1.0, 5.0, -mv.z);
        gl_PointSize = clamp(uSize * uPx / -mv.z, 1.0, 40.0); gl_Position = projectionMatrix * mv; }`,fragmentShader:"varying vec3 vC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.35, d) * vA; if (a < 0.02) discard; gl_FragColor = vec4(vC, a); }"}),this.points=new da(l,this.mat),this.points.frustumCulled=!1,this.points.userData.isVfx=!0}follow(e,t){this.mat.uniforms.uCam.value.copy(e),this.mat.uniforms.uPx.value=t}dispose(){this.points.removeFromParent(),this.points.geometry.dispose(),this.points.material.dispose()}}class rx{constructor(){this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.muted=!1,this.volume=.68,this.ducked=!1,this.musicTimer=null,this.beatStep=0}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.masterGain=this.ctx.createGain(),this.musicGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.musicGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.syncGains(),this.startGroove())}setMuted(e){this.muted=e,this.syncGains()}setVolume(e){this.volume=Math.max(0,Math.min(1,e)),this.syncGains()}setDucked(e){this.ducked=e,this.syncGains()}syncGains(){if(!this.ctx||!this.masterGain||!this.musicGain||!this.sfxGain)return;const e=this.ctx.currentTime;this.masterGain.gain.setTargetAtTime(this.muted?0:this.volume,e,.03),this.musicGain.gain.setTargetAtTime(this.ducked?.08:.22,e,.08),this.sfxGain.gain.setTargetAtTime(.65,e,.02)}startGroove(){if(this.musicTimer!==null)return;const e=[146.83,146.83,174.61,196,220,196,174.61,164.81],t=[587.33,659.25,783.99,880,783.99,659.25,587.33,523.25];this.musicTimer=window.setInterval(()=>{if(!this.ctx||!this.musicGain||this.ctx.state!=="running")return;const n=this.ctx.currentTime,i=this.beatStep%16;if(this.beatStep++,i%2===0){const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(e[i/2%e.length],n),a.gain.setValueAtTime(.24,n),a.gain.exponentialRampToValueAtTime(.001,n+.2),r.connect(a),a.connect(this.musicGain),r.start(n),r.stop(n+.21)}if(i%4===1||i%4===3){const r=this.ctx.createOscillator(),a=this.ctx.createGain();r.type="sine",r.frequency.setValueAtTime(t[i%t.length],n),a.gain.setValueAtTime(.11,n),a.gain.exponentialRampToValueAtTime(.001,n+.14),r.connect(a),a.connect(this.musicGain),r.start(n),r.stop(n+.15)}},238)}tone(e,t,n,i,r=.26,a=0){if(!this.ctx||!this.sfxGain||this.muted)return;const o=this.ctx.currentTime+a,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type=i,c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(Math.max(30,t),o+n),l.gain.setValueAtTime(r,o),l.gain.exponentialRampToValueAtTime(.001,o+n),c.connect(l),l.connect(this.sfxGain),c.start(o),c.stop(o+n+.02)}playJump(){this.tone(280,620,.14,"sine",.22)}playDash(){this.tone(520,180,.13,"sawtooth",.2)}playTrampoline(){this.tone(200,880,.24,"triangle",.3)}playWarp(){this.tone(360,1180,.22,"sine",.26),this.tone(1180,520,.18,"triangle",.18,.12)}playTailYoink(){this.tone(440,880,.1,"triangle",.3,0),this.tone(660,1320,.16,"sine",.3,.08)}playBombPass(){this.tone(320,640,.11,"square",.2)}playFizzPop(){this.tone(680,90,.38,"sawtooth",.34)}playFreeze(){this.tone(1100,1650,.14,"sine",.24)}playShatter(){this.tone(720,1480,.18,"triangle",.3),this.tone(980,1960,.16,"sine",.26,.07)}playGadget(){this.tone(523,1046,.16,"triangle",.28),this.tone(784,1568,.2,"sine",.26,.1)}playHonkClown(){this.tone(290,210,.16,"sawtooth",.26,0),this.tone(220,160,.22,"sawtooth",.26,.15)}playChaosEvent(){[440,554,659,880].forEach((e,t)=>this.tone(e,e*1.1,.15,"triangle",.24,t*.08))}playQuestionChime(){this.tone(523,659,.1,"sine",.22,0),this.tone(659,880,.14,"triangle",.24,.08)}playCoin(){const e=900+Math.random()*160;this.tone(e,e,.06,"triangle",.14),this.tone(e*1.34,e*1.34,.13,"triangle",.14,.05)}playGrind(){this.tone(900,520,.3,"sawtooth",.09),this.tone(300,900,.18,"triangle",.2)}playUiTick(){this.tone(660,780,.045,"sine",.14)}playUiConfirm(){this.tone(540,920,.1,"triangle",.22)}}const ax=`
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
`,Gs=s=>`<svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`,ka='stroke="#1b1f4a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',Zi={coin:Gs(`<circle cx="12" cy="12" r="9.5" fill="#ffc31f" ${ka}/><path d="M12 6.8l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6L6.8 10.6l3.6-.5z" fill="#fff3b8"/>`),clock:Gs(`<circle cx="12" cy="13" r="8.5" fill="#fff" ${ka}/><path d="M12 8.5V13l3 2M9.5 2h5" fill="none" ${ka}/>`),menu:Gs('<path d="M4 6.5h16M4 12h16M4 17.5h16" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>'),sound:Gs('<path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4z" fill="currentColor"/><path d="M16 9a4.5 4.5 0 010 6M18.5 6.5a8 8 0 010 11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'),mute:Gs('<path d="M4 9.5h3.5L13 5v14l-5.5-4.5H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'),crown:Gs(`<path d="M3 18.5L2 7l5.5 4L12 4l4.5 7L22 7l-1 11.5z" fill="#ffc31f" ${ka}/>`)};function we(s,e="",t=""){const n=document.createElement(s);return e&&(n.className=e),t&&(n.textContent=t),n}function xd(s){s.classList.remove("pf-pop"),s.offsetWidth,s.classList.add("pf-pop")}const vd=s=>`${s}${s%100>10&&s%100<14?"th":["th","st","nd","rd"][s%10]??"th"}`;class Sc{constructor(e,t,n="",i=""){this.el=we("div","pf-chip"),this.el.style.setProperty("--c",t),i&&this.el.style.setProperty("--t",i),this.el.innerHTML=e,this.label=we("span","",n),this.el.append(this.label)}set(e,t=!1){this.label.textContent!==e&&(this.label.textContent=e,t&&xd(this.el))}}class ox{constructor(e,t){if(this.stampTimer=0,!document.getElementById("pf-css")){const n=we("style");n.id="pf-css",n.textContent=ax,document.head.append(n)}this.root=we("main","pf"),this.root.setAttribute("aria-label",t),this.toasts=we("div","pf-toasts"),this.toasts.setAttribute("aria-live","polite"),this.big=we("div","pf-big"),this.stampEl=we("div","pf-stamp"),this.root.append(this.big,this.stampEl,this.toasts),e.append(this.root)}toast(e,t,n=1500){for(;this.toasts.children.length>1;)this.toasts.firstElementChild.remove();const i=we("div","pf-toast",e);i.style.setProperty("--c",t),this.toasts.append(i),window.setTimeout(()=>{i.classList.add("out"),window.setTimeout(()=>i.remove(),230)},n)}countdown(e){if(this.big.style.display=e?"grid":"none",!e)return;const t=we("span","",e);t.style.color={3:"#ff5f6d",2:"#ffb52e",1:"#ffe14d"}[e]??"#5dff8f",this.big.replaceChildren(t)}stamp(e,t="",n="#ffe14d",i=0,r){if(window.clearTimeout(this.stampTimer),this.stampEl.classList.remove("on"),e===null)return;this.stampEl.offsetWidth;const a=we("b","pf-out",e);a.style.color=n,this.stampEl.replaceChildren(a),t&&this.stampEl.append(we("i","pf-chip",t)),r&&(this.stampEl.append(r),this.toasts.replaceChildren()),this.stampEl.classList.add("on"),i&&(this.stampTimer=window.setTimeout(()=>this.stampEl.classList.remove("on"),i))}podium(e){const t=we("div","pf-podium"),n=[[1,96,"#cfe2ff",.25],[0,132,"#ffd23f",.5],[2,70,"#ffb27a",0]];for(const[i,r,a,o]of n){const c=e[i];if(!c)continue;const l=we("div");l.style.cssText=`background:${a};min-height:${r}px;animation-delay:${o}s`,l.append(we("em","",String(i+1)),we("span","",c.me?`${c.name} (you)`:c.name),document.createElement("br"),we("small","",c.score)),t.append(l)}return t}plate(e,t){const n=we("div","pf-plate",e);return t&&(n.style.setProperty("--c","#2f7bff"),n.style.setProperty("--t","#fff")),n}}class cx{constructor(e,t,n,i){this.onToggle=n,this.open=!1,this.modal=we("div","pf-modal"),this.modal.setAttribute("role","dialog"),this.modal.setAttribute("aria-modal","true"),this.modal.setAttribute("aria-label",t),this.sheet=we("div","pf-sheet");const r=we("div","pf-row"),a=we("h2","",t);a.style.flex="1";let o=!1;const c=we("input");c.type="range",c.min="0",c.max="100",c.value="70",c.setAttribute("aria-label","Volume"),c.style.cssText="width:110px;accent-color:#ff4f9a";const l=we("button","pf-btn pf-round");l.type="button";const h=()=>{l.innerHTML=o?Zi.mute:Zi.sound,l.setAttribute("aria-label",o?"Turn sound on":"Turn sound off"),l.style.setProperty("--c",o?"#9aa3c7":"#21c17a"),i(o,Number(c.value)/100)};l.addEventListener("click",()=>{o=!o,h()}),c.addEventListener("input",()=>{o=!1,h()}),l.innerHTML=Zi.sound,l.setAttribute("aria-label","Turn sound off"),l.style.setProperty("--c","#21c17a");const d=we("button","pf-btn","Play");d.type="button",d.addEventListener("click",()=>this.toggle(!1)),r.append(a,l,c,d),this.sheet.append(r),this.modal.append(this.sheet),e.append(this.modal),window.addEventListener("keydown",u=>{u.code==="Escape"&&(u.preventDefault(),this.toggle())})}toggle(e=!this.open){this.open=e,this.modal.classList.toggle("on",e),this.onToggle(e)}tiles(e,t,n,i){const r=we("section"),a=we("div","pf-tiles"),o=t.map(l=>{const h=we("button","pf-tile");if(h.type="button",l.img){const d=we("img");d.src=l.img,d.alt="",d.loading="lazy",h.append(d)}if(l.color){const d=we("span");d.style.cssText=`height:34px;background:${l.color};border-bottom:4px solid #1b1f4a`,h.append(d)}return h.append(we("span","",l.name),we("small","",l.note??"")),h.addEventListener("click",()=>{c(l.id),i(l.id)}),h}),c=l=>o.forEach((h,d)=>h.setAttribute("aria-pressed",String(t[d].id===l)));return c(n),a.append(...o),r.append(we("h3","",e),a),this.sheet.append(r),{select:c,el:r}}}function yd(s,e={}){s.updateMatrixWorld(!0);const t=[];s.traverse(p=>{p.isMesh&&t.push(p)});let n=0,i=0;for(const p of t)n+=p.geometry.getAttribute("position").count,i+=p.geometry.index.count;const r=new Float32Array(n*3),a=new Int8Array(n*4),o=new Uint8Array(n*4),c=new Uint8Array(n*4),l=n>65535?new Uint32Array(i):new Uint16Array(i),h=t[0].geometry.getAttribute("skinIndex")?new Uint8Array(n*4):null,d=new Uint8Array(h?n*4:0),u=new C,f=new Te;let m=0,b=0;for(const p of t){const v=p.geometry,[S,_,R]=[v.getAttribute("position"),v.getAttribute("normal"),v.getAttribute("color")],{skeleton:A}=p,E=A?new Le().multiplyMatrices(A.bones[0].matrixWorld,A.boneInverses[0]):p.matrixWorld,L=p.material,w=e[L.name],[y,P]=w?[w[1],w[2]??0]:[L.roughness,L.metalness];if(w?f.setHex(w[0]):f.copy(L.color),h){const[O,j]=[v.getAttribute("skinIndex"),v.getAttribute("skinWeight")];for(let K=0;K<S.count;K++)for(let W=0;W<4;W++)h[(m+K)*4+W]=O.getComponent(K,W),d[(m+K)*4+W]=Math.round(j.getComponent(K,W)*255)}for(let O=0;O<S.count;O++){u.fromBufferAttribute(S,O).applyMatrix4(E).toArray(r,(m+O)*3),u.fromBufferAttribute(_,O).transformDirection(E);const j=R?R.getX(O):1,K=(m+O)*4;a.set([u.x*127,u.y*127,u.z*127],K),o.set([Math.sqrt(f.r*j)*255,Math.sqrt(f.g*j)*255,Math.sqrt(f.b*j)*255,255],K),c.set([y*255,P*255,j*255],K)}const q=v.index;for(let O=0;O<q.count;O++)l[b++]=q.getX(O)+m;m+=S.count}const g=new Ot;return g.setAttribute("position",new tt(r,3)),g.setAttribute("normal",new tt(a,4,!0)),g.setAttribute("color",new tt(o,4,!0)),g.setAttribute("gloss",new tt(c,4,!0)),h&&(g.setAttribute("skinIndex",new tt(h,4)),g.setAttribute("skinWeight",new tt(d,4,!0))),g.setIndex(new tt(l,1)),g.computeBoundingSphere(),g}function lx(s,e="",t){return s.vertexColors=!0,s.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 gloss;
varying vec3 vGloss;`).replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb *= vColor.rgb;
vGloss = gloss.xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGloss;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor *= vGloss.x;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor = vGloss.y;`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
#ifdef USE_CLEARCOAT
material.clearcoat *= (1.0 - smoothstep(0.38, 0.5, vGloss.x)) * vGloss.z;
#endif`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectSpecular *= vGloss.z;`)},s.customProgramCacheKey=()=>`gloss${e}`,s}const Pi=[{id:"kick",name:"Kick",color:"#06b6d4"},{id:"ollie",name:"Ollie",color:"#ff4f9a"},{id:"pixel",name:"Pixel",color:"#ff8a2e"},{id:"maya",name:"Maya",color:"#84cc16"},{id:"zoe",name:"Zoe",color:"#8b5cf6"},{id:"chloe",name:"Chloe",color:"#ffc31f"},{id:"leo",name:"Leo",color:"#2f6bff"},{id:"kai",name:"Kai",color:"#f43f5e"},{id:"aria",name:"Aria",color:"#10b981"},{id:"miles",name:"Miles",color:"#475585"}],hx=1.74;async function dx(s){s.assets.unpackWith(ud);const e=i=>s.assets.loadGLB(`../../assets/kids/${i}.glb`),t=new Map,[n]=await Promise.all([e("moves"),...Pi.map(async i=>{try{const{scene:r}=await e(i.id);let a=[];r.traverse(o=>{o.isSkinnedMesh&&(a=o.skeleton.bones.map(c=>c.name))}),t.set(i.id,{scene:r,order:a,near:yd(r.getObjectByName("near")),far:yd(r.getObjectByName("far"))})}catch{}})]);for(const i of n.animations)i.tracks=i.tracks.filter(r=>r.name.endsWith(".quaternion")||r.name==="hips.position");return{kids:t,moves:n.animations}}const Md=new C(.165,.965,-.005),Na=new C(.3,.815,-.012),Sd=new C(.425,.675,.012),[Tr,wc]=[Na.distanceTo(Md),Sd.distanceTo(Na)],wd=(s,e)=>new Le().makeBasis(s,e,new C().crossVectors(s,e)),ux=Object.fromEntries(["left","right"].map(s=>{const e=o=>s==="left"?o:o.clone().setX(-o.x),t=Na.clone().sub(Md).normalize(),n=Sd.clone().sub(Na).normalize(),i=n.clone().cross(new C(.16,.16,1)).normalize(),r=i.clone().cross(n).normalize();i.x<0&&i.negate();const a=n.clone().multiplyScalar(.082).addScaledVector(i,-.03);return[s,{u:e(t),f:e(n),palm:e(a),turn:new Wt().setFromRotationMatrix(wd(e(n),e(r))).invert()}]})),[Ua,Td,fx,Ed]=[new C,new C,new C,new C],[Tc,px,mx]=[new Wt,new Wt,new Wt],Oa=new Le;class gx{constructor(e,t){this.bones={},this.current="",this.acts=new Map,this.look=e.kids.get(t)??e.kids.values().next().value,this.root=sd(this.look.scene);const n=[];this.root.traverse(i=>{i.isSkinnedMesh&&n.push(i),i.isBone&&(this.bones[i.name]=i)}),this.mesh=new Cl(this.look.far,n[0].material),this.root.updateMatrixWorld(!0),this.mesh.bind(new na(this.look.order.map(i=>this.bones[i]))),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.userData.gltfModel="kid",this.mesh.boundingSphere=new kn(new C(0,.9,0),1.5);for(const i of n)i.removeFromParent();this.root.add(this.mesh),this.mixer=new eh(this.root);for(const i of e.moves)this.acts.set(i.name,this.mixer.clipAction(i))}set paint(e){this.mesh.material=e}detail(e){const t=e?this.look.near:this.look.far;this.mesh.geometry!==t&&(this.mesh.geometry=t)}play(e,t=.14){if(this.current===e)return;const n=this.acts.get(e);n&&(this.acts.get(this.current)?.fadeOut(t),n.reset().fadeIn(t).play(),this.current=e)}update(e){this.mixer.update(e)}bend(e,t,n=0){const i=this.bones[e];n&&i.quaternion.premultiply(Tc.setFromAxisAngle(Ua.set(0,1,0),n)),t&&i.quaternion.premultiply(Tc.setFromAxisAngle(Ua.set(1,0,0),t))}duck(e){if(e<.01)return 0;const t=1.42*e;for(const i of["left","right"])this.bend(`leg-${i}`,-t),this.bend(`shin-${i}`,t*2),this.bend(`foot-${i}`,-t);const n=.385*(1-Math.cos(t));return this.bones.hips.position.y-=n,this.bend("torso",.55*e),this.bend("head",-.5*e),n}reach(e,t,n,i){const r=ux[e],a=this.bones.torso,o=this.bones[`arm-${e}`];a.updateWorldMatrix(!0,!1),Oa.copy(a.matrixWorld).invert();const c=Ua.copy(n).transformDirection(Oa),l=Td.copy(i).transformDirection(Oa);l.addScaledVector(c,-c.dot(l)).normalize();const h=mx.setFromRotationMatrix(wd(c,l)).multiply(r.turn),d=fx.copy(t).applyMatrix4(Oa).sub(Ed.copy(r.palm).applyQuaternion(h)).sub(o.position),u=Math.min(d.length(),(Tr+wc)*.995);d.normalize();const f=Ed.set(e==="left"?.55:-.55,-1,-.25);f.addScaledVector(d,-f.dot(d)).normalize();const m=Math.min(1,Math.max(-1,(Tr*Tr+u*u-wc*wc)/(2*Tr*u))),b=Td.copy(d).multiplyScalar(m).addScaledVector(f,Math.sqrt(1-m*m)),g=Ua.copy(d).multiplyScalar(u).addScaledVector(b,-Tr).normalize();o.quaternion.setFromUnitVectors(r.u,b);const p=this.bones[`forearm-${e}`];p.quaternion.setFromUnitVectors(r.f,g.applyQuaternion(Tc.copy(o.quaternion).invert())),this.bones[`hand-${e}`].quaternion.copy(px.copy(o.quaternion).multiply(p.quaternion).invert()).multiply(h)}}const Vs=["zoom","giant","ghost","magnet","jetpack","shock"],Ec={zoom:4.5,giant:7,ghost:6,magnet:8,jetpack:5,shock:0},bt={gravity:36,jump:13.2,doubleJump:12.2,dashSpeed:25,dashSec:.24,dashCharges:2,dashRefillSec:1.5,railSpeed:21,reach:1.55,dashReach:2.5,graceSec:1.6,bombFuseSec:10,thawSec:11,comboSec:6,radius:.5,stepUp:.62,height:1.7},bx={easy:11.6,normal:12.6,hard:13.4,extreme:14.2};function Ac(s,e,t,n={}){return{id:s,name:e,bot:n.bot??!1,remote:n.remote??!1,x:t.x,y:t.y,z:t.z,vx:0,vy:0,vz:0,yaw:0,grounded:!0,jumps:0,coyote:0,jumpBuffer:0,dash:0,charges:bt.dashCharges,refill:0,rail:null,railCool:0,portalCool:0,grace:0,slow:0,stun:0,boost:0,crown:!1,bomb:!1,fuse:0,frost:!1,frozen:!1,frozenFor:0,slime:!1,item:null,active:null,activeLeft:0,coins:0,drip:0,combo:0,comboLeft:0,brain:{goalX:t.x,goalZ:t.z,until:0,stuck:0,skill:n.skill??.6}}}function Rc(s,e,t){const n=s.dir==="x+"?(e-s.x+s.hx)/(2*s.hx):s.dir==="x-"?(s.x+s.hx-e)/(2*s.hx):s.dir==="z+"?(t-s.z+s.hz)/(2*s.hz):(s.z+s.hz-t)/(2*s.hz);return s.y0+(s.y1-s.y0)*Math.min(1,Math.max(0,n))}function Hn(s,e,t,n){let i=0;for(const r of s.solids)r.top>i&&r.top<=t+bt.stepUp&&Math.abs(e-r.x)<r.hx+.25&&Math.abs(n-r.z)<r.hz+.25&&(i=r.top);for(const r of s.ramps)if(Math.abs(e-r.x)<r.hx+.1&&Math.abs(n-r.z)<r.hz+.1){const a=Rc(r,e,n);a>i&&a<=t+1.15&&(i=a)}return i}const Er=2;class _x{constructor(e){this.map=e,this.cache=new Map,this.n=Math.ceil(e.half*2/Er),this.h=new Float32Array(this.n*this.n);for(let t=0;t<this.h.length;t++){const{x:n,z:i}=this.center(t);this.h[t]=Hn(e,n,50,i)}}center(e){return{x:-this.map.half+(e%this.n+.5)*Er,z:-this.map.half+(Math.floor(e/this.n)+.5)*Er}}cell(e,t){const n=i=>Math.min(this.n-1,Math.max(0,Math.floor((i+this.map.half)/Er)));return n(t)*this.n+n(e)}field(e,t){const n=this.cache.get(e);if(n)return n.at=t,n.field;if(this.cache.size>60)for(const[a,o]of this.cache)t-o.at>2&&this.cache.delete(a);const i=new Int16Array(this.h.length).fill(-1);i[e]=0;const r=[e];for(let a=0;a<r.length;a++){const o=r[a],c=o%this.n,l=Math.floor(o/this.n);for(const[h,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=c+h,f=l+d;if(u<0||f<0||u>=this.n||f>=this.n)continue;const m=f*this.n+u;i[m]!==-1||this.h[o]-this.h[m]>3.9||(i[m]=i[o]+1,r.push(m))}}return this.cache.set(e,{field:i,at:t}),i}steer(e,t,n,i,r,a){const o=Math.hypot(i-e,r-n),c=this.cell(e,n),l=this.field(this.cell(i,r),a);if(o<Er*1.5||l[c]<0)return{x:(i-e)/(o||1),z:(r-n)/(o||1),climb:this.h[this.cell(i,r)]-t};let h=c;const d=c%this.n,u=Math.floor(c/this.n);for(let b=-1;b<=1;b++)for(let g=-1;g<=1;g++){const p=d+g,v=u+b;if(p<0||v<0||p>=this.n||v>=this.n)continue;const S=v*this.n+p;l[S]<0||this.h[S]-this.h[c]>3.9||g&&b&&(this.h[u*this.n+p]>this.h[c]+.7||this.h[v*this.n+d]>this.h[c]+.7)||l[S]<l[h]&&(h=S)}const f=this.center(h),m=Math.hypot(f.x-e,f.z-n)||1;return{x:(f.x-e)/m,z:(f.z-n)/m,climb:this.h[h]-t}}}const so=class so{constructor(e,t,n,i){this.map=e,this.mode=t,this.diff=n,this.runners=[],this.coins=[],this.loose=[],this.t=0,this.events=[],this.padsOpen=!1,this.assignIn=0,this.rand=Vn(i+17),e.nav??(e.nav=new _x(e)),this.crates=e.crates.map(r=>({...r,back:0}));for(const r of e.coinSpots)this.coins.push({...r,vx:0,vy:0,vz:0,back:0,life:0,spilled:!1,from:""})}get(e){return this.runners.find(t=>t.id===e)}get local(){return this.runners.filter(e=>!e.remote)}quota(){const e=this.runners.length;return this.mode==="coins"?0:Math.max(1,Math.round(e/(this.mode==="crown"?4:5)))}assignRoles(){const e=r=>this.mode==="crown"?r.crown:this.mode==="potato"?r.bomb:this.mode==="freeze"?r.frost:r.slime;let t=this.quota()-this.runners.filter(e).length-(this.mode==="crown"?this.loose.length:0);if(t<=0||this.mode==="coins"||this.runners.length<2&&this.mode!=="crown")return;if(this.mode==="crown"){const r=[...this.map.crates].sort((a,o)=>Math.hypot(a.x,a.z)-Math.hypot(o.x,o.z));for(;t-- >0;)this.loose.push({...r[this.loose.length%r.length]});return}const n=this.local.filter(r=>r.bot&&!e(r)&&!r.frozen),i=this.runners.filter(r=>!r.bot&&!e(r)&&!r.frozen).sort((r,a)=>r.id<a.id?-1:1);for(;t-- >0;){const r=n.length?n:i;if(!r.length)return;const a=n.length?Math.floor(this.rand()*r.length):Math.floor(this.t/12)%r.length,[o]=r.splice(a,1);!o||o.remote||(this.mode==="potato"?(o.bomb=!0,o.fuse=bt.bombFuseSec):this.mode==="freeze"?o.frost=!0:o.slime=!0,o.grace=1)}}pay(e,t){e.coins=Math.max(0,e.coins+Math.round(t))}touch(e,t){return e===t||e.frozen||e.stun>0||t.grace>0||t.active==="ghost"?null:this.mode==="freeze"&&t.frozen?e.frost?null:"rescue":t.active==="giant"?null:this.mode==="crown"&&t.crown&&!e.crown?"crown":this.mode==="potato"&&e.bomb&&!t.bomb?"bomb":this.mode==="freeze"&&e.frost&&!t.frost?"freeze":this.mode==="slime"&&e.slime&&!t.slime?"slime":e.active==="giant"||this.mode==="coins"&&e.dash>0?t.stun>0?null:"knock":null}reach(e){return(e.dash>0?bt.dashReach:bt.reach)*(e.active==="giant"?1.6:1)+(e.active==="magnet"?1.5:0)}apply(e,t,n){const i=t?Math.atan2(n.x-t.x,n.z-t.z):n.yaw,r=(a,o)=>{n.remote||(n.vx=Math.sin(i)*a,n.vz=Math.cos(i)*a,n.vy=o,n.grounded=!1,n.rail=null)};e==="crown"?(n.crown=!1,t&&(t.crown=!0,t.grace=bt.graceSec),n.stun=.5,r(9,7)):e==="bomb"?(n.bomb=!0,n.fuse=Math.max(3.5,t?.fuse??6),n.stun=.35,t&&(t.bomb=!1,t.fuse=0,t.grace=bt.graceSec)):e==="freeze"?(n.frozen=!0,n.frozenFor=0,n.rail=null):e==="rescue"?(n.frozen=!1,n.grace=2.2,n.boost=Math.max(n.boost,1.5)):e==="slime"?(n.slime=!0,n.grace=.8,n.stun=.4,r(5,7)):(this.spill(n,Math.min(12,Math.max(3,Math.ceil(n.coins*.2)))),n.stun=.6,n.grace=bt.graceSec,r(13,8))}hit(e,t,n){const i=t.fuse;t.combo=t.comboLeft>0?t.combo+1:1,t.comboLeft=bt.comboSec,this.pay(t,so.WORTH[e]+(t.combo-1)*5),this.apply(e,t,n),this.events.push({t:"hit",kind:e,by:t.id,to:n.id,toRemote:n.remote,combo:t.combo,fuse:i})}takeHit(e,t,n,i){if(e==="crown"&&!n.crown||e==="freeze"&&(n.frozen||n.frost)||e==="rescue"&&!n.frozen||e==="slime"&&n.slime||e==="bomb"&&n.bomb)return!1;const r=t??null;return this.apply(e,r,n),e==="bomb"&&(n.fuse=Math.max(3.5,i)),!0}spill(e,t){const n=Math.min(t,e.coins);e.coins-=n;for(let i=0;i<Math.min(10,n);i++){const r=i/Math.min(10,n)*Math.PI*2+this.rand();this.coins.push({x:e.x,y:e.y+1,z:e.z,vx:Math.cos(r)*(5+this.rand()*4),vy:9+this.rand()*4,vz:Math.sin(r)*(5+this.rand()*4),back:0,life:7,spilled:!0,from:e.id})}}give(e,t){e.item=t,this.events.push({t:"crate",who:e.id,item:t})}use(e){if(!e.item||e.frozen)return;const t=e.item;if(e.item=null,t==="shock")for(const n of this.runners)n===e||n.remote||n.active==="giant"||n.grace>0||Math.hypot(n.x-e.x,n.z-e.z)>9||Math.abs(n.y-e.y)>5||(n.stun=1.4,n.vy=8,n.grounded=!1,n.rail=null,this.pay(e,3));else e.active=t,e.activeLeft=Ec[t],t==="jetpack"&&(e.vy=12,e.grounded=!1);this.events.push({t:"use",who:e.id,item:t})}step(e,t,n){this.t+=e,(this.assignIn-=e)<=0&&(this.assignIn=1.2,this.assignRoles());for(const i of this.runners){if(i.remote)continue;const r=i.id===t?n:this.think(i,e);this.move(i,r,e,i.id===t),this.score(i,e)}this.tags(),this.pickups(e),this.mode==="slime"&&this.checkSlimeRound()}tags(){for(const e of this.runners){if(e.remote)continue;const t=this.reach(e);for(const n of this.runners){if(Math.abs(n.y-e.y)>2.2||Math.hypot(n.x-e.x,n.z-e.z)>t)continue;const i=this.touch(e,n);if(i){this.hit(i,e,n);break}}}}checkSlimeRound(){const e=this.runners.filter(n=>!n.slime);if(e.length>(this.runners.length>5?1:0))return;const t=e[0];t&&!t.remote&&this.pay(t,40);for(const n of this.runners)n.remote||(n.slime=!1,n.grace=2.5);this.assignIn=2,this.events.push({t:"newRound",last:t?.id??null})}score(e,t){e.comboLeft>0&&(e.comboLeft-=t)<=0&&(e.combo=0),e.drip+=t,e.drip>=1&&(e.drip-=1,this.mode==="crown"&&e.crown?this.pay(e,3):this.mode==="slime"&&!e.slime?this.pay(e,1):this.mode==="freeze"&&!e.frost&&!e.frozen?this.pay(e,1):this.mode==="potato"&&!e.bomb&&this.pay(e,1)),e.bomb&&(e.fuse-=t)<=0&&(e.bomb=!1,e.stun=1.3,e.vy=17,e.grounded=!1,e.rail=null,e.grace=2.5,this.spill(e,Math.min(30,Math.ceil(e.coins*.25))),this.events.push({t:"boom",who:e.id,x:e.x,y:e.y,z:e.z}),this.assignIn=1.4),e.frozen&&(e.frozenFor+=t)>bt.thawSec&&(e.frozen=!1,e.grace=2)}pickups(e){for(let t=this.coins.length-1;t>=0;t--){const n=this.coins[t];if(n.back>0){n.back-=e;continue}if(n.spilled){if((n.life-=e)<=0){this.coins.splice(t,1);continue}n.vy-=26*e,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e;const i=this.map.half-1;n.x=Math.min(i,Math.max(-i,n.x)),n.z=Math.min(i,Math.max(-i,n.z));const r=Hn(this.map,n.x,n.y+.6,n.z)+.5;n.y<r&&(n.y=r,n.vy=Math.abs(n.vy)*.4,n.vx*=.6,n.vz*=.6)}for(const i of this.runners){if(i.remote||i.frozen||n.spilled&&n.from===i.id&&n.life>6)continue;const r=Math.hypot(i.x-n.x,i.z-n.z),a=i.active==="magnet"?7:1.35;if(r<a&&Math.abs(i.y+.8-n.y)<(i.active==="magnet"?6:1.9)){const o=this.mode==="coins"?2:1;this.pay(i,o),this.events.push({t:"coin",who:i.id,n:o,x:n.x,y:n.y,z:n.z}),n.spilled?this.coins.splice(t,1):n.back=this.mode==="coins"?6:11;break}}}for(const t of this.crates){if(t.back>0){t.back-=e;continue}for(const n of this.runners)if(!(n.remote||n.item||n.frozen||Math.hypot(n.x-t.x,n.z-t.z)>1.7||Math.abs(n.y-t.y)>2.2)){t.back=12,this.give(n,Vs[Math.floor(this.rand()*Vs.length)]);break}}for(let t=this.loose.length-1;t>=0;t--){const n=this.loose[t],i=this.runners.find(r=>!r.remote&&!r.crown&&r.stun<=0&&Math.hypot(r.x-n.x,r.z-n.z)<1.8&&Math.abs(r.y-n.y)<2.4);i&&(i.crown=!0,i.grace=1,this.loose.splice(t,1),this.pay(i,5))}}move(e,t,n,i){const r=u=>this.events.push({t:u,who:e.id});for(const u of["coyote","jumpBuffer","dash","railCool","portalCool","grace","slow","stun","boost"])e[u]>0&&(e[u]=Math.max(0,e[u]-n));e.active&&(e.activeLeft-=n)<=0&&(e.active=null),e.charges<bt.dashCharges&&(e.refill+=n)>=bt.dashRefillSec&&(e.refill=0,e.charges++);const a=(e.active==="giant"?1.15:1)*bt.gravity*this.map.gravity;if(e.frozen){e.vx=e.vz=0,this.fall(e,a,n);return}if(t.use&&this.use(e),e.rail){const u=this.map.rails[e.rail.i],f=Math.hypot(u.bx-u.ax,u.by-u.ay,u.bz-u.az);e.rail.t+=e.rail.dir*bt.railSpeed*n/f;const m=e.rail.t,b=m<=0||m>=1,g=Math.min(1,Math.max(0,m));e.x=u.ax+(u.bx-u.ax)*g,e.y=u.ay+(u.by-u.ay)*g+.08,e.z=u.az+(u.bz-u.az)*g;const p=(u.bx-u.ax)/f*e.rail.dir,v=(u.bz-u.az)/f*e.rail.dir;e.yaw=Math.atan2(p,v),(b||t.jump||e.stun>0)&&(e.rail=null,e.railCool=.45,e.vx=p*bt.railSpeed,e.vz=v*bt.railSpeed,e.vy=t.jump?bt.jump:7,e.jumps=1,e.grounded=!1,e.boost=Math.max(e.boost,.9),r("grindEnd"));return}let o=bx[this.diff]*(e.bot?.84+e.brain.skill*.14:1);(e.bomb||e.frost||this.mode==="slime"&&e.slime)&&(o*=1.07),e.crown&&(o*=.96),e.active==="zoom"&&(o*=1.45),e.active==="giant"&&(o*=1.1),e.boost>0&&(o*=1.3),e.slow>0&&(o*=.5);const c=Math.hypot(t.x,t.z),l=c>.05?t.x/Math.max(1,c):0,h=c>.05?t.z/Math.max(1,c):0;if(e.stun>0){const u=Math.exp(-2.4*n);e.vx*=u,e.vz*=u}else if(e.dash<=0){const u=e.grounded?13:5.5,f=1-Math.exp(-u*n),m=Math.hypot(e.vx,e.vz)>o&&c>.05?.35:1;if(e.vx+=(l*o-e.vx)*f*m,e.vz+=(h*o-e.vz)*f*m,c>.05){const b=Math.atan2(l,h);e.yaw+=Math.atan2(Math.sin(b-e.yaw),Math.cos(b-e.yaw))*Math.min(1,n*16)}}if(t.jump&&(e.jumpBuffer=.13),e.jumpBuffer>0&&e.stun<=0&&(e.grounded||e.coyote>0?(e.vy=bt.jump,e.jumps=1,e.grounded=!1,e.coyote=e.jumpBuffer=0,r("jump")):e.jumps<2&&(e.vy=bt.doubleJump,e.jumps=2,e.jumpBuffer=0,r("double"))),e.active==="jetpack"&&t.jumpHeld&&e.y<15&&(e.vy=Math.min(11,e.vy+70*n),e.grounded=!1),t.dash&&e.charges>0&&e.dash<=0&&e.stun<=0){e.charges--,e.dash=bt.dashSec;const u=c>.05?Math.atan2(l,h):e.yaw;e.yaw=u;const f=bt.dashSpeed*(e.slow>0?.6:1);e.vx=Math.sin(u)*f,e.vz=Math.cos(u)*f,e.vy=Math.max(e.vy,3),r("dash")}e.x+=e.vx*n,e.z+=e.vz*n,this.pushOut(e);const d=!e.grounded;this.fall(e,a,n),d&&e.grounded&&r("land");for(const[u,f]of this.map.rails.entries()){if(e.railCool>0||e.vy>9||Math.hypot(e.vx,e.vz)<4)continue;const m=f.bx-f.ax,b=f.bz-f.az,g=m*m+b*b,p=((e.x-f.ax)*m+(e.z-f.az)*b)/g;if(p<.02||p>.98)continue;const v=f.ay+(f.by-f.ay)*p;if(!(Math.hypot(f.ax+m*p-e.x,f.az+b*p-e.z)>.85||e.y<v-.55||e.y>v+.9)){e.rail={i:u,t:p,dir:e.vx*m+e.vz*b>=0?1:-1},e.jumps=0,e.grounded=!1,e.vy=0,this.pay(e,2),r("grind");return}}for(const u of this.map.tramps)e.vy<=1&&Math.hypot(e.x-u.x,e.z-u.z)<u.r&&Math.abs(e.y-u.y)<.9&&(e.vy=u.power,e.jumps=1,e.grounded=!1,r("tramp"));if(e.portalCool<=0){for(const u of this.map.portals)if(Math.hypot(e.x-u.x,e.z-u.z)<1.3&&Math.abs(e.y-u.y)<2){const f=this.map.portals[u.to];Object.assign(e,{x:f.x,y:f.y+.3,z:f.z,portalCool:2.5,grace:Math.max(e.grace,.6)}),r("portal");break}}if(i&&this.padsOpen){const u=this.map.pads.findIndex(f=>Math.hypot(e.x-f.x,e.z-f.z)<2.3&&Math.abs(e.y-f.y)<1.6);u>=0&&this.events.push({t:"pad",lane:u})}}fall(e,t,n){const i=e.y;e.vy-=t*n,e.y+=e.vy*n;const r=Hn(this.map,e.x,Math.max(i,e.y),e.z);e.y<=r+.02&&e.vy<=0?(e.y=r,e.vy=0,e.grounded=!0,e.jumps=0,e.coyote=.12):e.grounded&&i-r<.75&&e.vy<=0?(e.y=r,e.vy=0):e.grounded=!1}pushOut(e){const t=this.map.half-bt.radius;Math.abs(e.x)>t&&(e.x=Math.sign(e.x)*t,e.vx*=-.4),Math.abs(e.z)>t&&(e.z=Math.sign(e.z)*t,e.vz*=-.4);for(const n of this.map.ramps){const[i,r]=[e.x-n.x,e.z-n.z],[a,o]=[n.hx+bt.radius-Math.abs(i),n.hz+bt.radius-Math.abs(r)];if(a<=0||o<=0||e.y+bt.height<=n.y0||Rc(n,Math.min(n.x+n.hx,Math.max(n.x-n.hx,e.x)),Math.min(n.z+n.hz,Math.max(n.z-n.hz,e.z)))<=e.y+1.15)continue;const[l,h]=[n.dir[0]==="z",n.dir[1]==="+"?1:-1],d=l?r*h>0&&o<a:i*h>0&&a<o;l===d?(e.z+=Math.sign(r||1)*o,e.vz=0):(e.x+=Math.sign(i||1)*a,e.vx=0)}for(const n of this.map.solids){if(e.y>=n.top-bt.stepUp||e.y+bt.height<=n.bottom)continue;const i=n.hx+bt.radius-Math.abs(e.x-n.x),r=n.hz+bt.radius-Math.abs(e.z-n.z);i<=0||r<=0||this.map.ramps.some(a=>Math.abs(e.x-a.x)<a.hx+.2&&Math.abs(e.z-a.z)<a.hz+.2&&Rc(a,e.x,e.z)>n.top-1.1)||(i<r?(e.x+=Math.sign(e.x-n.x||1)*i,e.vx=0):(e.z+=Math.sign(e.z-n.z||1)*r,e.vz=0))}}nearest(e,t){let n=null;for(const i of this.runners){if(i===e||!t(i))continue;const r=Math.hypot(i.x-e.x,i.z-e.z)+Math.abs(i.y-e.y)*.8;(!n||r<n.d)&&(n={o:i,d:r})}return n}danger(e){return this.nearest(e,t=>!t.frozen&&(this.mode==="crown"&&e.crown||this.mode==="potato"&&t.bomb&&!e.bomb||this.mode==="freeze"&&t.frost&&!e.frost||this.mode==="slime"&&t.slime&&!e.slime||t.active==="giant"))}think(e,t){const n=e.brain,i={x:0,z:0,jump:!1,jumpHeld:!1,dash:!1,use:!1};if(e.frozen||e.stun>0)return i;let r=null;this.mode==="crown"&&!e.crown?r=this.nearest(e,h=>h.crown&&h.active!=="ghost"):this.mode==="potato"&&e.bomb?r=this.nearest(e,h=>!h.bomb&&h.active!=="ghost"&&h.grace<=0):this.mode==="freeze"&&e.frost?r=this.nearest(e,h=>!h.frost&&!h.frozen&&h.active!=="ghost"):this.mode==="slime"&&e.slime&&(r=this.nearest(e,h=>!h.slime&&h.active!=="ghost"));const a=this.danger(e),o=this.mode==="freeze"&&!e.frost?this.nearest(e,h=>h.frozen):null;if(this.t>n.until)if(n.until=this.t+.25+(1-n.skill)*.5+this.rand()*.25,this.mode==="crown"&&!e.crown&&this.loose.length&&this.rand()<.8){const h=this.loose.reduce((d,u)=>Math.hypot(u.x-e.x,u.z-e.z)<Math.hypot(d.x-e.x,d.z-e.z)?u:d);[n.goalX,n.goalZ]=[h.x,h.z]}else if(a&&a.d<13){let h=-1/0;for(let d=0;d<9;d++){const u=(this.rand()*2-1)*(this.map.half-4),f=(this.rand()*2-1)*(this.map.half-4),m=Math.hypot(u-a.o.x,f-a.o.z)*1.3-Math.hypot(u-e.x,f-e.z)*.6;m>h&&(h=m,[n.goalX,n.goalZ]=[u,f])}n.until+=.6}else if(o&&o.d<30&&(!a||a.d>10))[n.goalX,n.goalZ]=[o.o.x,o.o.z];else if(r){const h=Math.min(.5,r.d/30)*n.skill;[n.goalX,n.goalZ]=[r.o.x+r.o.vx*h,r.o.z+r.o.vz*h]}else{const d=(!e.item&&this.rand()<.4?this.crates.find(u=>u.back<=0&&Math.hypot(u.x-e.x,u.z-e.z)<26):void 0)??this.coins.filter(u=>u.back<=0).sort((u,f)=>Math.hypot(u.x-e.x,u.z-e.z)-Math.hypot(f.x-e.x,f.z-e.z))[Math.floor(this.rand()*4)];d&&([n.goalX,n.goalZ]=[d.x,d.z]),n.until+=.5}const c=this.map.nav.steer(e.x,e.y,e.z,n.goalX,n.goalZ,this.t);i.x=c.x,i.z=c.z;const l=Math.hypot(e.vx,e.vz);if(n.stuck=l<2?n.stuck+t:0,(e.grounded&&(c.climb>.7||n.stuck>.35)||!e.grounded&&e.jumps===1&&e.vy<1&&c.climb>.5)&&(i.jump=!0),n.stuck>1.2){n.until=0;const h=this.rand()*Math.PI*2;i.x=Math.sin(h),i.z=Math.cos(h)}return r&&r.d<4.2&&this.rand()<t*5*n.skill&&(i.dash=!0),a&&a.d<3.4&&this.rand()<t*4*n.skill&&(i.dash=!0),this.mode==="coins"&&this.rand()<t*.5&&(this.nearest(e,()=>!0)?.d??9)<3&&(i.dash=!0),e.item&&this.rand()<t*.35&&(i.use=!0),i.jumpHeld=e.active==="jetpack"&&e.y<6,i}};so.WORTH={crown:15,bomb:12,freeze:14,rescue:18,slime:16,knock:4};let Cc=so;const xx="../../assets/vendor/";async function vx(s){const[e,t,n,i,r]=await Promise.all([dx(s),zs(s,he.party("golden-crown"),{glow:.04}),zs(s,`${xx}kenney-tag-props/platformer/bomb.glb`,{glow:.15}),zs(s,he.tower("snow-detail-crystal-large"),{glow:.3}),zs(s,he.skate("skateboard"))]);return i&&(i.mat=i.mat.clone(),i.mat.transparent=!0,i.mat.opacity=.72,i.mat.depthWrite=!1),{kids:e,crown:t,bomb:n,ice:i,board:r}}const yx=new Bo(.72,.98,32).rotateX(-Math.PI/2),Mx=new Oo(.62,20).rotateX(-Math.PI/2),Sx=new Bn({color:1316410,transparent:!0,opacity:.34,depthWrite:!1}),Ad=new Map;function wx(s=0,e=1){const t=`${s}|${e}`;let n=Ad.get(t);return n||(n=lx(new zn({roughness:1,emissive:s,emissiveIntensity:s?.55:0,opacity:e,transparent:e<1})),Ad.set(t,n)),n}function Rd(s,e){return s==="crown"?e.crown?16761631:null:s==="potato"?e.bomb?16726862:null:s==="freeze"?e.frost?3120127:e.frozen?10479871:null:s==="slime"&&e.slime?5230906:null}const Di=class Di{constructor(e,t){this.bank=e,this.root=new vn,this.body=new vn,this.ring=new Pt(yx,new Bn({transparent:!0,opacity:.85,depthWrite:!1,side:2})),this.disc=new Pt(Mx,Sx),this.alpha=1,this.tint=-1,this.squash=1,this.squashV=0,this.wasGrounded=!0,this.size=1,this.phase=Math.random()*6,this.flip=0;const n=i=>{if(!i)return null;const r=new Pt(i.geo,i.mat);return r.visible=!1,r.userData.gltfModel="wearable",this.root.add(r),r};this.crown=n(e.crown),this.bomb=n(e.bomb),this.ice=n(e.ice),this.board=n(e.board),this.crown?.scale.setScalar(.34),this.bomb?.scale.setScalar(1.9),this.ice?.scale.set(2.5,4.2,2.5),this.board?.scale.setScalar(1.7),this.ring.position.y=.05,this.ring.visible=!1,this.ring.userData.isVfx=this.disc.userData.isVfx=!0,this.root.add(this.body,this.ring,this.disc),this.setStyle(t)}setStyle(e){this.body.clear(),this.kid=new gx(this.bank.kids,e),this.kid.root.scale.setScalar(1.95/hx),this.body.add(this.kid.root),this.kid.play("idle",0),this.tint=-1}update(e,t,n,i,r){this.phase+=e;const a=Math.hypot(t.vx,t.vz),o=t.rail!==null,c=t.grounded||o;this.root.position.set(t.x,t.y,t.z),this.body.rotation.y=t.yaw,c&&!this.wasGrounded&&(this.squashV=-6),!c&&this.wasGrounded&&(this.squashV=4.6),this.wasGrounded=c,this.squashV=(this.squashV+(1-this.squash)*60*e)*Math.exp(-9*e),this.squash=ki.clamp(this.squash+this.squashV*e,.7,1.3),this.size+=((t.active==="giant"?1.85:1)-this.size)*Math.min(1,e*7);const l=this.size/Math.sqrt(this.squash);this.body.scale.set(l,this.size*this.squash,l),t.jumps===2&&!c?this.flip=Math.min(1,this.flip+e*2.4):this.flip=0,this.body.rotation.x=this.flip>0&&this.flip<1?this.flip*Math.PI*2:t.dash>0?.3:0,this.body.rotation.order="YXZ",this.body.rotation.z=t.slow>0?Math.sin(this.phase*11)*.16:o?Math.sin(this.phase*5)*.1:0,this.kid.play(t.frozen?"static":t.stun>0?"die":o?"crouch":c?t.dash>0||a>4.2?"sprint":a>.6?"walk":"idle":t.vy>-3?"jump":"fall"),this.kid.update(t.frozen?0:e*(this.kid.current==="sprint"?ki.clamp(a/9,.9,2):1)),this.kid.detail(t.id===r?Di.fine>0:Math.hypot(t.x-Di.eye.x,t.z-Di.eye.z)<Di.fine);const h=t.active==="ghost",d=t.slime&&n==="slime"?3524896:t.frost?2063359:t.active==="giant"?16753951:t.active==="zoom"?16727951:0,u=h?t.id===r?.45:.12:1;(d!==this.tint||u!==this.alpha)&&(this.tint=d,this.alpha=u,this.kid.paint=wx(d,u));const f=2*this.size;if(this.crown&&(this.crown.visible=t.crown,this.crown.position.y=f+.42+Math.sin(this.phase*4)*.06,this.crown.rotation.y+=e*1.6),this.bomb){this.bomb.visible=t.bomb;const g=1-Math.min(1,t.fuse/bt.bombFuseSec);this.bomb.position.y=f+.35,this.bomb.scale.setScalar(1.9*(1+Math.sin(this.phase*(6+g*26))*(.08+g*.16)))}this.ice&&(this.ice.visible=t.frozen,this.ice.rotation.z=t.frozen?Math.sin(this.phase*18)*.02:0),this.board&&(this.board.visible=o||t.active==="zoom",this.board.rotation.y=t.yaw+(o?Math.PI/2:0),this.board.position.y=.02,this.body.position.y=this.board.visible?.2:0);const m=Rd(n,t);this.ring.visible=m!==null||t.id===r,this.ring.material.color.setHex(m??16777215),this.ring.scale.setScalar(this.size*(1.1+Math.sin(this.phase*5)*.08));const b=Math.max(0,t.y-i);this.disc.position.y=this.ring.position.y=-b+.05,this.disc.scale.setScalar(Math.max(.35,1-b*.07)*this.size),this.root.visible=!(h&&t.id!==r&&t.activeLeft<Ec.ghost-.15&&a<.5)}};Di.eye=new C,Di.fine=0;let Hs=Di;const An='stroke="#1b1f4a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"',Ws=s=>`<svg viewBox="0 0 24 24" aria-hidden="true">${s}</svg>`,Ar={zoom:{name:"Zoomies",color:"#ff4f9a",icon:Ws(`<path d="M3 8h8M2 12h7M3 16h8" fill="none" ${An}/><path d="M13 5l8 7-8 7z" fill="#fff" ${An}/>`)},giant:{name:"Go giant",color:"#ff9a2e",icon:Ws(`<path d="M12 2l7 7h-4v6H9V9H5z" fill="#fff" ${An}/><path d="M6 19h12" fill="none" ${An}/>`)},ghost:{name:"Ghost",color:"#b48cff",icon:Ws(`<path d="M5 21V11a7 7 0 0114 0v10l-2.3-2-2.3 2-2.4-2-2.4 2-2.3-2z" fill="#fff" ${An}/><circle cx="9.5" cy="11" r="1.4" fill="#1b1f4a"/><circle cx="14.5" cy="11" r="1.4" fill="#1b1f4a"/>`)},magnet:{name:"Magnet",color:"#35c0e8",icon:Ws(`<path d="M5 4h5v8a2 2 0 004 0V4h5v8a7 7 0 01-14 0z" fill="#ff4f6d" ${An}/><path d="M5 8h5M14 8h5" fill="none" ${An}/>`)},jetpack:{name:"Jetpack",color:"#5dd66a",icon:Ws(`<rect x="5" y="3" width="6" height="12" rx="3" fill="#fff" ${An}/><rect x="13" y="3" width="6" height="12" rx="3" fill="#fff" ${An}/><path d="M6 17l2 5 2-5zM14 17l2 5 2-5z" fill="#ff9a2e" ${An}/>`)},shock:{name:"Stomp",color:"#ffd23f",icon:Ws(`<circle cx="12" cy="12" r="4" fill="#ff4f6d" ${An}/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" fill="none" ${An}/>`)}},Ba={crown:{name:"Crown Chase",how:"Grab a crown and keep it",color:"#ffc31f"},potato:{name:"Hot Potato",how:"Got the bomb? Tag someone, fast",color:"#ff5f6d"},freeze:{name:"Freeze Tag",how:"Dodge the blue ones, free your friends",color:"#4fc3ff"},slime:{name:"Slime Time",how:"Stay clean. Slimed? Slime them all",color:"#5dd66a"},coins:{name:"Coin Rush",how:"Dash into players to make coins fly",color:"#ffd23f"}},Tx=`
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
`;class Ex{constructor(e,t){this.title=we("div","th-title"),this.status=we("div","pf-chip"),this.coins=new Sc(Zi.coin,"#fff","0"),this.place=new Sc(Zi.crown,"#ffd23f","1st"),this.clock=new Sc(Zi.clock,"#fff","1:15"),this.board=we("div","th-board"),this.itemBtn=we("button","th-btn item empty"),this.pips=[],this.combo=we("div","th-combo pf-out"),this.edge=we("div","th-edge"),this.arrows=[],this.lastItem="-",this.lastCombo=0,this.boardKey="",this.layer=new ox(e,"Tag");const n=this.layer.root,i=we("style");i.textContent=Tx;const r=we("div","th-mode qr-yield");this.status.style.display="none",r.append(this.title,this.status);const a=we("div","th-top qr-yield");a.append(this.coins.el,this.place.el,this.clock.el);const o=we("div","th-right qr-yield"),c=we("button","pf-btn pf-round");c.type="button",c.innerHTML=Zi.menu,c.setAttribute("aria-label","Menu"),o.append(c,this.board);const l=we("div","th-act"),h=(m,b,g,p)=>{const v=we("button","th-btn");return v.type="button",v.style.setProperty("--c",g),v.append(we("span","",m),we("small","",b)),this.wire(v,()=>t.onAct(p,!0),()=>t.onAct(p,!1)),v},d=h("Dash","SHIFT","#ff4f9a","dash"),u=we("span","th-pips");for(let m=0;m<2;m++)this.pips.push(u.appendChild(we("i","on")));d.append(u),this.itemBtn.type="button",this.itemBtn.setAttribute("aria-label","Use power-up"),this.wire(this.itemBtn,()=>t.onAct("item",!0),()=>t.onAct("item",!1)),l.append(h("Jump","SPACE","#21c17a","jump"),d,this.itemBtn),n.append(i,this.edge,r,a,o,this.combo,l);for(let m=0;m<4;m++)this.arrows.push(n.appendChild(we("div","th-arrow")));this.ribbon=new Hb(n,{accent:"#7de3ff",onPick:t.onAnswer}),this.menu=new cx(n,"Tag",t.onPause,t.onAudio),c.addEventListener("click",()=>{t.onTick(),this.menu.toggle()}),this.menu.tiles("Pick a skater",Pi.map(m=>({id:m.id,name:m.name,color:m.color})),t.style,m=>{t.onTick(),t.onStyle(m)});const f=we("section");f.append(we("h3","","Good to know"));for(const m of["Press jump twice for a double jump.","Land on a rail to grind it. Jump off for a boost.","Tag again quickly to build a combo.","Stars hold a power-up. Right answers give you one too."])f.append(we("p","",m));f.querySelectorAll("p").forEach(m=>m.style.margin="4px 0"),this.menu.sheet.append(f)}wire(e,t,n){e.addEventListener("pointerdown",i=>{i.preventDefault(),t()});for(const i of["pointerup","pointerleave","pointercancel"])e.addEventListener(i,n)}openMenu(){this.menu.toggle(!0)}setMode(e){const t=Ba[e];this.title.style.setProperty("--c",t.color),this.title.replaceChildren(document.createTextNode(t.name),we("small","",t.how))}setStatus(e,t="#fff",n="#1b1f4a"){this.status.style.display=e?"":"none",!(!e||this.status.textContent===e)&&(this.status.textContent=e,this.status.style.setProperty("--c",t),this.status.style.setProperty("--t",n),this.status.style.paddingLeft="15px",xd(this.status))}showQuestion(e,t,n){this.ribbon.show(e,t,{tag:n?"Answer to break the ice":"Run to the right answer",pickable:n})}hideQuestion(){this.ribbon.hide()}lit(e){this.ribbon.setLit(e)}setArrows(e){this.arrows.forEach((t,n)=>{const i=e[n];t.style.display=i?"block":"none",i&&(t.style.left=`${i.x}px`,t.style.top=`${i.y}px`,t.style.transform=`rotate(${i.angle}rad)`,t.style.setProperty("--c",i.color))})}update(e){this.coins.set(String(e.coins),!0),this.place.set(vd(e.rank),!0);const t=Math.max(0,Math.ceil(e.left));this.clock.set(`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`,t<=10),this.clock.el.style.setProperty("--c",t<=10?"#ff8a9a":"#fff"),this.pips.forEach((a,o)=>a.classList.toggle("on",o<e.charges));const n=e.item??e.active,i=`${e.item?"h":"a"}${n??""}`;i!==this.lastItem&&(this.lastItem=i,this.itemBtn.classList.toggle("empty",!n),this.itemBtn.classList.toggle("ready",!!e.item),this.itemBtn.innerHTML=n?Ar[n].icon:"",this.itemBtn.style.setProperty("--c",n?Ar[n].color:"#fff"),e.item&&this.itemBtn.append(we("small","",`E · ${Ar[e.item].name}`))),!e.item&&e.active?this.itemBtn.style.background=`conic-gradient(${Ar[e.active].color} ${e.activeFrac*360}deg, rgba(255,255,255,.35) 0)`:this.itemBtn.style.background="",e.combo!==this.lastCombo&&(this.lastCombo=e.combo,this.combo.classList.remove("on"),e.combo>1&&(this.combo.offsetWidth,this.combo.textContent=`Combo x${e.combo}`,this.combo.style.color=["#fff","#fff","#ffe14d","#ff9a2e","#ff4f9a"][Math.min(4,e.combo)],this.combo.classList.add("on"))),this.edge.style.boxShadow=e.danger>.02?`inset 0 0 ${Math.round(40+e.danger*110)}px ${Math.round(e.danger*26)}px ${e.dangerColor}`:"";const r=e.board.map(a=>`${a.id}${a.coins}`).join();r!==this.boardKey&&(this.boardKey=r,this.board.replaceChildren(...e.board.map((a,o)=>{const c=we("div",a.id===e.meId?"me":"");return c.append(we("b","",String(o+1)),we("span","",a.name),we("em","",String(a.coins))),c}))),e.question&&this.ribbon.setTime(e.question.left,e.question.total)}}const yn=Math.PI*2,za=["#2f6bff","#e6246f","#12a150","#f59e0b"],un=(s,e,t)=>new C(s,e,t);class Ax{constructor(e,t,n,i,r=1){this.world=n,this.low=i,this.rand=Vn(99),this.extra=new vn,this.sim={id:e,half:t,gravity:r,solids:[],ramps:[],rails:[],tramps:[],portals:[],pads:[],crates:[],coinSpots:[]}}toWall(e,t){const n=this.sim.half+.2,[i,r]=[e-t/2,e+t/2],a=l=>l>0&&l<5,[o,c]=[a(i+n)?-n:i,a(n-r)?n:r];return[(o+c)/2,c-o]}block(e,t,n,i,r,a,o,c={}){const l=c.bottom??0;l||([[e,n],[t,i]]=[this.toWall(e,n),this.toWall(t,i)]),this.sim.solids.push({x:e,z:t,hx:n/2,hz:i/2,top:r,bottom:l});const h=c.cell??4,d=Math.max(1,Math.round(n/h)),u=Math.max(1,Math.round(i/h)),f=r-l,m=Math.max(1,Math.round(f/(h*.95)));for(let b=0;b<d;b++)for(let g=0;g<u;g++)for(let p=0;p<m;p++)m>1&&p<m-1&&b>0&&g>0&&b<d-1&&g<u-1||this.world.add(a,{x:e-n/2+(b+.5)*n/d,y:l+p*f/m,z:t-i/2+(g+.5)*i/u,scale:[n/d/o[0],f/m/o[1],i/u/o[2]],tint:c.tint},c)}panel(e,t,n,i,r,a,o={}){o.bottom||([[e,n],[t,i]]=[this.toWall(e,n),this.toWall(t,i)]);const c=o.bottom??0,l=(d,u)=>{const f=Math.max(1,Math.round(d/3.6));for(let m=0;m<f;m++)u(-d/2+(m+.5)*d/f,d/f)},h=(d,u,f,m)=>this.world.add(a,{x:d,y:c,z:u,yaw:f,scale:[m*1.01,r-c+.22,1.3],tint:o.tint},o);l(n,(d,u)=>{h(e+d,t+i/2-.2,0,u),h(e+d,t-i/2+.2,Math.PI,u)}),l(i,(d,u)=>{h(e+n/2-.2,t+d,Math.PI/2,u),h(e-n/2+.2,t+d,-Math.PI/2,u)})}ramp(e,t,n,i,r,a,o,c,l={}){const h=l.y0??0,d=r[0]==="z";this.sim.ramps.push({x:e,z:t,hx:(d?n:i)/2,hz:(d?i:n)/2,dir:r,y0:h,y1:a});const u={"z-":0,"z+":Math.PI,"x-":Math.PI/2,"x+":-Math.PI/2}[r];this.world.add(o,{x:e,y:h,z:t,yaw:u,scale:[n/c[0],(a-h)/c[1],i/c[2]],tint:l.tint},l)}rail(e,t,n,i,r,a,o=16777215){this.sim.rails.push({ax:e,ay:t,az:n,bx:i,by:r,bz:a});const c=Math.hypot(i-e,a-n),l=Math.max(1,Math.round(c/(Math.max(t,r)>2?11:5))),h=Math.atan2(i-e,a-n),d=Math.atan2(r-t,c);for(let u=0;u<l;u++){const f=(u+.5)/l,[m,b,g]=[e+(i-e)*f,t+(r-t)*f,n+(a-n)*f],p=Hn(this.sim,m,b-.2,g),v=Math.max(.5,b-p);this.world.add(he.skate("rail-high"),{x:m,y:b-v,z:g,yaw:h,tiltX:v>1.6?0:-d,scale:[2.2,v/.5,c/l],tint:o},{glow:.12})}for(let u=1;u<c/3.2;u++){const f=u*3.2/c;this.sim.coinSpots.push({x:e+(i-e)*f,y:t+(r-t)*f+1.1,z:n+(a-n)*f})}}tramp(e,t,n,i=23,r=1.9){this.sim.tramps.push({x:e,y:t,z:n,r,power:i}),this.world.add(he.party("bounce-pad"),{x:e,y:t-.1,z:n,scale:[r*.62,.62,r*.62]},{ground:1.7})}portals(e,t){const n=this.sim.portals.length;this.sim.portals.push({...e,to:n+1},{...t,to:n});for(const i of[e,t])this.world.add(he.tower("selection-a"),{...i,y:i.y+.05,scale:[2.6,4,2.6],tint:11832575},{glow:.9})}pads(e){this.sim.pads=e.map(([t,n])=>({x:t,y:Hn(this.sim,t,30,n),z:n}))}crates(...e){for(const[t,n]of e)this.sim.crates.push({x:t,z:n,y:Hn(this.sim,t,30,n)})}coins(e,t=4){const n=this.sim.half-t;for(let i=-n;i<=n;i+=e)for(let r=-n;r<=n;r+=e){const a=i+(this.rand()-.5)*e*.5,o=r+(this.rand()-.5)*e*.5,c=Hn(this.sim,a,30,o);this.sim.pads.some(l=>Math.hypot(l.x-a,l.z-o)<4)||this.sim.tramps.some(l=>Math.hypot(l.x-a,l.z-o)<3)||this.sim.coinSpots.push({x:a,y:c+.9,z:o})}}floor(e,t=this.sim.half*2,n=0){const i=this.low?1024:2048,r=document.createElement("canvas");r.width=r.height=i;const a=r.getContext("2d");a.scale(i/t,i/t),a.translate(t/2,t/2),e(a,t/2);const o=new fr(r);o.colorSpace=Lt,o.anisotropy=8;const c=new Pt(new Ti(t,t),new zn({map:o,roughness:.88,metalness:0}));c.rotation.x=-Math.PI/2,c.position.y=n,c.receiveShadow=!0,c.userData.isVfx=!0,this.extra.add(c)}fence(e,t,n,i={},r=this.sim.half+.8,a=0,o=0){const c=Math.round(r*2/t);for(let l=0;l<c;l++){const h=-r+(l+.5)*r*2/c;for(const[d,u,f]of[[h,-r,0],[h,r,Math.PI],[-r,h,Math.PI/2],[r,h,-Math.PI/2]])this.world.add(e,{x:d,y:a,z:u,yaw:f+o,scale:n},i)}}outside(e,t=-.4){const n=new Pt(new Ti(700,700),new zn({color:e,roughness:1}));n.rotation.x=-Math.PI/2,n.position.y=t,n.receiveShadow=!0,n.userData.isVfx=!0,this.extra.add(n)}ring(e,t,n){for(let i=0;i<e;i++){const r=i/e*yn;n(Math.cos(r)*t,Math.sin(r)*t,r,i)}}}function Ga(s,e,t,n,i,r=700){const a=Vn(i);s.fillStyle=t,s.fillRect(-e,-e,e*2,e*2);for(let o=0;o<90;o++){const[c,l,h]=[(a()*2-1)*e,(a()*2-1)*e,2+a()*7],d=s.createRadialGradient(c,l,0,c,l,h);d.addColorStop(0,`${n[o%n.length]}55`),d.addColorStop(1,`${n[o%n.length]}00`),s.fillStyle=d,s.fillRect(c-h,l-h,h*2,h*2)}for(let o=0;o<r;o++)s.fillStyle=a()>.5?"rgba(255,255,255,.12)":"rgba(0,0,0,.07)",s.fillRect((a()*2-1)*e,(a()*2-1)*e,.12+a()*.2,.12+a()*.2)}function js(s,e,t,n,i,r,a){s.beginPath(),s.arc(e,t,n,0,yn),a&&(s.fillStyle=a,s.fill()),s.lineWidth=r,s.strokeStyle=i,s.stroke()}function Va(s,e,t,n,i,r=5){s.beginPath();for(let a=0;a<r*2;a++){const o=a/(r*2)*yn-Math.PI/2,c=a%2?n*.46:n;s.lineTo(e+Math.cos(o)*c,t+Math.sin(o)*c)}s.closePath(),s.fillStyle=i,s.fill()}const Ha=34,Ii=[1,.5,1],Cd=[2.1,1,2.1],Wa=[2.1,2,2.1],Pd=[2.1,.8,2],Rr=[1,.5,1],qs=s=>he.blocks(`block-moving-${s}`),Id={rooftop:{id:"rooftop",name:"Rooftop Park",sky:{top:"#2a4bd0",mid:"#ff8f9c",horizon:"#ffe3a8",ridge:["#d98bb5","#a765a8","#6f4a94"],skyline:"city",clouds:{color:"#fff1e2",shade:"#ffb19f",amount:.9},sun:{u:.25,v:.2,r:80,color:"#fff4c9",glow:"#ffc36b"},seed:14},fog:{color:16763312,near:90,far:330},sun:{color:16768174,intensity:2.6,dir:[.55,.75,.4]},hemi:{sky:16769756,ground:9403328,intensity:.95},exposure:1.02,env:.45,air:{colors:[16777215,16769192],count:70,size:.12,velocity:[1.4,.2,.5],wander:1.6,glow:!1},async build(s){const e=s.world;s.floor((o,c)=>{Ga(o,c,"#8f8fb8",["#a9a7cf","#7c7ba8","#b9a9c9"],5),o.strokeStyle="rgba(40,36,84,.22)",o.lineWidth=.09;for(let l=-c;l<=c;l+=4)o.strokeRect(-c,l,c*2,4),o.strokeRect(l,-c,4,c*2);js(o,0,0,13,"#ff4f9a",.8,"rgba(255,79,154,.14)"),js(o,0,0,8.2,"#35d0ff",.6,"rgba(53,208,255,.2)"),Va(o,0,0,5.6,"#ffd23f");for(const[l,h]of[[0,"#ffd23f"],[Math.PI/2,"#35d0ff"],[Math.PI,"#ff4f9a"],[-Math.PI/2,"#6be675"]]){o.save(),o.rotate(l),o.fillStyle=`${h}88`;for(let d=0;d<4;d++)o.beginPath(),o.moveTo(17+d*3,-3),o.lineTo(19+d*3,0),o.lineTo(17+d*3,3),o.lineTo(18.4+d*3,3),o.lineTo(20.4+d*3,0),o.lineTo(18.4+d*3,-3),o.fill();o.restore()}o.lineWidth=.7,o.strokeStyle="#ffd23f",o.strokeRect(-c+1.4,-c+1.4,c*2-2.8,c*2-2.8)});for(const[o,c,l]of[[-1,-1,"blue"],[1,-1,"large"],[1,1,"blue"],[-1,1,"large"]])s.block(o*24,c*24,12,12,3.4,qs(l),Ii),s.block(o*27,c*27,6,6,6.6,qs(l==="blue"?"large":"blue"),Ii,{bottom:3.4}),s.ramp(o*24,c*14,6,8,c>0?"z+":"z-",3.4,he.skate("steps"),[1,.4,1]),s.ramp(o*14,c*24,6,8,o>0?"x+":"x-",3.4,he.skate("half-pipe"),[1,.8,1]),s.tramp(o*29.5,0,c*12.5);s.block(0,-24,36,3.2,3.4,he.skate("structure-platform"),[1,.8,.5],{bottom:2.6,cell:4.5}),s.block(0,24,36,3.2,3.4,he.skate("structure-platform"),[1,.8,.5],{bottom:2.6,cell:4.5}),s.block(0,0,7,7,1.6,qs("large"),Ii),s.block(0,0,3.4,3.4,3.2,qs("blue"),Ii,{bottom:1.6}),s.rail(-24,1.1,-9,-24,1.1,9),s.rail(24,1.1,9,24,1.1,-9),s.rail(-15,4.7,-24,15,4.7,-24,16769357),s.rail(15,4.7,24,-15,4.7,24,16769357),s.rail(-13,1.2,-13,-5.5,2.4,-5.5,8250367),s.rail(13,1.2,13,5.5,2.4,5.5,8250367),s.portals({x:-27,y:6.6,z:27},{x:27,y:6.6,z:-27}),s.pads([[-12,0],[12,0],[0,-13],[0,13]]),s.crates([0,0],[-24,-21],[24,21],[24,-21],[-24,21],[0,30],[0,-30]),s.coins(8),s.fence(he.arena("border-straight"),4,[4.05,3.6,3],{palette:void 0,glow:0});const t={glow:.16},n=["building-skyscraper-a","building-skyscraper-b","building-skyscraper-c","building-skyscraper-d","building-skyscraper-e"],i=[16763352,13616383,16769208,12903679];s.ring(s.low?20:34,62,(o,c,l,h)=>e.add(he.city(n[h%5]),{x:o*(1+h%3*.12),y:-52+h%4*5,z:c*(1+h%3*.12),yaw:l,scale:16+h%5*1.6,tint:i[h%4]},t)),s.ring(s.low?14:30,105,(o,c,l,h)=>e.add(he.city(n[h*3%5]),{x:o,y:-46,z:c,yaw:l*2,scale:19+h%4*3,tint:i[(h+1)%4]},t));for(const[o,c,l]of[[-31,0,Math.PI/2],[31,0,-Math.PI/2],[-31,5,Math.PI/2],[31,-5,-Math.PI/2]])e.add(he.arcade(c?"vending-machine":"arcade-machine"),{x:o,y:0,z:c,yaw:l,scale:4.2},{glow:.35,ground:.5});for(const[o,c]of[[-9,30],[9,30],[-9,-30],[9,-30],[-31,-8],[31,8]])e.add(he.city("detail-parasol-a"),{x:o,y:0,z:c,scale:8,yaw:o},{ground:.3});for(const[o,c]of[[-18,31],[18,31],[-18,-31],[18,-31],[-31.5,16],[31.5,-16]])e.add(he.nature("tree_oak"),{x:o,y:0,z:c,scale:4,yaw:c},{motion:"sway",ground:.5,palette:{leaf:6279002,wood:10117686}});const r=[un(-33,9,-33),un(33,9,-33),un(33,9,33),un(-33,9,33)],a=un(0,13,0);for(const o of r)e.add(he.race("lightPostModern"),{x:o.x,y:0,z:o.z,scale:[16,11.5,16],yaw:Math.atan2(-o.x,-o.z)},{});e.addFairyLights([...r.map((o,c)=>[o,r[(c+1)%4]]),...r.map(o=>[o,a])],[16765562,16747204,9103103],.75,22),await e.addMover(he.party("hot-air-balloon"),{x:58,y:16,z:-38,scale:1.2},{bob:2.5,bobSpeed:.3,spin:.08}),await e.addMover(he.party("hot-air-balloon"),{x:-52,y:22,z:46,scale:1.2},{bob:2.5,bobSpeed:.26,spin:-.08,phase:2})}},treetops:{id:"treetops",name:"Cloud Island",sky:{top:"#0f6fe0",mid:"#3fa6f5",horizon:"#9fd8fb",ridge:["#b9e2fa","#8fc9ef","#6fb3e4"],skyline:"candy",clouds:{color:"#ffffff",shade:"#bfe0f7",amount:1.5},sun:{u:.6,v:.55,r:50,color:"#fffbe0",glow:"#fff0b0"},seed:26},fog:{color:9424117,near:70,far:420},sun:{color:16773842,intensity:2.7,dir:[-.45,.8,.45]},hemi:{sky:14480127,ground:10149754,intensity:1},exposure:1.02,env:.45,air:{colors:[16777215,16773280,16762080],count:130,size:.16,velocity:[.8,-.3,.4],wander:2,glow:!1},async build(s){const e=s.world,t={motion:"sway",ground:.5,palette:{leaf:4177738,wood:10117686}};s.floor((o,c)=>{Ga(o,c,"#4fc06a",["#74d97a","#3aa85c","#8fe07a"],8,1500);const l=Vn(4);o.strokeStyle="rgba(255,255,255,.16)",o.lineWidth=.08;for(let h=0;h<700;h++){const[d,u]=[(l()*2-1)*c,(l()*2-1)*c];o.beginPath(),o.moveTo(d,u),o.lineTo(d+.15,u-.5),o.stroke()}o.lineCap="round";for(const[h,d]of[[4.6,"#c98a5a"],[3.7,"#e0a973"]])o.strokeStyle=d,o.lineWidth=h,o.beginPath(),o.moveTo(-c,6),o.quadraticCurveTo(-12,14,0,0),o.quadraticCurveTo(12,-14,c,-6),o.moveTo(-6,-c),o.quadraticCurveTo(-14,-12,0,0),o.quadraticCurveTo(14,12,6,c),o.stroke();js(o,0,0,6.5,"#c98a5a",.6,"#e0a973");for(let h=0;h<130;h++)Va(o,(l()*2-1)*c,(l()*2-1)*c,.28,["#ffffff","#ffe14d","#ff9ad0"][h%3],5)});const n=he.blocks("block-grass-large"),i=he.blocks("block-grass-large-tall"),r=he.blocks("block-grass-large-slope");s.block(-22,-20,16,12,2.6,n,Cd),s.block(-26,-24,8,8,6,i,Wa,{bottom:0}),s.ramp(-9.5,-20,6,9,"x-",2.6,r,Pd),s.block(22,20,16,12,2.6,n,Cd),s.block(26,24,8,8,6,i,Wa,{bottom:0}),s.ramp(9.5,20,6,9,"x+",2.6,r,Pd),s.block(24,-22,12,12,4.2,i,Wa),s.ramp(24,-10.5,6,11,"z-",4.2,he.blocks("block-grass-large-slope-steep"),[2.1,1.2,1.9]),s.block(-24,22,12,12,4.2,i,Wa),s.ramp(-24,10.5,6,11,"z+",4.2,he.blocks("block-grass-large-slope-steep"),[2.1,1.2,1.9]);for(const[o,c,l]of[[-7,-8,1.8],[7,8,1.8],[-10,9,3],[10,-9,3],[0,-26,2.4],[0,26,2.4]])s.sim.solids.push({x:o,z:c,hx:1.9,hz:1.9,top:l,bottom:0}),e.add(he.blocks("block-grass-hexagon"),{x:o,y:0,z:c,scale:[2,l,2]},{ground:1.3});for(const[o,c,l,h,d]of[[-14,-22,18,-22,3.4],[14,22,-18,22,3.4]]){const u=(o+l)/2,f=Math.abs(l-o);s.sim.solids.push({x:u,z:c,hx:f/2,hz:1.5,top:d,bottom:d-.5});for(let m=0;m<8;m++)e.add(he.nature("bridge_center_wood"),{x:u-f/2+(m+.5)*f/8,y:d-1,z:c,yaw:Math.PI/2,scale:[3.4,2.4,f/8]},{palette:{wood:11563839,rock:9407129}})}s.rail(-26,7.2,-19,-26,5.4,15,16769357),s.rail(26,7.2,19,26,5.4,-15,16769357),s.rail(-14,1.1,0,-5,1.1,0,16777215),s.rail(5,1.1,0,14,1.1,0,16777215);for(const[o,c]of[[-30,2],[30,-2],[14,30],[-14,-30]])s.tramp(o,0,c,24);s.portals({x:-26,y:6,z:-26},{x:26,y:6,z:26}),s.pads([[-15,4],[15,-4],[-3,-15],[3,15]]),s.crates([0,0],[-26,-21],[26,21],[24,-22],[-24,22],[30,30],[-30,-30],[0,26],[0,-26]),s.coins(8);for(const[o,[c,l]]of[[-31,12],[31,-12],[-12,31],[12,-31],[-31,-12],[31,12],[-20,31],[20,-31],[8,-30],[-8,30]].entries())s.sim.solids.push({x:c,z:l,hx:.5,hz:.5,top:6,bottom:0}),e.add(he.nature(o%2?"tree_oak":"tree_fat"),{x:c,y:0,z:l,scale:5.5+o%3,yaw:o},t);const a=Vn(3);for(let o=0;o<(s.low?60:150);o++){const[c,l]=[(a()*2-1)*32,(a()*2-1)*32],h=Hn(s.sim,c,30,l);e.add(he.nature(["plant_bushSmall","mushroom_redGroup","plant_bushDetailed"][o%3]),{x:c,y:h,z:l,yaw:a()*yn,scale:1.8+a()*1.6},{palette:{grass:6477416,red:16734826,white:16774368},ground:.4,castShadow:!1})}for(const[o,c]of[[-29,-16],[-22,-27],[29,16],[22,27],[28,-26],[-28,26]])e.add(he.nature("tree_detailed"),{x:o,y:Hn(s.sim,o,30,c),z:c,scale:4.6,yaw:o},t);s.fence(he.nature("plant_bushLarge"),3,[9,9,7],{palette:{grass:4634716},motion:"sway"},Ha+1),s.ring(26,38,(o,c,l,h)=>e.add(he.nature("cliff_large_rock"),{x:o,y:-17,z:c,yaw:-l-Math.PI/2,scale:[12,16.6,16],tint:h%2?16777215:15391696},{palette:{rock:12159592,grass:5226602}})),s.ring(s.low?24:50,66,(o,c,l,h)=>e.add(he.party("stylized-cloud"),{x:o*(1+h%4*.2),y:-21-h%3*3,z:c*(1+h%4*.2),scale:2.4+h%5*.45},{castShadow:!1}));for(const[o,c]of[.4,1.7,2.9,4.1,5.4].entries()){const[l,h,d]=[Math.cos(c)*(66+o*5),Math.sin(c)*(66+o*5),-4+o%3*6];e.add(he.blocks("block-grass-overhang-large"),{x:l,y:d,z:h,scale:[9,7,9],yaw:c},{}),e.add(he.nature("cliff_large_rock"),{x:l,y:d-15,z:h,scale:[15,15.4,15],yaw:c},{palette:{rock:12159592,grass:5226602}});for(let u=0;u<5;u++)e.add(he.nature("tree_fat"),{x:l+Math.cos(u*1.3)*5,y:d+7,z:h+Math.sin(u*1.3)*5,scale:6+u},t)}for(let o=0;o<3;o++)await e.addMover(he.party("hot-air-balloon"),{x:[58,-62,10][o],y:14+o*6,z:[30,-20,-66][o],scale:1.3},{bob:2.6,bobSpeed:.3,spin:.1,phase:o*2})}},castle:{id:"castle",name:"Castle Yard",sky:{top:"#2c5fd6",mid:"#93b9ff",horizon:"#fff0d8",ridge:["#c3cff2","#a3b5e4","#8799cf"],skyline:"castle",clouds:{color:"#ffffff",shade:"#cfd6f2",amount:1},sun:{u:.35,v:.45,r:48,color:"#fff9e0",glow:"#ffe0a0"},seed:41},fog:{color:14542591,near:90,far:320},sun:{color:16773327,intensity:2.7,dir:[.5,.78,-.4]},hemi:{sky:14674175,ground:13217414,intensity:.95},exposure:1,env:.42,air:{colors:[16765503,16734858,7320063,16777215],count:90,size:.17,velocity:[.7,-.9,.3],wander:1.8,glow:!1},async build(s){const e=s.world;s.floor((a,o)=>{Ga(a,o,"#e2b98a",["#f0cfa2","#cfa275","#f5d9b4"],21);const c=Vn(12);for(let l=-o;l<o;l+=2.6)for(let h=-o;h<o;h+=2.6){if(Math.hypot(l,h)>15&&Math.abs(l)>4&&Math.abs(h)>4&&c()>.12)continue;const d=196+Math.floor(c()*34);a.fillStyle=`rgb(${d},${d-8},${d-24})`,a.beginPath(),a.roundRect(l+.1,h+.1,2.4,2.4,.4),a.fill()}js(a,0,0,15.5,"#7a4fd6",.9),js(a,0,0,9,"#ffd23f",.7);for(let l=0;l<8;l++)Va(a,Math.cos(l/8*yn)*12.2,Math.sin(l/8*yn)*12.2,1.3,l%2?"#ffd23f":"#7a4fd6")});const t=he.arena("block"),n=he.skate("structure-platform");s.block(0,-29,44,7,4,t,Rr,{tint:13619430}),s.block(0,29,44,7,4,t,Rr,{tint:13619430});for(const[a,o]of[[-1,-1],[1,-1],[1,1],[-1,1]]){s.block(a*27,o*27,11,11,7.2,t,Rr,{tint:a*o>0?15128319:14083327}),s.ramp(a*14,o*21.2,6,8.6,o>0?"z+":"z-",4,he.arena("stairs"),[1,.5,1]);for(const[c,l]of[[-4.6,-4.6],[4.6,-4.6],[4.6,4.6],[-4.6,4.6]])e.add(he.arena("column"),{x:a*27+c,y:7.2,z:o*27+l,scale:[2,2.4,2]},{});e.add(he.castle("flag-pennant"),{x:a*30.5,y:9.4,z:o*30.5,scale:5,tint:a*o>0?8015830:16734810},{motion:"sway"}),s.tramp(a*18,0,o*12,24)}for(const a of[-29,29])s.panel(0,a,44,7,4,he.arena("wall"),{tint:15132927});for(const[a,o]of[[-1,-1],[1,-1],[1,1],[-1,1]])s.panel(a*27,o*27,11,11,7.2,he.arena("wall"),{tint:15919359});s.panel(0,0,6,6,5,he.arena("wall"),{bottom:2.2,tint:15128319}),s.block(0,0,13,13,2.2,t,Rr,{tint:16770756}),s.block(0,0,6,6,5,t,Rr,{bottom:2.2,tint:15128319}),s.ramp(0,10,5,7,"z-",2.2,he.arena("stairs"),[1,.5,1]),s.ramp(0,-10,5,7,"z+",2.2,he.arena("stairs"),[1,.5,1]),s.block(-25,0,6,16,3.2,n,[.5,.8,1],{bottom:2.5,cell:5}),s.block(25,0,6,16,3.2,n,[.5,.8,1],{bottom:2.5,cell:5}),s.ramp(-17,0,5,10,"x-",3.2,he.skate("steps"),[1,.4,1]),s.ramp(17,0,5,10,"x+",3.2,he.skate("steps"),[1,.4,1]),s.rail(-3,6.2,-3,-18,5.4,-26,16765503),s.rail(3,6.2,3,18,5.4,26,16765503),s.rail(-25,4.4,9,-25,8,21.5,16765503),s.rail(25,4.4,-9,25,8,-21.5,16765503),s.rail(-9,1.1,14,9,1.1,14),s.rail(9,1.1,-14,-9,1.1,-14),s.portals({x:-27,y:7.2,z:27},{x:27,y:7.2,z:-27}),s.pads([[-12,-7],[12,7],[12,-7],[-12,7]]),s.crates([0,0],[-25,0],[25,0],[-27,-27],[27,27],[0,29],[0,-29],[-31,12],[31,-12]),s.coins(8);const i=(a,o,c,l)=>s.sim.solids.push({x:a,z:o,hx:c,hz:c,top:l,bottom:0});for(const[a,[o,c]]of[[-8,19],[8,19],[-8,-19],[8,-19],[-31,-10],[31,10]].entries())i(o,c,.9,3.4),e.add(he.arena(a%2?"statue":"column"),{x:o,y:0,z:c,scale:3.2,yaw:Math.atan2(-o,-c)},{ground:.6});for(const[a,o]of[[-31,8],[31,-8],[-20,16],[20,-16],[-31,16],[31,-16]])i(a,o,.5,5),e.add(he.arena("tree"),{x:a,y:0,z:o,scale:3.6,yaw:a},{motion:"sway",ground:.4});for(const[a,o,c]of[[-3.4,6.8,0],[3.4,6.8,0],[-3.4,-6.8,Math.PI],[3.4,-6.8,Math.PI]])e.add(he.arena("banner"),{x:a,y:0,z:o,yaw:c,scale:3},{motion:"sway"});for(let a=0;a<9;a++)for(const o of[-25.4,25.4])Math.abs(-20+a*5-Math.sign(o)*0)!==15&&e.add(he.castle("flag-banner-long"),{x:-20+a*5,y:1.6,z:o*1,yaw:o>0?Math.PI/2:-Math.PI/2,scale:1.15,tint:[8015830,16765503,16734810][a%3]},{});s.fence(he.arena("wall"),5,[5.1,8,5],{},Ha+2),s.outside(8175706,-3),s.ring(12,52,(a,o,c,l)=>{e.add(he.arena("column"),{x:a,y:-2,z:o,scale:[13,22+l%3*6,13],tint:14212340},{}),e.add(he.castle("flag-pennant"),{x:a,y:20+l%3*6,z:o,yaw:c,scale:11,tint:[8015830,16734810,16765503][l%3]},{motion:"sway"})}),s.ring(s.low?26:60,66,(a,o,c,l)=>e.add(he.arena("tree"),{x:a*(1+l%4*.12),y:-3,z:o*(1+l%4*.12),yaw:c,scale:8+l%4*2},{motion:"sway"}));const r=[8015830,16765503,16734810,3526911];e.addBunting([[un(-22,9.5,-22),un(0,9,0)],[un(22,9.5,22),un(0,9,0)],[un(22,9.5,-22),un(0,9,0)],[un(-22,9.5,22),un(0,9,0)]],r,.9),await e.addMover(he.party("golden-crown"),{x:0,y:9.4,z:0,scale:.9},{spin:.8,bob:.4})}},funfair:{id:"funfair",name:"Night Fair",sky:{top:"#0b0b3a",mid:"#3b2a8f",horizon:"#ff7fb8",ridge:["#5a3a9f","#38277a","#1f1850"],skyline:"candy",stars:700,planets:[{u:.3,v:.5,r:56,color:"#fffbe6",shade:"#ffdf9f"}],seed:57},fog:{color:5914527,near:80,far:300},sun:{color:13483263,intensity:1.7,dir:[.4,.85,.35]},hemi:{sky:11574527,ground:16751307,intensity:1.15},exposure:1.1,env:.55,air:{colors:[16765562,16747204,9103103],count:130,size:.18,velocity:[.2,.7,.2],wander:2,glow:!0},async build(s){const e=s.world,t={glow:.4,ground:.5};s.floor((l,h)=>{Ga(l,h,"#4a3d94",["#6a56bf","#3a2f7a","#8a5ab8"],33);const d=["#ff4f9a","#fff2fa","#35d0ff","#fff2fa"];for(let f=0;f<16;f++){l.fillStyle=`${d[f%4]}d0`,l.beginPath(),l.moveTo(0,0);for(let m=0;m<=14;m++)l.lineTo(Math.cos(f/16*yn+m*.09)*m,Math.sin(f/16*yn+m*.09)*m);for(let m=14;m>=0;m--)l.lineTo(Math.cos((f+1)/16*yn+m*.09)*m,Math.sin((f+1)/16*yn+m*.09)*m);l.fill()}js(l,0,0,14,"#ffd23f",.8);const u=Vn(6);for(let f=0;f<70;f++){const m=u()*yn,b=17+u()*18;Va(l,Math.cos(m)*b,Math.sin(m)*b,.5+u()*.6,["#ffd23f","#ff8ac4","#8ae6ff"][f%3])}});const n=qs("blue"),i=qs("large");s.block(0,0,12,12,1.7,i,Ii,{tint:16762082,glow:.1}),s.block(0,0,7.5,7.5,3.6,n,Ii,{bottom:1.7,glow:.15}),s.block(0,0,3.6,3.6,5.6,i,Ii,{bottom:3.6,tint:16762082,glow:.1});for(const[l,h,d]of[[0,9.5,"z-"],[0,-9.5,"z+"],[9.5,0,"x-"],[-9.5,0,"x+"]])s.ramp(l,h,4.4,7,d,1.7,he.skate("steps"),[1,.4,1],{tint:16756957,glow:.1});for(const[l,h,d]of[[-25,-18,0],[25,18,0],[-18,25,1],[18,-25,1]])s.block(l,h,d?16:10,d?10:16,3,d?i:n,Ii,{glow:.12}),s.ramp(d?l:l-Math.sign(l)*9,d?h-Math.sign(h)*9:h,5.5,8,d?h>0?"z+":"z-":l>0?"x+":"x-",3,he.skate("steps"),[1,.4,1],{tint:13220095,glow:.1});s.rail(-19,4.2,-18,-4,6.8,-2.2,16747204),s.rail(19,4.2,18,4,6.8,2.2,16747204),s.rail(-18,4.2,19,-30,1.2,-2,9103103),s.rail(18,4.2,-19,30,1.2,2,9103103),s.rail(-8,1.1,17,8,1.1,17,16769357),s.rail(8,1.1,-17,-8,1.1,-17,16769357);for(const[l,h]of[[-13,-13],[13,13],[30,-12],[-30,12]])s.tramp(l,0,h,25,2.1);s.portals({x:-30,y:0,z:-30},{x:30,y:0,z:30}),s.pads([[-14,3],[14,-3],[3,14],[-3,-14]]),s.crates([0,0],[-25,-18],[25,18],[-18,25],[18,-25],[30,-30],[-30,30],[-30,0],[30,0]),s.coins(8);const r=(l,h,d,u)=>s.sim.solids.push({x:l,z:h,hx:d,hz:d,top:u,bottom:0}),a=["arcade-machine","claw-machine","dance-machine","vending-machine"];for(const[l,[h,d]]of[[-32,-8],[-32,-4],[32,8],[32,4],[-8,32],[-4,32],[8,-32],[4,-32],[-24,8],[24,-8]].entries())r(h,d,1.1,3),e.add(he.arcade(a[l%4]),{x:h,y:0,z:d,scale:4,yaw:Math.atan2(-h,-d)},t);for(const[l,h,d]of[[-28,-24,3],[28,24,3],[-24,28,3],[24,-28,3]])e.add(he.city("detail-parasol-b"),{x:l,y:d,z:h,scale:8},{glow:.15});for(const[l,[h,d]]of[[-20,-7],[20,7],[-7,21],[7,-21]].entries())r(h,d,.9,1.4),e.add(he.food(l%2?"donut":"donut-sprinkles"),{x:h,y:0,z:d,scale:11},{ground:.14});for(const[l,h]of[.5,2.07,3.64,5.2].entries()){const[d,u]=[Math.cos(h)*52,Math.sin(h)*52];e.add(he.arcade("prize-wheel"),{x:d,y:8,z:u,scale:30,yaw:Math.atan2(-d,-u)},{glow:.55}),await e.addMover(he.party("giant-donut"),{x:d*1.35,y:22+l*3,z:u*1.35,scale:5,yaw:h},{spin:.5,bob:1.5,phase:l})}s.fence(he.party("inflatable-wall"),11.5,[1,1,.97],{glow:.12},Ha+1.4,.2,Math.PI/2),s.outside(6967232),s.ring(s.low?14:24,46,(l,h,d,u)=>e.add(he.food(["soda-bottle","soda-can"][u%2]),{x:l,y:-1,z:h,yaw:d,scale:20+u%3*6,tint:[16747204,9103103,16769162,13215999][u%4]},{glow:.2})),s.ring(s.low?20:40,74,(l,h,d,u)=>e.add(he.nature("tree_fat"),{x:l*(1+u%3*.13),y:-2,z:h*(1+u%3*.13),yaw:d,scale:16+u%4*4},{palette:{leaf:[16740277,9071615,3522792][u%3],wood:16773366},motion:"sway"}));const o=un(0,17,0),c=[];s.ring(8,33,(l,h)=>c.push(un(l,9,h)));for(const l of c)e.add(he.castle("flag-pennant"),{x:l.x,y:0,z:l.z,scale:[5,11,5],tint:16765503},{glow:.2});e.addFairyLights([...c.map(l=>[l,o]),...c.map((l,h)=>[l,c[(h+1)%8]])],[16765562,16740277,8250367,10354608],.85,24),await e.addMover(he.party("giant-star-ball"),{x:0,y:9.5,z:0,scale:.9},{spin:1.4,bob:.4},{glow:.6})}}};async function Rx(s,e,t){const n=Id[s],i=new nx(e,t),r=new Ax(s,Ha,i,t);await n.build(r),await i.build(60);const a=new vn;a.name=`map_${s}`,a.add(i.group,r.extra);const o=[],c=[],l=new Ot,h=40,d=[];for(let u=0;u<h;u++){const[f,m]=[u/h*yn,(u+1)/h*yn],b=(g,p)=>[Math.cos(p)*g,0,Math.sin(p)*g];d.push(...b(2.5,f),...b(1.9,f),...b(2.5,m),...b(2.5,m),...b(1.9,f),...b(1.9,m))}return l.setAttribute("position",new tt(new Float32Array(d),3)),l.computeVertexNormals(),r.sim.pads.forEach((u,f)=>{const m=new Pt(l,new zn({color:za[f],emissive:za[f],emissiveIntensity:.5,side:2,transparent:!0,opacity:.5}));m.position.set(u.x,u.y+.08,u.z),m.userData.isVfx=!0;const b=new Pt(new Ti(5.4,2.7),new zn({transparent:!0,side:2,roughness:1}));b.position.set(u.x,u.y+4.7,u.z),b.visible=!1,b.userData.isVfx=!0,a.add(m,b),o.push(b),c.push(m)}),{look:n,sim:r.sim,group:a,world:i,signs:o,padDiscs:c,dispose(){i.dispose(),r.extra.traverse(u=>{const f=u;f.isMesh&&(f.geometry.dispose(),f.material.map?.dispose(),f.material.dispose())}),a.removeFromParent()}}}function Cx(s,e,t,n,i,r,a){let o=1;for(const c of s){let l=0,h=o;for(const[d,u,f,m]of[[e,i,c.x-c.hx,c.x+c.hx],[t,r,c.bottom,c.top],[n,a,c.z-c.hz,c.z+c.hz]]){const b=u-d;if(Math.abs(b)<1e-6){(d<=f||d>=m)&&(h=-1);continue}const g=(f-d)/b,p=(m-d)/b;l=Math.max(l,Math.min(g,p)),h=Math.min(h,Math.max(g,p))}h>l&&(o=l)}return o}const Px=[0,.16,.32,.48,.62];function Ix(s,e,t,n,i,r,a){const o=t+1.4,c=Math.hypot(r,a-1.4),l=Math.atan2(a-1.4,r);let h={free:-1,back:r,lift:a};for(const u of Px){const f=Math.min(1.45,l+u),m=Math.cos(f)*c,b=Math.sin(f)*c,g=Cx(s,e,o,n,e+Math.sin(i)*m,o+b,n+Math.cos(i)*m);if(g>=1)return{back:m,lift:b+1.4};g>h.free+.05&&(h={free:g,back:m,lift:b})}const d=Math.max(.3,h.free*.92);return{back:h.back*d,lift:h.lift*d+1.4}}function Ld(s,e,t){const n=Math.max(1,Math.round(s/(e+t))),i=s/n;return{play:Math.max(20,i-t),len:i,count:n}}function Lx(s,e,t,n,i=Date.now()){const r=Ld(s,t,n),a=Math.max(0,s-(e-i)/1e3),o=Math.min(r.count-1,Math.floor(a/r.len));return{slot:o,left:r.play-(a-o*r.len),last:o===r.count-1}}const Qi=new URLSearchParams(window.location.search),Dd=Qi.get("skipTutorial")==="1",Fd=Qi.get("botDrive")==="1",kd=Qi.get("tier")==="mid"?"medium":Qi.get("tier"),Xs=kd??nb(),Ji=Xs==="low";fd.fine=Xs==="ultra";const Nd=ki.clamp(Number(Qi.get("bots")??(Ji?7:9)),1,13);let Cr=Nd,Pc=0;const Pr=["crown","potato","freeze","slime","coins"],Ic=["rooftop","treetops","castle","funfair"],Ir=75,Ud=8,Od={crown:2.2,potato:1.8,freeze:3.1,slime:2.3,coins:1.7},Lc={easy:110,normal:100,hard:92,extreme:84},Bd=["Mochi","Pixel","Turbo","Waffle","Comet","Berry","Disco","Mango","Fizzy","Astro","Kiwi","Zesty","Gummy"],Dc=[["Which planet has the biggest rings?","Saturn","Mars","Venus","Mercury"],["What is 9 × 6?","54","48","56","63"],["Which animal runs the fastest?","Cheetah","Lion","Horse","Wolf"],["What is water made of?","H2O","CO2","O2","NaCl"],["How many continents are there?","7","5","6","8"],["What is 72 ÷ 8?","9","7","8","12"],["What keeps planets in orbit?","Gravity","Friction","Magnets","Wind"]],ei=document.getElementById("stage"),es=new ab(ei,"Tag","#ff4f9a");es.setLoadProgress(10,"Tying shoelaces");const at=new rx,zd=new Q0(ei),Et=$_({container:ei,skyColor:9423103,fogColor:14283263,fogNear:90,fogFar:320,fov:52,shadows:!Ji,shadowExtent:34}),{scene:Gd,camera:en,sunLight:ts,particles:Gt,assets:LS}=Et;en.near=.4,en.far=700,en.updateProjectionMatrix(),ts.shadow.bias=-6e-4,ts.shadow.normalBias=.05,Et.setGrade(1.14,.14),Ji?Et.setQualityTier("low",.85):Xs==="medium"?Et.setQualityTier("medium",Math.min(1,window.devicePixelRatio||1)):Xs==="high"?Et.setQualityTier("high",Math.min(1.5,window.devicePixelRatio||1)):Xs==="ultra"&&Et.setQualityTier("ultra",window.devicePixelRatio||1);const Vd=new Ih((s,e)=>{kd||(Et.setQualityTier(s,e),Hs.fine=Hd[s])},Ji?"low":Xs==="ultra"?"ultra":"high"),Hd={low:0,medium:.1,high:14,ultra:60};Hs.fine=Hd[Vd.tier];const ja=document.createElement("div");ja.style.cssText="position:absolute;inset:0;pointer-events:none;z-index:12;overflow:hidden",ei.append(ja);let Lr,St=null,qa=null,ze=null,ti=null;const Xa=[],Ka=[];let $a=null;const Xt=new Map,ns=new vn;Gd.add(ns);let Kt="player",Fc="You",Ya=Pi[Math.floor(Math.random()*Pi.length)].id,Ks="normal",mn=0,$t="loading",Rn=Ir,is=0,Za="",kc=!1,Qa=!1,Nc=0,Dr=0,$s={value:0,seconds:0},Wd=0,jd=0,Uc=null,gi=0;const Yt={jump:!1,jumpHeld:!1,dash:!1,use:!1},gn=()=>ze?.get(Kt);let Ja=90,ni=null,qd=Math.floor(Math.random()*1e3);const Xd={mode:Pr.find(s=>s===Qi.get("mode"))??null,map:Ic.find(s=>s===Qi.get("map"))??null};function Oc(s){const e=ni?.seed??qd;return{mode:ni?.variant??Xd.mode??Pr[(e+s)%Pr.length],map:Xd.map??Ic[(e+s*3)%Ic.length]}}function Li(){return Zt.isStandalone||!ni||ni.endsAt===0?null:Lx(Ja,ni.endsAt,Ir,Ud)}const Dx=()=>Li()?Ld(Ja,Ir,Ud).play:Ir;let Kd=-1;function $d(){const s=Li();if(!(!s||!kc)){if(s.left<=0){$t="over";return}if(s.slot===mn&&Dr===0&&$t!=="loading"&&$t!=="over"&&Oc(mn).mode===ze?.mode&&Oc(mn).map===St?.look.id){Rn=s.left,is=3.4,Za="",$t="count",Yd();return}eo(s.slot)}}const ot=new Ex(ei,{style:Ya,onStyle:s=>{Ya=s;const e=Xt.get(Kt);e&&(e.style=s,e.rig.setStyle(s))},onPause:s=>Bc.set("menu",s),onAudio:(s,e)=>{at.setMuted(s),at.setVolume(e)},onAct:(s,e)=>{at.start(),s==="jump"?(e&&(Yt.jump=!0),Yt.jumpHeld=e):e&&(s==="dash"?Yt.dash=!0:Yt.use=!0)},onAnswer:s=>no(s),onTick:()=>{at.start(),at.playUiTick()}}),Bc=new qb(s=>{Qa=s,ge&&(s?ge.frozenLeft=ge.endsAt-performance.now():ge.frozenLeft!==null&&(ge.endsAt=performance.now()+ge.frozenLeft,ge.frozenLeft=null))});Kb(ei,zd);const Zt=jb({gameId:"tag",gameVersion:"2.5.0",handlers:{onInit:s=>{s.difficulty in Lc&&(Ks=s.difficulty),s.playerId&&(Kt=s.playerId),s.playerName&&(Fc=s.playerName),at.setMuted(!!s.muted),typeof s.volume=="number"&&at.setVolume(s.volume),Ja=s.roundLengthSec;const e=ob(s),t=e.on?Nd:0;(t!==Cr||e.nudge!==Pc)&&([Cr,Pc]=[t,e.nudge],ze&&eo(mn)),(s.variant||s.seed!==void 0)&&(ni??(ni={endsAt:0,seed:s.seed??0,variant:Pr.find(n=>n===s.variant)??null}))},onRoundStart:s=>{s.difficulty in Lc&&(Ks=s.difficulty),s.roundLengthSec&&(Ja=s.roundLengthSec);const e=s.round===Kd&&ni!==null;Kd=s.round,ni={endsAt:s.roundEndsAt,seed:s.seed??0,variant:Pr.find(t=>t===s.variant)??null},!e&&($s={value:0,seconds:0},$d())},onPause:()=>Bc.set("teacher",!0),onResume:()=>Bc.set("teacher",!1),onInlineQuestion:s=>{ge||$t!=="play"?Zt.returnInlineQuestion(s):tu(s.token,s.prompt,s.choices,s.timeLimitSec||15,null)},onQuestionResult:s=>{const e=ge?.choices.indexOf(s.correctAnswer??"")??-1;Fr(s.correct?"correct":"wrong",e,s.token===Fb),ge=null},onPenaltyStart:()=>{performance.now()-(Uc?.atMs??0)>600&&Fr("wrong",-1)},onPenaltyEnd:()=>{const s=gn();s&&(s.slow=0)},onAudioSettings:(s,e)=>{at.setMuted(s),at.setVolume(e)}}});function Yd(){Zt.isStandalone||!ze||Zt.client.presence.join(`tag:${mn}:${ze.mode}`,8)}const Zd=["crown","bomb","frozen","frost","slime"],Fx=s=>Zd.reduce((e,t,n)=>e|(s[t]?1<<n:0),0)|(s.dash>0?32:0)|(s.rail?64:0)|(s.grounded?128:0)|(s.active?Vs.indexOf(s.active)+1:0)<<8;Zt.onPeers(s=>{if(!ze||!St)return;const e=new Set;for(const[t,n]of s.entries()){if(!n||n.id===Kt)continue;e.add(n.id);const i=n.state??{},r=(c,l)=>typeof i[c]=="number"?i[c]:l;let a=Xt.get(n.id);if(!a){const c=typeof i.st=="string"?i.st:Pi[t%Pi.length].id;a=zc(Ac(n.id,n.name||"Classmate",{x:r("x",0),y:r("y",0),z:r("z",12)},{remote:!0}),c),Qd()}a.remoteAt={x:r("x",a.r.x),y:r("y",a.r.y),z:r("z",a.r.z),yaw:r("w",a.r.yaw)},a.r.coins=r("c",a.r.coins);const o=r("f",0);a.r.dash=o&32?.3:0,a.r.grounded=!!(o&128),a.r.active=Vs[(o>>8)-1]??null,a.r.activeLeft=1,!(performance.now()<a.holdUntil)&&(Zd.forEach((c,l)=>a.r[c]=!!(o&1<<l)),a.r.fuse=r("u",0))}for(const[t,n]of Xt)n.r.remote&&!e.has(t)&&Gc(t);Qd()}),Zt.onEvent((s,e,t)=>{const n=gn();if(!ze||!n||!t||e!=="tagHit"||t.targetId!==Kt)return;const i=String(t.kind),r=Xt.get(s);ze.takeHit(i,r?.r,n,Number(t.fuse??6))&&(jd++,r&&(r.holdUntil=performance.now()+700),su(i,r?.r.name??String(t.fromName??"Someone")))});function kx(s){const e=Xt.get(s.to);!e||Zt.isStandalone||(Wd++,e.holdUntil=performance.now()+900,Zt.client.presence.event("tagHit",{kind:s.kind,targetId:s.to,fromName:Fc,fuse:Number(s.fuse.toFixed(1))}))}function zc(s,e){const t=new Hs(Lr,e);ns.add(t.root);const n=ot.layer.plate(s.name,s.remote);ja.append(n);const i={r:s,rig:t,plate:n,style:e,holdUntil:0};return Xt.set(s.id,i),ze.runners.push(s),i}function Gc(s){const e=Xt.get(s);if(!e)return;e.rig.root.removeFromParent(),e.plate.remove(),Xt.delete(s);const t=ze.runners.indexOf(e.r);t>=0&&ze.runners.splice(t,1)}function Qd(){const s=[...Xt.values()].filter(t=>t.r.remote).length,e=[...Xt.values()].filter(t=>t.r.bot);for(let t=e.length;t>Math.max(0,Cr-s);t--)Gc(e[t-1].r.id)}async function eo(s){const e=++Nc;mn=s,$t="loading";const t=Oc(mn);if(St?.look.id!==t.map){const o=await Rx(t.map,Et,Ji);if(e!==Nc)return o.dispose();St?.dispose(),qa?.dispose(),St=o,ns.add(St.group);const c=St.look;J_(Et,c.sky,c.env),Gd.fog=new ea(c.fog.color,c.fog.near,c.fog.far),ts.color.setHex(c.sun.color),ts.intensity=c.sun.intensity,Et.hemiLight.color.setHex(c.hemi.sky),Et.hemiLight.groundColor.setHex(c.hemi.ground),Et.hemiLight.intensity=c.hemi.intensity,Et.renderer.toneMappingExposure=c.exposure,qa=new sx(c.air,Ji),ns.add(qa.points)}for(const o of[...Xt.keys()])Gc(o);iu(),ze=new Cc(St.sim,t.mode,Ks,(ni?.seed??qd)*31+mn);const n=Cr+1,i=o=>{const c=o/n*Math.PI*2+.6,[l,h]=[Math.cos(c)*19,Math.sin(c)*19];return{x:l,y:Hn(St.sim,l,30,h),z:h}};let r=7;for(const o of Kt)r=r*31+o.charCodeAt(0)>>>0;zc(Ac(Kt,Fc,i(r%n)),Ya);for(let o=0,c=0;o<Cr;o++)o===r%n&&(c=1),zc(Ac(`bot${o}`,Bd[(o+mn)%Bd.length],i(o+c),{bot:!0,skill:ki.clamp(.45+(o*37+mn*13)%50/100+Pc,.15,1)}),Pi[(o*3+mn)%Pi.length].id);if(Nx(),Yd(),gi=0,Ys=9,Dr=0,ot.setMode(t.mode),ot.setStatus(null),await Et.warmUp(),e!==Nc)return;Rn=Li()?.left??Ir,jc();const a=Dd||Rn<Dx()-6;is=a?0:3.4,Za="",$t=a?"play":"count",ot.layer.stamp(Ba[t.mode].name,`${Ba[t.mode].how} · ${Id[t.map].name}`,Ba[t.mode].color,a?1200:1700)}function Nx(){ti?.removeFromParent(),ti?.dispose(),to&&(ti=new dr(to.geo,to.mat,260),ti.frustumCulled=!1,ti.userData.gltfModel="coin",ns.add(ti));for(const s of[...Xa,...Ka])s.removeFromParent();Xa.length=Ka.length=0;for(const s of ze.crates){if(!$a)break;const e=new Pt($a.geo,$a.mat);e.position.set(s.x,s.y+1.4,s.z),e.scale.setScalar(1.05),e.userData.gltfModel="star",ns.add(e),Xa.push(e)}for(let s=0;s<5&&Lr.crown;s++){const e=new Pt(Lr.crown.geo,Lr.crown.mat);e.scale.setScalar(.62),e.visible=!1,e.userData.gltfModel="crown",ns.add(e),Ka.push(e)}}let to=null;const Jd=()=>[...ze.runners].sort((s,e)=>e.coins-s.coins);function Ux(){$t="over";const s=gn();$s={value:$s.value+s.coins/Od[ze.mode],seconds:$s.seconds+Dr},ge&&!ge.done&&Zt.returnInlineQuestion({channel:"playedu-game-sdk",protocolVersion:2,type:"inlineQuestion",token:ge.token,prompt:ge.prompt,choices:ge.choices,timeLimitSec:ge.total}),iu(),ot.setArrows([]);const e=Jd(),t=e.indexOf(s)+1;ot.layer.stamp(t===1?"You win!":`${vd(t)} place`,"",t<=3?"#ffe14d":"#fff",0,ot.layer.podium(e.slice(0,3).map(i=>({name:i.name,score:`${i.coins} coins`,me:i===s})))),at.playChaosEvent();for(let i=0;i<4;i++)Gt.emit("confetti",s.x+(i-1.5)*2,s.y+3,s.z,[16732058,16765503,3526911,7071349],14,9,.9);if(t<=3&&Xt.get(Kt)?.rig.root.position.setY(s.y),Li()?.last)return;const n=mn+1;window.setTimeout(()=>{$t==="over"&&eo(n)},5200)}let ge=null,Ys=9,eu=Math.floor(Math.random()*Dc.length);function tu(s,e,t,n,i){if(!ze||!St)return;const r=ki.clamp(n,9,18),a=performance.now(),o=!!gn()?.frozen;ge={token:s,prompt:e,choices:t,startedAt:a,endsAt:a+r*1e3,frozenLeft:null,total:r,onIce:o,done:!1,demoRight:i},ze.padsOpen=!o,es.hideTutorial(),at.playQuestionChime(),ot.showQuestion(e,t.map(c=>({label:c})),o),o||Zs(t,-1)}function nu(){if(ge||$t!=="play")return;if(!Zt.isStandalone){Zt.requestInlineQuestion({maxChoices:4,context:`tag:${ze.mode}`});return}const[s,...e]=Dc[eu++%Dc.length],t=e.map(n=>({a:n,k:Math.random()})).sort((n,i)=>n.k-i.k).map(n=>n.a);tu(`demo${eu}`,s,t,15,t.indexOf(e[0]))}function no(s){if(!ge||ge.done||s>=ge.choices.length)return;const e=ge;e.done=!0,ze&&(ze.padsOpen=!1),ot.hideQuestion();const t=Math.round(performance.now()-e.startedAt);if(!Zt.isStandalone){Zt.submitInlineAnswer(e.token,s,t),window.setTimeout(()=>{ge===e&&(ge=null)},4e3);return}Fr(s===e.demoRight?"correct":"wrong",e.demoRight??-1),ge=null}function Fr(s,e,t=!1){const n=gn();!n||!ze||!St||(Uc={outcome:s,atMs:performance.now()},ze.padsOpen=!1,ge&&e>=0&&!ge.onIce?(Zs(ge.choices,e),window.setTimeout(()=>!ge&&Zs(null,-1),1900)):Zs(null,-1),Ys=12,s==="correct"?(n.coins+=25,n.boost=3,n.slow=0,n.charges=2,n.grace=Math.max(n.grace,1.5),n.frozen&&(n.frozen=!1),n.item||ze.give(n,Vs[Math.floor(Math.random()*Vs.length)]),at.playGadget(),Gt.emit("confetti",n.x,n.y+1.8,n.z,[10741301,3526911,16765503,16732058],26,9,.75),Gt.emit("impact",n.x,n.y+.5,n.z,[6160271],8,9,.9),ot.layer.toast(t?"Bonus! +25":"Correct! +25","#21c17a")):(n.slow={easy:2.2,normal:2.8,hard:3.4,extreme:4}[Ks],n.boost=0,n.stun=Math.max(n.stun,.35),at.playHonkClown(),Et.shake(.5),Gt.emit("dust",n.x,n.y+.6,n.z,[12041440,16777215],14,6,.6),ot.layer.toast(s==="timeout"?"Out of time!":"Oops! Wobbly legs","#ff5f6d")))}function iu(){ot.hideQuestion(),ze&&(ze.padsOpen=!1),St&&Zs(null,-1),ge=null}function Zs(s,e){St&&St.signs.forEach((t,n)=>{const i=t.material,r=s?.[n];t.visible=r!==void 0;const a=St.padDiscs[n].material;if(a.opacity=r===void 0?.4:1,a.emissiveIntensity=r===void 0?.35:1.6,r===void 0)return;const o=document.createElement("canvas");o.width=640,o.height=320;const c=o.getContext("2d"),l=e<0?za[n]:e===n?"#21c17a":"#8a8fb5";c.fillStyle="#1b1f4a",c.beginPath(),c.roundRect(0,0,640,320,74),c.fill(),c.fillStyle=l,c.beginPath(),c.roundRect(16,16,608,288,60),c.fill(),c.fillStyle="#fff",c.beginPath(),c.roundRect(270,26,100,84,26),c.fill(),c.fillStyle="#1b1f4a",c.font="700 72px Fredoka, 'Trebuchet MS', sans-serif",c.textAlign="center",c.textBaseline="middle",c.fillText("ABCD"[n],320,72),c.fillStyle=n===3&&e<0?"#1b1f4a":"#fff",Wb(c,r,{x:40,y:118,w:560,h:172},{family:"Fredoka, 'Trebuchet MS', sans-serif",weight:700,max:88,min:30}),i.map?.dispose(),i.map=new fr(o),i.map.colorSpace=Lt,i.emissiveMap=i.map,i.emissive.setHex(16777215),i.emissiveIntensity=.75,i.needsUpdate=!0})}function su(s,e){const t={crown:[`${e} took your crown!`,"#ff5f6d"],bomb:[`${e} gave you the bomb!`,"#ff5f6d"],freeze:[`${e} froze you!`,"#2f9bff"],rescue:[`${e} freed you!`,"#21c17a"],slime:[`${e} slimed you!`,"#4fb52f"],knock:[`${e} bumped you!`,"#ff9a2e"]};ot.layer.toast(...t[s]),Et.shake(.55),s==="freeze"?(at.playFreeze(),Ys=Math.min(Ys,.4)):s==="rescue"?at.playShatter():s==="bomb"?at.playBombPass():at.playTailYoink()}function Ox(s){const e="who"in s?s.who===Kt:!1,t="who"in s?ze.get(s.who):void 0;switch(s.t){case"hit":{const[n,i]=[ze.get(s.by),ze.get(s.to)];if(!n||!i)return;if(Gt.emit("impact",i.x,i.y+1.1,i.z,[16777215,Rd(ze.mode,n)??16765503],9,8,.8),Gt.emit("confetti",i.x,i.y+1.4,i.z,[16732058,16765503,3526911],7,7,.45),s.toRemote&&s.by===Kt&&kx(s),s.by===Kt){Et.shake(.35);const r={crown:"Got the crown!",bomb:"Bomb gone!",freeze:`Froze ${i.name}!`,rescue:`Freed ${i.name}!`,slime:`Slimed ${i.name}!`,knock:`Bumped ${i.name}!`};ot.layer.toast(r[s.kind],"#21c17a",1100),s.kind==="freeze"?at.playFreeze():s.kind==="rescue"?at.playShatter():at.playTailYoink()}else s.to===Kt&&su(s.kind,n.name);return}case"boom":Gt.emit("impact",s.x,s.y+1,s.z,[16765503,16736058],16,14,1.8),Gt.emit("boost",s.x,s.y+1,s.z,[16742959,16765503],18,12,1.4),at.playFizzPop(),e&&(Et.shake(1),ot.layer.toast("Kaboom!","#ff5f3a"));return;case"coin":e&&(at.playCoin(),Gt.emit("spark",s.x,s.y,s.z,[16761631,16773280],3,4,.35));return;case"crate":e&&(at.playGadget(),ot.layer.toast(Ar[s.item].name,"#8a4bff",1e3)),t&&Gt.emit("confetti",t.x,t.y+1.5,t.z,[16765503,16777215],8,6,.5);return;case"use":t&&(s.item==="shock"?Gt.emit("impact",t.x,t.y+.4,t.z,[16765503,16732058],18,16,1.6):Gt.emit("spark",t.x,t.y+1,t.z,[16777215,11832575],10,7,.6)),e&&(at.playWarp(),s.item==="shock"&&Et.shake(.9));return;case"land":t&&Math.random()<.6&&Gt.emit("dust",t.x,t.y+.1,t.z,[16777215],3,2.5,.3);return;case"newRound":ot.layer.toast(s.last===Kt?"Last one clean! +40":"Fresh start!","#4fb52f");return;case"pad":no(s.lane);return;case"tramp":t&&Gt.emit("spark",t.x,t.y+.3,t.z,[16732058,16765503],7,7,.5),e&&at.playTrampoline();return;case"portal":t&&Gt.emit("spark",t.x,t.y+1,t.z,[11832575,16777215],12,7,.6),e&&(at.playWarp(),jc());return;default:if(!e)return;(s.t==="jump"||s.t==="double")&&at.playJump(),s.t==="dash"&&at.playDash(),s.t==="grind"&&(at.playGrind(),ot.layer.toast("Grind!","#ff9a2e",700))}}window.addEventListener("keydown",s=>{at.start(),!s.repeat&&(s.code==="Space"?(Yt.jump=Yt.jumpHeld=!0,s.preventDefault()):s.code==="ShiftLeft"||s.code==="ShiftRight"||s.code==="KeyF"?Yt.dash=!0:s.code==="KeyE"||s.code==="KeyQ"?Yt.use=!0:/^Digit[1-4]$/.test(s.code)&&ge?.onIce&&no(Number(s.code.slice(5))-1))}),window.addEventListener("keyup",s=>{s.code==="Space"&&(Yt.jumpHeld=!1)}),ei.addEventListener("pointerdown",()=>at.start(),{capture:!0}),window.addEventListener("pointerup",()=>at.start(),{capture:!0}),$b(ei,s=>gi-=s*.006,()=>{Yt.jump=Yt.jumpHeld=!0,window.setTimeout(()=>Yt.jumpHeld=!1,160)});function Bx(){const s=zd.state,e=s.axisX!==0||s.axisY!==0,t=e?s.axisX:(s.right?1:0)-(s.left?1:0),n=e?s.axisY:(s.down?1:0)-(s.up?1:0),i={x:t*Math.cos(gi)+n*Math.sin(gi),z:-t*Math.sin(gi)+n*Math.cos(gi),jump:Yt.jump,jumpHeld:Yt.jumpHeld,dash:Yt.dash,use:Yt.use};return Yt.jump=Yt.dash=Yt.use=!1,i}const Vc=new C,Hc=new C;let Wc=null;function ru(){if(Wc)return Wc;const s=gn(),t=(ge&&!ge.done&&!ge.onIce?1.38:s.active==="giant"?1.25:1)*(en.aspect<1?1.1:1),{back:n,lift:i}=Ix(St.sim.solids,s.x,s.y,s.z,gi,11.6*t,8.8*t-s.y*.15);return[new C(s.x+Math.sin(gi)*n,s.y+i,s.z+Math.cos(gi)*n),new C(s.x+s.vx*.12,s.y*.9+1.2,s.z+s.vz*.12)]}function jc(){if(!gn())return;const[s,e]=ru();Vc.copy(s),Hc.copy(e)}const zx=new Le,Gx=new Wt,Vx=new C(1.55,1.55,1.55),Hx=new Le().makeScale(0,0,0),Qt=new C;let au=0,ou=0,io=0,cu=0;function Wx(s){if(!ze||!St||Qa||$t==="loading")return;if($t==="count"){is-=s,Rn=Li()?.left??Rn;const i=is>1.7?"":is>1.1?"3":is>.55?"2":is>0?"1":"Go!";i!==Za&&(Za=i,i&&(ot.layer.countdown(i),at.playUiTick()),i==="Go!"&&($t="play",window.setTimeout(()=>ot.layer.countdown(null),550)));return}if($t!=="play"){Gt.update(s);return}if(Dr+=s,Rn=Li()?.left??Rn-s,Rn<=0){Ux();return}const e=gn(),t=Fd?ze.think(e,s):null;ze.events.length=0,ze.step(s,Kt,t??Bx());for(const i of ze.events)Ox(i);for(const i of Xt.values()){if(!i.remoteAt)continue;const r=Math.min(1,s*9),[a,o]=[i.r.x,i.r.z];i.r.x+=(i.remoteAt.x-i.r.x)*r,i.r.y+=(i.remoteAt.y-i.r.y)*r,i.r.z+=(i.remoteAt.z-i.r.z)*r,i.r.vx+=((i.r.x-a)/s-i.r.vx)*.25,i.r.vz+=((i.r.z-o)/s-i.r.vz)*.25,i.r.yaw+=Math.atan2(Math.sin(i.remoteAt.yaw-i.r.yaw),Math.cos(i.remoteAt.yaw-i.r.yaw))*r;for(const c of["grace","stun"])i.r[c]=Math.max(0,i.r[c]-s);i.r.bomb&&(i.r.fuse=Math.max(0,i.r.fuse-s))}if(ge&&!ge.done&&performance.now()>=ge.endsAt){const i=ge;i.done=!0,ot.hideQuestion(),Zt.submitTimeout(i.token,Math.round(performance.now()-i.startedAt)),Fr("timeout",i.demoRight??-1),ge=null}if(!ge&&(Ys-=s/Zt.questionGap)<=0&&Rn>9&&(Ys=3,nu()),ge&&!ge.done&&!ge.onIce&&e.frozen&&(ge.onIce=!0,ze.padsOpen=!1,ot.showQuestion(ge.prompt,ge.choices.map(i=>({label:i})),!0),Zs(null,-1)),(cu+=s)>.05){cu=0;for(const{r:i}of Xt.values()){const r=i.combo>=3||i.active==="zoom"||i.boost>0;i.rail?Gt.emit("spark",i.x,i.y+.1,i.z,[16765503,16777215],2,5,.35):i.active==="jetpack"&&!i.grounded?Gt.emit("boost",i.x,i.y+.4,i.z,[16747054,16765503],2,2,.5):r&&Math.hypot(i.vx,i.vz)>5&&Gt.emit("boost",i.x,i.y+.5,i.z,i.combo>=3?[16736058,16765503]:[16747232,9103103],1,1.5,.42)}}Gt.update(s);const n=performance.now();!Zt.isStandalone&&n-au>60&&(au=n,Zt.client.presence.update({x:Number(e.x.toFixed(1)),y:Number(e.y.toFixed(1)),z:Number(e.z.toFixed(1)),w:Number(e.yaw.toFixed(1)),c:e.coins,f:Fx(e),u:Math.ceil(e.fuse),st:Ya})),n-ou>1e4&&(ou=n,Zt.client.reportPerformance({value:Math.round(jx()),difficulty:Ks}))}function jx(){const s=gn();if(!s||!ze)return 0;const e=$s.value+s.coins/Od[ze.mode];return ki.clamp(Lc[Ks]*e/Math.max(15,$s.seconds+Dr),0,220)}function qx(s){const e=Math.min(.05,s/1e3),t=gn();if(ze&&St&&t){io++,Hs.eye.copy(en.position);for(const c of Xt.values())c.rig.update(Qa?0:e,c.r,ze.mode,Hn(St.sim,c.r.x,c.r.y,c.r.z),Kt);if(St.world.update(e),ti){const c=Math.min(260,ze.coins.length);for(let l=0;l<c;l++){const h=ze.coins[l];ti.setMatrixAt(l,h.back>0||h.spilled&&h.life<1.6&&Math.floor(h.life*9)%2?Hx:zx.compose(Qt.set(h.x,h.y-.4,h.z),Gx,Vx))}ti.count=c,ti.instanceMatrix.needsUpdate=!0}Xa.forEach((c,l)=>{const h=ze.crates[l];c.visible=h.back<=0,c.rotation.y+=e*2,c.position.y=h.y+1.5+Math.sin(io*.05+l)*.2}),Ka.forEach((c,l)=>{const h=ze.loose[l];c.visible=!!h,h&&c.position.set(h.x,h.y+1.5+Math.sin(io*.07)*.2,h.z),c.rotation.y+=e*1.8}),St.signs.forEach(c=>c.visible&&c.lookAt(en.position.x,c.position.y+2.5,en.position.z));const[n,i]=ru(),r=1-Math.exp(-e*7);Vc.lerp(n,r),Hc.lerp(i,1-Math.exp(-e*11)),en.position.copy(Vc),en.lookAt(Hc);const a=K_(52,en.aspect);en.fov!==a&&(en.fov=a,en.updateProjectionMatrix()),Y_(en,Et),qa?.follow(en.position,Et.renderer.domElement.height);const o=St.look.sun.dir;ts.target.position.set(t.x,0,t.z),ts.position.set(t.x+o[0]*60,o[1]*60,t.z+o[2]*60),ts.target.updateMatrixWorld(),(!Ji||io%3===0)&&Xx(t)}Et.renderFrame()}function Xx(s){const e=ei.clientWidth,t=ei.clientHeight,n=[];let i=0;const r=ze.mode;en.updateMatrixWorld();for(const c of Xt.values()){const l=c.r;Qt.set(l.x,l.y+(l.active==="giant"?4.6:2.7)+(l.crown||l.bomb?1.3:0),l.z).project(en);const h=Math.abs(Qt.x)<.96&&Math.abs(Qt.y)<.94&&Qt.z<1,d=l.id!==Kt&&h&&l.active!=="ghost"&&$t==="play";if(c.plate.style.display=d?"block":"none",d&&(c.plate.style.left=`${((Qt.x*.5+.5)*e).toFixed(0)}px`,c.plate.style.top=`${((.5-Qt.y*.5)*t).toFixed(0)}px`,c.plate.style.transform="translate(-50%,-100%)"),l.id===Kt)continue;const u=r==="crown"&&s.crown&&!l.crown||r==="potato"&&l.bomb&&!s.bomb||r==="freeze"&&l.frost&&!s.frost&&!s.frozen||r==="slime"&&l.slime&&!s.slime,f=r==="crown"&&!s.crown&&l.crown||r==="freeze"&&!s.frost&&l.frozen||r==="slime"&&s.slime&&!l.slime||r==="freeze"&&s.frost&&!l.frost&&!l.frozen,m=Math.hypot(l.x-s.x,l.z-s.z);if(u&&!(r==="crown"&&m>8)&&(i=Math.max(i,1-m/9)),!h&&n.length<4&&(f||u&&r!=="crown")&&$t==="play"){let[b,g]=[Qt.x,Qt.y];Qt.z>1&&([b,g]=[-b,-g]);const p=Math.max(Math.abs(b),Math.abs(g))||1;n.push({x:(b/p*.44+.5)*e,y:(.5-g/p*.36)*t,angle:Math.atan2(b*e,g*t),color:f?"#ffd23f":"#ff3b4e"})}}ge&&!ge.done&&!ge.onIce&&(n.length=0,St.sim.pads.forEach((c,l)=>{if(l>=ge.choices.length||(Qt.set(c.x,c.y+2,c.z).project(en),Math.abs(Qt.x)<.94&&Math.abs(Qt.y)<.9&&Qt.z<1))return;const[h,d]=Qt.z>1?[-Qt.x,-Qt.y]:[Qt.x,Qt.y],u=Math.max(Math.abs(h),Math.abs(d))||1;n.push({x:(h/u*.44+.5)*e,y:(.54-d/u*.32)*t,angle:Math.atan2(h*e,d*t),color:za[l]})})),s.bomb&&(i=Math.max(i,1-s.fuse/8)),ot.setArrows(n),s.frozen?ot.setStatus(Zt.questions?"Frozen! Answer to break out":"Frozen! A classmate can free you","#9fe8ff"):r==="crown"?ot.setStatus(s.crown?"You have a crown. Run!":null,"#ffc31f"):r==="potato"?ot.setStatus(s.bomb?`Tag someone! ${Math.ceil(s.fuse)}`:null,"#ff5f6d","#fff"):r==="freeze"?ot.setStatus(s.frost?"You freeze people":null,"#4fc3ff"):r==="slime"?ot.setStatus(s.slime?"You are slimed. Tag them!":null,"#5dd66a"):ot.setStatus(null);const a=Jd(),o=a.slice(0,4);if(o.includes(s)||(o[3]=s),ot.update({mode:r,coins:s.coins,rank:a.indexOf(s)+1,left:Rn,charges:s.charges,item:s.item,active:s.active,activeFrac:s.active?s.activeLeft/Math.max(.1,Ec[s.active]):0,combo:s.comboLeft>Kx?s.combo:0,danger:$t==="play"&&!s.frozen?Math.max(0,i):0,dangerColor:r==="freeze"?"rgba(47,155,255,.75)":r==="slime"?"rgba(79,209,58,.7)":"rgba(255,59,78,.7)",board:o.map(c=>({id:c.id,name:c.name,coins:c.coins})),meId:Kt,question:ge&&!ge.done?{left:(ge.frozenLeft??ge.endsAt-performance.now())/1e3,total:ge.total}:null}),ge&&!ge.done&&!ge.onIce){let c=-1,l=9;St.sim.pads.forEach((h,d)=>{const u=Math.hypot(h.x-s.x,h.z-s.z);u<l&&d<ge.choices.length&&([c,l]=[d,u])}),ot.lit(c)}}const Kx=4;window.__playedu={bootComplete:()=>kc,sceneStats:()=>Et.getSceneStats(),get lastEffect(){return Uc},state:()=>{const s=gn();return{gameState:$t==="play"?"PLAYING":$t==="over"?"ROUND_END":"COUNTDOWN",mode:ze?.mode,map:St?.look.id,slot:mn,left:Number(Rn.toFixed(1)),paused:Qa,playerX:s?.x??0,playerY:s?.y??0,playerZ:s?.z??0,coins:s?.coins??0,crown:!!s?.crown,bomb:!!s?.bomb,frozen:!!s?.frozen,slime:!!s?.slime,grinding:!!s?.rail,item:s?.item??null,active:s?.active??null,open:St?{x:St.sim.pads[0].x,y:St.sim.pads[0].y,z:St.sim.pads[0].z}:null,penaltyActive:(s?.slow??0)>0,boostActive:(s?.boost??0)>0,boosted:(s?.boost??0)>0,livePeerCount:[...Xt.values()].filter(e=>e.r.remote).length,bots:[...Xt.values()].filter(e=>e.r.bot).length,peers:[...Xt.values()].filter(e=>e.r.remote).map(e=>({id:e.r.id,x:e.r.x,y:e.r.y,z:e.r.z,crown:e.r.crown,frozen:e.r.frozen})),hitsLanded:Wd,hitsTaken:jd,myPlayerId:Kt}},question:()=>ge&&!ge.done?{prompt:ge.prompt,choices:ge.choices}:null,answerForTest:s=>no(s),expireQuestionForTest:()=>{ge&&(ge.endsAt=performance.now())},triggerQuestionNow:s=>{s?Fr(s,-1):nu()},setForTest:s=>{const e=gn();e&&Object.assign(e,s)},giveForTest:s=>{const e=gn();e&&(e.item=s)},teleportPlayerForTest:(s,e,t)=>{const n=gn();n&&Object.assign(n,{x:s,y:e,z:t,vx:0,vy:0,vz:0,rail:null}),jc()},endMatchForTest:()=>{Rn=.05},openMenu:()=>ot.openMenu(),viewForTest:(s,e,t,n,i,r)=>{Wc=[new C(s,e,t),new C(n,i,r)],ot.layer.root.style.display="none",ja.style.display="none"}};async function $x(){if(es.setLoadProgress(24,"Waking up the skaters"),[Lr,to,$a]=await Promise.all([vx(Et),zs(Et,"../../assets/platformer/coin.glb",{motion:"spin",glow:.35}),zs(Et,he.party("collectible-star"),{glow:.12})]),es.setLoadProgress(60,"Building the map"),await eo(Li()?.slot??0),es.setLoadProgress(100,"Go!"),kc=!0,ni){const s=Li();s&&s.slot!==mn&&$d()}!Dd&&!Fd&&(es.showTutorial("WASD to run · Space to jump, twice for a double jump · Shift to dash · E for power-ups","Left thumb runs · Tap on the right to jump"),window.setTimeout(()=>es.hideTutorial(),6500)),new sb(1/60,Wx,(s,e)=>qx(e),Vd).start()}$x()})();
